"""K-map figures with loops, as plain SVG in the same layout as the KMap widget.

    from kmap_fig import kmap
    kmap("km-algo", "ABCD", ones=[2, 3, 4, 5], loops=[[4, 5], [2, 3]], terms=["A'BC'", "A'B'C"])

Default axes match logic.ts kmapAxes: 4 variables put the last two down the side
(rows=CD) and the first two across the top (cols=AB); 2-3 variables put the
first one down the side. Every loop is a list of minterms; a loop that wraps an
edge is drawn in pieces, like the widget.
"""

GRAY = {1: ["0", "1"], 2: ["00", "01", "11", "10"]}
INK = "#1a1a1a"
MUTED = "#9a9a9a"
COLORS = ["#3b5bdb", "#2f9e44", "#e8590c", "#7048e8", "#c2255c", "#0c8599"]
CELL = 56


def _axes(vars, rows, cols):
    if rows and cols:
        return list(rows), list(cols)
    if len(vars) == 4:
        return [vars[2], vars[3]], [vars[0], vars[1]]
    return [vars[0]], list(vars[1:])


def _grid(vars, rows, cols):
    out = []
    for r in GRAY[len(rows)]:
        line = []
        for c in GRAY[len(cols)]:
            bit = dict(zip(rows, r)) | dict(zip(cols, c))
            line.append(int("".join(bit[v] for v in vars), 2))
        out.append(line)
    return out


def _runs(xs):
    out = []
    for x in sorted(set(xs)):
        if out and out[-1][-1] == x - 1:
            out[-1].append(x)
        else:
            out.append([x])
    return out


def _term_svg(term, x, y, color):
    """A term like A'BC' with primes as tspans."""
    return f'<text x="{x}" y="{y}" font-family="serif" font-style="italic" font-size="18" fill="{color}">{term}</text>'


def kmap(name, vars, ones, dcs=(), loops=(), terms=(), rows=None, cols=None, zeros_shown=True, pos=False):
    vars = list(vars)
    rows, cols = _axes(vars, rows, cols)
    grid = _grid(vars, rows, cols)
    nr, nc = len(grid), len(grid[0])
    left, top = 70, 48
    w, h = nc * CELL, nr * CELL
    width = left + w + 20
    # Legend lines: each loop's term in its colour, wrapped to the figure width.
    lines, x = [[]], left
    for i, term in enumerate(terms):
        tw = 14 + 11 * len(term)
        if lines[-1] and x + tw > width:
            lines.append([])
            x = left
        lines[-1].append((i, term, x))
        x += tw
    height = top + h + 16 + (28 * len(lines) + 12 if terms else 0)
    p = [f'<svg xmlns="http://www.w3.org/2000/svg" width="{width}" height="{height}" viewBox="0 0 {width} {height}">']
    p.append(f'<g font-family="ui-monospace, Menlo, monospace" fill="{INK}">')
    # Axis names and labels.
    p.append(f'<text x="{left - 8}" y="{top - 26}" text-anchor="end" font-family="serif" font-style="italic" font-size="15">{"".join(rows)}\\{"".join(cols)}</text>')
    for k, lab in enumerate(GRAY[len(cols)]):
        p.append(f'<text x="{left + k * CELL + CELL / 2}" y="{top - 10}" text-anchor="middle" font-size="14" fill="#666">{lab}</text>')
    for k, lab in enumerate(GRAY[len(rows)]):
        p.append(f'<text x="{left - 10}" y="{top + k * CELL + CELL / 2 + 5}" text-anchor="end" font-size="14" fill="#666">{lab}</text>')
    # Cells.
    for r, line in enumerate(grid):
        for c, m in enumerate(line):
            x, y = left + c * CELL, top + r * CELL
            p.append(f'<text x="{x + 4}" y="{y + 12}" font-size="10" fill="{MUTED}">{m}</text>')
            v = "1" if m in ones else "X" if m in dcs else ("0" if zeros_shown else "")
            # A POS map loops the 0s, so they get the ink instead of the 1s.
            strong = v in ("0", "X") if pos else v in ("1", "X")
            color = INK if strong else "#c4c4c4"
            weight = "700" if strong else "400"
            p.append(f'<text x="{x + CELL / 2}" y="{y + CELL / 2 + 7}" text-anchor="middle" font-size="20" font-weight="{weight}" fill="{color}">{v}</text>')
    for r in range(1, nr):
        p.append(f'<line x1="{left}" y1="{top + r * CELL}" x2="{left + w}" y2="{top + r * CELL}" stroke="#d0d0d0" stroke-width="1"/>')
    for c in range(1, nc):
        p.append(f'<line x1="{left + c * CELL}" y1="{top}" x2="{left + c * CELL}" y2="{top + h}" stroke="#d0d0d0" stroke-width="1"/>')
    p.append(f'<rect x="{left}" y="{top}" width="{w}" height="{h}" rx="10" fill="none" stroke="{INK}" stroke-width="1.6"/>')
    # Loops: one rounded rectangle per (row run, column run) piece. A loop that
    # wraps an edge runs its pieces off the map there (clipped), so they read as open ends.
    pos = {m: (r, c) for r, line in enumerate(grid) for c, m in enumerate(line)}
    p.append(f'<clipPath id="{name}-map"><rect x="{left}" y="{top}" width="{w}" height="{h}"/></clipPath>')
    p.append(f'<g clip-path="url(#{name}-map)">')
    off = CELL / 2
    for i, loop in enumerate(loops):
        color = COLORS[i % len(COLORS)]
        inset = 4 + (i % 3) * 3
        rr = _runs(pos[m][0] for m in loop)
        cr = _runs(pos[m][1] for m in loop)
        for a in rr:
            for b in cr:
                x0, x1 = left + b[0] * CELL + inset, left + (b[-1] + 1) * CELL - inset
                y0, y1 = top + a[0] * CELL + inset, top + (a[-1] + 1) * CELL - inset
                if len(cr) > 1:
                    x0, x1 = (x0 - off, x1) if b[0] == 0 else (x0, x1 + off)
                if len(rr) > 1:
                    y0, y1 = (y0 - off, y1) if a[0] == 0 else (y0, y1 + off)
                p.append(
                    f'<rect x="{x0}" y="{y0}" width="{x1 - x0}" height="{y1 - y0}" '
                    f'rx="12" fill="{color}" fill-opacity="0.08" stroke="{color}" stroke-width="2.5"/>'
                )
    p.append("</g>")
    for k, line in enumerate(lines):
        for i, term, x in line:
            p.append(_term_svg(term, x, top + h + 34 + 28 * k, COLORS[i % len(COLORS)]))
    p.append("</g></svg>")
    with open(f"{name}.svg", "w") as f:
        f.write("\n".join(p))
