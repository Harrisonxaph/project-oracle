"""Record one-step statistical forecasts for the offline lab."""
import json
import warnings
from pathlib import Path

import numpy as np
import statsmodels
from statsmodels.tsa.arima.model import ARIMA
from statsmodels.tsa.holtwinters import SimpleExpSmoothing

TEMPS = [10, 12, 11, 13, 12, 15, 14, 16, 16, 18, 17, 19, 18, 20, 19, 22, 21, 21, 23, 22, 25, 24]
ALPHAS = [0.2, 0.5, 0.8]


def forecast(past):
    """Only completed days enter a fit. Reject unstable or incomplete results."""
    if len(past) < 6 or not np.isfinite(past).all():
        return {"error": "Need at least six complete days for this experiment."}
    if np.ptp(np.diff(past)) == 0:
        return {"error": "All changes are identical. There is no variation to model."}
    try:
        with warnings.catch_warnings():
            warnings.simplefilter("error", RuntimeWarning)
            model = ARIMA(past, order=(1, 1, 0), trend="n").fit()
            if not model.mle_retvals["converged"]:
                return {"error": "The optimiser did not converge."}
            level = float(model.forecast(1)[0])
            smooth = [float(SimpleExpSmoothing(past, initialization_method="known",
                            initial_level=past[0]).fit(smoothing_level=a,
                            optimized=False).forecast(1)[0]) for a in ALPHAS]
            coefficient = float(model.arparams[0])
            if not np.isfinite([level, coefficient, *smooth]).all():
                return {"error": "A forecast was not finite."}
            return dict(level=level, coefficient=coefficient, smooth=smooth)
    except (ValueError, RuntimeError, ArithmeticError, RuntimeWarning, np.linalg.LinAlgError):
        return {"error": "Numerical fit failed. No replacement score was used."}


def replay(values):
    rows = []
    for stop in range(14, 22):
        result = forecast(values[:stop])
        rows.append(dict(stop=stop, **result, actual=values[stop]))
    return rows


def arima_trace():
    """Capture only trusted classroom code, snapshotting the fit as numbers."""
    import contextlib
    import io
    lines = ["from statsmodels.tsa.arima.model import ARIMA",
             "temps = " + str(TEMPS[:14]),
             "model = ARIMA(temps, order=(1, 1, 0), trend='n')",
             "fitted = model.fit()", "next_day = fitted.forecast(1)",
             "prediction = next_day[0]", "print(round(prediction, 2))"]
    state, frames = {}, []
    output = io.StringIO()
    for line in lines:
        with contextlib.redirect_stdout(output):
            exec(line, state)
        values, types = {}, {}
        for name, value in state.items():
            if name == "__builtins__":
                continue
            types[name] = type(value).__name__
            if name == "ARIMA":
                values[name] = "ARIMA"
            elif name == "model":
                values[name] = {"order": value.order}
            elif name == "fitted":
                values[name] = {"coefficient": float(value.arparams[0])}
            else:
                values[name] = value.tolist() if hasattr(value, "tolist") else value
        frames.append(dict(line=line, values=values, types=types,
                           output=output.getvalue().strip(), statsmodels=statsmodels.__version__))
    assert frames[-1]["output"] == "18.67"
    return frames


if __name__ == "__main__":
    rows = replay(TEMPS)
    assert all("error" not in row for row in rows)
    for row in rows:
        stop = row["stop"]
        assert np.isclose(row["level"], TEMPS[stop-1] + row["coefficient"] *
                          (TEMPS[stop-1] - TEMPS[stop-2]), atol=1e-5, rtol=0)
    changed = replay(TEMPS[:18] + [10, 12, 14, 16])
    assert changed[:4] == rows[:4]
    assert changed[4]["level"] == rows[4]["level"]
    assert changed[4]["smooth"] == rows[4]["smooth"]
    assert "error" in forecast([1, 2, 3])
    flat = forecast([12]*8)
    assert "error" in flat
    data = dict(version=statsmodels.__version__, temps=TEMPS, alphas=ALPHAS,
                rows=rows, constant=flat)
    Path("stat-data.js").write_text("export default " + json.dumps(data, indent=2)+"\n")
