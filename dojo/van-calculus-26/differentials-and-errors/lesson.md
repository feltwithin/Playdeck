---
topic: differentials-and-errors
title: Differentials and Measurement Errors
order: 680
kps:
  - key: differentials-and-errors
    title: "Using the differential dy = f'(x) dx to estimate changes and propagated measurement errors"
    prerequisites: [linear-approximation/linear-approximation]
---

# Lesson: full
:: id=differentials-and-errors-lesson minutes=14 title="Differentials and Measurement Errors"

## The differential
:: role=tutorial kp=differentials-and-errors

For $y = f(x)$, let $dx$ be a small change in $x$. The **differential** of $y$ is

$$dy = f'(x)\,dx.$$

The **actual** change is $\Delta y = f(x + dx) - f(x)$. The two are close when $dx$ is small:

$$\Delta y \approx dy.$$

On the graph, $\Delta y$ is the rise along the **curve** and $dy$ is the rise along the **tangent line**. This is the linear approximation again, written as changes instead of values.

Why use $dy$? It needs only one derivative and one multiplication, while $\Delta y$ needs two function values that may be hard to compute.

---

## Example: actual change versus differential
:: role=example kp=differentials-and-errors id=differentials-and-errors-sec1

For $y = x^3$ at $x = 2$ with $\Delta x = dx = 0.1$, compare $\Delta y$ and $dy$.

**Step 1: the actual change.** $\Delta y = 2.1^3 - 2^3 = 9.261 - 8 = 1.261$.

**Step 2: the differential.** $dy = 3x^2\,dx = 3\cdot 4\cdot 0.1 = 1.2$.

**Step 3: compare.** They differ by $0.061$, because the curve bends away from its tangent line.

**Step 4: the common slip.** $9.261$ is the new value $f(2.1)$, not the change. Always subtract the starting value.

---

:: role=check kp=differentials-and-errors id=differentials-and-errors-check-1a
? For $y = \sqrt x$ at $x = 4$ with $dx = 0.4$, find $dy$.

**Answer:** 0.1
**Tolerance:** 0.0005

**Solution:**
**Step:** The derivative is $f'(x) = \frac{1}{2\sqrt x}$, so at $x = 4$ it equals $\frac{1}{2\cdot 2} = \frac14$.
**Step:** Multiply by the change in $x$: $dy = f'(4)\,dx = \frac14\cdot 0.4 = 0.1$.

---

:: role=check kp=differentials-and-errors id=differentials-and-errors-check-1b
? For $y = x^2$ at $x = 5$ with $\Delta x = 0.2$, find the actual change $\Delta y$.

**Answer:** 2.04
**Tolerance:** 0.0005

**Solution:**
**Step:** The actual change subtracts the old value from the new one: $\Delta y = f(5.2) - f(5) = 27.04 - 25$.
**Step:** So $\Delta y = 2.04$. The differential $dy = 2x\,dx = 2$ misses the small extra piece $(\Delta x)^2 = 0.04$.

---

## Measurement errors
:: role=tutorial kp=differentials-and-errors

Suppose $x$ is **measured** with a possible error of at most $dx$, and a quantity $y = f(x)$ is computed from it. Then the computed $y$ has a possible error of about

$$dy = f'(x)\,dx.$$

Three ways to report it:

- the **error** $dy$, in the units of $y$;
- the **relative error** $\frac{dy}{y}$, a pure number;
- the **percentage error** $100\,\frac{dy}{y}\,\%$.

For powers there is a shortcut: if $y = cx^n$, then $\frac{dy}{y} = n\,\frac{dx}{x}$. So a $1\%$ error in a radius becomes about a $2\%$ error in an area and a $3\%$ error in a volume.

---

## Example: error in a volume
:: role=example kp=differentials-and-errors id=differentials-and-errors-sec2

The radius of a ball is measured as $10$ cm with a possible error of $0.1$ cm. Estimate the maximum error in the volume $V = \frac43\pi r^3$, and the relative error.

**Step 1: differentiate.** $\frac{dV}{dr} = 4\pi r^2$, so $dV = 4\pi r^2\,dr$.

**Step 2: substitute.** $dV = 4\pi(10)^2(0.1) = 40\pi \approx 126$ cm³.

**Step 3: relative error.** $\frac{dV}{V} = \frac{4\pi r^2\,dr}{\frac43\pi r^3} = 3\,\frac{dr}{r} = 3\cdot\frac{0.1}{10} = 0.03$.

**Step 4: interpret.** The volume may be off by about $126$ cm³, which is $3\%$: three times the $1\%$ error in the radius.

---

:: role=check kp=differentials-and-errors id=differentials-and-errors-check-2a
? The side of a square tile is measured as $20$ cm with a possible error of $0.05$ cm. Estimate the maximum error in the computed area, in cm².

**Answer:** 2

**Solution:**
**Step:** The area is $A = s^2$, so the differential is $dA = 2s\,ds$, with $s = 20$ and $ds = 0.05$.
**Step:** So $dA = 2(20)(0.05) = 2$ cm². The relative error is $\frac{2}{400} = 0.5\%$, twice the $0.25\%$ error in the side.

---

:: role=check kp=differentials-and-errors id=differentials-and-errors-check-2b
? The radius of a disk is measured as $10$ cm with a possible error of $0.1$ cm. Estimate the relative error in its area $A = \pi r^2$.

**Answer:** 0.02
**Tolerance:** 0.0005

**Solution:**
**Step:** The differential is $dA = 2\pi r\,dr$, so the relative error is $\frac{dA}{A} = \frac{2\pi r\,dr}{\pi r^2} = 2\,\frac{dr}{r}$.
**Step:** Substitute: $2\cdot\frac{0.1}{10} = 0.02$, a $2\%$ error, twice the $1\%$ error in the radius.

---

# Lesson: recap
:: id=differentials-and-errors-recap minutes=2

## Method
:: role=tutorial kp=differentials-and-errors

$dy = f'(x)\,dx \approx \Delta y = f(x + dx) - f(x)$. A measurement error $dx$ gives an error $dy$ in $y = f(x)$; relative error $\frac{dy}{y}$, percentage $100\frac{dy}{y}\%$. For $y = cx^n$: $\frac{dy}{y} = n\frac{dx}{x}$.

Example: a cube's edge measured with a $1\%$ error gives about a $3\%$ error in its volume.
