"""Record trusted, fixed examples only. Never accept learner input here."""
import contextlib
import io
import json
from pathlib import Path


def record(lines):
    state = {}
    output = io.StringIO()
    frames = []
    with contextlib.redirect_stdout(output):
        for line in lines:
            exec(line, {"__builtins__": {"print": print, "sum": sum, "len": len, "abs": abs, "sorted": sorted}}, state)
            frames.append(dict(line=line, values=state.copy(),
                               types={k: type(v).__name__ for k,v in state.items()},
                               output=output.getvalue().strip()))
    return frames


def rolling_trace():
    """Capture state after each executed line, including repeated loop headers."""
    import sys
    lines = [
        "temperatures = [12, 14, 16, 18, 20]",
        "for stop in [3, 4, 5]:",
        "    recent = temperatures[stop - 3:stop]",
        "    prediction = sum(recent) / len(recent)",
        "    print(prediction)",
    ]
    program = compile("\n".join(lines), "<rolling>", "exec")
    frames = []
    output = io.StringIO()
    last = None

    def trace(frame, event, arg):
        nonlocal last
        if frame.f_code is not program:
            return None
        if event in ("line", "return"):
            if last:
                values = frame.f_locals.copy()
                frames.append(dict(line=lines[last - 1], number=last, values=values,
                                   types={k: type(v).__name__ for k,v in values.items()},
                                   output=output.getvalue().strip()))
            last = frame.f_lineno
        return trace

    previous = sys.gettrace()
    try:
        with contextlib.redirect_stdout(output):
            sys.settrace(trace)
            exec(program, {"__builtins__": {"sum": sum, "len": len, "print": print}}, {})
    finally:
        sys.settrace(previous)
    assert frames[-1]["output"] == "14.0\n16.0\n18.0"
    assert [f["values"]["recent"] for f in frames if f["number"] == 3] == [
        [12, 14, 16], [14, 16, 18], [16, 18, 20]]
    return frames


def window_traces():
    simple = record(["temperatures = [12, 14, 16, 18, 20]",
                     "recent = temperatures[-3:]",
                     "total = sum(recent)", "count = len(recent)",
                     "prediction = total / count", "print(prediction)"])
    weighted = record(["recent = [16, 18, 20]", "weights = [1, 2, 3]",
                       "total = recent[0] * weights[0]",
                       "total = total + recent[1] * weights[1]",
                       "total = total + recent[2] * weights[2]",
                       "prediction = total / sum(weights)", "print(prediction)"])
    assert simple[4]["values"] == dict(temperatures=[12,14,16,18,20], recent=[16,18,20],
                                      total=54, count=3, prediction=18.0)
    assert weighted[-1]["values"]["prediction"] == 112 / 6
    return [None, None, simple, None, rolling_trace(), weighted]


def trace_trend(lines):
    """Record executed source positions, including calls and returns, for fixed lessons."""
    import sys
    filename = "<oracle-trend>"
    program = compile("\n".join(lines), filename, "exec")
    output = io.StringIO()
    frames = []
    pending = {}

    def snapshot(frame, number, event, result=None):
        state = frame.f_locals.copy()
        types = {k: type(v).__name__ for k, v in state.items()}
        for name, value in state.items():
            if callable(value):
                state[name] = value.__name__
        frames.append(dict(number=number, line=lines[number-1], values=state, types=types,
                           scope=frame.f_code.co_name, event=event, result=result,
                           output=output.getvalue().strip()))

    def trace(frame, event, arg):
        if frame.f_code.co_filename != filename:
            return None
        if event == "call" and frame.f_code is not program:
            snapshot(frame, frame.f_back.f_lineno, "call")
        if event in ("line", "return"):
            if frame in pending:
                returning = event == "return" and frame.f_code is not program
                snapshot(frame, pending.pop(frame), "return" if returning else "line",
                         arg if returning else None)
            if event == "line":
                pending[frame] = frame.f_lineno
        return trace

    previous = sys.gettrace()
    try:
        with contextlib.redirect_stdout(output):
            sys.settrace(trace)
            exec(program, {"__builtins__": {"print": print, "len": len}}, {})
    finally:
        sys.settrace(previous)
    frames[0]["source"] = lines
    return frames


