"""Two-set Venn diagrams with the elements written in, in the Dojo house style (ink outlines,
blue accent for the shaded region, transparent background)."""

import stats_fig as f
from matplotlib.patches import Circle, Rectangle

plt = f.plt
INK, BLUE = f.INK, f.BLUE

CA, CB, R = (-0.62, 0.0), (0.62, 0.0), 1.0


def venn(name, a_name, b_name, a_only, both, b_only, outside=(), shade=None, size=(4.2, 2.7)):
    """shade: None, "union" or "intersection". Elements are strings placed in their regions."""
    fig, ax = plt.subplots(figsize=size)
    ax.set_xlim(-2.35, 2.35)
    ax.set_ylim(-1.45, 1.45)
    ax.set_aspect("equal")
    ax.axis("off")
    ax.add_patch(Rectangle((-2.3, -1.4), 4.6, 2.8, fill=False, ec=INK, lw=1.3, zorder=4))
    ca = Circle(CA, R, fc="none", ec=INK, lw=1.3, zorder=4)
    cb = Circle(CB, R, fc="none", ec=INK, lw=1.3, zorder=4)
    if shade in ("union", "intersection"):
        # A flat tint (the accent at 35% on white), so overlapping fills don't darken.
        tint = tuple(0.65 + 0.35 * c for c in f.matplotlib.colors.to_rgb(BLUE))
        if shade == "union":
            for c in (CA, CB):
                ax.add_patch(Circle(c, R, fc=tint, ec="none", zorder=1))
        else:
            fill = Circle(CA, R, fc=tint, ec="none", zorder=1)
            ax.add_patch(fill)
            fill.set_clip_path(Circle(CB, R, transform=ax.transData))
    ax.add_patch(ca)
    ax.add_patch(cb)
    ax.text(-1.5, 0.95, a_name, color=INK, fontsize=14, ha="center", va="center", zorder=5)
    ax.text(1.5, 0.95, b_name, color=INK, fontsize=14, ha="center", va="center", zorder=5)

    def put(items, cx, cy):
        n = len(items)
        for i, s in enumerate(items):
            y = cy + (n - 1) / 2 * 0.36 - i * 0.36
            ax.text(cx, y, s, color=INK, fontsize=13, ha="center", va="center", zorder=5)

    put(a_only, -1.12, 0.0)
    put(both, 0.0, 0.0)
    put(b_only, 1.12, 0.0)
    put(outside, 1.85, -1.1)
    f.save(fig, name)
