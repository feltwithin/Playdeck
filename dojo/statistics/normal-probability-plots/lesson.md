---
topic: normal-probability-plots
title: Normal Probability Plots
order: 80
kps:
  - key: normal-probability-plots
    title: Normal probability plots
    prerequisites: [median-and-quartiles/quartiles-and-iqr]
---

# Lesson: full
:: id=normal-probability-plots-lesson minutes=45 title="Normal probability plots"

## Is it bell-shaped? A plot that turns the question into a line
:: role=tutorial kp=normal-probability-plots

Many of the methods you will meet later assume that the data come from a **normal** (bell-shaped) distribution. Before trusting such a method, we want to check that the assumption is believable. A histogram can show a bell shape, but with only ten or fifteen measurements a histogram is too coarse: its shape changes a lot with the class width you choose.

A **normal probability plot** answers the same question with a much easier test: *do the points lie along a straight line?* Straight-line patterns are easy to judge by eye, even with a small sample, and the way the points depart from a line tells you *how* the data differ from a bell shape.

The plot pairs each observation with the value a perfectly bell-shaped sample would have at the same rank. Building it takes three steps: rank the data, turn each rank into a fraction of the data, and turn each fraction into a standard bell-curve value. The next two sections explain the last two steps.

---

:: role=check kp=normal-probability-plots id=normal-probability-plots-lesson-check-0
? On a normal probability plot, which pattern supports the idea that the data come from a bell-shaped distribution?

1. The points scatter with no pattern at all.
2. The points lie close to a straight line.
3. The points trace out a bell shape.
4. The points sit in a horizontal band.
5. The points pile up in one corner.

**Correct:** 2

**Solution:**
**Step:** Recall that a normal probability plot places the $j$th smallest value at $(x_{(j)}, z_j)$ with $p_j = \dfrac{j - 0.5}{n}$ and $z_j = \Phi^{-1}(p_j)$; data are approximately normal when the points follow a straight line. The whole point of the plot is to turn "is it bell-shaped?" into "is it a line?". A normal sample gives points close to a straight line, so option 2. The points never draw a bell (option 3): the bell shape has been straightened out by the z-quantile axis.

---

## Ranks and plotting positions
:: role=tutorial kp=normal-probability-plots

Sort the $n$ observations from smallest to largest and write them $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$. The number $j$ is the **rank** of $x_{(j)}$: the $j$-th smallest.

About what fraction of the data lies at or below $x_{(j)}$? It is tempting to say $j/n$, but then the largest value would sit at the fraction $1$, which no bell curve ever reaches. The standard fix is to put each value in the *middle* of its own slice of size $\frac{1}{n}$. The **plotting position** of the $j$-th smallest value is

$$p_j = \frac{j - 0.5}{n}.$$

For $n = 5$ the plotting positions are $0.1, 0.3, 0.5, 0.7, 0.9$: five evenly spaced slices of width $0.2$, each value marked at the centre of its slice. For $n = 10$ they are $0.05, 0.15, 0.25, \dots, 0.95$.

---

:: role=check kp=normal-probability-plots id=normal-probability-plots-lesson-check-0b
? A sample has $n = 4$ observations. Find the plotting position $p_j$ of the **third smallest** value.

**Answer:** 0.625

**Solution:**
**Step:** Recall the plotting position of the $j$th smallest of $n$ observations, $p_j = \dfrac{j - 0.5}{n}$. The plotting position of the $j$-th smallest value is $p_j = \dfrac{j - 0.5}{n}$. Here $j = 3$ and $n = 4$, so $p_3 = \dfrac{3 - 0.5}{4} = \dfrac{2.5}{4} = 0.625$. The four positions are $0.125, 0.375, 0.625, 0.875$, evenly spaced, and $0.625$ is the third.

---

## From a fraction to a z-quantile
:: role=tutorial kp=normal-probability-plots

The **z-quantile** of a fraction $p$ is the number $z$ that has the fraction $p$ of a standard bell curve (centre $0$, spread $1$) below it. You do not have to compute it: it comes from a table. A few things about it are worth knowing:

- $p = 0.5$ gives $z = 0$, the centre of the curve.
- Fractions below $0.5$ give negative $z$, and fractions above $0.5$ give positive $z$.
- The table is symmetric: the z-quantile of $1 - p$ is minus that of $p$.

Here are the z-quantiles you need for a sample of $n = 5$:

| Rank $j$ | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Position $p_j$ | 0.1 | 0.3 | 0.5 | 0.7 | 0.9 |
| z-quantile | $-1.28$ | $-0.52$ | $0$ | $0.52$ | $1.28$ |

Why the plot is a line when the data are normal: if $X$ is a normal measurement with mean $\mu$ and standard deviation $\sigma$, then its value at a given rank is about $x = \mu + \sigma z$. Plotting $x_{(j)}$ against $z_j$ should therefore follow a straight line that crosses $z = 0$ at the mean $\mu$ and climbs by $\sigma$ in $x$ for every step of $1$ in $z$.