def trend_traces():
    change = record(["temperatures = [12, 14, 16, 18, 20]",
                     "previous = temperatures[-2]", "latest = temperatures[-1]",
                     "change = latest - previous", "prediction = latest + change",
                     "print(prediction)"])
    condition = trace_trend(["change = -2", "falling = change < 0", "if falling:",
                             '    print("Cooling")', "else:", '    print("Flat or warming")'])
    function = trace_trend(["def forecast(previous, latest):",
                            "    change = latest - previous", "    return latest + change",
                            "prediction = forecast(18, 20)", "print(prediction)"])
    assert change[-1]["output"] == function[-1]["output"] == "22"
    assert condition[-1]["output"] == "Cooling"
    assert [f["number"] for f in function] == [1, 4, 2, 3, 4, 5]
    assert function[1]["values"] == {"previous":18, "latest":20}
    assert function[3]["result"] == 22
    assert [f["number"] for f in condition] == [1, 2, 3, 4]
    return [None, None, None, change, None, condition, function]


def error_record(lines):
    """Run trusted scalar or NumPy lines. Freeze arrays and module names as JSON."""
    from types import ModuleType
    import numpy as np

    def freeze(value):
        if isinstance(value, ModuleType):
            return value.__name__
        if isinstance(value, np.ndarray):
            return value.tolist()
        if isinstance(value, np.generic):
            return value.item()
        return value

    frames, state = [], {}
    output = io.StringIO()
    with contextlib.redirect_stdout(output):
        for line in lines:
            exec(line, {}, state)
            frames.append(dict(line=line, values={k: freeze(v) for k,v in state.items()},
                               types={k: type(v).__name__ for k,v in state.items()},
                               output=output.getvalue().strip()))
    return frames


def error_traces():
    import math
    import numpy as np
    distance = error_record(["errors = [2, -2]", "bias = sum(errors) / len(errors)",
                             "first = abs(errors[0])", "second = abs(errors[1])",
                             "mae = (first + second) / len(errors)", "print(mae)"])
    squares = error_record(["import math", "errors = [2, -2]",
                            "first = errors[0] ** 2", "second = errors[1] ** 2",
                            "mse = (first + second) / len(errors)",
                            "rmse = math.sqrt(mse)", "print(rmse)"])
    vector = error_record(["import numpy as np", "actual = np.array([20, 20, 20, 20])",
                           "forecast = np.array([20, 20, 20, 14])",
                           "errors = actual - forecast", "bias = np.mean(errors)",
                           "mae = np.mean(np.abs(errors))", "mse = np.mean(errors ** 2)",
                           "rmse = np.sqrt(mse)", "print(rmse)"])
    vector[0]["version"] = np.__version__
    assert distance[-1]["values"]["bias"] == 0 and distance[-1]["output"] == "2.0"
    assert squares[-1]["values"]["mse"] == 4 and squares[-1]["output"] == "2.0"
    for errors in ([2,-2], [0,0,0,6], [2,-2,2,-2], [-3,1,7], [0]):
        a = np.array(errors)
        mse = sum(e**2 for e in errors)/len(errors)
        scalar = [sum(errors)/len(errors), sum(abs(e) for e in errors)/len(errors),
                  mse, math.sqrt(mse)]
        np.testing.assert_allclose(scalar, [np.mean(a), np.mean(np.abs(a)),
                                           np.mean(a**2), np.sqrt(np.mean(a**2))])
    assert [vector[-1]["values"][k] for k in ("bias","mae","mse","rmse")] == [1.5,1.5,9,3]
    return [None, None, None, None, distance, squares, None, vector]


