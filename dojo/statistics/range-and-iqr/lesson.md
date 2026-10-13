---
topic: range-and-iqr
title: Range and Interquartile Range
order: 32
kps:
  - key: quartiles-and-iqr
    title: Range, quartiles and the IQR
    prerequisites: [median-and-quartiles/median-and-mode]
---

# Lesson: full
:: id=range-and-iqr-lesson minutes=30 title="Range and Interquartile Range"

## Ordering data and the range
:: role=tutorial kp=quartiles-and-iqr

Everything in this lesson starts from the same step: put the data in order. Quartiles are defined by position in the sorted list, so a slip in the sorting spoils everything after it.

Two habits help. Keep repeated values (two $4$'s take two places), and count the sorted list against $n$ before you use it.

The simplest summary of spread comes straight from the sorted list. The **range** is the largest value minus the smallest:

$$\text{range} = \max - \min.$$

It is easy to compute and it uses only the two extremes, so a single odd reading changes it a lot. Like the standard deviation, it has the units of the data.

---
## Example: the range
:: role=example kp=quartiles-and-iqr id=quartiles-and-iqr-sec1

Six pressure readings, in bar, are $3.8, 5.1, 4.4, 6.0, 4.9, 5.5$. Find the range.

**Find the extremes.** The smallest reading is $3.8$ and the largest is $6.0$. We don't need to sort the whole list to see that.

**Subtract.**

$$\text{range} = 6.0 - 3.8 = 2.2 \text{ bar}.$$

**Interpret.** All six readings fall within a band $2.2$ bar wide.

---

:: role=check kp=quartiles-and-iqr id=quartiles-and-iqr-lesson-check-2
? Find the range of

$$14, \quad 6, \quad 21, \quad 9, \quad 17, \quad 11.$$

**Answer:** 15

**Solution:**
**Step:** Recall the range $\text{range} = \max - \min$. The largest value is $21$ and the smallest is $6$, so the range is $21 - 6 = 15$.

---

:: role=check kp=quartiles-and-iqr id=quartiles-and-iqr-lesson-check-2b
? Six overnight temperatures, in degrees Celsius, are

$$-3, \quad 4, \quad -8, \quad 6, \quad 0, \quad 2.$$

Find the range.

**Answer:** 14

**Solution:**
**Step:** Recall the range $\text{range} = \max - \min$. The largest value is $6$ and the smallest is $-8$. Subtracting a negative adds, so the range is $6 - (-8) = 14$ degrees Celsius.

---

## Quartiles
:: role=tutorial kp=quartiles-and-iqr

The median cuts the sorted data into a lower half and an upper half. Cutting each half at its own median gives the **quartiles**, which divide the data into four parts with roughly a quarter of the observations in each:

- $Q_1$, the **first quartile**, is the median of the lower half.
- $Q_2$ is the median of the whole data set.
- $Q_3$, the **third quartile**, is the median of the upper half.

To find them:

1. Sort the data and find the median $Q_2$.
2. Split the list at the median into a lower and an upper half. If $n$ is odd, the median is a single value; **leave it out of both halves**. If $n$ is even, the split falls between two values and nothing is left out.
3. $Q_1$ is the median of the lower half and $Q_3$ is the median of the upper half. Use the odd or even rule again for each half.

Statistics packages use slightly different conventions for quartiles, so a computer may give a slightly different $Q_1$ or $Q_3$ on small data sets. In this course we use the halves rule above.

---

## Example: quartiles when n is odd
:: role=example kp=quartiles-and-iqr id=quartiles-and-iqr-sec2

Find $Q_1$ and $Q_3$ for

$$14, \quad 3, \quad 21, \quad 8, \quad 17, \quad 6, \quad 11, \quad 25, \quad 10.$$

**Sort.**

$$3, \quad 6, \quad 8, \quad 10, \quad 11, \quad 14, \quad 17, \quad 21, \quad 25.$$

**Find the median and remove it.** There are $n = 9$ values, so the median is the fifth, $11$. Because $n$ is odd, we leave it out of both halves:

$$\underbrace{3, \; 6, \; 8, \; 10}_{\text{lower half}}, \quad \boxed{11}, \quad \underbrace{14, \; 17, \; 21, \; 25}_{\text{upper half}}.$$

**$Q_1$ is the median of the lower half.** That half has four values, so we average its two middle ones:

$$Q_1 = \frac{6 + 8}{2} = 7.$$

**$Q_3$ is the median of the upper half.** Again four values, so we average $17$ and $21$:

$$Q_3 = \frac{17 + 21}{2} = 19.$$

**Result:** $Q_1 = 7$ and $Q_3 = 19$. A quarter of the data lies below $7$ and a quarter above $19$, which matches what we see in the sorted list.

---

:: role=check kp=quartiles-and-iqr id=quartiles-and-iqr-lesson-check-3
? Find $Q_3$ for the ordered data set

$$2, \quad 5, \quad 8, \quad 10, \quad 13, \quad 16, \quad 20.$$

**Answer:** 16

**Solution:**
**Step:** Recall that $Q_1$ is the median of the lower half and $Q_3$ the median of the upper half, with the overall median left out of both halves when $n$ is odd. With $n = 7$ the median is the fourth value, $10$. It is left out, so the upper half is $13, 16, 20$. Its median is the middle value, so $Q_3 = 16$.

---

:: role=check kp=quartiles-and-iqr id=quartiles-and-iqr-lesson-check-3b
? Find $Q_1$ and $Q_3$ for the ordered data set

$$4, \quad 7, \quad 9, \quad 12, \quad 15, \quad 18, \quad 21, \quad 26, \quad 30, \quad 33, \quad 41.$$

**Input:** $Q_1 =$
**Answer:** 9
**Input:** $Q_3 =$
**Answer:** 30

**Solution:**
**Step:** Recall that $Q_1$ is the median of the lower half and $Q_3$ the median of the upper half, with the overall median left out of both halves when $n$ is odd. There are $n = 11$ values, so the median is the sixth, $18$, and it is left out. The lower half is $4, 7, 9, 12, 15$ and the upper half is $21, 26, 30, 33, 41$. Each half has five values, so each median is the middle (third) one: $Q_1 = 9$ and $Q_3 = 30$.

---

## Example: quartiles when n is even
:: role=example kp=quartiles-and-iqr id=quartiles-and-iqr-sec3

The ordered data set below has $n = 10$ values. Find all three quartiles.

$$6, \quad 9, \quad 11, \quad 14, \quad 18, \quad 21, \quad 25, \quad 29, \quad 34, \quad 40.$$

**The median.** With ten values the median is the mean of the fifth and sixth:

$$Q_2 = \frac{18 + 21}{2} = 19.5.$$

**Split.** The split falls between $18$ and $21$, so nothing is removed:

$$\underbrace{6, \; 9, \; 11, \; 14, \; 18}_{\text{lower half}}, \quad \underbrace{21, \; 25, \; 29, \; 34, \; 40}_{\text{upper half}}.$$

**Quartiles.** Each half has five values, so each median is the middle (third) one:

$$Q_1 = 11, \qquad Q_3 = 29.$$

**Result:** $Q_1 = 11$, $Q_2 = 19.5$, $Q_3 = 29$.

---

:: role=check kp=quartiles-and-iqr id=quartiles-and-iqr-lesson-check-4
? Find $Q_1$ and $Q_3$ for the ordered data set

$$3, \quad 7, \quad 8, \quad 12, \quad 15, \quad 19, \quad 24, \quad 30.$$

**Input:** $Q_1 =$
**Answer:** 7.5
**Input:** $Q_3 =$
**Answer:** 21.5

**Solution:**
**Step:** Recall that $Q_1$ is the median of the lower half and $Q_3$ the median of the upper half, with the overall median left out of both halves when $n$ is odd. With $n = 8$ the data split into two halves of four, $3, 7, 8, 12$ and $15, 19, 24, 30$. Each half has an even count, so its median is the mean of its middle pair: $Q_1 = \dfrac{7 + 8}{2} = 7.5$ and $Q_3 = \dfrac{19 + 24}{2} = 21.5$.

---

:: role=check kp=quartiles-and-iqr id=quartiles-and-iqr-lesson-check-4b
? Six solder-joint strengths, in newtons, are

$$22, \quad 9, \quad 15, \quad 31, \quad 12, \quad 27.$$

Find $Q_1$ and $Q_3$.

**Input:** $Q_1 =$
**Answer:** 12
**Input:** $Q_3 =$
**Answer:** 27

**Solution:**
**Step:** Recall that $Q_1$ is the median of the lower half and $Q_3$ the median of the upper half of the sorted data. The data aren't sorted, so sort first: $9, 12, 15, 22, 27, 31$. With $n = 6$ the halves are $9, 12, 15$ and $22, 27, 31$, each with three values. The middle value of each half gives $Q_1 = 12$ and $Q_3 = 27$.

---

## The interquartile range
:: role=tutorial kp=quartiles-and-iqr

The range depends on the two most extreme observations, so it is as fragile as the mean. The **interquartile range** keeps only the middle half of the data:

$$\text{IQR} = Q_3 - Q_1.$$

It is the width of the interval that holds the central $50\%$ of the observations. Because it ignores the lowest and highest quarters, it is resistant: a faulty reading in the tail doesn't move $Q_1$ or $Q_3$ much, if at all.

If a problem gives $Q_1$ and $Q_3$, subtract. If it gives data, find the quartiles first.

---

## Example: the interquartile range
:: role=example kp=quartiles-and-iqr id=quartiles-and-iqr-sec4

Find the IQR of the ordered data set

$$7, \quad 11, \quad 12, \quad 16, \quad 20, \quad 23, \quad 29, \quad 34.$$

**Find the quartiles.** With $n = 8$ the halves are $7, 11, 12, 16$ and $20, 23, 29, 34$. Averaging the middle pair of each:

$$Q_1 = \frac{11 + 12}{2} = 11.5, \qquad Q_3 = \frac{23 + 29}{2} = 26.$$

**Subtract.**

$$\text{IQR} = 26 - 11.5 = 14.5.$$

**Compare with the range.** The range is $34 - 7 = 27$. If the last reading were a faulty $90$, the range would jump to $83$, while $Q_1$, $Q_3$ and the IQR would not change at all. That is what resistant means.

---

:: role=check kp=quartiles-and-iqr id=quartiles-and-iqr-lesson-check-5
? A data set has first quartile $Q_1 = 18$ and third quartile $Q_3 = 41$. Find the interquartile range.

**Answer:** 23

**Solution:**
**Step:** Recall $\text{IQR} = Q_3 - Q_1$. The IQR is the third quartile minus the first: $41 - 18 = 23$. The middle half of the data spans $23$ units.

---

:: role=check kp=quartiles-and-iqr id=quartiles-and-iqr-lesson-check-5b
? Find the interquartile range of

$$33, \quad 12, \quad 25, \quad 40, \quad 18, \quad 29, \quad 21.$$

**Answer:** 15

**Solution:**
**Step:** Recall $\text{IQR} = Q_3 - Q_1$, with $Q_1$ and $Q_3$ the medians of the lower and upper halves. Sort: $12, 18, 21, 25, 29, 33, 40$. With $n = 7$ the median is $25$, left out of both halves. The lower half is $12, 18, 21$ so $Q_1 = 18$; the upper half is $29, 33, 40$ so $Q_3 = 33$. Then $\text{IQR} = 33 - 18 = 15$.

---

# Lesson: recap
:: id=range-and-iqr-recap minutes=4 title="Range and interquartile range: recap"

## Range, quartiles and the IQR
:: role=tutorial kp=quartiles-and-iqr

$$\text{range} = \max - \min, \qquad \text{IQR} = Q_3 - Q_1.$$

Sort, find the median, split into halves (leave the median out when $n$ is odd), and take the median of each half for $Q_1$ and $Q_3$. The IQR is the width of the middle half of the data. Unlike the range, it is resistant: an extreme reading barely moves it.

---

## Example: quartiles and IQR
:: role=example kp=quartiles-and-iqr

Sorted data: $4, 6, 9, 13, 15, 20, 22$. The median is $13$, left out. The lower half $4, 6, 9$ gives $Q_1 = 6$, and the upper half $15, 20, 22$ gives $Q_3 = 20$. So $\text{IQR} = 20 - 6 = 14$, while the range is $22 - 4 = 18$.
