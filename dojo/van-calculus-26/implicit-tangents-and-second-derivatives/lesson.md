---
topic: implicit-tangents-and-second-derivatives
title: Tangents and Second Derivatives on Implicit Curves
order: 650
kps:
  - key: implicit-tangents-and-second-derivatives
    title: "Tangent lines and horizontal tangents on implicit curves, and second derivatives found implicitly"
    prerequisites: [implicit-differentiation/implicit-differentiation, tangent-lines/tangent-lines]
---

# Lesson: full
:: id=implicit-tangents-and-second-derivatives-lesson minutes=15 title="Tangents and Second Derivatives on Implicit Curves"

## Tangent lines and horizontal tangents
:: role=tutorial kp=implicit-tangents-and-second-derivatives

Once implicit differentiation gives $y'$, a **tangent line** at a point $(x_0, y_0)$ on the curve is found as usual:

$$y = y_0 + m(x - x_0), \qquad m = y'\big|_{(x_0, y_0)}.$$

Substitute **both** coordinates into $y'$ to get $m$.

**Horizontal and vertical tangents.** Write $y' = \frac{N(x, y)}{M(x, y)}$.

- The tangent is **horizontal** where $N = 0$ (and $M \neq 0$).
- The tangent is **vertical** where $M = 0$ (and $N \neq 0$).

Each condition is one equation in $x$ and $y$. Solve it **together with the curve's equation** to find the points.

---

## Example: a tangent line and the horizontal tangents
:: role=example kp=implicit-tangents-and-second-derivatives id=implicit-tangents-and-second-derivatives-sec1

On the curve $x^2 + xy + y^2 = 3$, find the tangent line at $(1, 1)$, and the points where the tangent is horizontal.

**Step 1: the derivative.** $2x + y + xy' + 2yy' = 0$, so $y' = -\frac{2x + y}{x + 2y}$.

**Step 2: tangent at $(1, 1)$.** The point is on the curve ($1 + 1 + 1 = 3$). The slope is $-\frac{3}{3} = -1$, so the tangent is $y = 1 - (x - 1) = -x + 2$.

**Step 3: horizontal tangents.** The numerator is zero when $2x + y = 0$, that is $y = -2x$.

**Step 4: back into the curve.** $x^2 - 2x^2 + 4x^2 = 3x^2 = 3$, so $x = \pm1$. The points are $(1, -2)$ and $(-1, 2)$; at both the denominator $x + 2y = \mp3 \neq 0$.

---

:: role=check kp=implicit-tangents-and-second-derivatives id=implicit-tangents-and-second-derivatives-check-1a
? Find the tangent line to the ellipse $x^2 + 4y^2 = 8$ at $(2, 1)$. Enter the right-hand side of $y = \dots$

**Answer:** -\frac{1}{2}x+2

**Solution:**
**Step:** Differentiate implicitly: $2x + 8yy' = 0$, so $y' = -\frac{x}{4y}$. At $(2, 1)$ the slope is $-\frac{2}{4} = -\frac12$.
**Step:** Point-slope form: $y = 1 - \frac12(x - 2) = -\frac12x + 2$.

---

:: role=check kp=implicit-tangents-and-second-derivatives id=implicit-tangents-and-second-derivatives-check-1b
? On the curve $x^2 - xy + y^2 = 3$, where is the tangent horizontal?

1. $(2, 1)$ and $(-2, -1)$
2. $(1, 2)$ and $(-1, -2)$
3. $(\sqrt3, 0)$ and $(-\sqrt3, 0)$
4. $(0, \sqrt3)$ and $(0, -\sqrt3)$
5. $(1, -1)$ and $(-1, 1)$

**Correct:** 2

**Solution:**
**Step:** Implicitly, $2x - y - xy' + 2yy' = 0$, so $y' = \frac{2x - y}{x - 2y}$. Horizontal means the numerator is zero: $y = 2x$.
**Step:** Substitute into the curve: $x^2 - 2x^2 + 4x^2 = 3x^2 = 3$, so $x = \pm1$ and the points are $(1, 2)$ and $(-1, -2)$. Option 1 solves $x = 2y$ instead, which gives the vertical tangents.

---

## Second derivatives implicitly
:: role=tutorial kp=implicit-tangents-and-second-derivatives

To find $y''$ on an implicit curve:

1. Find $y'$ implicitly.
2. Differentiate the formula for $y'$ again with respect to $x$. Remember that $y$ is still a function of $x$, so every $y$ produces a $y'$.
3. **Substitute** the formula for $y'$, then simplify, using the original equation if it helps.

A sign check: $y'' < 0$ where the curve bends downward, $y'' > 0$ where it bends upward.

---

## Example: the second derivative on a circle
:: role=example kp=implicit-tangents-and-second-derivatives id=implicit-tangents-and-second-derivatives-sec2

Find $y''$ on the circle $x^2 + y^2 = 4$.

**Step 1: first derivative.** $2x + 2yy' = 0$, so $y' = -\frac xy$.

**Step 2: differentiate again.** By the Quotient Rule, with $y$ depending on $x$: $y'' = -\frac{1\cdot y - x\,y'}{y^2}$.

**Step 3: substitute $y' = -\frac xy$.** $y'' = -\frac{y + \frac{x^2}{y}}{y^2} = -\frac{y^2 + x^2}{y^3}$.

**Step 4: use the equation.** $x^2 + y^2 = 4$, so $y'' = -\frac{4}{y^3}$. On the top half ($y > 0$) this is negative, as it should be: the circle bends downward there.

---

:: role=check kp=implicit-tangents-and-second-derivatives id=implicit-tangents-and-second-derivatives-check-2a
? On the circle $x^2 + y^2 = 25$, find $y''$ at the point $(3, 4)$.

**Answer:** -\frac{25}{64}

**Solution:**
**Step:** As in the example, $y'' = -\frac{x^2 + y^2}{y^3}$, and the equation turns the top into $25$: $y'' = -\frac{25}{y^3}$.
**Step:** At $y = 4$: $y'' = -\frac{25}{64}$. It is negative, as expected on the top half of the circle.

---

:: role=check kp=implicit-tangents-and-second-derivatives id=implicit-tangents-and-second-derivatives-check-2b
? On the hyperbola $x^2 - y^2 = 1$, find $y''$ in terms of $y$ only.

**Answer:** -\frac{1}{y^3}

**Solution:**
**Step:** Implicitly $2x - 2yy' = 0$, so $y' = \frac xy$. The Quotient Rule gives $y'' = \frac{y - xy'}{y^2} = \frac{y - \frac{x^2}{y}}{y^2} = \frac{y^2 - x^2}{y^3}$.
**Step:** The equation says $x^2 - y^2 = 1$, so $y^2 - x^2 = -1$ and $y'' = -\frac{1}{y^3}$.

---

# Lesson: recap
:: id=implicit-tangents-and-second-derivatives-recap minutes=2

## Method
:: role=tutorial kp=implicit-tangents-and-second-derivatives

Tangent: slope from $y'$ at both coordinates, then $y = y_0 + m(x - x_0)$. Horizontal tangents: numerator of $y'$ is $0$, solved together with the curve. $y''$: differentiate $y'$ again, substitute $y'$, simplify with the equation.

Example: on $x^2 + y^2 = 9$, $y'' = -\frac{9}{y^3}$.
