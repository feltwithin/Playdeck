---
topic: implicit-differentiation
title: Implicit Differentiation
order: 640
kps:
  - key: implicit-differentiation
    title: "Finding dy/dx from an equation in x and y by implicit differentiation"
    prerequisites: [chains-inside-rules/chains-inside-rules]
---

# Lesson: full
:: id=implicit-differentiation-lesson minutes=15 title="Implicit Differentiation"

## Differentiate both sides
:: role=tutorial kp=implicit-differentiation

A curve such as the circle $x^2 + y^2 = 25$ or the folium $x^3 + y^3 = 6xy$ is given by an **equation** in $x$ and $y$, not by a formula $y = f(x)$. We say $y$ is defined **implicitly**. Solving for $y$ may be messy or impossible, but we can still find the slope $\frac{dy}{dx}$.

The key idea: treat $y$ as an unknown function of $x$. Then every term containing $y$ is a composition, and the Chain Rule gives it a factor $\frac{dy}{dx}$:

$$\frac{d}{dx}\big(y^3\big) = 3y^2\frac{dy}{dx}, \qquad \frac{d}{dx}\big(xy\big) = 1\cdot y + x\frac{dy}{dx}.$$

**Method:**

1. Differentiate **both sides** of the equation with respect to $x$.
2. **Collect** the terms with $\frac{dy}{dx}$ on one side, everything else on the other.
3. **Factor** out $\frac{dy}{dx}$ and **divide**.
4. For the slope at a point, check the point is on the curve, then substitute **both** coordinates.

The answer usually contains both $x$ and $y$. That is expected: at one $x$ the curve may pass through several points with different slopes. We write $y'$ for $\frac{dy}{dx}$.

---

## Example: the folium of Descartes
:: role=example kp=implicit-differentiation id=implicit-differentiation-sec1

Find $y'$ at $(3, 3)$ on the curve $x^3 + y^3 = 6xy$.

**Step 1: check the point.** $27 + 27 = 54 = 6\cdot 3\cdot 3$, so it is on the curve.

**Step 2: differentiate both sides.** Left: $3x^2 + 3y^2y'$. Right, by the Product Rule: $6(y + xy') = 6y + 6xy'$.

**Step 3: collect and factor.** $3y^2y' - 6xy' = 6y - 3x^2$, so $y'(3y^2 - 6x) = 6y - 3x^2$ and

$$y' = \frac{2y - x^2}{y^2 - 2x}.$$

**Step 4: substitute.** At $(3, 3)$: $y' = \frac{6 - 9}{9 - 6} = -1$.

---

:: role=check kp=implicit-differentiation id=implicit-differentiation-check-1a
? Find $y'$ at the point $(1, 2)$ on the curve $x^2 + xy + y^2 = 7$.

**Answer:** -\frac{4}{5}

**Solution:**
**Step:** Point check: $1 + 2 + 4 = 7$. Differentiate both sides, with the Product Rule on $xy$: $2x + (y + xy') + 2yy' = 0$.
**Step:** Collect: $y'(x + 2y) = -(2x + y)$, so $y' = -\frac{2x + y}{x + 2y}$. At $(1, 2)$ this is $-\frac{4}{5}$.

---

:: role=check kp=implicit-differentiation id=implicit-differentiation-check-1b
? Find the slope of the tangent to $y^3 + 3xy = 4$ at the point $(1, 1)$.

**Answer:** -\frac{1}{2}

**Solution:**
**Step:** Point check: $1 + 3 = 4$. Differentiate both sides: $3y^2y' + 3(y + xy') = 0$, using the Product Rule on $3xy$.
**Step:** Collect: $y'(y^2 + x) = -y$, so $y' = -\frac{y}{y^2 + x}$. At $(1, 1)$: $-\frac{1}{2}$.

---

## Exponentials and trig of y
:: role=tutorial kp=implicit-differentiation

The same rule holds for any function of $y$: differentiate as usual, then multiply by $y'$.

$$\frac{d}{dx}e^y = e^y\,y', \qquad \frac{d}{dx}\sin y = \cos y\;y', \qquad \frac{d}{dx}\cos(xy) = -\sin(xy)\,(y + xy').$$

In the last one, the inner function $xy$ is a product, so its derivative needs the Product Rule. Expand everything first, then collect the $y'$ terms.

---

## Example: an exponential of y
:: role=example kp=implicit-differentiation id=implicit-differentiation-sec2

Find $y'$ at $(0, 1)$ on the curve $e^y + xy = e$.

**Step 1: check the point.** $e^1 + 0 = e$, so it is on the curve.

**Step 2: differentiate both sides.** $e^yy' + (y + xy') = 0$. The right side $e$ is a constant, so its derivative is $0$.

**Step 3: collect and factor.** $y'(e^y + x) = -y$, so $y' = -\frac{y}{e^y + x}$.

**Step 4: substitute.** At $(0, 1)$: $y' = -\frac{1}{e + 0} = -\frac1e$.

---

:: role=check kp=implicit-differentiation id=implicit-differentiation-check-2a
? Find $y'$ at the point $(0, 0)$ on the curve $x\cos y = y$.

**Answer:** 1

**Solution:**
**Step:** Differentiate the product on the left: $\cos y + x(-\sin y)\,y' = y'$. The term $\cos y$ comes from differentiating $x$.
**Step:** At $(0, 0)$ the middle term vanishes because $x = 0$: $\cos 0 = y'$, so $y' = 1$.

---

:: role=check kp=implicit-differentiation id=implicit-differentiation-check-2b
? Find $y'$ at the point $(2, 0)$ on the curve $x^2e^y = 4$.

**Answer:** -1

**Solution:**
**Step:** Point check: $4e^0 = 4$. Differentiate the product: $2xe^y + x^2e^yy' = 0$, using $\frac{d}{dx}e^y = e^yy'$.
**Step:** Divide by $x^2e^y$ (never zero here): $y' = -\frac{2x e^y}{x^2e^y} = -\frac{2}{x}$. At $x = 2$: $y' = -1$.

---

# Lesson: recap
:: id=implicit-differentiation-recap minutes=2

## Method
:: role=tutorial kp=implicit-differentiation

Differentiate both sides in $x$; every $y$-term gets a factor $y'$ (Chain Rule), and $xy$-terms need the Product Rule. Collect the $y'$ terms, factor, divide. Substitute both coordinates for a slope.

Example: $x^2 + y^2 = 25$ gives $2x + 2yy' = 0$, so $y' = -\frac xy$, and at $(3, 4)$ the slope is $-\frac34$.
