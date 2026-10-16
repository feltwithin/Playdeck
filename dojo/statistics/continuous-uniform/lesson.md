---
topic: continuous-uniform
title: The continuous uniform distribution
order: 260
kps:
  - key: continuous-uniform
    title: "The continuous uniform distribution: pdf and probabilities by length"
    prerequisites: [continuous-cdf/continuous-cdf]
---

# Lesson: full
:: id=continuous-uniform-lesson minutes=14 title="The continuous uniform distribution"

## A flat density
:: role=tutorial kp=continuous-uniform

Some quantities have no favourite value: a random number drawn "anywhere between $a$ and $b$", a timing offset that can land anywhere in a window, a voltage that is equally likely to sit at any point of a range. When every value of a continuous random variable $X$ is equally likely on an interval $[a, b]$, we say $X$ has a **continuous uniform distribution** and write

$$X \sim U[a, b].$$

Equally likely means the density does not change, so the pdf is a flat line over the interval:

$$f(x) = \begin{cases} \dfrac{1}{b - a}, & a \le x \le b,\\[6pt] 0, & \text{otherwise.}\end{cases}$$

Why the height $\dfrac{1}{b-a}$? The area under any pdf must be $1$. Here the area is a rectangle with width $b - a$, so its height has to be $1$ divided by that width:

$$\int_a^b \frac{1}{b-a}\,dx = \frac{b-a}{b-a} = 1.$$

To find a probability we integrate the pdf over the part of the interval we care about. Because the pdf is constant, that integral is just the constant times the length:

$$P(c \le X \le d) = \int_c^d \frac{1}{b-a}\,dx = \frac{d - c}{b - a}.$$

In words: **the probability is the length of the piece you want divided by the length of the whole interval.** The density is flat, so longer pieces are proportionally more likely.

---

## Example: a "less than" probability
:: role=example kp=continuous-uniform id=continuous-uniform-sec1

A sensor reading $X$ (in volts) is uniformly distributed on $[2, 10]$. Find $P(X \le 5)$.

**Step 1: recall the model.** For $X \sim U[a, b]$ the pdf is $\dfrac{1}{b-a}$ on $[a, b]$ and $0$ elsewhere. Here $a = 2$ and $b = 10$, so the interval has length $10 - 2 = 8$ and the pdf is

$$f(x) = \frac18, \qquad 2 \le x \le 10.$$

**Step 2: turn "less than 5" into an interval inside the support.** The density is $0$ below $2$, so no probability sits there. Only the part from $2$ up to $5$ counts:

$$P(X \le 5) = P(2 \le X \le 5).$$

**Step 3: integrate the flat pdf over that piece.**

$$P(2 \le X \le 5) = \int_2^5 \frac18\,dx = \frac{5 - 2}{8} = \frac38.$$

**Step 4: check.** This is the length of the piece ($3$) over the length of the whole interval ($8$). Five is a little before the middle of $[2, 10]$ (the middle is $6$), so a probability a bit under $\tfrac12$ makes sense.

---

:: role=check kp=continuous-uniform id=continuous-uniform-lesson-check-1a
? $X$ is uniformly distributed on $[-6, 2]$. Find $P(X < -1)$.

**Answer:** \frac{5}{8}

**Solution:**
**Step:** For $X \sim U[a, b]$, $P(X \le c) = \dfrac{c - a}{b - a}$ for $c$ inside $[a, b]$: the length of the part below $c$ over the total length. Here $a = -6$, $b = 2$, so the total length is $8$.
**Step:** The part of the interval below $-1$ runs from $-6$ to $-1$, which has length $-1 - (-6) = 5$. So $P(X < -1) = \dfrac58$. A single point has no probability, so $<$ and $\le$ give the same answer.

---

:: role=check kp=continuous-uniform id=continuous-uniform-lesson-check-1b
? $X$ is uniformly distributed on $[2, 11]$. Find $P(X \le 5)$, as a fraction.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** The pdf is $\dfrac{1}{b-a} = \dfrac19$ on $[2, 11]$, so $P(X \le 5) = \displaystyle\int_2^5 \frac19\,dx$, the integral of a constant over the piece from the left end up to $5$.
**Step:** That equals $\dfrac{5 - 2}{9} = \dfrac39 = \dfrac13$. We can also read it as length of piece over length of interval: $3$ out of $9$.

---

## Any interval inside the support
:: role=tutorial kp=continuous-uniform

A probability does not have to start at the left end. For two numbers $c < d$ inside $[a, b]$ the same integral works:

$$P(c \le X \le d) = \int_c^d \frac{1}{b-a}\,dx = \frac{d - c}{b - a}.$$

Two things are worth keeping in mind:

- A continuous variable has no probability at a single point, so $P(c < X < d)$, $P(c \le X \le d)$ and the half-open versions are all equal.
- If the interval you are asked about sticks out past $a$ or $b$, only the overlap with $[a, b]$ carries probability, because the pdf is $0$ outside it.

---

## Example: a probability over an interval
:: role=example kp=continuous-uniform id=continuous-uniform-sec2

A clock offset $X$ (in ms) is uniformly distributed on $[-3, 5]$. Find $P(-1 < X < 2)$.

**Step 1: recall the model.** For $X \sim U[a, b]$, $P(c < X < d) = \dfrac{d - c}{b - a}$ when $[c, d]$ lies inside $[a, b]$. Here $a = -3$ and $b = 5$, so the pdf is $\dfrac{1}{5 - (-3)} = \dfrac18$ on $[-3, 5]$.

