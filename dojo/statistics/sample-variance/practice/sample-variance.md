:: id=sample-variance-01 kp=variance-sd-range d=1 section=sample-variance-sec1
? Find the sample variance $s^2$ of the data set:

$$6, \quad 2, \quad 9, \quad 5, \quad 13$$

**Answer:** \frac{35}{2}

**Solution:**
**Step:** The definition $s^2 = \dfrac{\sum (x_i - \bar{x})^2}{n - 1}$ needs the mean first. There are $n = 5$ values with sum $35$, so $\bar{x} = \dfrac{35}{5} = 7$.
**Step:** Subtract the mean from each value to get the deviations: $-1, -5, 2, -2, 6$. They add up to $0$, as deviations always do, which is a good check.
**Step:** Square and add:
$$1 + 25 + 4 + 4 + 36 = 70.$$
**Step:** Divide by $n - 1 = 4$: $s^2 = \dfrac{70}{4} = \dfrac{35}{2}$.

---

:: id=sample-variance-02 kp=variance-sd-range d=1 section=sample-variance-sec1
? Find the sample variance $s^2$ of the data set:

$$12, \quad 7, \quad 10, \quad 15$$

**Answer:** \frac{34}{3}

**Solution:**
**Step:** Recall the definition of the sample variance. For $n$ values $x_1, \dots, x_n$ with mean $\bar{x}$,
$$s^2 = \frac{\sum (x_i - \bar{x})^2}{n - 1},$$
the sum of the squared deviations from the mean, divided by $n - 1$.
**Step:** Start with the mean. There are $n = 4$ values with sum $44$, so $\bar{x} = \dfrac{44}{4} = 11$.
**Step:** The deviations from $11$ are $1, -4, -1, 4$. Squaring each gives $1, 16, 1, 16$.
**Step:** The sum of squared deviations is $1 + 16 + 1 + 16 = 34$.
**Step:** Divide by $n - 1 = 3$, not by $4$, because the data are a sample: $s^2 = \dfrac{34}{3}$.

---

:: id=sample-variance-03 kp=variance-sd-range d=2 section=sample-variance-sec1
? Find the sample variance $s^2$ of the data set:

$$-2, \quad 3, \quad 1, \quad -4, \quad 7$$

**Answer:** \frac{37}{2}

**Solution:**
**Step:** Recall the definition of the sample variance. For $n$ values $x_1, \dots, x_n$ with mean $\bar{x}$,
$$s^2 = \frac{\sum (x_i - \bar{x})^2}{n - 1},$$
the sum of the squared deviations from the mean, divided by $n - 1$.
**Step:** Find the mean, minding the signs. The sum is $-2 + 3 + 1 - 4 + 7 = 5$, and $n = 5$, so $\bar{x} = 1$.
**Step:** Subtract $1$ from each value: the deviations are $-3, 2, 0, -5, 6$.
**Step:** Square and add. Squares are never negative:
$$9 + 4 + 0 + 25 + 36 = 74.$$
**Step:** Divide by $n - 1 = 4$: $s^2 = \dfrac{74}{4} = \dfrac{37}{2}$.

---

:: id=sample-variance-04 kp=variance-sd-range d=2 section=sample-variance-sec1
? The depths of five drilled holes, in millimetres, are

$$20, \quad 26, \quad 23, \quad 30, \quad 26$$

Find the sample variance $s^2$.

**Answer:** 14

**Solution:**
**Step:** Recall the definition of the sample variance. For $n$ values $x_1, \dots, x_n$ with mean $\bar{x}$,
$$s^2 = \frac{\sum (x_i - \bar{x})^2}{n - 1},$$
the sum of the squared deviations from the mean, divided by $n - 1$.
**Step:** The definition needs the mean first. The depths add up to $125$ and $n = 5$, so $\bar{x} = 25$ mm.
**Step:** The deviations from $25$ are $-5, 1, -2, 5, 1$.
**Step:** Square and add: $25 + 1 + 4 + 25 + 1 = 56$.
**Step:** Divide by $n - 1 = 4$: $s^2 = \dfrac{56}{4} = 14$ $\text{mm}^2$. The units are squared, because the deviations were squared.

