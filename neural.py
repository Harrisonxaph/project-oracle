"""Small fixed PyTorch records. Only trusted examples execute here."""
import contextlib
import io
import json
from pathlib import Path

import torch
from torch import nn

SEED = 42
STEPS = 40
POWER = [4, 6, 8, 6, 4, 5, 8, 7, 4, 6, 9, 6, 3, 6, 8, 6,
         4, 7, 8, 5, 4, 6, 8, 6, 5, 6, 9, 6, 4, 6, 8, 5]


def windows(values, start, end):
    """Target indices are zero-based, end exclusive. Only the preceding three inputs."""
    if not 3 <= start < end <= len(values):
        raise ValueError("Check window boundaries")
    x = torch.tensor([values[t-3:t] for t in range(start, end)], dtype=torch.float32)
    y = torch.tensor(values[start:end], dtype=torch.float32)
    return x.unsqueeze(-1), y


def train(values, cell, cancelled=lambda: False):
    torch.manual_seed(SEED)
    x, y = windows(values, 3, 24)
    model = cell(input_size=1, hidden_size=3, batch_first=True)
    head = nn.Linear(3, 1)
    params = list(model.parameters()) + list(head.parameters())
    opt = torch.optim.Adam(params, lr=0.03)

    def predict(batch):
        # Fixed engineering units, no learned scaling from later readings.
        states, _ = model(batch / 10)
        return head(states[:, -1, :]).squeeze(-1) * 10

    losses = []
    for step in range(STEPS + 1):
        if cancelled():
            raise InterruptedError("Cancelled before writing a record")
        opt.zero_grad()
        loss = (predict(x) - y).square().mean()
        if not torch.isfinite(loss):
            raise ArithmeticError("Nonfinite training loss")
        losses.append(loss.item())
        if step < STEPS:
            loss.backward()
            opt.step()
    model.eval()
    with torch.no_grad():
        test, _ = windows(values, 24, 32)
        forecasts = predict(test).tolist()
    return dict(name=cell.__name__, parameters=sum(p.numel() for p in params),
                losses=losses, forecasts=forecasts)


def trace(lines):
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
            if isinstance(value, torch.Tensor):
                values[name] = value.detach().tolist()
                if value.is_leaf and value.grad is not None:
                    values[name + ".grad"] = value.grad.tolist()
                    types[name + ".grad"] = "Tensor"
            elif value is torch:
                values[name] = "torch"
            elif isinstance(value, torch.optim.Optimizer):
                values[name] = {"learning_rate": value.param_groups[0]["lr"]}
            else:
                values[name] = value
        frames.append(dict(line=line, values=values, types=types,
                           output=output.getvalue().strip(), torch=torch.__version__))
    return frames


def tensor_traces():
    shape = trace(["import torch", "rows = [[4, 6, 8], [6, 8, 6]]",
                   "x = torch.tensor(rows)", "batch = x.unsqueeze(-1)",
                   "print(batch.shape)"])
    update = trace(["import torch", "weight = torch.tensor(1.0, requires_grad=True)",
                    "opt = torch.optim.SGD([weight], lr=0.1)", "prediction = weight * 2",
                    "loss = (prediction - 4) ** 2", "opt.zero_grad()", "loss.backward()",
                    "opt.step()", "print(round(weight.item(), 2))"])
    assert shape[-1]["output"] == "torch.Size([2, 3, 1])"
    assert update[6]["values"]["weight.grad"] == -8
    assert update[-1]["output"] == "1.8"
    return shape, update


if __name__ == "__main__":
    torch.set_num_threads(1)
    torch.use_deterministic_algorithms(True)
    records = [train(POWER, cell) for cell in (nn.RNN, nn.LSTM)]
    data = dict(seed=SEED, steps=STEPS, version=torch.__version__, values=POWER, models=records)
    Path("neural-data.js").write_text("export default " + json.dumps(data, indent=2, allow_nan=False)+"\n")
