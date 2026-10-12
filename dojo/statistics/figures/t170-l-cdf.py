"""CDF built from the PMF 0.1, 0.3, 0.4, 0.2: steps at 0.1, 0.4, 0.8, 1."""
import sys

sys.path.insert(0, "../../../.claude/skills/playdeck-dojo/figures")
from playdeck_fig import Plot

xs, F = [0, 1, 2, 3], [0.1, 0.4, 0.8, 1.0]
p = Plot(xlim=(-1.2, 4.2), ylim=(-0.06, 1.15), xticks=[0, 1, 2, 3],
         yticks={0.1: "0.1", 0.4: "0.4", 0.8: "0.8", 1.0: "1"}, xlabel="x", ylabel="F(x)")
p.line([-1.2, 0], [0, 0])
for i, x in enumerate(xs):
    end = xs[i + 1] if i + 1 < len(xs) else 4.2
    p.line([x, end], [F[i], F[i]])
    p.closed_point(x, F[i])
    if i + 1 < len(xs):
        p.open_point(end, F[i])
p.save()
