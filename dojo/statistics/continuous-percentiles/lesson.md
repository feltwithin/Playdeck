---
topic: continuous-percentiles
title: Percentiles of a continuous variable
order: 244
kps:
  - key: continuous-percentiles
    title: "Median, quartiles and percentiles of a continuous variable"
    prerequisites: [continuous-cdf/continuous-cdf]
---

# Lesson: full
:: id=continuous-percentiles-lesson minutes=17 title="Percentiles of a continuous variable"

## Percentiles
:: role=tutorial kp=continuous-percentiles

A **percentile** marks the point below which a given share of the probability lies. For $0 \le p \le 1$, the $100p$-th percentile is the number $x_p$ with

$$P(X \le x_p) = p, \quad\text{that is}\quad F(x_p) = p.$$

So to find a percentile, set the CDF equal to $p$ and solve for $x$. If you have the pdf instead of the CDF, first integrate it to get $F$.

Three percentiles have names: the **lower quartile** $q_1$ ($p = 0.25$), the **median** $m$ ($p = 0.5$) and the **upper quartile** $q_3$ ($p = 0.75$). The **interquartile range** is $\text{IQR} = q_3 - q_1$.

When the equation $F(x) = p$ has a square or other even root, keep the root that lies inside the support.

---

## Example: the median from a CDF
:: role=example kp=continuous-percentiles id=continuous-percentiles-sec1

$X$ has CDF $F(x) = 0$ for $x < 1$ and $F(x) = 1 - \dfrac{1}{x^5}$ for $x \ge 1$. Find the median.

**Step 1: recall the definition.** The median $m$ satisfies $F(m) = \frac12$, since half the probability lies below it.

**Step 2: set up.** The median must lie in the support $x \ge 1$, so use the second formula:

$$1 - \frac{1}{m^5} = \frac12.$$

**Step 3: solve.** Then $\frac{1}{m^5} = \frac12$, so $m^5 = 2$ and $m = 2^{1/5} \approx 1.149$. A fifth root has only one real value, so there is no choice of sign to make here.

**Step 4: check.** $F(1.149) = 1 - \frac{1}{2} = 0.5$, and $m \ge 1$ lies in the support.

---

:: role=check kp=continuous-percentiles id=continuous-percentiles-lesson-check-1
? $X$ has CDF $F(x) = \dfrac{x^2}{9}$ for $0 \le x \le 3$ (and $0$ below, $1$ above). Find the median, to $3$ decimal places.

**Answer:** 2.121
**Tolerance:** 0.0005

**Solution:**
**Step:** The median satisfies $F(m) = \frac12$, so $\frac{m^2}{9} = \frac12$ and $m^2 = 4.5$.
**Step:** Take the positive root, because $m$ must lie in $[0, 3]$: $m = \sqrt{4.5} = \frac{3}{\sqrt 2} \approx 2.121$.

---

:: role=check kp=continuous-percentiles id=continuous-percentiles-lesson-check-1b
? $X$ has CDF $F(x) = 1 - e^{-x/6}$ for $x \ge 0$ (and $0$ below). Find the median, to $3$ decimal places.

**Answer:** 4.159
**Tolerance:** 0.0005

**Solution:**
**Step:** Set $F(m) = \frac12$: $1 - e^{-m/6} = \frac12$, so $e^{-m/6} = \frac12$.
**Step:** Take logs: $-\frac{m}{6} = \ln\frac12 = -\ln 2$, so $m = 6\ln 2 \approx 4.159$.

---

## Example: the median from a pdf
:: role=example kp=continuous-percentiles id=continuous-percentiles-sec2

$X$ has pdf $f(x) = \dfrac{1}{2\sqrt{x}}$ for $0 < x \le 1$, and $0$ otherwise. Find the median.

**Step 1: recall the definition.** The median satisfies $P(X \le m) = \frac12$. We have a pdf, not a CDF, so we integrate from the start of the support to $m$.

**Step 2: build the area up to $m$.**

$$P(X \le m) = \int_0^m \frac{1}{2\sqrt{x}}\,dx = \Big[\sqrt{x}\Big]_0^m = \sqrt{m}.$$

**Step 3: solve.** $\sqrt{m} = \frac12$, so $m = \frac14$.

**Step 4: check.** Most of the density sits near $0$ (it blows up there), so a median well below the midpoint $0.5$ makes sense.

---

:: role=check kp=continuous-percentiles id=continuous-percentiles-lesson-check-2
? $X$ has pdf $f(y) = \dfrac{1}{12}e^{-y/12}$ for $y \ge 0$, and $0$ otherwise. Find the median, to $3$ decimal places.

**Answer:** 8.318
**Tolerance:** 0.0005

**Solution:**
**Step:** Build the area from $0$ up to $m$: $\displaystyle\int_0^m \frac{1}{12}e^{-y/12}\,dy = 1 - e^{-m/12}$, and set it equal to $\frac12$.
**Step:** $e^{-m/12} = \frac12$, so $m = 12\ln 2 \approx 8.318$.

---

:: role=check kp=continuous-percentiles id=continuous-percentiles-lesson-check-2b
? $X$ has pdf $f(x) = \dfrac{x}{18}$ for $0 \le x \le 6$, and $0$ otherwise. Find the median, to $3$ decimal places.

**Answer:** 4.243
**Tolerance:** 0.0005

**Solution:**
**Step:** The area from $0$ to $m$ is $\displaystyle\int_0^m \frac{x}{18}\,dx = \frac{m^2}{36}$. Set it equal to $\frac12$.
**Step:** $m^2 = 18$, and the positive root (inside $[0, 6]$) is $m = \sqrt{18} = 3\sqrt2 \approx 4.243$.

