from ca_fig import new, save, G, inp, outp, wire, late, tie, caption, logic, elm

# Basic gate symbols in a row.
d = new(fontsize=14)
x = 0
for cls, name in [(logic.Not, "NOT"), (logic.And, "AND"), (logic.Or, "OR"), (logic.Nand, "NAND"),
                  (logic.Nor, "NOR"), (logic.Xor, "XOR"), (logic.Xnor, "XNOR")]:
    g = G(d, cls, (x, 0))
    caption(d, (g.in1[0] + g.out[0]) / 2, -1.3, name)
    x += 3.4
save(d, "lg-gates")

# Lec 4 p.10: analyse this circuit.
d = new()
na = G(d, logic.Not, (0, 0)); inp(d, na.in1, "A")
nb = G(d, logic.Not, (0, -1.6)); inp(d, nb.in1, "B")
a1 = G(d, logic.And, (3.4, -0.3))
wire(d, na.out, a1.in1); wire(d, nb.out, a1.in2)
o1 = G(d, logic.Or, (7.4, -0.5))
wire(d, a1.out, o1.in1)
d += elm.Label().at((-0.8, -2.8)).label("C", "left")
late(d, (-0.8, -2.8), o1.in2)
n3 = G(d, logic.Not, o1.out)
outp(d, n3.out, "$F_4$")
save(d, "lg-analyze")

# NAND-only NOT, AND, OR (Lec 4 p.12).
d = new(fontsize=14)
g = G(d, logic.Nand, (0, 0)); p = tie(d, g); d += elm.Line().at(p).left(0.6).label("x", "left")
outp(d, g.out, "$x'$")
caption(d, 1.2, -1.6, "NOT")
g1 = G(d, logic.Nand, (5.2, 0)); inp(d, g1.in1, "x"); inp(d, g1.in2, "y")
g2 = G(d, logic.Nand, (8.8, 0)); p = tie(d, g2); wire(d, g1.out, p)
outp(d, g2.out, "$xy$")
caption(d, 8.0, -1.6, "AND")
ga = G(d, logic.Nand, (15.0, 0.8)); p = tie(d, ga); d += elm.Line().at(p).left(0.6).label("x", "left")
gb = G(d, logic.Nand, (15.0, -1.4)); p = tie(d, gb); d += elm.Line().at(p).left(0.6).label("y", "left")
gc = G(d, logic.Nand, (18.6, -0.1))
wire(d, ga.out, gc.in1); wire(d, gb.out, gc.in2)
outp(d, gc.out, "$x + y$")
caption(d, 17.2, -2.9, "OR")
save(d, "lg-nand-universal")

# NOR-only NOT, AND, OR (Lec 4 p.13).
d = new(fontsize=14)
g = G(d, logic.Nor, (0, 0)); p = tie(d, g); d += elm.Line().at(p).left(0.6).label("x", "left")
outp(d, g.out, "$x'$")
caption(d, 1.2, -1.6, "NOT")
g1 = G(d, logic.Nor, (5.2, 0)); inp(d, g1.in1, "x"); inp(d, g1.in2, "y")
g2 = G(d, logic.Nor, (8.8, 0)); p = tie(d, g2); wire(d, g1.out, p)
outp(d, g2.out, "$x + y$")
caption(d, 8.0, -1.6, "OR")
ga = G(d, logic.Nor, (15.0, 0.8)); p = tie(d, ga); d += elm.Line().at(p).left(0.6).label("x", "left")
gb = G(d, logic.Nor, (15.0, -1.4)); p = tie(d, gb); d += elm.Line().at(p).left(0.6).label("y", "left")
gc = G(d, logic.Nor, (18.6, -0.1))
wire(d, ga.out, gc.in1); wire(d, gb.out, gc.in2)
outp(d, gc.out, "$xy$")
caption(d, 17.2, -2.9, "AND")
save(d, "lg-nor-universal")


def two_level(first, second, name, groups, out):
    """Each group of literals feeds a first-level gate (a one-literal group goes straight in)."""
    d = new()
    y = 0
    items = []
    for grp in groups:
        if len(grp) == 1:
            items.append(("lit", grp[0], y - 0.3))
            y -= 1.2
            continue
        g = G(d, first, (0, y), n=len(grp))
        for k, name_ in enumerate(grp):
            inp(d, getattr(g, f"in{k + 1}"), name_)
        items.append(("gate", g))
        y -= 2.2
    final = G(d, second, (4.6, -1.6), n=len(groups))
    for k, item in enumerate(items):
        pin = getattr(final, f"in{k + 1}")
        if item[0] == "gate":
            wire(d, item[1].out, pin)
        else:
            start = (-0.8, item[2])
            d += elm.Label().at(start).label(item[1], "left")
            late(d, start, pin)
    outp(d, final.out, out)
    save(d, name)


# Lec 4 pp.14-17: F = AB + C'D + E as AND-OR and NAND-NAND; G = (A+B)(C'+D)E as OR-AND and NOR-NOR.
two_level(logic.And, logic.Or, "lg-sop-and-or", [["A", "B"], ["$C'$", "D"], ["E"]], "F")
two_level(logic.Nand, logic.Nand, "lg-sop-nand", [["A", "B"], ["$C'$", "D"], ["$E'$"]], "F")
two_level(logic.Or, logic.And, "lg-pos-or-and", [["A", "B"], ["$C'$", "D"], ["E"]], "G")
two_level(logic.Nor, logic.Nor, "lg-pos-nor", [["A", "B"], ["$C'$", "D"], ["$E'$"]], "G")
