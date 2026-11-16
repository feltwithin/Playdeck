---
topic: chain-rule
title: The Chain Rule
order: 600
kps:
  - key: chain-rule
    title: "Differentiating compositions with the Chain Rule: powers, roots and trig of an inner function"
    prerequisites: [trig-derivatives/trig-derivatives, decomposing-functions/decomposing-functions]
---

# Lesson: full
:: id=chain-rule-lesson minutes=14 title="The Chain Rule"

## Inner and outer functions
:: role=tutorial kp=chain-rule

Many functions are **compositions**: one function applied to the output of another. In $y = (x^2 + 1)^5$, the **inner** function is $g(x) = x^2 + 1$ and the **outer** function raises it to the fifth power.

The **Chain Rule** says how to differentiate a composition:

$$\big[f(g(x))\big]' = f'(g(x))\cdot g'(x).$$

In Leibniz notation, with $u = g(x)$ and $y = f(u)$:

$$\frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx}.$$

Rates multiply: if $u$ changes $3$ times as fast as $x$, and $y$ changes $2$ times as fast as $u$, then $y$ changes $6$ times as fast as $x$.

The recipe:

1. Name the inner function $u = g(x)$: the part under the root, inside the brackets, or in the exponent.
2. Differentiate the outer function as if $u$ were a plain variable, and **leave $u$ inside unchanged**.
3. Multiply by $u' = g'(x)$.

For powers this gives the **general power rule**:

$$\big[g(x)^n\big]' = n\,g(x)^{n-1}\,g'(x).$$

---

## Example: a power of a polynomial
:: role=example kp=chain-rule id=chain-rule-sec1

Differentiate $y = \sqrt{3x + 2}$.

**Step 1: inner and outer.** Inner $u = 3x + 2$; outer $\sqrt u = u^{1/2}$.

**Step 2: outer derivative, inner unchanged.** $\frac12u^{-1/2} = \frac12(3x + 2)^{-1/2}$.

**Step 3: times the inner derivative.** $u' = 3$, so

$$y' = \frac12(3x + 2)^{-1/2}\cdot 3 = \frac{3}{2\sqrt{3x + 2}}.$$

**Step 4: the common slip.** Writing $\frac{1}{2\sqrt{3x + 2}}$ forgets the inner derivative $3$.

---

:: role=check kp=chain-rule id=chain-rule-check-1a
? Differentiate $y = (x^2 + 1)^5$.

**Answer:** 10x(x^2+1)^4

**Solution:**
**Step:** Inner $u = x^2 + 1$, outer $u^5$. Outer derivative $5u^4 = 5(x^2 + 1)^4$, inner derivative $2x$.
**Step:** Multiply: $y' = 5(x^2 + 1)^4\cdot 2x = 10x(x^2 + 1)^4$.

---

:: role=check kp=chain-rule id=chain-rule-check-1b
? Differentiate $y = \dfrac{1}{(4x - 1)^2}$.

**Answer:** -\frac{8}{(4x-1)^3}

**Solution:**
**Step:** Rewrite as a power: $y = (4x - 1)^{-2}$, with inner $u = 4x - 1$ and $u' = 4$.
**Step:** $y' = -2(4x - 1)^{-3}\cdot 4 = -\frac{8}{(4x - 1)^3}$.

---

## Trig of an inner function
:: role=tutorial kp=chain-rule

The same recipe works with any outer function from the table:

$$\big[\sin g(x)\big]' = \cos g(x)\cdot g'(x), \qquad \big[\cos g(x)\big]' = -\sin g(x)\cdot g'(x), \qquad \big[\tan g(x)\big]' = \sec^2 g(x)\cdot g'(x).$$

**Watch the notation.** $\sin^3 x$ means $(\sin x)^3$: the outer function is the cube and the inner is $\sin x$. But $\sin(x^3)$ has outer $\sin$ and inner $x^3$. They have different derivatives:

$$(\sin^3 x)' = 3\sin^2 x\cos x, \qquad \big(\sin(x^3)\big)' = 3x^2\cos(x^3).$$

---

## Example: sine of a polynomial and a power of sine
:: role=example kp=chain-rule id=chain-rule-sec2

Differentiate $y = \sin(x^2)$ and $z = \sin^2 x$.

**Step 1: $y$.** Inner $u = x^2$, outer $\sin u$. Outer derivative $\cos u = \cos(x^2)$, inner derivative $2x$.

**Step 2: so** $y' = 2x\cos(x^2)$.

**Step 3: $z$.** Now $z = (\sin x)^2$: inner $u = \sin x$, outer $u^2$. Outer derivative $2u = 2\sin x$, inner derivative $\cos x$.

**Step 4: so** $z' = 2\sin x\cos x$. Swapping the two answers is the classic error, so always ask "what is applied last?". That is the outer function.

---

:: role=check kp=chain-rule id=chain-rule-check-2a
? Differentiate $y = \cos(5x)$.

**Answer:** -5\sin(5x)

**Solution:**
**Step:** Inner $u = 5x$ with $u' = 5$; outer $\cos u$ with derivative $-\sin u$.
**Step:** $y' = -\sin(5x)\cdot 5 = -5\sin(5x)$.

---

:: role=check kp=chain-rule id=chain-rule-check-2b
? Differentiate $y = \cos^3 x$.

**Answer:** -3\cos^2x\sin x

**Solution:**
**Step:** $\cos^3 x = (\cos x)^3$: outer is the cube, inner is $\cos x$.
**Step:** $y' = 3(\cos x)^2\cdot(-\sin x) = -3\cos^2 x\sin x$.

---

# Lesson: recap
:: id=chain-rule-recap minutes=2

## Method
:: role=tutorial kp=chain-rule

$[f(g(x))]' = f'(g(x))\cdot g'(x)$: outer derivative with the inner left alone, times the inner derivative. Powers: $[g^n]' = ng^{n-1}g'$. $\sin^n x = (\sin x)^n$ is not $\sin(x^n)$.

Example: $\big(\tan(x^2)\big)' = 2x\sec^2(x^2)$.