**Step 2: check that the interval sits inside the support.** The interval $(-1, 2)$ lies within $[-3, 5]$, so we can integrate it directly.

**Step 3: integrate the flat pdf.**

$$P(-1 < X < 2) = \int_{-1}^{2} \frac18\,dx = \frac{2 - (-1)}{8} = \frac38.$$

**Step 4: check.** The piece has length $3$ and the whole interval has length $8$. Watch the negative endpoint: the length of $(-1, 2)$ is $2 - (-1) = 3$, not $2 - 1$.

---

:: role=check kp=continuous-uniform id=continuous-uniform-lesson-check-2a
? $X$ is uniformly distributed on $[0, 12]$. Find $P(5 < X < 8)$.

**Answer:** \frac{1}{4}

**Solution:**
**Step:** For $X \sim U[a, b]$, $P(c < X < d) = \dfrac{d - c}{b - a}$. The interval $(5, 8)$ lies inside $[0, 12]$, so no clipping is needed.
**Step:** The piece has length $8 - 5 = 3$ and the whole interval has length $12 - 0 = 12$, so $P(5 < X < 8) = \dfrac{3}{12} = \dfrac14$.

---

:: role=check kp=continuous-uniform id=continuous-uniform-lesson-check-2b
? $W$ is uniformly distributed on $[-4, 5]$. Find $P(-2 \le W \le 1)$, as a fraction.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** The rule is $P(c \le W \le d) = \dfrac{d - c}{b - a}$. The interval $[-2, 1]$ lies inside $[-4, 5]$, whose length is $5 - (-4) = 9$.
**Step:** The piece has length $1 - (-2) = 3$, so the probability is $\dfrac39 = \dfrac13$.

---

## Tails on the right, and the complement
:: role=tutorial kp=continuous-uniform

A "greater than" question works like a "less than" one, from the other end. The piece we want runs from the cut-off $c$ up to the right end $b$:

$$P(X \ge c) = \int_c^b \frac{1}{b-a}\,dx = \frac{b - c}{b - a}.$$

There is also a shortcut. The two sides of a cut-off together make everything, so $P(X \ge c) = 1 - P(X \le c)$. Use whichever side is shorter, then check that the two probabilities add to $1$.

---

## Example: a "greater than" probability
:: role=example kp=continuous-uniform id=continuous-uniform-sec3

A waiting time $Y$ (in minutes) is uniformly distributed on $[4, 24]$. Find $P(Y \ge 15)$.

**Step 1: recall the model.** For $Y \sim U[a, b]$ the pdf is $\dfrac{1}{b-a}$ on $[a, b]$. Here the interval has length $24 - 4 = 20$, so $f(y) = \dfrac{1}{20}$ for $4 \le y \le 24$.

**Step 2: turn "at least 15" into an interval inside the support.** The density is $0$ above $24$, so only the stretch from $15$ up to $24$ counts:

$$P(Y \ge 15) = P(15 \le Y \le 24).$$

**Step 3: integrate.**

$$P(15 \le Y \le 24) = \int_{15}^{24} \frac{1}{20}\,dy = \frac{24 - 15}{20} = \frac{9}{20}.$$

**Step 4: check with the complement.** The other side is $P(Y < 15) = \dfrac{15 - 4}{20} = \dfrac{11}{20}$, and $\dfrac{9}{20} + \dfrac{11}{20} = 1$ as it should.

---

:: role=check kp=continuous-uniform id=continuous-uniform-lesson-check-3a
? $Y$ is uniformly distributed on $[2, 12]$. Find $P(Y > 9)$.

**Answer:** \frac{3}{10}

**Solution:**
**Step:** For $Y \sim U[a, b]$, $P(Y \ge c) = \dfrac{b - c}{b - a}$: the length from the cut-off to the right end, over the total length. Here the total length is $12 - 2 = 10$.
**Step:** The piece from $9$ to $12$ has length $3$, so $P(Y > 9) = \dfrac{3}{10}$.

---

:: role=check kp=continuous-uniform id=continuous-uniform-lesson-check-3b
? $Y$ is uniformly distributed on $[-8, -2]$. Find $P(Y > -3)$, as a fraction.

**Answer:** \frac{1}{6}

**Solution:**
**Step:** The rule is $P(Y \ge c) = \dfrac{b - c}{b - a}$. Here $a = -8$, $b = -2$, so the total length is $-2 - (-8) = 6$.
**Step:** The piece from $-3$ to $-2$ has length $-2 - (-3) = 1$, so $P(Y > -3) = \dfrac16$. Negative endpoints change nothing: only the lengths matter.

---

# Lesson: recap
:: id=continuous-uniform-recap minutes=3 title="Recap: the continuous uniform distribution"

## The continuous uniform distribution
:: role=tutorial kp=continuous-uniform

- $X \sim U[a, b]$ has pdf $f(x) = \dfrac{1}{b-a}$ on $[a, b]$ and $0$ elsewhere.
- $P(c \le X \le d) = \dfrac{d - c}{b - a}$: length of the piece over length of the interval. Strict or non-strict inequalities give the same answer.
- Less than $c$: $\dfrac{c - a}{b - a}$. Greater than $c$: $\dfrac{b - c}{b - a}$. Clip any piece that sticks out of $[a, b]$.

Example: $X \sim U[0, 20]$ gives $P(6 < X < 15) = \dfrac{9}{20}$ and $P(X > 15) = \dfrac{5}{20} = \dfrac14$.
