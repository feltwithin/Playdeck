"""a_n = 3(1/2)^n sinks toward the n-axis; b_n = 2^n climbs steeply."""

from gm_panels import grid

a = [3 * 0.5**n for n in range(1, 7)]
b = [2**n for n in range(1, 7)]
grid([a, b], ["$a_n = 3(1/2)^n$", "$b_n = 2^n$"], 1, 2, (8.6, 3.4), label_dots=None)
