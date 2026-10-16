---
topic: second-fundamental-theorem
title: The second fundamental theorem of calculus
order: 236
kps:
  - key: second-fundamental-theorem
    title: "d/dx of ∫ₐˣ f(t) dt = f(x), with the variable on the bottom limit, a function of x as the top limit (chain rule) and two variable limits"
    prerequisites: [fundamental-theorem/fundamental-theorem, power-rule-derivatives/power-rule-derivatives]
---

# Lesson: full
:: id=second-fundamental-theorem-lesson minutes=18 title="The second fundamental theorem of calculus"

## Differentiating an accumulation function
:: role=tutorial kp=second-fundamental-theorem

Fix a starting point $a$ and let the upper limit move. The integral
$$F(x) = \int_a^x f(t)\,dt$$
is a function of $x$: it records how much area has piled up under $f$ between $a$ and $x$. We call it an **accumulation function**. The letter $t$ is only a placeholder inside the integral. The variable of $F$ is the upper limit $x$.

The **second fundamental theorem of calculus** says what the derivative of $F$ is. If $f$ is continuous on the interval from $a$ to $x$, then

$$\frac{d}{dx}\int_a^x f(t)\,dt = f(x).$$

The derivative cancels the integral, and the integrand comes back with $t$ replaced by $x$. We never need to find an antiderivative of $f$. That is the point of the theorem: it handles integrands such as $\sin(t^2)$ that have no elementary antiderivative.

The theorem has three conditions to check: the lower limit is a constant, the upper limit is exactly $x$, and $f$ is continuous on the interval.

---

:: role=check kp=second-fundamental-theorem id=second-fundamental-theorem-lesson-check-0
? Let $F(x) = \displaystyle\int_1^x \left(t^2 + 5t\right)dt$. Find $F'(x)$.

**Answer:** x^2+5x

**Solution:**
**Step:** The theorem says $\dfrac{d}{dx}\displaystyle\int_a^x f(t)\,dt = f(x)$, provided $a$ is a constant, the upper limit is $x$ and $f$ is continuous. Here $a = 1$, the upper limit is $x$, and $f(t) = t^2 + 5t$ is continuous everywhere, so it applies.
**Step:** Replace $t$ by $x$ in the integrand: $F'(x) = x^2 + 5x$.
**Step:** Check by the long way. $F(x) = \left[\dfrac{t^3}{3} + \dfrac{5t^2}{2}\right]_1^x = \dfrac{x^3}{3} + \dfrac{5x^2}{2} - \dfrac{17}{6}$. The power rule gives $x^2 + 5x$, the same answer. The constant $-\dfrac{17}{6}$ disappears, so it does not matter where the integral starts.

---

## Example: the variable on the top limit
:: role=example kp=second-fundamental-theorem id=second-fundamental-theorem-sec1

For $x > 1$, find $\displaystyle\frac{d}{dx}\int_1^x \frac{t^4}{t^2 + 3}\,dt$.

**Step 1: recall the theorem.** $\dfrac{d}{dx}\displaystyle\int_a^x f(t)\,dt = f(x)$ when $a$ is a constant, the upper limit is $x$ and $f$ is continuous on the interval.

**Step 2: check the conditions.** The lower limit $1$ is a constant. The upper limit is $x$ itself. The integrand $f(t) = \dfrac{t^4}{t^2 + 3}$ has a denominator that is never $0$, so it is continuous for all $t$.

**Step 3: apply the theorem.** Do not integrate. Write the integrand with $x$ in place of $t$:
$$\frac{d}{dx}\int_1^x \frac{t^4}{t^2 + 3}\,dt = \frac{x^4}{x^2 + 3}.$$

**Step 4: sanity check.** The answer has no integral and no constant left, and it is a function of $x$ alone. The lower limit $1$ played no part in it.

---

:: role=check kp=second-fundamental-theorem id=second-fundamental-theorem-lesson-check-1
? For $x > 2$, find $\displaystyle\frac{d}{dx}\int_2^x \sqrt{t^3 + 1}\,dt$.

**Answer:** \sqrt{x^3+1}

