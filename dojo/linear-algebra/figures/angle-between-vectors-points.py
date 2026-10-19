import math
from geo_fig import Geo, BLUE, ORANGE
g = Geo(xlim=(-0.5, 4.8), ylim=(-0.5, 4.0))
A, B, C = (0, 0), (2.7, 3.5), (4.2, 0.9)
g.seg(B, C)
g.arrow(A, B, r"\overrightarrow{AB}", dx=-18, dy=6)
g.arrow(A, C, r"\overrightarrow{AC}", dx=4, dy=-14)
g.arc(A, 0.9, math.degrees(math.atan2(C[1], C[0])), math.degrees(math.atan2(B[1], B[0])), r"\theta", lr=1.25)
g.dot(A, "A", dx=-9, dy=-9); g.dot(B, "B", dx=0, dy=11); g.dot(C, "C", dx=10, dy=-6)
g.save()
