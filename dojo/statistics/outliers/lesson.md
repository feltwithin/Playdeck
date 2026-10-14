---
topic: outliers
title: Outliers and the 1.5 IQR Fences
order: 61
kps:
  - key: outlier-fence-rule
    title: Outliers and the 1.5 IQR fences
    from: [outlier-fences]
    prerequisites: [box-plots/five-number-summary]
---

# Lesson: full
:: id=outliers-lesson minutes=30 title="Outliers and the 1.5 IQR fences"

## Outliers and the fences
:: role=tutorial kp=outlier-fence-rule

An **outlier** is a value much larger or much smaller than the rest of the data. Spotting one by eye works when the gap is huge, as in $5, 6, 6, 7, 8, 410$. But what about $41$ in a data set whose other values are $5$ to $12$? A rule removes the guesswork.

The rule is built from the box. Compute the interquartile range, and set two **fences**:

$$\text{lower fence} = Q_1 - 1.5 \times \text{IQR}, \qquad \text{upper fence} = Q_3 + 1.5 \times \text{IQR}.$$

A value **outside** the fences, below the lower or above the upper, is an outlier. A value exactly on a fence is not. A value more than $3 \times \text{IQR}$ beyond a quartile is called an **extreme outlier**.

Why $1.5$? The box already describes the typical spread, and a value more than one and a half box-lengths away from it is rarer than we would expect by chance. The rule is a convention, so treat the result as a flag worth investigating, not as proof that a reading is wrong.

---

## Example: finding a single outlier
:: role=example kp=outlier-fence-rule id=outlier-fences-sec1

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

:: role=check kp=outlier-fence-rule id=outlier-fences-lesson-check-1
? Seven pull strengths, in newtons, are

$$41, \quad 38, \quad 44, \quad 40, \quad 6, \quad 42, \quad 39.$$

What is the outlier?

**Answer:** 6

**Solution:**
**Step:** Recall the outlier fences: $\text{lower fence} = Q_1 - 1.5\,\text{IQR}$ and $\text{upper fence} = Q_3 + 1.5\,\text{IQR}$, with $\text{IQR} = Q_3 - Q_1$; a value beyond a fence is an outlier. Sorted: $6, 38, 39, 40, 41, 42, 44$. The quartiles are $Q_1 = 38$ and $Q_3 = 42$, so $\text{IQR} = 4$ and the fences are $38 - 6 = 32$ and $42 + 6 = 48$. Only $6$ is outside them, far below the lower fence, so the outlier is $6$.

---

:: role=check kp=outlier-fence-rule id=outlier-fences-lesson-check-1b
? Seven cycle times, in seconds, are

$$55, \quad 58, \quad 52, \quad 57, \quad 54, \quad 210, \quad 56.$$

What is the outlier?

**Answer:** 210

**Solution:**
**Step:** Recall the outlier fences: $\text{lower fence} = Q_1 - 1.5\,\text{IQR}$ and $\text{upper fence} = Q_3 + 1.5\,\text{IQR}$, with $\text{IQR} = Q_3 - Q_1$; a value beyond a fence is an outlier. Sorted: $52, 54, 55, 56, 57, 58, 210$. So $Q_1 = 54$ and $Q_3 = 58$, giving $\text{IQR} = 4$ and an upper fence of $58 + 6 = 64$. The value $210$ is far above $64$, and nothing else is outside the fences, so the outlier is $210$.

---

## Example: finding several outliers
:: role=example kp=outlier-fence-rule id=outlier-fences-sec2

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

:: role=check kp=outlier-fence-rule id=outlier-fences-lesson-check-2
? Eight readings are

$$7, \quad 30, \quad 32, \quad 33, \quad 31, \quad 34, \quad 29, \quad 95.$$

How many outliers are there?

**Answer:** 2

**Solution:**
**Step:** Recall the outlier fences: $\text{lower fence} = Q_1 - 1.5\,\text{IQR}$ and $\text{upper fence} = Q_3 + 1.5\,\text{IQR}$, with $\text{IQR} = Q_3 - Q_1$; a value beyond a fence is an outlier. Sorted: $7, 29, 30, 31, 32, 33, 34, 95$. The halves are $7, 29, 30, 31$ and $32, 33, 34, 95$, so $Q_1 = \dfrac{29 + 30}{2} = 29.5$ and $Q_3 = \dfrac{33 + 34}{2} = 33.5$, and $\text{IQR} = 4$. The fences are $23.5$ and $39.5$. Both $7$ and $95$ are outside them, so there are $2$ outliers.

---

:: role=check kp=outlier-fence-rule id=outlier-fences-lesson-check-2b
? Twelve readings are

$$18, \quad 19, \quad 20, \quad 20, \quad 21, \quad 21, \quad 22, \quad 22, \quad 23, \quad 24, \quad 66, \quad 70.$$

The data have two outliers, both large. What is the smaller of the two?

**Answer:** 66

**Solution:**
**Step:** Recall the outlier fences: $\text{lower fence} = Q_1 - 1.5\,\text{IQR}$ and $\text{upper fence} = Q_3 + 1.5\,\text{IQR}$, with $\text{IQR} = Q_3 - Q_1$; a value beyond a fence is an outlier. The lower half is $18, 19, 20, 20, 21, 21$, so $Q_1 = 20$, and the upper half is $22, 22, 23, 24, 66, 70$, so $Q_3 = \dfrac{23 + 24}{2} = 23.5$. Then $\text{IQR} = 3.5$ and the upper fence is $23.5 + 5.25 = 28.75$. Both $66$ and $70$ are above it, and the smaller is $66$.