**Solution:**
**Step:** The theorem is $\dfrac{d}{dx}\displaystyle\int_a^x f(t)\,dt = f(x)$ with $a$ constant and $f$ continuous. The lower limit is $2$, the upper limit is $x$, and $\sqrt{t^3 + 1}$ is continuous for $t \ge 2$ since $t^3 + 1 > 0$ there.
**Step:** Put $x$ in place of $t$: the derivative is $\sqrt{x^3 + 1}$. There is no need to find an antiderivative of the square root.

---

:: role=check kp=second-fundamental-theorem id=second-fundamental-theorem-lesson-check-1b
? Find $\displaystyle\frac{d}{dx}\int_5^x e^{-2t}\,dt$.

**Answer:** e^{-2x}

**Solution:**
**Step:** The theorem: $\dfrac{d}{dx}\displaystyle\int_a^x f(t)\,dt = f(x)$. The lower limit $5$ is constant, the upper limit is $x$, and $e^{-2t}$ is continuous for all $t$.
**Step:** So the derivative is the integrand at $x$: $e^{-2x}$. The factor $-2$ in the exponent is part of the integrand and stays exactly as it is.

---

## When the variable is on the bottom
:: role=tutorial kp=second-fundamental-theorem

The theorem needs the variable on the **upper** limit. If it sits on the lower limit, swap the limits. Swapping reverses the direction of integration, so it flips the sign:

$$\int_x^{b} f(t)\,dt = -\int_b^{x} f(t)\,dt.$$

After the swap the variable is on top, and the theorem applies to the integral with a minus sign in front. A constant factor $-1$ waits outside the derivative, just as in the power rule.

---

## Example: the variable on the bottom limit
:: role=example kp=second-fundamental-theorem id=second-fundamental-theorem-sec2

Find $\displaystyle\frac{d}{dx}\int_x^4 \sqrt{t^2 + 9}\,dt$.

**Step 1: recall the theorem and the swap rule.** $\dfrac{d}{dx}\displaystyle\int_a^x f(t)\,dt = f(x)$ needs the variable on top, and $\displaystyle\int_x^b f(t)\,dt = -\int_b^x f(t)\,dt$.

**Step 2: spot the problem.** Here the variable $x$ is on the lower limit and the constant $4$ is on top. The theorem does not apply yet.

**Step 3: swap the limits.**
$$\int_x^4 \sqrt{t^2 + 9}\,dt = -\int_4^x \sqrt{t^2 + 9}\,dt.$$

**Step 4: apply the theorem.** The integrand $\sqrt{t^2 + 9}$ is continuous for all $t$, so
$$\frac{d}{dx}\left(-\int_4^x \sqrt{t^2 + 9}\,dt\right) = -\sqrt{x^2 + 9}.$$

**Step 5: sanity check.** Raising $x$ makes the interval from $x$ to $4$ shorter, so the integral of a positive function shrinks. A negative derivative agrees.

---

:: role=check kp=second-fundamental-theorem id=second-fundamental-theorem-lesson-check-2
? Find $\displaystyle\frac{d}{dx}\int_x^1 \ln\left(t^2 + 1\right)dt$.

**Answer:** -\ln(x^2+1)

**Solution:**
**Step:** The variable is on the lower limit, so swap: $\displaystyle\int_x^1 \ln\left(t^2 + 1\right)dt = -\int_1^x \ln\left(t^2 + 1\right)dt$.
**Step:** The integrand is continuous for all $t$ because $t^2 + 1 > 0$. By the theorem, the derivative is $-\ln\left(x^2 + 1\right)$.

---

:: role=check kp=second-fundamental-theorem id=second-fundamental-theorem-lesson-check-2b
? Find $\displaystyle\frac{d}{dx}\int_x^0 e^{-t^2/2}\,dt$.

**Answer:** -e^{-x^2/2}

**Solution:**
**Step:** The variable is on the bottom, so swap the limits and put a minus sign in front: $-\displaystyle\int_0^x e^{-t^2/2}\,dt$.
**Step:** The integrand is continuous everywhere, so the theorem gives $-e^{-x^2/2}$. This is the bell-shaped curve of the normal distribution, and the sign flips because the interval from $x$ to $0$ shrinks as $x$ grows.

