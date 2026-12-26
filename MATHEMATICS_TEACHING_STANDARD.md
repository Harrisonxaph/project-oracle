# From distance to evaluation
Begin with two marks on a thermometer. A 20°C prediction lies one degree below 21°C and 22°C lies one above. Count spaces first. Actual minus forecast gives +1 or −1. Distance discards direction so both score 1°C. The lower distance wins. The app uses JavaScript Math.abs. In M2 connect this arithmetic to Python and in M5 formalise metrics.

Introduce future notation only after a concrete picture, tiny calculation and adjustable values. Name every symbol and unit. Match the worked steps with Python and a practical model-selection decision. Keep unrounded numbers for decisions. Never compare errors across unlike units. Percentage errors divide by actual values and become unstable near zero or undefined at zero.

M12 uses lag-one sample autocorrelation with a common mean. Sum products of adjacent centred values and divide by the sum of all squared deviations. Omit a numeric result when that denominator is zero. Distinguish visual evidence of drift from proof of stationarity. Restore predicted differences once only.

M13 uses prediction 2w and squared loss (2w − 4)². Changing w affects the prediction twice as fast. Multiply twice the miss by that factor of two for the gradient. At w = 1 the slope is −8. Subtracting 0.1 times −8 gives 1.8. Recompute the prediction with the updated weight before discussing its new loss.

M14 describes the complete calibration sample using population variance and its square root. Pearson lag correlation centres the two shifted columns separately, unlike the common-mean autocorrelation in M12. A constant column has undefined correlation. Discuss misses and width together. A central 80% interval uses the 10th and 90th percentiles. It need not contain exactly 16 of 20 future observations.
