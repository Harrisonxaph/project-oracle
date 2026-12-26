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
            exec(line, {"__builtins__": {"print": print, "sum": sum, "len": len, "abs": abs}}, state)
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
    Path("traces.js").write_text("export default " + json.dumps(traces,indent=2)+"\n")