def time_traces():
    import datetime
    from types import ModuleType
    import pandas as pd

    def freeze(value):
        if isinstance(value, ModuleType):
            return value.__name__
        if isinstance(value, (datetime.date, datetime.timedelta)):
            return str(value)
        if isinstance(value, pd.DataFrame):
            return {"columns": list(value.columns),
                    "rows": [[str(index.date()) if isinstance(index, pd.Timestamp) else str(index),
                              *[None if pd.isna(item) else str(item.date()) if isinstance(item, pd.Timestamp) else item for item in row]]
                             for index, row in zip(value.index, value.itertuples(index=False, name=None))]}
        return value

    def capture(lines, inputs=None):
        state = dict(inputs or {})
        initial = dict(values={k: freeze(v) for k,v in state.items()},
                       types={k: type(v).__name__ for k,v in state.items()})
        frames = []
        output = io.StringIO()
        with contextlib.redirect_stdout(output):
            for line in lines:
                exec(line, {}, state)
                frames.append(dict(line=line, values={k: freeze(v) for k,v in state.items()},
                                   types={k: type(v).__name__ for k,v in state.items()},
                                   output=output.getvalue().strip()))
        if inputs:
            frames[0]["initial"] = initial
        if inputs or "pd" in state:
            frames[0]["pandas"] = pd.__version__
        return frames, state

    dates, state = capture(["import datetime", 'first = datetime.date.fromisoformat("2025-01-02")',
                            'next_day = datetime.date.fromisoformat("2025-01-04")',
                            "gap = next_day - first", "print(gap.days)"])
    assert state["gap"].days == 2
    table, state = capture(["import pandas as pd",
                            'days = ["2025-01-04", "2025-01-01", "2025-01-02", "2025-01-04"]',
                            "values = [8, 0, 4, 8]",
                            'data = {"day": days, "temp": values}',
                            "log = pd.DataFrame(data)", "print(log)"])
    ordered, state = capture(['log["day"] = pd.to_datetime(log["day"])',
                              "unique = log.drop_duplicates()",
                              'indexed = unique.set_index("day")',
                              "ordered = indexed.sort_index()", "print(ordered)"],
                             {"pd": pd, "log": state["log"]})
    assert state["ordered"]["temp"].tolist() == [0,4,8]
    clean, state = capture(['daily = ordered.asfreq("D")', "filled = daily.ffill()",
                            "print(filled)"], {"ordered": state["ordered"]})
    assert state["daily"].isna().sum().item() == 1
    assert state["filled"]["temp"].tolist() == [0,4,4,8]
    paired, state = capture(['pairs = filled.resample("2D").mean()',
                             'counts = daily.resample("2D").count()', "print(pairs)"],
                            {"filled": state["filled"], "daily": state["daily"]})
    assert state["pairs"]["temp"].tolist() == [2,6]
    assert state["counts"]["temp"].tolist() == [2,1]
    return [None, None, None, dates, table, ordered, clean, paired]


def season_traces():
    daily = record(["demand = [4, 8, 6, 5, 5, 9, 7, 6]",
                    "period = 4", "prediction = demand[-period]", "print(prediction)"])
    weekly = record(["days = 7", "hours = 24", "period = days * hours",
                     "target = 336", "source = target - period", "print(source)"])
    parts = record(["trend = 10", "daily = 3", "weekly = -2", "actual = 12",
                    "expected = trend + daily + weekly",
                    "residual = actual - expected",
                    "rebuilt = expected + residual", "print(rebuilt)"])
    missing = trace_trend(["demand = [4, 8, 6]", "period = 4",
                           "if len(demand) >= period:", "    prediction = demand[-period]",
                           "else:", "    prediction = None", "print(prediction)"])
    assert [t[-1]["output"] for t in (daily, weekly, parts, missing)] == ["5","168","12","None"]
    assert parts[5]["values"]["residual"] == 1
    assert [f["number"] for f in missing] == [1,2,3,6,7]
    return [None, None, None, None, daily, weekly, parts, None, missing]


def model_trace(lines):
    """Run fixed lessons and snapshot mutable estimators before the next line."""
    import sklearn
    from sklearn.base import BaseEstimator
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
            if isinstance(value, type):
                values[name] = value.__name__
            elif hasattr(value, "tree_"):
                values[name] = {"threshold": float(value.tree_.threshold[0]),
                                "leaves": int(value.tree_.n_leaves)}
            elif isinstance(value, BaseEstimator):
                values[name] = ({"coefficient": value.coef_.tolist(),
                                 "intercept": value.intercept_.tolist()}
                                if hasattr(value, "coef_") else "unfitted")
            else:
                values[name] = value.tolist() if hasattr(value, "tolist") else value
        frames.append(dict(line=line, values=values, types=types,
                           output=output.getvalue().strip(), sklearn=sklearn.__version__))
    return frames


