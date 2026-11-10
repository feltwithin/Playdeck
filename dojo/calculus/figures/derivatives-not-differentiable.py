import numpy as np
from playdeck_fig import Plot

# One curve with a corner at x=-3, a jump at x=1 and a vertical tangent at x=4 (Stewart §2.2 #39-42 style).
p = Plot(xlim=(-5.6, 6.6), ylim=(-0.4, 4.2), xticks=[-3, 1, 4], yticks=[], size=(6.2, 3.4))
p.fn(lambda x: 2.5 + 0.9 * (x + 3), domain=(-5.2, -3))
p.fn(lambda x: 2.5 - 0.475 * (x + 3), domain=(-3, 1))
p.closed_point(1, 0.6)
p.fn(lambda x: 2.6 + 0.6 * np.cbrt(x - 4), domain=(1, 6.3), n=2000)
p.open_point(1, 2.6 + 0.6 * np.cbrt(-3))
p.vguide(4, 0, 2.6)
p.save()
