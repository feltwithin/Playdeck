---
topic: median-and-quartiles
title: Median, Mode, Percentiles and Quartiles
order: 30
kps:
  - key: median-and-mode
    title: Median and mode
  - key: quartiles-and-iqr
    title: Range, quartiles, IQR and percentiles
    prerequisites: [median-and-mode]
---

# Lesson: full
:: id=median-and-quartiles-lesson minutes=50 title="Median, mode, percentiles and quartiles"

## The median
:: role=tutorial kp=median-and-mode

The mean uses the size of every observation, which is its strength and its weakness. One wild reading can drag it a long way.

Five VS-100 sensors settle in $12$, $14$, $13$, $15$ and $96$ ms. The last unit is faulty. The mean is $\dfrac{150}{5} = 30$ ms, which is bigger than four of the five readings. It describes none of them.

The **median** avoids the problem by using position instead of size. Sort the data from smallest to largest and take the value in the middle:

$$12, \quad 13, \quad \underline{14}, \quad 15, \quad 96.$$

The median is $14$ ms, and it would be the same if the faulty unit had settled in $960$ ms. A summary that barely reacts to extreme values is called **resistant**. The median is resistant, and the mean is not.

With an **odd** number of observations there is exactly one middle value, in position $\dfrac{n+1}{2}$. With an **even** number there are two middle values, and the median is their mean.

---

## Example: the median with an odd number of values
:: role=example kp=median-and-mode id=median-and-mode-sec1

A technician counts the defective dice on seven wafers:

$$8, \quad 3, \quad 11, \quad 5, \quad 3, \quad 9, \quad 6.$$

Find the median.

**Order the data first.** The median is defined on the sorted list, and the list as given is not sorted. Repeated values stay in as many times as they occur, so both $3$'s are kept:

$$3, \quad 3, \quad 5, \quad 6, \quad 8, \quad 9, \quad 11.$$

**Find the middle.** There are $n = 7$ values, so the middle sits in position $\dfrac{7+1}{2} = 4$. Counting along, the fourth value is $6$.

**The median is $6$ defective dice.**

**Check.** Three values lie below it ($3, 3, 5$) and three lie above it ($8, 9, 11$). The median should always split the list evenly like this.

---

:: role=check kp=median-and-mode id=median-and-mode-lesson-check-1
? The response times of five sensors, in milliseconds, are

$$41, \quad 38, \quad 45, \quad 39, \quad 52.$$

Find the median.

**Answer:** 41

**Solution:**
**Step:** Recall the median: the middle value of the sorted data if $n$ is odd, and the mean of the two middle values if $n$ is even. Sort first: $38, 39, 41, 45, 52$. With $n = 5$ the middle is position $3$, and the third value is $41$ ms. Two values lie below it and two above, as they should.

---

:: role=check kp=median-and-mode id=median-and-mode-lesson-check-1b
? Seven voltage readings, in volts, are

$$5.1, \quad 4.8, \quad 5.4, \quad 4.9, \quad 5.0, \quad 5.3, \quad 4.7.$$

Find the median.

**Answer:** 5.0

**Solution:**
**Step:** Recall the median: the middle value of the sorted data if $n$ is odd, and the mean of the two middle values if $n$ is even. Sort the readings: $4.7, 4.8, 4.9, 5.0, 5.1, 5.3, 5.4$. With $n = 7$ the middle is position $4$, which holds $5.0$ V. Three readings sit on each side of it.

---

## Example: the median with an even number of values
:: role=example kp=median-and-mode id=median-and-mode-sec2

Six batteries last the following number of hours:

$$31, \quad 28, \quad 35, \quad 28, \quad 40, \quad 33.$$

Find the median lifetime.

**Order the data.**

$$28, \quad 28, \quad 31, \quad 33, \quad 35, \quad 40.$$

**Find the middle.** With $n = 6$ there is no single middle value. The list splits into two halves of three, and the two values next to the split are in positions $3$ and $4$: they are $31$ and $33$.

**Average those two.**

$$\text{median} = \frac{31 + 33}{2} = 32.$$

**The median lifetime is $32$ hours.** Note that $32$ does not appear in the data. With an even count the median can fall between two observations.

