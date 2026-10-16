---
topic: continuous-random-variables
title: Probability density functions
order: 240
kps:
  - key: pdf
    title: "Probability density functions: continuous variables, valid densities, finding k"
    prerequisites: [discrete-random-variables/pmf, integral-sum-rule/integral-sum-rule, fundamental-theorem/fundamental-theorem]
---

# Lesson: full
:: id=continuous-random-variables-lesson minutes=16 title="Probability density functions"

## Measured quantities
:: role=tutorial kp=pdf

Until now every random variable we met was a **count**: defects in a lot, packets lost, calls received. Its possible values could be listed ($0, 1, 2, \dots$). Engineers also measure things: a response time, a wire diameter, a voltage, a temperature. These can land on *any* number in a stretch of the number line, so no list can hold them all.

A random variable is **continuous** when its possible values fill an interval of real numbers, such as $(0, \infty)$ or $[4.9, 5.1]$. A quick test: ask whether the values could be written as a list. If yes, the variable is discrete. If the values run smoothly through an interval, it is continuous. Time, length, mass, voltage and concentration are the usual continuous quantities.

---

## Example: sorting variables
:: role=example kp=pdf id=pdf-sec1

Which of these are continuous random variables?

I. The time, in seconds, that a sensor takes to respond to a signal.

II. The number of sensors in a lot of $80$ that fail the burn-in test.

III. The voltage measured across a resistor.

**Step 1: recall the test.** A continuous random variable has values that fill an interval of real numbers. A discrete one has values that can be listed.

**Step 2: statement I.** A response time can be $0.31$ s, $0.314$ s, $0.3142$ s, and so on, with no gap between possible values. Its values fill the interval $(0, \infty)$, so it is continuous.

**Step 3: statement II.** This is a count. The possible values are $0, 1, 2, \dots, 80$, a list. It is discrete, not continuous.

**Step 4: statement III.** A voltage can take any value in a range (say $0$ to $12$ V), so its values fill an interval. It is continuous.

**Step 5: answer.** The continuous ones are I and III, "I and III only".

---

:: role=check kp=pdf id=pdf-lesson-check-1
? Which of these are continuous random variables?

I. The number of packets lost in one transmission.

II. The length, in metres, of a copper wire cut from a spool.

III. The number of days in a randomly chosen week.

1. I only
2. II only
3. I and II only
4. II and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** A variable is continuous when its values fill an interval of real numbers, and discrete when they can be listed. We test each statement against that.
**Step:** Statement I counts lost packets: $0, 1, 2, \dots$. That is a list, so it is discrete. Statement III is always $7$, a single value, so it is not continuous either. Statement II, a length, can be any positive real number, so only II is continuous: option 2.

---

:: role=check kp=pdf id=pdf-lesson-check-1b
? Which of these are continuous random variables?

I. The percentage of acid in a randomly chosen sample of solution.

II. The face showing when a die is rolled.

III. The mass, in grams, of a randomly chosen metal sample.

1. I only
2. III only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** Recall the test: continuous means the possible values fill an interval, discrete means they can be listed.
**Step:** A concentration (I) can be any value between $0\%$ and $100\%$, and a mass (III) any positive real number, so both fill intervals. A die face (II) is one of $1, 2, 3, 4, 5, 6$, a list, so it is discrete. The continuous ones are I and III, option 4.

---

## Probabilities as areas
:: role=tutorial kp=pdf

A discrete variable has a PMF that gives $P(X = x)$ directly. A continuous variable needs something else, because it has infinitely many possible values and each one is too thin to carry any probability. Instead we describe where the probability sits with a curve.

The **probability density function** (pdf) of a continuous variable $X$ is a function $f(x)$ with

$$P(a \le X \le b) = \int_a^b f(x)\,dx.$$

So the probability that $X$ lands between $a$ and $b$ is the **area under the curve** from $a$ to $b$.

