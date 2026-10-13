:: id=normal-probability-plots-01 kp=normal-probability-plots d=1 section=normal-probability-plots-sec1
? A sample has $n = 10$ observations, sorted from smallest to largest. What is the plotting position $\dfrac{j - 0.5}{n}$ of the third smallest observation?

**Answer:** 0.25

**Solution:**
**Step:** Recall the plotting position of the $j$th smallest of $n$ observations:
$$p_j = \frac{j - 0.5}{n}.$$
**Step:** The third smallest observation has rank $j = 3$, and the sample size is $n = 10$. The plotting position is the fraction of the data we treat as lying at or below that observation.
**Step:** Substitute into the formula: $p_3 = \dfrac{3 - 0.5}{10} = \dfrac{2.5}{10}$.
**Step:** So $p_3 = 0.25$. As a check, the positions for $n = 10$ are $0.05, 0.15, 0.25, \dots$, and the third one is $0.25$.

---

:: id=normal-probability-plots-02 kp=normal-probability-plots d=1 section=normal-probability-plots-sec1
? A sample has $n = 8$ observations, sorted from smallest to largest. What is the plotting position $\dfrac{j - 0.5}{n}$ of the fifth smallest observation?

**Answer:** 0.5625

**Solution:**
**Step:** Recall the plotting position of the $j$th smallest of $n$ observations:
$$p_j = \frac{j - 0.5}{n}.$$
**Step:** The fifth smallest observation has rank $j = 5$ and the sample has $n = 8$ observations.
**Step:** Subtract $0.5$ from the rank first: $5 - 0.5 = 4.5$. Then divide by the sample size: $p_5 = \dfrac{4.5}{8}$.
**Step:** $\dfrac{4.5}{8} = 0.5625$. This is a little above $0.5$, which makes sense because rank $5$ is just past the middle of $8$ values.

---

:: id=normal-probability-plots-03 kp=normal-probability-plots d=2 section=normal-probability-plots-sec1
? Five delay times (in ms) were measured: $14, 9, 12, 20, 11$. What is the plotting position of the delay of $12$ ms?

**Answer:** 0.5

**Solution:**
**Step:** Recall how a normal probability plot is built. The $j$th smallest of $n$ observations gets the plotting position and a z-quantile
$$p_j = \frac{j - 0.5}{n}, \qquad z_j = \Phi^{-1}(p_j),$$
and the points $(x_{(j)}, z_j)$ lie close to a straight line when the data are approximately normal.
**Step:** Plotting positions go with ranks, so first sort the data from smallest to largest: $9, 11, 12, 14, 20$.
**Step:** In this sorted list the value $12$ is third, so its rank is $j = 3$. The sample size is $n = 5$.
**Step:** The plotting position is $p_3 = \dfrac{3 - 0.5}{5} = \dfrac{2.5}{5} = 0.5$.
**Step:** This agrees with the fact that $12$ is the median of five values, which has the middle position $0.5$.

---

:: id=normal-probability-plots-04 kp=normal-probability-plots d=2 section=normal-probability-plots-sec1
? Six welds had strengths (in newtons) of $31, 27, 34, 29, 36, 32$. What is the plotting position of the weld with strength $34$ N?

**Answer:** 0.75

**Solution:**
**Step:** Recall how a normal probability plot is built. The $j$th smallest of $n$ observations gets the plotting position and a z-quantile
$$p_j = \frac{j - 0.5}{n}, \qquad z_j = \Phi^{-1}(p_j),$$
and the points $(x_{(j)}, z_j)$ lie close to a straight line when the data are approximately normal.
**Step:** Start by sorting the strengths in increasing order: $27, 29, 31, 32, 34, 36$. The data were not given in order, so the order in the prompt tells us nothing about the ranks.
**Step:** The value $34$ is the fifth in the sorted list, so $j = 5$. There are $n = 6$ values.
**Step:** The plotting position is $p_5 = \dfrac{5 - 0.5}{6} = \dfrac{4.5}{6} = 0.75$.
**Step:** Check: the largest value ($36$, rank $6$) has position $\dfrac{5.5}{6} \approx 0.917$, so the position $0.75$ for rank $5$ is smaller, as it should be.

---

