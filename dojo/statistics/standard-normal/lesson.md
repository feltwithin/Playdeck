---
topic: standard-normal
title: The standard normal distribution
order: 270
kps:
  - key: standard-normal
    title: "Probabilities for Z ~ N(0, 1) from the table of Φ: lower tails, upper tails and intervals"
    prerequisites: [continuous-cdf/continuous-cdf]
---

# Lesson: full
:: id=standard-normal-lesson minutes=20 title="The standard normal distribution"

## The bell curve and its areas
:: role=tutorial kp=standard-normal

The **standard normal** random variable is written $Z$, and we say $Z \sim N(0, 1)$. It is continuous and can take any real value. Its density $f(z)$ is the bell curve: tallest at $z = 0$, symmetric about the vertical axis, and falling toward $0$ in both tails. The total area under the curve is $1$.

As for every continuous variable, a probability is an **area under the density**. For example, $P(Z \le 1)$ is the area to the left of $z = 1$:

![Bell curve with the area to the left of z shaded](https://posh-nightingale-269.convex.site/dojo/figures/65f0700870b482f8.svg)

Two facts follow from the "probability = area" idea:

- $P(Z = c) = 0$ for any single value $c$, because a single point has no width and so no area.
- So $P(Z < c) = P(Z \le c)$, and $P(Z > c) = P(Z \ge c)$. Whether the end is included changes nothing.

---

## The function Φ and the table
:: role=tutorial kp=standard-normal

The area to the left of $z$ is so useful that it has its own name, the standard normal CDF:

$$\Phi(z) = P(Z \le z).$$

There is no simple formula for this area, so we read it from a table (or a calculator). A table lists $\Phi(z)$ with the first decimal of $z$ down the side and the second decimal across the top. To find $\Phi(0.47)$, go to the row $0.4$ and the column $0.07$:

| $z$ | 0.06 | 0.07 | 0.08 |
|---|---|---|---|
| $0.4$ | 0.6772 | 0.6808 | 0.6844 |
| $0.5$ | 0.7123 | 0.7157 | 0.7190 |

The entry is $\Phi(0.47) = 0.6808$. For a negative $z$, the row is still its first decimal and the column its second, so $-0.93$ sits in row $-0.9$, column $0.03$. By symmetry, $\Phi(0) = 0.5$.

---

## Example: a lower tail
:: role=example kp=standard-normal id=standard-normal-sec1

For $Z \sim N(0, 1)$, find $P(Z < -0.93)$. Part of the table is below.

| $z$ | 0.02 | 0.03 | 0.04 |
|---|---|---|---|
| $-1.0$ | 0.1539 | 0.1515 | 0.1492 |
| $-0.9$ | 0.1788 | 0.1762 | 0.1736 |
| $-0.8$ | 0.2061 | 0.2033 | 0.2005 |

**Step 1: recall what $\Phi$ means.** By definition, $\Phi(z) = P(Z \le z)$, the area to the left of $z$.

**Step 2: turn the question into $\Phi$.** $Z$ is continuous, so $P(Z < -0.93) = P(Z \le -0.93) = \Phi(-0.93)$.

**Step 3: read the table.** Take row $-0.9$ and column $0.03$. The entry is $0.1762$.

$$P(Z < -0.93) = \Phi(-0.93) = 0.1762.$$

**Step 4: check.** $-0.93$ is below the middle of the curve, so less than half the area lies to its left. $0.1762 < 0.5$, as expected.

---

:: role=check kp=standard-normal id=standard-normal-lesson-check-1a
? For $Z \sim N(0, 1)$, find $P(Z < 1.28)$, using the table below.

| $z$ | 0.07 | 0.08 | 0.09 |
|---|---|---|---|
| $1.1$ | 0.8790 | 0.8810 | 0.8830 |
| $1.2$ | 0.8980 | 0.8997 | 0.9015 |
| $1.3$ | 0.9147 | 0.9162 | 0.9177 |

**Answer:** 0.8997
**Tolerance:** 0.00005

**Solution:**
**Step:** The CDF is $\Phi(z) = P(Z \le z)$, the area to the left of $z$. Since $Z$ is continuous, $P(Z < 1.28) = \Phi(1.28)$.
**Step:** Row $1.2$ and column $0.08$ give $\Phi(1.28) = 0.8997$. Check: $1.28$ is above $0$, so more than half the area is to its left.

---

:: role=check kp=standard-normal id=standard-normal-lesson-check-1b
? For $Z \sim N(0, 1)$, find $P(Z \le -1.45)$, using the table below.

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $-1.5$ | 0.0618 | 0.0606 | 0.0594 |
| $-1.4$ | 0.0749 | 0.0735 | 0.0721 |
| $-1.3$ | 0.0901 | 0.0885 | 0.0869 |

**Answer:** 0.0735
**Tolerance:** 0.00005

**Solution:**
**Step:** By definition $\Phi(z) = P(Z \le z)$, so $P(Z \le -1.45) = \Phi(-1.45)$ directly.
**Step:** Row $-1.4$ and column $0.05$ give $0.0735$. Check: $-1.45$ is well below $0$, so a small area is to its left.

---

## An upper tail
:: role=tutorial kp=standard-normal

The table only ever gives the area to the **left**. For an upper tail $P(Z > a)$, use the fact that the total area is $1$: everything not to the left of $a$ is to its right.

![Bell curve with the area to the right of a shaded](https://posh-nightingale-269.convex.site/dojo/figures/554a40f99238faa8.svg)

$$P(Z > a) = 1 - P(Z \le a) = 1 - \Phi(a).$$

This holds for any $a$, positive or negative. Because $P(Z = a) = 0$, the same formula gives $P(Z \ge a)$.

---

## Example: an upper tail
:: role=example kp=standard-normal id=standard-normal-sec2

For $Z \sim N(0, 1)$, find $P(Z \ge -0.27)$. Part of the table is below.

| $z$ | 0.06 | 0.07 | 0.08 |
|---|---|---|---|
| $-0.3$ | 0.3594 | 0.3557 | 0.3520 |
| $-0.2$ | 0.3974 | 0.3936 | 0.3897 |
| $-0.1$ | 0.4364 | 0.4325 | 0.4286 |

**Step 1: recall the rule.** The table gives areas to the left, and the total area is $1$, so

$$P(Z > a) = 1 - \Phi(a).$$

**Step 2: apply it.** The end point does not matter for a continuous variable, so $P(Z \ge -0.27) = 1 - \Phi(-0.27)$.

**Step 3: read the table.** Row $-0.2$ and column $0.07$ give $\Phi(-0.27) = 0.3936$.

**Step 4: subtract.**

$$P(Z \ge -0.27) = 1 - 0.3936 = 0.6064.$$

**Step 5: check.** $-0.27$ is just left of the middle, so a little more than half the area is to its right. $0.6064$ fits.

---

:: role=check kp=standard-normal id=standard-normal-lesson-check-2a
? For $Z \sim N(0, 1)$, find $P(Z > 0.77)$, using the table below.

| $z$ | 0.06 | 0.07 | 0.08 |
|---|---|---|---|
| $0.6$ | 0.7454 | 0.7486 | 0.7517 |
| $0.7$ | 0.7764 | 0.7794 | 0.7823 |
| $0.8$ | 0.8051 | 0.8078 | 0.8106 |

**Answer:** 0.2206
**Tolerance:** 0.00005

**Solution:**
**Step:** The table gives areas to the left, so an upper tail is $P(Z > a) = 1 - \Phi(a)$. Here $a = 0.77$.
**Step:** Row $0.7$ and column $0.07$ give $\Phi(0.77) = 0.7794$.
**Step:** $P(Z > 0.77) = 1 - 0.7794 = 0.2206$. Check: $0.77$ is right of the middle, so less than half the area is to its right.

---

:: role=check kp=standard-normal id=standard-normal-lesson-check-2b
? For $Z \sim N(0, 1)$, find $P(Z \ge -1.19)$, using the table below.

| $z$ | 0.07 | 0.08 | 0.09 |
|---|---|---|---|
| $-1.2$ | 0.1020 | 0.1003 | 0.0985 |
| $-1.1$ | 0.1210 | 0.1190 | 0.1170 |
| $-1.0$ | 0.1423 | 0.1401 | 0.1379 |

**Answer:** 0.8830
**Tolerance:** 0.00005

**Solution:**
**Step:** For an upper tail, $P(Z \ge a) = 1 - \Phi(a)$, because the table gives the area to the left. Here $a = -1.19$.
**Step:** Row $-1.1$ and column $0.09$ give $\Phi(-1.19) = 0.1170$.
**Step:** $P(Z \ge -1.19) = 1 - 0.1170 = 0.8830$. Check: $-1.19$ is far left, so most of the area is to its right.

---

## An interval
:: role=tutorial kp=standard-normal

For an interval $P(a < Z < b)$, take the area to the left of $b$ and remove the part that is also to the left of $a$. What is left is the strip between them.

![Bell curve with the area between a and b shaded](https://posh-nightingale-269.convex.site/dojo/figures/c58ec823e0cd6e3d.svg)

$$P(a < Z < b) = \Phi(b) - \Phi(a).$$

Always subtract the **smaller** $\Phi$ (the one for $a$) from the larger. If you get a negative number, you have them the wrong way round.

---

## Example: an interval
:: role=example kp=standard-normal id=standard-normal-sec3

For $Z \sim N(0, 1)$, find $P(-0.78 < Z < 1.41)$. Parts of the table are below.

| $z$ | 0.07 | 0.08 | 0.09 |
|---|---|---|---|
| $-0.8$ | 0.1922 | 0.1894 | 0.1867 |
| $-0.7$ | 0.2206 | 0.2177 | 0.2148 |
| $-0.6$ | 0.2514 | 0.2483 | 0.2451 |

| $z$ | 0.00 | 0.01 | 0.02 |
|---|---|---|---|
| $1.3$ | 0.9032 | 0.9049 | 0.9066 |
| $1.4$ | 0.9192 | 0.9207 | 0.9222 |
| $1.5$ | 0.9332 | 0.9345 | 0.9357 |

**Step 1: recall the rule.** The area between two values is the area left of the right one minus the area left of the left one:

$$P(a < Z < b) = \Phi(b) - \Phi(a).$$

**Step 2: identify the ends.** $a = -0.78$ and $b = 1.41$, so $P(-0.78 < Z < 1.41) = \Phi(1.41) - \Phi(-0.78)$.

**Step 3: read both values.** Row $1.4$, column $0.01$ gives $\Phi(1.41) = 0.9207$. Row $-0.7$, column $0.08$ gives $\Phi(-0.78) = 0.2177$.

**Step 4: subtract.**

$$P(-0.78 < Z < 1.41) = 0.9207 - 0.2177 = 0.7030.$$

**Step 5: check.** The strip runs from just left of the middle to well right of it, so it covers most of the curve. $0.7030$ is a sensible share.

---

:: role=check kp=standard-normal id=standard-normal-lesson-check-3a
? For $Z \sim N(0, 1)$, find $P(0.25 < Z < 1.43)$, using the tables below.

| $z$ | 0.04 | 0.05 | 0.06 |
|---|---|---|---|
| $0.1$ | 0.5557 | 0.5596 | 0.5636 |
| $0.2$ | 0.5948 | 0.5987 | 0.6026 |
| $0.3$ | 0.6331 | 0.6368 | 0.6406 |

| $z$ | 0.02 | 0.03 | 0.04 |
|---|---|---|---|
| $1.3$ | 0.9066 | 0.9082 | 0.9099 |
| $1.4$ | 0.9222 | 0.9236 | 0.9251 |
| $1.5$ | 0.9357 | 0.9370 | 0.9382 |

**Answer:** 0.3249
**Tolerance:** 0.0001

**Solution:**
**Step:** For an interval, $P(a < Z < b) = \Phi(b) - \Phi(a)$, the area left of $b$ minus the area left of $a$. Here $a = 0.25$ and $b = 1.43$.
**Step:** From the tables, $\Phi(1.43) = 0.9236$ (row $1.4$, column $0.03$) and $\Phi(0.25) = 0.5987$ (row $0.2$, column $0.05$).
**Step:** $P(0.25 < Z < 1.43) = 0.9236 - 0.5987 = 0.3249$. Check: the answer is positive and below $1$.

---

:: role=check kp=standard-normal id=standard-normal-lesson-check-3b
? For $Z \sim N(0, 1)$, find $P(-1.62 < Z < -0.58)$, using the tables below.

| $z$ | 0.01 | 0.02 | 0.03 |
|---|---|---|---|
| $-1.7$ | 0.0436 | 0.0427 | 0.0418 |
| $-1.6$ | 0.0537 | 0.0526 | 0.0516 |
| $-1.5$ | 0.0655 | 0.0643 | 0.0630 |

| $z$ | 0.07 | 0.08 | 0.09 |
|---|---|---|---|
| $-0.6$ | 0.2514 | 0.2483 | 0.2451 |
| $-0.5$ | 0.2843 | 0.2810 | 0.2776 |
| $-0.4$ | 0.3192 | 0.3156 | 0.3121 |

**Answer:** 0.2284
**Tolerance:** 0.0001

**Solution:**
**Step:** The area between two values is $P(a < Z < b) = \Phi(b) - \Phi(a)$. Here $a = -1.62$ and $b = -0.58$, both negative, and that changes nothing in the rule.
**Step:** Row $-0.5$, column $0.08$ gives $\Phi(-0.58) = 0.2810$. Row $-1.6$, column $0.02$ gives $\Phi(-1.62) = 0.0526$.
**Step:** $P(-1.62 < Z < -0.58) = 0.2810 - 0.0526 = 0.2284$. Check: $-0.58$ is the larger end, so its $\Phi$ comes first and the answer is positive.

---

# Lesson: recap
:: id=standard-normal-recap minutes=3 title="Recap: the standard normal distribution"

## Probabilities for $Z \sim N(0, 1)$
:: role=tutorial kp=standard-normal

- $\Phi(z) = P(Z \le z)$ is the area to the **left** of $z$, read from the table: first decimal down the side, second decimal across the top.
- $P(Z = c) = 0$, so strict and non-strict inequalities give the same probability.
- Lower tail: $P(Z < a) = \Phi(a)$. Upper tail: $P(Z > a) = 1 - \Phi(a)$. Interval: $P(a < Z < b) = \Phi(b) - \Phi(a)$.

Example: $P(Z > 0.47) = 1 - 0.6808 = 0.3192$, and $P(0.47 < Z < 0.58) = 0.7190 - 0.6808 = 0.0382$.
