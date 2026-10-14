---
topic: sample-variance
title: Sample Variance and Standard Deviation
order: 21
kps:
  - key: variance-sd-range
    title: Sample variance, standard deviation and range
    prerequisites: [mean-and-variance/sample-mean]
    from: [sample-variance]
---

# Lesson: full
:: id=sample-variance-lesson minutes=22 title="Sample variance and standard deviation"

## Measuring spread: the sample variance
:: role=tutorial kp=variance-sd-range

Two production lines can have the same mean and still behave very differently: one makes parts that are all close to the mean, the other makes parts all over the place. To describe that, we need a measure of **spread**.

Start with each observation's **deviation** from the mean, $x_i - \bar{x}$: how far, and in which direction, it sits from the centre. Squaring each deviation makes it positive, and adding the squares gives a total amount of spread. The **sample variance** divides that total by $n - 1$:

$$s^2 = \frac{\displaystyle\sum_{i=1}^{n} (x_i - \bar{x})^2}{n - 1}.$$

Roughly, $s^2$ is the **average squared distance from the mean**. Data spread over many values have a **large** variance; data bunched near one value have a **small** variance.

For example, take the data $3, 5, 6, 10$. Their mean is $\bar{x} = \dfrac{24}{4} = 6$. The deviations are $-3, -1, 0, 4$, and their squares add up to

$$9 + 1 + 0 + 16 = 26,$$

so

$$s^2 = \frac{26}{4 - 1} = \frac{26}{3}.$$

**Population variance.** If the data are the **whole population** (all $N$ members), we divide by $N$ instead and write $\sigma^2$. For these four values that would give $\tfrac{26}{4} = 6.5$. In engineering we almost always have a sample, so in this course "variance" means $s^2$, with $n - 1$.

---

:: role=check kp=variance-sd-range id=sample-variance-lesson-check-0
? Three settling times are recorded: $1$, $2$ and $6$ ms. Find the sample variance $s^2$.

**Answer:** 7

**Solution:**
**Step:** Recall $s^2 = \dfrac{\sum (x_i - \bar{x})^2}{n - 1}$. Start with the mean: $\bar{x} = \dfrac{1 + 2 + 6}{3} = 3$. The deviations are $1 - 3 = -2$, $2 - 3 = -1$ and $6 - 3 = 3$, and their squares are $4$, $1$ and $9$, which add to $14$.
**Step:** Divide by $n - 1 = 2$, not by $n$: $s^2 = \dfrac{14}{2} = 7$.

---

## Why divide by n − 1?
:: role=tutorial kp=variance-sd-range

The deviations are measured from $\bar{x}$, the sample's own mean, not from the true population mean $\mu$, which we don't know. The sample mean sits in the middle of the sample by construction, so the observations are, on average, a little **closer to $\bar{x}$ than to $\mu$**. Dividing by $n$ would therefore make the variance too small on average.

Dividing by the slightly smaller number $n - 1$ corrects for this.

