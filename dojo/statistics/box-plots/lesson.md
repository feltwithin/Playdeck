---
topic: box-plots
title: Five-Number Summary, Box Plots and Outliers
order: 60
kps:
  - key: five-number-summary
    title: Five-number summary and box plots
    prerequisites: [median-and-quartiles/quartiles-and-iqr, stem-leaf-and-histograms/distribution-shape]
  - key: outlier-fences
    title: Outliers and the 1.5 IQR fences
    prerequisites: [five-number-summary]
---

# Lesson: full
:: id=box-plots-lesson minutes=65 title="Five-number summary, box plots and outliers"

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

## Outliers and the fences
:: role=tutorial kp=outlier-fences

An **outlier** is a value much larger or much smaller than the rest of the data. Spotting one by eye works when the gap is huge, as in $5, 6, 6, 7, 8, 410$. But what about $41$ in a data set whose other values are $5$ to $12$? A rule removes the guesswork.

The rule is built from the box. Compute the interquartile range, and set two **fences**:

$$\text{lower fence} = Q_1 - 1.5 \times \text{IQR}, \qquad \text{upper fence} = Q_3 + 1.5 \times \text{IQR}.$$

A value **outside** the fences, below the lower or above the upper, is an outlier. A value exactly on a fence is not. A value more than $3 \times \text{IQR}$ beyond a quartile is called an **extreme outlier**.

Why $1.5$? The box already describes the typical spread, and a value more than one and a half box-lengths away from it is rarer than we would expect by chance. The rule is a convention, so treat the result as a flag worth investigating, not as proof that a reading is wrong.

---

## Example: finding a single outlier
:: role=example kp=outlier-fences id=outlier-fences-sec1

A technician logs the response times, in milliseconds, of seven requests:

$$18, \quad 22, \quad 19, \quad 21, \quad 340, \quad 20, \quad 23.$$

Which value is an outlier?

**By eye first.** Sorting gives $18, 19, 20, 21, 22, 23, 340$. Six of the values are within $5$ of each other, and $340$ is hundreds of units away. It looks like an outlier.

**Confirm with the fences.** The median is $21$, and with $n = 7$ the halves are $18, 19, 20$ and $22, 23, 340$. So $Q_1 = 19$ and $Q_3 = 23$, and

$$\text{IQR} = 23 - 19 = 4.$$

The fences are

$$19 - 1.5 \times 4 = 13, \qquad 23 + 1.5 \times 4 = 29.$$

**Compare.** Every value except $340$ is between $13$ and $29$. The value $340$ is far above the upper fence of $29$.

**The outlier is $340$ ms.** The rule and the eye agree.

---

:: role=check kp=outlier-fences id=outlier-fences-lesson-check-1
? Seven pull strengths, in newtons, are

$$41, \quad 38, \quad 44, \quad 40, \quad 6, \quad 42, \quad 39.$$

What is the outlier?

**Answer:** 6

**Solution:**
**Step:** Recall the outlier fences: $\text{lower fence} = Q_1 - 1.5\,\text{IQR}$ and $\text{upper fence} = Q_3 + 1.5\,\text{IQR}$, with $\text{IQR} = Q_3 - Q_1$; a value beyond a fence is an outlier. Sorted: $6, 38, 39, 40, 41, 42, 44$. The quartiles are $Q_1 = 38$ and $Q_3 = 42$, so $\text{IQR} = 4$ and the fences are $38 - 6 = 32$ and $42 + 6 = 48$. Only $6$ is outside them, far below the lower fence, so the outlier is $6$.

---

:: role=check kp=outlier-fences id=outlier-fences-lesson-check-1b
? Seven cycle times, in seconds, are

$$55, \quad 58, \quad 52, \quad 57, \quad 54, \quad 210, \quad 56.$$

What is the outlier?

**Answer:** 210

