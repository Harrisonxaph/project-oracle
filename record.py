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
            exec(line, {"__builtins__": {"print": print}}, state)
            frames.append(dict(line=line, values=state.copy(),
                               types={k: type(v).__name__ for k,v in state.items()},
                               output=output.getvalue().strip()))
    return frames


if __name__ == "__main__":
    examples = [
        ["today = 20", "guess = 21.5", "print(guess)"],
        ["temperatures = [12, 14, 16, 18, 20]", "first = temperatures[0]", "print(first)"],
        ["temperatures = [12, 14, 16, 18, 20]", "prediction = temperatures[-1]", "print(prediction)"]
    ]
    traces = list(map(record, examples))
    assert [t[-1]["output"] for t in traces] == ["21.5","12","20"]
    Path("traces.js").write_text("export default " + json.dumps(traces,indent=2)+"\n")
