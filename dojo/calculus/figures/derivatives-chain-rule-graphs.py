from playdeck_fig import Plot, BLUE, ORANGE

# Slides ch.3 p.30 = Stewart §2.5 #65: f through (-1,1),(0,0),(2,4),(6,3); g through (0,6),(2,0),(5,2).
p = Plot(xlim=(-1.4, 7.6), ylim=(-0.6, 6.6), xticks=range(1, 8), yticks=range(1, 7), size=(6.2, 4.8), origin=True)
p.ax.set_xticks(range(-1, 8), minor=True)
p.ax.grid(True, which="both", color="#e3e3e3", lw=0.8, zorder=0)
p.line([-1, 0, 2, 7.4], [1, 0, 4, 4 - 5.4 / 4], color=ORANGE)
p.line([0, 2, 7.4], [6, 0, 2 / 3 * 5.4], color=BLUE)
p.label(4.6, 3.35, "f", color=ORANGE, dy=10)
p.label(4.6, 1.73, "g", color=BLUE, dy=-12)
p.save()