---

## Example: computing the fences
:: role=example kp=outlier-fence-rule id=outlier-fences-sec3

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

:: role=check kp=outlier-fence-rule id=outlier-fences-lesson-check-3
? A data set has $Q_1 = 20$ and $Q_3 = 26$. Find the two fences.

**Input:** Lower fence:
**Answer:** 11
**Input:** Upper fence:
**Answer:** 35

**Solution:**
**Step:** Recall the outlier fences: $\text{lower fence} = Q_1 - 1.5\,\text{IQR}$ and $\text{upper fence} = Q_3 + 1.5\,\text{IQR}$, with $\text{IQR} = Q_3 - Q_1$. The IQR is $26 - 20 = 6$, and $1.5 \times 6 = 9$. So the lower fence is $20 - 9 = 11$ and the upper fence is $26 + 9 = 35$.

---

:: role=check kp=outlier-fence-rule id=outlier-fences-lesson-check-3b
? A data set has $Q_1 = 2.4$ and $Q_3 = 3.6$. Find the two fences.

**Input:** Lower fence:
**Answer:** 0.6
**Input:** Upper fence:
**Answer:** 5.4

**Solution:**
**Step:** Recall the outlier fences: $\text{lower fence} = Q_1 - 1.5\,\text{IQR}$ and $\text{upper fence} = Q_3 + 1.5\,\text{IQR}$, with $\text{IQR} = Q_3 - Q_1$. The IQR is $3.6 - 2.4 = 1.2$, and $1.5 \times 1.2 = 1.8$. So the lower fence is $2.4 - 1.8 = 0.6$ and the upper fence is $3.6 + 1.8 = 5.4$.

---

## Box plots with outliers
:: role=tutorial kp=outlier-fence-rule

In a box plot that flags outliers, the whiskers do not go to the minimum and maximum. They stop at the most extreme values that are **still inside the fences**, and every outlier is drawn as its own dot beyond the whisker.

To draw one:

- Find $Q_1$, the median, $Q_3$ and the fences.
- Mark the outliers as separate points.
- Extend the left whisker to the smallest value that is at or above the lower fence, and the right whisker to the largest value that is at or below the upper fence.

This keeps one wild reading from stretching the whisker over a long empty stretch, and it keeps the outlier visible instead of hiding it.

---

## Example: a box plot with an outlier
:: role=example kp=outlier-fence-rule id=outlier-fences-sec4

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

:: role=check kp=outlier-fence-rule id=outlier-fences-lesson-check-4
? The box plot marks outliers with open dots.

![Box plot with whiskers at 45 and 75, box from 55 to 65, and open dots at 30 and 90](https://posh-nightingale-269.convex.site/dojo/figures/079610df951a1b8e.svg)

How many outliers does the data set have?

**Answer:** 2

**Solution:**
**Step:** Recall how a box plot marks outliers: a value beyond a fence ($Q_1 - 1.5\,\text{IQR}$ or $Q_3 + 1.5\,\text{IQR}$) is drawn as its own open dot, and the whiskers stop at the most extreme values inside the fences. Each open dot beyond a whisker is one outlier. There is one at $30$, on the left, and one at $90$, on the right. So there are $2$ outliers.

---

:: role=check kp=outlier-fence-rule id=outlier-fences-lesson-check-4b
? The box plot marks outliers with open dots.

![Box plot with whiskers at 20 and 50, box from 30 to 40, and one open dot at 80](https://posh-nightingale-269.convex.site/dojo/figures/0db64b18d9c0736d.svg)

What value does the upper whisker end at?

**Answer:** 50

**Solution:**
**Step:** Recall how a box plot marks outliers: a value beyond a fence ($Q_1 - 1.5\,\text{IQR}$ or $Q_3 + 1.5\,\text{IQR}$) is drawn as its own open dot, and the whiskers stop at the most extreme values inside the fences. The upper whisker is the line from the right end of the box to the bar at $50$. The dot at $80$ is an outlier and is not joined to the box. So the upper whisker ends at $50$, the largest value that is not an outlier.

---

# Lesson: recap
:: id=outliers-recap minutes=3 title="Outliers: recap"

## Outliers and fences
:: role=tutorial kp=outlier-fence-rule

With $\text{IQR} = Q_3 - Q_1$, the fences are $Q_1 - 1.5\,\text{IQR}$ and $Q_3 + 1.5\,\text{IQR}$. A value strictly outside them is an outlier, and a value more than $3\,\text{IQR}$ beyond a quartile is extreme. In a box plot the whiskers stop at the last values inside the fences, and each outlier is a separate dot.

---

## Example: outliers
:: role=example kp=outlier-fence-rule

Data: $20, 22, 23, 24, 25, 26, 27, 70$. The halves give $Q_1 = 22.5$ and $Q_3 = 26.5$, so $\text{IQR} = 4$. The fences are $22.5 - 6 = 16.5$ and $26.5 + 6 = 32.5$. The value $70$ is above $32.5$, so it is an outlier, and the upper whisker ends at $27$.
