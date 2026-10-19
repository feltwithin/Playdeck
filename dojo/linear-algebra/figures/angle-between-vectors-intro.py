import math
from geo_fig import Geo, BLUE, ORANGE
g = Geo(xlim=(-0.4, 4.6), ylim=(-0.4, 3.4))
a = (1.2, 2.9)
b = (4.1, 0.9)
g.arrow((0, 0), a, r"\vec{a}", dx=-13, dy=4)
g.arrow((0, 0), b, r"\vec{b}", color=BLUE, dx=2, dy=-13)
g.arc((0, 0), 0.95, math.degrees(math.atan2(b[1], b[0])), math.degrees(math.atan2(a[1], a[0])), r"\theta", lr=1.3)
g.dot((0, 0))
g.save()
