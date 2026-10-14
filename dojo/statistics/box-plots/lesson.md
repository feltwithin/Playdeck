---
topic: box-plots
title: Five-Number Summary and Box Plots
order: 60
kps:
  - key: five-number-summary
    title: Five-number summary and box plots
    prerequisites: [range-and-iqr/quartiles-and-iqr, distribution-shape/shape-and-outliers]
---

# Lesson: full
:: id=box-plots-lesson minutes=35 title="Five-number summary and box plots"

## What a box plot shows
:: role=tutorial kp=five-number-summary

A histogram needs a few dozen values before its shape means anything, and it is awkward to put two of them side by side. A **box plot** (also called a box-and-whisker plot) squeezes a data set into five numbers and one small picture, so many data sets can sit on the same axis and be compared at a glance.

The five numbers are the **five-number summary**:

$$\text{minimum}, \quad Q_1, \quad \text{median}, \quad Q_3, \quad \text{maximum}.$$

To draw the box plot, put the five numbers on a number line:

- Draw a **box** from $Q_1$ to $Q_3$.
- Draw a line **inside the box at the median**.
- Draw **whiskers**: a line from the box out to the minimum on the left, and out to the maximum on the right, with a short bar at each end.

Because the quartiles cut the sorted data into four parts of about equal size, each piece of the picture holds about a quarter of the data: the left whisker, the box's left half, the box's right half and the right whisker. The box as a whole holds the middle half of the data, and its length is the interquartile range.

---

## Example: reading values off a box plot
:: role=example kp=five-number-summary id=five-number-summary-sec1

The box plot shows the settling times of a batch of VS-100 sensors, in milliseconds. Find the median, then the other four numbers of the summary.

