---
topic: median-and-quartiles
title: The Median of a Data Set
order: 30
kps:
  - key: median-and-mode
    title: The median
---

# Lesson: full
:: id=median-and-quartiles-lesson minutes=15 title="The Median of a Data Set"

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

# Lesson: recap
:: id=median-and-quartiles-recap minutes=3 title="The median: recap"

## The median
:: role=tutorial kp=median-and-mode

Sort the data. The median is the middle value if $n$ is odd (position $\tfrac{n+1}{2}$), or the mean of the two middle values if $n$ is even. It is resistant to extreme values: one wild reading barely moves it, while it can drag the mean a long way.

---

## Example: the median
:: role=example kp=median-and-mode

Data: $5, 9, 5, 2, 9, 7$. Sorted: $2, 5, 5, 7, 9, 9$. With $n = 6$ there are two middle values, $5$ and $7$, so the median is $\tfrac{5 + 7}{2} = 6$.
