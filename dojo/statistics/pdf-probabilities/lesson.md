---
topic: pdf-probabilities
title: Probabilities from a density
order: 241
kps:
  - key: pdf-probabilities
    title: "Probabilities from a pdf: bounded intervals, the support, piecewise densities"
    prerequisites: [continuous-random-variables/pdf, piecewise-definite-integrals/piecewise-definite-integrals]
---

# Lesson: full
:: id=pdf-probabilities-lesson minutes=13 title="Probabilities from a density"

## Computing probabilities
:: role=tutorial kp=pdf-probabilities

A pdf $f$ describes a continuous variable by area. To find a probability from it, **integrate the density over the interval you care about**:

$$P(a < X < b) = \int_a^b f(x)\,dx.$$

Endpoints never change the answer, because a single value carries probability $0$. Two practical points. First, $f$ is $0$ outside its support, so those parts contribute no area. If the support is $[1, 4]$ and you want $P(X \le 3)$, integrate only from $1$ to $3$, not from $-\infty$. Second, when the formula for $f$ changes along the interval (a **piecewise** pdf), split the integral at each change and add the pieces.

---

## Example: a bounded interval
:: role=example kp=pdf-probabilities id=pdf-probabilities-sec1

$X$ has pdf $f(x) = \dfrac{x^2}{9}$ for $0 \le x \le 3$, and $0$ otherwise. Find $P(1 < X < 2)$.

**Step 1: recall the rule.** $P(a < X < b) = \int_a^b f(x)\,dx$, the area under $f$ between $a$ and $b$.

**Step 2: set up.** Here $a = 1$, $b = 2$ and both lie inside the support $[0, 3]$:

$$P(1 < X < 2) = \int_1^2 \frac{x^2}{9}\,dx.$$

**Step 3: integrate.** $\displaystyle \frac19\cdot\frac{x^3}{3}\Big|_1^2 = \frac{1}{27}\left(8 - 1\right) = \frac{7}{27}$.

**Step 4: sanity check.** $\frac{7}{27} \approx 0.26$. The density is larger near $x = 3$ than near $0$, and the interval $[1, 2]$ is a third of the support, so a bit under a third is believable.

---

:: role=check kp=pdf-probabilities id=pdf-probabilities-lesson-check-1
? $X$ has pdf $f(x) = \dfrac{x}{8}$ for $0 \le x \le 4$, and $0$ otherwise. Find $P(1 < X < 3)$.

**Answer:** \frac{1}{2}
**Tolerance:** 0.00005

**Solution:**
**Step:** The probability is the area under $f$ between $1$ and $3$, both inside the support: $\displaystyle\int_1^3 \frac{x}{8}\,dx$.
**Step:** $\displaystyle \frac18\cdot\frac{x^2}{2}\Big|_1^3 = \frac{1}{16}(9 - 1) = \frac12$.

---

:: role=check kp=pdf-probabilities id=pdf-probabilities-lesson-check-1b
? $X$ has pdf $f(x) = \dfrac{x + 1}{4}$ for $0 \le x \le 2$, and $0$ otherwise. Find $P(1 < X < 2)$.

**Answer:** \frac{5}{8}
**Tolerance:** 0.00005

**Solution:**
**Step:** Integrate the density between $1$ and $2$, which lies inside the support: $\displaystyle\int_1^2 \frac{x+1}{4}\,dx$.
**Step:** $\displaystyle\frac14\left[\frac{x^2}{2} + x\right]_1^2 = \frac14\left[(2 + 2) - \left(\frac12 + 1\right)\right] = \frac14\cdot\frac52 = \frac58$.

---

## Example: a limit outside the interval of interest
:: role=example kp=pdf-probabilities id=pdf-probabilities-sec2

$X$ has pdf $f(x) = \dfrac{2x}{15}$ for $1 \le x \le 4$, and $0$ otherwise. Find $P(X \le 3)$.

**Step 1: recall the rule and the support.** $P(X \le 3)$ is the area under $f$ to the left of $3$. But $f(x) = 0$ for all $x < 1$, so none of that region adds area. The area starts at $x = 1$.

**Step 2: set up.**

$$P(X \le 3) = \int_1^3 \frac{2x}{15}\,dx.$$

**Step 3: integrate.** $\displaystyle \frac{2}{15}\cdot\frac{x^2}{2}\Big|_1^3 = \frac{1}{15}(9 - 1) = \frac{8}{15}$.

**Step 4: check.** $\frac{8}{15} \approx 0.53$. The density grows with $x$, but $3$ is already two thirds of the way across, so a bit over half the probability sitting below $3$ is reasonable.

---

:: role=check kp=pdf-probabilities id=pdf-probabilities-lesson-check-2
? $X$ has pdf $f(x) = \dfrac{3x^2}{26}$ for $1 \le x \le 3$, and $0$ otherwise. Find $P(X \le 2)$.

**Answer:** \frac{7}{26}
**Tolerance:** 0.00005