:: id=normal-probability-plots-05 kp=normal-probability-plots d=3 section=normal-probability-plots-sec1
? A sample has $n = 20$ observations. One of them has the plotting position $0.425$. What is its rank $j$?

**Answer:** 9

**Solution:**
**Step:** Recall the plotting position of the $j$th smallest of $n$ observations, which can be solved for the rank:
$$p_j = \frac{j - 0.5}{n} \quad\Longrightarrow\quad j = n\,p_j + 0.5.$$
**Step:** Here we know the position and $n$ and need $j$. So set up the equation $\dfrac{j - 0.5}{20} = 0.425$.
**Step:** Multiply both sides by $20$ to remove the denominator: $j - 0.5 = 20 \cdot 0.425 = 8.5$.
**Step:** Add $0.5$ to both sides: $j = 8.5 + 0.5 = 9$.
**Step:** Check by going forward: $\dfrac{9 - 0.5}{20} = \dfrac{8.5}{20} = 0.425$. A rank must be a whole number, and $9$ is, which confirms the answer.

---

:: id=normal-probability-plots-06 kp=normal-probability-plots d=1 section=normal-probability-plots-sec1
? For a sample of $n = 10$, the plotting positions and z-quantiles are

| Rank $j$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Position | 0.05 | 0.15 | 0.25 | 0.35 | 0.45 | 0.55 | 0.65 | 0.75 | 0.85 | 0.95 |
| z-quantile | $-1.64$ | $-1.04$ | $-0.67$ | $-0.39$ | $-0.13$ | $0.13$ | $0.39$ | $0.67$ | $1.04$ | $1.64$ |

What is the z-quantile of the fourth smallest observation?

**Answer:** -0.39

**Solution:**
**Step:** Recall how a normal probability plot is built. The $j$th smallest of $n$ observations gets the plotting position and a z-quantile
$$p_j = \frac{j - 0.5}{n}, \qquad z_j = \Phi^{-1}(p_j).$$
**Step:** The fourth smallest observation has rank $j = 4$, so look in the column of the table headed $4$.
**Step:** Its plotting position is $0.35$, and the z-quantile in the same column is $-0.39$.
**Step:** The sign makes sense: the position $0.35$ is below $0.5$, so the z-quantile is negative, below the centre of the bell curve.

---

:: id=normal-probability-plots-07 kp=normal-probability-plots d=2 section=normal-probability-plots-sec1
? For a sample of $n = 8$, the plotting positions and z-quantiles are

| Rank $j$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| Position | 0.0625 | 0.1875 | 0.3125 | 0.4375 | 0.5625 | 0.6875 | 0.8125 | 0.9375 |
| z-quantile | $-1.53$ | $-0.89$ | $-0.49$ | $-0.16$ | $0.16$ | $0.49$ | $0.89$ | $1.53$ |

One observation has the plotting position $0.8125$. What is its z-quantile?

**Answer:** 0.89

**Solution:**
**Step:** Recall how a normal probability plot is built. The $j$th smallest of $n$ observations gets the plotting position and a z-quantile
$$p_j = \frac{j - 0.5}{n}, \qquad z_j = \Phi^{-1}(p_j).$$
**Step:** The z-quantile belongs to a plotting position, so find the column whose position is $0.8125$. That is the column for rank $j = 7$, since $\dfrac{7 - 0.5}{8} = 0.8125$.
**Step:** Read the z-quantile in that column: $0.89$.
**Step:** Check the symmetry of the table: the position $0.8125$ is $1 - 0.1875$, and the z-quantile for $0.1875$ is $-0.89$. A symmetric position has the opposite sign, so $0.89$ is right.

---

:: id=normal-probability-plots-08 kp=normal-probability-plots d=2 section=normal-probability-plots-sec1
? Five chips had temperatures (in $^\circ$C) of $71, 66, 68, 73, 69$. The z-quantiles for $n = 5$ are:

| Rank $j$ | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Position | 0.1 | 0.3 | 0.5 | 0.7 | 0.9 |
| z-quantile | $-1.28$ | $-0.52$ | $0$ | $0.52$ | $1.28$ |

Three points of the normal probability plot are already on the grid. Add the two missing points. Place each z-quantile at the nearest mark of the grid.

