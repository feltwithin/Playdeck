---
topic: continuity-correction
title: Continuity correction
order: 280
kps:
  - key: continuity-correction
    title: "Continuity correction: replacing integer-valued X by a continuous Y, for a single value, an interval and a one-sided range"
    prerequisites: [discrete-cdf/cdf]
---

# Lesson: full
:: id=continuity-correction-lesson minutes=15 title="Continuity correction"

## Why a discrete variable needs a correction
:: role=tutorial kp=continuity-correction

Sometimes a discrete random variable $X$ is awkward to work with, and we would like to use a continuous random variable $Y$ in its place. Later in this unit $Y$ will be a normal variable. The catch is that the two variables live on different kinds of number lines:

- $X$ takes only whole-number values $\dots, 0, 1, 2, 3, \dots$ and each value has its own positive probability.
- $Y$ can take every value in an interval, and any single value has probability $0$.

So we cannot just write $P(Y = 2)$ to stand in for $P(X = 2)$: it would be $0$. Instead, we let the whole stretch of the number line that "rounds to $2$" stand for the value $2$. A number rounds to $2$ when it lies from $1.5$ up to $2.5$, so

$$P(X = 2) \approx P(1.5 \le Y \le 2.5).$$

For a continuous $Y$ it makes no difference whether the endpoints are included, so we are free to write $\le$ on both sides.

Think of a histogram of $X$: the bar for the value $2$ is centred at $2$ and is $1$ wide, so it runs from $1.5$ to $2.5$. The idea is to take every integer and give it **a radius of $0.5$** on each side. This adjustment is called the **continuity correction**:

$$P(X = k) \approx P(k - 0.5 \le Y \le k + 0.5).$$

---

## Example: a single value
:: role=example kp=continuity-correction id=continuity-correction-sec1

The integer-valued variable $X$ is approximated by the continuous variable $Y$. Apply a continuity correction so that $P(X = -3) \approx P(a \le Y \le b)$. Find $a$ and $b$.

**Step 1: recall the rule.** A single whole number $k$ is replaced by the interval of radius $0.5$ around it:

$$P(X = k) \approx P(k - 0.5 \le Y \le k + 0.5).$$

**Step 2: substitute $k = -3$.**

$$a = -3 - 0.5 = -3.5, \qquad b = -3 + 0.5 = -2.5.$$

**Step 3: write it out and check.**

$$P(X = -3) \approx P(-3.5 \le Y \le -2.5).$$

Check: $-3$ sits exactly in the middle of $-3.5$ and $-2.5$, and the interval is $1$ wide, as a bar of the histogram should be. Be careful with negatives: $-3.5$ is *below* $-3$, so it is the left end.

---

:: role=check kp=continuity-correction id=continuity-correction-lesson-check-1a
? The integer-valued variable $X$ is approximated by the continuous variable $Y$. Apply a continuity correction so that $P(X = 11) \approx P(a \le Y \le b)$. Find $a$ and $b$.

**Input:** $a$:
**Answer:** 10.5
**Input:** $b$:
**Answer:** 11.5

**Solution:**
**Step:** The rule for a single value is $P(X = k) \approx P(k - 0.5 \le Y \le k + 0.5)$. Here $k = 11$.
**Step:** The left end is $11 - 0.5 = 10.5$ and the right end is $11 + 0.5 = 11.5$, so $P(X = 11) \approx P(10.5 \le Y \le 11.5)$.

---

:: role=check kp=continuity-correction id=continuity-correction-lesson-check-1b
? The integer-valued variable $X$ is approximated by the continuous variable $Y$. Apply a continuity correction so that $P(X = -6) \approx P(a \le Y \le b)$. Find $a$ and $b$.

**Input:** $a$:
**Answer:** -6.5
**Input:** $b$:
**Answer:** -5.5

**Solution:**
**Step:** The rule is $P(X = k) \approx P(k - 0.5 \le Y \le k + 0.5)$, with $k = -6$.
**Step:** Left end: $-6 - 0.5 = -6.5$. Right end: $-6 + 0.5 = -5.5$. So $P(X = -6) \approx P(-6.5 \le Y \le -5.5)$.
**Step:** Check: $-6$ lies between $-6.5$ and $-5.5$, and the width is $1$.