On our plots the horizontal axis is the data value $x$ and the vertical axis is the z-quantile.

---

## Example: building a normal probability plot
:: role=example kp=normal-probability-plots id=normal-probability-plots-sec1

Five VS-100 sensors had response times, in milliseconds, of $52, 47, 49, 55, 50$. Build the normal probability plot, and decide whether a normal model looks reasonable.

**Step 1: sort and rank.** In increasing order the times are $47, 49, 50, 52, 55$, so $x_{(1)} = 47$, $x_{(2)} = 49$, and so on up to $x_{(5)} = 55$.

**Step 2: plotting positions.** With $n = 5$, $p_j = \dfrac{j - 0.5}{5}$ gives $0.1, 0.3, 0.5, 0.7, 0.9$.

**Step 3: z-quantiles.** From the table above, the z-quantiles are $-1.28, -0.52, 0, 0.52, 1.28$. The vertical marks on the plot are $0.1$ apart, so we place each point at the nearest mark: $-1.3, -0.5, 0, 0.5, 1.3$.

| Rank $j$ | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| $x_{(j)}$ | 47 | 49 | 50 | 52 | 55 |
| $z_j$ | $-1.28$ | $-0.52$ | $0$ | $0.52$ | $1.28$ |

**Step 4: plot the pairs** $(x_{(j)}, z_j)$: $(47, -1.3)$, $(49, -0.5)$, $(50, 0)$, $(52, 0.5)$ and $(55, 1.3)$.

