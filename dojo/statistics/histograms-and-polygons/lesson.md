---
topic: histograms-and-polygons
title: Drawing Histograms and Frequency Polygons
order: 52
kps:
  - key: histograms-polygons
    title: Drawing and reading histograms and frequency polygons
    prerequisites: [frequency-tables/frequency-table-building]
    from: [frequency-histograms]
---

# Lesson: full
:: id=histograms-and-polygons-lesson minutes=30 title="Drawing histograms and frequency polygons"

## Histograms
:: role=tutorial kp=histograms-polygons

A **histogram** draws a frequency table. Put the measurement scale on the horizontal axis. Over each class interval, draw a bar whose **height is that class's frequency**.

Two features separate a histogram from an ordinary bar chart:

- **The bars touch.** Class intervals meet end to end on one continuous scale, and a gap would suggest two unrelated categories. An *empty* class is a bar of height zero, so a visible gap in a histogram always means that no data lies there.
- **The heights are single-class frequencies.** Do not plot cumulative frequencies unless a question asks for them. A cumulative bar for a later class includes everything before it, so cumulative bars only ever grow.

---

## Example: drawing a histogram from a frequency table
:: role=example kp=histograms-polygons id=histograms-and-polygons-sec1

Twenty-eight VS-100 settling times are tallied below. Describe the correct histogram.

| settling time $x$ (ms) | frequency |
|---|---|
| $40 \le x < 50$ | 2 |
| $50 \le x < 60$ | 5 |
| $60 \le x < 70$ | 9 |
| $70 \le x < 80$ | 7 |
| $80 \le x < 90$ | 4 |
| $90 \le x < 100$ | 1 |

**The axes.** The horizontal axis shows settling time, marked at the class boundaries $40, 50, \ldots, 100$. The vertical axis shows frequency, up to the tallest bar, $9$.

**The bars.** Each bar sits over its own class, as wide as the class and as tall as its frequency: $2$, $5$, $9$, $7$, $4$, $1$. Neighbouring bars touch.