def football_traces():
    hand = record(["shots = 4", "slope = 0.5", "start = 0",
                   "prediction = start + slope * shots", "print(prediction)"])
    features = "X = [[0], [2], [4], [6]]"
    future = "next_games = [[2], [4], [6]]"
    goals = model_trace(["from sklearn.linear_model import LinearRegression",
                         features, "goals = [0, 1, 2, 3]", "model = LinearRegression()",
                         "model.fit(X, goals)", "slope = model.coef_[0]",
                         "start = model.intercept_", future,
                         "predictions = model.predict(next_games)", "print(predictions)"])
    wins = model_trace(["from sklearn.linear_model import LogisticRegression",
                        features, "wins = [0, 0, 1, 1]", "model = LogisticRegression()",
                        "model.fit(X, wins)", "classes = model.classes_", future,
                        "chances = model.predict_proba(next_games)",
                        "first = chances[0][1]", "print(round(first, 2))"])
    assert hand[-1]["output"] == "2.0"
    assert goals[3]["values"]["model"] == "unfitted"
    assert goals[-1]["values"]["predictions"] == [1, 2, 3]
    assert wins[-1]["values"]["classes"] == [0, 1]
    assert all(abs(sum(pair)-1)<1e-12 for pair in wins[-1]["values"]["chances"])
    return [hand, None, goals, wins]


