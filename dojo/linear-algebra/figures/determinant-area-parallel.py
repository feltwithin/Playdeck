from vec_fig import Plot, BLUE, ORANGE
p = Plot(xlim=(-0.4, 5.0), ylim=(-0.4, 3.0), xticks=range(1, 5), yticks=range(1, 3), xlabel="x", ylabel="y", size=(4.6, 3.0))
p.ax.annotate("", xy=(4, 2), xytext=(0, 0.06), arrowprops=dict(arrowstyle="-|>", color=ORANGE, lw=2.2, shrinkA=0, shrinkB=0), zorder=5)
p.ax.annotate("", xy=(2, 1), xytext=(0, -0.06), arrowprops=dict(arrowstyle="-|>", color=BLUE, lw=2.2, shrinkA=0, shrinkB=0), zorder=6)
p.label(1.2, 0.35, r"\vec{u}", color=BLUE, dy=-8)
p.label(3.0, 1.55, r"\vec{v}", color=ORANGE, dx=-12, dy=8)
p.save()
