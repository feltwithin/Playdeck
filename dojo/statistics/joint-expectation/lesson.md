---
topic: joint-expectation
title: Expected values from a joint distribution
order: 340
kps:
  - key: joint-expectation
    title: "Expected value from a joint distribution: find the marginal, then E(X) = Σ x f_X(x) or ∫ x f_X(x) dx, and E(aX + bY) = aE(X) + bE(Y)"
    prerequisites: [marginal-continuous/marginal-continuous, mean-and-variance-of-rv/expected-value, continuous-expected-value/continuous-expected-value]
---

# Lesson: full
:: id=joint-expectation-lesson minutes=15 title="Expected values from a joint distribution"

## The mean of one variable inside a joint distribution
:: role=tutorial kp=joint-expectation

A joint distribution describes $X$ and $Y$ together, but the mean $E(X)$ is a property of $X$ alone. So the plan has two moves.

1. **Take the marginal** of the variable you want. For $X$ in a joint table this means the **row totals** $f_X(x)$. For $Y$ it means the **column totals** $f_Y(y)$.
2. **Apply the usual formula** to that marginal pmf:

$$E(X) = \sum_x x\, f_X(x), \qquad E(Y) = \sum_y y\, f_Y(y).$$

Once $E(X)$ and $E(Y)$ are known, a combination such as $aX + bY$ needs no new work, because expectation is linear:

$$E(aX + bY) = a\,E(X) + b\,E(Y) \qquad \text{for any constants } a, b.$$

This holds whether or not $X$ and $Y$ are independent. (The next lesson proves it.)

---

## Example: E(aX + bY) from a table
:: role=example kp=joint-expectation id=joint-expectation-sec1

$X$ and $Y$ have the joint pmf below. Find $E(3X - 2Y)$.

$$\begin{array}{c|ccc} f(x,y) & y=1 & y=2 & y=4 \\ \hline x=0 & 0.10 & 0.15 & 0.05 \\ x=2 & 0.20 & 0.10 & 0.10 \\ x=5 & 0.05 & 0.15 & 0.10 \end{array}$$

**Step 1: plan.** By linearity, $E(3X - 2Y) = 3E(X) - 2E(Y)$. So we need the two means, and each needs its own marginal.

**Step 2: the marginal of $X$.** Add each row: $f_X(0) = 0.30$, $f_X(2) = 0.40$ and $f_X(5) = 0.30$. They add to $1$, as they should.

**Step 3: $E(X)$.**

$$E(X) = 0 \cdot 0.30 + 2 \cdot 0.40 + 5 \cdot 0.30 = 0.8 + 1.5 = 2.3.$$

**Step 4: the marginal of $Y$ and $E(Y)$.** Add each column: $f_Y(1) = 0.35$, $f_Y(2) = 0.40$ and $f_Y(4) = 0.25$. Then

$$E(Y) = 1 \cdot 0.35 + 2 \cdot 0.40 + 4 \cdot 0.25 = 0.35 + 0.8 + 1.0 = 2.15.$$

**Step 5: combine.**

$$E(3X - 2Y) = 3(2.3) - 2(2.15) = 6.9 - 4.3 = 2.6.$$

**Step 6: check.** $X$ takes values between $0$ and $5$ and $Y$ between $1$ and $4$, so means of $2.3$ and $2.15$ are plausible.

---

:: role=check kp=joint-expectation id=joint-expectation-lesson-check-1a
? $X \in \{1, 2\}$ and $Y \in \{0, 1, 2, 3\}$ have the joint pmf below. Find $E(Y)$.

$$\begin{array}{c|cccc} f(x,y) & y=0 & y=1 & y=2 & y=3 \\ \hline x=1 & 0.10 & 0.15 & 0.10 & 0.05 \\ x=2 & 0.20 & 0.05 & 0.15 & 0.20 \end{array}$$

**Answer:** 1.45

**Solution:**
**Step:** $E(Y) = \sum_y y\,f_Y(y)$ needs the marginal of $Y$, which is the column totals: $f_Y(0) = 0.30$, $f_Y(1) = 0.20$, $f_Y(2) = 0.25$ and $f_Y(3) = 0.25$.

**Step:** $E(Y) = 0 \cdot 0.30 + 1 \cdot 0.20 + 2 \cdot 0.25 + 3 \cdot 0.25 = 0.20 + 0.50 + 0.75 = 1.45$.

---

:: role=check kp=joint-expectation id=joint-expectation-lesson-check-1b
? $X \in \{0, 3\}$ and $Y \in \{1, 2\}$ have the joint pmf below. Find $E(2X + 5Y)$.

$$\begin{array}{c|cc} f(x,y) & y=1 & y=2 \\ \hline x=0 & 0.30 & 0.20 \\ x=3 & 0.10 & 0.40 \end{array}$$

**Answer:** 11

**Solution:**
**Step:** By linearity $E(2X + 5Y) = 2E(X) + 5E(Y)$. The row totals are $f_X(0) = 0.5$ and $f_X(3) = 0.5$, so $E(X) = 3 \cdot 0.5 = 1.5$. The column totals are $f_Y(1) = 0.4$ and $f_Y(2) = 0.6$, so $E(Y) = 0.4 + 1.2 = 1.6$.

