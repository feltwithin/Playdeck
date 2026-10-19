import math
from angle_fig import angle_figure
r, t = 6, 40
angle_figure((r * math.cos(math.radians(t)), r * math.sin(math.radians(t))), name="a", theta=r"\theta",
             head_label="A", foot_label="X", ticks=False, xlim=(-0.6, 5.6), ylim=(-0.6, 4.7), arc_r=1.2).save()
