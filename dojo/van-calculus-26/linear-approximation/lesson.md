---
topic: linear-approximation
title: Linear Approximation
order: 670
kps:
  - key: linear-approximation
    title: "Building the linearization L(x) = f(a) + f'(a)(x - a) and using it to estimate values"
    prerequisites: [tangent-lines/tangent-lines, chain-rule/chain-rule]
---

# Lesson: full
:: id=linear-approximation-lesson minutes=13 title="Linear Approximation"

## The tangent line as an approximation
:: role=tutorial kp=linear-approximation

Zoom in on a smooth curve and it looks straight: near a point $a$, the curve and its tangent line are almost the same. The tangent line at $(a, f(a))$ is

$$L(x) = f(a) + f'(a)(x - a).$$

$L$ is called the **linearization** of $f$ at $a$, and for $x$ **near** $a$,

$$f(x) \approx L(x) = f(a) + f'(a)(x - a).$$

This is the **linear approximation** (or tangent line approximation). To find $L$:

1. Compute $f(a)$ and $f'(a)$.
2. Substitute into $f(a) + f'(a)(x - a)$ and simplify to $mx + b$ if asked.

---

## Example: the linearization of a root
:: role=example kp=linear-approximation id=linear-approximation-sec1

Find the linearization of $f(x) = \sqrt{x + 3}$ at $a = 1$.

**Step 1: the value.** $f(1) = \sqrt4 = 2$.

**Step 2: the slope.** By the Chain Rule, $f'(x) = \frac{1}{2\sqrt{x + 3}}$, so $f'(1) = \frac{1}{2\cdot 2} = \frac14$.

**Step 3: the line.** $L(x) = 2 + \frac14(x - 1)$.

**Step 4: simplify.** $L(x) = \frac14x + \frac74$. Near $x = 1$, $\sqrt{x + 3} \approx \frac14x + \frac74$.

---

:: role=check kp=linear-approximation id=linear-approximation-check-1a
? Find the linearization of $f(x) = e^x$ at $a = 0$.

**Answer:** 1+x

**Solution:**
**Step:** The value and the slope are both easy at $0$: $f(0) = e^0 = 1$ and $f'(0) = e^0 = 1$.
**Step:** Substitute into $L(x) = f(0) + f'(0)(x - 0)$ to get $L(x) = 1 + x$. So $e^x \approx 1 + x$ for small $x$.

---

:: role=check kp=linear-approximation id=linear-approximation-check-1b
? **From Stewart §6.4 #92.** Find the linearization of $f(x) = \ln x$ at $a = 1$.

**Answer:** x-1

**Solution:**
**Step:** The value is $f(1) = \ln 1 = 0$, and since $f'(x) = \frac1x$ the slope is $f'(1) = 1$.
**Step:** Substitute into $L(x) = f(1) + f'(1)(x - 1)$ to get $L(x) = 0 + 1\cdot(x - 1) = x - 1$. So $\ln x \approx x - 1$ near $1$.

---

## Estimating numbers
:: role=tutorial kp=linear-approximation

To estimate an awkward number such as $\sqrt{4.05}$ or $\frac{1}{4.002}$:

1. Write it as $f(b)$ for a simple function $f$.
2. Pick a **nearby** $a$ where $f(a)$ and $f'(a)$ are **easy** (a perfect square, a round number, a known angle).
3. Build $L(x)$ at $a$ and evaluate $L(b) = f(a) + f'(a)(b - a)$.

The closer $b$ is to $a$, the better the estimate. Angles must be in **radians** for the derivative rules of $\sin$ and $\cos$ to hold.

---

## Example: estimating a square root
:: role=example kp=linear-approximation id=linear-approximation-sec2

Estimate $\sqrt{4.05}$.

**Step 1: the function and the point.** $\sqrt{4.05} = f(1.05)$ for $f(x) = \sqrt{x + 3}$, and the nearby easy point is $a = 1$.

**Step 2: the linearization.** From the first example, $L(x) = 2 + \frac14(x - 1)$.

**Step 3: evaluate.** $L(1.05) = 2 + \frac14(0.05) = 2.0125$.

**Step 4: compare.** The true value is $2.01246\ldots$, so the error is under $0.0001$. Using $f(x) = \sqrt x$ at $a = 4$ gives the same number, $2 + \frac14(0.05)$.

---

:: role=check kp=linear-approximation id=linear-approximation-check-2a
? Use the linearization of $f(x) = \sqrt x$ at $a = 9$ to estimate $\sqrt{9.12}$.

**Answer:** 3.02
**Tolerance:** 0.0005

**Solution:**
**Step:** At the easy point $9$: $f(9) = 3$ and $f'(9) = \frac{1}{2\sqrt9} = \frac16$, so $L(x) = 3 + \frac16(x - 9)$.
**Step:** Evaluate at $9.12$: $L(9.12) = 3 + \frac{0.12}{6} = 3.02$. The true value is $3.01993\ldots$.

---

:: role=check kp=linear-approximation id=linear-approximation-check-2b
? Use the linearization of $e^x$ at $0$ to estimate $e^{-0.05}$.

**Answer:** 0.95
**Tolerance:** 0.0005

**Solution:**
**Step:** The linearization at $0$ is $L(x) = 1 + x$, because $e^0 = 1$ and the slope there is also $1$.
**Step:** Evaluate at $-0.05$: $L(-0.05) = 1 - 0.05 = 0.95$. The true value is $0.95123\ldots$.

---

# Lesson: recap
:: id=linear-approximation-recap minutes=2

## Method
:: role=tutorial kp=linear-approximation

$f(x) \approx L(x) = f(a) + f'(a)(x - a)$ for $x$ near $a$. To estimate $f(b)$, choose a nearby $a$ with easy $f(a)$, $f'(a)$; use radians for trig.

Example: $\sqrt{25.1} \approx 5 + \frac{1}{10}(0.1) = 5.01$.