---

## When the top limit is a function of x
:: role=tutorial kp=second-fundamental-theorem

What if the upper limit is not $x$ but a function $u(x)$, such as $x^2$ or $\ln x$? Name the upper limit $u = u(x)$. Then the integral is a function of $u$, and $u$ is a function of $x$, so the **chain rule** applies:

$$\frac{d}{dx}\int_a^{u(x)} f(t)\,dt = \frac{du}{dx}\cdot\frac{d}{du}\int_a^{u} f(t)\,dt = u'(x)\,f\big(u(x)\big).$$

In words: put the upper limit into the integrand, then multiply by the derivative of the upper limit.

---

## Example: a function of x as the upper limit
:: role=example kp=second-fundamental-theorem id=second-fundamental-theorem-sec3

Find $f'(x)$ for $f(x) = \displaystyle\int_1^{x^3} \frac{t}{t^2 + 1}\,dt$.

**Step 1: recall the rule.** For a constant lower limit, $\dfrac{d}{dx}\displaystyle\int_a^{u(x)} f(t)\,dt = u'(x)\,f\big(u(x)\big)$.

**Step 2: name the upper limit.** The upper limit is not $x$ but $u = x^3$, so we need the chain rule. Its derivative is $u' = 3x^2$.

**Step 3: apply the theorem in the variable $u$.** The integrand $\dfrac{t}{t^2 + 1}$ is continuous for all $t$, so $\dfrac{d}{du}\displaystyle\int_1^u \dfrac{t}{t^2 + 1}\,dt = \dfrac{u}{u^2 + 1}$.

**Step 4: multiply by $u'$ and substitute back.**
$$f'(x) = 3x^2\cdot\frac{x^3}{\left(x^3\right)^2 + 1} = \frac{3x^5}{x^6 + 1}.$$

**Step 5: sanity check.** If we forgot the factor $3x^2$, we would have the derivative of $\displaystyle\int_1^u$ with respect to $u$, not with respect to $x$. The chain-rule factor is what converts one into the other.

---

:: role=check kp=second-fundamental-theorem id=second-fundamental-theorem-lesson-check-3
? Find $f'(x)$ for $f(x) = \displaystyle\int_0^{2x} \sqrt{1 + t^4}\,dt$.

**Answer:** 2\sqrt{1+16x^4}

**Solution:**
**Step:** The upper limit is $u = 2x$, not $x$, so the chain rule is needed: $\dfrac{d}{dx}\displaystyle\int_a^{u(x)} f(t)\,dt = u'(x)\,f\big(u(x)\big)$. Here $u' = 2$.
**Step:** The integrand $\sqrt{1 + t^4}$ is continuous everywhere. Put $t = 2x$ into it: $\sqrt{1 + (2x)^4} = \sqrt{1 + 16x^4}$.
**Step:** Multiply by $u' = 2$: $f'(x) = 2\sqrt{1 + 16x^4}$.

---

:: role=check kp=second-fundamental-theorem id=second-fundamental-theorem-lesson-check-3b
? For all $x$, find $f'(x)$ for $f(x) = \displaystyle\int_3^{e^x} \frac{1}{t + 1}\,dt$.

**Answer:** \frac{e^x}{e^x+1}

**Solution:**
**Step:** The upper limit is $u = e^x$ with $u' = e^x$, so $f'(x) = u'(x)\cdot\dfrac{1}{u + 1}$ by the chain-rule form of the theorem. The integrand $\dfrac{1}{t + 1}$ is continuous for $t \ge 3$, and $e^x$ is positive, so the interval stays where it is continuous.
**Step:** Substitute $u = e^x$: $f'(x) = e^x\cdot\dfrac{1}{e^x + 1} = \dfrac{e^x}{e^x + 1}$.

---

## Example: variable limits on both ends
:: role=example kp=second-fundamental-theorem id=second-fundamental-theorem-sec4

Find $f'(1)$ for $f(x) = \displaystyle\int_x^{x^2}\left(t^3 + t\right)dt$.