if __name__ == "__main__":
    examples = [
        ["today = 20", "guess = 21.5", "print(guess)"],
        ["temperatures = [12, 14, 16, 18, 20]", "first = temperatures[0]", "print(first)"],
        ["temperatures = [12, 14, 16, 18, 20]", "prediction = temperatures[-1]", "print(prediction)"],
        ["temperatures = [12, 14, 16, 18, 20]", "total = sum(temperatures)",
         "count = len(temperatures)", "prediction = total / count", "print(prediction)"],
        ["actual = 21", "prediction = 18", "error = actual - prediction", "print(abs(error))"]
    ]
    traces = list(map(record, examples))
    assert [t[-1]["output"] for t in traces] == ["21.5","12","20","16.0","3"]
    assert [frame["values"].get("total") for frame in traces[3]] == [None,80,80,80,80]
    traces[3:3] = [None] * 4
    traces.extend(window_traces())
    traces.extend(trend_traces())
    traces.extend(error_traces())
    traces.extend(time_traces())
    traces.extend(season_traces())
    assert [i for i in range(38,len(traces)) if traces[i]] == [42,43,44,46]
    split = record(["orders = [4, 6, 8]", "stop = 2", "past = orders[:stop]",
                    "prediction = past[-1]", "print(prediction)"])
    horizon = record(["orders = [4, 6, 8, 5]", "stop = 2", "horizon = 2",
                      "target = stop + horizon - 1", "prediction = orders[:stop][-1]",
                      "miss = abs(orders[target] - prediction)", "print(miss)"])
    rolling = record(["orders = [2, 4, 6, 8]", "stop = 4", "width = 2",
                      "past = orders[stop - width:stop]", "prediction = sum(past) / len(past)",
                      "print(prediction)"])
    assert [t[-1]["output"] for t in (split,horizon,rolling)] == ["6","1","7.0"]
    traces.extend([None]*3+[split,horizon,rolling])
    assert len(traces)==53
    traces.extend([None]*4 + football_traces())
    lag = record(["use = [4, 6, 8, 3]", "stop = 3", "past = use[:stop]",
                  "lag = past[-1]", "target = use[stop]", "print(target - lag)"])
    rolling = record(["past = [2, 4, 6, 8]", "recent = past[-3:]",
                      "average = sum(recent) / len(recent)", "print(average)"])
    calendar = record(["stop = 5", "weekday = stop % 7", "weekend = weekday >= 5",
                       "row = [8, 6.0, weekend]", "print(row)"])
    distance = record(["today = 8", "earlier = 6", "gap = abs(today - earlier)",
                       "spread = 10 - 2", "scaled = gap / spread", "print(scaled)"])
    assert [t[-1]["output"] for t in (lag, rolling, calendar, distance)] == [
        "-5", "6.0", "[8, 6.0, True]", "0.25"]
    traces.extend([None]*3 + [lag, rolling, calendar, distance])
    assert len(traces)==68
    split = trace_trend(["promo = 1", "if promo <= 0.5:", "    prediction = 4",
                         "else:", "    prediction = 8", "print(prediction)"])
    forest = record(["trees = [4, 6, 8]", "total = sum(trees)", "count = len(trees)",
                     "prediction = total / count", "print(prediction)"])
    boost = record(["prediction = 6", "actual = 10", "miss = actual - prediction",
                    "rate = 0.5", "prediction = prediction + rate * miss", "print(prediction)"])
    tree = model_trace(["from sklearn.tree import DecisionTreeRegressor",
                        "X = [[0], [0], [1], [1]]", "orders = [3, 5, 7, 9]",
                        "tree = DecisionTreeRegressor(max_depth=1, random_state=42)",
                        "tree.fit(X, orders)", "forecast = tree.predict([[1]])", "print(forecast)"])
    assert [f["number"] for f in split] == [1, 2, 5, 6]
    assert [t[-1]["output"] for t in (split, forest, boost, tree)] == ["8","6.0","8.0","[8.]"]
    assert tree[4]["values"]["tree"] == {"threshold": 0.5, "leaves": 2}
    traces.extend([None]*4 + [split, forest, boost, tree])
    assert len(traces)==76
    from statistical import arima_trace
    smoothing = record(["level = 10", "today = 14", "alpha = 0.5",
                        "gap = today - level", "level = level + alpha * gap", "print(level)"])
    difference = record(["temps = [10, 12, 11]", "first = temps[1] - temps[0]",
                         "second = temps[2] - temps[1]", "changes = [first, second]",
                         "print(changes)"])
    lag = record(["values = [2, 4, 2]", "earlier = values[:-1]", "later = values[1:]",
                  "pair = [earlier[0], later[0]]", "print(pair)"])
    assert [t[-1]["output"] for t in (smoothing, difference, lag)] == ["12.0","[2, -1]","[2, 4]"]
    traces.extend([None]*4 + [smoothing, difference, lag, arima_trace()])
    assert len(traces)==84
    from neural import tensor_traces
    shape, update = tensor_traces()
    window = record(["energy = [4, 6, 8, 6, 4]", "stop = 3",
                     "inputs = energy[stop - 3:stop]", "target = energy[stop]", "print(target)"])
    weighted = record(["inputs = [4, 6]", "first = inputs[0] * 0.25",
                       "second = inputs[1] * 0.5", "bias = 1", "prediction = first + second + bias",
                       "print(prediction)"])
    recurrent = record(["state = 0", "state = 0.5 * state + 4",
                        "state = 0.5 * state + 6", "state = 0.5 * state + 8", "print(state)"])
    assert [t[-1]["output"] for t in (window, weighted, recurrent)] == ["6", "5.0", "12.0"]
    traces.extend([None]*4 + [window, shape, weighted, update, recurrent])
    assert len(traces)==93
    median = record(["prices = [8, 2, 4]", "ordered = sorted(prices)",
                     "middle = ordered[1]", "spread = ordered[-1] - ordered[0]", "print(middle)"])
    variance = record(["values = [2, 6]", "mean = sum(values) / len(values)",
                       "left = values[0] - mean", "right = values[1] - mean",
                       "variance = (left ** 2 + right ** 2) / 2",
                       "deviation = variance ** 0.5", "print(deviation)"])
    residual = record(["prediction = 10", "actual = 8", "residual = actual - prediction",
                       "next_guess = 12", "scenario = next_guess + residual", "print(scenario)"])
    interval = record(["errors = [-4, -2, 0, 2, 4]", "guess = 10", "low = guess + errors[1]",
                       "high = guess + errors[3]", "width = high - low", "print(width)"])
    coverage = record(["low = 8", "high = 12", "actual = 12", "inside = low <= actual <= high",
                       "hits = 3", "total = 4", "coverage = hits / total", "print(coverage)"])
    assert [t[-1]["output"] for t in (median,variance,residual,interval,coverage)] == [
        "4", "2.0", "10", "4", "0.75"]
    traces.extend([None]*4 + [median,variance,residual,interval,coverage])
    assert len(traces)==102
    audit = record(["orders = [4, 6, 8, 3, 7]", "stop = 3", "horizon = 2",
                    "past = orders[:stop]", "baseline = past[-1]",
                    "target = stop + horizon - 1", "miss = abs(orders[target] - baseline)",
                    "print(miss)"])
    assert audit[-1]["output"] == "1"
    traces.extend([None]*4 + [audit])
    assert len(traces)==107
    Path("traces.js").write_text("export default " + json.dumps(traces,indent=2)+"\n")
