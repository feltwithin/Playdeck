"""Practice set C: four dot plots I-IV for n = 1..8."""

from gm_panels import grid

grid([[4, 4, 4, 4, 4, 4, 4, 4],
      [1, 2, 2, 3, 3, 4, 4, 5],
      [10, 8, 8, 5, 5, 5, 2, 1],
      [3, 5, 7, 7, 6, 4, 2, 1]],
     ["I", "II", "III", "IV"], 2, 2, (7.4, 5.4), hlines=())