---

:: role=check kp=median-and-mode id=median-and-mode-lesson-check-2
? Four capacitors have capacitances, in microfarads, of

$$14, \quad 9, \quad 21, \quad 17.$$

Find the median.

**Answer:** 15.5

**Solution:**
**Step:** Recall the median: the middle value of the sorted data if $n$ is odd, and the mean of the two middle values if $n$ is even. Sort: $9, 14, 17, 21$. With $n = 4$ the middle two are $14$ and $17$, and their mean is $\dfrac{14 + 17}{2} = 15.5$ $\mu$F.

---

:: role=check kp=median-and-mode id=median-and-mode-lesson-check-2b
? Eight packets carry the following numbers of corrupted bits:

$$6, \quad 3, \quad 8, \quad 3, \quad 9, \quad 7, \quad 5, \quad 10.$$

Find the median.

**Answer:** 6.5

**Solution:**
**Step:** Recall the median: the middle value of the sorted data if $n$ is odd, and the mean of the two middle values if $n$ is even. Sort: $3, 3, 5, 6, 7, 8, 9, 10$. With $n = 8$ the middle two values are in positions $4$ and $5$: they are $6$ and $7$. Their mean is $\dfrac{6 + 7}{2} = 6.5$.

---

## The mode
:: role=tutorial kp=median-and-mode

The median is the middle of the list. The **mode** is the value that occurs **most often**. You find it by counting, not by sorting, though a sorted list makes the counting easier.

A few things to keep in mind:

- The mode is a value from the data, not a count. If $4$ appears five times and nothing else is as common, the mode is $4$, not $5$.
- A data set can have **more than one mode**. If two values tie for the highest count, both are modes.
- If every value occurs equally often, no value stands out and we say there is no mode.
- The mode is the only one of the three centres that works for categories. "Solder bridge" can be the most common defect type, but you cannot average defect types.

---

## Example: a single mode
:: role=example kp=median-and-mode id=median-and-mode-sec3

A server logs the number of retries needed by each of eleven uploads:

$$2, \quad 1, \quad 3, \quad 2, \quad 2, \quad 4, \quad 1, \quad 2, \quad 3, \quad 2, \quad 5.$$

Find the mode.

**Tally each value.** Counting how often each one appears:

- $1$ appears $2$ times
- $2$ appears $5$ times
- $3$ appears $2$ times
- $4$ appears $1$ time
- $5$ appears $1$ time

**Pick the largest tally.** The value $2$ appears $5$ times, more than any other.

**The mode is $2$.** Check that the tallies add up to $11$, the number of uploads: $2 + 5 + 2 + 1 + 1 = 11$. If they did not, we would have missed one.

---

:: role=check kp=median-and-mode id=median-and-mode-lesson-check-3
? Find the mode of the data set:

$$7, \quad 9, \quad 7, \quad 3, \quad 9, \quad 7, \quad 5, \quad 3.$$

**Answer:** 7

**Solution:**
**Step:** Recall the mode: the value that occurs most often, $\text{mode} = \arg\max_x f(x)$ with $f(x)$ the number of times $x$ occurs. Tally: $3$ appears twice, $5$ once, $7$ three times, $9$ twice. The largest tally is $3$, belonging to the value $7$, so the mode is $7$.

---

:: role=check kp=median-and-mode id=median-and-mode-lesson-check-3b
? A batch of resistors is sorted into bins by nominal value, in ohms:

$$47, \quad 51, \quad 47, \quad 49, \quad 51, \quad 47, \quad 50, \quad 49, \quad 47.$$

Find the mode.

**Answer:** 47

**Solution:**
**Step:** Recall the mode: the value that occurs most often, $\text{mode} = \arg\max_x f(x)$ with $f(x)$ the number of times $x$ occurs. Tally: $47$ appears four times, $49$ twice, $50$ once, $51$ twice. The value $47$ has the largest tally, so the mode is $47\ \Omega$ (not $4$, which is only how often it occurs).

---

## Example: more than one mode
:: role=example kp=median-and-mode id=median-and-mode-sec4

Find the mode of