**Plot:** x 64 to 76 step 1 "Chip temperature (°C)"; y -2 to 2 step 0.1 "z"; given (66,-1.3) (68,-0.5) (69,0)
**Answer:** (71,0.5) (73,1.3)

**Solution:**
**Step:** Recall how a normal probability plot is built. The $j$th smallest of $n$ observations is plotted at $(x_{(j)}, z_j)$, where
$$p_j = \frac{j - 0.5}{n}, \qquad z_j = \Phi^{-1}(p_j).$$
**Step:** Sort the temperatures: $66, 68, 69, 71, 73$. The three smallest are already on the grid, so the missing points are for ranks $4$ and $5$, the temperatures $71$ and $73$.
**Step:** The table gives rank $4$ the z-quantile $0.52$ and rank $5$ the z-quantile $1.28$. The grid marks are $0.1$ apart, so the nearest marks are $0.5$ and $1.3$.
**Step:** Add the points $(71, 0.5)$ and $(73, 1.3)$. The horizontal coordinate is the temperature and the vertical coordinate is the z-quantile.
**Step:** Look at the finished plot: the five points rise steadily from lower left to upper right with no bend, so a normal model is reasonable.

---

:: id=normal-probability-plots-09 kp=normal-probability-plots d=2 section=normal-probability-plots-sec1
? Six capacitors had capacitances (in nF) of $83, 79, 91, 86, 75, 88$. The z-quantiles for $n = 6$ are:

| Rank $j$ | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| Position | 0.083 | 0.25 | 0.417 | 0.583 | 0.75 | 0.917 |
| z-quantile | $-1.38$ | $-0.67$ | $-0.21$ | $0.21$ | $0.67$ | $1.38$ |

Four points of the normal probability plot are already on the grid. Add the two missing points. Place each z-quantile at the nearest mark of the grid.

**Plot:** x 72 to 94 step 1 "Capacitance (nF)"; y -2 to 2 step 0.1 "z"; given (75,-1.4) (79,-0.7) (83,-0.2) (86,0.2)
**Answer:** (88,0.7) (91,1.4)

**Solution:**
**Step:** Recall how a normal probability plot is built. The $j$th smallest of $n$ observations is plotted at $(x_{(j)}, z_j)$, where
$$p_j = \frac{j - 0.5}{n}, \qquad z_j = \Phi^{-1}(p_j).$$
**Step:** Sort the capacitances: $75, 79, 83, 86, 88, 91$. The four smallest are on the grid already, so the missing points are for ranks $5$ and $6$: the values $88$ and $91$.
**Step:** Their z-quantiles are $0.67$ and $1.38$. On a grid with marks $0.1$ apart these are nearest to $0.7$ and $1.4$.
**Step:** Add $(88, 0.7)$ and $(91, 1.4)$. Count along the horizontal axis from $72$ so the points land on $88$ and $91$.
**Step:** The points climb in a nearly straight line, with no curve, so the normal model is reasonable.

---

:: id=normal-probability-plots-10 kp=normal-probability-plots d=3 section=normal-probability-plots-sec1
? Eight readings (in units) were taken: $27, 20, 31, 22, 25, 34, 23, 28$. The z-quantiles for $n = 8$ are:

| Rank $j$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| Position | 0.0625 | 0.1875 | 0.3125 | 0.4375 | 0.5625 | 0.6875 | 0.8125 | 0.9375 |
| z-quantile | $-1.53$ | $-0.89$ | $-0.49$ | $-0.16$ | $0.16$ | $0.49$ | $0.89$ | $1.53$ |

Five points of the normal probability plot are already on the grid. Add the three missing points. Place each z-quantile at the nearest mark of the grid.

**Plot:** x 18 to 36 step 1 "Reading"; y -2 to 2 step 0.1 "z"; given (20,-1.5) (22,-0.9) (23,-0.5) (25,-0.2) (27,0.2)
**Answer:** (28,0.5) (31,0.9) (34,1.5)