![Normal probability plot of five response times: points at (47, -1.3), (49, -0.5), (50, 0), (52, 0.5) and (55, 1.3), close to a straight line](https://posh-nightingale-269.convex.site/dojo/figures/a78ee9886d8b262f.svg)

**Step 5: judge.** The five points follow the line closely, with no curve and no point far away. A normal model is reasonable. With only five points, we cannot expect to see much more than that. As a bonus, the line crosses $z = 0$ near $x = 50$, which estimates the mean response time.

---

:: role=check kp=normal-probability-plots id=normal-probability-plots-lesson-check-1
? Six welds were tested, with strengths (in newtons) of $31, 27, 34, 29, 36, 32$.

| Rank $j$ | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Position $p_j$ | 0.083 | 0.25 | 0.417 | 0.583 | 0.75 | 0.917 |
| z-quantile | $-1.38$ | $-0.67$ | $-0.21$ | $0.21$ | $0.67$ | $1.38$ |

Four points of the normal probability plot are already on the grid. Add the two missing points. Place each z-quantile at the nearest mark of the grid.

**Plot:** x 24 to 38 step 1 "Weld strength (N)"; y -2 to 2 step 0.1 "z"; given (27,-1.4) (29,-0.7) (34,0.7) (36,1.4)
**Answer:** (31,-0.2) (32,0.2)

**Solution:**
**Step:** Recall that the $j$th smallest of $n$ observations has plotting position $p_j = \dfrac{j - 0.5}{n}$ and z-quantile $z_j = \Phi^{-1}(p_j)$, and the point $(x_{(j)}, z_j)$ is plotted. Sort the strengths: $27, 29, 31, 32, 34, 36$. The ranks $1, 2, 5, 6$ are drawn already. The missing points are for ranks $3$ and $4$, which are the strengths $31$ and $32$.
**Step:** The table gives rank $3$ the z-quantile $-0.21$ and rank $4$ the z-quantile $0.21$. The nearest marks are $-0.2$ and $0.2$, so add $(31, -0.2)$ and $(32, 0.2)$. The two middle points sit just below and just above $z = 0$.

---

## Reading the plot: a line, or something else?
:: role=tutorial kp=normal-probability-plots

Judge the plot by the overall pattern, not by single points. Imagine laying a pencil along the middle of the points: do they stay close to it?

- **Points close to a line:** a normal model is plausible. Small wiggles are expected, especially with fewer than about $15$ points.
- **A smooth curve:** the data are **skewed**. If the points bend upward to the right, so the largest values lie far above the line, the data are right-skewed (a long upper tail). A bend the other way means left-skewed.
- **One point far from the rest:** a likely **outlier**. The other points may still follow the line.

The line is also useful in itself. It crosses $z = 0$ at the **mean** (and, for normal data, the median), and the distance in $x$ from $z = 0$ to $z = 1$ is the **standard deviation** $\sigma$. So you can estimate both from the picture.

---

## Example: judging three plots
:: role=example kp=normal-probability-plots id=normal-probability-plots-sec2

Three samples of measurements are shown as normal probability plots. For each, say whether a normal model is plausible and, if not, what is wrong.

**Plot A.**

![Normal probability plot of twelve values whose points lie close to a straight line](https://posh-nightingale-269.convex.site/dojo/figures/d4337abd3c834607.svg)

The points hug the line from the lowest to the highest. A few are a little above or below it, but there is no curve and no isolated point. A normal model is **plausible**.

**Plot B.**

![Normal probability plot of twelve values whose points curve upward to the right, bending away from a straight line](https://posh-nightingale-269.convex.site/dojo/figures/9363f98fd768f835.svg)

The points start near the line on the left, but then curve upward, and the largest values are far above where the line would put them. The largest few values are stretched out: the data are **right-skewed**, with a long upper tail. A normal model is not plausible.

**Plot C.**

![Normal probability plot of ten values: nine points near a straight line and one point far to the right of it](https://posh-nightingale-269.convex.site/dojo/figures/6ed1b856bb219bd3.svg)

Nine of the ten points follow the line, but the last one is far to its right. That is a probable **outlier**. It is worth checking whether that measurement was a mistake. Without it, a normal model would be plausible.

---

:: role=check kp=normal-probability-plots id=normal-probability-plots-lesson-check-2
? Ten tensile strengths were measured, and their normal probability plot is shown.

![Normal probability plot of ten values: nine points along a straight line and one point far above it at the right](https://posh-nightingale-269.convex.site/dojo/figures/e025445aec3aaecf.svg)

Which description fits the plot best?

1. Approximately normal
2. Right-skewed
3. Left-skewed
4. Mostly normal, with one outlier
5. Nothing can be concluded from a plot

**Correct:** 4

**Solution:**
**Step:** Recall that data are approximately normal when the points $(x_{(j)}, z_j)$ follow a straight line, and points far from the line suggest outliers. Most of the points lie along a straight line, so there is no overall curve. That rules out both skewed options (2 and 3).
**Step:** But the last point sits well above and to the right of the line, away from the others. A single isolated point is a likely outlier, so the description is "mostly normal, with one outlier" (option 4), and option 1 is not right, because one point does not fit.

---

## Example: estimating the mean and the standard deviation
:: role=example kp=normal-probability-plots id=normal-probability-plots-sec3

The plot shows ten measurements, with a straight line drawn through the points.

![Normal probability plot of ten values with a straight line that crosses z = 0 at x = 50 and z = 1 at x = 58](https://posh-nightingale-269.convex.site/dojo/figures/28180bff967006d5.svg)

**The mean.** The mean is where the line crosses $z = 0$. Find $0$ on the vertical axis, go across to the line, and then down to the horizontal axis. It lands on $50$, so the mean is about $50$.

**The standard deviation.** On a normal distribution, $z = 1$ is one standard deviation above the mean. So find where the line reaches $z = 1$. It is above the mark $58$, so $58 = \mu + \sigma$.

$$\sigma \approx 58 - 50 = 8.$$

**Check.** The line should also pass through $z = -1$ at $\mu - \sigma = 42$. Going across from $z = -1$ to the line and down, it lands on $42$, so the line is consistent with a mean of $50$ and a standard deviation of $8$.

---

:: role=check kp=normal-probability-plots id=normal-probability-plots-lesson-check-3
? A normal probability plot of ten measurements has the straight line shown.

![Normal probability plot of ten values with a straight line that crosses z = 0 at x = 115 and z = 1 at x = 125](https://posh-nightingale-269.convex.site/dojo/figures/89658bc25ad61947.svg)

Estimate the mean and the standard deviation from the line.

**Input:** Mean:
**Answer:** 115
**Input:** Standard deviation:
**Answer:** 10

**Solution:**
**Step:** Recall that on a normal probability plot the straight line is $x = \mu + \sigma z$, so it crosses $z = 0$ at the mean $\mu$ and rises by $\sigma$ per unit of $z$. The mean is where the line crosses $z = 0$, which is above $115$ on the horizontal axis. The line reaches $z = 1$ above $125$, so the standard deviation is $125 - 115 = 10$.

---

# Lesson: recap
:: id=normal-probability-plots-recap minutes=5 title="Normal probability plots: recap"

## Building the plot
:: role=tutorial kp=normal-probability-plots

Sort the data $x_{(1)} \le \dots \le x_{(n)}$. For each rank $j$ compute the plotting position $p_j = \dfrac{j - 0.5}{n}$, look up its z-quantile $z_j$, and plot the points $(x_{(j)}, z_j)$. If the data are normal, the points follow a straight line, which crosses $z = 0$ at the mean, and the distance in $x$ from $z = 0$ to $z = 1$ is $\sigma$. A curve means skewness and an isolated point means a likely outlier.

---

## Example: positions and quantiles
:: role=example kp=normal-probability-plots

For $n = 4$ the positions are $\dfrac{0.5}{4}, \dfrac{1.5}{4}, \dfrac{2.5}{4}, \dfrac{3.5}{4} = 0.125, 0.375, 0.625, 0.875$ and the z-quantiles are $-1.15, -0.32, 0.32, 1.15$. For the data $12, 9, 15, 10$, sorted as $9, 10, 12, 15$, the points are $(9, -1.15)$, $(10, -0.32)$, $(12, 0.32)$ and $(15, 1.15)$. They follow a line fairly well.