![Box plot of settling times: whiskers at 6 and 40, box from 12 to 26, median line at 18](https://posh-nightingale-269.convex.site/dojo/figures/9070af86a8990830.svg)

**The median** is the line inside the box. Following it straight down to the scale, it lines up with the mark at $18$, so the median is $18$ ms.

**The quartiles** are the two ends of the box: $Q_1 = 12$ on the left and $Q_3 = 26$ on the right.

**The extremes** are the ends of the whiskers: the minimum is $6$ and the maximum is $40$.

**Two quantities follow.** The box length is the interquartile range:

$$\text{IQR} = Q_3 - Q_1 = 26 - 12 = 14 \text{ ms},$$

and the whiskers together give the range, $40 - 6 = 34$ ms.

**Check.** The values must be in order: $6 < 12 < 18 < 26 < 40$. A box plot read in the wrong order is the sign of a slip.

---

:: role=check kp=five-number-summary id=five-number-summary-lesson-check-1
? The box plot shows the thicknesses of a batch of coatings, in micrometres.

![Box plot: whiskers at 10 and 45, box from 15 to 30, median at 20](https://posh-nightingale-269.convex.site/dojo/figures/a4df074e5ce32171.svg)

What is the upper quartile?

**Answer:** 30

**Solution:**
**Step:** Recall that a box plot is drawn from the five-number summary $\min, Q_1, \text{median}, Q_3, \max$: the box runs from $Q_1$ to $Q_3$ with a line at the median, and the whiskers reach to the minimum and maximum. The upper quartile $Q_3$ is the right end of the box, the end farther from the minimum. Reading straight down to the scale, it lines up with $30$, so $Q_3 = 30$.

---

:: role=check kp=five-number-summary id=five-number-summary-lesson-check-1b
? The box plot shows the scores of a batch of units in a burn-in test.

![Box plot: whiskers at 0 and 22, box from 4 to 18, median at 10](https://posh-nightingale-269.convex.site/dojo/figures/f968f94b8cbb4b24.svg)

What is the interquartile range?

**Answer:** 14

**Solution:**
**Step:** Recall $\text{IQR} = Q_3 - Q_1$, the length of the box. The interquartile range is the length of the box, from $Q_1 = 4$ to $Q_3 = 18$. So $\text{IQR} = 18 - 4 = 14$. The whiskers are not part of it, so the minimum and maximum play no role.

---

## Centre and spread from a box plot
:: role=tutorial kp=five-number-summary

A box plot makes the two basic questions about a distribution very direct.

- **Centre.** The median line is a typical value. It is the middle of the data by position, so half of the values lie on each side.
- **Spread.** The box length is the IQR, the width of the middle half of the data. The whole span from the left whisker to the right whisker is the range.

When describing a spread, prefer the IQR to the range. The IQR is hardly affected by one extreme reading, but the range is determined by the two extremes alone.

**Watch out.** The maximum belongs to the spread. It is rarely the centre.

---

## Example: describing centre and spread
:: role=example kp=five-number-summary id=five-number-summary-sec2

The box plot shows the number of milliseconds that each of a set of packets spent in a buffer. Give a typical value and say how wide the middle half of the data is.

![Box plot: whiskers at 10 and 70, box from 20 to 50, median at 30](https://posh-nightingale-269.convex.site/dojo/figures/11b52bea0bc6daf3.svg)

**Typical value.** The median is the centre, and the line in the box lines up with $30$. A typical packet spends about $30$ ms in the buffer.

**Spread of the middle half.** The box runs from $Q_1 = 20$ to $Q_3 = 50$, so

$$\text{IQR} = 50 - 20 = 30 \text{ ms}.$$

The middle half of the packets have buffer times spread across $30$ ms.

**In context.** Half of the packets spent between $20$ and $50$ ms in the buffer. Notice that the median is closer to $Q_1$ than to $Q_3$, which hints that the values are bunched at the lower end, with a longer upper half. We use that idea later in this lesson.

---

:: role=check kp=five-number-summary id=five-number-summary-lesson-check-2
? The box plot shows the lengths, in millimetres, of a batch of rods.

![Box plot: whiskers at 0 and 40, box from 10 to 25, median at 15](https://posh-nightingale-269.convex.site/dojo/figures/6d037cde8860a59a.svg)

Give a typical value and the width of the middle half.

**Input:** Typical value (median):
**Answer:** 15
**Input:** Width of the middle half (IQR):
**Answer:** 15

**Solution:**
**Step:** Recall that a box plot is drawn from the five-number summary $\min, Q_1, \text{median}, Q_3, \max$, with a line at the median and $\text{IQR} = Q_3 - Q_1$ the length of the box. The median line is at $15$, so a typical rod is about $15$ mm long. The box runs from $10$ to $25$, so the middle half spans $\text{IQR} = 25 - 10 = 15$ mm.

---

:: role=check kp=five-number-summary id=five-number-summary-lesson-check-2b
? The box plot shows the processing times, in seconds, of a batch of jobs.

![Box plot: whiskers at 20 and 80, box from 35 to 55, median at 40](https://posh-nightingale-269.convex.site/dojo/figures/04e2f66e6d5d7a33.svg)

Give a typical value and the width of the middle half.

**Input:** Typical value (median):
**Answer:** 40
**Input:** Width of the middle half (IQR):
**Answer:** 20

**Solution:**
**Step:** Recall that a box plot is drawn from the five-number summary $\min, Q_1, \text{median}, Q_3, \max$, with a line at the median and $\text{range} = \max - \min$. The median is the line in the box, at $40$ s. The box runs from $Q_1 = 35$ to $Q_3 = 55$, so $\text{IQR} = 55 - 35 = 20$ s. The largest job, $80$ s, is part of the spread, not the centre.

---

## Drawing a box plot from a summary
:: role=tutorial kp=five-number-summary

Given the five numbers, you can draw the plot without seeing the data:

- Choose a scale that holds the minimum and maximum, with equal spacing.
- Draw the box from $Q_1$ to $Q_3$.
- Put a line in the box at the median.
- Join the box to the minimum and maximum with whiskers.

Because only positions matter, a box plot can be described by lengths: the box length is $Q_3 - Q_1$, the left whisker is $Q_1 - \text{min}$ and the right whisker is $\text{max} - Q_3$. These lengths are what you compare when you choose among plots.

---

## Example: from the five numbers to the plot
:: role=example kp=five-number-summary id=five-number-summary-sec3

A data set has a minimum of $4$, a lower quartile of $8$, a median of $10$, an upper quartile of $16$ and a maximum of $20$. Draw its box plot.

**Choose a scale.** The values run from $4$ to $20$, so a scale from $0$ to $22$ in steps of $2$ is convenient.

**Draw the box.** It runs from $8$ to $16$, so its length is $16 - 8 = 8$.

**Mark the median.** A line inside the box at $10$. The median is close to the left end of the box ($10 - 8 = 2$ from $Q_1$, but $16 - 10 = 6$ from $Q_3$), so the line sits in the left part.

**Add the whiskers.** The left whisker goes from $8$ down to $4$, a length of $4$. The right whisker goes from $16$ up to $20$, also a length of $4$.

![Box plot drawn from the summary 4, 8, 10, 16, 20: box from 8 to 16 with median at 10](https://posh-nightingale-269.convex.site/dojo/figures/d6d2ba883755b81f.svg)

---

:: role=check kp=five-number-summary id=five-number-summary-lesson-check-3
? A data set has the five-number summary $5, 12, 15, 24, 30$. Build its box plot.

**Boxplot:** 0 to 32 step 1
**Answer:** low=5 q1=12 median=15 q3=24 high=30

**Solution:**
**Step:** Recall that a box plot is drawn from the five-number summary $\min, Q_1, \text{median}, Q_3, \max$: the box runs from $Q_1$ to $Q_3$ with a line at the median, and the whiskers reach to the minimum and maximum. Put the whisker ends at the minimum $5$ and the maximum $30$, the box from $Q_1 = 12$ to $Q_3 = 24$, and the median line at $15$. The box has length $12$, the left whisker is $12 - 5 = 7$ long and the right whisker is $30 - 24 = 6$ long.

---

:: role=check kp=five-number-summary id=five-number-summary-lesson-check-3b
? A data set has the five-number summary $50, 60, 65, 80, 95$. Build its box plot.

**Boxplot:** 45 to 100 step 5
**Answer:** low=50 q1=60 median=65 q3=80 high=95

**Solution:**
**Step:** Recall that a box plot is drawn from the five-number summary $\min, Q_1, \text{median}, Q_3, \max$, and that $\text{IQR} = Q_3 - Q_1$ is the length of the box. The box runs from $60$ to $80$, so its length is $20$. The left whisker is $60 - 50 = 10$ long and the right whisker is $95 - 80 = 15$ long, so the longer whisker has length $15$.

---

## Box plots from raw data
:: role=tutorial kp=five-number-summary

From a list of data values, the five-number summary comes from the quartile method:

- Sort the data. The minimum and maximum are the first and last values.
- Find the median.
- Split into a lower and an upper half. If $n$ is odd, leave the median out of both halves. If $n$ is even, the halves are just the two groups of $\tfrac{n}{2}$.
- $Q_1$ is the median of the lower half and $Q_3$ is the median of the upper half.

Then draw the box plot from the five numbers.

---

## Example: five-number summary and box plot from data
:: role=example kp=five-number-summary id=five-number-summary-sec4

The numbers of defective chips found on seven wafers are

$$31, \quad 12, \quad 24, \quad 18, \quad 15, \quad 30, \quad 23.$$

Find the five-number summary and draw the box plot.

**Sort the data.** $12, 15, 18, 23, 24, 30, 31$. The minimum is $12$ and the maximum is $31$.

**Median.** With $n = 7$ the median is the fourth value, $23$.

**Halves.** Since $n$ is odd, the median is left out. The lower half is $12, 15, 18$ and the upper half is $24, 30, 31$.

**Quartiles.** The median of the lower half is $Q_1 = 15$, and the median of the upper half is $Q_3 = 30$.

The summary is $12, 15, 23, 30, 31$. The box runs from $15$ to $30$, the median line is at $23$, and the whiskers reach $12$ and $31$.

![Box plot of the seven values: whiskers at 12 and 31, box from 15 to 30, median at 23](https://posh-nightingale-269.convex.site/dojo/figures/b790725742649e8d.svg)

**Check.** The five numbers must be in increasing order, and each half of the data lies in a piece of the plot: three values below the median, three above it.

---

:: role=check kp=five-number-summary id=five-number-summary-lesson-check-4
? The numbers of retransmissions in nine tests are

$$7, \quad 3, \quad 9, \quad 4, \quad 12, \quad 5, \quad 8, \quad 10, \quad 6.$$

Build the box plot of this data. The number line moves in steps of $0.5$.

**Boxplot:** 0 to 14 step 0.5
**Answer:** low=3 q1=4.5 median=7 q3=9.5 high=12

**Solution:**
**Step:** Recall that the five-number summary is $\min, Q_1, \text{median}, Q_3, \max$, with $Q_1$ and $Q_3$ the medians of the lower and upper halves (the median is left out of both halves when $n$ is odd). Sorted: $3, 4, 5, 6, 7, 8, 9, 10, 12$. With $n = 9$ the median is the fifth value, $7$, and it is left out of the halves. The lower half is $3, 4, 5, 6$ with median $\dfrac{4 + 5}{2} = 4.5$, and the upper half is $8, 9, 10, 12$ with median $\dfrac{9 + 10}{2} = 9.5$. The summary is $3, 4.5, 7, 9.5, 12$.

---

:: role=check kp=five-number-summary id=five-number-summary-lesson-check-4b
? The numbers of faults found on eight boards are

$$2, \quad 9, \quad 4, \quad 11, \quad 6, \quad 15, \quad 8, \quad 5.$$

Build the box plot of this data. The number line moves in steps of $0.5$.

**Boxplot:** 0 to 16 step 0.5
**Answer:** low=2 q1=4.5 median=7 q3=10 high=15

**Solution:**
**Step:** Recall that the five-number summary is $\min, Q_1, \text{median}, Q_3, \max$, with $Q_1$ and $Q_3$ the medians of the lower and upper halves. Sorted: $2, 4, 5, 6, 8, 9, 11, 15$. With $n = 8$ the median is the mean of the fourth and fifth values, $\dfrac{6 + 8}{2} = 7$. The halves are $2, 4, 5, 6$ and $8, 9, 11, 15$, with medians $Q_1 = \dfrac{4 + 5}{2} = 4.5$ and $Q_3 = \dfrac{9 + 11}{2} = 10$. The summary is $2, 4.5, 7, 10, 15$.

---

## Skew in a box plot
:: role=tutorial kp=five-number-summary

The box plot shows skew through the two halves of the box. Compare the distance from the median to each quartile:

- The **left tail** is the distance from the median down to $Q_1$.
- The **right tail** is the distance from the median up to $Q_3$.

If the right tail is longer, the distribution is **right-skewed**. If the left tail is longer, it is **left-skewed**. If the two are equal, it is **symmetric**. The whiskers add to the evidence: a long whisker on the same side points the same way.

The median line is *closer to the short side*. When the median sits near the right end of the box, there is little room above it and a lot of room below, so the long tail is on the left.

---

## Example: skew from a box plot
:: role=example kp=five-number-summary id=five-number-summary-sec5

The box plot shows the number of seconds that a batch of units took to pass a self-test. Describe the skew.

![Box plot with the median at 45 close to the upper quartile 50 and far from the lower quartile 25](https://posh-nightingale-269.convex.site/dojo/figures/3da0fbbb13d21dbb.svg)

**Measure the two tails.** The median is $45$. The distance down to $Q_1 = 25$ is $45 - 25 = 20$. The distance up to $Q_3 = 50$ is $50 - 45 = 5$.

**Compare.** The left part is much longer than the right part, $20$ against $5$. The left whisker is also long: $25 - 5 = 20$.

**Conclusion.** The long tail is on the left, so the distribution is **left-skewed**. Most units took a long time, between about $45$ and $50$ seconds, and a few took much less.

**Check.** The median sits close to $Q_3$. When the median is near one end of the box, the long tail is on the opposite side.

---

:: role=check kp=five-number-summary id=five-number-summary-lesson-check-5
? The box plot shows the number of iterations a program needed in each of a set of runs.

![Box plot with the median at 20 close to the lower quartile 15 and far from the upper quartile 35](https://posh-nightingale-269.convex.site/dojo/figures/325bee03c5a9ad4a.svg)

Which statement describes the distribution?

1. Left-skewed.
2. Right-skewed.
3. Symmetric.
4. Both left-skewed and right-skewed.
5. Both symmetric and right-skewed.

**Correct:** 2

**Solution:**
**Step:** Recall how skew shows on a box plot: compare $\text{median} - Q_1$ with $Q_3 - \text{median}$. The longer side points toward the longer tail, and equal sides suggest symmetry. The median is $20$. The distance down to $Q_1 = 15$ is $5$, and the distance up to $Q_3 = 35$ is $15$. The right tail is the longer one, so the distribution is right-skewed. A distribution cannot be skewed both ways, or both symmetric and skewed.

---

:: role=check kp=five-number-summary id=five-number-summary-lesson-check-5b
? The box plot shows the number of faults per board for a set of boards.

![Box plot with the median at 30, exactly midway between the quartiles 20 and 40](https://posh-nightingale-269.convex.site/dojo/figures/c5ebc0c63b27c7c1.svg)

Which statement describes the distribution?

1. Left-skewed.
2. Right-skewed.
3. Symmetric.
4. Both left-skewed and right-skewed.
5. Both symmetric and left-skewed.

**Correct:** 3

**Solution:**
**Step:** Recall how symmetry shows on a box plot: $\text{median} - Q_1 = Q_3 - \text{median}$. The median is $30$, and it is exactly $10$ above $Q_1 = 20$ and $10$ below $Q_3 = 40$. The whiskers are $10$ long on each side as well. Everything is a mirror image about the median, so the distribution is symmetric.

---

# Lesson: recap
:: id=box-plots-recap minutes=4 title="Box plots: recap"

## Five-number summary and box plots
:: role=tutorial kp=five-number-summary

The summary is minimum, $Q_1$, median, $Q_3$, maximum. Draw a box from $Q_1$ to $Q_3$, a line at the median, and whiskers to the minimum and maximum. The box length is $\text{IQR} = Q_3 - Q_1$ and the median is the centre. Compare the distance from median to $Q_1$ with the distance from median to $Q_3$: the longer side is the skew.

---

## Example: five-number summary
:: role=example kp=five-number-summary

Data: $9, 4, 15, 6, 12, 8, 20$. Sorted: $4, 6, 8, 9, 12, 15, 20$. The median is $9$ and is left out of the halves. $Q_1 = 6$ and $Q_3 = 15$. The summary is $4, 6, 9, 15, 20$ and $\text{IQR} = 9$. The median is $3$ above $Q_1$ and $6$ below $Q_3$, so the right tail is longer: right-skewed.

---