**Step 1: recall the tools.** The theorem needs a constant lower limit. We can split an integral at any constant $a$: $\displaystyle\int_x^{x^2} = \int_x^a + \int_a^{x^2}$. We can swap limits: $\displaystyle\int_x^a = -\int_a^x$. And $\dfrac{d}{dx}\displaystyle\int_a^{u(x)} f(t)\,dt = u'(x)\,f\big(u(x)\big)$.

**Step 2: split at a constant.** Both limits contain $x$. Choose any constant $a$, for example $a = 0$, and write
$$f(x) = -\int_0^x \left(t^3 + t\right)dt + \int_0^{x^2}\left(t^3 + t\right)dt.$$
The integrand is continuous everywhere, so the theorem applies to both pieces.

**Step 3: differentiate each piece.** The first piece has upper limit $x$, so it gives $-\left(x^3 + x\right)$. The second has upper limit $u = x^2$ with $u' = 2x$, so it gives $2x\left(\left(x^2\right)^3 + x^2\right) = 2x\left(x^6 + x^2\right)$.

**Step 4: add and simplify.**
$$f'(x) = 2x^7 + 2x^3 - x^3 - x = 2x^7 + x^3 - x.$$

**Step 5: evaluate at $x = 1$.** $f'(1) = 2 + 1 - 1 = 2$. As a check, the top derivative piece is $2(1+1) = 4$ and the bottom piece is $-(1+1) = -2$, and $4 - 2 = 2$.

---

:: role=check kp=second-fundamental-theorem id=second-fundamental-theorem-lesson-check-4
? Find $f'(1)$ for $f(x) = \displaystyle\int_x^{2x} t^2\,dt$.

**Answer:** 7

**Solution:**
**Step:** Both limits contain $x$. Split at the constant $0$: $f(x) = -\displaystyle\int_0^x t^2\,dt + \int_0^{2x} t^2\,dt$. Then use $\dfrac{d}{dx}\displaystyle\int_a^{u(x)} f(t)\,dt = u'(x)\,f\big(u(x)\big)$ on each piece.
**Step:** The first piece gives $-x^2$. The second has $u = 2x$, $u' = 2$, so it gives $2\cdot(2x)^2 = 8x^2$.
**Step:** $f'(x) = 8x^2 - x^2 = 7x^2$, so $f'(1) = 7$.

---

:: role=check kp=second-fundamental-theorem id=second-fundamental-theorem-lesson-check-4b
? Find $f'(2)$ for $f(x) = \displaystyle\int_{x^2}^{x}(t + 4)\,dt$.

**Answer:** -26

**Solution:**
**Step:** The limits are $x^2$ below and $x$ above. Split at the constant $0$: $f(x) = -\displaystyle\int_0^{x^2}(t + 4)\,dt + \int_0^{x}(t + 4)\,dt$.
**Step:** The first piece has $u = x^2$, $u' = 2x$, so it gives $-2x\left(x^2 + 4\right)$. The second gives $x + 4$.
**Step:** $f'(x) = x + 4 - 2x\left(x^2 + 4\right)$. At $x = 2$: $6 - 4\cdot 8 = 6 - 32 = -26$.

# Lesson: recap
:: id=second-fundamental-theorem-recap minutes=4 title="The second fundamental theorem: recap"

## Differentiating an integral with variable limits
:: role=tutorial kp=second-fundamental-theorem

$$\frac{d}{dx}\int_a^x f(t)\,dt = f(x), \qquad \frac{d}{dx}\int_a^{u(x)} f(t)\,dt = u'(x)\,f\big(u(x)\big).$$

The lower limit must be a constant and $f$ continuous. If the variable is on the bottom, swap the limits and put a minus sign in front. If both limits contain $x$, split at a constant and differentiate each piece.

**Example.** Differentiate $F(x) = \displaystyle\int_{x}^{x^2}\frac{1}{1 + t^2}\,dt$. Split at $0$: the top piece gives $2x\cdot\dfrac{1}{1 + x^4}$ and the bottom piece gives $-\dfrac{1}{1 + x^2}$, so
$$F'(x) = \frac{2x}{1 + x^4} - \frac{1}{1 + x^2}.$$
Do not integrate: only put each limit into the integrand and multiply by that limit's derivative.
