---
topic: mean-and-variance
title: The Sample Mean
order: 20
kps:
  - key: sample-mean
    title: The sample mean
---

# Lesson: full
:: id=mean-and-variance-lesson minutes=13 title="The sample mean"

## The sample mean
:: role=tutorial kp=sample-mean

A list of measurements is hard to take in at a glance, so we summarise it. The first summary is a single number for the **centre** of the data: the **sample mean**.

If the sample is $x_1, x_2, \ldots, x_n$ ($n$ observations), the sample mean is written $\bar{x}$ ("x-bar") and is

$$\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i = \frac{x_1 + x_2 + \cdots + x_n}{n}.$$

The symbol $\sum_{i=1}^{n} x_i$ just means "add up all $n$ observations".

For example, four VS-100 sensors read $4$, $9$, $6$ and $13$ millivolts of offset. There are $n = 4$ readings and they add up to

$$4 + 9 + 6 + 13 = 32,$$

so the mean offset is

$$\bar{x} = \frac{32}{4} = 8 \text{ mV}.$$

In words: **add up all the observations, then divide by how many there are.** The mean has the same units as the data.

---

## Example: the mean from a sum
:: role=example kp=sample-mean id=sample-mean-sec1

A sample of $n = 15$ resistors has a total measured resistance of

$$\sum_{i=1}^{15} x_i = 360 \ \Omega.$$

Find the sample mean $\bar{x}$.

**What's given.** We aren't given the individual values, only how many there are and their sum. That is all the formula needs.

**Set up.** The sample mean is

$$\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i,$$

with $n = 15$ and $\sum x_i = 360$.

**Substitute and divide.**

$$\bar{x} = \frac{360}{15} = 24 \ \Omega.$$

**Check.** If all 15 resistors were exactly $24\ \Omega$, their total would be $15 \times 24 = 360\ \Omega$, which matches the given sum.

---

:: role=check kp=sample-mean id=sample-mean-lesson-check-1
? A sample of $n = 8$ observations has $\displaystyle\sum_{i=1}^{8} x_i = 148$. Find $\bar{x}$.

**Answer:** 18.5
**Tolerance:** 0.0001

**Solution:**
**Step:** Recall the sample mean $\bar{x} = \dfrac{1}{n}\sum x_i$, the sum divided by the count. Divide the sum by the number of observations: $\bar{x} = \dfrac{148}{8} = 18.5$. Check: $8 \times 18.5 = 148$.

---

:: role=check kp=sample-mean id=sample-mean-lesson-check-1b
? A sample of $n = 12$ observations has $\displaystyle\sum_{i=1}^{12} x_i = 103$. Find $\bar{x}$, rounded to one decimal place.

**Answer:** 8.6
**Tolerance:** 0.05

**Solution:**
**Step:** Recall the sample mean $\bar{x} = \dfrac{1}{n}\sum x_i$, the sum divided by the count. Divide the sum by $n$: $\bar{x} = \dfrac{103}{12} = 8.583\ldots$, which rounds to $8.6$ because the second decimal digit, 8, is 5 or more.

---

## Example: the mean of a data set
:: role=example kp=sample-mean id=sample-mean-sec2

The thickness of six coating samples, in micrometres, is

$$7, \quad 11, \quad 9, \quad 14, \quad 8, \quad 11.$$

Find the sample mean.

**Count.** There are $n = 6$ observations. The value $11$ appears twice, and both count.

**Add.** Adding them in an easy order:

$$7 + 11 + 9 + 14 + 8 + 11 = 60.$$

**Divide.**

$$\bar{x} = \frac{60}{6} = 10 \ \mu\text{m}.$$

**Sense check.** The data run from $7$ to $14$, and $10$ sits inside that range, near the middle. A mean outside the smallest and largest values would signal an arithmetic slip.

---

:: role=check kp=sample-mean id=sample-mean-lesson-check-2
? Five drop tests give the following peak forces, in newtons:

$$23, \quad 19, \quad 25, \quad 21, \quad 27$$

Find the sample mean.

**Answer:** 23

**Solution:**
**Step:** Recall the sample mean $\bar{x} = \dfrac{1}{n}\sum x_i$, the sum divided by the count. There are $n = 5$ values, and they add up to $23 + 19 + 25 + 21 + 27 = 115$, so $\bar{x} = \dfrac{115}{5} = 23$ N.

---

:: role=check kp=sample-mean id=sample-mean-lesson-check-2b
? Find the mean of the data set:

$$4.2, \quad 3.8, \quad 4.5, \quad 4.1$$

**Answer:** 4.15
**Tolerance:** 0.0001

**Solution:**
**Step:** Recall the sample mean $\bar{x} = \dfrac{1}{n}\sum x_i$, the sum divided by the count. There are $n = 4$ values with sum $4.2 + 3.8 + 4.5 + 4.1 = 16.6$, so $\bar{x} = \dfrac{16.6}{4} = 4.15$.

---

## Example: a missing value from the mean
:: role=example kp=sample-mean id=sample-mean-sec3

The mean of the data set below is $12$. Find $b$.

$$10, \quad b, \quad b, \quad 15, \quad b, \quad 8$$

**Plan.** We know the answer to the mean formula ($12$) but not one of its inputs. So we write the mean in terms of $b$ and solve.

**Count and add.** There are $n = 6$ values. Adding the known ones and collecting the $b$'s:

$$10 + 15 + 8 + b + b + b = 33 + 3b.$$

**Write the mean.**

$$\bar{x} = \frac{33 + 3b}{6}.$$

**Set it equal to 12 and solve.** Multiply both sides by $6$ to clear the fraction:

$$\frac{33 + 3b}{6} = 12 \quad\Longrightarrow\quad 33 + 3b = 72.$$

Subtract $33$: $3b = 39$, so $b = 13$.

**Check.** With $b = 13$ the data add up to $33 + 39 = 72$, and $\dfrac{72}{6} = 12$. ✓

---

:: role=check kp=sample-mean id=sample-mean-lesson-check-3
? The mean of the data set below is $7$. Find $a$.

$$4, \quad a, \quad 9, \quad a, \quad 6$$

**Answer:** 8

**Solution:**
**Step:** Recall the sample mean $\bar{x} = \dfrac{1}{n}\sum x_i$, the sum divided by the count. There are $5$ values with sum $19 + 2a$, so $\dfrac{19 + 2a}{5} = 7$. Multiply by $5$: $19 + 2a = 35$, so $2a = 16$ and $a = 8$.

---

:: role=check kp=sample-mean id=sample-mean-lesson-check-3b
? The mean of the data set below is $5$. Find $a$.

$$2, \quad a, \quad a, \quad a, \quad a, \quad 6, \quad 3, \quad 1$$

**Answer:** 7

**Solution:**
**Step:** Recall the sample mean $\bar{x} = \dfrac{1}{n}\sum x_i$, the sum divided by the count. There are $8$ values with sum $12 + 4a$, so $\dfrac{12 + 4a}{8} = 5$. Multiply by $8$: $12 + 4a = 40$, so $4a = 28$ and $a = 7$.

---

# Lesson: recap
:: id=mean-and-variance-recap minutes=3 title="The sample mean: recap"

## The sample mean
:: role=tutorial kp=sample-mean

$$\bar{x} = \frac{1}{n}\sum_{i=1}^{n} x_i$$

Add the observations and divide by how many there are. Given only $n$ and $\sum x_i$, divide. To find a missing value from a known mean, write the sum in terms of the unknown, set $\dfrac{\text{sum}}{n}$ equal to the mean, and solve.

---

## Example: the sample mean
:: role=example kp=sample-mean

The mean of $6, a, a, 12$ is $8$. The sum is $18 + 2a$, so $\dfrac{18 + 2a}{4} = 8$, giving $18 + 2a = 32$ and $a = 7$.

---