---

:: id=sample-variance-05 kp=variance-sd-range d=1 section=sample-variance-sec2
? A sample of $n = 10$ observations has

$$\sum_{i=1}^{10} x_i = 50, \qquad \sum_{i=1}^{10} x_i^2 = 340.$$

Find $s^2$.

**Answer:** 10

**Solution:**
**Step:** With only $n$, $\sum x_i$ and $\sum x_i^2$, use the shortcut formula:
$$s^2 = \frac{\sum x_i^2 - \frac{(\sum x_i)^2}{n}}{n - 1}.$$
**Step:** The correction term is $\dfrac{50^2}{10} = \dfrac{2500}{10} = 250$.
**Step:** Subtract it from the sum of squares, $340 - 250 = 90$, then divide by $n - 1 = 9$: $s^2 = \dfrac{90}{9} = 10$.

---

:: id=sample-variance-06 kp=variance-sd-range d=2 section=sample-variance-sec2
? A sample of $n = 12$ observations has

$$\sum_{i=1}^{12} x_i = -36, \qquad \sum_{i=1}^{12} x_i^2 = 240.$$

Find $s^2$.

**Answer:** 12

**Solution:**
**Step:** We have the summary sums, so use the shortcut formula $s^2 = \dfrac{\sum x_i^2 - \frac{(\sum x_i)^2}{n}}{n - 1}$.
**Step:** The sum is negative, but it gets squared: $\dfrac{(-36)^2}{12} = \dfrac{1296}{12} = 108$.
**Step:** Subtract from the sum of squares: $240 - 108 = 132$.
**Step:** Divide by $n - 1 = 11$: $s^2 = \dfrac{132}{11} = 12$.

---

:: id=sample-variance-07 kp=variance-sd-range d=2 section=sample-variance-sec2
? Nine tensile tests give

$$\sum_{i=1}^{9} x_i = 72, \qquad \sum_{i=1}^{9} x_i^2 = 640$$

(strengths in kN). Find the sample variance $s^2$.

**Answer:** 8

**Solution:**
**Step:** Recall the shortcut formula for the sample variance:
$$s^2 = \frac{\sum x_i^2 - \frac{(\sum x_i)^2}{n}}{n - 1},$$
where $n$ is the number of values, $\sum x_i$ is their sum and $\sum x_i^2$ is the sum of their squares.
**Step:** Here $n = 9$, $\sum x_i = 72$ and $\sum x_i^2 = 640$.
**Step:** The correction term is $\dfrac{72^2}{9} = \dfrac{5184}{9} = 576$.
**Step:** The sum of squared deviations is $640 - 576 = 64$. Dividing by $n - 1 = 8$ gives $s^2 = \dfrac{64}{8} = 8$ $\text{kN}^2$.

---

:: id=sample-variance-08 kp=variance-sd-range d=3 section=sample-variance-sec2
? A sample of $n = 20$ observations has

$$\sum_{i=1}^{20} x_i = 140, \qquad \sum_{i=1}^{20} x_i^2 = 1180.$$

Find $s^2$. Do not round.

**Answer:** \frac{200}{19}

**Solution:**
**Step:** Only summary sums are given, so use the shortcut formula $s^2 = \dfrac{\sum x_i^2 - \frac{(\sum x_i)^2}{n}}{n - 1}$.
**Step:** The correction term is $\dfrac{140^2}{20} = \dfrac{19600}{20} = 980$.
**Step:** Subtract: $1180 - 980 = 200$. This is the sum of squared deviations.
**Step:** Divide by $n - 1 = 19$: $s^2 = \dfrac{200}{19}$. It doesn't simplify, so leave it as a fraction. A common slip is dividing by $20$, which would give the population variance $10$.

---

:: id=sample-variance-09 kp=variance-sd-range d=1 section=sample-variance-sec3
? Find the sample variance $s^2$ of the data set. Do not round.

$$3, \quad 8, \quad 4, \quad 10, \quad 5, \quad 6$$

