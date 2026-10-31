from ca_fig import new, save, G, inp, outp, wire, late, logic, elm


def box(d, x, y, w, h, text):
    d += elm.Line().at((x, y)).to((x + w, y))
    d += elm.Line().at((x + w, y)).to((x + w, y - h))
    d += elm.Line().at((x + w, y - h)).to((x, y - h))
    d += elm.Line().at((x, y - h)).to((x, y))
    d += elm.Label().at((x + w / 2, y - h / 2)).label(text)


# Lec 6 p.17: 4-bit ripple-carry adder, four full adders chained by their carries.
d = new()
W, H, GAP = 1.6, 1.4, 1.4
for k in range(4):
    i = 4 - k
    x = k * (W + GAP)
    box(d, x, 0, W, H, "FA")
    for dx, name in ((0.45, f"$Y_{i}$"), (1.15, f"$X_{i}$")):
        d += elm.Line().at((x + dx, 0)).up(0.8).label(name, "top")
    d += elm.Line().at((x + W / 2, -H)).down(0.8).label(f"$S_{i}$", "bottom")
    if k < 3:
        d += elm.Line().at((x + W + GAP, -H / 2)).to((x + W, -H / 2)).label(f"$C_{i}$", "top")
d += elm.Line().at((0, -H / 2)).left(1.0).label("$C_5$", "left")
d += elm.Line().at((3 * (W + GAP) + W + 1.0, -H / 2)).left(1.0).label("$C_1$", "right")
save(d, "cc2-ripple")

# Lec 6 p.31: full adder with the propagate P and generate G signals labelled.
d = new()
x1 = G(d, logic.Xor, (0, 0)); inp(d, x1.in1, "$X_i$"); inp(d, x1.in2, "$Y_i$")
a1 = G(d, logic.And, (0, -4.4)); inp(d, a1.in1, "$X_i$"); inp(d, a1.in2, "$Y_i$")
x2 = G(d, logic.Xor, (4.2, x1.out[1]))
a2 = G(d, logic.And, (4.2, -2.2))
wire(d, x1.out, x2.in1)
d += elm.Dot().at((2.9, x1.out[1]))
d += elm.Line().at((2.9, x1.out[1])).to((2.9, a2.in1[1]))
d += elm.Line().at((2.9, a2.in1[1])).to(a2.in1)
d += elm.Label().at((-0.8, -3.0)).label("$C_i$", "left")
d += elm.Line().at((-0.8, -3.0)).to((3.6, -3.0))
d += elm.Dot().at((3.6, -3.0))
d += elm.Line().at((3.6, -3.0)).to((3.6, x2.in2[1]))
d += elm.Line().at((3.6, x2.in2[1])).to(x2.in2)
d += elm.Line().at((3.6, -3.0)).to((3.6, a2.in2[1]))
d += elm.Line().at((3.6, a2.in2[1])).to(a2.in2)
outp(d, x2.out, "$S_i$", length=3.2)
o = G(d, logic.Or, (8.4, -2.5))
late(d, a2.out, o.in1); late(d, a1.out, o.in2)
outp(d, o.out, "$C_{i+1}$")
d += elm.Label().at((2.4, 0.45)).label("$P_i$")
d += elm.Label().at((2.4, -4.0)).label("$G_i$")
save(d, "cc2-pg")

# Lec 6 p.33: flattened carry C_{i+2} = G_{i+1} + P_{i+1}G_i + P_{i+1}P_iC_i, two levels.
d = new()
big = dict(inputs=3)
a3 = logic.And(**big).scale(1.8).right().anchor("in1").at((0, 0)); d += a3
for pin, name in ((a3.in1, "$P_{i+1}$"), (a3.in2, "$P_i$"), (a3.in3, "$C_i$")):
    inp(d, pin, name)
a2 = logic.And(inputs=2).scale(1.8).right().anchor("in1").at((0, -3.2)); d += a2
inp(d, a2.in1, "$P_{i+1}$"); inp(d, a2.in2, "$G_i$")
o = logic.Or(**big).scale(1.8).right().anchor("in1").at((6.0, -1.6)); d += o
late(d, a3.out, o.in1); late(d, a2.out, o.in2, back=1.0)
d += elm.Line().at((-0.8, -5.6)).to((0, -5.6)).label("$G_{i+1}$", "left")
late(d, (0, -5.6), o.in3, back=0.4)
outp(d, o.out, "$C_{i+2}$")
save(d, "cc2-flat")
