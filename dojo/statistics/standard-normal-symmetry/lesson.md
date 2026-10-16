---
topic: standard-normal-symmetry
title: Symmetry of the standard normal distribution
order: 271
kps:
  - key: standard-normal-symmetry
    title: "Using symmetry to get Φ(−z) and probabilities with negative z from a table of positive z (or the reverse)"
    prerequisites: [standard-normal/standard-normal]
---

# Lesson: full
:: id=standard-normal-symmetry-lesson minutes=18 title="Symmetry of the standard normal distribution"

## Two tails that match
:: role=tutorial kp=standard-normal-symmetry

Printed tables of $\Phi(z)$ often show only one half of the curve: only positive $z$, or only negative $z$. The bell curve has a mirror line at $z = 0$, so the half you are missing is already in the table, flipped. This lesson shows how to flip it back.

Pick a number $a > 0$. The area to the left of $-a$ and the area to the right of $a$ are mirror images, so they are equal:

![Bell curve with both tails shaded: the area left of -a and the area right of a are equal](https://posh-nightingale-269.convex.site/dojo/figures/1f4280eb6cfd8940.svg)

$$P(Z < -a) = P(Z > a).$$

The same mirror argument works for the other pair of regions. The area to the right of $-a$ is the mirror image of the area to the left of $a$, and the second one is just $\Phi(a)$:

$$P(Z > -a) = P(Z < a) = \Phi(a).$$

Remember the direction of the flip: **a minus sign and a flipped inequality go together.** "Greater than $-a$" becomes "less than $a$".

---

## Example: an upper tail from a negative cut-off
:: role=example kp=standard-normal-symmetry id=standard-normal-symmetry-sec1

For $Z \sim N(0, 1)$, find $P(Z > -0.68)$. The table below shows only positive $z$.

| $z$ | 0.07 | 0.08 | 0.09 |
|---|---|---|---|
| $0.5$ | 0.7157 | 0.7190 | 0.7224 |
| $0.6$ | 0.7486 | 0.7517 | 0.7549 |
| $0.7$ | 0.7794 | 0.7823 | 0.7852 |

**Step 1: recall the rule.** For $a > 0$, flipping the picture in the mirror line gives

$$P(Z > -a) = P(Z < a) = \Phi(a).$$

**Step 2: match it to the question.** We want $P(Z > -0.68)$, so $a = 0.68$. The question asks for everything to the right of $-0.68$, which is most of the curve, so we expect a number well above $0.5$.

**Step 3: flip.** By symmetry $P(Z > -0.68) = P(Z < 0.68) = \Phi(0.68)$.

**Step 4: read the table.** Row $0.6$ and column $0.08$ give $\Phi(0.68) = 0.7517$.

$$P(Z > -0.68) = 0.7517.$$

**Step 5: check.** The answer is above $0.5$, as expected for the area to the right of a point left of the middle.

---

:: role=check kp=standard-normal-symmetry id=standard-normal-symmetry-lesson-check-1a
? For $Z \sim N(0, 1)$, find $P(Z > -0.29)$, using the table below.

| $z$ | 0.07 | 0.08 | 0.09 |
|---|---|---|---|
| $0.1$ | 0.5675 | 0.5714 | 0.5753 |
| $0.2$ | 0.6064 | 0.6103 | 0.6141 |
| $0.3$ | 0.6443 | 0.6480 | 0.6517 |

**Answer:** 0.6141
**Tolerance:** 0.00005

**Solution:**
**Step:** For $a > 0$, symmetry gives $P(Z > -a) = P(Z < a) = \Phi(a)$. Here $a = 0.29$, so the answer is $\Phi(0.29)$.
**Step:** Row $0.2$ and column $0.09$ give $\Phi(0.29) = 0.6141$. Check: the area to the right of a point just left of the middle is a bit more than half.

---

:: role=check kp=standard-normal-symmetry id=standard-normal-symmetry-lesson-check-1b
? For $Z \sim N(0, 1)$, find $P(Z \ge -1.56)$, using the table below.

| $z$ | 0.05 | 0.06 | 0.07 |
|---|---|---|---|
| $1.4$ | 0.9265 | 0.9279 | 0.9292 |
| $1.5$ | 0.9394 | 0.9406 | 0.9418 |
| $1.6$ | 0.9505 | 0.9515 | 0.9525 |

**Answer:** 0.9406
**Tolerance:** 0.00005

**Solution:**
**Step:** $Z$ is continuous, so $P(Z \ge -1.56) = P(Z > -1.56)$. Symmetry then gives $P(Z > -a) = \Phi(a)$ with $a = 1.56$.
**Step:** Row $1.5$ and column $0.06$ give $\Phi(1.56) = 0.9406$. Check: $-1.56$ is far to the left, so nearly all of the area lies to its right.

---

## Turning the complement around
:: role=tutorial kp=standard-normal-symmetry

Sometimes the cut-off is negative and the question asks for the **lower** tail, $P(Z < -a)$. The table lists only positive $z$, so you cannot read $\Phi(-a)$ straight away. First flip the tail to the right-hand side, then use the complement rule from the last lesson:

$$P(Z < -a) = P(Z > a) = 1 - \Phi(a).$$

The mirror also works in the other direction. If the table lists only negative $z$ and you want $\Phi(a)$ for a positive $a$, flip it the other way:

$$\Phi(a) = P(Z < a) = P(Z > -a) = 1 - \Phi(-a).$$

In both cases you end up reading the value your table does have, and taking "one minus" it.

---

## Example: a lower tail with a negative cut-off
:: role=example kp=standard-normal-symmetry id=standard-normal-symmetry-sec2

For $Z \sim N(0, 1)$, find $P(Z < -1.73)$. The table below shows only positive $z$.

| $z$ | 0.02 | 0.03 | 0.04 |
|---|---|---|---|
| $1.6$ | 0.9474 | 0.9484 | 0.9495 |
| $1.7$ | 0.9573 | 0.9582 | 0.9591 |
| $1.8$ | 0.9656 | 0.9664 | 0.9671 |

**Step 1: recall the rules.** For $a > 0$,

$$P(Z < -a) = P(Z > a) \quad\text{and}\quad P(Z > a) = 1 - \Phi(a).$$

**Step 2: flip the tail.** With $a = 1.73$, the area left of $-1.73$ equals the area right of $1.73$: $P(Z < -1.73) = P(Z > 1.73)$. We expect a very small number, since this is far out in a tail.

**Step 3: use the complement.** The table gives areas to the left, so $P(Z > 1.73) = 1 - \Phi(1.73)$.

**Step 4: read the table.** Row $1.7$ and column $0.03$ give $\Phi(1.73) = 0.9582$.

**Step 5: subtract.**

$$P(Z < -1.73) = 1 - 0.9582 = 0.0418.$$

**Step 6: check.** The answer is small and positive, matching the thin tail we pictured.

---

:: role=check kp=standard-normal-symmetry id=standard-normal-symmetry-lesson-check-2a
? For $Z \sim N(0, 1)$, find $P(Z < -1.17)$, using the table below.

| $z$ | 0.06 | 0.07 | 0.08 |
|---|---|---|---|
| $1.0$ | 0.8554 | 0.8577 | 0.8599 |
| $1.1$ | 0.8770 | 0.8790 | 0.8810 |
| $1.2$ | 0.8962 | 0.8980 | 0.8997 |

**Answer:** 0.1210
**Tolerance:** 0.00005

**Solution:**
**Step:** Flip the lower tail to the upper tail: $P(Z < -1.17) = P(Z > 1.17) = 1 - \Phi(1.17)$.
**Step:** Row $1.1$ and column $0.07$ give $\Phi(1.17) = 0.8790$, so the answer is $1 - 0.8790 = 0.1210$. Check: a small tail, as expected for $z$ this far left.

---

:: role=check kp=standard-normal-symmetry id=standard-normal-symmetry-lesson-check-2b
? For $Z \sim N(0, 1)$, find $P(Z < 1.86)$, using the table below. It shows only negative $z$.

| $z$ | 0.05 | 0.06 | 0.07 |
|---|---|---|---|
| $-1.9$ | 0.0256 | 0.0250 | 0.0244 |
| $-1.8$ | 0.0322 | 0.0314 | 0.0307 |
| $-1.7$ | 0.0401 | 0.0392 | 0.0384 |

**Answer:** 0.9686
**Tolerance:** 0.00005

**Solution:**
**Step:** The table has only negative $z$, so flip $\Phi(1.86)$ to the left half: $\Phi(1.86) = P(Z < 1.86) = P(Z > -1.86) = 1 - \Phi(-1.86)$.
**Step:** Row $-1.8$ and column $0.06$ give $\Phi(-1.86) = 0.0314$, so the answer is $1 - 0.0314 = 0.9686$. Check: $1.86$ is far right of the middle, so nearly all the area is to its left.

---

## A symmetric interval
:: role=tutorial kp=standard-normal-symmetry

For an interval with ends $a$ and $b$, recall $P(a < Z < b) = \Phi(b) - \Phi(a)$. When the table has only positive values, the end $a = -c$ is a problem, but the mirror rule solves it: $\Phi(-c) = 1 - \Phi(c)$. Substituting,

$$P(-c < Z < d) = \Phi(d) - \big(1 - \Phi(c)\big) = \Phi(d) + \Phi(c) - 1.$$

When the interval is **symmetric**, $d = c$, the two pieces are equal and

$$P(-c < Z < c) = 2\,\Phi(c) - 1.$$

---

## Example: a symmetric interval
:: role=example kp=standard-normal-symmetry id=standard-normal-symmetry-sec3

For $Z \sim N(0, 1)$, find $P(-0.88 < Z < 0.88)$. The table below shows only positive $z$.

| $z$ | 0.07 | 0.08 | 0.09 |
|---|---|---|---|
| $0.7$ | 0.7794 | 0.7823 | 0.7852 |
| $0.8$ | 0.8078 | 0.8106 | 0.8133 |
| $0.9$ | 0.8340 | 0.8365 | 0.8389 |

**Step 1: recall the rules.** An interval is $P(a < Z < b) = \Phi(b) - \Phi(a)$, and the mirror rule says $\Phi(-c) = 1 - \Phi(c)$.

**Step 2: set up.** Here $a = -0.88$ and $b = 0.88$, so $P = \Phi(0.88) - \Phi(-0.88)$.

**Step 3: find the missing value.** The table has no negative $z$, but symmetry gives $\Phi(-0.88) = 1 - \Phi(0.88)$. Row $0.8$ and column $0.08$ give $\Phi(0.88) = 0.8106$, so $\Phi(-0.88) = 1 - 0.8106 = 0.1894$.

**Step 4: subtract.**

$$P(-0.88 < Z < 0.88) = 0.8106 - 0.1894 = 0.6212.$$

**Step 5: check with the shortcut.** $2\Phi(0.88) - 1 = 2(0.8106) - 1 = 0.6212$, the same value, and below $1$ as it must be.

---

:: role=check kp=standard-normal-symmetry id=standard-normal-symmetry-lesson-check-3a
? For $Z \sim N(0, 1)$, find $P(-0.46 < Z < 0.46)$, using the table below.

| $z$ | 0.05 | 0.06 | 0.07 |
|---|---|---|---|
| $0.3$ | 0.6179 | 0.6217 | 0.6255 |
| $0.4$ | 0.6554 | 0.6591 | 0.6628 |
| $0.5$ | 0.6915 | 0.6950 | 0.6985 |

**Answer:** 0.3544
**Tolerance:** 0.0001

**Solution:**
**Step:** For a symmetric interval, $P(-c < Z < c) = 2\Phi(c) - 1$, because $\Phi(-c) = 1 - \Phi(c)$. Here $c = 0.46$.
**Step:** Row $0.4$ and column $0.06$ give $\Phi(0.46) = 0.6772$. Then $2(0.6772) - 1 = 0.3544$.

---

:: role=check kp=standard-normal-symmetry id=standard-normal-symmetry-lesson-check-3b
? For $Z \sim N(0, 1)$, find $P(-1.17 < Z < 0.29)$, using the tables below.

| $z$ | 0.06 | 0.07 | 0.08 |
|---|---|---|---|
| $1.0$ | 0.8554 | 0.8577 | 0.8599 |
| $1.1$ | 0.8770 | 0.8790 | 0.8810 |
| $1.2$ | 0.8962 | 0.8980 | 0.8997 |

| $z$ | 0.07 | 0.08 | 0.09 |
|---|---|---|---|
| $0.1$ | 0.5675 | 0.5714 | 0.5753 |
| $0.2$ | 0.6064 | 0.6103 | 0.6141 |
| $0.3$ | 0.6443 | 0.6480 | 0.6517 |

**Answer:** 0.4931
**Tolerance:** 0.0001

**Solution:**
**Step:** The ends are not symmetric, so use $P(-c < Z < d) = \Phi(d) + \Phi(c) - 1$ with $c = 1.17$ and $d = 0.29$. This comes from $\Phi(d) - \Phi(-c)$ and $\Phi(-c) = 1 - \Phi(c)$.
**Step:** The tables give $\Phi(0.29) = 0.6141$ and $\Phi(1.17) = 0.8790$, so the answer is $0.6141 + 0.8790 - 1 = 0.4931$.

---

# Lesson: recap
:: id=standard-normal-symmetry-recap minutes=3 title="Recap: symmetry of the standard normal distribution"

## Using the mirror line
:: role=tutorial kp=standard-normal-symmetry

- The curve is symmetric about $z = 0$, so for $a > 0$: $P(Z < -a) = P(Z > a)$ and $P(Z > -a) = P(Z < a) = \Phi(a)$.
- Therefore $\Phi(-a) = 1 - \Phi(a)$. Use it to get a negative-$z$ value from a positive-$z$ table, or the reverse.
- A symmetric interval is $P(-c < Z < c) = 2\Phi(c) - 1$. An uneven one is $P(-c < Z < d) = \Phi(d) + \Phi(c) - 1$.

Example: with $\Phi(0.74) = 0.7704$, $P(Z < -0.74) = 1 - 0.7704 = 0.2296$ and $P(-0.74 < Z < 0.74) = 2(0.7704) - 1 = 0.5408$.
