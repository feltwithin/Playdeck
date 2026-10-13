---
topic: time-and-scatter-plots
title: Time-Sequence Plots, Scatter Diagrams and Correlation
order: 70
kps:
  - key: time-sequence-plots
    title: Time-sequence plots
  - key: sample-correlation
    title: Scatter diagrams and the correlation coefficient
    prerequisites: [mean-and-variance/sample-variance]
---

# Lesson: full
:: id=time-and-scatter-plots-lesson minutes=80 title="Time-sequence plots, scatter diagrams and correlation"

## Keep the order: the time-sequence plot
:: role=tutorial kp=time-sequence-plots

Every plot so far has thrown the order of the data away. A histogram, a stem-and-leaf diagram and a box plot all pile the measurements together and ask how they are spread. That is fine for a one-off sample. But when the readings were taken one after another, such as one voltage reading every hour or one sensor tested every few minutes, the order carries information of its own. Was the process behaving the same at the end as at the start?

A **time-sequence plot** keeps the order. Put the order in which the readings were taken on the horizontal axis (hour 1, hour 2, hour 3, and so on) and the measured value on the vertical axis. Draw one dot per reading, then join neighbouring dots with line segments so the eye can follow the sequence from left to right.

Two data sets can have exactly the same mean, the same standard deviation and the same histogram, and still tell different stories: in one the readings wander around a steady level, and in the other they climb all the way through the test. Only the time-sequence plot shows the difference.

---

## Example: building a time-sequence plot
:: role=example kp=time-sequence-plots id=time-sequence-plots-sec1

A VS-100 test board puts out a voltage that is logged once an hour, in millivolts:

| Hour | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 |
|---|---|---|---|---|---|---|---|---|
| Output (mV) | 50 | 52 | 49 | 51 | 53 | 50 | 52 | 51 |

**Step 1: choose the axes.** The hour is the order the readings were taken in, so it goes on the horizontal axis. The output is what we measured, so it goes on the vertical axis. The readings lie between $49$ and $53$, so a vertical scale from $46$ to $54$ leaves room above and below.

**Step 2: plot each reading.** Each hour gives one point: $(1, 50), (2, 52), (3, 49), \dots, (8, 51)$. Go right to the hour, then up to the reading.

**Step 3: join the dots in order.** Draw a segment from hour 1 to hour 2, then hour 2 to hour 3, and so on.

