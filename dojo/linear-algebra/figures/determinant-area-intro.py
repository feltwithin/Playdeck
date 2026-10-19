from vec_fig import Plot, BLUE, ORANGE
p = Plot(xlim=(-0.4, 5.0), ylim=(-0.4, 3.6), xticks=range(1, 5), yticks=range(1, 4), xlabel="x", ylabel="y", size=(4.6, 3.4))
p.ax.fill([0, 3, 4, 1], [0, 1, 3, 2], color=BLUE, alpha=0.14, lw=0, zorder=1)
p.ax.plot([3, 4, 1], [1, 3, 2], color=BLUE, lw=1.2, ls=(0, (4, 3)), zorder=2)
p.ax.annotate("", xy=(3, 1), xytext=(0, 0), arrowprops=dict(arrowstyle="-|>", color=BLUE, lw=2.2, shrinkA=0, shrinkB=0), zorder=6)
p.ax.annotate("", xy=(1, 2), xytext=(0, 0), arrowprops=dict(arrowstyle="-|>", color=ORANGE, lw=2.2, shrinkA=0, shrinkB=0), zorder=6)
p.label(1.7, 0.45, r"\vec{u}", color=BLUE, dy=-6)
p.label(0.5, 1.15, r"\vec{v}", color=ORANGE, dx=-10)
p.save()