**Solution:**
**Step:** Recall how a normal probability plot is built. The $j$th smallest of $n$ observations is plotted at $(x_{(j)}, z_j)$, where
$$p_j = \frac{j - 0.5}{n}, \qquad z_j = \Phi^{-1}(p_j).$$
**Step:** The readings were not in order, so sort them first: $20, 22, 23, 25, 27, 28, 31, 34$. The five smallest are already on the grid, so the missing points belong to ranks $6$, $7$ and $8$: the values $28$, $31$ and $34$.
**Step:** From the table the z-quantiles for ranks $6, 7, 8$ are $0.49$, $0.89$ and $1.53$. Rounded to the nearest $0.1$ these are $0.5$, $0.9$ and $1.5$.
**Step:** Add the points $(28, 0.5)$, $(31, 0.9)$ and $(34, 1.5)$, with the reading on the horizontal axis and the z-quantile on the vertical axis.
**Step:** Look at the whole pattern: the points rise at a fairly steady slope and stay close to a line, with the top end stretching slightly. A normal model is plausible.

---

:: id=normal-probability-plots-11 kp=normal-probability-plots d=3 section=normal-probability-plots-sec1
? Seven repair times (in hours) were recorded: $9, 4, 22, 5, 3, 14, 6$. The z-quantiles for $n = 7$ are:

| Rank $j$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| Position | 0.071 | 0.214 | 0.357 | 0.5 | 0.643 | 0.786 | 0.929 |
| z-quantile | $-1.47$ | $-0.79$ | $-0.37$ | $0$ | $0.37$ | $0.79$ | $1.47$ |

Five points of the normal probability plot are already on the grid. Add the two missing points. Place each z-quantile at the nearest mark of the grid.

**Plot:** x 0 to 24 step 1 "Repair time (h)"; y -2 to 2 step 0.1 "z"; given (3,-1.5) (4,-0.8) (5,-0.4) (6,0) (9,0.4)
**Answer:** (14,0.8) (22,1.5)

**Solution:**
**Step:** Recall how a normal probability plot is built. The $j$th smallest of $n$ observations is plotted at $(x_{(j)}, z_j)$, where
$$p_j = \frac{j - 0.5}{n}, \qquad z_j = \Phi^{-1}(p_j).$$
**Step:** Sort the times: $3, 4, 5, 6, 9, 14, 22$. The five smallest are on the grid, so the missing points belong to ranks $6$ and $7$, the times $14$ and $22$.
**Step:** The z-quantiles for those ranks are $0.79$ and $1.47$, which round to $0.8$ and $1.5$ on this grid.
**Step:** Add $(14, 0.8)$ and $(22, 1.5)$. Be careful with the horizontal position of the last point: $22$ is far to the right, near the edge of the grid.
**Step:** Now judge the shape. The first five points rise gently, but then $x$ jumps from $9$ to $14$ to $22$ while $z$ only goes from $0.4$ to $0.8$ to $1.5$. The plot curves upward to the right, which is the signature of **right-skewed** data (a long upper tail), so a normal model is not plausible.

---

:: id=normal-probability-plots-12 kp=normal-probability-plots d=3 section=normal-probability-plots-sec1
? Nine fibre lengths (in mm) were measured: $56, 62, 48, 53, 64, 51, 57, 54, 59$. The z-quantiles for $n = 9$ are:

| Rank $j$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
|---|---|---|---|---|---|---|---|---|---|
| Position | 0.056 | 0.167 | 0.278 | 0.389 | 0.5 | 0.611 | 0.722 | 0.833 | 0.944 |
| z-quantile | $-1.59$ | $-0.97$ | $-0.59$ | $-0.28$ | $0$ | $0.28$ | $0.59$ | $0.97$ | $1.59$ |

Six points of the normal probability plot are already on the grid. Add the three missing points. Place each z-quantile at the nearest mark of the grid.

**Plot:** x 46 to 66 step 1 "Fibre length (mm)"; y -2 to 2 step 0.1 "z"; given (48,-1.6) (51,-1) (53,-0.6) (54,-0.3) (56,0) (57,0.3)
**Answer:** (59,0.6) (62,1) (64,1.6)