![Histogram of settling times: touching bars over 40 to 100 ms with heights 2, 5, 9, 7, 4, 1](https://posh-nightingale-269.convex.site/dojo/figures/47326daa8951f800.svg)

**Spotting wrong drawings.** If you are asked to pick the correct histogram, test each candidate against three things: bars touching, heights equal to the frequencies, and heights in the table's order. A drawing with gaps treats the classes as categories. A drawing with the heights reversed has the peak in the wrong place. And a drawing whose bars only grow plots the cumulative frequencies $2, 7, 16, 23, 27, 28$, shown below, which is wrong for a frequency histogram.

![A wrong histogram that plots cumulative frequencies 2, 7, 16, 23, 27, 28 instead of the class frequencies](https://posh-nightingale-269.convex.site/dojo/figures/b7c14da41b1e1068.svg)

---

:: role=check kp=histograms-polygons id=histograms-and-polygons-lesson-check-1
? This histogram shows hole lengths in millimetres.

![Histogram of lengths: bars over 20 to 45 mm with heights 3, 7, 10, 6, 3](https://posh-nightingale-269.convex.site/dojo/figures/1a1ecb0641d89c4d.svg)

How many holes were measured in total?

**Answer:** 29

**Solution:**
**Step:** Recall how a histogram is read: one bar per class over its interval, with each bar's height equal to the class frequency $f_i$. Each bar's height is its class frequency, and every observation is in exactly one class, so the total is the sum of the heights: $3 + 7 + 10 + 6 + 3 = 29$ holes.

---

:: role=check kp=histograms-polygons id=histograms-and-polygons-lesson-check-1b
? This histogram shows supply voltages in volts.

![Histogram of voltages: bars over 100 to 160 V with heights 4, 9, 12, 8, 2, 1](https://posh-nightingale-269.convex.site/dojo/figures/e75958824af0796f.svg)

How many readings are at least $120$ V?

**Answer:** 23

**Solution:**
**Step:** Recall how a histogram is read: one bar per class over its interval, with each bar's height equal to the class frequency $f_i$. The bar that starts at $120$ is the third one, and a reading of exactly $120$ belongs to it. Add the heights of that bar and every bar to its right: $12 + 8 + 2 + 1 = 23$ readings.

---

## Frequency polygons
:: role=tutorial kp=histograms-polygons

A **frequency polygon** is a line version of a histogram. For each class, plot one point:

- its horizontal coordinate is the **class midpoint**, the mean of the two boundaries;
- its vertical coordinate is the class frequency.

Then join the points left to right with straight segments.

$$\text{midpoint} = \frac{\text{lower boundary} + \text{upper boundary}}{2}.$$

For the class $40 \le x < 50$ with frequency $7$ the midpoint is $\dfrac{40 + 50}{2} = 45$, so the point is $(45, 7)$. The polygon passes through the top of each bar's middle, so it tracks the histogram's outline.

---

## Example: plotting a class on a frequency polygon
:: role=example kp=histograms-polygons id=histograms-and-polygons-sec2

A frequency polygon is drawn for the class $120 \le x < 130$, which has frequency $9$. Find the coordinates of its point.

**The horizontal coordinate.** It is the midpoint of the class, the average of its ends:

$$\frac{120 + 130}{2} = \frac{250}{2} = 125.$$

**The vertical coordinate.** It is the frequency, $9$.

**The point is $(125, 9)$.**

**Check.** The midpoint must lie inside the class, between $120$ and $130$. It does, and it is exactly halfway.

---

:: role=check kp=histograms-polygons id=histograms-and-polygons-lesson-check-2
? For the class $15 \le x < 20$ with frequency $6$, find the coordinates of the point on a frequency polygon.

**Input:** $x$-coordinate:
**Answer:** 17.5
**Input:** $y$-coordinate:
**Answer:** 6

**Solution:**
**Step:** Recall that a frequency polygon plots one point per class at (midpoint, frequency), with $\text{midpoint} = \dfrac{\text{lower boundary} + \text{upper boundary}}{2}$. The $x$-coordinate is the class midpoint, $\dfrac{15 + 20}{2} = 17.5$, and the $y$-coordinate is the frequency, $6$. The point is $(17.5, 6)$.

---

:: role=check kp=histograms-polygons id=histograms-and-polygons-lesson-check-2b
? For the class $0.4 \le x < 0.8$ with frequency $11$, find the coordinates of the point on a frequency polygon.

**Input:** $x$-coordinate:
**Answer:** 0.6
**Input:** $y$-coordinate:
**Answer:** 11

**Solution:**
**Step:** Recall that a frequency polygon plots one point per class at (midpoint, frequency), with $\text{midpoint} = \dfrac{\text{lower boundary} + \text{upper boundary}}{2}$. The midpoint is $\dfrac{0.4 + 0.8}{2} = 0.6$ and the frequency is $11$, so the point is $(0.6, 11)$. The class width does not have to be a whole number.

---

## Reading a frequency polygon
:: role=tutorial kp=histograms-polygons

Read a polygon by looking at three features:

- **Peaks.** A peak is a local high point, the midpoint of a class that is more common than its neighbours. One peak means **unimodal**, and two clear peaks mean **bimodal**.
- **Spread.** How far apart the left and right ends are.
- **Tails.** A long stretch on one side with low frequencies. We say more about tails in the next section.

Peaks are located by *midpoint*, because the polygon plots midpoints. The tallest peak is the **modal class**.

---

## Example: reading a frequency polygon
:: role=example kp=histograms-polygons id=histograms-and-polygons-sec3

The polygon below shows the start-up times, in seconds, of a batch of VS-100 sensors. Describe its peaks.

![Frequency polygon of start-up times with peaks at 15 s (frequency 9) and 55 s (frequency 8)](https://posh-nightingale-269.convex.site/dojo/figures/e4c4f9aad89f1e51.svg)

**Find the peaks.** Following the line from the left, it climbs to a high point at $15$ s with frequency $9$, falls to a valley at $35$ s, then climbs again to a second high point at $55$ s with frequency $8$, and falls away. There are two separate peaks, at $15$ s and $55$ s.

**Compare them.** The first peak has frequency $9$ and the second has $8$, so the taller one is at $15$ s.

**Describe the shape.** With two clear peaks the distribution is **bimodal**. Two peaks often mean the data is a mixture of two groups, here possibly two production lines with different start-up behaviour. Spotting that is the practical value of reading a graph instead of only summarising it with one mean.

---

:: role=check kp=histograms-polygons id=histograms-and-polygons-lesson-check-3
? The frequency polygon shows the response times of a server, in minutes.

![Frequency polygon with a single peak at 35 min, frequency 12](https://posh-nightingale-269.convex.site/dojo/figures/7567d659c6522081.svg)

At what midpoint is the peak?

**Answer:** 35

**Solution:**
**Step:** Recall that the peaks of a frequency polygon show where values are most common: one peak is unimodal, two peaks are bimodal. The highest point on the polygon has frequency $12$, and it lies over the midpoint $35$ min. It is the only peak, so the distribution is unimodal with modal class centred at $35$.

---

:: role=check kp=histograms-polygons id=histograms-and-polygons-lesson-check-3b
? The polygon shows disk access times, in minutes.

![Frequency polygon with peaks at 15 (frequency 7) and 55 (frequency 10)](https://posh-nightingale-269.convex.site/dojo/figures/8396c442545dfe58.svg)

There are two peaks. At what midpoint is the taller one?

**Answer:** 55

**Solution:**
**Step:** Recall that the peaks of a frequency polygon show where values are most common: one peak is unimodal, two peaks are bimodal. The two peaks are at $15$ (frequency $7$) and $55$ (frequency $10$). The higher is the one with frequency $10$, so the taller peak is at $55$.

---

# Lesson: recap
:: id=histograms-and-polygons-recap minutes=5 title="Drawing histograms and frequency polygons: recap"

## Histograms and polygons
:: role=tutorial kp=histograms-polygons

A histogram has touching bars over the class intervals, and each bar's height is its own class frequency (not a running total). A gap means an empty class. A frequency polygon plots (midpoint, frequency) for each class, with midpoint $\dfrac{\text{lower} + \text{upper}}{2}$, and joins the points left to right with straight segments. Peaks show where values are most common.

---

## Example: a polygon point
:: role=example kp=histograms-polygons

The class $20 \le x < 30$ has frequency $8$, so its polygon point is $\left(\dfrac{20 + 30}{2},\, 8\right) = (25, 8)$.
