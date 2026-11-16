---
topic: rates-of-change
title: "Tangents and velocity: average and instantaneous rates"
order: 500
kps:
  - key: rates-of-change
    title: "Computing average rates of change (secant slopes, average velocity) and the instantaneous rate as their limit"
    prerequisites: [difference-quotients/difference-quotient, limits-by-factoring/limits-by-factoring]
---

# Lesson: full
:: id=rates-of-change-lesson minutes=13 title="Tangents and velocity: average and instantaneous rates"

## From secants to the tangent
:: role=tutorial kp=rates-of-change

A **secant line** through two points $P(a, f(a))$ and $Q(x, f(x))$ of a curve has slope

$$m_{PQ} = \frac{f(x) - f(a)}{x - a}.$$

This is the **average rate of change** of $f$ between $a$ and $x$. As $Q$ slides along the curve towards $P$, the secant turns into the **tangent line** at $P$, whose slope is the limit

$$m = \lim_{x \to a} \frac{f(x) - f(a)}{x - a} = \lim_{h \to 0} \frac{f(a + h) - f(a)}{h}.$$

That limit is the **instantaneous rate of change** of $f$ at $a$. The two forms are the same limit with $x = a + h$.

---

## Example: the slope of $y = x^2$ at $(1, 1)$
:: role=example kp=rates-of-change id=rates-of-change-sec1

Find the slope of the tangent to $y = x^2$ at $P(1, 1)$, and the tangent line.

**Step 1: the secant slope.** For $Q(x, x^2)$: $m_{PQ} = \dfrac{x^2 - 1}{x - 1}$. At $x = 1.1$ it is $2.1$; at $x = 1.01$ it is $2.01$. The values approach $2$.

**Step 2: the limit.** $\dfrac{x^2 - 1}{x - 1} = \dfrac{(x - 1)(x + 1)}{x - 1} = x + 1$ for $x \ne 1$, which tends to $2$. So $m = 2$.

**Step 3: the tangent line.** Point-slope form through $(1, 1)$ with slope $2$: $y = 2(x - 1) + 1 = 2x - 1$.

**Step 4: check.** The line touches the parabola at $(1, 1)$: $2 \cdot 1 - 1 = 1$ ✓.

---

:: role=check kp=rates-of-change id=rates-of-change-check-1a
? Find the slope of the secant line to $y = x^2$ through the points with $x = 1$ and $x = 3$.

**Answer:** 4

**Solution:**
**Step:** The secant slope is $\frac{f(3) - f(1)}{3 - 1} = \frac{9 - 1}{2} = 4$, the average rate of change of $x^2$ over $[1, 3]$.

---

:: role=check kp=rates-of-change id=rates-of-change-check-1b
? Find the slope of the tangent to $y = x^2$ at the point $(3, 9)$.

**Answer:** 6

**Solution:**
**Step:** $\lim_{x \to 3} \frac{x^2 - 9}{x - 3} = \lim_{x \to 3} (x + 3) = 6$. The secant slopes $\frac{f(x) - f(3)}{x - 3}$ approach $6$ as $x \to 3$.

---

## Velocity
:: role=tutorial kp=rates-of-change

If $s(t)$ is the position of an object at time $t$, the **average velocity** over $[a, a + h]$ is

$$\frac{\text{change in position}}{\text{time elapsed}} = \frac{s(a + h) - s(a)}{h},$$

the slope of a secant of the position graph. The **instantaneous velocity** at $t = a$ is its limit as $h \to 0$:

$$v(a) = \lim_{h \to 0} \frac{s(a + h) - s(a)}{h}.$$

Speed is the size of the velocity, $\lvert v \rvert$; a negative velocity means moving in the negative direction (for a thrown ball, falling).

---

## Example: a falling stone
:: role=example kp=rates-of-change id=rates-of-change-sec2

A stone's height is $s(t) = 40t - 16t^2$ feet after $t$ seconds. Find its average velocity over $[2, 2 + h]$ and its velocity at $t = 2$.

**Step 1: the positions.** $s(2) = 80 - 64 = 16$. $s(2 + h) = 80 + 40h - 16(4 + 4h + h^2) = 16 - 24h - 16h^2$.

**Step 2: the average velocity.** $\dfrac{s(2 + h) - s(2)}{h} = \dfrac{-24h - 16h^2}{h} = -24 - 16h$. For $h = 0.1$ this is $-25.6$ ft/s.

**Step 3: the limit.** As $h \to 0$, $-24 - 16h \to -24$. So $v(2) = -24$ ft/s.

**Step 4: interpret.** The negative sign means the stone is moving down at $24$ ft/s; its speed is $24$ ft/s.

---

:: role=check kp=rates-of-change id=rates-of-change-check-2a
? For $s(t) = 40t - 16t^2$, find the average velocity over $[2, 2.5]$, in ft/s.

**Answer:** -32

**Solution:**
**Step:** With $h = 0.5$ in $-24 - 16h$: $-24 - 8 = -32$ ft/s. Directly: $\frac{s(2.5) - s(2)}{0.5} = \frac{0 - 16}{0.5} = -32$ ✓.

---

:: role=check kp=rates-of-change id=rates-of-change-check-2b
? A particle moves with $s(t) = t^2 + 3t$ metres. Find its instantaneous velocity at $t = 1$, in m/s.

**Answer:** 5

**Solution:**
**Step:** $\frac{s(1 + h) - s(1)}{h} = \frac{(1 + 2h + h^2) + (3 + 3h) - 4}{h} = 5 + h \to 5$ m/s.

---

# Lesson: recap
:: id=rates-of-change-recap minutes=2

## Method
:: role=tutorial kp=rates-of-change

Average rate (secant slope, average velocity) over $[a, a + h]$: $\frac{f(a + h) - f(a)}{h}$. Instantaneous rate (tangent slope, velocity): its limit as $h \to 0$, found by expanding, cancelling $h$ and setting $h = 0$.

Example: $s(t) = 5t^2$ has $\frac{s(1 + h) - s(1)}{h} = 10 + 5h$, so $v(1) = 10$.
