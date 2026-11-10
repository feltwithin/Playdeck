## Welcome

So far every function came as a formula $y = f(x)$. But many curves are given by an **equation** in $x$ and $y$ instead: the unit circle $x^2 + y^2 = 1$, or the curve $x^3 + y^3 = 6xy$. Solving for $y$ is awkward or impossible, yet these curves still have tangent lines. **Implicit differentiation** finds their slopes without solving for $y$. The same idea gives the derivative of an **inverse function** without finding the inverse.

This is Part 4 of a five-part series on Chapter 3 (Differentiation). You need **Part 3** (the chain rule) and inverse functions from **Functions, Part 5**.

You will learn to:

- differentiate an equation **implicitly**, treating $y$ as a function of $x$,
- find $\frac{dy}{dx}$, tangent lines and second derivatives on implicit curves,
- find the derivative of an **inverse function** at a point: $(f^{-1})'(b) = \frac{1}{f'(a)}$ where $f(a) = b$.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| implicit / explicit function | hàm ẩn / hàm tường minh |
| implicit differentiation | đạo hàm hàm ẩn |
| inverse function | hàm ngược |
| one-to-one | đơn ánh (một-một) |

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears. Cards titled **Worked Example** reveal one step at a time: try the next step yourself before you reveal it.

---

## The Big Picture

Here is the whole lesson on one card. Each idea uses only the ideas above it.

1. **Implicit function.** An equation like $x^2 + y^2 = 1$ defines $y$ as one or more functions of $x$ near each point, even without a formula.
2. **Implicit differentiation.** Differentiate both sides with respect to $x$. Every $y$ is a function of $x$, so $\frac{d}{dx}[g(y)] = g'(y)\frac{dy}{dx}$ by the chain rule.
3. **Solve for $\frac{dy}{dx}$.** Collect the $\frac{dy}{dx}$ terms on one side and factor. The answer may contain both $x$ and $y$: plug in the point.
4. **Inverse functions.** If $y = f(x)$ is one-to-one, then $\frac{dx}{dy} = \frac{1}{dy/dx}$, i.e. $(f^{-1})'(b) = \frac{1}{f'(a)}$ where $b = f(a)$.

---

## Implicit Functions

A function is **explicit** when $y$ is given as a formula in $x$: $y = \sqrt{1 - x^2}$. It is **implicit** when it is hidden in an equation: $x^2 + y^2 = 1$.

The circle $x^2 + y^2 = 1$ is not the graph of one function (it fails the vertical line test). But near each point it looks like the graph of one: near $(0, 1)$ it is the upper half $y = \sqrt{1 - x^2}$, near $(0, -1)$ the lower half $y = -\sqrt{1 - x^2}$.

For a curve like $x^3 + y^3 = 6xy$ (the **folium of Descartes**), solving for $y$ needs the cubic formula. We don't want to. So we differentiate the equation as it stands.

**The key idea.** Think of $y$ as $y(x)$, an unknown function of $x$. Then any expression in $y$ is a **composition**, and the chain rule applies:

$$\frac{d}{dx}\left(y^2\right) = 2y\frac{dy}{dx}, \qquad \frac{d}{dx}(\sin y) = \cos y\,\frac{dy}{dx}, \qquad \frac{d}{dx}(xy) = 1\cdot y + x\frac{dy}{dx}.$$

Compare $\frac{d}{dx}(x^2) = 2x$: no extra factor, because the derivative of $x$ with respect to $x$ is $1$.

---

## Check: Implicit Functions

? Treating $y$ as a function of $x$, which is $\dfrac{d}{dx}\left(x^2y^3\right)$?

1. $6xy^2$
2. $2xy^3 + 3x^2y^2$
3. $2xy^3 + 3x^2y^2\dfrac{dy}{dx}$
4. $2x\cdot3y^2\dfrac{dy}{dx}$
5. $3x^2y^2\dfrac{dy}{dx}$

**Correct:** 3
**Explain:** It is a product: $(x^2)'y^3 + x^2(y^3)'$. The first factor gives $2xy^3$. The second needs the chain rule: $(y^3)' = 3y^2\frac{dy}{dx}$. Option 2 forgets the $\frac{dy}{dx}$; option 4 multiplies the derivatives instead of using the product rule.

