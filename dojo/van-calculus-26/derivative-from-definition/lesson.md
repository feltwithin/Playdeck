---
topic: derivative-from-definition
title: The derivative from its definition
order: 510
kps:
  - key: derivative-from-definition
    title: "Computing f'(x) or f'(a) from the limit definition, and recognising a limit as a derivative"
    prerequisites: [rates-of-change/rates-of-change, limits-by-conjugates/limits-by-conjugates, limits-by-combining-fractions/limits-by-combining-fractions]
---

# Lesson: full
:: id=derivative-definition-lesson minutes=15 title="The derivative from its definition"

## The derivative
:: role=tutorial kp=derivative-from-definition

The **derivative** of $f$ at $a$ is

$$f'(a) = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h} = \lim_{x \to a} \frac{f(x) - f(a)}{x - a},$$

when the limit exists. It is the slope of the tangent at $(a, f(a))$ and the instantaneous rate of change of $f$ at $a$.

Letting $a$ vary gives the **derivative function** $f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}$, also written $\frac{dy}{dx}$ or $\frac{d}{dx}f(x)$. Its domain is the set of $x$ where the limit exists.

The computation is always a $\frac00$ limit. Use the technique that matches the function: **expand** for polynomials, **combine fractions** for rational functions, multiply by the **conjugate** for roots.

---

## Example: a polynomial
:: role=example kp=derivative-from-definition id=derivative-definition-sec1

Find $f'(x)$ for $f(x) = x^2 - 8x + 9$ from the definition.

**Step 1: write the quotient.** $\dfrac{f(x + h) - f(x)}{h} = \dfrac{(x + h)^2 - 8(x + h) + 9 - (x^2 - 8x + 9)}{h}$.

**Step 2: expand and cancel.** The top is $x^2 + 2xh + h^2 - 8x - 8h + 9 - x^2 + 8x - 9 = 2xh + h^2 - 8h$.

**Step 3: divide by $h$.** $\dfrac{h(2x + h - 8)}{h} = 2x + h - 8$.

**Step 4: let $h \to 0$.** $f'(x) = 2x - 8$. For example $f'(4) = 0$: the parabola has a horizontal tangent at its vertex $x = 4$.

---

:: role=check kp=derivative-from-definition id=derivative-definition-check-1a
? Use the definition to find $f'(x)$ for $f(x) = 3x^2 + 2x$.

**Answer:** 6x+2

**Solution:**
**Step:** $f(x + h) - f(x) = 3(2xh + h^2) + 2h = h(6x + 3h + 2)$. Divide by $h$ and let $h \to 0$: $6x + 2$.

---

:: role=check kp=derivative-from-definition id=derivative-definition-check-1b
? Use the definition to find $f'(1)$ for $f(x) = x^3$.

**Answer:** 3

**Solution:**
**Step:** $\frac{(1 + h)^3 - 1}{h} = \frac{3h + 3h^2 + h^3}{h} = 3 + 3h + h^2 \to 3$.

---

## Roots and fractions
:: role=tutorial kp=derivative-from-definition

For $f(x) = \sqrt{x}$ and its relatives, the quotient $\frac{\sqrt{x + h} - \sqrt{x}}{h}$ is rationalised with the conjugate $\sqrt{x + h} + \sqrt{x}$. For $f(x) = \frac{1}{x}$ and other quotients, the two fractions on top are combined over a common denominator first.

Every limit of the form $\lim_{h \to 0} \frac{f(a + h) - f(a)}{h}$ **is** a derivative. Reading one backwards ("which $f$ and $a$ is this?") is a useful skill: $\lim_{h \to 0} \frac{\sqrt{9 + h} - 3}{h}$ is $f'(9)$ for $f(x) = \sqrt{x}$.

---

## Example: a square root
:: role=example kp=derivative-from-definition id=derivative-definition-sec2

Find $f'(x)$ for $f(x) = \sqrt{x}$, and its domain.

**Step 1: the quotient.** $\dfrac{\sqrt{x + h} - \sqrt{x}}{h}$, a $\frac00$ form with roots.

**Step 2: the conjugate.** Multiply by $\sqrt{x + h} + \sqrt{x}$: the top becomes $(x + h) - x = h$.

**Step 3: cancel.** $\dfrac{h}{h(\sqrt{x + h} + \sqrt x)} = \dfrac{1}{\sqrt{x + h} + \sqrt x}$.

**Step 4: let $h \to 0$.** $f'(x) = \dfrac{1}{2\sqrt{x}}$, defined for $x > 0$. The domain of $f'$ is smaller than that of $f$: at $x = 0$ the tangent is vertical.

---

:: role=check kp=derivative-from-definition id=derivative-definition-check-2a
? Use the definition to find $f'(x)$ for $f(x) = \dfrac{1}{x}$.

**Answer:** -\frac{1}{x^2}

**Solution:**
**Step:** $\frac{1}{x + h} - \frac1x = \frac{-h}{x(x + h)}$. Divide by $h$: $\frac{-1}{x(x + h)} \to -\frac{1}{x^2}$.

---

:: role=check kp=derivative-from-definition id=derivative-definition-check-2b
? **From Stewart §2.1 #37.** The limit $\lim_{h \to 0} \dfrac{\sqrt{9 + h} - 3}{h}$ is $f'(a)$ for $f(x) = \sqrt{x}$. Find $a$.

**Answer:** 9

**Solution:**
**Step:** Match $\frac{f(a + h) - f(a)}{h}$: $f(a + h) = \sqrt{9 + h}$ and $f(a) = 3 = \sqrt9$, so $a = 9$.

---

# Lesson: recap
:: id=derivative-definition-recap minutes=3

## Method
:: role=tutorial kp=derivative-from-definition

$f'(x) = \lim_{h \to 0} \frac{f(x + h) - f(x)}{h}$. Polynomials: expand, cancel, divide by $h$. Fractions: combine first. Roots: multiply by the conjugate. Then let $h \to 0$.

A limit $\lim_{h \to 0} \frac{f(a + h) - f(a)}{h}$ can be read as $f'(a)$.

Example: $f(x) = 5 - 2x^2$ gives $\frac{-4xh - 2h^2}{h} \to -4x$.
