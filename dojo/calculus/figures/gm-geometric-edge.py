"""c_n = 2(1)^n stays at 2; d_n = 2(-1)^n flips between -2 and 2."""

from gm_panels import grid

c = [2] * 6
d = [2 * (-1) ** n for n in range(1, 7)]
grid([c, d], ["$c_n = 2(1)^n$", "$d_n = 2(-1)^n$"], 1, 2, (8.6, 3.4), hlines=(2, -2), pad=0.35)