---

## Implicit Differentiation

**Method.** To find $\frac{dy}{dx}$ from an equation in $x$ and $y$:

1. **Differentiate both sides** with respect to $x$. Each term in $y$ gets a factor $\frac{dy}{dx}$ (chain rule); a product of $x$ and $y$ needs the product rule.
2. **Collect** all terms with $\frac{dy}{dx}$ on one side and the rest on the other.
3. **Factor** out $\frac{dy}{dx}$ and **divide**.
4. To get the slope at a point, **substitute both coordinates** $(x_0, y_0)$. Check first that the point lies on the curve.

The result usually contains both $x$ and $y$. That is expected: at a given $x$ the curve may pass through several points, with different slopes.

We often write $y'$ for $\frac{dy}{dx}$.

---

## Worked Example: The Unit Circle

? Find $\dfrac{dy}{dx}$ at the point $\left(\frac{1}{\sqrt2}, \frac{1}{\sqrt2}\right)$ if $x^2 + y^2 = 1$.

**Step:** Check the point: $\frac12 + \frac12 = 1$. It is on the circle.

**Step:** Differentiate both sides with respect to $x$: $\frac{d}{dx}(x^2 + y^2) = \frac{d}{dx}(1)$ gives $2x + 2y\frac{dy}{dx} = 0$.

**Step:** Solve for $\frac{dy}{dx}$: $2y\frac{dy}{dx} = -2x$, so $\frac{dy}{dx} = -\frac{x}{y}$.

**Step:** At $\left(\frac{1}{\sqrt2}, \frac{1}{\sqrt2}\right)$: $\frac{dy}{dx} = -\frac{1/\sqrt2}{1/\sqrt2} = -1$.

**Answer:** $\frac{dy}{dx} = -1$. Check with geometry: the radius to that point has slope $1$, and the tangent to a circle is perpendicular to the radius, slope $-1$.

---

## Check: Implicit Differentiation

? Find the slope of the tangent line to the circle $x^2 + y^2 = 25$ at the point $(3, 4)$.

**Answer:** $-\frac34$

**Explain:** $2x + 2yy' = 0$, so $y' = -\frac{x}{y} = -\frac34$. At $(3, -4)$, on the lower half, the slope would be $+\frac34$: same $x$, different point, different slope.

---

## Check: Implicit Differentiation

? Find $y'$ at the point $(2, 1)$ on the ellipse $x^2 + 4y^2 = 8$.

**Answer:** $-\frac12$

**Explain:** Point check: $4 + 4 = 8$. Differentiate: $2x + 8yy' = 0$, so $y' = -\frac{2x}{8y} = -\frac{x}{4y}$. At $(2, 1)$: $-\frac{2}{4} = -\frac12$.

---

## Worked Example: The Folium of Descartes

? Find $\dfrac{dy}{dx}$ at the point $(3, 3)$ if $x^3 + y^3 = 6xy$.

**Step:** Check the point: $27 + 27 = 54 = 6\cdot3\cdot3$. It is on the curve.

**Step:** Differentiate both sides. Left: $3x^2 + 3y^2\frac{dy}{dx}$. Right, product rule: $6\left(1\cdot y + x\frac{dy}{dx}\right) = 6y + 6x\frac{dy}{dx}$.

**Step:** Collect the $\frac{dy}{dx}$ terms on the left: $3y^2\frac{dy}{dx} - 6x\frac{dy}{dx} = 6y - 3x^2$, so $\frac{dy}{dx}(3y^2 - 6x) = 6y - 3x^2$.

**Step:** Divide (and cancel the $3$): $\frac{dy}{dx} = \frac{6y - 3x^2}{3y^2 - 6x} = \frac{2y - x^2}{y^2 - 2x}$.

**Step:** At $(3, 3)$: $\frac{2(3) - 9}{9 - 6} = \frac{-3}{3} = -1$.

**Answer:** $\frac{dy}{dx}\Big|_{(3,3)} = -1$, so the tangent there is $y = -x + 6$.

---

## Check: The Folium Method

? Find $\dfrac{dy}{dx}$ at the point $(1, 2)$ if $x^2 + xy + y^2 = 7$.

**Answer:** $-\frac45$

