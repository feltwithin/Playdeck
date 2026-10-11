"""Practice set A: four dot plots I-IV for n = 1..8."""

from gm_panels import grid

grid([[2, 4, 6, 8, 10, 12, 14, 16],
      [20, 14, 10, 7, 5, 4, 3.5, 3.2],
      [1, 3, 6, 8, 7, 5, 3, 1],
      [3, 3.5, 4.5, 6, 8, 11, 15, 20]],
     ["I", "II", "III", "IV"], 2, 2, (7.4, 5.4))
