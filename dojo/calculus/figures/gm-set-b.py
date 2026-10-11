"""Practice set B: four dot plots I-IV for n = 1..8."""

from gm_panels import grid

grid([[9, 7, 5, 3, 1, -1, -3, -5],
      [0, 1, 3, 6, 10, 15, 21, 28],
      [8, 4, 2, 1, 2, 4, 8, 16],
      [6, 2, 6, 2, 6, 2, 6, 2]],
     ["I", "II", "III", "IV"], 2, 2, (7.4, 5.4))