---

## Example: the interquartile range
:: role=example kp=continuous-percentiles id=continuous-percentiles-sec3

$X$ has CDF $F(x) = \dfrac{x^2}{49}$ for $0 \le x \le 7$ (and $0$ below, $1$ above). Find the interquartile range, to $3$ decimal places.

**Step 1: recall the definition.** $\text{IQR} = q_3 - q_1$, where $F(q_1) = \frac14$ and $F(q_3) = \frac34$. We need both quartiles.

**Step 2: the lower quartile.** $\frac{q_1^2}{49} = \frac14$, so $q_1^2 = \frac{49}{4}$ and $q_1 = \frac72 = 3.5$ (positive root, inside $[0, 7]$).

**Step 3: the upper quartile.** $\frac{q_3^2}{49} = \frac34$, so $q_3^2 = \frac{147}{4}$ and $q_3 = \frac{7\sqrt3}{2} \approx 6.062$.

**Step 4: subtract.** $\text{IQR} = 6.062 - 3.5 = 2.562$.

---

:: role=check kp=continuous-percentiles id=continuous-percentiles-lesson-check-3
? $X$ has CDF $F(x) = \dfrac{x^2}{16}$ for $0 \le x \le 4$ (and $0$ below, $1$ above). Find the interquartile range, to $3$ decimal places.

**Answer:** 1.464
**Tolerance:** 0.0005

**Solution:**
**Step:** Solve $F(q) = p$ for the two quartiles. $\frac{q_1^2}{16} = \frac14$ gives $q_1 = 2$, and $\frac{q_3^2}{16} = \frac34$ gives $q_3 = \sqrt{12} = 2\sqrt3 \approx 3.464$.
**Step:** $\text{IQR} = q_3 - q_1 = 3.464 - 2 = 1.464$.

---

:: role=check kp=continuous-percentiles id=continuous-percentiles-lesson-check-3b
? $X$ has CDF $F(x) = 1 - e^{-x/5}$ for $x \ge 0$ (and $0$ below). Find the interquartile range, to $3$ decimal places.

**Answer:** 5.493
**Tolerance:** 0.0005

**Solution:**
**Step:** Solve $1 - e^{-q/5} = p$, which gives $q = -5\ln(1 - p)$. So $q_1 = -5\ln\frac34 = 5\ln\frac43$ and $q_3 = -5\ln\frac14 = 5\ln 4$.
**Step:** $\text{IQR} = 5\ln 4 - 5\ln\frac43 = 5\ln 3 \approx 5.493$.

---

## Example: any percentile from a pdf
:: role=example kp=continuous-percentiles id=continuous-percentiles-sec4

$X$ has pdf $f(x) = \dfrac{x}{4}$ for $1 \le x \le 3$, and $0$ otherwise. Find the $35$th percentile, to $3$ decimal places.

**Step 1: turn the percentage into $p$.** The $35$th percentile means $p = 0.35$, so we need $x_{0.35}$ with $P(X \le x_{0.35}) = 0.35$.

**Step 2: build the area from the start of the support.** The support starts at $1$:

$$P(X \le x) = \int_1^x \frac{t}{4}\,dt = \frac{x^2 - 1}{8}.$$

**Step 3: set it equal to $p$ and solve.**

$$\frac{x^2 - 1}{8} = 0.35 \;\Rightarrow\; x^2 = 3.8 \;\Rightarrow\; x \approx 1.949.$$

We took the positive root because $x$ must lie in $[1, 3]$.

**Step 4: check.** $F(1.949) = \frac{3.8 - 1}{8} = 0.35$, and $1 \le 1.949 \le 3$.

---

:: role=check kp=continuous-percentiles id=continuous-percentiles-lesson-check-4
? $X$ has pdf $f(y) = 2e^{-2y}$ for $y \ge 0$, and $0$ otherwise. Find the $40$th percentile, to $3$ decimal places.

**Answer:** 0.255
**Tolerance:** 0.0005

**Solution:**
**Step:** The area from $0$ to $y$ is $\displaystyle\int_0^y 2e^{-2t}\,dt = 1 - e^{-2y}$. For the $40$th percentile set this equal to $p = 0.4$.
**Step:** $e^{-2y} = 0.6$, so $y = -\frac{\ln 0.6}{2} \approx 0.255$.

---

:: role=check kp=continuous-percentiles id=continuous-percentiles-lesson-check-4b
? $X$ has pdf $f(y) = \dfrac{2}{y^3}$ for $y \ge 1$, and $0$ otherwise. Find the $85$th percentile, to $3$ decimal places.

**Answer:** 2.582
**Tolerance:** 0.0005

**Solution:**
**Step:** The area from $1$ to $y$ is $\displaystyle\int_1^y 2t^{-3}\,dt = 1 - \frac{1}{y^2}$. For the $85$th percentile set it equal to $0.85$.
**Step:** $\frac{1}{y^2} = 0.15$, so $y^2 = \frac{1}{0.15}$ and $y = \sqrt{6.667} \approx 2.582$ (positive root, since $y \ge 1$).

# Lesson: recap
:: id=continuous-percentiles-recap minutes=3 title="Percentiles of a continuous variable recap"

## Percentiles
:: role=tutorial kp=continuous-percentiles

The $100p$-th percentile $x_p$ solves $F(x_p) = p$. The median uses $p = 0.5$, the quartiles $p = 0.25$ and $0.75$, and $\text{IQR} = q_3 - q_1$. With only a pdf, integrate from the start of the support to $x$ first. Keep the root that lies in the support.

Example: $F(x) = \frac{x^2}{9}$ on $[0, 3]$ has median $m = \frac{3}{\sqrt2} \approx 2.121$.
