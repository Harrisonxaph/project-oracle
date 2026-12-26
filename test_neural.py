import unittest

import torch

from neural import POWER, STEPS, train, windows


class NeuralTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        torch.set_num_threads(1)
        torch.use_deterministic_algorithms(True)

    def test_windows(self):
        for start, end in [(3, 24), (24, 32)]:
            x, y = windows(POWER, start, end)
            self.assertEqual(list(x.shape), [end-start, 3, 1])
            for i, t in enumerate(range(start, end)):
                self.assertEqual(x[i, :, 0].tolist(), POWER[t-3:t])
                self.assertEqual(y[i].item(), POWER[t])
        for bounds in [(2, 24), (24, 24), (24, 33)]:
            with self.assertRaises(ValueError):
                windows(POWER, *bounds)

    def test_stop(self):
        with self.assertRaises(InterruptedError):
            train(POWER, torch.nn.RNN, cancelled=lambda: True)

    def test_temporal_isolation(self):
        for cell in (torch.nn.RNN, torch.nn.LSTM):
            original = train(POWER, cell)
            self.assertEqual(len(original["losses"]), STEPS+1)
            self.assertEqual(original, train(POWER, cell))
            for cutoff in range(24, 32):
                changed = train(POWER[:cutoff] + [99]*(32-cutoff), cell)
                self.assertEqual(changed["losses"], original["losses"])
                count = cutoff - 23
                self.assertEqual(changed["forecasts"][:count], original["forecasts"][:count])
