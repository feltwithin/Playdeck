---
topic: continuous-uniform-modeling
title: Modeling with continuous uniform distributions
order: 261
kps:
  - key: continuous-uniform-modeling
    title: "Modeling a situation with X ~ U[a, b]: probability, mean and variance in context"
    prerequisites: [continuous-uniform/continuous-uniform, continuous-variance/continuous-variance]
---

# Lesson: full
:: id=continuous-uniform-modeling-lesson minutes=15 title="Modeling with continuous uniform distributions"

## From a story to X ~ U[a, b]
:: role=tutorial kp=continuous-uniform-modeling

Real problems arrive as stories, not as formulas. A story calls for a uniform model when every value between a smallest and a largest possible one is equally likely, and the problem tells you those two ends: "between $8$ and $20$ minutes", "from $-4$ to $11$", "at least $2.5$ and at most $6.5$ hours".

The modeling step is always the same:

1. Name the random variable, with its unit: "let $X$ be the preheat time in minutes".
2. Read off the smallest value $a$ and the largest value $b$ and write $X \sim U[a, b]$.
3. Write down what the question asks for in terms of $X$, such as $P(X < 11)$, $E[X]$ or $\operatorname{Var}[X]$.

Once $X \sim U[a, b]$, the density is flat at height $\dfrac{1}{b-a}$ on $[a, b]$ and $0$ elsewhere, so a probability is the length of the part you want divided by $b - a$.

---

## Example: a probability in context
:: role=example kp=continuous-uniform-modeling id=continuous-uniform-modeling-sec1

A pizza oven takes a uniformly random time between $8$ and $22$ minutes to preheat. What is the probability that a preheat takes less than $12$ minutes?

**Step 1: name the variable and the model.** Let $X$ be the preheat time in minutes. The two ends are given, so $X \sim U[8, 22]$ and we want $P(X < 12)$.

**Step 2: write the pdf.** For $X \sim U[a, b]$ the pdf is $\dfrac{1}{b-a}$ on $[a, b]$. Here $b - a = 14$, so

$$f(x) = \frac{1}{14}, \qquad 8 \le x \le 22.$$

**Step 3: integrate over the part we want.** "Less than $12$" means from the left end $8$ up to $12$, since the density is $0$ below $8$:

$$P(X < 12) = \int_8^{12} \frac{1}{14}\,dx = \frac{12 - 8}{14} = \frac{4}{14} = \frac27.$$

**Step 4: check.** The piece has length $4$ out of a total length of $14$, which is a bit more than a quarter of the range, so a probability near $0.29$ is sensible.

---

:: role=check kp=continuous-uniform-modeling id=continuous-uniform-modeling-lesson-check-1a
? A webinar's questions segment lasts a uniformly random time between $5$ and $25$ minutes. Find the probability that it lasts less than $8$ minutes, as a fraction.

**Answer:** \frac{3}{20}

**Solution:**
**Step:** Let $X$ be the length in minutes, so $X \sim U[5, 25]$. For $X \sim U[a, b]$, $P(X < c) = \dfrac{c - a}{b - a}$ for $c$ inside $[a, b]$, and $b - a = 20$ here.
**Step:** The part below $8$ runs from $5$ to $8$, which has length $3$, so $P(X < 8) = \dfrac{3}{20}$.

---

:: role=check kp=continuous-uniform-modeling id=continuous-uniform-modeling-lesson-check-1b
? A light bulb's lifetime is uniformly distributed between $40$ and $100$ hours. Find the probability that a randomly chosen bulb lasts more than $85$ hours, as a fraction.

**Answer:** \frac{1}{4}

**Solution:**
**Step:** Let $X$ be the lifetime in hours, so $X \sim U[40, 100]$. For "more than $c$", $P(X > c) = \dfrac{b - c}{b - a}$: the length from $c$ to the right end over the total length $b - a = 60$.
**Step:** The part above $85$ runs from $85$ to $100$, which has length $15$, so $P(X > 85) = \dfrac{15}{60} = \dfrac14$.

---

## The mean of a uniform model
:: role=tutorial kp=continuous-uniform-modeling

A flat density is balanced at its middle, so the mean of $X \sim U[a, b]$ is the midpoint of the interval:

$$E[X] = \frac{a + b}{2}.$$

The next lesson derives this formula and the variance formula. For now, use it as a tool: it says that the long-run average of a uniform quantity is halfway between its smallest and largest values. The formula works with negative ends too: just add the two ends with their signs before halving.

---

## Example: an expected value in context
:: role=example kp=continuous-uniform-modeling id=continuous-uniform-modeling-sec2

A game drops a coin at a random spot along a rail. The spot's $x$-coordinate is uniformly distributed between $-4$ and $11$. What is the mean $x$-coordinate of the coin?

**Step 1: name the variable and the model.** Let $X$ be the $x$-coordinate. The ends of the rail give $X \sim U[-4, 11]$, and we want $E[X]$.

**Step 2: recall the formula.** For $X \sim U[a, b]$,

$$E[X] = \frac{a + b}{2}.$$

**Step 3: substitute, keeping the sign of the negative end.**