**Solution:**
**Step:** Recall the outlier fences: $\text{lower fence} = Q_1 - 1.5\,\text{IQR}$ and $\text{upper fence} = Q_3 + 1.5\,\text{IQR}$, with $\text{IQR} = Q_3 - Q_1$; a value beyond a fence is an outlier. Sorted: $52, 54, 55, 56, 57, 58, 210$. So $Q_1 = 54$ and $Q_3 = 58$, giving $\text{IQR} = 4$ and an upper fence of $58 + 6 = 64$. The value $210$ is far above $64$, and nothing else is outside the fences, so the outlier is $210$.

---

## Example: finding several outliers
:: role=example kp=outlier-fences id=outlier-fences-sec2

Eight voltage readings, in volts, are

$$3, \quad 58, \quad 60, \quad 61, \quad 59, \quad 62, \quad 57, \quad 140.$$

Which values are outliers?

**Sort.** $3, 57, 58, 59, 60, 61, 62, 140$.

**Quartiles.** With $n = 8$ the median is $\dfrac{59 + 60}{2} = 59.5$. The lower half is $3, 57, 58, 59$, so $Q_1 = \dfrac{57 + 58}{2} = 57.5$. The upper half is $60, 61, 62, 140$, so $Q_3 = \dfrac{61 + 62}{2} = 61.5$.

**Fences.** $\text{IQR} = 61.5 - 57.5 = 4$, so $1.5 \times \text{IQR} = 6$:

$$57.5 - 6 = 51.5, \qquad 61.5 + 6 = 67.5.$$

**Compare every value.** The values $57$ to $62$ are inside the fences. The value $3$ is below $51.5$ and $140$ is above $67.5$.

**The outliers are $3$ and $140$.** One lies on each side, and both count.

---

:: role=check kp=outlier-fences id=outlier-fences-lesson-check-2
? Eight readings are

$$7, \quad 30, \quad 32, \quad 33, \quad 31, \quad 34, \quad 29, \quad 95.$$

How many outliers are there?

**Answer:** 2

**Solution:**
**Step:** Recall the outlier fences: $\text{lower fence} = Q_1 - 1.5\,\text{IQR}$ and $\text{upper fence} = Q_3 + 1.5\,\text{IQR}$, with $\text{IQR} = Q_3 - Q_1$; a value beyond a fence is an outlier. Sorted: $7, 29, 30, 31, 32, 33, 34, 95$. The halves are $7, 29, 30, 31$ and $32, 33, 34, 95$, so $Q_1 = \dfrac{29 + 30}{2} = 29.5$ and $Q_3 = \dfrac{33 + 34}{2} = 33.5$, and $\text{IQR} = 4$. The fences are $23.5$ and $39.5$. Both $7$ and $95$ are outside them, so there are $2$ outliers.

---

:: role=check kp=outlier-fences id=outlier-fences-lesson-check-2b
? Twelve readings are

$$18, \quad 19, \quad 20, \quad 20, \quad 21, \quad 21, \quad 22, \quad 22, \quad 23, \quad 24, \quad 66, \quad 70.$$

The data have two outliers, both large. What is the smaller of the two?

**Answer:** 66

**Solution:**
**Step:** Recall the outlier fences: $\text{lower fence} = Q_1 - 1.5\,\text{IQR}$ and $\text{upper fence} = Q_3 + 1.5\,\text{IQR}$, with $\text{IQR} = Q_3 - Q_1$; a value beyond a fence is an outlier. The lower half is $18, 19, 20, 20, 21, 21$, so $Q_1 = 20$, and the upper half is $22, 22, 23, 24, 66, 70$, so $Q_3 = \dfrac{23 + 24}{2} = 23.5$. Then $\text{IQR} = 3.5$ and the upper fence is $23.5 + 5.25 = 28.75$. Both $66$ and $70$ are above it, and the smaller is $66$.

---

## Example: computing the fences
:: role=example kp=outlier-fences id=outlier-fences-sec3