**Answer:** \frac{34}{5}

**Solution:**
**Step:** Recall the shortcut formula for the sample variance:
$$s^2 = \frac{\sum x_i^2 - \frac{(\sum x_i)^2}{n}}{n - 1},$$
where $n$ is the number of values, $\sum x_i$ is their sum and $\sum x_i^2$ is the sum of their squares.
**Step:** The formula needs $n$, $\sum x_i$ and $\sum x_i^2$. Here $n = 6$ and $\sum x_i = 36$.
**Step:** Square each value and add: $\sum x_i^2 = 9 + 64 + 16 + 100 + 25 + 36 = 250$.
**Step:** The correction term is $\dfrac{36^2}{6} = 216$, so
$$s^2 = \frac{250 - 216}{5} = \frac{34}{5}.$$

---

:: id=sample-variance-10 kp=variance-sd-range d=2 section=sample-variance-sec3
? Seven gaskets have thicknesses, in tenths of a millimetre, of

$$11, \quad 14, \quad 9, \quad 16, \quad 12, \quad 10, \quad 12$$

Find the sample variance $s^2$. Do not round.

**Answer:** \frac{17}{3}

**Solution:**
**Step:** Recall the shortcut formula for the sample variance:
$$s^2 = \frac{\sum x_i^2 - \frac{(\sum x_i)^2}{n}}{n - 1},$$
where $n$ is the number of values, $\sum x_i$ is their sum and $\sum x_i^2$ is the sum of their squares.
**Step:** Collect the sums it needs: $n = 7$ and $\sum x_i = 84$.
**Step:** Square and add: $\sum x_i^2 = 121 + 196 + 81 + 256 + 144 + 100 + 144 = 1042$.
**Step:** The correction term is $\dfrac{84^2}{7} = \dfrac{7056}{7} = 1008$, so the sum of squared deviations is $1042 - 1008 = 34$.
**Step:** Divide by $n - 1 = 6$: $s^2 = \dfrac{34}{6} = \dfrac{17}{3}$.

---

:: id=sample-variance-11 kp=variance-sd-range d=2 section=sample-variance-sec3
? Find the sample variance $s^2$ of the data set. Do not round.

$$-5, \quad -1, \quad 2, \quad 4, \quad -3, \quad 3$$

**Answer:** \frac{64}{5}

**Solution:**
**Step:** Recall the shortcut formula for the sample variance:
$$s^2 = \frac{\sum x_i^2 - \frac{(\sum x_i)^2}{n}}{n - 1},$$
where $n$ is the number of values, $\sum x_i$ is their sum and $\sum x_i^2$ is the sum of their squares.
**Step:** We need $n = 6$, the sum and the sum of squares. The sum is $-5 - 1 + 2 + 4 - 3 + 3 = 0$.
**Step:** Square each value (every square is positive): $\sum x_i^2 = 25 + 1 + 4 + 16 + 9 + 9 = 64$.
**Step:** The correction term is $\dfrac{0^2}{6} = 0$. When the mean is $0$, the sum of squares *is* the sum of squared deviations.
**Step:** So $s^2 = \dfrac{64 - 0}{5} = \dfrac{64}{5}$.

---

:: id=sample-variance-12 kp=variance-sd-range d=3 section=sample-variance-sec3
? The weights of six filled bags, in grams above 450 g, are

$$48, \quad 52, \quad 47, \quad 55, \quad 50, \quad 48$$

Find the sample variance $s^2$. Do not round.

**Answer:** \frac{46}{5}

**Solution:**
**Step:** Recall the shortcut formula for the sample variance:
$$s^2 = \frac{\sum x_i^2 - \frac{(\sum x_i)^2}{n}}{n - 1},$$
where $n$ is the number of values, $\sum x_i$ is their sum and $\sum x_i^2$ is the sum of their squares.
**Step:** Here $n = 6$. The sum is $\sum x_i = 300$.
**Step:** The sum of squares is $\sum x_i^2 = 2304 + 2704 + 2209 + 3025 + 2500 + 2304 = 15046$.
**Step:** The correction term is $\dfrac{300^2}{6} = \dfrac{90000}{6} = 15000$, so the sum of squared deviations is $15046 - 15000 = 46$.
**Step:** Divide by $n - 1 = 5$: $s^2 = \dfrac{46}{5}$.
**Step:** Check with the definition: the mean is $50$, the deviations are $-2, 2, -3, 5, 0, -2$, and their squares add up to $4 + 4 + 9 + 25 + 0 + 4 = 46$. ✓ With large values like these, the definition is actually less work.