**Solution:**
**Step:** The density is $0$ below $x = 1$, so the area left of $2$ starts at $1$: $P(X \le 2) = \displaystyle\int_1^2 \frac{3x^2}{26}\,dx$.
**Step:** $\displaystyle \frac{3}{26}\cdot\frac{x^3}{3}\Big|_1^2 = \frac{1}{26}(8 - 1) = \frac{7}{26}$.

---

:: role=check kp=pdf-probabilities id=pdf-probabilities-lesson-check-2b
? $X$ has pdf $f(x) = \dfrac{3x^2}{8}$ for $0 \le x \le 2$, and $0$ otherwise. Find $P(X \ge 1)$.

**Answer:** \frac{7}{8}
**Tolerance:** 0.00005

**Solution:**
**Step:** The area to the right of $1$ stops at the end of the support, $x = 2$, because $f = 0$ beyond it: $P(X \ge 1) = \displaystyle\int_1^2 \frac{3x^2}{8}\,dx$.
**Step:** $\displaystyle \frac{3}{8}\cdot\frac{x^3}{3}\Big|_1^2 = \frac18(8 - 1) = \frac78$.

---

## Example: a piecewise pdf
:: role=example kp=pdf-probabilities id=pdf-probabilities-sec3

$X$ has pdf

$$f(x) = \begin{cases} \dfrac{x}{10}, & 0 \le x < 2,\\[4pt] \dfrac{4}{15}, & 2 \le x \le 5,\\[4pt] 0, & \text{otherwise.}\end{cases}$$

Find $P(1 \le X \le 4)$.

**Step 1: recall the rule.** $P(1 \le X \le 4) = \int_1^4 f(x)\,dx$. The formula for $f$ changes at $x = 2$, which lies inside $[1, 4]$, so we cannot use one formula for the whole integral.

**Step 2: split at the change.** On $[1, 2)$ use $\frac{x}{10}$, on $[2, 4]$ use $\frac{4}{15}$:

$$P(1 \le X \le 4) = \int_1^2 \frac{x}{10}\,dx + \int_2^4 \frac{4}{15}\,dx.$$

**Step 3: evaluate each piece.** The first is $\frac{1}{20}(4 - 1) = \frac{3}{20}$. The second is $\frac{4}{15}\cdot 2 = \frac{8}{15}$.

**Step 4: add.** With a common denominator of $60$: $\frac{9}{60} + \frac{32}{60} = \frac{41}{60}$.

---

:: role=check kp=pdf-probabilities id=pdf-probabilities-lesson-check-3
? $X$ has pdf $f(x) = \dfrac{x}{8}$ for $0 \le x < 2$, $f(x) = \dfrac{3}{8}$ for $2 \le x \le 4$, and $0$ otherwise. Find $P(1 \le X \le 3)$.

**Answer:** \frac{9}{16}
**Tolerance:** 0.00005

**Solution:**
**Step:** The formula changes at $x = 2$, inside $[1, 3]$, so split: $\displaystyle\int_1^2 \frac{x}{8}\,dx + \int_2^3 \frac{3}{8}\,dx$.
**Step:** The first piece is $\frac{1}{16}(4 - 1) = \frac{3}{16}$ and the second is $\frac38 \cdot 1 = \frac{6}{16}$. Together they give $\frac{9}{16}$.

---

:: role=check kp=pdf-probabilities id=pdf-probabilities-lesson-check-3b
? $X$ has pdf $f(x) = \dfrac13$ for $0 \le x < 1$, $f(x) = \dfrac{4(4 - x)}{27}$ for $1 \le x \le 4$, and $0$ otherwise. Find $P(0.5 < X < 2)$.

**Answer:** \frac{29}{54}
**Tolerance:** 0.00005

**Solution:**
**Step:** The formula changes at $x = 1$, which sits inside $(0.5, 2)$, so split the integral there.
**Step:** On $[0.5, 1)$: $\int_{0.5}^1 \frac13\,dx = \frac13\cdot\frac12 = \frac16$. On $[1, 2]$: $\frac{4}{27}\int_1^2 (4 - x)\,dx = \frac{4}{27}\left[4x - \frac{x^2}{2}\right]_1^2 = \frac{4}{27}\cdot\frac52 = \frac{10}{27}$.
**Step:** Add: $\frac16 + \frac{10}{27} = \frac{9}{54} + \frac{20}{54} = \frac{29}{54}$.

# Lesson: recap
:: id=pdf-probabilities-recap minutes=3 title="Probabilities from a density recap"

## Areas over an interval
:: role=tutorial kp=pdf-probabilities

$P(a < X < b) = \int_a^b f(x)\,dx$, and endpoints never matter. Integrate only where $f$ lives: a limit outside the support is replaced by the support's end, because $f = 0$ there. When a piecewise formula changes inside the interval, split the integral at the change and add the pieces.

Example: $f(x) = \frac{x}{8}$ on $[0, 4]$ gives $P(X \ge 2) = \int_2^4 \frac{x}{8}\,dx = \frac{16 - 4}{16} = \frac34$.
