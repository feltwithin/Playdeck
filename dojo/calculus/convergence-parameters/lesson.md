---
topic: convergence-parameters
title: Convergence Parameters for Infinite Series
order: 30
kps:
  - key: convergence-parameters
    title: Finding the parameter values for which p-series, geometric and alternating p-series converge
    prerequisites: [divergence-and-p-series/p-series-test, geometric-series/geometric-series-convergence, alternating-series/alternating-series-test]
---

# Lesson: full
:: id=convergence-parameters-lesson minutes=15 title="Convergence parameters"

## Parameters hiding in the exponent or the ratio
:: role=tutorial

Often a series contains an unknown such as $p$ or $q$, and the question becomes: for which values of the unknown does the series converge? Each test we know turns into an inequality about the unknown.

- A p-series $\displaystyle\sum \frac{1}{n^{e}}$, whose exponent $e$ is an expression in the unknown, converges exactly when $e > 1$.
- A geometric series $\displaystyle\sum a\,r^{\,n}$ with $a \ne 0$, whose ratio $r$ is an expression in the unknown, converges exactly when $|r| < 1$, that is $-1 < r < 1$.
- An alternating p-series $\displaystyle\sum \frac{(-1)^{n}}{n^{e}}$ converges exactly when $e > 0$. For $e > 0$ the numbers $\frac{1}{n^{e}}$ are positive, decreasing and shrink to $0$, so the alternating series test applies. For $e \le 0$ the terms $\frac{1}{n^{e}}$ do not shrink to $0$ at all, so the nth-term test says the series diverges.

When the question asks for the values at which **several series converge together**, every condition must hold at the same time. Solve each inequality separately, then keep only the values that satisfy all of them, which is the overlap of the solution sets. If the overlap is empty, no value works.

---

## Example: one p-series with an unknown in the exponent
:: role=example kp=convergence-parameters

For which values of $q$ does $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{5q-3}}$ converge?

This is a p-series whose exponent is the expression $e = 5q - 3$. By the p-series test it converges exactly when the exponent is greater than $1$:

$$5q - 3 > 1.$$

Solve it like any linear inequality. Add $3$ to both sides to get $5q > 4$. Then divide by $5$, which is positive, so the direction of the inequality stays the same:

$$q > \frac45.$$

So the series converges exactly for $q > \frac45$. Check with two test values. At $q = 1$ the exponent is $2$, which converges. At $q = \frac12$ the exponent is $-\frac12$, so the terms are $n^{1/2}$, which grow, and the series diverges.

---

:: role=check kp=convergence-parameters id=convergence-parameters-lesson-check-1
? The series $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{3q-4}}$ converges exactly for the values of $q$ on one side of a boundary number $c$, and not at $q = c$ itself. Find $c$.

**Answer:** \frac{5}{3}

**Solution:**
**Step:** This is a p-series with exponent $e = 3q - 4$, so by the p-series test it converges exactly when $3q - 4 > 1$.
**Step:** Add $4$ to both sides to get $3q > 5$, then divide by the positive number $3$ to get $q > \frac53$. So the boundary is $c = \frac53$.

---

:: role=check kp=convergence-parameters id=convergence-parameters-lesson-check-1b
? The series $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{7-3q}}$ converges exactly for the values of $q$ on one side of a boundary number $c$, and not at $q = c$ itself. Find $c$.

**Answer:** 2

**Solution:**
**Step:** This is a p-series with exponent $e = 7 - 3q$, so it converges exactly when $7 - 3q > 1$. Subtract $7$ from both sides to get $-3q > -6$.
**Step:** Now divide by $-3$. Dividing by a negative number reverses the inequality, so $q < 2$. The series converges exactly for $q < 2$, and the boundary is $c = 2$. Check: at $q = 1$ the exponent is $4$ (converges), at $q = 3$ it is $-2$ (diverges).

---

## Example: two p-series that must converge together
:: role=example kp=convergence-parameters

For which values of $p$ do both $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{3p-2}}$ and $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{9-p}}$ converge?

Both are p-series, so each one gives an inequality on its exponent. Solve them one at a time.

The first series converges when $3p - 2 > 1$. Adding $2$ gives $3p > 3$, so $p > 1$.

The second series converges when $9 - p > 1$. Subtracting $9$ gives $-p > -8$, and multiplying by $-1$ reverses the inequality, so $p < 8$.

Both series converge only when both conditions hold, so we keep the overlap of $p > 1$ and $p < 8$:

$$1 < p < 8.$$