A data set has $Q_1 = 34$ and $Q_3 = 46$. Which of the values $8$, $31$ and $70$ are outliers? Are any of them extreme?

**IQR.** $\text{IQR} = 46 - 34 = 12$, and $1.5 \times 12 = 18$.

**Fences.**

$$\text{lower fence} = 34 - 18 = 16, \qquad \text{upper fence} = 46 + 18 = 64.$$

**Classify each value.**

- $8$ is below $16$, so it is an outlier.
- $31$ is between $16$ and $64$, so it is not an outlier.
- $70$ is above $64$, so it is an outlier.

**Extreme?** An extreme outlier is more than $3 \times \text{IQR} = 36$ beyond a quartile. The extreme fences are $34 - 36 = -2$ and $46 + 36 = 82$. Neither $8$ nor $70$ is beyond them, so both outliers are ordinary ones.

---

:: role=check kp=outlier-fences id=outlier-fences-lesson-check-3
? A data set has $Q_1 = 20$ and $Q_3 = 26$. Find the two fences.

**Input:** Lower fence:
**Answer:** 11
**Input:** Upper fence:
**Answer:** 35

**Solution:**
**Step:** Recall the outlier fences: $\text{lower fence} = Q_1 - 1.5\,\text{IQR}$ and $\text{upper fence} = Q_3 + 1.5\,\text{IQR}$, with $\text{IQR} = Q_3 - Q_1$. The IQR is $26 - 20 = 6$, and $1.5 \times 6 = 9$. So the lower fence is $20 - 9 = 11$ and the upper fence is $26 + 9 = 35$.

---

:: role=check kp=outlier-fences id=outlier-fences-lesson-check-3b
? A data set has $Q_1 = 2.4$ and $Q_3 = 3.6$. Find the two fences.

**Input:** Lower fence:
**Answer:** 0.6
**Input:** Upper fence:
**Answer:** 5.4

**Solution:**
**Step:** Recall the outlier fences: $\text{lower fence} = Q_1 - 1.5\,\text{IQR}$ and $\text{upper fence} = Q_3 + 1.5\,\text{IQR}$, with $\text{IQR} = Q_3 - Q_1$. The IQR is $3.6 - 2.4 = 1.2$, and $1.5 \times 1.2 = 1.8$. So the lower fence is $2.4 - 1.8 = 0.6$ and the upper fence is $3.6 + 1.8 = 5.4$.

---

## Box plots with outliers
:: role=tutorial kp=outlier-fences

In a box plot that flags outliers, the whiskers do not go to the minimum and maximum. They stop at the most extreme values that are **still inside the fences**, and every outlier is drawn as its own dot beyond the whisker.

To draw one:

- Find $Q_1$, the median, $Q_3$ and the fences.
- Mark the outliers as separate points.
- Extend the left whisker to the smallest value that is at or above the lower fence, and the right whisker to the largest value that is at or below the upper fence.

This keeps one wild reading from stretching the whisker over a long empty stretch, and it keeps the outlier visible instead of hiding it.

---

## Example: a box plot with an outlier
:: role=example kp=outlier-fences id=outlier-fences-sec4

The numbers of dropped packets in eleven tests are

$$22, \quad 24, \quad 25, \quad 26, \quad 27, \quad 28, \quad 29, \quad 30, \quad 31, \quad 33, \quad 60.$$

Draw the box plot, marking any outliers.

**Quartiles.** The median is the sixth value, $28$. The lower half is $22, 24, 25, 26, 27$, so $Q_1 = 25$. The upper half is $29, 30, 31, 33, 60$, so $Q_3 = 31$.

**Fences.** $\text{IQR} = 31 - 25 = 6$, and $1.5 \times 6 = 9$. The fences are $25 - 9 = 16$ and $31 + 9 = 40$.

**Outliers.** Only $60$ is outside the fences.

**Whiskers.** The lower whisker goes to the smallest value inside the fences, $22$. The upper whisker goes to the largest value inside them, which is $33$, not $60$.

