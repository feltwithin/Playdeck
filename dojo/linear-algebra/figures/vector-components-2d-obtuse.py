import math
from angle_fig import angle_figure
r, t = 5, 125
angle_figure((r * math.cos(math.radians(t)), r * math.sin(math.radians(t))), name="a", theta=r"\theta",
             head_label="A", foot_label="X", ticks=False, xlim=(-4.2, 1.4), ylim=(-0.6, 4.7), arc_r=0.9).save()