$$6, \quad 8, \quad 6, \quad 2, \quad 8, \quad 9, \quad 6, \quad 8, \quad 5.$$

**Tally.** $2$ appears once, $5$ once, $6$ three times, $8$ three times, $9$ once.

**Compare.** The highest tally is $3$, and it is shared. Neither $6$ nor $8$ beats the other.

**Both are modes: $6$ and $8$.** We list every value that reaches the top tally. Reporting only one of them would be wrong.

---

:: role=check kp=median-and-mode id=median-and-mode-lesson-check-4
? The data set below has exactly two modes. Find them.

$$4, \quad 7, \quad 4, \quad 1, \quad 7, \quad 3, \quad 5.$$

**Input:** $\text{mode} =$
**Answer:** 4
**Input:** $\text{mode} =$
**Answer:** 7
**Order:** any

**Solution:**
**Step:** Recall the mode: the value that occurs most often, $\text{mode} = \arg\max_x f(x)$; a tie for the top tally gives more than one mode. Tally: $1$, $3$ and $5$ appear once each, while $4$ and $7$ appear twice each. Two values tie for the top tally, so the modes are $4$ and $7$.

---

:: role=check kp=median-and-mode id=median-and-mode-lesson-check-4b
? The data set below has exactly two modes. Find them.

$$10, \quad 12, \quad 12, \quad 10, \quad 15, \quad 11, \quad 12, \quad 10, \quad 9.$$

**Input:** $\text{mode} =$
**Answer:** 10
**Input:** $\text{mode} =$
**Answer:** 12
**Order:** any

**Solution:**
**Step:** Recall the mode: the value that occurs most often, $\text{mode} = \arg\max_x f(x)$; a tie for the top tally gives more than one mode. Tally: $9$, $11$ and $15$ appear once; $10$ appears three times; $12$ appears three times. The top tally of $3$ is shared by $10$ and $12$, so those are the two modes.

---

## Example: the mode in a word problem
:: role=example kp=median-and-mode id=median-and-mode-sec5

A network engineer records the number of dropped connections on each of eight days:

$$3, \quad 1, \quad 2, \quad 3, \quad 0, \quad 2, \quad 4, \quad 5.$$

Find the mode of the daily drop counts.

**Read the question.** We want the drop count that occurs on the most days. The days themselves are not what we are counting.

**Tally the drop counts.** $0$, $1$, $4$ and $5$ each occur on one day. The count $2$ occurs on two days and so does $3$.

**Conclude.** The top tally is $2$ days, shared by the drop counts $2$ and $3$. The data set has two modes: **$2$ and $3$**.

---

:: role=check kp=median-and-mode id=median-and-mode-lesson-check-5
? A plant logs the number of cooling-fan failures in each of nine months:

$$1, \quad 0, \quad 2, \quad 1, \quad 1, \quad 3, \quad 0, \quad 1, \quad 2.$$

Find the mode.

**Answer:** 1

**Solution:**
**Step:** Recall the mode: the value that occurs most often, $\text{mode} = \arg\max_x f(x)$. The question asks for the failure count that occurs in the most months. Tally: $0$ occurs twice, $1$ four times, $2$ twice, $3$ once. The largest tally belongs to $1$, so the mode is $1$ failure per month.

---

:: role=check kp=median-and-mode id=median-and-mode-lesson-check-5b
? Eight machined parts have masses, in grams, of

$$5.2, \quad 5.0, \quad 5.2, \quad 5.1, \quad 5.0, \quad 5.3, \quad 5.4, \quad 5.5.$$

The data set has exactly two modes. Find them.

**Input:** $\text{mode} =$
**Answer:** 5.0
**Input:** $\text{mode} =$
**Answer:** 5.2
**Order:** any

**Solution:**
**Step:** Recall the mode: the value that occurs most often, $\text{mode} = \arg\max_x f(x)$; a tie for the top tally gives more than one mode. Tally: $5.0$ occurs twice and $5.2$ occurs twice. The others ($5.1$, $5.3$, $5.4$, $5.5$) occur once each. The top tally is shared, so the modes are $5.0$ g and $5.2$ g.

---

