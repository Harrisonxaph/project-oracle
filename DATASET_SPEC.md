# Weather v1
One fictional reading per consecutive day, oldest first, °C. Begin with 12, 14, 16, 18, 20. The next measurement is the final reading plus 1. For subsequent zero-based round n multiply n + 42 by 2654435761 modulo 2^32, take the unsigned high 16 bits modulo 7 and subtract 3 for the change. Clamp to [−100,100]. This fixed-seed exercise is reproducible and has no physical weather interpretation. Slide by one on the next round.

Explore accepts five finite numbers including zero and negatives within those bounds. Reject blank, missing, out-of-range or short inputs. Applying edits replaces the unscored trial only. Its change is always −2 before clamping, independent of the scored generator. No CSV or remote data in M1.

## M4 examples
The practice thermometer offers whole values from 0 to 30°C. Its default sequence of 18, 20 and 17 illustrates a reversal. The third value is used only for comparison. The forecast function receives just the selected history. With one day it receives only today. The fictional rover exercise uses evenly spaced charge measurements in arbitrary units.
