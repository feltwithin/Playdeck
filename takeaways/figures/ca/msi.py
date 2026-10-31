from ca_fig import new, save, G, inp, outp, wire, late, logic, elm


def block(d, x, y, n_in, n_out, title, ins, outs, enable=False, step=0.6):
    """A decoder/mux box: top-left at (x, y); returns dicts of input and output pin points."""
    h = max(n_in, n_out) * step + 0.6
    w = 1.8
    for a, b in (((x, y), (x + w, y)), ((x + w, y), (x + w, y - h)), ((x + w, y - h), (x, y - h)), ((x, y - h), (x, y))):
        d += elm.Line().at(a).to(b)
    d += elm.Label().at((x + w / 2, y - 0.35)).label(title, fontsize=12)
    pins_in, pins_out = {}, {}
    for k, name in enumerate(ins):
        p = (x, y - 0.9 - k * step - (h - 1.2 - (n_in - 1) * step) / 2)
        d += elm.Label().at((x + 0.25, p[1])).label(name, "right", fontsize=11)
        pins_in[name] = p
    for k, name in enumerate(outs):
        p = (x + w, y - 0.6 - k * step)
        d += elm.Label().at((x + w - 0.2, p[1])).label(name, "left", fontsize=11)
        pins_out[name] = p
    if enable:
        p = (x + w / 2, y - h)
        d += elm.Label().at((p[0], p[1] + 0.25)).label("E", "top", fontsize=11)
        pins_in["E"] = p
    return pins_in, pins_out, h


# Lec 7 p.9: 2x4 decoder, F0 = X'Y' ... F3 = XY.
d = new()
TOP, BOT = 2.6, -5.4
nx = G(d, logic.Not, (0.9, 1.9)); ny = G(d, logic.Not, (nx.out[0] + 1.8, 1.1))
rails = {"X": 0.4, "X'": nx.out[0] + 0.8, "Y": nx.out[0] + 1.3, "Y'": ny.out[0] + 0.8}
for v in ("X", "Y"):
    d += elm.Line().at((rails[v], TOP)).to((rails[v], BOT))
    d += elm.Label().at((rails[v], TOP)).label(v, "top")
for v, g in (("X", nx), ("Y", ny)):
    d += elm.Dot().at((rails[v], g.in1[1]))
    d += elm.Line().at((rails[v], g.in1[1])).to(g.in1)
    d += elm.Line().at(g.out).to((rails[v + "'"], g.out[1]))
    d += elm.Line().at((rails[v + "'"], g.out[1])).to((rails[v + "'"], BOT))
gx = rails["Y'"] + 1.2
gates = [G(d, logic.And, (gx, y)) for y in (0, -1.6, -3.2, -4.8)]
picks = [("X'", "Y'"), ("X'", "Y"), ("X", "Y'"), ("X", "Y")]
for g, (p, q), name in zip(gates, picks, ["$F_0 = X'Y'$", "$F_1 = X'Y$", "$F_2 = XY'$", "$F_3 = XY$"]):
    for pin, r in ((g.in1, p), (g.in2, q)):
        d += elm.Dot().at((rails[r], pin[1]))
        d += elm.Line().at((rails[r], pin[1])).to(pin)
    outp(d, g.out, name)
save(d, "msi-dec2x4")

# Lec 7 p.12: full adder from a 3x8 decoder and two OR gates.
d = new()
pi, po, h = block(d, 0, 0, 3, 8, "3x8 Dec", ["$S_2$", "$S_1$", "$S_0$"], [str(k) for k in range(8)])
for name, v in zip(["$S_2$", "$S_1$", "$S_0$"], "xyz"):
    inp(d, pi[name], v)
s = G(d, logic.Or, (4.4, -1.0), n=4)
c = G(d, logic.Or, (4.4, -3.6), n=4)
for k, pin in zip((1, 2, 4, 7), (s.in1, s.in2, s.in3, s.in4)):
    late(d, po[str(k)], pin, back=0.3 + 0.25 * (k % 4))
for k, pin in zip((3, 5, 6, 7), (c.in1, c.in2, c.in3, c.in4)):
    late(d, po[str(k)], pin, back=1.4 + 0.2 * (k - 3))
d += elm.Dot().at((s.in4[0] - 1.05, po["7"][1]))
outp(d, s.out, "S"); outp(d, c.out, "C")
save(d, "msi-dec-fa")

# Lec 7 p.33: 3x8 decoder from two 2x4 decoders with enable and an inverter.
d = new()
outs = ["0", "1", "2", "3"]
ti, to, h = block(d, 3, 0, 2, 4, "2x4 Dec", ["$S_1$", "$S_0$"], outs, enable=True)
bi, bo, _ = block(d, 3, -5.2, 2, 4, "2x4 Dec", ["$S_1$", "$S_0$"], outs, enable=True)
for k, o in enumerate(outs):
    outp(d, to[o], f"$F_{k}$"); outp(d, bo[o], f"$F_{k + 4}$")
for name, v, x in (("$S_1$", "x", 0.8), ("$S_0$", "y", 1.4)):
    d += elm.Line().at((x, 1.0)).to((x, bi[name][1]))
    d += elm.Label().at((x, 1.0)).label(v, "top")
    for pins in (ti, bi):
        d += elm.Dot().at((x, pins[name][1]))
        d += elm.Line().at((x, pins[name][1])).to(pins[name])