**Step:** $E(2X + 5Y) = 2(1.5) + 5(1.6) = 3 + 8 = 11$.

---

## Continuous variables
:: role=tutorial kp=joint-expectation

For continuous variables the plan is the same, with integrals. Integrate out the other variable to get the marginal pdf, then integrate $x$ (or $y$) times that marginal:

$$f_X(x) = \int_{-\infty}^{\infty} f(x, y)\,dy, \qquad E(X) = \int_{-\infty}^{\infty} x\,f_X(x)\,dx,$$

and the same with the roles of $x$ and $y$ swapped for $E(Y)$. The limits of each integral come from the support, and they may be infinite. Linearity, $E(aX + bY) = aE(X) + bE(Y)$, still applies. So if one of the means is given, only the other needs to be computed.

---

## Example: E(X) from a joint pdf on an infinite domain
:: role=example kp=joint-expectation id=joint-expectation-sec2

$X$ and $Y$ have joint pdf $f(x, y) = \dfrac{6}{x^4 y^3}$ for $x \ge 1$ and $y \ge 1$, and $0$ elsewhere. Find $E(X)$.

**Step 1: plan.** We want $E(X)$, so we need the marginal pdf of $X$: integrate out $y$.

**Step 2: the marginal.** The factor $\dfrac{6}{x^4}$ does not depend on $y$, and the range of $y$ is $1 \le y < \infty$:

$$f_X(x) = \frac{6}{x^4}\int_1^\infty y^{-3}\,dy = \frac{6}{x^4}\Big[-\frac{1}{2y^2}\Big]_1^\infty = \frac{6}{x^4}\cdot\frac12 = \frac{3}{x^4}, \qquad x \ge 1.$$

**Step 3: the mean.** Now integrate $x\,f_X(x)$ over the support of $X$:

$$E(X) = \int_1^\infty x\cdot\frac{3}{x^4}\,dx = 3\int_1^\infty x^{-3}\,dx = 3\Big[-\frac{1}{2x^2}\Big]_1^\infty = \frac32.$$

**Step 4: check.** First, $f_X$ must integrate to $1$: $\displaystyle\int_1^\infty 3x^{-4}\,dx = 1$. Second, the mean has to be at least $1$ because $X \ge 1$, and $\tfrac32$ is.

---

:: role=check kp=joint-expectation id=joint-expectation-lesson-check-2a
? $X$ and $Y$ have joint pdf $f(x, y) = x + y$ for $0 \le x \le 1$ and $0 \le y \le 1$, and $0$ elsewhere. Find $E(X)$. Give an exact fraction.

**Answer:** \frac{7}{12}

**Solution:**
**Step:** The marginal of $X$ integrates out $y$ over $0 \le y \le 1$: $f_X(x) = \displaystyle\int_0^1 (x + y)\,dy = x + \tfrac12$.

**Step:** $E(X) = \displaystyle\int_0^1 x\Big(x + \tfrac12\Big)dx = \Big[\tfrac{x^3}{3} + \tfrac{x^2}{4}\Big]_0^1 = \tfrac13 + \tfrac14 = \tfrac{7}{12}$.

---

:: role=check kp=joint-expectation id=joint-expectation-lesson-check-2b
? $X$ and $Y$ have joint pdf $f(x, y) = \tfrac23(x + 2y)$ for $0 \le x \le 1$ and $0 \le y \le 1$, and $0$ elsewhere. Find $E(Y)$. Give an exact fraction.

**Answer:** \frac{11}{18}

**Solution:**
**Step:** This time we want $Y$, so integrate out $x$ over $0 \le x \le 1$: $f_Y(y) = \tfrac23\displaystyle\int_0^1 (x + 2y)\,dx = \tfrac23\big(\tfrac12 + 2y\big) = \tfrac{1 + 4y}{3}$.

**Step:** $E(Y) = \displaystyle\int_0^1 y\cdot\frac{1 + 4y}{3}\,dy = \frac13\Big[\frac{y^2}{2} + \frac{4y^3}{3}\Big]_0^1 = \frac13\cdot\frac{11}{6} = \frac{11}{18}$.

---

# Lesson: recap
:: id=joint-expectation-recap minutes=3 title="Recap: expected values from a joint distribution"

## Means from a joint distribution
:: role=tutorial kp=joint-expectation

To find $E(X)$ from a joint distribution, first get the marginal of $X$, then use the one-variable formula.

- **Table:** row totals give $f_X$, and $E(X) = \sum x\,f_X(x)$. Column totals give $f_Y$, and $E(Y) = \sum y\,f_Y(y)$.
- **Density:** $f_X(x) = \int f(x, y)\,dy$ over the support, then $E(X) = \int x\,f_X(x)\,dx$. Limits may be infinite.
- **Combinations:** $E(aX + bY) = aE(X) + bE(Y)$, with or without independence. If one mean is given, compute only the other.

For example, $f(x, y) = 2$ on $0 < y < x < 1$ has $f_X(x) = 2x$, so $E(X) = \int_0^1 2x^2\,dx = \tfrac23$.
