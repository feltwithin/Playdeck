---
topic: sample-proportion
title: The Sample Proportion
order: 42
kps:
  - key: sample-proportion
    title: The sample proportion
---

# Lesson: full
:: id=sample-proportion-lesson minutes=15 title="The Sample Proportion"

## The sample proportion
:: role=tutorial kp=sample-proportion

Not every measurement is a number. Often each item is simply classified: a joint is defective or not, a unit passes or fails, a reading is inside the specification or outside it. For this kind of data the useful summary is the **sample proportion**: the fraction of the sample that has the property.

$$\hat{p} = \frac{x}{n},$$

where $n$ is the sample size and $x$ is the number of items with the property. The symbol $\hat{p}$ is read "p-hat". It is always between $0$ and $1$, and multiplying by $100$ gives a percentage.

The sample proportion is really a mean in disguise. Code every item $1$ if it has the property and $0$ if it doesn't, and the mean of those zeros and ones is $x/n$.

You can also work backwards. If you know $\hat{p}$ and $n$, then $x = \hat{p}\, n$. If you know $x$ and $\hat{p}$, then $n = x/\hat{p}$. And the proportion *without* the property is $1 - \hat{p}$.

---

## Example: computing a sample proportion
:: role=example kp=sample-proportion id=sample-proportion-sec1

A sample of $80$ solder joints contains $7$ defective ones. Find the sample proportion defective.

**Identify the two numbers.** The sample size is $n = 80$ and the count with the property (defective) is $x = 7$.

**Divide.**

$$\hat{p} = \frac{7}{80} = 0.0875.$$

**Express it as a percentage.** $0.0875 \times 100 = 8.75\%$ of the sample is defective.

---

:: role=check kp=sample-proportion id=sample-proportion-lesson-check-1
? In a sample of $60$ resistors, $15$ are out of tolerance. Find the sample proportion out of tolerance.

**Answer:** 0.25

**Solution:**
**Step:** Recall the sample proportion $\hat{p} = \dfrac{x}{n}$, with $x$ the count with the property and $n$ the sample size. The count with the property is $x = 15$ and the sample size is $n = 60$, so $\hat{p} = \dfrac{15}{60} = 0.25$, or $25\%$.

---

:: role=check kp=sample-proportion id=sample-proportion-lesson-check-1b
? A sample of $150$ chips includes $12$ that fail burn-in. Find the sample proportion that fail.

**Answer:** 0.08

**Solution:**
**Step:** Recall the sample proportion $\hat{p} = \dfrac{x}{n}$, with $x$ the count with the property and $n$ the sample size. The count with the property is $x = 12$ and $n = 150$, so $\hat{p} = \dfrac{12}{150} = 0.08$, which is $8\%$.

---

## Example: a proportion from raw measurements
:: role=example kp=sample-proportion id=sample-proportion-sec2

Ten wall thicknesses, in millimetres, are

$$2.1, \quad 1.8, \quad 2.4, \quad 2.0, \quad 1.7, \quad 2.2, \quad 1.9, \quad 2.5, \quad 2.0, \quad 1.6.$$

The specification requires at least $1.9$ mm. Find the sample proportion of walls that are below specification.

**Decide the property first.** We are counting walls with thickness *less than* $1.9$ mm, so $1.9$ itself does not count.

**Go through the list and mark them.** The values below $1.9$ are $1.8$, $1.7$ and $1.6$. So $x = 3$ out of $n = 10$.

**Divide.**

$$\hat{p} = \frac{3}{10} = 0.3.$$

**Interpret.** About $30\%$ of this sample is out of specification.

---

:: role=check kp=sample-proportion id=sample-proportion-lesson-check-2
? Seven voltage readings, in volts, are $4.9, 5.2, 5.0, 4.7, 5.3, 5.1, 4.8$. Find the sample proportion of readings greater than $5.0$ V, to two decimal places.

**Answer:** 0.43
**Tolerance:** 0.005

**Solution:**
**Step:** Recall the sample proportion $\hat{p} = \dfrac{x}{n}$, with $x$ the count with the property and $n$ the sample size. The readings above $5.0$ are $5.2$, $5.3$ and $5.1$. The reading $5.0$ itself is not greater than $5.0$. So $x = 3$ and $n = 7$, giving $\hat{p} = \dfrac{3}{7} \approx 0.43$.

---

:: role=check kp=sample-proportion id=sample-proportion-lesson-check-2b
? Eight breaking loads, in kN, are $120, 95, 140, 110, 160, 90, 130, 105$. Find the sample proportion of loads that are at least $120$ kN.

**Answer:** 0.5

**Solution:**
**Step:** Recall the sample proportion $\hat{p} = \dfrac{x}{n}$, with $x$ the count with the property and $n$ the sample size. "At least $120$" includes $120$ itself. The qualifying loads are $120$, $140$, $160$ and $130$, so $x = 4$ out of $n = 8$, and $\hat{p} = \dfrac{4}{8} = 0.5$.

---

## Example: working backwards from a proportion
:: role=example kp=sample-proportion id=sample-proportion-sec3

A sample of $250$ units has a sample proportion defective of $\hat{p} = 0.04$. How many units are defective?

**Rearrange.** $\hat{p} = x/n$, so $x = \hat{p}\, n$.

**Substitute.**

$$x = 0.04 \times 250 = 10.$$

**Check.** $\dfrac{10}{250} = 0.04$. ✓

---

:: role=check kp=sample-proportion id=sample-proportion-lesson-check-3
? A sample of $80$ connectors has a sample proportion defective of $0.15$. How many connectors are defective?

**Answer:** 12

**Solution:**
**Step:** Recall the sample proportion $\hat{p} = \dfrac{x}{n}$. Since $\hat{p} = x/n$, we have $x = \hat{p}\, n = 0.15 \times 80 = 12$ defective connectors.

---

:: role=check kp=sample-proportion id=sample-proportion-lesson-check-3b
? In a sample, $18$ items are defective and the sample proportion defective is $0.06$. How many items are in the sample?

**Answer:** 300

**Solution:**
**Step:** Recall the sample proportion $\hat{p} = \dfrac{x}{n}$. Since $\hat{p} = x/n$, we have $n = x/\hat{p} = \dfrac{18}{0.06} = 300$ items. Check: $\dfrac{18}{300} = 0.06$.

---

# Lesson: recap
:: id=sample-proportion-recap minutes=3 title="The sample proportion: recap"

## The sample proportion
:: role=tutorial kp=sample-proportion

$$\hat{p} = \frac{x}{n}$$

The proportion is the share of the sample with a property: count the members that have it and divide by the sample size. Working backwards, $x = \hat{p}\,n$.

---

## Example: a sample proportion
:: role=example kp=sample-proportion

$9$ defective out of $120$ gives $\hat{p} = \dfrac{9}{120} = 0.075$.
