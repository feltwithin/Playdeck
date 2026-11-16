---
topic: differentiability
title: When a function is not differentiable
order: 530
kps:
  - key: differentiability
    title: "Deciding where a function is differentiable: corners, jumps, vertical tangents and one-sided derivatives"
    prerequisites: [derivative-from-definition/derivative-from-definition, continuity-on-intervals/continuity-on-intervals]
---

# Lesson: full
:: id=differentiability-lesson minutes=13 title="When a function is not differentiable"

## Three ways to fail
:: role=tutorial kp=differentiability

$f$ is **differentiable at $a$** if $f'(a)$ exists. A key fact:

$$\text{differentiable at } a \implies \text{continuous at } a.$$

The converse is false. A function fails to be differentiable at $a$ in three typical ways:

1. a **corner**: the slopes from the left and the right differ, as for $\lvert x \rvert$ at $0$;
2. a **discontinuity** (a jump, a hole, an asymptote): no tangent at all;
3. a **vertical tangent**: the slope blows up, as for $\sqrt[3]{x}$ at $0$.

To decide at a break point of a piecewise function, check **continuity first**, then compare the **one-sided derivatives**

$$f'_-(a) = \lim_{h \to 0^-} \frac{f(a + h) - f(a)}{h}, \qquad f'_+(a) = \lim_{h \to 0^+} \frac{f(a + h) - f(a)}{h}.$$

For pieces given by formulas, $f'_\pm(a)$ is the slope of the piece on that side at $a$.

---

## Example: a corner
:: role=example kp=differentiability id=differentiability-sec1

Is $f(x) = \lvert x - 6 \rvert$ differentiable at $6$?

**Step 1: continuity.** $f$ is continuous everywhere (its graph is a V), so continuity does not rule it out.

**Step 2: right side.** For $x > 6$, $f(x) = x - 6$, with slope $1$: $f'_+(6) = 1$.

**Step 3: left side.** For $x < 6$, $f(x) = 6 - x$, with slope $-1$: $f'_-(6) = -1$.

**Step 4: verdict.** The one-sided derivatives differ, so $f'(6)$ does not exist: a corner. Elsewhere $f'(x) = 1$ for $x > 6$ and $-1$ for $x < 6$.

---

:: role=check kp=differentiability id=differentiability-check-1a
? Let $f(x) = x^2 + 1$ for $x < 1$ and $f(x) = x + 1$ for $x \ge 1$. Is $f$ differentiable at $1$?

1. Yes, because $f$ is continuous at $1$.
2. No: $f$ is continuous at $1$, but the left slope is $2$ and the right slope is $1$.
3. No, because $f$ jumps at $1$.
4. Yes, with $f'(1) = 2$.
5. Yes, with $f'(1) = 1$.

**Correct:** 2

**Solution:**
**Step:** Both pieces give $2$ at $x = 1$, so $f$ is continuous. But the slopes are $2x = 2$ (left) and $1$ (right): a corner, not differentiable. Continuity alone is not enough (option 1).

---

:: role=check kp=differentiability id=differentiability-check-1b
? For $f(x) = \lvert x - 6 \rvert$, find $f'(10)$.

**Answer:** 1

**Solution:**
**Step:** Near $x = 10$ the function is $x - 6$, a line of slope $1$, so $f'(10) = 1$. Only $x = 6$ is a problem point.

---

## Vertical tangents and oscillation
:: role=tutorial kp=differentiability

At a **vertical tangent** the function is continuous but the difference quotient grows without bound. For $f(x) = \sqrt[3]{x}$ at $0$:

$$\frac{f(h) - f(0)}{h} = \frac{h^{1/3}}{h} = \frac{1}{h^{2/3}} \to \infty,$$

so $f'(0)$ does not exist. The same happens for $x^{2/3}$ at $0$, where the graph has a sharp point (a **cusp**).

Oscillating functions can also fail: $x\sin\frac1x$ (with value $0$ at $0$) is continuous at $0$, but its difference quotient $\sin\frac1h$ has no limit. Multiplying by one more $x$, as in $x^2\sin\frac1x$, makes it differentiable with derivative $0$ at $0$.

---

## Example: a vertical tangent
:: role=example kp=differentiability id=differentiability-sec2

Is $g(x) = x^{2/3}$ differentiable at $0$?

**Step 1: continuity.** $g(0) = 0$ and $x^{2/3} \to 0$, so $g$ is continuous at $0$.

**Step 2: the difference quotient.** $\dfrac{g(h) - g(0)}{h} = \dfrac{h^{2/3}}{h} = \dfrac{1}{h^{1/3}}$.

**Step 3: the sides.** As $h \to 0^+$ this tends to $\infty$; as $h \to 0^-$, $h^{1/3} < 0$, so it tends to $-\infty$.

**Step 4: verdict.** The limit does not exist: $g$ is not differentiable at $0$. The graph has a cusp there, with a vertical tangent.

---

:: role=check kp=differentiability id=differentiability-check-2a
? **From Stewart §2.1 #60.** Let $f(x) = x^2\sin\frac1x$ for $x \ne 0$ and $f(0) = 0$. Find $f'(0)$.

**Answer:** 0

**Solution:**
**Step:** $\frac{f(h) - f(0)}{h} = h\sin\frac1h$, which is squeezed between $-\lvert h \rvert$ and $\lvert h \rvert$, so it tends to $0$: $f'(0) = 0$.

---

:: role=check kp=differentiability id=differentiability-check-2b
? Which function is continuous at $0$ but **not** differentiable at $0$?

1. $f(x) = x^3$
2. $f(x) = \sqrt[3]{x}$
3. $f(x) = \dfrac{1}{x}$
4. $f(x) = x^2\sin\frac1x$ with $f(0) = 0$
5. $f(x) = x^2 + x$

**Correct:** 2

**Solution:**
**Step:** $\sqrt[3]{x}$ is continuous but has a vertical tangent at $0$ (the quotient $h^{-2/3} \to \infty$). Options 1, 4 and 5 are differentiable at $0$; option 3 is not even continuous there.

---

# Lesson: recap
:: id=differentiability-recap minutes=2

## Method
:: role=tutorial kp=differentiability

Differentiable ⇒ continuous, not conversely. Failures: corners (one-sided slopes differ), discontinuities, vertical tangents ($\frac{f(a + h) - f(a)}{h} \to \pm\infty$). At a break point check continuity, then compare the slopes of the two pieces.

Example: $f(x) = x^2$ for $x \le 2$ and $4x - 4$ for $x > 2$ is continuous ($4 = 4$) with slopes $4$ and $4$: differentiable at $2$.