---

:: id=sample-variance-13 kp=variance-sd-range d=1 section=sample-variance-sec4
? Find the sample standard deviation $s$ of the data set. Do not round.

$$2, \quad 9, \quad 4, \quad 7, \quad 8$$

**Answer:** \sqrt{\frac{17}{2}}

**Solution:**
**Step:** Recall the two definitions. The sample standard deviation is the square root of the sample variance,
$$s = \sqrt{s^2}, \qquad s^2 = \frac{\sum (x_i - \bar{x})^2}{n - 1},$$
where $n$ is the number of values and $\bar{x}$ their mean.
**Step:** Find $s^2$ first. The mean is $\bar{x} = \dfrac{30}{5} = 6$.
**Step:** The deviations are $-4, 3, -2, 1, 2$, and their squares add up to $16 + 9 + 4 + 1 + 4 = 34$. So $s^2 = \dfrac{34}{4} = \dfrac{17}{2}$.
**Step:** Take the square root: $s = \sqrt{\dfrac{17}{2}} \approx 2.92$.

---

:: id=sample-variance-14 kp=variance-sd-range d=2 section=sample-variance-sec4
? Six fill-level readings, in millimetres below the rim, are

$$1, \quad 6, \quad 3, \quad 8, \quad 2, \quad 4$$

Find the sample standard deviation $s$. Do not round.

**Answer:** \sqrt{\frac{34}{5}}

**Solution:**
**Step:** Recall that $s = \sqrt{s^2}$, and the shortcut formula for the sample variance:
$$s^2 = \frac{\sum x_i^2 - \frac{(\sum x_i)^2}{n}}{n - 1},$$
where $n$ is the number of values, $\sum x_i$ is their sum and $\sum x_i^2$ is the sum of their squares.
**Step:** Find the variance first: $n = 6$, $\sum x_i = 24$ and $\sum x_i^2 = 1 + 36 + 9 + 64 + 4 + 16 = 130$.
**Step:** The correction term is $\dfrac{24^2}{6} = 96$, so $s^2 = \dfrac{130 - 96}{5} = \dfrac{34}{5}$.
**Step:** Take the square root: $s = \sqrt{\dfrac{34}{5}} \approx 2.61$ mm, back in the units of the data.

---

:: id=sample-variance-15 kp=variance-sd-range d=3 section=sample-variance-sec4
? The surface roughness of five polished parts, in micrometres, is

$$0.4, \quad 0.7, \quad 0.5, \quad 0.9, \quad 0.5$$

Find the sample standard deviation $s$.

**Answer:** 0.2
**Tolerance:** 0.000001

**Solution:**
**Step:** Recall that $s = \sqrt{s^2}$, where the sample variance is
$$s^2 = \frac{\sum (x_i - \bar{x})^2}{n - 1},$$
the sum of squared deviations from the mean $\bar{x}$, divided by $n - 1$ for $n$ values.
**Step:** Find the mean first. The values add up to $3.0$ and $n = 5$, so $\bar{x} = 0.6$ µm. It's a tidy number, so the definition is easy to use.
**Step:** The deviations from $0.6$ are $-0.2, 0.1, -0.1, 0.3, -0.1$.
**Step:** Square and add, taking care with the decimals ($0.2^2 = 0.04$, not $0.4$):
$$0.04 + 0.01 + 0.01 + 0.09 + 0.01 = 0.16.$$
**Step:** Divide by $n - 1 = 4$: $s^2 = 0.04$. Then $s = \sqrt{0.04} = 0.2$ µm.

---

