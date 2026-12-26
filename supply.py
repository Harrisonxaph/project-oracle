"""Generate the fixed Supply Chain benchmark for the offline shell."""
import json
from pathlib import Path
from random import Random

import sklearn
from sklearn.ensemble import GradientBoostingRegressor, RandomForestRegressor
from sklearn.tree import DecisionTreeRegressor

SEED = 42


def orders():
    rng = Random(SEED)
    return [12 + (8 if i % 7 in (4, 5) else 0) + rng.randint(-3, 3)
            + (9 if i >= 35 else 0) for i in range(42)]


def benchmark(data):
    # i counts completed days. Promotion dates are published in advance.
    def inputs(i):
        return [data[i-1], sum(data[i-3:i])/3, int(i % 7 in (4, 5))]

    x = [inputs(i) for i in range(3, 28)]
    y = data[3:28]
    future = [inputs(i) for i in range(28, 42)]
    runs = {}
    for depth in (1, 3, 8):
        settings = dict(max_depth=depth, random_state=SEED)
        models = [DecisionTreeRegressor(**settings),
                  RandomForestRegressor(n_estimators=12, **settings),
                  GradientBoostingRegressor(n_estimators=12, learning_rate=0.1, **settings)]
        scores = []
        forecasts = []
        for model in models:
            model.fit(x, y)
            scores.append(sum(abs(p-a) for p, a in zip(model.predict(x), y))/len(y))
            forecasts.append(model.predict(future).tolist())
        tree = models[0].tree_
        runs[depth] = dict(train=scores, forecasts=forecasts, leaves=int(tree.n_leaves),
                           split=int(tree.feature[0]), threshold=float(tree.threshold[0]))
    return dict(seed=SEED, sklearn=sklearn.__version__, orders=data, runs=runs)


if __name__ == "__main__":
    data = orders()
    record = benchmark(data)
    for cutoff in (28, 35, 41):
        changed = benchmark(data[:cutoff] + [999]*(42-cutoff))
        for depth, run in record["runs"].items():
            other = changed["runs"][depth]
            assert run["train"] == other["train"]
            for a, b in zip(run["forecasts"], other["forecasts"]):
                assert a[:cutoff-27] == b[:cutoff-27]
    Path("supply-data.js").write_text("export default " + json.dumps(record, indent=2)+"\n")