![Time-sequence plot of eight hourly output readings joined in order, wobbling between 49 and 53 around 51](https://posh-nightingale-269.convex.site/dojo/figures/cb2cb6bf4eea82c9.svg)

**Reading it.** The line goes up and down by a millivolt or two, but it keeps coming back to about $51$ mV and never heads off in one direction. There is nothing here to worry about.

---

:: role=check kp=time-sequence-plots id=time-sequence-plots-lesson-check-1
? A test board's output voltage (in volts) was logged once an hour:

| Hour | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|
| Output (V) | 12 | 14 | 13 | 15 | 14 | 16 | 15 |

Five points are already on the grid. Add the two missing points, for hours $6$ and $7$.

**Plot:** x 0 to 8 step 1 "Hour"; y 10 to 18 step 1 "Output (V)"; given (1,12) (2,14) (3,13) (4,15) (5,14)
**Answer:** (6,16) (7,15)

**Solution:**
**Step:** Recall how a time-sequence plot is drawn: one dot per reading at (order or time, value), with time on the horizontal axis and the reading on the vertical axis. Each reading is one point: go right to the hour, then up to the voltage. For hour $6$ the voltage is $16$ V, so the point is $(6, 16)$, and for hour $7$ it is $(7, 15)$.

---

## What the shape tells you
:: role=tutorial kp=time-sequence-plots

Once the readings are in order, look for one of a handful of patterns.

![Four small time-sequence plots: a stable plot wobbling around a flat level, a steady upward trend, a sudden jump to a higher level that stays there, and a repeating up-and-down cycle](https://posh-nightingale-269.convex.site/dojo/figures/487f2c68e76c6b1d.svg)

- **Stable.** The dots wander randomly around one level, with no direction and no repeating shape. The process is behaving the same way all the way through.
- **Trend.** The dots drift steadily upward (or downward) over the whole record. Typical causes are wear, a slow temperature change or a gauge that drifts out of calibration.
- **Shift.** The dots sit around one level and then jump to a new level, where they stay. Something changed at that moment: a new batch of material, a new operator, a replaced tool.
- **Cycle.** The dots rise and fall in a wave that repeats. The length of one full wave is its **period**.

Two cautions. First, judge a pattern from several points in a row, not from a single dot: one wild reading is an outlier, not a shift. Second, the plot shows *what* happened and *when*, but not *why*. The next step is to ask what changed at that time.

---

## Example: recognising a trend
:: role=example kp=time-sequence-plots id=time-sequence-plots-sec2

A gauge on a test stand is checked once a week, and its zero offset, in parts per million, is logged. Over ten weeks the plot looks like this.

![Time-sequence plot of ten weekly drift readings climbing from 12 at week 1 to 27 at week 10](https://posh-nightingale-269.convex.site/dojo/figures/e885ae9114c2eb7b.svg)

**Which pattern?** Compare the two ends of the plot. The first few readings are $12, 14, 13$, and the last few are $24, 23, 27$. The line wobbles from one week to the next, but the wobbles never cancel the overall climb, and it does not jump or repeat. That is an **upward trend**.

**How fast?** Between week $1$ and week $10$ the reading rose from $12$ to $27$ over $9$ weeks, so on average

$$\frac{27 - 12}{9} \approx 1.7 \text{ ppm per week}.$$

**What to do with it.** A steady drift means the gauge needs recalibrating on a schedule. A histogram of these ten readings would just show values from $12$ to $27$ and would hide the fact that they arrived in rising order.

---

:: role=check kp=time-sequence-plots id=time-sequence-plots-lesson-check-2
? The weekly readings of another gauge, in parts per million, are shown.

![Time-sequence plot of ten weekly readings falling from 48 at week 1 to 33 at week 10](https://posh-nightingale-269.convex.site/dojo/figures/a92a916dcb38486e.svg)

Which pattern does the plot show?

1. Stable
2. Upward trend
3. Downward trend
4. Sudden shift
5. Repeating cycle

**Correct:** 3

**Solution:**
**Step:** Recall the patterns a time-sequence plot can show: a trend (steady rise or fall), a shift (a jump to a new level that stays), a cycle (a repeating pattern), or no pattern. The dots start near $48$ and end near $33$, falling steadily with small wobbles. They do not jump to a new level and they do not repeat a wave, so the pattern is a **downward trend**.

---

## Example: a shift, and how big it is
:: role=example kp=time-sequence-plots id=time-sequence-plots-sec3

The thickness of a coating, in nanometres, is measured on twelve consecutive samples.

![Time-sequence plot of twelve thicknesses: six readings near 100, then a jump to about 108 that stays for the last six](https://posh-nightingale-269.convex.site/dojo/figures/7900bfb2557acf89.svg)

**Which pattern?** The first six dots sit around $100$, then the plot jumps and the last six sit around $108$. The readings do not climb gradually: they change level once, and then stay there. That is a **shift**, and it happened between sample $6$ and sample $7$.

**How big?** Measure the shift as the difference between the typical level before and after. Take the average of each stretch.

$$\bar{x}_{\text{before}} = \frac{100 + 102 + 99 + 101 + 100 + 98}{6} = 100,$$

$$\bar{x}_{\text{after}} = \frac{109 + 107 + 110 + 106 + 108 + 108}{6} = 108.$$

The level moved up by $108 - 100 = 8$ nm.

**What to do with it.** The question for the engineer is what changed between sample $6$ and sample $7$: a new batch of coating, a changed setting or a recalibrated gauge.

---

:: role=check kp=time-sequence-plots id=time-sequence-plots-lesson-check-3
? Ten voltage readings (in volts) were logged in order. The first five were $20, 22, 21, 19, 23$ and the last five were $27, 28, 26, 29, 30$.

![Time-sequence plot of ten readings: five near 21, then five near 28](https://posh-nightingale-269.convex.site/dojo/figures/881ef625db17dc02.svg)

By how much did the level shift?

**Answer:** 7

**Solution:**
**Step:** Recall that a shift is a jump to a new level that then stays, with size $\text{shift} = \bar{x}_{\text{after}} - \bar{x}_{\text{before}}$. The plot jumps once and then stays at the new level, so this is a shift. The average of the first five readings is $\dfrac{105}{5} = 21$ and the average of the last five is $\dfrac{140}{5} = 28$. The level moved up by $28 - 21 = 7$ V.

---

## Example: reading a cycle
:: role=example kp=time-sequence-plots id=time-sequence-plots-sec4

An oven's temperature, in degrees Celsius, is logged once an hour for eighteen hours.

![Time-sequence plot of eighteen oven temperatures rising and falling in a repeating wave, with peaks at hours 3, 9 and 15](https://posh-nightingale-269.convex.site/dojo/figures/f73248ec23194c10.svg)

**Which pattern?** The line rises to a peak, falls to a low, and rises again, in the same wave each time. That repeating shape is a **cycle**.

**How long is one cycle?** Measure from one peak to the next, which is the length of one full wave. The peaks are at hours $3$, $9$ and $15$. The gaps are $9 - 3 = 6$ and $15 - 9 = 6$, so the period is $6$ hours. The lows, at hours $6$, $12$ and $18$, are also $6$ hours apart, which is a good cross-check.

**What to do with it.** A regular wave suggests something switching on and off by itself, such as the oven's heater and its thermostat. Knowing the period tells us what to look for.

---

:: role=check kp=time-sequence-plots id=time-sequence-plots-lesson-check-4
? Sixteen readings from a test rig were logged in order, and the plot rises and falls in a repeating wave.

![Time-sequence plot of sixteen readings with peaks at 18, 19, 18 and 19, each peak four readings after the last](https://posh-nightingale-269.convex.site/dojo/figures/66d66fe1788f0e1a.svg)

The peaks are at readings $2$, $6$, $10$ and $14$. How many readings long is one cycle?

**Answer:** 4

**Solution:**
**Step:** Recall that the period of a cycle is the gap between one peak and the next, $\text{period} = t_{\text{next peak}} - t_{\text{this peak}}$. The period is the distance from one peak to the next. The peaks are at $2, 6, 10, 14$, and each is $6 - 2 = 4$ readings after the one before. So one cycle is $4$ readings long.

---

## Pairs of measurements: the scatter diagram
:: role=tutorial kp=sample-correlation

Often each unit gives *two* numbers: a sensor's temperature and its response time, a board's line speed and its number of defects. To see how the two numbers relate, draw a **scatter diagram**: one dot per unit, placed at the point $(x, y)$ made from its pair of values.

Decide which variable goes where. The variable you set, or that you think drives the other, goes on the horizontal axis ($x$, the *independent* or explanatory variable). The one that responds goes on the vertical axis ($y$, the *dependent* or response variable). Label each axis with the name and unit, and give each an even scale.

Unlike a time-sequence plot, the dots in a scatter diagram are **not joined**. They are separate observations, and what matters is the shape of the cloud they make.

If the values on an axis all sit far from zero, such as temperatures between $100$ and $150$, you do not have to start the axis at $0$. Start it near the smallest value instead, so the dots spread across the page instead of bunching in one corner. Mark the break on the axis (a small zig-zag) so a reader knows the scale does not start at zero.

---

## Example: constructing a scatter diagram
:: role=example kp=sample-correlation id=sample-correlation-sec1

A lab soaks five boards in a cleaning bath for different times and measures the contaminant left on each, in parts per million.

| Soak time (h) | 1 | 2 | 4 | 5 | 7 |
|---|---|---|---|---|---|
| Contaminant (ppm) | 12 | 10 | 8 | 6 | 4 |

**Step 1: assign the axes.** The lab chose the soak time, and the contaminant is the response, so soak time goes on the horizontal axis and contaminant on the vertical axis.

**Step 2: choose the scales.** The soak times run from $1$ to $7$, so a horizontal scale from $0$ to $8$ works. The contaminant runs from $4$ to $12$, so a vertical scale from $0$ to $14$ in steps of $2$ works.

**Step 3: plot one dot per board.** The pairs are $(1, 12), (2, 10), (4, 8), (5, 6), (7, 4)$. For each, go right to the soak time and up to the contaminant, and mark a dot.

![Scatter diagram of five points sloping downward from (1, 12) to (7, 4)](https://posh-nightingale-269.convex.site/dojo/figures/2e0cddda77b606da.svg)

**Reading it.** The dots slope downward: the longer the soak, the less contaminant is left.

---

:: role=check kp=sample-correlation id=sample-correlation-lesson-check-1
? A lab etches six wafers for different times and measures the etch depth.

| Etch time (s) | 5 | 10 | 15 | 20 | 25 | 30 |
|---|---|---|---|---|---|---|
| Depth ($\mu$m) | 2 | 4 | 4 | 8 | 10 | 12 |

Four points are already on the grid. Add the two missing points, for $15$ s and $25$ s.

**Plot:** x 0 to 30 step 5 "Etch time (s)"; y 0 to 12 step 2 "Depth (µm)"; given (5,2) (10,4) (20,8) (30,12)
**Answer:** (15,4) (25,10)

**Solution:**
**Step:** Recall how a scatter diagram is drawn and read: one dot at $(x, y)$ per pair, with $x$ on the horizontal axis and $y$ on the vertical axis. Each wafer is one dot. For the $15$ s wafer, go right to $15$ and up to the depth $4$, giving $(15, 4)$. For the $25$ s wafer, go right to $25$ and up to $10$, giving $(25, 10)$.

---

## Example: reading values off a scatter diagram
:: role=example kp=sample-correlation id=sample-correlation-sec2

Nine VS-100 sensors were tested at different temperatures, and the scatter diagram shows each sensor's response time. No two dots share the same temperature or the same response time.

![Scatter diagram of nine points drifting downward as the temperature rises from 20 to 60, with response times from 70 down to 25](https://posh-nightingale-269.convex.site/dojo/figures/9c83b0fe49f0b820.svg)

**Question 1: what was the response time of the sensor tested at $40\,^\circ$C?** Find $40$ on the horizontal axis and go straight up to the dot above it. Then go straight across to the vertical axis. The dot is level with $40$, so the response time was $40$ ms.

**Question 2: at what temperature was the sensor with a response time of $65$ ms tested?** This time start on the vertical axis. Find $65$ and go straight across to the dot on that level. Then go straight down to the horizontal axis. The dot is above $25$, so the sensor was tested at $25\,^\circ$C.

**Check.** Each answer should lead back to the same dot from the other direction. For the dot at $(40, 40)$, the temperature is $40$ and the response time is $40$.

---

:: role=check kp=sample-correlation id=sample-correlation-lesson-check-2
? Six concrete specimens were cured for different times and their strength was measured. No two dots share a cure time or a strength.

![Scatter diagram of six points rising from (2, 10) to (12, 80)](https://posh-nightingale-269.convex.site/dojo/figures/55adf80233218ec6.svg)

**Input:** Strength of the specimen cured for $10$ hours (MPa):
**Answer:** 60
**Input:** Cure time of the specimen with strength $20$ MPa (h):
**Answer:** 4

**Solution:**
**Step:** Recall how a scatter diagram is drawn and read: one dot at $(x, y)$ per pair, with $x$ on the horizontal axis and $y$ on the vertical axis. For the first question, find $10$ on the horizontal axis, go up to the dot and across: its strength is $60$ MPa. For the second, find $20$ on the vertical axis, go across to the dot and down: its cure time is $4$ hours.

---

## Example: judging statements about a scatter diagram
:: role=example kp=sample-correlation id=sample-correlation-sec3

A line produces circuit boards at different speeds. The scatter diagram shows the number of defects on each of nine boards against the line speed. No two dots overlap.

![Scatter diagram of nine boards: two at 20 units per minute (4 and 8 defects), two at 30 (9 and 12), and one at 40 with 14 defects](https://posh-nightingale-269.convex.site/dojo/figures/a9c3f49b0c6eacc4.svg)

Decide whether each statement is true.

I. Exactly two boards were produced at $20$ units per minute.

II. No board had more than $12$ defects.

III. Exactly one board had $9$ defects.

**Statement I.** Find $20$ on the horizontal axis and count the dots in that column. There are two, at heights $4$ and $8$. Statement I is **true**.

**Statement II.** Look for any dot above the level $12$. The dot at line speed $40$ has $14$ defects, so there is a board with more than $12$. Statement II is **false**.

**Statement III.** Find $9$ on the vertical axis and count the dots on that level. There is exactly one, at line speed $30$. Statement III is **true**.

Only I and III are true.

---

:: role=check kp=sample-correlation id=sample-correlation-lesson-check-3
? Eight machines were surveyed: the scatter diagram shows each machine's age and its latest repair cost. No two dots overlap.

![Scatter diagram of eight machines: two aged 2 years (costs 6 and 10), two aged 5 years (costs 12 and 14)](https://posh-nightingale-269.convex.site/dojo/figures/a54309db1e6708ba.svg)

Which statements are true?

I. Exactly two machines are $5$ years old.

II. No machine cost less than $\$400$ to repair.

III. Exactly one machine cost $\$1200$ to repair.

The vertical axis is in hundreds of dollars.

1. I only
2. II only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall how a scatter diagram is drawn and read: one dot at $(x, y)$ per pair, with $x$ on the horizontal axis and $y$ on the vertical axis. Statement I: two dots sit above age $5$, at costs $12$ and $14$. True.
**Step:** Statement II: the lowest dot is at cost $4$ (hundred), which is $\$400$, so no machine cost less than that. True.
**Step:** Statement III: the level $12$ has two dots, at ages $5$ and $6$, so two machines cost $\$1200$, not one. False. Only I and II are true.

---

## How tight is the pattern? The correlation coefficient
:: role=tutorial kp=sample-correlation

A scatter diagram shows the direction of a relationship (do the dots rise or fall?) and how closely the dots follow a straight line. The **sample correlation coefficient** $r$ puts both into one number.

$$-1 \le r \le 1.$$

- The **sign** gives the direction: $r > 0$ when $y$ tends to rise with $x$, and $r < 0$ when $y$ tends to fall as $x$ rises.
- The **size** $|r|$ gives the tightness. $|r| = 1$ means every dot lies exactly on a straight line, and $r = 0$ means no straight-line relationship at all.

![Four small scatter diagrams: points hugging a rising line, points hugging a falling line, points loosely following a rising line, and points with no pattern](https://posh-nightingale-269.convex.site/dojo/figures/5c08dd9459a620c2.svg)

A common rule of thumb for the size:

- $|r| > 0.7$: **strong**. The dots hug a line.
- $0.3 \le |r| \le 0.7$: **weak**. The dots follow a line, but many are far from it.
- $|r| < 0.3$: **negligible**. There is no real straight-line pattern.

Two warnings. $r$ only measures *straight-line* patterns: dots that follow a clear curve can have $r$ close to $0$. And a strong correlation does not by itself show that $x$ causes $y$: both might be driven by something else.

---

:: role=check kp=sample-correlation id=sample-correlation-lesson-check-0
? Five scatter diagrams have these correlation coefficients. Which one shows the **tightest** straight-line pattern?

1. $r = 0.6$
2. $r = -0.9$
3. $r = 0.05$
4. $r = 0.75$
5. $r = -0.3$

**Correct:** 2

**Solution:**
**Step:** Recall that the correlation coefficient satisfies $-1 \le r \le 1$: the sign gives the direction of the trend and $|r|$ gives how tightly the dots follow a line. Tightness is the size $|r|$, not the sign, because the sign only gives the direction. The sizes are $0.6$, $0.9$, $0.05$, $0.75$ and $0.3$, and the largest is $0.9$, which belongs to $r = -0.9$: the dots hug a falling line very closely.

---

## Computing r
:: role=tutorial kp=sample-correlation

The correlation coefficient compares how $x$ and $y$ vary *together* with how each varies *alone*:

$$r = \frac{\operatorname{Cov}(x, y)}{\sigma_x\,\sigma_y},$$

where $\operatorname{Cov}(x, y)$ is the **covariance**, the average of the products of the deviations $(x_i - \bar{x})(y_i - \bar{y})$, and $\sigma_x, \sigma_y$ are the standard deviations. A dot with both deviations of the same sign (up-right or down-left of the centre) adds a positive product, and a dot with opposite signs adds a negative one. So the covariance, and with it $r$, is positive when the dots rise and negative when they fall.

Writing the sums of squared deviations that you met for the variance, with one more for the cross-products,

$$S_{xx} = \sum (x_i - \bar{x})^2, \qquad S_{yy} = \sum (y_i - \bar{y})^2, \qquad S_{xy} = \sum (x_i - \bar{x})(y_i - \bar{y}),$$

the covariance is $S_{xy}$ divided by $n$ and the variances are $S_{xx}$ and $S_{yy}$ divided by $n$. The $n$'s cancel in the ratio, so

$$r = \frac{S_{xy}}{\sqrt{S_{xx}\,S_{yy}}}.$$

It does not matter whether a source divides by $n$ or by $n - 1$, provided the covariance and both standard deviations use the same one. The value of $r$ is the same either way.

**Recipe from data:** find the two means; write each deviation; form the squares and the cross-products; add them to get $S_{xx}$, $S_{yy}$, $S_{xy}$; then divide.

---

## Example: r from the covariance and the standard deviations
:: role=example kp=sample-correlation id=sample-correlation-sec4

A study of a soldering process finds that the covariance of oven temperature $x$ and a joint's strength $y$ is $\operatorname{Cov}(x, y) = -10.8$, with standard deviations $\sigma_x = 3$ and $\sigma_y = 6$. Find $r$ and describe the correlation.

**Pick the formula.** The covariance and both standard deviations are given, so use $r = \dfrac{\operatorname{Cov}(x, y)}{\sigma_x\,\sigma_y}$.

**Substitute.**

$$r = \frac{-10.8}{3 \cdot 6} = \frac{-10.8}{18} = -0.6.$$

**Interpret.** The sign is negative, so $y$ tends to fall as $x$ rises. The size is $|r| = 0.6$, which lies between $0.3$ and $0.7$, so the correlation is weak. It is a **weak negative correlation**.

**Check.** A correlation must lie between $-1$ and $1$. If the answer had been $-1.4$, the covariance would have been mis-copied.

---

:: role=check kp=sample-correlation id=sample-correlation-lesson-check-4
? The covariance of $x$ and $y$ is $15.6$, and the standard deviations are $\sigma_x = 4$ and $\sigma_y = 5$. Find $r$.

**Answer:** 0.78

**Solution:**
**Step:** Recall $r = \dfrac{\operatorname{Cov}(x, y)}{\sigma_x\,\sigma_y}$. Divide the covariance by the product of the standard deviations: $r = \dfrac{15.6}{4 \cdot 5} = \dfrac{15.6}{20} = 0.78$. This is above $0.7$, so it is a strong positive correlation.

---

## Example: r from the data, using the sums of squares
:: role=example kp=sample-correlation id=sample-correlation-sec5

Four sensors were run at different settings $x$ and gave outputs $y$:

| $x$ | 4 | 7 | 8 | 13 |
|---|---|---|---|---|
| $y$ | 10 | 6 | 12 | 16 |

The means are $\bar{x} = 8$ and $\bar{y} = 11$. Find $r$ to $2$ decimal places.

**Set up.** Use $r = \dfrac{S_{xy}}{\sqrt{S_{xx}\,S_{yy}}}$. Start with the deviations $x - 8$ and $y - 11$:

| $x - \bar{x}$ | $-4$ | $-1$ | $0$ | $5$ |
|---|---|---|---|---|
| $y - \bar{y}$ | $-1$ | $-5$ | $1$ | $5$ |

**The cross-products.** Multiply each pair of deviations and add:

$$S_{xy} = (-4)(-1) + (-1)(-5) + (0)(1) + (5)(5) = 4 + 5 + 0 + 25 = 34.$$

**The squares.**

$$S_{xx} = 16 + 1 + 0 + 25 = 42, \qquad S_{yy} = 1 + 25 + 1 + 25 = 52.$$

**Divide.**

$$r = \frac{34}{\sqrt{42 \cdot 52}} = \frac{34}{\sqrt{2184}} \approx \frac{34}{46.73} \approx 0.73.$$

**Interpret.** The value is positive and just above $0.7$, so the correlation is strong and positive.

---

:: role=check kp=sample-correlation id=sample-correlation-lesson-check-5
? Four readings have

| $x$ | 3 | 5 | 6 | 10 |
|---|---|---|---|---|
| $y$ | 11 | 9 | 14 | 18 |

with $\bar{x} = 6$ and $\bar{y} = 13$. Find $r$ to $2$ decimal places.

**Answer:** 0.87
**Tolerance:** 0.005

**Solution:**
**Step:** Recall $r = \dfrac{S_{xy}}{\sqrt{S_{xx}\,S_{yy}}}$ with $S_{xy} = \sum (x_i - \bar{x})(y_i - \bar{y})$, $S_{xx} = \sum (x_i - \bar{x})^2$ and $S_{yy} = \sum (y_i - \bar{y})^2$. The deviations of $x$ are $-3, -1, 0, 4$ and of $y$ are $-2, -4, 1, 5$. So $S_{xy} = 6 + 4 + 0 + 20 = 30$, $S_{xx} = 9 + 1 + 0 + 16 = 26$ and $S_{yy} = 4 + 16 + 1 + 25 = 46$.
**Step:** Then $r = \dfrac{30}{\sqrt{26 \cdot 46}} = \dfrac{30}{\sqrt{1196}} \approx \dfrac{30}{34.58} \approx 0.87$, a strong positive correlation.

---

## A shortcut when the means are untidy
:: role=tutorial kp=sample-correlation

When the means are not whole numbers, subtracting them from every value is tedious and invites rounding slips. The sums of squared deviations can be rewritten using only the raw sums $\sum x$, $\sum y$, $\sum x^2$, $\sum y^2$ and $\sum xy$ (you met the first form of this for the variance):

$$S_{xx} = \sum x^2 - \frac{\left(\sum x\right)^2}{n}, \qquad S_{yy} = \sum y^2 - \frac{\left(\sum y\right)^2}{n}, \qquad S_{xy} = \sum xy - \frac{\left(\sum x\right)\left(\sum y\right)}{n}.$$

These are the same numbers as before: expanding $(x_i - \bar{x})^2$ and adding up gives the first form. The recipe becomes: add up the five raw sums, then compute the three $S$ values, then $r = \dfrac{S_{xy}}{\sqrt{S_{xx}\,S_{yy}}}$. Keep full precision through the $S$ values and round only at the end.

---

## Example: r from the raw sums
:: role=example kp=sample-correlation id=sample-correlation-sec6

A heater is run at five power settings $x$ (in watts) and the time $y$ (in minutes) to reach a set temperature is recorded:

| $x$ | 10 | 20 | 30 | 40 | 50 |
|---|---|---|---|---|---|
| $y$ | 41 | 38 | 28 | 25 | 19 |

Find $r$ to $2$ decimal places.

**Collect the sums.** With $n = 5$:

$$\sum x = 150, \quad \sum y = 151, \quad \sum x^2 = 5500, \quad \sum y^2 = 4895, \quad \sum xy = 3960.$$

**The three $S$ values.**

$$S_{xx} = 5500 - \frac{150^2}{5} = 5500 - 4500 = 1000,$$

$$S_{yy} = 4895 - \frac{151^2}{5} = 4895 - 4560.2 = 334.8,$$

$$S_{xy} = 3960 - \frac{150 \cdot 151}{5} = 3960 - 4530 = -570.$$

**Divide.**

$$r = \frac{-570}{\sqrt{1000 \cdot 334.8}} = \frac{-570}{\sqrt{334\,800}} \approx \frac{-570}{578.6} \approx -0.99.$$

**Interpret.** The correlation is very strong and negative: more power means a shorter heating time, which fits the physics.

---

:: role=check kp=sample-correlation id=sample-correlation-lesson-check-6
? Five pairs have $n = 5$ and

$$\sum x = 40, \quad \sum y = 150, \quad \sum x^2 = 366, \quad \sum y^2 = 4734, \quad \sum xy = 1302.$$

Find $r$ to $2$ decimal places.

**Answer:** 0.98
**Tolerance:** 0.005

**Solution:**
**Step:** Recall $r = \dfrac{S_{xy}}{\sqrt{S_{xx}\,S_{yy}}}$ and the shortcut forms $S_{xx} = \sum x^2 - \dfrac{(\sum x)^2}{n}$, $S_{yy} = \sum y^2 - \dfrac{(\sum y)^2}{n}$, $S_{xy} = \sum xy - \dfrac{(\sum x)(\sum y)}{n}$. Here $S_{xx} = 366 - \dfrac{40^2}{5} = 366 - 320 = 46$, $S_{yy} = 4734 - \dfrac{150^2}{5} = 4734 - 4500 = 234$ and $S_{xy} = 1302 - \dfrac{40 \cdot 150}{5} = 1302 - 1200 = 102$.
**Step:** So $r = \dfrac{102}{\sqrt{46 \cdot 234}} = \dfrac{102}{\sqrt{10\,764}} \approx \dfrac{102}{103.75} \approx 0.98$, a strong positive correlation.

---

## Example: interpreting r in context
:: role=example kp=sample-correlation id=sample-correlation-sec7

A plant engineer records the humidity $x$ (in percent) and the number of rejected parts $y$ over four days:

| $x$ | 4 | 7 | 16 | 5 |
|---|---|---|---|---|
| $y$ | 23 | 35 | 11 | 15 |

The means are $\bar{x} = 8$ and $\bar{y} = 21$. Which statements are true?

I. $r \approx -0.48$.

II. There is a strong negative correlation between $x$ and $y$.

III. There is a weak negative correlation between $x$ and $y$.

**Compute $r$ first.** The deviations of $x$ are $-4, -1, 8, -3$ and of $y$ are $2, 14, -10, -6$. Then

$$S_{xy} = -8 - 14 - 80 + 18 = -84,$$

$$S_{xx} = 16 + 1 + 64 + 9 = 90, \qquad S_{yy} = 4 + 196 + 100 + 36 = 336,$$

$$r = \frac{-84}{\sqrt{90 \cdot 336}} = \frac{-84}{\sqrt{30\,240}} \approx \frac{-84}{173.9} \approx -0.48.$$

**Statement I** is **true**: the computed value is $-0.48$.

**Statement II** is **false**: $|r| = 0.48$ is not above $0.7$, so the correlation is not strong.

**Statement III** is **true**: $0.3 \le 0.48 \le 0.7$ and the sign is negative, so it is a weak negative correlation.

Only I and III are true.

---

:: role=check kp=sample-correlation id=sample-correlation-lesson-check-7
? A technician records the age $x$ (in weeks) of a cutting tool and the number of defective parts $y$ from four runs:

| $x$ | 2 | 4 | 6 | 8 |
|---|---|---|---|---|
| $y$ | 9 | 7 | 8 | 4 |

The means are $\bar{x} = 5$ and $\bar{y} = 7$. Which statements are true?

I. $r \approx -0.84$.

II. There is a strong negative correlation between $x$ and $y$.

III. There is a weak negative correlation between $x$ and $y$.

1. I only
2. I and II only
3. II and III only
4. III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** Recall $r = \dfrac{S_{xy}}{\sqrt{S_{xx}\,S_{yy}}}$ with $S_{xy} = \sum (x_i - \bar{x})(y_i - \bar{y})$, $S_{xx} = \sum (x_i - \bar{x})^2$ and $S_{yy} = \sum (y_i - \bar{y})^2$. The deviations of $x$ are $-3, -1, 1, 3$ and of $y$ are $2, 0, 1, -3$. So $S_{xy} = -6 + 0 + 1 - 9 = -14$, $S_{xx} = 9 + 1 + 1 + 9 = 20$ and $S_{yy} = 4 + 0 + 1 + 9 = 14$, which gives $r = \dfrac{-14}{\sqrt{20 \cdot 14}} = \dfrac{-14}{\sqrt{280}} \approx -0.84$. Statement I is true.
**Step:** $|r| = 0.84$ is above $0.7$, so the correlation is strong (II true) and not weak (III false). The answer is "I and II only".

---

:: role=check kp=sample-correlation id=sample-correlation-lesson-check-7b
? A lab records the oven set-point $x$ (in coded units) and the resulting hardness $y$ of four samples:

| $x$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| $y$ | 5 | 9 | 6 | 10 |

The means are $\bar{x} = 2.5$ and $\bar{y} = 7.5$. Which best describes the correlation between $x$ and $y$?

1. Strong and positive.
2. Weak and positive.
3. Weak and negative.
4. Strong and negative.
5. Negligible.

**Correct:** 2

**Solution:**
**Step:** Recall $r = \dfrac{S_{xy}}{\sqrt{S_{xx}\,S_{yy}}}$ with $S_{xy} = \sum (x_i - \bar{x})(y_i - \bar{y})$, $S_{xx} = \sum (x_i - \bar{x})^2$ and $S_{yy} = \sum (y_i - \bar{y})^2$. The deviations of $x$ are $-1.5, -0.5, 0.5, 1.5$ and of $y$ are $-2.5, 1.5, -1.5, 2.5$. Then $S_{xy} = 3.75 - 0.75 - 0.75 + 3.75 = 6$, $S_{xx} = 5$ and $S_{yy} = 17$, so $r = \dfrac{6}{\sqrt{5 \cdot 17}} = \dfrac{6}{\sqrt{85}} \approx 0.65$.
**Step:** The sign is positive, and $0.3 \le 0.65 \le 0.7$ puts the size in the weak band, so the correlation is weak and positive (option 2).

---

# Lesson: recap
:: id=time-and-scatter-plots-recap minutes=8 title="Time-sequence and scatter plots: recap"

## Time-sequence plots
:: role=tutorial kp=time-sequence-plots

Plot readings in the order taken (order on the horizontal axis, value on the vertical axis) and join the dots. Look for a **stable** wobble around one level, a **trend** (steady drift), a **shift** (a jump to a new level that stays) and a **cycle** (a repeating wave, with its period measured peak to peak). A pattern needs several points in a row, and the plot says when something changed, not why.

---

## Example: a shift
:: role=example kp=time-sequence-plots

Eight readings: $31, 30, 32, 31, 40, 41, 39, 40$. The first four average $31$ and the last four average $40$, and the plot jumps once between reading $4$ and reading $5$ and stays up. That is a shift of $40 - 31 = 9$.

---

## Scatter diagrams and r
:: role=tutorial kp=sample-correlation

A scatter diagram has one dot per unit at $(x, y)$: the variable you set goes on the horizontal axis, and the dots are not joined. Read a value by going straight from one axis to the dot and across to the other. The correlation coefficient is

$$r = \frac{S_{xy}}{\sqrt{S_{xx}\,S_{yy}}} = \frac{\operatorname{Cov}(x, y)}{\sigma_x\,\sigma_y}, \qquad -1 \le r \le 1,$$

with $S_{xx} = \sum x^2 - \dfrac{(\sum x)^2}{n}$ and $S_{xy} = \sum xy - \dfrac{\sum x \sum y}{n}$. The sign gives the direction. Rule of thumb: $|r| > 0.7$ strong, $0.3 \le |r| \le 0.7$ weak, $|r| < 0.3$ negligible. It measures straight-line patterns only, and correlation is not cause.

---

## Example: computing r
:: role=example kp=sample-correlation

For $x = 2, 4, 6$ and $y = 3, 7, 8$: $\bar{x} = 4$, $\bar{y} = 6$, $S_{xy} = (-2)(-3) + 0 + (2)(2) = 10$, $S_{xx} = 8$ and $S_{yy} = 9 + 1 + 4 = 14$. So $r = \dfrac{10}{\sqrt{8 \cdot 14}} = \dfrac{10}{\sqrt{112}} \approx 0.94$, a strong positive correlation.
