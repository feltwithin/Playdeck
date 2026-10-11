"""Lesson example: four dot plots I-IV for n = 1..9."""

from gm_panels import grid

grid([[3, 7, 10, 12, 13, 12, 10, 7, 3],
      [18, 16, 14, 12, 10, 8, 6, 4, 2],
      [1, 2, 4, 7, 11, 16, 22, 29, 37],
      [9, 6, 4, 3, 2.3, 1.9, 1.7, 1.6, 1.5]],
     ["I", "II", "III", "IV"], 2, 2, (7.4, 5.4))