# w enables the bottom decoder; w' (through the inverter) enables the top one.
wy = -9.4
d += elm.Line().at((0, wy)).to((bi["E"][0], wy)).label("w", "left")
d += elm.Line().at((bi["E"][0], wy)).to(bi["E"])
d += elm.Dot().at((2.2, wy))
d += elm.Line().at((2.2, wy)).to((2.2, -4.9))
n = logic.Not().up().anchor("in1").at((2.2, -4.9)); d += n
d += elm.Line().at(n.out).to((2.2, -3.6))
d += elm.Line().at((2.2, -3.6)).to((ti["E"][0], -3.6))
d += elm.Line().at((ti["E"][0], -3.6)).to(ti["E"])
save(d, "msi-dec3x8")


def mux(d, x, y, ins, sels, title, step=0.6):
    """A mux box, top-left at (x, y): data pins on the left, Y on the right, selects underneath."""
    h = len(ins) * step + 0.6
    w = 1.6
    for a, b in (((x, y), (x + w, y)), ((x + w, y), (x + w, y - h)), ((x + w, y - h), (x, y - h)), ((x, y - h), (x, y))):
        d += elm.Line().at(a).to(b)
    d += elm.Label().at((x + w / 2, y - 0.3)).label(title, fontsize=11)
    pins = [(x, y - 0.6 - k * step) for k in range(len(ins))]
    for p, name in zip(pins, ins):
        if name:
            d += elm.Line().at(p).left(0.6).label(name, "left")
    out = (x + w, y - h / 2)
    for k, s in enumerate(sels):
        px = x + w / 2 + (k - (len(sels) - 1) / 2) * 0.6
        d += elm.Line().at((px, y - h)).down(0.6).label(s, "bottom", fontsize=12)
    return pins, out


# Lec 7 p.22: 4:1 mux = 2x4 decoder ANDs with a data input each, then an OR.
d = new()
TOP, BOT = 2.6, -5.6
ns1 = G(d, logic.Not, (0.9, 1.9)); ns0 = G(d, logic.Not, (ns1.out[0] + 1.8, 1.1))
rails = {"S1": 0.4, "S1'": ns1.out[0] + 0.8, "S0": ns1.out[0] + 1.3, "S0'": ns0.out[0] + 0.8}
for v, lab in (("S1", "$S_1$"), ("S0", "$S_0$")):
    d += elm.Line().at((rails[v], TOP)).to((rails[v], BOT))
    d += elm.Label().at((rails[v], TOP)).label(lab, "top")
for v, g in (("S1", ns1), ("S0", ns0)):
    d += elm.Dot().at((rails[v], g.in1[1]))
    d += elm.Line().at((rails[v], g.in1[1])).to(g.in1)
    d += elm.Line().at(g.out).to((rails[v + "'"], g.out[1]))
    d += elm.Line().at((rails[v + "'"], g.out[1])).to((rails[v + "'"], BOT))
gx = rails["S0'"] + 1.8
ands = [G(d, logic.And, (gx, y), n=3) for y in (0, -1.8, -3.6, -5.4)]
picks = [("S1'", "S0'"), ("S1'", "S0"), ("S1", "S0'"), ("S1", "S0")]
for k, (g, (p, q)) in enumerate(zip(ands, picks)):
    for pin, r in ((g.in1, p), (g.in2, q)):
        d += elm.Dot().at((rails[r], pin[1]))
        d += elm.Line().at((rails[r], pin[1])).to(pin)
    d += elm.Line().at(g.in3).to((rails["S0'"] + 0.6, g.in3[1]))
    d += elm.Label().at((rails["S0'"] + 0.6, g.in3[1])).label(f"$I_{k}$", "left", fontsize=12)
o = logic.Or(inputs=4).scale(2).right().anchor("in1").at((gx + 3.6, -1.2)); d += o
for g, pin, back in zip(ands, (o.in1, o.in2, o.in3, o.in4), (1.0, 0.5, 0.5, 1.0)):
    late(d, g.out, pin, back=back)
outp(d, o.out, "Y")
save(d, "msi-mux4")

# Lec 7 p.41: 8:1 mux from two 4:1 muxes and a 2:1 mux.
d = new()
_, o1 = mux(d, 0, 0, ["$I_0$", "$I_1$", "$I_2$", "$I_3$"], ["$S_1$", "$S_0$"], "4:1")
_, o2 = mux(d, 0, -4.6, ["$I_4$", "$I_5$", "$I_6$", "$I_7$"], ["$S_1$", "$S_0$"], "4:1")
p3, o3 = mux(d, 4.0, -1.0, ["", ""], ["$S_2$"], "2:1", step=1.2)
late(d, o1, p3[0], back=0.6); late(d, o2, p3[1], back=0.6)
outp(d, o3, "Y")
save(d, "msi-mux8")

# Lec 7 p.46: F(A,B,C) = m(0,1,3,6) on a 4:1 mux with inputs 1, C, 0, C'.
d = new()
_, o = mux(d, 0, 0, ["1", "C", "0", "$C'$"], ["A", "B"], "4:1")
outp(d, o, "F")
save(d, "msi-mux-fn")