![Box plot with whiskers at 22 and 33, box from 25 to 31, median at 28, and a separate open dot at 60](https://posh-nightingale-269.convex.site/dojo/figures/cb015f690834d7d2.svg)

**Check.** The whisker ends, $22$ and $33$, are data values, and the dot at $60$ is also a data value. Without the dot, a reader would see no sign that a reading of $60$ exists.

---

:: role=check kp=outlier-fences id=outlier-fences-lesson-check-4
? The box plot marks outliers with open dots.

![Box plot with whiskers at 45 and 75, box from 55 to 65, and open dots at 30 and 90](https://posh-nightingale-269.convex.site/dojo/figures/079610df951a1b8e.svg)

How many outliers does the data set have?

**Answer:** 2

**Solution:**
**Step:** Recall how a box plot marks outliers: a value beyond a fence ($Q_1 - 1.5\,\text{IQR}$ or $Q_3 + 1.5\,\text{IQR}$) is drawn as its own open dot, and the whiskers stop at the most extreme values inside the fences. Each open dot beyond a whisker is one outlier. There is one at $30$, on the left, and one at $90$, on the right. So there are $2$ outliers.

---

:: role=check kp=outlier-fences id=outlier-fences-lesson-check-4b
? The box plot marks outliers with open dots.

![Box plot with whiskers at 20 and 50, box from 30 to 40, and one open dot at 80](https://posh-nightingale-269.convex.site/dojo/figures/0db64b18d9c0736d.svg)

What value does the upper whisker end at?

**Answer:** 50

**Solution:**
**Step:** Recall how a box plot marks outliers: a value beyond a fence ($Q_1 - 1.5\,\text{IQR}$ or $Q_3 + 1.5\,\text{IQR}$) is drawn as its own open dot, and the whiskers stop at the most extreme values inside the fences. The upper whisker is the line from the right end of the box to the bar at $50$. The dot at $80$ is an outlier and is not joined to the box. So the upper whisker ends at $50$, the largest value that is not an outlier.

---

# Lesson: recap
:: id=box-plots-recap minutes=6 title="Box plots and outliers: recap"

## Five-number summary and box plots
:: role=tutorial kp=five-number-summary

The summary is minimum, $Q_1$, median, $Q_3$, maximum. Draw a box from $Q_1$ to $Q_3$, a line at the median, and whiskers to the minimum and maximum. The box length is $\text{IQR} = Q_3 - Q_1$ and the median is the centre. Compare the distance from median to $Q_1$ with the distance from median to $Q_3$: the longer side is the skew.

---

## Example: five-number summary
:: role=example kp=five-number-summary

Data: $9, 4, 15, 6, 12, 8, 20$. Sorted: $4, 6, 8, 9, 12, 15, 20$. The median is $9$ and is left out of the halves. $Q_1 = 6$ and $Q_3 = 15$. The summary is $4, 6, 9, 15, 20$ and $\text{IQR} = 9$. The median is $3$ above $Q_1$ and $6$ below $Q_3$, so the right tail is longer: right-skewed.

---

## Outliers and fences
:: role=tutorial kp=outlier-fences

With $\text{IQR} = Q_3 - Q_1$, the fences are $Q_1 - 1.5\,\text{IQR}$ and $Q_3 + 1.5\,\text{IQR}$. A value strictly outside them is an outlier, and a value more than $3\,\text{IQR}$ beyond a quartile is extreme. In a box plot the whiskers stop at the last values inside the fences, and each outlier is a separate dot.

---

## Example: outliers
:: role=example kp=outlier-fences

Data: $20, 22, 23, 24, 25, 26, 27, 70$. The halves give $Q_1 = 22.5$ and $Q_3 = 26.5$, so $\text{IQR} = 4$. The fences are $22.5 - 6 = 16.5$ and $26.5 + 6 = 32.5$. The value $70$ is above $32.5$, so it is an outlier, and the upper whisker ends at $27$.