## Ordering data and the range
:: role=tutorial kp=quartiles-and-iqr

Everything in this lesson starts from the same step: put the data in order. Quartiles and percentiles are defined by position in the sorted list, so a slip in the sorting spoils everything after it.

Two habits help. Keep repeated values (two $4$'s take two places), and count the sorted list against $n$ before you use it.

The simplest summary of spread comes straight from the sorted list. The **range** is the largest value minus the smallest:

$$\text{range} = \max - \min.$$

It is easy to compute and it uses only the two extremes, so a single odd reading changes it a lot. Like the standard deviation, it has the units of the data.

---

## Example: reading a value by position
:: role=example kp=quartiles-and-iqr id=quartiles-and-iqr-sec1

The data set $18, 7, 12, 7, 20, 15$ is sorted from smallest to largest. Which value is in the fourth position?

**Sort, keeping repeats.** The two $7$'s both stay:

$$7, \quad 7, \quad 12, \quad 15, \quad 18, \quad 20.$$

**Count along.** First position $7$, second $7$, third $12$, fourth $15$.

**The fourth value is $15$.** If we had merged the two $7$'s into one, we would have counted $12$ as fourth and given the wrong answer.

---

:: role=check kp=quartiles-and-iqr id=quartiles-and-iqr-lesson-check-1
? The data set $9, 4, 9, 6, 2, 6, 11$ is sorted from smallest to largest. What value is in the fifth position?

**Answer:** 9

**Solution:**
**Step:** Recall that in sorted data $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$, the value in position $k$ is $x_{(k)}$, and repeats keep their own positions. Sorted, keeping repeats: $2, 4, 6, 6, 9, 9, 11$. Counting five places along gives $9$. The two $6$'s fill positions three and four, and the first $9$ is fifth.

---

:: role=check kp=quartiles-and-iqr id=quartiles-and-iqr-lesson-check-1b
? The data set $31, 25, 25, 40, 28, 31$ is sorted from smallest to largest. What value is in the second position?

**Answer:** 25

**Solution:**
**Step:** Recall that in sorted data $x_{(1)} \le x_{(2)} \le \dots \le x_{(n)}$, the value in position $k$ is $x_{(k)}$, and repeats keep their own positions. Sorted: $25, 25, 28, 31, 31, 40$. The two $25$'s take the first two places, so the second value is $25$, not $28$.

---

## Example: the range
:: role=example kp=quartiles-and-iqr id=quartiles-and-iqr-sec2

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
:: role=example kp=quartiles-and-iqr id=quartiles-and-iqr-sec3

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
:: role=example kp=quartiles-and-iqr id=quartiles-and-iqr-sec4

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
:: role=example kp=quartiles-and-iqr id=quartiles-and-iqr-sec5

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

## Locating a value with the quartiles
:: role=tutorial kp=quartiles-and-iqr

Once you have $Q_1$, $Q_2$ and $Q_3$, you can say where any observation sits. The three quartiles cut the number line into four zones:

- below $Q_1$: roughly the lowest quarter of the data,
- between $Q_1$ and $Q_2$,
- between $Q_2$ and $Q_3$,
- above $Q_3$: roughly the highest quarter.

To place a value, compare it with the quartiles in order. Everything you can say follows from that comparison. A value below $Q_2$ is in the lower half, and since at least half the data are at or above the median, it is below at least half the data.

**Be careful:** being above the median doesn't put you above $Q_3$. Check each cut separately.

---

## Example: where a value sits among the quartiles
:: role=example kp=quartiles-and-iqr id=quartiles-and-iqr-sec6

The cycle times of an assembly step have quartiles $Q_1 = 24$ s, $Q_2 = 31$ s and $Q_3 = 45$ s. One cycle took $28$ s. Which statements are true?

I. The value lies between $Q_1$ and the median.

II. The value lies above $Q_3$.

III. The value is less than at least half of the data.

**Compare with the cuts.** $24 < 28 < 31$, so $28$ lies between $Q_1$ and $Q_2$.

**Statement I** is true: that is exactly the comparison we just made.

**Statement II** is false: $28$ is far below $Q_3 = 45$.

**Statement III** is true. The value is below the median, and at least half of the data are at or above the median, so it is less than at least half of the data.

**Answer: I and III only.**

---

:: role=check kp=quartiles-and-iqr id=quartiles-and-iqr-lesson-check-6
? A data set has quartiles $Q_1 = 12$, $Q_2 = 20$ and $Q_3 = 28$. A value of $23$ is observed. Which statements are true?

I. The value lies between the median and $Q_3$.

II. The value is greater than at least half of the data.

III. The value lies below $Q_1$.

1. I only
2. II only
3. I and II only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall that $Q_1$, $Q_2$ and $Q_3$ cut the ordered data into four parts of about a quarter each. Compare with the cuts: $20 < 23 < 28$, so $23$ lies between $Q_2$ and $Q_3$.
**Step:** Statement I is true, as just shown. Statement II is true: $23$ is above the median, and at least half the data are at or below the median, so $23$ beats at least half. Statement III is false, since $23$ is well above $Q_1 = 12$.
**Step:** Only I and II are true, so the answer is "I and II only".

---

:: role=check kp=quartiles-and-iqr id=quartiles-and-iqr-lesson-check-6b
? For the ordered data set $5, 8, 10, 14, 17, 21, 26, 33$, a value of $18$ is observed. Which statement best describes where it lies?

1. Below the first quartile.
2. Between the first quartile and the median.
3. Between the median and the third quartile.
4. Above the third quartile.
5. Exactly at the median.

**Correct:** 3

**Solution:**
**Step:** Recall that $Q_1$, $Q_2$ and $Q_3$ cut the ordered data into four parts of about a quarter each, with $Q_1$ and $Q_3$ the medians of the lower and upper halves. Find the quartiles. With $n = 8$ the halves are $5, 8, 10, 14$ and $17, 21, 26, 33$, giving $Q_1 = \dfrac{8 + 10}{2} = 9$ and $Q_3 = \dfrac{21 + 26}{2} = 23.5$. The median is $\dfrac{14 + 17}{2} = 15.5$.
**Step:** Compare: $15.5 < 18 < 23.5$, so $18$ lies between the median and $Q_3$.

---

## Percentiles and percentile rank
:: role=tutorial kp=quartiles-and-iqr

Quartiles mark the $25\%$, $50\%$ and $75\%$ points of the data. A **percentile** is the same idea for any percentage. The $p$th percentile is a value with about $p\%$ of the data at or below it and the other $(100 - p)\%$ above it. The quartiles are roughly the $25$th, $50$th and $75$th percentiles.

Going the other way, the **percentile rank** of a value tells you what percentage of the data is at or below it:

$$\text{percentile rank} = \frac{\text{number of observations at or below the value}}{n} \times 100\%.$$

For the ordered data $2, 4, 4, 5, 7, 9, 9, 13, 15, 18$, take the value $9$. Seven observations ($2, 4, 4, 5, 7, 9, 9$) are at or below it, both $9$'s included, so its percentile rank is $\dfrac{7}{10} = 70\%$.

**A percentile is a position, not a score.** A student at the $80$th percentile did not get $80\%$ of the questions right. They scored at or above about $80\%$ of the group, whatever the marks were.

Because a percentile is measured against a value's own group, it lets you compare standing across groups, even when the raw numbers can't be compared. It tells you *who is higher within their own group*, and nothing about whose raw value is bigger.

---

## Example: percentile rank
:: role=example kp=quartiles-and-iqr id=quartiles-and-iqr-sec7

A batch contains $50$ chips. One chip's leakage current is greater than or equal to that of $35$ chips, counting itself. What is its percentile rank?

**Count.** The number at or below the chip is $35$ (itself included), out of $n = 50$.

**Divide.**

$$\frac{35}{50} = 0.70 = 70\%.$$

**The percentile rank is $70\%$.** The chip is at the $70$th percentile: about $70\%$ of the batch leaks the same or less, and about $30\%$ leaks more.

---

:: role=check kp=quartiles-and-iqr id=quartiles-and-iqr-lesson-check-7
? Consider the ordered data set

$$3, \quad 5, \quad 5, \quad 8, \quad 10, \quad 12, \quad 12, \quad 15, \quad 18, \quad 20.$$

Find the percentile rank of the value $15$, as a whole-number percentage.

**Answer:** 80

**Solution:**
**Step:** Recall $\text{percentile rank} = \dfrac{\text{number at or below the value}}{n} \times 100\%$. Count the values at or below $15$. Everything up to and including $15$ counts, and repeated values count every time: $3, 5, 5, 8, 10, 12, 12, 15$ is $8$ values.
**Step:** The data set has $n = 10$ values, so the percentile rank is $\dfrac{8}{10} = 80\%$.

---

:: role=check kp=quartiles-and-iqr id=quartiles-and-iqr-lesson-check-7b
? In a lot of $40$ sensors, one sensor's drift is greater than or equal to that of $26$ sensors, itself included. Find its percentile rank, as a whole-number percentage.

**Answer:** 65

**Solution:**
**Step:** Recall $\text{percentile rank} = \dfrac{\text{number at or below the value}}{n} \times 100\%$. The count at or below the sensor is $26$ out of $n = 40$. Then $\dfrac{26}{40} = 0.65$, so the percentile rank is $65\%$.

---

## Example: what a percentile means
:: role=example kp=quartiles-and-iqr id=quartiles-and-iqr-sec8

An engineer reports that one unit's output noise is at the $85$th percentile for its batch. Which statements are true?

I. About $85\%$ of the units in the batch have noise at or below this unit's.

II. About $15\%$ of the units in the batch are noisier than this unit.

III. This unit is quieter than the average unit in the batch.

**Use the definition.** The $85$th percentile means about $85\%$ of the batch is at or below this unit, so about $100\% - 85\% = 15\%$ is above it.

**Statement I** is true: it is the definition word for word.

**Statement II** is true: the remaining $15\%$ have more noise.

**Statement III** is false. A unit noisier than most of the batch is not quieter than the typical one.

**Answer: I and II only.**

---

:: role=check kp=quartiles-and-iqr id=quartiles-and-iqr-lesson-check-8
? A wafer's yield is at the $30$th percentile of its lot. Which statement best interprets this?

1. The wafer's yield is $30\%$.
2. About $30\%$ of the lot has a yield at or below this wafer's.
3. About $30\%$ of the lot has a yield above this wafer's.
4. About $70\%$ of the lot has a yield at or below this wafer's.
5. The wafer passed $30\%$ of its tests.

**Correct:** 2

**Solution:**
**Step:** Recall that the $p$th percentile has about $p\%$ of the data at or below it and about $(100 - p)\%$ above it. The $p$th percentile means about $p\%$ of the data is at or below the value. Here $p = 30$, so about $30\%$ of the lot has a yield no higher than this wafer's. Option 2 says that. Options 1 and 5 confuse the percentile with a score, option 3 reverses the direction, and option 4 uses the wrong percentage.

---

:: role=check kp=quartiles-and-iqr id=quartiles-and-iqr-lesson-check-8b
? A sensor's response time is at the $10$th percentile of its lot. Which statements are true?

I. About $10\%$ of the lot responded in the same time or faster.

II. About $90\%$ of the lot responded more slowly.

III. This sensor responded more slowly than most of the lot.

1. I only
2. I and II only
3. II and III only
4. I and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** Recall that the $p$th percentile has about $p\%$ of the data at or below it and about $(100 - p)\%$ above it. Statement I is the definition of the $10$th percentile: about $10\%$ of the data is at or below this value. Shorter response times are faster, so those are the same or faster.
**Step:** Statement II follows: if $10\%$ are at or below, the other $100\% - 10\% = 90\%$ are above, so they responded more slowly.
**Step:** Statement III is false. Nine in ten sensors were slower than this one, so it is among the fastest. The correct choice is "I and II only".

---

## Example: comparing standing across groups
:: role=example kp=quartiles-and-iqr id=quartiles-and-iqr-sec9

Dana's solder-joint strength is at the $72$nd percentile of her batch. Raj's, on a different product, is at the $88$th percentile of his batch. Who stands higher relative to their own group?

**What the numbers say.** Dana's joint is as strong as or stronger than about $72\%$ of her batch. Raj's is as strong as or stronger than about $88\%$ of his.

**Compare.** $88\% > 72\%$, so Raj beat a larger share of his group.

**Raj stands higher relative to his group.** What we cannot say is that Raj's joint is stronger in newtons. The two batches may be different products, so the raw strengths aren't comparable. The percentiles compare *positions within each group*, not values.

---

:: role=check kp=quartiles-and-iqr id=quartiles-and-iqr-lesson-check-9
? Wafer A has a yield at the $35$th percentile of its lot. Wafer B has a yield at the $60$th percentile of a different lot. Which statement best explains who stands higher relative to their own lot?

1. A, because $35$ is lower and a lower percentile is better.
2. B, because its percentile is higher: a larger share of its lot has a yield at or below it.
3. B, because its raw yield is $60\%$, higher than A's $35\%$.
4. They are equal, because both are below the $75$th percentile.
5. Nobody can say, because the lots are different.

**Correct:** 2

**Solution:**
**Step:** Recall that the $p$th percentile has about $p\%$ of the data at or below it, measured within a group. Percentiles are measured within each wafer's own lot, so they are directly comparable. B is at the $60$th percentile, so about $60\%$ of its lot is at or below it, against only about $35\%$ for A. B stands higher.
**Step:** Option 3 treats a percentile as a raw score, which it is not. Option 5 is wrong because comparing position within the group is exactly what percentiles are for.

---

:: role=check kp=quartiles-and-iqr id=quartiles-and-iqr-lesson-check-9b
? Engineer P's certification score is at the $45$th percentile of one training cohort. Engineer Q's score is at the $25$th percentile of a different cohort. Which statements are true?

I. P stands higher relative to their own cohort than Q does to theirs.

II. Q's raw score must be lower than P's raw score.

III. The comparison is based on position within each group.

1. I only
2. I and III only
3. II and III only
4. I, II and III
5. III only

**Correct:** 2

**Solution:**
**Step:** Recall that the $p$th percentile has about $p\%$ of the data at or below it, measured within a group. Statement I: P's percentile ($45$) is higher than Q's ($25$), so P scored at or above a larger share of their own cohort than Q did. In position terms P is higher in their group. True.
**Step:** Statement II is false: the cohorts are different, so percentiles say nothing about which raw score is bigger. Q's raw score could even be the higher one.
**Step:** Statement III is true: that is what a percentile compares. The answer is "I and III only".

---

# Lesson: recap
:: id=median-and-quartiles-recap minutes=7 title="Median, mode, percentiles and quartiles: recap"

## Median and mode
:: role=tutorial kp=median-and-mode

Sort the data. The median is the middle value if $n$ is odd (position $\tfrac{n+1}{2}$), or the mean of the two middle values if $n$ is even. It is resistant to extreme values. The mode is the most frequent value. There can be several modes when the top tally is shared, and the mode is a data value, not the count.

---

## Example: median and mode
:: role=example kp=median-and-mode

Data: $5, 9, 5, 2, 9, 7$. Sorted: $2, 5, 5, 7, 9, 9$. The median is $\tfrac{5 + 7}{2} = 6$. The values $5$ and $9$ each appear twice, so the modes are $5$ and $9$.

---

## Range, quartiles, IQR and percentiles
:: role=tutorial kp=quartiles-and-iqr

$$\text{range} = \max - \min, \qquad \text{IQR} = Q_3 - Q_1.$$

Sort, find the median, split into halves (leave the median out when $n$ is odd), and take the median of each half for $Q_1$ and $Q_3$. A value's percentile rank is $\dfrac{\text{number at or below it}}{n}\times 100\%$. A percentile compares position within a group, not raw values.

---

## Example: quartiles and IQR
:: role=example kp=quartiles-and-iqr

Sorted data: $4, 6, 9, 13, 15, 20, 22$. The median is $13$, left out. The lower half $4, 6, 9$ gives $Q_1 = 6$, and the upper half $15, 20, 22$ gives $Q_3 = 20$. So $\text{IQR} = 20 - 6 = 14$.