:: id=sample-variance-16 kp=variance-sd-range d=3 section=sample-variance-sec4
? Find the sample standard deviation $s$ of the data set. Do not round.

$$-6, \quad 2, \quad -1, \quad 5, \quad 0$$

**Answer:** \sqrt{\frac{33}{2}}

**Solution:**
**Step:** Recall that $s = \sqrt{s^2}$, where the sample variance is
$$s^2 = \frac{\sum (x_i - \bar{x})^2}{n - 1},$$
the sum of squared deviations from the mean $\bar{x}$, divided by $n - 1$ for $n$ values.
**Step:** Find the variance first. The sum is $-6 + 2 - 1 + 5 + 0 = 0$, so the mean is $\bar{x} = 0$.
**Step:** With a mean of $0$, each deviation is just the value itself, so the squared deviations are $36, 4, 1, 25, 0$.
**Step:** They add up to $66$. Divide by $n - 1 = 4$: $s^2 = \dfrac{66}{4} = \dfrac{33}{2}$.
**Step:** Take the square root: $s = \sqrt{\dfrac{33}{2}} \approx 4.06$. Leave the zero in the count: it is an observation, so $n = 5$.

---

:: id=sample-variance-17 kp=variance-sd-range d=4 section=sample-variance-sec4
? A sample of $n = 8$ observations has

$$\sum_{i=1}^{8} x_i = 40, \qquad \sum_{i=1}^{8} x_i^2 = 263.$$

Find the sample standard deviation $s$.

**Answer:** 3

**Solution:**
**Step:** This asks for $s$ from summary sums, so there are two stages: the shortcut formula for $s^2$, then a square root. Recall
$$s = \sqrt{s^2}, \qquad s^2 = \frac{\sum x_i^2 - \frac{(\sum x_i)^2}{n}}{n - 1},$$
where $n$ is the number of values, $\sum x_i$ is their sum and $\sum x_i^2$ is the sum of their squares.
**Step:** The correction term is $\dfrac{40^2}{8} = \dfrac{1600}{8} = 200$.
**Step:** The sum of squared deviations is $263 - 200 = 63$, so
$$s^2 = \frac{63}{7} = 9.$$
**Step:** Take the square root: $s = \sqrt{9} = 3$.
**Step:** Don't stop at $9$: that is the variance, in squared units. The standard deviation is in the units of the data.

---

:: id=sample-variance-18 kp=variance-sd-range d=4 section=sample-variance-sec4
? The tread depths of five tyres, in millimetres, are

$$15, \quad 18, \quad 12, \quad 21, \quad 14$$

Find the sample variance and the sample standard deviation. Do not round.

**Input:** $s^2 =$
**Answer:** \frac{25}{2}
**Input:** $s =$
**Answer:** \sqrt{\frac{25}{2}}

**Solution:**
**Step:** Recall the definitions. The sample variance and standard deviation are
$$s^2 = \frac{\sum (x_i - \bar{x})^2}{n - 1}, \qquad s = \sqrt{s^2},$$
where $n$ is the number of values and $\bar{x}$ their mean.
**Step:** Start with the mean: $\sum x_i = 80$ and $n = 5$, so $\bar{x} = 16$ mm.
**Step:** The deviations from $16$ are $-1, 2, -4, 5, -2$. Check that they add up to $0$: $-1 + 2 - 4 + 5 - 2 = 0$. ✓
**Step:** Square and add: $1 + 4 + 16 + 25 + 4 = 50$. Divide by $n - 1 = 4$:
$$s^2 = \frac{50}{4} = \frac{25}{2} \text{ mm}^2.$$
**Step:** The standard deviation is the square root: $s = \sqrt{\dfrac{25}{2}} = \dfrac{5}{\sqrt{2}} \approx 3.54$ mm.

---

:: id=sample-variance-19 kp=variance-sd-range d=4 section=sample-variance-sec4
? Five batches of a chemical take these times to settle, in minutes:

$$9, \quad 13, \quad 11, \quad 7, \quad 10$$

Find the sample range and the sample standard deviation. Do not round.