$$E[X] = \frac{-4 + 11}{2} = \frac{7}{2} = 3.5.$$

**Step 4: check.** The midpoint must lie between the ends, and it does: $3.5$ is between $-4$ and $11$. It is right of $0$ because the rail extends further to the right than to the left.

---

:: role=check kp=continuous-uniform-modeling id=continuous-uniform-modeling-lesson-check-2a
? The time a parcel takes to arrive is uniformly distributed between $12$ and $21$ hours. Find the mean arrival time, as a decimal.

**Answer:** 16.5
**Tolerance:** 0.0005

**Solution:**
**Step:** Let $X$ be the arrival time in hours, so $X \sim U[12, 21]$. The mean of a uniform variable is the midpoint, $E[X] = \dfrac{a + b}{2}$.
**Step:** $E[X] = \dfrac{12 + 21}{2} = \dfrac{33}{2} = 16.5$ hours, halfway between the two ends.

---

:: role=check kp=continuous-uniform-modeling id=continuous-uniform-modeling-lesson-check-2b
? A thermostat's error $T$ (in $^\circ$C) is uniformly distributed from $-9$ to $5$. Find $E[T]$.

**Answer:** -2

**Solution:**
**Step:** Here $T \sim U[-9, 5]$, and $E[T] = \dfrac{a + b}{2}$ is the midpoint of the two ends.
**Step:** $E[T] = \dfrac{-9 + 5}{2} = \dfrac{-4}{2} = -2$. The mean is negative because the interval reaches further below $0$ than above it.

---

## The variance of a uniform model
:: role=tutorial kp=continuous-uniform-modeling

The spread of a uniform variable depends only on how wide the interval is, not on where it sits. For $X \sim U[a, b]$,

$$\operatorname{Var}[X] = \frac{(b - a)^2}{12}, \qquad \sigma = \sqrt{\operatorname{Var}[X]}.$$

Two things to watch. First, the width $b - a$ is squared, so doubling the width makes the variance four times as large. Second, the units of the variance are the squared units of $X$ (minutes squared, hours squared); the standard deviation brings you back to the original unit.

---

## Example: a variance in context
:: role=example kp=continuous-uniform-modeling id=continuous-uniform-modeling-sec3

A train stays in a station for a uniformly random time between $2.5$ and $6.5$ minutes. What is the variance of the dwell time?

**Step 1: name the variable and the model.** Let $X$ be the dwell time in minutes. Then $X \sim U[2.5, 6.5]$ and we want $\operatorname{Var}[X]$.

**Step 2: recall the formula.** For $X \sim U[a, b]$,

$$\operatorname{Var}[X] = \frac{(b - a)^2}{12}.$$

**Step 3: find the width first, then square it.** The width is $6.5 - 2.5 = 4$, so

$$\operatorname{Var}[X] = \frac{4^2}{12} = \frac{16}{12} = \frac43.$$

**Step 4: state the unit.** The variance is $\dfrac43$ minutes squared, about $1.33$. The standard deviation is $\sqrt{4/3} \approx 1.15$ minutes, a reasonable spread for times that sit within a $4$-minute window.

---

:: role=check kp=continuous-uniform-modeling id=continuous-uniform-modeling-lesson-check-3a
? A bus's delay is uniformly distributed between $0$ and $6$ minutes. Find the variance of the delay.

**Answer:** 3

**Solution:**
**Step:** The delay $X \sim U[0, 6]$, and $\operatorname{Var}[X] = \dfrac{(b - a)^2}{12}$ depends on the width $b - a = 6$.
**Step:** $\operatorname{Var}[X] = \dfrac{6^2}{12} = \dfrac{36}{12} = 3$ minutes squared.

---

:: role=check kp=continuous-uniform-modeling id=continuous-uniform-modeling-lesson-check-3b
? A visit to a gallery lasts a uniformly random time between $1$ and $8$ hours. Find the variance of the visit time, as a fraction.

**Answer:** \frac{49}{12}

**Solution:**
**Step:** Let $X$ be the visit time in hours, so $X \sim U[1, 8]$. Then $\operatorname{Var}[X] = \dfrac{(b - a)^2}{12}$ with width $b - a = 7$.
**Step:** $\operatorname{Var}[X] = \dfrac{7^2}{12} = \dfrac{49}{12}$ hours squared, about $4.08$.

---

# Lesson: recap
:: id=continuous-uniform-modeling-recap minutes=3 title="Recap: modeling with continuous uniform distributions"

## Modeling with $U[a, b]$
:: role=tutorial kp=continuous-uniform-modeling

- Name $X$ with its unit, read the smallest value $a$ and largest value $b$ from the story, and write $X \sim U[a, b]$.
- Probability: length of the piece over $b - a$, clipping any piece that sticks out of $[a, b]$.
- Mean: $E[X] = \dfrac{a + b}{2}$, the midpoint. Variance: $\operatorname{Var}[X] = \dfrac{(b - a)^2}{12}$, in squared units.

Example: a delay uniform on $[2, 8]$ minutes has $P(X > 6) = \dfrac26 = \dfrac13$, $E[X] = 5$ and $\operatorname{Var}[X] = \dfrac{36}{12} = 3$.