**Solution:**
**Step:** Recall how a normal probability plot is built. The $j$th smallest of $n$ observations is plotted at $(x_{(j)}, z_j)$, where
$$p_j = \frac{j - 0.5}{n}, \qquad z_j = \Phi^{-1}(p_j).$$
**Step:** Sort the lengths: $48, 51, 53, 54, 56, 57, 59, 62, 64$. The first six are on the grid, so we need ranks $7$, $8$ and $9$: the values $59$, $62$ and $64$.
**Step:** Their z-quantiles are $0.59$, $0.97$ and $1.59$, which round to $0.6$, $1.0$ and $1.6$ on this grid.
**Step:** Add $(59, 0.6)$, $(62, 1)$ and $(64, 1.6)$.
**Step:** The finished plot rises steadily and the middle point, $56$, sits at $z = 0$ as the median of nine values should. The points follow a line closely, so a normal model is plausible.

---

:: id=normal-probability-plots-13 kp=normal-probability-plots d=4 section=normal-probability-plots-sec1
? Ten bearings lasted (in thousands of cycles) $62, 48, 55, 71, 58, 66, 52, 60, 45, 63$. The z-quantiles for $n = 10$ are:

| Rank $j$ | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 |
|---|---|---|---|---|---|---|---|---|---|---|
| Position | 0.05 | 0.15 | 0.25 | 0.35 | 0.45 | 0.55 | 0.65 | 0.75 | 0.85 | 0.95 |
| z-quantile | $-1.64$ | $-1.04$ | $-0.67$ | $-0.39$ | $-0.13$ | $0.13$ | $0.39$ | $0.67$ | $1.04$ | $1.64$ |

Seven points of the normal probability plot are already on the grid. Add the three missing points. Place each z-quantile at the nearest mark of the grid.

**Plot:** x 42 to 74 step 1 "Life (thousand cycles)"; y -2 to 2 step 0.1 "z"; given (45,-1.6) (48,-1) (52,-0.7) (55,-0.4) (58,-0.1) (60,0.1) (62,0.4)
**Answer:** (63,0.7) (66,1) (71,1.6)

**Solution:**
**Step:** Recall how a normal probability plot is built. The $j$th smallest of $n$ observations is plotted at $(x_{(j)}, z_j)$, where
$$p_j = \frac{j - 0.5}{n}, \qquad z_j = \Phi^{-1}(p_j).$$
**Step:** The lifetimes are not in order, so sort them: $45, 48, 52, 55, 58, 60, 62, 63, 66, 71$. Matching these to the ranks $1$ to $10$, the seven smallest are already on the grid, and the missing ones are ranks $8$, $9$ and $10$.
**Step:** Rank $8$ is the lifetime $63$, rank $9$ is $66$ and rank $10$ is $71$. Their z-quantiles from the table are $0.67$, $1.04$ and $1.64$, which round to $0.7$, $1.0$ and $1.6$.
**Step:** Add the points $(63, 0.7)$, $(66, 1)$ and $(71, 1.6)$. Each pairs a lifetime (horizontal) with a z-quantile (vertical).
**Step:** Before finishing, check that the ranks are matched correctly: the points must be increasing in both coordinates, because a larger lifetime has a larger rank and a larger z-quantile.
**Step:** The whole plot lies close to a straight line, so a normal model is plausible.

---

:: id=normal-probability-plots-14 kp=normal-probability-plots d=2 section=normal-probability-plots-sec2
? The normal probability plot of ten measurements is shown.

