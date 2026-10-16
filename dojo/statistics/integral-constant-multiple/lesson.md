---
topic: integral-constant-multiple
title: The constant multiple rule for integrals
order: 222
kps:
  - key: integral-constant-multiple
    title: "Integrating a constant times a power: ∫ k·xⁿ dx and ∫ k dx"
    prerequisites: [antiderivatives/antiderivatives]
---

# Lesson: full
:: id=integral-constant-multiple-lesson minutes=10 title="The constant multiple rule for integrals"

## Pulling a constant out of an integral
:: role=tutorial kp=integral-constant-multiple

The power rule handles $x^n$ on its own. Many integrands, though, are a number times a power, such as $4x^3$ or $\dfrac{x^2}{5}$. The **constant multiple rule** says that a constant factor $k$ can be moved outside the integral sign:

$$\int k\, f(x)\, dx = k \int f(x)\, dx.$$

So we integrate the power as usual and keep the constant as a factor. Recall the power rule for $n \ne -1$:

$$\int x^n\, dx = \dfrac{x^{n+1}}{n+1} + C.$$

Only a **constant** may leave the integral. A factor that contains the variable of integration, like $x$ in $x \cdot x^2$, may not.

A fraction such as $\dfrac{x^2}{5}$ is also a constant times a power, because it equals $\dfrac15 x^2$. Rewrite it that way first.

---

## Example: a constant times a power
:: role=example kp=integral-constant-multiple id=integral-constant-multiple-sec1

Find $\displaystyle \int \dfrac{3}{4}\, x^2\, dx$.

**Step 1: recall the rules.** The constant multiple rule is $\int k f(x)\,dx = k\int f(x)\,dx$. The power rule is $\int x^n\,dx = \dfrac{x^{n+1}}{n+1} + C$.

**Step 2: spot the constant.** The integrand is $\dfrac34$ times $x^2$. The number $\dfrac34$ does not depend on $x$, so it can leave the integral:

$$\int \dfrac{3}{4}\, x^2\, dx = \dfrac{3}{4} \int x^2\, dx.$$

**Step 3: apply the power rule** with $n = 2$, which turns $x^2$ into $\dfrac{x^3}{3}$:

$$\dfrac{3}{4}\int x^2\, dx = \dfrac{3}{4}\cdot\dfrac{x^3}{3} + C.$$

**Step 4: simplify the coefficient.** $\dfrac34\cdot\dfrac13 = \dfrac14$, so

$$\int \dfrac{3}{4}\, x^2\, dx = \dfrac{1}{4}\, x^3 + C.$$

**Step 5: check by differentiating.** $\dfrac{d}{dx}\left(\dfrac14 x^3\right) = \dfrac34 x^2$, the original integrand.

---

:: role=check kp=integral-constant-multiple id=integral-constant-multiple-lesson-check-1a
? Find $\displaystyle \int \dfrac{x^4}{8}\, dx$. Fill in the blanks.

**Template:** $\displaystyle \int \dfrac{x^4}{8}\, dx = \blank{\frac{1}{40}}\, x^{\blank{5}} + C$

**Solution:**
**Step:** Rewrite $\dfrac{x^4}{8}$ as $\dfrac18 x^4$ and pull out the constant: $\dfrac18\int x^4\,dx$. The power rule with $n = 4$ gives $\dfrac{x^5}{5}$.
**Step:** Multiply the coefficients: $\dfrac18\cdot\dfrac15 = \dfrac{1}{40}$, so the result is $\dfrac{1}{40}x^5 + C$. Check: the derivative is $\dfrac{5}{40}x^4 = \dfrac{x^4}{8}$.

---

:: role=check kp=integral-constant-multiple id=integral-constant-multiple-lesson-check-1b
? Find $\displaystyle \int (-6t)\, dt$. Fill in the blanks.

**Template:** $\displaystyle \int (-6t)\, dt = \blank{-3}\, t^{\blank{2}} + C$

**Solution:**
**Step:** The factor $-6$ is a constant, so $\int (-6t)\,dt = -6\int t\,dt$. The power rule with $n = 1$ gives $\int t\,dt = \dfrac{t^2}{2}$.
**Step:** Multiply: $-6\cdot\dfrac{t^2}{2} = -3t^2$, so the result is $-3t^2 + C$. Check: the derivative of $-3t^2$ is $-6t$.

---

## Integrating a constant
:: role=tutorial kp=integral-constant-multiple

A plain number is also a constant times a power: $k = k\cdot x^0$, because $x^0 = 1$. The constant multiple rule and the power rule with $n = 0$ then give

$$\int k\, dx = k\int x^0\, dx = k\cdot\dfrac{x^1}{1} + C = kx + C.$$

So integrating a constant just attaches the variable of integration: $\int 5\,dx = 5x + C$. Note that the variable is the one in the $d$ part: $\int 5\,dt = 5t + C$.

---

## Example: integrating a constant
:: role=example kp=integral-constant-multiple id=integral-constant-multiple-sec2

Find $\displaystyle \int (-9)\, dx$.

**Step 1: recall the rule.** For a constant $k$, $\int k\,dx = kx + C$. It comes from $k = k x^0$ together with the power rule.

**Step 2: write the integrand as a constant times a power.** $-9 = -9\cdot x^0$, so the constant multiple rule gives

$$\int (-9)\, dx = -9\int x^0\, dx.$$

**Step 3: apply the power rule** with $n = 0$: $\int x^0\,dx = \dfrac{x^{1}}{1} = x$. Therefore

$$\int (-9)\, dx = -9x + C.$$

**Step 4: check.** $\dfrac{d}{dx}(-9x) = -9$, the integrand. Also, the answer has the variable $x$ in it, matching the $dx$ at the end.

---

:: role=check kp=integral-constant-multiple id=integral-constant-multiple-lesson-check-2a
? Find $\displaystyle \int 14\, dx$. Fill in the blank.

**Template:** $\displaystyle \int 14\, dx = \blank{14}\, x + C$

**Solution:**
**Step:** For a constant $k$, $\int k\,dx = kx + C$. Here $k = 14$ and the variable is $x$, so the integral is $14x + C$.
**Step:** Check by differentiating: $\dfrac{d}{dx}(14x) = 14$, the integrand.

---

:: role=check kp=integral-constant-multiple id=integral-constant-multiple-lesson-check-2b
? Find $\displaystyle \int \left(-\dfrac{2}{5}\right) dy$. Fill in the blank.

**Template:** $\displaystyle \int \left(-\dfrac{2}{5}\right) dy = \blank{-\frac{2}{5}}\, y + C$

**Solution:**
**Step:** The integrand $-\dfrac25$ is a constant, so $\int k\,dy = ky + C$ with $k = -\dfrac25$. The variable of integration is $y$.
**Step:** The result is $-\dfrac25 y + C$. Check: differentiating with respect to $y$ gives back $-\dfrac25$.

---

# Lesson: recap
:: id=integral-constant-multiple-recap minutes=2 title="Recap: the constant multiple rule"

## Constants in integrals
:: role=tutorial kp=integral-constant-multiple

- A constant factor leaves the integral: $\int k f(x)\,dx = k\int f(x)\,dx$. Variables never do.
- A fraction like $\dfrac{x^3}{7}$ is $\dfrac17 x^3$. Pull out $\dfrac17$, apply the power rule, multiply the coefficients.
- A constant integrates to itself times the variable: $\int k\,dx = kx + C$.

Example: $\int 10x^4\,dx = 10\cdot\dfrac{x^5}{5} + C = 2x^5 + C$, and $\int 10\,dx = 10x + C$.
