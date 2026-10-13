---
topic: time-and-scatter-plots
title: Time-Sequence Plots
order: 70
kps:
  - key: time-sequence-plots
    title: Time-sequence plots
---

# Lesson: full
:: id=time-and-scatter-plots-lesson minutes=25 title="Time-Sequence Plots"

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

# Lesson: recap
:: id=time-and-scatter-plots-recap minutes=8 title="Time-sequence and scatter plots: recap"

## Time-sequence plots
:: role=tutorial kp=time-sequence-plots

Plot readings in the order taken (order on the horizontal axis, value on the vertical axis) and join the dots. Look for a **stable** wobble around one level, a **trend** (steady drift), a **shift** (a jump to a new level that stays) and a **cycle** (a repeating wave, with its period measured peak to peak). A pattern needs several points in a row, and the plot says when something changed, not why.

---

## Example: a shift
:: role=example kp=time-sequence-plots

Eight readings: $31, 30, 32, 31, 40, 41, 39, 40$. The first four average $31$ and the last four average $40$, and the plot jumps once between reading $4$ and reading $5$ and stays up. That is a shift of $40 - 31 = 9$.