![Normal probability plot of ten values whose points lie close to a straight line](https://posh-nightingale-269.convex.site/dojo/figures/bb6d382b3e757d27.svg)

Which description fits the plot best?

1. Right-skewed
2. Left-skewed
3. Approximately normal
4. Mostly normal, with one outlier
5. Nothing can be concluded from the plot

**Correct:** 3

**Solution:**
**Step:** Recall how to read a normal probability plot. Points $(x_{(j)}, z_j)$ that follow a straight line mean the data are approximately normal, and the line then has
$$x = \mu + \sigma z,$$
so it crosses $z = 0$ at the mean $\mu$ and rises by $\sigma$ for each unit of $z$.
**Step:** The test is whether the points follow a straight line. Here they do, from the smallest value at the lower left to the largest at the upper right.
**Step:** A skewed sample would show a bend, with one end of the points curving away from the line, and an outlier would show one point far from the others. Neither is present: there is no systematic curve and no isolated point.
**Step:** The best description is "approximately normal" (option 3). Small wiggles around the line are normal for a sample of ten.

---

:: id=normal-probability-plots-15 kp=normal-probability-plots d=3 section=normal-probability-plots-sec2
? The normal probability plot of ten repair times is shown.

![Normal probability plot of ten values whose points start flat and then curve steeply upward to the right](https://posh-nightingale-269.convex.site/dojo/figures/b49a86a1ca468454.svg)

Which description fits the plot best?

1. Approximately normal
2. Left-skewed
3. Mostly normal, with one outlier
4. Right-skewed
5. Nothing can be concluded from the plot

**Correct:** 4

**Solution:**
**Step:** Recall how to read a normal probability plot. Points $(x_{(j)}, z_j)$ that follow a straight line mean the data are approximately normal; a curve or a bend means they are not.
**Step:** Look for the overall shape of the points. They do not follow a straight line: the left half rises slowly, and the right half bends upward, with each step to the right covering a longer stretch of $x$.
**Step:** Bending upward to the right means the largest values are much farther above the middle than the smallest are below it. That is a long **upper** tail, so the data are right-skewed. A long lower tail would bend the other way.
**Step:** Is the last point an outlier instead? The points before it also curve away from a line, a bend that builds up gradually, so the pattern is a skew rather than one isolated value.
**Step:** The answer is option 4: right-skewed. A normal model is not plausible for these repair times, which fits the way repair times are often bunched near the low end with a few long jobs.

---

:: id=normal-probability-plots-16 kp=normal-probability-plots d=3 section=normal-probability-plots-sec2
? The normal probability plot of ten measurements is shown.

![Normal probability plot of ten values: nine points near a straight line and one point far to the right](https://posh-nightingale-269.convex.site/dojo/figures/2beb679870e10ee4.svg)

Which description fits the plot best?

1. Approximately normal
2. Left-skewed
3. Mostly normal, with one outlier
4. Right-skewed
5. Nothing can be concluded from the plot

**Correct:** 3

**Solution:**
**Step:** Recall how to read a normal probability plot. Points $(x_{(j)}, z_j)$ that follow a straight line mean the data are approximately normal; points far from the line suggest outliers or a different shape.
**Step:** Start with the nine smallest points. They lie along a straight line with only small wiggles, so most of the data look normal.
**Step:** The largest point, at $x = 76$, is far to the right of the line, much farther than the gap between any two of the other points. A gradual curve would show the points leaving the line one after another, but here a single point has left.
**Step:** One isolated point is a likely outlier, so the best description is "mostly normal, with one outlier" (option 3).
**Step:** It would be worth checking whether that measurement was recorded correctly. Without it, the other nine points suggest that a normal model would be plausible.

---

:: id=normal-probability-plots-17 kp=normal-probability-plots d=4 section=normal-probability-plots-sec2
? The normal probability plot of ten measurements is shown.

![Normal probability plot of ten values whose points rise steeply at first and then flatten, curving away from a straight line](https://posh-nightingale-269.convex.site/dojo/figures/3f6d9423c7510f1c.svg)

Which description fits the plot best?

1. Approximately normal
2. Right-skewed
3. Mostly normal, with one outlier
4. Nothing can be concluded from the plot
5. Left-skewed

**Correct:** 5

**Solution:**
**Step:** Recall how to read a normal probability plot. Points $(x_{(j)}, z_j)$ that follow a straight line mean the data are approximately normal; a curve or a bend means they are not.
**Step:** The points do not lie along a line. On the left, successive points are far apart in $x$ (from $10$ to $15$ to $18$), and on the right they bunch together (several values near $23$ to $27$). The pattern is a curve that rises steeply and then flattens.
**Step:** Compare with the right-skewed case you have seen: there the points curved *upward* and the largest values were stretched out. Here the opposite happens: the **smallest** values are stretched out below the line, which is a long lower tail.
**Step:** No single point stands apart from the rest, because the gaps shrink gradually, so this is not an outlier. A long lower tail is **left-skewed** (option 5).
**Step:** A useful check is to ask which end of the data is stretched out: here it is the low end.

---

:: id=normal-probability-plots-18 kp=normal-probability-plots d=3 section=normal-probability-plots-sec3
? A normal probability plot of ten measurements has the straight line shown.

![Normal probability plot of ten values with a straight line that crosses z = 0 at x = 125 and z = 1 at x = 140](https://posh-nightingale-269.convex.site/dojo/figures/544339e265636cac.svg)

Estimate the standard deviation from the line.

**Answer:** 15

**Solution:**
**Step:** Recall that on a normal probability plot the straight line is
$$x = \mu + \sigma z,$$
so it crosses $z = 0$ at the mean $\mu$, and at $z = 1$ its height is $\mu + \sigma$.
**Step:** The standard deviation is the distance, in $x$, from the mean to the point one standard deviation above it. On the plot, the mean is where the line crosses $z = 0$ and the point one standard deviation above is where it reaches $z = 1$.
**Step:** The line crosses $z = 0$ above $x = 125$, and it reaches $z = 1$ above $x = 140$.
**Step:** So $\sigma \approx 140 - 125 = 15$.
**Step:** Check with $z = -1$: the line should reach it at $125 - 15 = 110$, and following the line down to $z = -1$ does land on $110$.

---

:: id=normal-probability-plots-19 kp=normal-probability-plots d=4 section=normal-probability-plots-sec3
? A normal probability plot of ten measurements has the straight line shown. The line passes through the points $(44, -1)$ and $(60, 1)$.

![Normal probability plot of ten values with a straight line through the points (44, -1) and (60, 1)](https://posh-nightingale-269.convex.site/dojo/figures/06a2c587f95756f5.svg)

Estimate the mean and the standard deviation from the line.

**Input:** Mean:
**Answer:** 52
**Input:** Standard deviation:
**Answer:** 8

**Solution:**
**Step:** Recall that on a normal probability plot the straight line is
$$x = \mu + \sigma z,$$
so at $z = -1$ its height is $\mu - \sigma$ and at $z = 1$ it is $\mu + \sigma$.
**Step:** This time the line is described at $z = -1$ and $z = 1$ rather than at $z = 0$. Those two heights are $\mu - \sigma$ and $\mu + \sigma$ on the horizontal axis, so $\mu - \sigma = 44$ and $\mu + \sigma = 60$.
**Step:** The mean is halfway between the two: $\mu = \dfrac{44 + 60}{2} = 52$. This is where the line crosses $z = 0$, which is midway between $z = -1$ and $z = 1$.
**Step:** The two values are $2\sigma$ apart, so $2\sigma = 60 - 44 = 16$ and $\sigma = 8$.
**Step:** Check: $52 - 8 = 44$ and $52 + 8 = 60$, which are the two given values.

---

:: id=normal-probability-plots-20 kp=normal-probability-plots d=3 section=normal-probability-plots-sec1
? To build a normal probability plot, we give the $j$-th smallest of $n$ observations the plotting position $\dfrac{j - 0.5}{n}$, not $\dfrac{j}{n}$.

What is the main reason for this?

1. It keeps every position strictly between $0$ and $1$, where each has a z-quantile
2. It makes the positions add up to $1$
3. It makes the points fall on a straight line for any data
4. It makes the data look normal
5. It gives the plot more points

**Correct:** 1

**Solution:**
**Step:** Recall how a normal probability plot is built. The $j$th smallest of $n$ observations gets the plotting position and a z-quantile
$$p_j = \frac{j - 0.5}{n}, \qquad z_j = \Phi^{-1}(p_j).$$
**Step:** Each plotting position must be turned into a z-quantile, and a bell curve has a z-quantile for every fraction strictly between $0$ and $1$. The fractions $0$ and $1$ themselves have none, because the curve never reaches $0\%$ or $100\%$.
**Step:** With $j/n$, the largest observation ($j = n$) would get the position $\dfrac{n}{n} = 1$, which has no z-quantile, so it could not be plotted.
**Step:** With $\dfrac{j - 0.5}{n}$, every position lies between $\dfrac{0.5}{n}$ and $1 - \dfrac{0.5}{n}$, so all of them can be plotted. That is option 1.
**Step:** The other options are false: the positions do not add up to $1$, the points follow a line only if the data are close to normal, and the number of points is always $n$.
