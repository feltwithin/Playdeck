from geo_fig import Geo, BLUE, ORANGE
a, b, c, d = 1.2, 2.0, 3.6, 1.4
g = Geo(xlim=(-0.5, a + c + 0.6), ylim=(-0.6, b + d + 0.5), size=(5.0, 3.6))
W, H = a + c, b + d
g.poly([(0, 0), (a, b), (W, H), (c, d)])
for p, q in (((0, 0), (W, 0)), ((W, 0), (W, H)), ((W, H), (0, H)), ((0, H), (0, 0))):
    g.seg(p, q)
for p, q in (((c, 0), (c, d)), ((c, d), (W, d)), ((0, b), (a, b)), ((a, b), (a, H))):
    g.seg(p, q, dashed=True)
g.arrow((0, 0), (a, b), r"\vec{u}", dx=-14, dy=4)
g.arrow((0, 0), (c, d), r"\vec{v}", color=ORANGE, dy=-14, dx=12)
g.label(c / 2, -0.38, r"c")
g.label(c + a / 2, -0.38, r"a")
g.label(W + 0.3, d / 2, r"d")
g.label(W + 0.3, d + b / 2, r"b")
g.label(-0.3, b / 2, r"b")
g.label(-0.3, b + d / 2, r"d")
g.label(a / 2, H + 0.3, r"a")
g.label(a + c / 2, H + 0.3, r"c")
g.save()