**Explain:** Point check: $1 + 2 + 4 = 7$. Differentiate: $2x + (y + xy') + 2yy' = 0$. Collect: $y'(x + 2y) = -(2x + y)$, so $y' = -\frac{2x + y}{x + 2y}$. At $(1, 2)$: $-\frac{4}{5}$.

---

## Check: The Folium Method

? Find the tangent line to $y^3 + 3xy = 4$ at the point $(1, 1)$. Enter it as $y = mx + b$.

**Answer:** $y = -\frac12x + \frac32$

**Explain:** Point check: $1 + 3 = 4$. Differentiate: $3y^2y' + 3(y + xy') = 0$, so $y'(y^2 + x) = -y$ and $y' = -\frac{y}{y^2 + x}$. At $(1, 1)$: $-\frac12$. Tangent: $y = 1 - \frac12(x - 1) = -\frac12x + \frac32$.

---

## Worked Example: Exponentials and Trig Implicitly

? Find $\dfrac{dy}{dx}$ at the point $(0, 1)$ if $e^y + xy = e$.

**Step:** Point check: $e^1 + 0 = e$. It is on the curve.

**Step:** Differentiate: $\frac{d}{dx}e^y = e^y\,y'$ (chain rule), and $\frac{d}{dx}(xy) = y + xy'$. The right side $e$ is a constant, derivative $0$. So $e^yy' + y + xy' = 0$.

**Step:** Collect: $y'(e^y + x) = -y$, so $y' = -\frac{y}{e^y + x}$.

**Answer:** At $(0, 1)$: $y' = -\frac{1}{e + 0} = -\frac1e$.

---

## Check: Exponentials and Trig Implicitly

? Find $\dfrac{dy}{dx}$ at the point $(0, 0)$ if $x\cos y = y$.

**Answer:** $1$

**Explain:** Point check: $0 = 0$. Differentiate the product on the left: $\cos y + x(-\sin y)\,y' = y'$. At $(0, 0)$: $1 - 0 = y'$, so $y' = 1$.

---

## Horizontal Tangents on Implicit Curves

Write $y' = \frac{N(x, y)}{M(x, y)}$. The tangent is **horizontal** where $N = 0$ (and $M \neq 0$), and **vertical** where $M = 0$ (and $N \neq 0$). Each condition is one equation; together with the curve's equation it pins down the points.

---

## Check: Horizontal Tangents on Implicit Curves

? On the curve $x^2 + xy + y^2 = 3$, where is the tangent line horizontal? (Earlier you found $y' = -\frac{2x + y}{x + 2y}$ for this kind of curve.)

1. $(1, 1)$ and $(-1, -1)$
2. $(0, \sqrt3)$ and $(0, -\sqrt3)$
3. $(1, -2)$ and $(-1, 2)$
4. $(2, -1)$ and $(-2, 1)$
5. $(\sqrt3, 0)$ and $(-\sqrt3, 0)$

**Correct:** 3
**Explain:** Horizontal means $2x + y = 0$, i.e. $y = -2x$. Substitute in the curve: $x^2 - 2x^2 + 4x^2 = 3x^2 = 3$, so $x = \pm1$, giving $(1, -2)$ and $(-1, 2)$. Option 4 solves $x + 2y = 0$ instead: those are the **vertical** tangents.

---

## Second Derivatives Implicitly

To find $y''$ on an implicit curve:

1. Find $y'$ implicitly.
2. Differentiate the formula for $y'$ again with respect to $x$, remembering that $y$ is still a function of $x$ (so each $y$ produces a $y'$).
3. **Substitute** the formula for $y'$, and simplify using the original equation if possible.

**Example.** On $x^2 + y^2 = 4$ we have $y' = -\frac xy$. Quotient rule:

