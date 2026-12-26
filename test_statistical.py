"""Regression tests for the offline Statsmodels recorder."""
import unittest
from unittest.mock import patch

import numpy as np

from statistical import TEMPS, forecast, replay


class ForecastTests(unittest.TestCase):
    def test_incomplete_or_constant(self):
        for history in ([1, 2], [12]*8, [1, 2, 1, np.nan, 3, 5]):
            self.assertIn("error", forecast(history))

    @patch("statistical.ARIMA")
    def test_failed_fit(self, model):
        model.return_value.fit.side_effect = np.linalg.LinAlgError("singular")
        self.assertIn("error", forecast(TEMPS[:14]))

    @patch("statistical.ARIMA")
    def test_unstable_fit(self, model):
        fit = model.return_value.fit.return_value
        fit.mle_retvals = {"converged": False}
        self.assertIn("error", forecast(TEMPS[:14]))
        fit.forecast.assert_not_called()
        fit.mle_retvals = {"converged": True}
        fit.arparams = [0.2]
        fit.forecast.return_value = [np.inf]
        self.assertIn("error", forecast(TEMPS[:14]))

    def test_every_cutoff(self):
        for row in replay(TEMPS):
            stop = row["stop"]
            self.assertEqual(row["actual"], TEMPS[stop])
            expected = forecast(TEMPS[:stop])
            self.assertNotIn("error", expected)
            self.assertEqual(row, dict(stop=stop, actual=TEMPS[stop], **expected))
            changed = replay(TEMPS[:stop] + [v + 1 for v in TEMPS[stop:]])
            self.assertEqual(changed[stop-14]["level"], row["level"])
            self.assertEqual(changed[stop-14]["smooth"], row["smooth"])