Another way to see it: the deviations always add up to zero (we'll show why at the end of the lesson). Once you know $n - 1$ of them, the last one is fixed. So only $n - 1$ deviations are free to vary, and $n - 1$ is called the **degrees of freedom**.

---

## Example: variance from the definition
:: role=example kp=variance-sd-range id=sample-variance-sec1

The flow rates of five pumps, in litres per minute, are

$$8, \quad 12, \quad 9, \quad 15, \quad 11.$$

Find the sample variance $s^2$.

**Plan.** The definition needs the mean first, then each squared deviation from it.

**The mean.** There are $n = 5$ values with sum $55$, so

$$\bar{x} = \frac{55}{5} = 11.$$

**The deviations.** Subtract $11$ from each value:

$$8 - 11 = -3, \quad 12 - 11 = 1, \quad 9 - 11 = -2, \quad 15 - 11 = 4, \quad 11 - 11 = 0.$$

A quick check: they add up to $-3 + 1 - 2 + 4 + 0 = 0$, as deviations always do.

**Square and add.**

$$9 + 1 + 4 + 16 + 0 = 30.$$

**Divide by $n - 1 = 4$.**

$$s^2 = \frac{30}{4} = \frac{15}{2}.$$

The units of $s^2$ are squared: $(\text{L/min})^2$.

---

:: role=check kp=variance-sd-range id=sample-variance-lesson-check-1
? Find the sample variance $s^2$ of the data set:

$$4, \quad 10, \quad 7, \quad 3$$

**Answer:** 10

**Solution:**
**Step:** Recall $s^2 = \dfrac{\sum (x_i - \bar{x})^2}{n - 1}$. The mean is $\bar{x} = \dfrac{24}{4} = 6$. The deviations are $-2, 4, 1, -3$, whose squares add up to $4 + 16 + 1 + 9 = 30$. Divide by $n - 1 = 3$: $s^2 = \dfrac{30}{3} = 10$.

---

:: role=check kp=variance-sd-range id=sample-variance-lesson-check-1b
? Find the sample variance $s^2$ of the data set:

$$-3, \quad 2, \quad 0, \quad 5$$

**Answer:** \frac{34}{3}

**Solution:**
**Step:** Recall $s^2 = \dfrac{\sum (x_i - \bar{x})^2}{n - 1}$. The mean is $\bar{x} = \dfrac{4}{4} = 1$. The deviations are $-4, 1, -1, 4$, whose squares add up to $16 + 1 + 1 + 16 = 34$. Divide by $n - 1 = 3$: $s^2 = \dfrac{34}{3}$.

---

## A faster formula for the variance
:: role=tutorial kp=variance-sd-range

Expanding the squares in the definition gives an equivalent **shortcut formula** that needs only the sum of the data and the sum of their squares:

$$s^2 = \frac{\displaystyle\sum_{i=1}^{n} x_i^2 - \frac{\left(\sum_{i=1}^{n} x_i\right)^2}{n}}{n - 1}.$$

It is quicker when the mean is not a whole number (no messy deviations), and it is the form to use when you are only given $n$, $\sum x_i$ and $\sum x_i^2$.

Check it on $3, 5, 6, 10$ from before. There $\sum x_i = 24$ and $\sum x_i^2 = 9 + 25 + 36 + 100 = 170$, so

$$s^2 = \frac{170 - \frac{24^2}{4}}{3} = \frac{170 - 144}{3} = \frac{26}{3},$$

the same answer as the definition.

**Watch out:** $\sum x_i^2$ (square each value, then add) is not $\left(\sum x_i\right)^2$ (add, then square). Here they are $170$ and $576$.

---

## Example: variance from n, the sum and the sum of squares
:: role=example kp=variance-sd-range id=sample-variance-sec2

A sample of $n = 10$ observations has

$$\sum_{i=1}^{10} x_i = 60, \qquad \sum_{i=1}^{10} x_i^2 = 450.$$

Find $s^2$.

**Pick the formula.** We have no individual values, only $n$, $\sum x_i$ and $\sum x_i^2$, which is exactly what the shortcut formula uses.

**The correction term.** First square the sum and divide by $n$:

$$\frac{\left(\sum x_i\right)^2}{n} = \frac{60^2}{10} = \frac{3600}{10} = 360.$$

**Subtract from the sum of squares.**

$$\sum x_i^2 - \frac{\left(\sum x_i\right)^2}{n} = 450 - 360 = 90.$$

This $90$ is the sum of squared deviations, $\sum (x_i - \bar{x})^2$.

**Divide by $n - 1 = 9$.**

$$s^2 = \frac{90}{9} = 10.$$

---

:: role=check kp=variance-sd-range id=sample-variance-lesson-check-2
? A sample of $n = 6$ observations has $\displaystyle\sum x_i = 30$ and $\displaystyle\sum x_i^2 = 210$. Find $s^2$.

**Answer:** 12

**Solution:**
**Step:** Recall the shortcut formula $s^2 = \dfrac{\sum x_i^2 - (\sum x_i)^2/n}{n - 1}$, where $(\sum x_i)^2/n$ is the correction term. The correction term is $\dfrac{30^2}{6} = 150$, so the sum of squared deviations is $210 - 150 = 60$. Divide by $n - 1 = 5$: $s^2 = \dfrac{60}{5} = 12$.

---

:: role=check kp=variance-sd-range id=sample-variance-lesson-check-2b
? A sample of $n = 8$ observations has $\displaystyle\sum x_i = -24$ and $\displaystyle\sum x_i^2 = 184$. Find $s^2$.

**Answer:** 16

**Solution:**
**Step:** Recall the shortcut formula $s^2 = \dfrac{\sum x_i^2 - (\sum x_i)^2/n}{n - 1}$, where $(\sum x_i)^2/n$ is the correction term. Squaring removes the minus sign: $\dfrac{(-24)^2}{8} = \dfrac{576}{8} = 72$. So the sum of squared deviations is $184 - 72 = 112$, and $s^2 = \dfrac{112}{7} = 16$.

---

## Example: the shortcut formula on raw data
:: role=example kp=variance-sd-range id=sample-variance-sec3

Find the sample variance of

$$2, \quad 5, \quad 4, \quad 8, \quad 6.$$

**Plan.** Use the shortcut: we need $n$, $\sum x_i$ and $\sum x_i^2$.

**The sum.** $n = 5$ and

$$\sum x_i = 2 + 5 + 4 + 8 + 6 = 25.$$

**The sum of squares.** Square each value first, then add:

$$\sum x_i^2 = 4 + 25 + 16 + 64 + 36 = 145.$$

**The correction term.** $\dfrac{25^2}{5} = \dfrac{625}{5} = 125.$

**Put it together.**

$$s^2 = \frac{145 - 125}{5 - 1} = \frac{20}{4} = 5.$$

**Check with the definition.** The mean is $5$, the deviations are $-3, 0, -1, 3, 1$, their squares add up to $9 + 0 + 1 + 9 + 1 = 20$, and $\tfrac{20}{4} = 5$. ✓

---

:: role=check kp=variance-sd-range id=sample-variance-lesson-check-3
? Find the sample variance $s^2$ of the data set:

$$6, \quad 9, \quad 3, \quad 7, \quad 12$$

**Answer:** \frac{113}{10}

**Solution:**
**Step:** Recall the shortcut formula $s^2 = \dfrac{\sum x_i^2 - (\sum x_i)^2/n}{n - 1}$. Here $\sum x_i = 37$ (a mean of $7.4$, so the shortcut avoids decimals) and $\sum x_i^2 = 36 + 81 + 9 + 49 + 144 = 319$. Then $s^2 = \dfrac{319 - \frac{37^2}{5}}{4} = \dfrac{319 - 273.8}{4} = \dfrac{45.2}{4} = \dfrac{113}{10}$.

---

:: role=check kp=variance-sd-range id=sample-variance-lesson-check-3b
? Find the sample variance $s^2$ of the data set:

$$-1, \quad 4, \quad 2, \quad -3, \quad 3$$

**Answer:** \frac{17}{2}

**Solution:**
**Step:** Recall the shortcut formula $s^2 = \dfrac{\sum x_i^2 - (\sum x_i)^2/n}{n - 1}$. Here $\sum x_i = 5$ and $\sum x_i^2 = 1 + 16 + 4 + 9 + 9 = 39$, since squares of negatives are positive. Then $s^2 = \dfrac{39 - \frac{5^2}{5}}{4} = \dfrac{39 - 5}{4} = \dfrac{34}{4} = \dfrac{17}{2}$.

---

## Standard deviation
:: role=tutorial kp=variance-sd-range

The variance is in **squared** units ($\text{mm}^2$ for lengths in mm), which is awkward to interpret. Taking the square root brings the spread back to the units of the data. That is the **sample standard deviation**:

$$s = \sqrt{s^2} = \sqrt{\frac{\sum (x_i - \bar{x})^2}{n - 1}}.$$

For $3, 5, 6, 10$ we found $s^2 = \tfrac{26}{3}$, so $s = \sqrt{\tfrac{26}{3}} \approx 2.94$. In words, a typical observation sits roughly $3$ units from the mean.

Later in the course we will measure how unusual an observation is by counting how many standard deviations it lies from the mean. For now, the skill is computing $s$: find $s^2$, then take the square root.

---

## Example: the standard deviation
:: role=example kp=variance-sd-range id=sample-variance-sec4

Find the sample standard deviation of

$$1, \quad 4, \quad 6, \quad 2, \quad 7.$$

**Plan.** First find the variance $s^2$, then take its square root.

**Sums.** $n = 5$, $\sum x_i = 20$ and

$$\sum x_i^2 = 1 + 16 + 36 + 4 + 49 = 106.$$

**Variance.** The correction term is $\dfrac{20^2}{5} = 80$, so

$$s^2 = \frac{106 - 80}{4} = \frac{26}{4} = \frac{13}{2}.$$

**Standard deviation.**

$$s = \sqrt{\frac{13}{2}} \approx 2.55.$$

Leave it as $\sqrt{\tfrac{13}{2}}$ when an exact answer is asked for. **Sense check:** the values run from $1$ to $7$ around a mean of $4$, so a typical distance of about $2.5$ is reasonable.

---

:: role=check kp=variance-sd-range id=sample-variance-lesson-check-4
? Find the sample standard deviation $s$ of the data set. Do not round.

$$3, \quad 7, \quad 5, \quad 9$$

**Answer:** \sqrt{\frac{20}{3}}

**Solution:**
**Step:** Recall $s = \sqrt{s^2}$ and the shortcut formula $s^2 = \dfrac{\sum x_i^2 - (\sum x_i)^2/n}{n - 1}$. Here $\sum x_i = 24$ and $\sum x_i^2 = 164$, so $s^2 = \dfrac{164 - \frac{24^2}{4}}{3} = \dfrac{164 - 144}{3} = \dfrac{20}{3}$. Take the square root: $s = \sqrt{\dfrac{20}{3}}$.

---

:: role=check kp=variance-sd-range id=sample-variance-lesson-check-4b
? Find the sample standard deviation $s$ of the data set. Do not round.

$$10, \quad 14, \quad 12, \quad 16, \quad 8$$

**Answer:** \sqrt{10}

**Solution:**
**Step:** Recall $s = \sqrt{s^2}$ and $s^2 = \dfrac{\sum (x_i - \bar{x})^2}{n - 1}$. The mean is $12$, the deviations are $-2, 2, 0, 4, -4$, and their squares add up to $40$. So $s^2 = \dfrac{40}{4} = 10$ and $s = \sqrt{10}$.

---

## Why square the deviations?
:: role=tutorial kp=variance-sd-range

Why not just average the deviations $x_i - \bar{x}$ themselves? Because the positive and negative ones always **cancel exactly**.

Take $-2, -2, 0, 2, 2$, with mean $0$. The deviations add up to $-2 - 2 + 0 + 2 + 2 = 0$, even though the data are clearly spread out.

This happens for every data set:

$$\sum_{i=1}^{n} (x_i - \bar{x}) = \sum_{i=1}^{n} x_i - n\bar{x} = n\bar{x} - n\bar{x} = 0,$$

because $\sum x_i = n\bar{x}$ by the definition of the mean. So the raw deviations can't measure spread. Squaring makes every deviation non-negative, so they no longer cancel, and larger deviations count for more.

---

## The range
:: role=tutorial kp=variance-sd-range

The simplest measure of spread is the **sample range**, the distance between the largest and smallest observations:

$$r = \max(x_i) - \min(x_i).$$

It is quick to compute, and for small samples (a handful of parts) it is widely used in quality control. Its weakness is that it uses only **two** observations and ignores how the rest are spread. Two data sets with the same range can have very different variances.

---

## Example: the range
:: role=example kp=variance-sd-range id=sample-variance-sec5

The diameters of five shafts, in millimetres, are

$$4.8, \quad 5.3, \quad 5.1, \quad 4.6, \quad 5.5.$$

Find the sample range.

**Find the extremes.** Scan for the largest value, $5.5$, and the smallest, $4.6$.

**Subtract.**

$$r = 5.5 - 4.6 = 0.9 \text{ mm}.$$

**Interpret.** All five diameters lie within a band $0.9$ mm wide. Note that the order of the data doesn't matter, and the range has the same units as the data, like $s$ and unlike $s^2$.

---

:: role=check kp=variance-sd-range id=sample-variance-lesson-check-5
? Find the sample range of the cycle times, in seconds:

$$112, \quad 98, \quad 105, \quad 120, \quad 101$$

**Answer:** 22

**Solution:**
**Step:** Recall the range $r = \max - \min$. The largest value is $120$ and the smallest is $98$, so the range is $r = 120 - 98 = 22$ seconds.

---

:: role=check kp=variance-sd-range id=sample-variance-lesson-check-5b
? Find the sample range of the data set:

$$-3, \quad 4, \quad 0, \quad -7, \quad 2$$

**Answer:** 11

**Solution:**
**Step:** Recall the range $r = \max - \min$. The largest value is $4$ and the smallest is $-7$, so $r = 4 - (-7) = 11$. Subtracting a negative adds its size.

---
# Lesson: recap
:: id=sample-variance-recap minutes=3 title="Sample variance and standard deviation: recap"

## Variance, standard deviation and range
:: role=tutorial kp=variance-sd-range

$$s^2 = \frac{\sum (x_i - \bar{x})^2}{n - 1} = \frac{\sum x_i^2 - \frac{(\sum x_i)^2}{n}}{n - 1}, \qquad s = \sqrt{s^2}, \qquad r = \max - \min.$$

Divide by $n - 1$ because the deviations are measured from $\bar{x}$, not $\mu$. Use the shortcut when you have $\sum x_i$ and $\sum x_i^2$, or when $\bar{x}$ is not a whole number. $s$ and $r$ are in the units of the data; $s^2$ is in squared units.

---

## Example: variance, standard deviation and range
:: role=example kp=variance-sd-range


For $2, 4, 9$: $\sum x_i = 15$, $\sum x_i^2 = 101$, so $s^2 = \dfrac{101 - 75}{2} = 13$, $s = \sqrt{13}$, and $r = 9 - 2 = 7$.