$$y'' = -\frac{1\cdot y - x\,y'}{y^2} = -\frac{y - x\left(-\frac xy\right)}{y^2} = -\frac{y^2 + x^2}{y^3} = -\frac{4}{y^3},$$

using $x^2 + y^2 = 4$ in the last step.

---

## Check: Second Derivatives Implicitly

? On the circle $x^2 + y^2 = 25$, find $y''$ at the point $(3, 4)$.

**Answer:** $-\frac{25}{64}$

**Explain:** Exactly as on the card with $4$ replaced by $25$: $y'' = -\frac{x^2 + y^2}{y^3} = -\frac{25}{y^3}$. At $y = 4$: $-\frac{25}{64}$. Negative, as it should be at the top half of a circle, which bends downward.

---

## Check: Second Derivatives Implicitly

? On the hyperbola $x^2 - y^2 = 1$, find $y''$ in terms of $y$ only.

**Answer:** $-\frac{1}{y^3}$

**Explain:** $2x - 2yy' = 0$ gives $y' = \frac xy$. Then $y'' = \frac{y - xy'}{y^2} = \frac{y - \frac{x^2}{y}}{y^2} = \frac{y^2 - x^2}{y^3}$. The curve says $x^2 - y^2 = 1$, so $y^2 - x^2 = -1$ and $y'' = -\frac{1}{y^3}$.

---

## Derivative of an Inverse Function

Recall: if $f$ is **one-to-one**, it has an inverse $f^{-1}$, and $y = f(x) \iff x = f^{-1}(y)$.

**Theorem.** If $y = f(x)$ is one-to-one and differentiable with $f'(x_0) \neq 0$, then $f^{-1}$ is differentiable at $y_0 = f(x_0)$ and

$$\frac{dx}{dy}\Big|_{y = y_0} = \frac{1}{\dfrac{dy}{dx}\Big|_{x = x_0}}, \qquad\text{equivalently}\qquad (f^{-1})'(y_0) = \frac{1}{f'(x_0)}.$$

**Why.** Differentiate $f\left(f^{-1}(y)\right) = y$ with the chain rule: $f'\left(f^{-1}(y)\right)\cdot(f^{-1})'(y) = 1$. Divide. Geometrically, the graph of $f^{-1}$ is the mirror image of the graph of $f$ in $y = x$, and mirroring a line of slope $m$ gives slope $\frac1m$.

**Example.** $f(x) = x^2$ for $x \ge 0$ has $f^{-1}(x) = \sqrt x$, and

$$(f^{-1})'(x) = \frac{1}{f'(f^{-1}(x))} = \frac{1}{2f^{-1}(x)} = \frac{1}{2\sqrt x},$$

the derivative of $\sqrt x$ from Part 1. In the same way $(\ln x)' = \frac{1}{e^{\ln x}} = \frac1x$, since $\ln$ is the inverse of $e^x$.

**Often $f^{-1}$ has no formula**, but we only need its slope at one point. Then use this recipe for $(f^{-1})'(b)$:

1. **Solve $f(a) = b$** for $a$ (usually by spotting a simple value), so $f^{-1}(b) = a$.
2. **Compute $f'(a)$.**
3. $(f^{-1})'(b) = \frac{1}{f'(a)}$.

---

## Worked Example: An Inverse With No Formula

? Find $(f^{-1})'\left(\frac13\right)$ where $f(x) = \dfrac{x^{11}}{x^{10} + 2}$.

**Step:** Solve $f(x) = \frac13$: $\frac{x^{11}}{x^{10} + 2} = \frac13$, i.e. $3x^{11} = x^{10} + 2$.

**Step:** Try simple values: $x = 1$ gives $3 = 1 + 2$. So $f(1) = \frac13$ and $f^{-1}\left(\frac13\right) = 1$.

**Step:** Quotient rule: $f'(x) = \frac{11x^{10}(x^{10} + 2) - x^{11}\cdot10x^9}{(x^{10} + 2)^2}$. At $x = 1$: $\frac{11\cdot3 - 10}{9} = \frac{23}{9}$.

**Step:** Invert: $(f^{-1})'\left(\frac13\right) = \frac{1}{f'(1)} = \frac{9}{23}$.

**Answer:** $(f^{-1})'\left(\frac13\right) = \frac{9}{23} \approx 0.391$. We never needed a formula for $f^{-1}$.

---

## Check: Derivative of an Inverse

? Find $(f^{-1})'(1)$ where $f(x) = \sqrt{x^3 + x^2 + x + 1}$.

**Answer:** $2$

