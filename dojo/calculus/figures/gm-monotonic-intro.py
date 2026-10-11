"""Three sequences: decreasing, increasing, neither."""

from gm_panels import grid

grid([[1 / n for n in range(1, 6)], list(range(1, 6)), [(n - 3) ** 2 for n in range(1, 6)]],
     ["$a_n = 1/n$: decreasing", "$b_n = n$: increasing", "$c_n = (n-3)^2$: neither"], 1, 3, (11.4, 3.3))