---

## A whole range of values
:: role=tutorial kp=continuity-correction

Now take a range such as $3 \le X \le 5$. It contains the three values $3$, $4$ and $5$, and each one gets its own interval of radius $0.5$:

$$[2.5, 3.5], \quad [3.5, 4.5], \quad [4.5, 5.5].$$

These pieces sit side by side, so together they form one interval from $2.5$ to $5.5$. In other words, **extend each end of the range outward by $0.5$**:

$$P(3 \le X \le 5) \approx P(2.5 \le Y \le 5.5).$$

This only works when the ends are *included* (a $\le$ sign). If the sign is strict, first rewrite the range with $\le$ using whole numbers:

- $X > m$ means $X \ge m + 1$, since the next whole number above $m$ is $m + 1$.
- $X < n$ means $X \le n - 1$.

The order is: **(1) rewrite with $\le$ on whole numbers, (2) extend each end by $0.5$.** Skipping step 1 is the most common slip.

---

## Example: an interval with strict signs
:: role=example kp=continuity-correction id=continuity-correction-sec2

The integer-valued variable $X$ is approximated by the continuous variable $Y$. Apply a continuity correction so that $P(2 < X < 8) \approx P(a \le Y \le b)$. Find $a$ and $b$.

**Step 1: remove the strict signs.** The whole numbers strictly between $2$ and $8$ are $3, 4, 5, 6, 7$, so

$$P(2 < X < 8) = P(3 \le X \le 7).$$

**Step 2: extend both ends by $0.5$.** The lowest value $3$ gives a left end of $3 - 0.5 = 2.5$, and the highest value $7$ gives a right end of $7 + 0.5 = 7.5$.

$$P(3 \le X \le 7) \approx P(2.5 \le Y \le 7.5).$$

**Step 3: read off the answer.** $a = 2.5$ and $b = 7.5$.

**Step 4: check.** There are $5$ whole numbers in the range and the interval is $7.5 - 2.5 = 5$ wide: one unit of width per value.

---

:: role=check kp=continuity-correction id=continuity-correction-lesson-check-2a
? The integer-valued variable $X$ is approximated by the continuous variable $Y$. Apply a continuity correction so that $P(4 \le X \le 9) \approx P(a \le Y \le b)$. Find $a$ and $b$.

**Input:** $a$:
**Answer:** 3.5
**Input:** $b$:
**Answer:** 9.5

**Solution:**
**Step:** Both ends are included ($\le$), so extend each end outward by $0.5$: the lowest value is $4$ and the highest is $9$.
**Step:** $a = 4 - 0.5 = 3.5$ and $b = 9 + 0.5 = 9.5$, so $P(4 \le X \le 9) \approx P(3.5 \le Y \le 9.5)$.
**Step:** Check: the range has $6$ whole numbers ($4$ to $9$) and the interval is $9.5 - 3.5 = 6$ wide.

---

:: role=check kp=continuity-correction id=continuity-correction-lesson-check-2b
? The integer-valued variable $X$ is approximated by the continuous variable $Y$. Apply a continuity correction so that $P(-3 < X < 2) \approx P(a \le Y \le b)$. Find $a$ and $b$.

**Input:** $a$:
**Answer:** -2.5
**Input:** $b$:
**Answer:** 1.5

**Solution:**
**Step:** The strict signs must go first. The whole numbers strictly between $-3$ and $2$ are $-2, -1, 0, 1$, so $P(-3 < X < 2) = P(-2 \le X \le 1)$.
**Step:** Now extend each end by $0.5$: $a = -2 - 0.5 = -2.5$ and $b = 1 + 0.5 = 1.5$.
**Step:** Check: there are $4$ values and the interval has width $1.5 - (-2.5) = 4$.

---

## One-sided ranges
:: role=tutorial kp=continuity-correction

A range with only one end, such as $X > 5$, works the same way. Rewrite it with a $\ge$ or $\le$ on a whole number, then move the one boundary by $0.5$ **away from the values you keep**, so that the whole bar of the boundary value is included:

| Discrete event | Rewritten | Continuous approximation |
|---|---|---|
| $X \ge k$ | $X \ge k$ | $Y \ge k - 0.5$ |
| $X > k$ | $X \ge k + 1$ | $Y \ge k + 0.5$ |
| $X \le k$ | $X \le k$ | $Y \le k + 0.5$ |
| $X < k$ | $X \le k - 1$ | $Y \le k - 0.5$ |

You do not need to memorise the table. For $X \ge 6$ the lowest value kept is $6$, whose bar begins at $5.5$, so the boundary is $5.5$. For $X \le 6$ the highest value kept is $6$, whose bar ends at $6.5$.

---

## Example: a one-sided range
:: role=example kp=continuity-correction id=continuity-correction-sec3

The integer-valued variable $X$ is approximated by the continuous variable $Y$. Apply a continuity correction so that $P(X < 4) \approx P(Y \le a)$. Find $a$.

**Step 1: remove the strict sign.** The whole numbers below $4$ are $\dots, 1, 2, 3$, so $P(X < 4) = P(X \le 3)$.

**Step 2: find where the last kept value ends.** The highest value kept is $3$, and its bar runs from $2.5$ to $3.5$. To keep the whole bar, the boundary goes at the right end of it:

$$P(X \le 3) \approx P(Y \le 3 + 0.5) = P(Y \le 3.5).$$

**Step 3: read off the answer.** $a = 3.5$.

**Step 4: check.** The boundary $3.5$ lies between $3$ (kept) and $4$ (not kept): halfway between the last value we want and the first one we don't.

---

:: role=check kp=continuity-correction id=continuity-correction-lesson-check-3a
? The integer-valued variable $X$ is approximated by the continuous variable $Y$. Apply a continuity correction so that $P(X \ge 15) \approx P(Y \ge a)$. Find $a$.

**Input:** $a$:
**Answer:** 14.5

**Solution:**
**Step:** For "$X \ge k$" the lowest value kept is $k = 15$, and its bar starts $0.5$ to the left, so the boundary is $15 - 0.5$.
**Step:** $P(X \ge 15) \approx P(Y \ge 14.5)$, so $a = 14.5$. Check: $14.5$ lies halfway between $14$ (not kept) and $15$ (kept).

---

:: role=check kp=continuity-correction id=continuity-correction-lesson-check-3b
? The integer-valued variable $X$ is approximated by the continuous variable $Y$. Apply a continuity correction so that $P(X > -2) \approx P(Y \ge a)$. Find $a$.

**Input:** $a$:
**Answer:** -1.5

**Solution:**
**Step:** Remove the strict sign first: the whole numbers above $-2$ are $-1, 0, 1, \dots$, so $P(X > -2) = P(X \ge -1)$.
**Step:** The lowest value kept is $-1$, and its bar starts at $-1 - 0.5 = -1.5$. So $P(X \ge -1) \approx P(Y \ge -1.5)$ and $a = -1.5$.
**Step:** Check: $-1.5$ lies halfway between $-2$ (not kept) and $-1$ (kept).

# Lesson: recap
:: id=continuity-correction-recap minutes=3 title="Recap: continuity correction"

## Continuity correction
:: role=tutorial kp=continuity-correction

To approximate an integer-valued $X$ by a continuous $Y$, give every whole number a radius of $0.5$.

1. **Rewrite** the event with $\le$ or $\ge$ on whole numbers: $X > m$ becomes $X \ge m + 1$ and $X < n$ becomes $X \le n - 1$.
2. **Move each boundary by $0.5$ outward**, so that the whole bar of the end value is kept.

$$P(X = k) \approx P(k - 0.5 \le Y \le k + 0.5), \qquad P(m \le X \le n) \approx P(m - 0.5 \le Y \le n + 0.5),$$

$$P(X \ge k) \approx P(Y \ge k - 0.5), \qquad P(X \le k) \approx P(Y \le k + 0.5).$$

Fresh example: $P(5 < X \le 9)$ is $P(6 \le X \le 9)$, which is approximated by $P(5.5 \le Y \le 9.5)$.