**Explain:** Solve $f(x) = 1$: $x^3 + x^2 + x + 1 = 1$, so $x(x^2 + x + 1) = 0$ and $x = 0$ (the quadratic has no real roots). So $f^{-1}(1) = 0$. Chain rule: $f'(x) = \frac{3x^2 + 2x + 1}{2\sqrt{x^3 + x^2 + x + 1}}$, so $f'(0) = \frac12$. Hence $(f^{-1})'(1) = \frac{1}{1/2} = 2$.

---

## Check: Derivative of an Inverse

? Let $f(x) = x^3 + x + 1$. Find $(f^{-1})'(3)$.

**Answer:** $\frac14$

**Explain:** Solve $x^3 + x + 1 = 3$: $x = 1$ works ($1 + 1 + 1 = 3$). $f'(x) = 3x^2 + 1$, so $f'(1) = 4$, and $(f^{-1})'(3) = \frac14$. The common slip is $\frac{1}{f'(3)} = \frac{1}{28}$: $f'$ must be taken at $f^{-1}(3) = 1$, not at $3$.

---

## Check: Derivative of an Inverse

? The graph of a one-to-one function $f$ passes through $(1, 3)$ with tangent slope $4$ there. What can you say about $f^{-1}$?

1. $f^{-1}$ passes through $(1, 3)$ with slope $\frac14$.
2. $f^{-1}$ passes through $(3, 1)$ with slope $4$.
3. $f^{-1}$ passes through $(3, 1)$ with slope $-4$.
4. $f^{-1}$ passes through $(3, 1)$ with slope $-\frac14$.
5. $f^{-1}$ passes through $(3, 1)$ with slope $\frac14$.

**Correct:** 5
**Explain:** Mirroring in $y = x$ swaps the coordinates, so $(1, 3)$ becomes $(3, 1)$, and the slope becomes its reciprocal: $(f^{-1})'(3) = \frac{1}{f'(1)} = \frac14$. Not the negative reciprocal (option 4): that is the slope of a **perpendicular** line.

---

## Check: Last Questions

? Find $\dfrac{dy}{dx}$ at the point $(0, 1)$ if $e^{xy} = x + y$.

**Answer:** $0$