**Input:** $r =$
**Answer:** 6
**Input:** $s =$
**Answer:** \sqrt{5}

**Solution:**
**Step:** Recall the two measures. The range is $r = \max(x_i) - \min(x_i)$, and the sample standard deviation is
$$s = \sqrt{\frac{\sum (x_i - \bar{x})^2}{n - 1}},$$
where $n$ is the number of values and $\bar{x}$ their mean.
**Step:** The range only needs the extremes. The largest time is $13$ and the smallest is $7$, so $r = 13 - 7 = 6$ minutes.
**Step:** For the standard deviation, find the mean: $\sum x_i = 50$ and $n = 5$, so $\bar{x} = 10$.
**Step:** The deviations are $-1, 3, 1, -3, 0$, and their squares add up to $1 + 9 + 1 + 9 + 0 = 20$. So $s^2 = \dfrac{20}{4} = 5$.
**Step:** Take the square root: $s = \sqrt{5} \approx 2.24$ minutes.
**Step:** Both are in minutes, but they measure spread differently: the range uses only the two extremes, while $s$ uses every observation.

---

:: id=sample-variance-20 kp=variance-sd-range d=5 section=sample-variance-sec3
? A precision scale gives six readings of a reference mass, in milligrams:

$$1002, \quad 1005, \quad 1001, \quad 1007, \quad 1004, \quad 1005$$

Find the sample variance $s^2$. Do not round.

**Answer:** \frac{24}{5}

**Solution:**
**Step:** Recall the shortcut formula for the sample variance:
$$s^2 = \frac{\sum x_i^2 - \frac{(\sum x_i)^2}{n}}{n - 1},$$
where $n$ is the number of values, $\sum x_i$ is their sum and $\sum x_i^2$ is the sum of their squares.
**Step:** Squaring numbers like $1007$ is slow and error-prone. Notice that variance measures spread around the mean, so it doesn't change if we subtract the same number from every value: every value and the mean shift together, and the deviations stay the same.
**Step:** Subtract $1000$ from each reading. The data become
$$2, \quad 5, \quad 1, \quad 7, \quad 4, \quad 5,$$
with the same variance as the original readings.
**Step:** Now use the shortcut formula: $n = 6$, $\sum x_i = 24$ and $\sum x_i^2 = 4 + 25 + 1 + 49 + 16 + 25 = 120$.
**Step:** The correction term is $\dfrac{24^2}{6} = 96$, so the sum of squared deviations is $120 - 96 = 24$.
**Step:** Divide by $n - 1 = 5$: $s^2 = \dfrac{24}{5}$ $\text{mg}^2$. (The mean does shift: it is $1004$ mg, not $4$. Only the spread is unchanged.)

---

:: id=sample-variance-21 kp=variance-sd-range d=1 section=sample-variance-sec5
? Five sensors report these battery voltages:

$$3.2, \quad 2.7, \quad 3.9, \quad 3.1, \quad 2.8$$

Find the sample range.

**Answer:** 1.2
**Tolerance:** 0.000001

**Solution:**
**Step:** The range is the largest observation minus the smallest, $r = \max(x_i) - \min(x_i)$.
**Step:** Scan the data: the largest voltage is $3.9$ and the smallest is $2.7$.
**Step:** Subtract: $r = 3.9 - 2.7 = 1.2$ volts. Every voltage lies inside a band $1.2$ V wide, and the range is in volts, the units of the data.

---

:: id=sample-variance-22 kp=variance-sd-range d=2 section=sample-variance-sec5
? A dimension is checked on six parts and recorded as the deviation from nominal, in micrometres:

$$-12, \quad 5, \quad -4, \quad 9, \quad 0, \quad -8$$

Find the sample range.

**Answer:** 21

**Solution:**
**Step:** The range is $r = \max(x_i) - \min(x_i)$. With negative values, take care to find the true smallest value.
**Step:** The largest value is $9$. The smallest is $-12$, because it is the furthest below zero.
**Step:** Subtract: $r = 9 - (-12) = 9 + 12 = 21$ µm. Subtracting a negative number adds its size.
