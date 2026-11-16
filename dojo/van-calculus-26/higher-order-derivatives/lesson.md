---
topic: higher-order-derivatives
title: Higher-order derivatives
order: 580
kps:
  - key: higher-order-derivatives
    title: "Computing second and higher derivatives, acceleration, and patterns in the n-th derivative"
    prerequisites: [trig-derivatives/trig-derivatives]
---

# Lesson: full
:: id=higher-derivatives-lesson minutes=12 title="Higher-order derivatives"

## Differentiating again
:: role=tutorial kp=higher-order-derivatives

The derivative $f'$ is a function, so it can be differentiated again. The **second derivative** is $f'' = (f')'$, also written $\frac{d^2y}{dx^2}$; then $f'''$, $f^{(4)}$, and in general $f^{(n)}$.

For motion along a line with position $s(t)$:

$$v(t) = s'(t) \ (\text{velocity}), \qquad a(t) = v'(t) = s''(t) \ (\text{acceleration}).$$

Each derivative is computed from the previous one with the usual rules; simplify $f'$ before differentiating it again, to keep the work small.

---

## Example: velocity and acceleration
:: role=example kp=higher-order-derivatives id=higher-derivatives-sec1

A particle moves with $s = t^3 - 3t$ metres. Find its acceleration when its velocity is $0$.

**Step 1: velocity.** $v = s' = 3t^2 - 3$.

**Step 2: acceleration.** $a = v' = 6t$.

**Step 3: when is $v = 0$?** $3t^2 - 3 = 0$ gives $t = 1$ (taking $t \ge 0$).

**Step 4: acceleration then.** $a(1) = 6$ m/s². The particle is momentarily at rest but speeding up in the positive direction.

---

:: role=check kp=higher-order-derivatives id=higher-derivatives-check-1a
? **From Stewart §2.2 #51.** Find $f''(x)$ for $f(x) = 3x^2 + 2x + 1$.

**Answer:** 6

**Solution:**
**Step:** First derivative by the power rule: $f'(x) = 6x + 2$. Differentiating that again gives $f''(x) = 6$, a constant.

---

:: role=check kp=higher-order-derivatives id=higher-derivatives-check-1b
? For $s = t^3 - 3t$, find the acceleration at $t = 2$, in m/s².

**Answer:** 12

**Solution:**
**Step:** Velocity is $v = s' = 3t^2 - 3$ and acceleration $a = s'' = 6t$, so $a(2) = 12$ m/s².

---

## Patterns in the $n$-th derivative
:: role=tutorial kp=higher-order-derivatives

Some functions have derivatives that follow a pattern, so $f^{(n)}$ can be written for every $n$:

- $\sin x$ and $\cos x$ **repeat every 4 derivatives**: $\sin \to \cos \to -\sin \to -\cos \to \sin$. To find $f^{(99)}$, divide $99$ by $4$ and use the remainder.
- $e^{kx}$ gives $k^n e^{kx}$.
- $x^n$ gives $n!$ after $n$ derivatives, and $0$ after that.
- $\frac1x = x^{-1}$ gives $\frac{(-1)^n n!}{x^{n+1}}$.

Compute the first three or four derivatives, spot the pattern, then state the general formula.

---

## Example: the 99th derivative of $\sin x$
:: role=example kp=higher-order-derivatives id=higher-derivatives-sec2

Find $\dfrac{d^{99}}{dx^{99}}\sin x$.

**Step 1: the cycle.** $(\sin x)' = \cos x$, $'' = -\sin x$, $''' = -\cos x$, $^{(4)} = \sin x$: period $4$.

**Step 2: reduce the order.** $99 = 4 \cdot 24 + 3$, so after $96$ derivatives we are back at $\sin x$.

**Step 3: three more.** The third derivative of $\sin x$ is $-\cos x$.

**Step 4: answer.** $\dfrac{d^{99}}{dx^{99}}\sin x = -\cos x$.

---

:: role=check kp=higher-order-derivatives id=higher-derivatives-check-2a
? Find $\dfrac{d^{4}}{dx^{4}}\cos x$.

**Answer:** \cos x

**Solution:**
**Step:** The cycle is $\cos x \to -\sin x \to -\cos x \to \sin x \to \cos x$: four derivatives bring $\cos x$ back.

---

:: role=check kp=higher-order-derivatives id=higher-derivatives-check-2b
? **From Stewart §6.2 #59.** For $f(x) = e^{2x}$, the $n$-th derivative is $f^{(n)}(x) = c\,e^{2x}$. Find $c$ when $n = 5$.

**Answer:** 32

**Solution:**
**Step:** Each derivative of $e^{2x}$ multiplies it by $2$ (the chain rule factor), so after five derivatives $f^{(5)} = 2^5e^{2x} = 32e^{2x}$.

---

# Lesson: recap
:: id=higher-derivatives-recap minutes=2

## Method
:: role=tutorial kp=higher-order-derivatives

$f'' = (f')'$; simplify before differentiating again. Position $s$, velocity $s'$, acceleration $s''$. Patterns: $\sin$/$\cos$ cycle every 4; $(e^{kx})^{(n)} = k^ne^{kx}$; $(x^n)^{(n)} = n!$.

Example: $(x^4)'''' = 24 = 4!$.