**Explain:** Point check: $e^0 = 1 = 0 + 1$. Differentiate: $e^{xy}(y + xy') = 1 + y'$. At $(0, 1)$: $1\cdot(1 + 0) = 1 + y'$, so $y' = 0$. (Substituting the point **before** solving for $y'$ saves algebra.)

---

## Check: Last Questions

? Let $f(x) = e^x + x$. Find $(f^{-1})'(1)$.

**Answer:** $\frac12$

**Explain:** $f(0) = 1 + 0 = 1$, so $f^{-1}(1) = 0$. $f'(x) = e^x + 1$, so $f'(0) = 2$ and $(f^{-1})'(1) = \frac12$.

---

## Stewart Warm-up

The next checks are exercises from Stewart's *Calculus* (8th ed.), §2.6, §6.1 and §6.4. (The §2.6 homework, #1–48, has its own practice set.) Before each one, ask:

1. Is $y$ **tangled** with $x$ in an equation? Differentiate both sides; every $y$-term gets a $y'$.
2. Is a **point** given? Check it is on the curve, then substitute (often before solving).
3. Is it **$(f^{-1})'(b)$**? Solve $f(a) = b$ first, then $\frac{1}{f'(a)}$.

---

## Check: Stewart Warm-up

? **From Stewart §2.6 #57.** The equation $x^2 - xy + y^2 = 3$ represents a "rotated ellipse". It crosses the $x$-axis at $(\pm\sqrt3, 0)$. Show that the tangent lines at these points are parallel: find their common slope.

**Answer:** $2$

**Explain:** Differentiate: $2x - (y + xy') + 2yy' = 0$, so $y'(2y - x) = y - 2x$ and $y' = \frac{y - 2x}{2y - x}$. At $(\sqrt3, 0)$: $\frac{-2\sqrt3}{-\sqrt3} = 2$. At $(-\sqrt3, 0)$: $\frac{2\sqrt3}{\sqrt3} = 2$. Equal slopes, so the tangents are parallel.

---

## Check: Stewart Warm-up

? **From Stewart §2.6 #59.** Find all points on the curve $x^2y^2 + xy = 2$ where the slope of the tangent line is $-1$.

1. $(1, 1)$ only
2. $(1, 1)$ and $(-1, -1)$
3. $(1, -1)$ and $(-1, 1)$
4. $(2, 1)$ and $(-2, -1)$
5. No such points

**Correct:** 2
**Explain:** Differentiate: $2xy^2 + 2x^2yy' + y + xy' = 0$, so $y'(2x^2y + x) = -(2xy^2 + y)$, i.e. $y' = -\frac{y(2xy + 1)}{x(2xy + 1)} = -\frac yx$. Slope $-1$ means $y = x$. Then $x^4 + x^2 = 2$, so $x^2 = 1$: the points $(1, 1)$ and $(-1, -1)$. Option 3 has slope $+1$ and is not even on the curve ($1 - 1 \neq 2$).

---

## Check: Stewart Warm-up

? **From Stewart §6.1 #39.** Find $(f^{-1})'(a)$ for $f(x) = 3x^3 + 4x^2 + 6x + 5$, $a = 5$.

**Answer:** $\frac16$

**Explain:** $f(0) = 5$, so $f^{-1}(5) = 0$. $f'(x) = 9x^2 + 8x + 6$, so $f'(0) = 6$, and $(f^{-1})'(5) = \frac16$.

---

## Check: Stewart Warm-up

? **From Stewart §6.1 #43.** If $f(4) = 5$ and $f'(4) = \frac23$, find $(f^{-1})'(5)$.

**Answer:** $\frac32$

**Explain:** $f(4) = 5$ means $f^{-1}(5) = 4$. So $(f^{-1})'(5) = \frac{1}{f'(4)} = \frac{1}{2/3} = \frac32$.

---

## Check: Stewart Warm-up

? **From Stewart §6.4 #89.** If $f(x) = 2x + \ln x$ and $g = f^{-1}$, find $g'(2)$.

**Answer:** $\frac13$

**Explain:** $f(1) = 2 + 0 = 2$, so $g(2) = 1$. $f'(x) = 2 + \frac1x$, so $f'(1) = 3$ and $g'(2) = \frac13$.

---

## Check: Stewart Warm-up

? **From Stewart §6.4 #55.** Find $y'$ if $y = \ln(x^2 + y^2)$. Enter it in terms of $x$ and $y$.

**Answer:** $\frac{2x}{x^2 + y^2 - 2y}$

**Explain:** Differentiate: $y' = \frac{2x + 2yy'}{x^2 + y^2}$. Multiply out: $y'(x^2 + y^2) = 2x + 2yy'$, so $y'(x^2 + y^2 - 2y) = 2x$ and $y' = \frac{2x}{x^2 + y^2 - 2y}$.

---

## Wrap-Up

Your cheat sheet for this lesson:

- **Implicit differentiation:** differentiate both sides in $x$; $\frac{d}{dx}g(y) = g'(y)\,y'$; products like $xy$ need the product rule ($y + xy'$).
- **Then:** collect the $y'$ terms, factor, divide. Check the point is on the curve; substitute it (even before solving).
- **Tangent line:** $y = y_0 + y'(x_0, y_0)(x - x_0)$. Horizontal where the top of $y'$ is $0$.
- **Second derivative:** differentiate $y'$ again, replace $y'$ by its formula, use the curve's equation to simplify.
- **Inverse:** $(f^{-1})'(b) = \frac{1}{f'(a)}$ with $f(a) = b$. Find $a$ first (spot a simple root); never $\frac{1}{f'(b)}$.

Next up: **Derivatives, Part 5: Taylor Expansion and Linear Approximation.** Higher derivatives at one point rebuild a whole function as a polynomial; its first-degree version is the tangent line, used to approximate values like $\sqrt{4.05}$.

---

## Check: Final

? A curve is given by $x^2 + 3xy + y^3 = 5$. Find $\dfrac{dy}{dx}$ at the point $(1, 1)$.

**Answer:** $-\frac56$

**Explain:** Point check: $1 + 3 + 1 = 5$. Differentiate: $2x + 3(y + xy') + 3y^2y' = 0$. At $(1, 1)$: $2 + 3 + 3y' + 3y' = 0$, so $6y' = -5$ and $y' = -\frac56$.