Check with a value inside and one outside. At $p = 2$ the exponents are $4$ and $7$, both greater than $1$. At $p = 9$ the second exponent is $0$, so the second series diverges, which matches $9$ being outside the interval.

---

:: role=check kp=convergence-parameters id=convergence-parameters-lesson-check-2
? The series $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{2p+1}}$ and $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{7-p}}$ converge together exactly for the values of $p$ with $a < p < b$. Find $a$ and $b$.

**Input:** $a =$
**Answer:** 0

**Input:** $b =$
**Answer:** 6

**Solution:**
**Step:** Both are p-series. The first converges when $2p + 1 > 1$, that is $2p > 0$, so $p > 0$. The second converges when $7 - p > 1$, that is $-p > -6$, so $p < 6$ after reversing the inequality.
**Step:** Keep the overlap of $p > 0$ and $p < 6$: the series converge together exactly for $0 < p < 6$, so $a = 0$ and $b = 6$.

---

:: role=check kp=convergence-parameters id=convergence-parameters-lesson-check-2b
? For which values of $p$ do both $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{p+4}}$ and $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{10-2p}}$ converge?

1. $p < -3$ or $p > \tfrac92$
2. $-3 \le p \le \tfrac92$
3. $-3 < p < \tfrac92$
4. $p > -3$
5. $-\tfrac92 < p < 3$

**Correct:** 3

**Solution:**
**Step:** The first series converges when $p + 4 > 1$, so $p > -3$. The second converges when $10 - 2p > 1$, so $-2p > -9$, and dividing by $-2$ reverses the inequality: $p < \tfrac92$.
**Step:** Both must hold, so the overlap is $-3 < p < \tfrac92$. The endpoints are excluded because the p-series test needs the exponent strictly greater than $1$, so option 2, which includes them, is wrong. Option 5 has the signs of the bounds mixed up. The answer is option 3.

---

## Example: a geometric series and a p-series together
:: role=example kp=convergence-parameters

For which values of $p$ do both $\displaystyle\sum_{n=1}^{\infty} \left(\frac{p}{5}\right)^{n}$ and $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{2p}}$ converge?

The first series is geometric with ratio $r = \frac p5$, and a geometric series converges exactly when $|r| < 1$. So we need

$$\left|\frac{p}{5}\right| < 1.$$

Multiply both sides by $5$: $|p| < 5$. An absolute value below $5$ means the number is between $-5$ and $5$, so $-5 < p < 5$.

The second series is a p-series with exponent $2p$, so it converges when $2p > 1$, that is $p > \frac12$.

Both must hold, so we overlap $-5 < p < 5$ with $p > \frac12$. The overlap starts at the larger of the two lower bounds, $\frac12$, and ends at the upper bound $5$:

$$\frac12 < p < 5.$$

Check: at $p = 1$ the ratio is $\frac15$ and the exponent is $2$, so both converge. At $p = 0.4$ the exponent is $0.8 \le 1$, so the p-series diverges, which matches $0.4$ lying outside the interval.

---

:: role=check kp=convergence-parameters id=convergence-parameters-lesson-check-3
? The series $\displaystyle\sum_{n=1}^{\infty} \left(\frac{p}{6}\right)^{n}$ and $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{3p}}$ converge together exactly for the values of $p$ with $a < p < b$. Find $a$ and $b$.

**Input:** $a =$
**Answer:** \frac{1}{3}

**Input:** $b =$
**Answer:** 6

**Solution:**
**Step:** The first series is geometric with ratio $\frac p6$, so it converges when $\left|\frac p6\right| < 1$. Multiply by $6$ to get $|p| < 6$, that is $-6 < p < 6$.
**Step:** The second is a p-series with exponent $3p$, so it converges when $3p > 1$, that is $p > \frac13$. The overlap of $-6 < p < 6$ and $p > \frac13$ is $\frac13 < p < 6$, so $a = \frac13$ and $b = 6$.

---

:: role=check kp=convergence-parameters id=convergence-parameters-lesson-check-3b
? For which values of $p$ do both $\displaystyle\sum_{n=1}^{\infty} (2p)^{n}$ and $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{4p}}$ converge?

1. $-\tfrac12 < p < \tfrac12$
2. $\tfrac14 < p < \tfrac12$
3. $p > \tfrac14$
4. $\tfrac14 < p < 2$
5. $0 < p < \tfrac12$

**Correct:** 2

**Solution:**
**Step:** The first series is geometric with ratio $r = 2p$, so it converges when $|2p| < 1$, that is $|p| < \frac12$, so $-\frac12 < p < \frac12$.
**Step:** The second is a p-series with exponent $4p$, so it converges when $4p > 1$, that is $p > \frac14$.
**Step:** The overlap of $-\frac12 < p < \frac12$ and $p > \frac14$ is $\frac14 < p < \frac12$, which is option 2. Option 1 forgets the p-series condition, and option 3 forgets the geometric one.