![A density curve y = f(x) over 0 to 4, with the area under it between x = a and x = b shaded; that area is P(a ≤ X ≤ b)](https://posh-nightingale-269.convex.site/dojo/figures/94c9f072040128b3.svg)

For $f$ to be a legitimate pdf on a set $S$ (the values $X$ can take) it must satisfy two conditions:

$$f(x) \ge 0 \text{ for all } x \text{ in } S, \qquad \int_S f(x)\,dx = 1.$$

The first says no area is negative. The second says the total probability is $1$. Outside $S$ the density is $0$.

---

:: role=check kp=pdf id=pdf-lesson-check-0
? A random variable $X$ has pdf $f(x) = \dfrac{1}{5}$ for $0 \le x \le 5$, and $0$ otherwise. Find $P(1 \le X \le 3)$.

**Answer:** \frac{2}{5}
**Tolerance:** 0.00005

**Solution:**
**Step:** The probability is the area under $f$ between the two limits: $P(1 \le X \le 3) = \int_1^3 f(x)\,dx$. Here $f$ is the constant $\frac15$ on this interval.
**Step:** $\displaystyle\int_1^3 \frac15\,dx = \frac15 (3 - 1) = \frac25$. As a sanity check, the interval has length $2$ out of the total length $5$, and a flat density spreads probability evenly, so $\frac25$ is right.

---

## Two surprises
:: role=tutorial kp=pdf

Two facts about densities feel strange at first.

**A single value has probability zero.** For any value $a$, $P(X = a) = \int_a^a f(x)\,dx = 0$. Probability only lives on intervals. A direct consequence is that endpoints do not matter:

$$P(a \le X \le b) = P(a < X < b) = P(a \le X < b) = P(a < X \le b).$$

**A density can exceed $1$.** The height $f(x)$ is not a probability, it is a probability *per unit length*. If $X$ is spread evenly over $[0, \tfrac14]$ then $f(x) = 4$ there, and the area is still $4 \times \tfrac14 = 1$. Only areas are capped at $1$.

---

## Example: is it a valid pdf?
:: role=example kp=pdf id=pdf-sec2

Consider $f(x) = \dfrac{3}{32}(4 - x^2)$ for $-2 \le x \le 2$ and $0$ otherwise, drawn below. Which statements are true?

I. $f(x) \ge 0$ for all $x$.

II. $\displaystyle\int_{-2}^{2} f(x)\,dx = 1$.

III. $f$ is a valid probability density function.

![Graph of f(x) = 3/32 (4 − x²): an arch from x = −2 to x = 2 with peak 3/8 at x = 0, and zero outside; the whole area under it is shaded](https://posh-nightingale-269.convex.site/dojo/figures/97b3b25573135d7f.svg)

**Step 1: recall the conditions.** A valid pdf needs $f(x) \ge 0$ everywhere and total area $1$. Statement III is true exactly when I and II are both true.

**Step 2: statement I.** On $[-2, 2]$ we have $x^2 \le 4$, so $4 - x^2 \ge 0$ and $f \ge 0$. Outside that interval $f = 0$. The graph agrees: it never dips below the axis. Statement I is true.

**Step 3: statement II.** Integrate, pulling the constant out front:

$$\int_{-2}^{2} \frac{3}{32}(4 - x^2)\,dx = \frac{3}{32}\left[4x - \frac{x^3}{3}\right]_{-2}^{2}.$$

At $x = 2$ the bracket is $8 - \frac83 = \frac{16}{3}$, and at $x = -2$ it is $-\frac{16}{3}$. The difference is $\frac{32}{3}$, so the integral is $\frac{3}{32}\cdot\frac{32}{3} = 1$. Statement II is true.

**Step 4: statement III.** Both conditions hold, so $f$ is a valid pdf. Answer: "I, II and III".

---

:: role=check kp=pdf id=pdf-lesson-check-2
? Let $f(x) = \dfrac{x}{4}$ for $0 \le x \le 3$ and $0$ otherwise. Which statements are true?

I. $f(x) \ge 0$ for all $x$.

II. $\displaystyle\int_0^3 f(x)\,dx = 1$.

III. $f$ is a valid probability density function.

1. I only
2. II only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 1

**Solution:**
**Step:** A valid pdf needs $f \ge 0$ and total area $1$. Check each. For $0 \le x \le 3$, $\frac{x}{4} \ge 0$, so statement I is true.
**Step:** $\displaystyle\int_0^3 \frac{x}{4}\,dx = \frac{1}{4}\cdot\frac{x^2}{2}\Big|_0^3 = \frac{9}{8}$, which is not $1$, so II is false. Since II fails, III is false too. Only I is true: option 1.

---

:: role=check kp=pdf id=pdf-lesson-check-2b
? Let $f(x) = \dfrac{3}{2}(1 - x^2)$ for $0 \le x \le 1$ and $0$ otherwise. Which statements are true?

I. $f(x) \ge 0$ for all $x$.

II. $\displaystyle\int_0^1 f(x)\,dx = 1$.

III. $f$ is a valid probability density function.

1. I only
2. II only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 5

**Solution:**
**Step:** Recall the two conditions: $f \ge 0$ on the support and total area $1$. On $[0, 1]$, $x^2 \le 1$, so $1 - x^2 \ge 0$ and I is true.
**Step:** $\displaystyle\int_0^1 \frac32(1 - x^2)\,dx = \frac32\left[x - \frac{x^3}{3}\right]_0^1 = \frac32\cdot\frac23 = 1$, so II is true. Both conditions hold, so III is true as well: option 5.

---

## Example: finding the constant k
:: role=example kp=pdf id=pdf-sec3

The function $f(x) = k(x^2 + 2)$ for $0 \le x \le 3$, and $0$ otherwise, is a pdf. Find $k$.

**Step 1: use the condition that pins $k$ down.** A pdf must have total area $1$:

$$\int_0^3 k(x^2 + 2)\,dx = 1.$$

The other condition, $f \ge 0$, holds for any positive $k$, so it adds no equation.

**Step 2: integrate.** Take the constant outside:

$$k\left[\frac{x^3}{3} + 2x\right]_0^3 = k\,(9 + 6) = 15k.$$

**Step 3: solve.** $15k = 1$, so $k = \dfrac{1}{15}$.

**Step 4: check.** $k > 0$, so $f \ge 0$, and the area is $15 \cdot \frac{1}{15} = 1$.

---

:: role=check kp=pdf id=pdf-lesson-check-3
? The function $f(x) = kx^3$ for $0 \le x \le 2$, and $0$ otherwise, is a pdf. Find $k$.

**Answer:** \frac{1}{4}
**Tolerance:** 0.00005

**Solution:**
**Step:** The total area must be $1$: $\displaystyle\int_0^2 kx^3\,dx = 1$.
**Step:** $\displaystyle k\cdot\frac{x^4}{4}\Big|_0^2 = k\cdot\frac{16}{4} = 4k$. Setting $4k = 1$ gives $k = \frac14$, and $k > 0$ keeps $f \ge 0$.

---

:: role=check kp=pdf id=pdf-lesson-check-3b
? The function $f(x) = k(3 - x)$ for $0 \le x \le 1$, and $0$ otherwise, is a pdf. Find $k$.

**Answer:** \frac{2}{5}
**Tolerance:** 0.00005

**Solution:**
**Step:** A pdf has total area $1$, so $\displaystyle\int_0^1 k(3 - x)\,dx = 1$.
**Step:** $\displaystyle k\left[3x - \frac{x^2}{2}\right]_0^1 = k\left(3 - \frac12\right) = \frac52 k$. Then $\frac52 k = 1$ gives $k = \frac25$, which is positive, so $f \ge 0$ on $[0, 1]$.

# Lesson: recap
:: id=continuous-random-variables-recap minutes=3 title="Probability density functions recap"

## Densities
:: role=tutorial kp=pdf

A continuous variable's values fill an interval, so they can't be listed. Its pdf $f$ gives probabilities as areas: $P(a \le X \le b) = \int_a^b f(x)\,dx$. A valid pdf has $f \ge 0$ on its support and total area $1$; check both, because either can fail alone. To find an unknown constant, set the total area equal to $1$ and solve. Single values have probability $0$, and a density's height can exceed $1$.

Example: $f(x) = k x^2$ on $[0, 3]$ has area $\int_0^3 kx^2\,dx = 9k$, so $9k = 1$ and $k = \frac19$.