---

## Example: an alternating p-series and a geometric series together
:: role=example kp=convergence-parameters

For which values of $p$ do both $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n}}{n^{2p+1}}$ and $\displaystyle\sum_{n=1}^{\infty} \left(\frac{p-1}{2}\right)^{n}$ converge?

The first series is an alternating p-series with exponent $e = 2p + 1$. It converges exactly when $e > 0$, so we need $2p + 1 > 0$, which gives $2p > -1$ and $p > -\frac12$.

The second series is geometric with ratio $r = \frac{p-1}{2}$, which converges exactly when $|r| < 1$. Multiply by $2$ to get $|p - 1| < 2$, which means $-2 < p - 1 < 2$. Adding $1$ to every part gives $-1 < p < 3$.

Both conditions must hold: overlap $p > -\frac12$ with $-1 < p < 3$. The lower bound of the overlap is the larger of $-\frac12$ and $-1$, which is $-\frac12$, and the upper bound is $3$:

$$-\frac12 < p < 3.$$

Check: at $p = 0$ the exponent is $1 > 0$ and the ratio is $-\frac12$, so both converge. At $p = -\frac34$ the ratio $-\frac78$ is fine, but the exponent is $-\frac12 < 0$, so the alternating series fails, matching $-\frac34$ lying outside the interval.

---

:: role=check kp=convergence-parameters id=convergence-parameters-lesson-check-4
? The series $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n+1}}{n^{p+2}}$ and $\displaystyle\sum_{n=1}^{\infty} \left(\frac{p}{3}\right)^{n}$ converge together exactly for the values of $p$ with $a < p < b$. Find $a$ and $b$.

**Input:** $a =$
**Answer:** -2

**Input:** $b =$
**Answer:** 3

**Solution:**
**Step:** The first series is an alternating p-series with exponent $p + 2$, so it converges when $p + 2 > 0$, that is $p > -2$.
**Step:** The second is geometric with ratio $\frac p3$, so it converges when $\left|\frac p3\right| < 1$, that is $|p| < 3$ and $-3 < p < 3$. The overlap of $p > -2$ and $-3 < p < 3$ is $-2 < p < 3$, so $a = -2$ and $b = 3$.

---

:: role=check kp=convergence-parameters id=convergence-parameters-lesson-check-4b
? For which values of $p$ do both $\displaystyle\sum_{n=1}^{\infty} \left(\frac{3p}{2}\right)^{n}$ and $\displaystyle\sum_{n=1}^{\infty} \frac{(-1)^{n}}{n^{5-2p}}$ converge?

1. $-\tfrac52 < p < \tfrac23$
2. $-\tfrac32 < p < \tfrac32$
3. $p < \tfrac52$
4. $-\tfrac23 < p < \tfrac23$
5. $-\tfrac23 < p < \tfrac52$

**Correct:** 4

**Solution:**
**Step:** The first series is geometric with ratio $\frac{3p}{2}$, so it converges when $\left|\frac{3p}{2}\right| < 1$. Multiply by $\frac23$ to get $|p| < \frac23$, that is $-\frac23 < p < \frac23$.
**Step:** The second is an alternating p-series with exponent $5 - 2p$, so it converges when $5 - 2p > 0$, that is $p < \frac52$.
**Step:** The overlap of $-\frac23 < p < \frac23$ and $p < \frac52$ is $-\frac23 < p < \frac23$, because $\frac23$ is already below $\frac52$. The answer is option 4.

---

# Lesson: recap
:: id=convergence-parameters-recap minutes=3

## Convergence parameters
:: role=tutorial

Turn each series into one inequality on the unknown: a p-series needs exponent $> 1$, a geometric series needs $|r| < 1$, an alternating p-series needs exponent $> 0$. For several series at once, solve each inequality and keep the overlap. Remember that dividing by a negative number reverses an inequality.

---

## Convergence parameters: a fresh example
:: role=example kp=convergence-parameters

For which $p$ do both $\displaystyle\sum_{n=1}^{\infty} \left(\frac{p}{4}\right)^{n}$ and $\displaystyle\sum_{n=1}^{\infty} \frac{1}{n^{p-2}}$ converge?

The geometric series needs $\left|\frac p4\right| < 1$, so $-4 < p < 4$. The p-series needs $p - 2 > 1$, so $p > 3$. The overlap is $3 < p < 4$.
