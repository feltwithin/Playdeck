## Welcome

This is the second **practice set** for Chapter 3 (Differentiation), with a full worked solution to every exercise.

- **Stewart §2.6 #1–48**, pages 166–167: implicit differentiation. This is Prof. Van's homework, so it comes first. Tools from **Derivatives, Part 4**.
- **Stewart §2.9** (a selection): linear approximation and differentials, from **Derivatives, Part 5**. Not assigned, but this is the slides' last topic and a likely exam question.

**How the cards work.** Try each exercise on paper first. Typed exercises: enter your answer (any equivalent form is accepted), and the solution appears after you submit. Exercises with several parts or a proof reveal one step at a time.

**Typing tips.** Bracket function arguments: `\sin(y)\cos(x)`, not `\sin y\cos x`. An implicit derivative may contain both $x$ and $y$. If you simplified with the curve's own equation (say, replaced $x^2 + 4y^2$ by $4$), your formula can look different from the key yet be correct on the curve; the cards accept the common forms of each answer.

---

## Part 1: Implicit and Explicit (#1–4)

**(a)** Find $y'$ by implicit differentiation. **(b)** Solve the equation explicitly for $y$ and differentiate to get $y'$ in terms of $x$. **(c)** Check that your solutions to parts (a) and (b) are consistent by substituting the expression for $y$ into your solution for part (a).

The point of these four: implicit differentiation gives the **same slopes** as the explicit formula, without solving for $y$.

---

## §2.6 Exercise 1

? **From Stewart §2.6 #1.** Do parts (a)–(c) for $9x^2 - y^2 = 1$.

**Step:** (a) Differentiate: $18x - 2yy' = 0$, so $y' = \frac{9x}{y}$.

**Step:** (b) Solve: $y^2 = 9x^2 - 1$, so $y = \pm\sqrt{9x^2 - 1}$ (two branches). Then $y' = \pm\frac{18x}{2\sqrt{9x^2 - 1}} = \pm\frac{9x}{\sqrt{9x^2 - 1}}$.

**Answer:** (c) Substitute $y = \pm\sqrt{9x^2 - 1}$ into (a): $\frac{9x}{\pm\sqrt{9x^2 - 1}}$, the same as (b) on each branch.

---

## §2.6 Exercise 2

? **From Stewart §2.6 #2.** Do parts (a)–(c) for $2x^2 + x + xy = 1$.

**Step:** (a) Differentiate ($xy$ by the product rule): $4x + 1 + y + xy' = 0$, so $y' = -\frac{4x + 1 + y}{x}$.

**Step:** (b) Solve: $xy = 1 - x - 2x^2$, so $y = \frac1x - 1 - 2x$ and $y' = -\frac{1}{x^2} - 2$.

**Answer:** (c) Substitute into (a): $4x + 1 + \frac1x - 1 - 2x = 2x + \frac1x$, and $-\frac{2x + 1/x}{x} = -2 - \frac{1}{x^2}$. They agree.

---

## §2.6 Exercise 3

? **From Stewart §2.6 #3.** Do parts (a)–(c) for $\sqrt{x} + \sqrt{y} = 1$.

**Step:** (a) Differentiate: $\frac{1}{2\sqrt x} + \frac{y'}{2\sqrt y} = 0$, so $y' = -\frac{\sqrt y}{\sqrt x}$.

**Step:** (b) Solve: $\sqrt y = 1 - \sqrt x$, so $y = (1 - \sqrt x)^2$ and $y' = 2(1 - \sqrt x)\cdot\left(-\frac{1}{2\sqrt x}\right) = -\frac{1 - \sqrt x}{\sqrt x}$.

**Answer:** (c) Substitute $\sqrt y = 1 - \sqrt x$ into (a): $-\frac{1 - \sqrt x}{\sqrt x}$, the same.

---

## §2.6 Exercise 4

? **From Stewart §2.6 #4.** Do parts (a)–(c) for $\dfrac2x - \dfrac1y = 4$.

**Step:** (a) Differentiate: $-\frac{2}{x^2} + \frac{y'}{y^2} = 0$, so $y' = \frac{2y^2}{x^2}$.

**Step:** (b) Solve: $\frac1y = \frac2x - 4 = \frac{2 - 4x}{x}$, so $y = \frac{x}{2 - 4x}$. Quotient rule: $y' = \frac{(2 - 4x) + 4x}{(2 - 4x)^2} = \frac{2}{(2 - 4x)^2}$.

**Answer:** (c) Substitute: $\frac{2}{x^2}\cdot\frac{x^2}{(2 - 4x)^2} = \frac{2}{(2 - 4x)^2}$. They agree.

---

## Part 2: Find $dy/dx$ (#5–24)

**Find $dy/dx$ by implicit differentiation.** The method:

1. Differentiate both sides with respect to $x$. Every function of $y$ gets a factor $y'$; products like $xy$ need the product rule; $\sin(xy)$ needs the chain rule **and** the product rule.
2. Move all $y'$ terms to one side, factor, divide.

Different but correct routes (for example, clearing a fraction first) can give formulas that look different; they agree at every point of the curve.

---

## §2.6 Exercise 5

? **From Stewart §2.6 #5.** Find $\dfrac{dy}{dx}$ by implicit differentiation: $x^2 - 4xy + y^2 = 4$.

**Answer:** $\frac{2y - x}{y - 2x}$

**Explain:** $2x - 4(y + xy') + 2yy' = 0$. Collect: $y'(2y - 4x) = 4y - 2x$. Divide (and cancel the $2$): $y' = \frac{2y - x}{y - 2x}$.

---

## §2.6 Exercise 6

? **From Stewart §2.6 #6.** Find $\dfrac{dy}{dx}$: $2x^2 + xy - y^2 = 2$.

**Answer:** $\frac{4x + y}{2y - x}$

**Explain:** $4x + y + xy' - 2yy' = 0$. Collect: $y'(x - 2y) = -(4x + y)$, so $y' = \frac{4x + y}{2y - x}$.

---

## §2.6 Exercise 7

? **From Stewart §2.6 #7.** Find $\dfrac{dy}{dx}$: $x^4 + x^2y^2 + y^3 = 5$.

**Answer:** $-\frac{4x^3 + 2xy^2}{2x^2y + 3y^2}$

**Explain:** $4x^3 + (2xy^2 + x^2\cdot2yy') + 3y^2y' = 0$. Collect: $y'(2x^2y + 3y^2) = -(4x^3 + 2xy^2)$. Divide.

---

## §2.6 Exercise 8

? **From Stewart §2.6 #8.** Find $\dfrac{dy}{dx}$: $x^3 - xy^2 + y^3 = 1$.

**Answer:** $\frac{y^2 - 3x^2}{3y^2 - 2xy}$

**Explain:** $3x^2 - (y^2 + x\cdot2yy') + 3y^2y' = 0$. Collect: $y'(3y^2 - 2xy) = y^2 - 3x^2$. Divide.

---

## §2.6 Exercise 9

? **From Stewart §2.6 #9.** Find $\dfrac{dy}{dx}$: $\dfrac{x^2}{x + y} = y^2 + 1$.

**Answer:** $\frac{2x - y^2 - 1}{2xy + 3y^2 + 1}$

**Answer:** $\frac{x^2 + 2xy}{x^2 + 2y(x + y)^2}$

**Explain:** Clear the fraction first: $x^2 = (y^2 + 1)(x + y)$. Differentiate: $2x = 2yy'(x + y) + (y^2 + 1)(1 + y')$. Collect: $2x - y^2 - 1 = y'(2xy + 2y^2 + y^2 + 1)$, so $y' = \frac{2x - y^2 - 1}{2xy + 3y^2 + 1}$. (Using the quotient rule on the original instead gives $\frac{x^2 + 2xy}{x^2 + 2y(x + y)^2}$, equal on the curve.)

---

## §2.6 Exercise 10

? **From Stewart §2.6 #10.** Find $\dfrac{dy}{dx}$: $y^5 + x^2y^3 = 1 + x^4y$.

**Answer:** $\frac{4x^3y - 2xy^3}{5y^4 + 3x^2y^2 - x^4}$

**Explain:** $5y^4y' + 2xy^3 + 3x^2y^2y' = 4x^3y + x^4y'$. Collect: $y'(5y^4 + 3x^2y^2 - x^4) = 4x^3y - 2xy^3$. Divide.

---

## §2.6 Exercise 11

? **From Stewart §2.6 #11.** Find $\dfrac{dy}{dx}$: $y\cos x = x^2 + y^2$.

**Answer:** $\frac{2x + y\sin(x)}{\cos(x) - 2y}$

**Explain:** Product rule on the left: $y'\cos x - y\sin x = 2x + 2yy'$. Collect: $y'(\cos x - 2y) = 2x + y\sin x$. Divide.

---

## §2.6 Exercise 12

? **From Stewart §2.6 #12.** Find $\dfrac{dy}{dx}$: $\cos(xy) = 1 + \sin y$.

**Answer:** $-\frac{y\sin(xy)}{\cos(y) + x\sin(xy)}$

**Explain:** Chain rule, then the product rule inside: $-\sin(xy)\,(y + xy') = \cos y\cdot y'$. Collect: $-y\sin(xy) = y'(\cos y + x\sin(xy))$. Divide.

---

## §2.6 Exercise 13

? **From Stewart §2.6 #13.** Find $\dfrac{dy}{dx}$: $\sqrt{x + y} = x^4 + y^4$.

**Answer:** $\frac{8x^3\sqrt{x + y} - 1}{1 - 8y^3\sqrt{x + y}}$

**Explain:** $\frac{1 + y'}{2\sqrt{x + y}} = 4x^3 + 4y^3y'$. Multiply by $2\sqrt{x + y}$: $1 + y' = 8x^3\sqrt{x + y} + 8y^3\sqrt{x + y}\,y'$. Collect: $y'\left(1 - 8y^3\sqrt{x + y}\right) = 8x^3\sqrt{x + y} - 1$. Divide.

---

## §2.6 Exercise 14

? **From Stewart §2.6 #14.** Find $\dfrac{dy}{dx}$: $y\sin(x^2) = x\sin(y^2)$.

**Answer:** $\frac{\sin(y^2) - 2xy\cos(x^2)}{\sin(x^2) - 2xy\cos(y^2)}$

**Explain:** Product and chain rules on both sides: $y'\sin(x^2) + y\cos(x^2)\cdot2x = \sin(y^2) + x\cos(y^2)\cdot2yy'$. Collect: $y'\left(\sin(x^2) - 2xy\cos(y^2)\right) = \sin(y^2) - 2xy\cos(x^2)$.

---

## §2.6 Exercise 15

? **From Stewart §2.6 #15.** Find $\dfrac{dy}{dx}$: $\tan(x/y) = x + y$.

**Answer:** $\frac{y\sec^2(\frac{x}{y}) - y^2}{y^2 + x\sec^2(\frac{x}{y})}$

**Explain:** Chain rule with the quotient rule inside: $\sec^2\!\left(\frac xy\right)\cdot\frac{y - xy'}{y^2} = 1 + y'$. Multiply by $y^2$: $\sec^2\!\left(\frac xy\right)(y - xy') = y^2 + y^2y'$. Collect: $y'\left(y^2 + x\sec^2\frac xy\right) = y\sec^2\frac xy - y^2$.

---

## §2.6 Exercise 16

? **From Stewart §2.6 #16.** Find $\dfrac{dy}{dx}$: $xy = \sqrt{x^2 + y^2}$.

**Answer:** $\frac{x - y\sqrt{x^2 + y^2}}{x\sqrt{x^2 + y^2} - y}$

**Answer:** $\frac{x - xy^2}{x^2y - y}$

**Explain:** $y + xy' = \frac{x + yy'}{\sqrt{x^2 + y^2}}$. Multiply by $\sqrt{x^2 + y^2}$ and collect: $y'\left(x\sqrt{x^2 + y^2} - y\right) = x - y\sqrt{x^2 + y^2}$. (Squaring first, $x^2y^2 = x^2 + y^2$, gives $y' = \frac{x - xy^2}{x^2y - y}$, equal on the curve.)

---

## §2.6 Exercise 17

? **From Stewart §2.6 #17.** Find $\dfrac{dy}{dx}$: $\sqrt{xy} = 1 + x^2y$.

**Answer:** $\frac{4xy\sqrt{xy} - y}{x - 2x^2\sqrt{xy}}$

**Explain:** $\frac{y + xy'}{2\sqrt{xy}} = 2xy + x^2y'$. Multiply by $2\sqrt{xy}$: $y + xy' = 4xy\sqrt{xy} + 2x^2\sqrt{xy}\,y'$. Collect: $y'\left(x - 2x^2\sqrt{xy}\right) = 4xy\sqrt{xy} - y$.

---

## §2.6 Exercise 18

? **From Stewart §2.6 #18.** Find $\dfrac{dy}{dx}$: $x\sin y + y\sin x = 1$.

**Answer:** $-\frac{\sin(y) + y\cos(x)}{x\cos(y) + \sin(x)}$

**Explain:** Two products: $\sin y + x\cos y\,y' + y'\sin x + y\cos x = 0$. Collect: $y'(x\cos y + \sin x) = -(\sin y + y\cos x)$.

---

## §2.6 Exercise 19

? **From Stewart §2.6 #19.** Find $\dfrac{dy}{dx}$: $\sin(xy) = \cos(x + y)$.

**Answer:** $-\frac{y\cos(xy) + \sin(x + y)}{x\cos(xy) + \sin(x + y)}$

**Explain:** $\cos(xy)(y + xy') = -\sin(x + y)(1 + y')$. Collect the $y'$ terms: $y'\left(x\cos(xy) + \sin(x + y)\right) = -\left(y\cos(xy) + \sin(x + y)\right)$.

---

## §2.6 Exercise 20

? **From Stewart §2.6 #20.** Find $\dfrac{dy}{dx}$: $\tan(x - y) = \dfrac{y}{1 + x^2}$.

**Answer:** $\frac{(1 + x^2)^2\sec^2(x - y) + 2xy}{(1 + x^2) + (1 + x^2)^2\sec^2(x - y)}$

**Answer:** $\frac{2x\tan(x - y) + (1 + x^2)\sec^2(x - y)}{1 + (1 + x^2)\sec^2(x - y)}$

**Explain:** Left: $\sec^2(x - y)(1 - y')$. Right, quotient rule: $\frac{y'(1 + x^2) - 2xy}{(1 + x^2)^2}$. Multiply by $(1 + x^2)^2$ and collect: $y'\left[(1 + x^2) + (1 + x^2)^2\sec^2(x - y)\right] = (1 + x^2)^2\sec^2(x - y) + 2xy$. (Clearing the fraction first, $(1 + x^2)\tan(x - y) = y$, gives the second form.)

---

## §2.6 Exercise 21

? **From Stewart §2.6 #21.** If $f(x) + x^2[f(x)]^3 = 10$ and $f(1) = 2$, find $f'(1)$.

**Answer:** $-\frac{16}{13}$

**Explain:** Differentiate: $f'(x) + 2x[f(x)]^3 + x^2\cdot3[f(x)]^2f'(x) = 0$. At $x = 1$, $f(1) = 2$: $f'(1) + 16 + 12f'(1) = 0$, so $f'(1) = -\frac{16}{13}$.

---

## §2.6 Exercise 22

? **From Stewart §2.6 #22.** If $g(x) + x\sin g(x) = x^2$, find $g'(0)$.

**Answer:** $0$

**Explain:** At $x = 0$: $g(0) + 0 = 0$, so $g(0) = 0$. Differentiate: $g' + \sin g + x\cos g\cdot g' = 2x$. At $0$: $g'(0) + \sin0 + 0 = 0$, so $g'(0) = 0$.

---

## §2.6 Exercise 23

? **From Stewart §2.6 #23.** Regard $y$ as the independent variable and $x$ as the dependent variable, and use implicit differentiation to find $\dfrac{dx}{dy}$: $x^4y^2 - x^3y + 2xy^3 = 0$.

**Answer:** $\frac{x^3 - 2x^4y - 6xy^2}{4x^3y^2 - 3x^2y + 2y^3}$

**Explain:** Now every $x$-term gets a factor $x' = \frac{dx}{dy}$. Differentiate in $y$: $4x^3x'y^2 + 2x^4y - (3x^2x'y + x^3) + (2x'y^3 + 6xy^2) = 0$. Collect: $x'(4x^3y^2 - 3x^2y + 2y^3) = x^3 - 2x^4y - 6xy^2$.

---

## §2.6 Exercise 24

? **From Stewart §2.6 #24.** Regard $y$ as the independent variable and find $\dfrac{dx}{dy}$: $y\sec x = x\tan y$.

**Answer:** $\frac{x\sec^2(y) - \sec(x)}{y\sec(x)\tan(x) - \tan(y)}$

**Explain:** Differentiate in $y$, with $x' = \frac{dx}{dy}$: $\sec x + y\sec x\tan x\cdot x' = x'\tan y + x\sec^2y$. Collect: $x'(y\sec x\tan x - \tan y) = x\sec^2y - \sec x$.

---

## Part 3: Tangent Lines (#25–34)

**Use implicit differentiation to find an equation of the tangent line to the curve at the given point.** Substitute the point **as soon as** you have differentiated: you then solve a linear equation in one number, $y'$, instead of a formula. Enter each line as $y = mx + b$.

---

## §2.6 Exercise 25

? **From Stewart §2.6 #25.** Find the tangent line to $y\sin2x = x\cos2y$ at $\left(\frac\pi2, \frac\pi4\right)$.

**Answer:** $y = \frac12x$

**Explain:** $y'\sin2x + 2y\cos2x = \cos2y - 2x\sin2y\,y'$. At the point: $\sin\pi = 0$, $\cos\pi = -1$, $\cos\frac\pi2 = 0$, $\sin\frac\pi2 = 1$. So $0 - \frac\pi2 = 0 - \pi y'$, giving $y' = \frac12$. Then $y = \frac\pi4 + \frac12\left(x - \frac\pi2\right) = \frac12x$.

---

## §2.6 Exercise 26

? **From Stewart §2.6 #26.** Find the tangent line to $\sin(x + y) = 2x - 2y$ at $(\pi, \pi)$.

**Answer:** $y = \frac13x + \frac{2\pi}{3}$

**Explain:** $\cos(x + y)(1 + y') = 2 - 2y'$. At $(\pi, \pi)$, $\cos2\pi = 1$: $1 + y' = 2 - 2y'$, so $y' = \frac13$. Then $y = \pi + \frac13(x - \pi)$.

---

## §2.6 Exercise 27

? **From Stewart §2.6 #27.** Find the tangent line to the hyperbola $x^2 - xy - y^2 = 1$ at $(2, 1)$.

**Answer:** $y = \frac34x - \frac12$

**Explain:** $2x - (y + xy') - 2yy' = 0$. At $(2, 1)$: $4 - 1 - 2y' - 2y' = 0$, so $y' = \frac34$. Then $y = 1 + \frac34(x - 2)$.

---

## §2.6 Exercise 28

? **From Stewart §2.6 #28.** Find the tangent line to the ellipse $x^2 + 2xy + 4y^2 = 12$ at $(2, 1)$.

**Answer:** $y = -\frac12x + 2$

**Explain:** $2x + 2(y + xy') + 8yy' = 0$. At $(2, 1)$: $4 + 2 + 4y' + 8y' = 0$, so $y' = -\frac12$. Then $y = 1 - \frac12(x - 2)$.

---

## §2.6 Exercise 29

? **From Stewart §2.6 #29.** Find the tangent line to the cardioid $x^2 + y^2 = (2x^2 + 2y^2 - x)^2$ at $\left(0, \frac12\right)$.

**Answer:** $y = x + \frac12$

**Explain:** $2x + 2yy' = 2(2x^2 + 2y^2 - x)(4x + 4yy' - 1)$. At $\left(0, \frac12\right)$ the bracket is $\frac12$: $y' = 2\cdot\frac12\cdot(2y' - 1) = 2y' - 1$, so $y' = 1$. Then $y = \frac12 + x$.

---

## §2.6 Exercise 30

? **From Stewart §2.6 #30.** Find the tangent line to the astroid $x^{2/3} + y^{2/3} = 4$ at $\left(-3\sqrt3, 1\right)$.

**Answer:** $y = \frac{1}{\sqrt3}x + 4$

**Explain:** $\frac23x^{-1/3} + \frac23y^{-1/3}y' = 0$, so $y' = -\left(\frac yx\right)^{1/3}$. Here $\frac yx = -\frac{1}{3\sqrt3} = -\frac{1}{3^{3/2}}$, whose cube root is $-\frac{1}{\sqrt3}$. So $y' = \frac{1}{\sqrt3}$ and $y = 1 + \frac{1}{\sqrt3}(x + 3\sqrt3) = \frac{x}{\sqrt3} + 4$.

---

## §2.6 Exercise 31

? **From Stewart §2.6 #31.** Find the tangent line to the lemniscate $2(x^2 + y^2)^2 = 25(x^2 - y^2)$ at $(3, 1)$.

**Answer:** $y = -\frac{9}{13}x + \frac{40}{13}$

**Explain:** $4(x^2 + y^2)(2x + 2yy') = 25(2x - 2yy')$. At $(3, 1)$, $x^2 + y^2 = 10$: $40(6 + 2y') = 25(6 - 2y')$, i.e. $240 + 80y' = 150 - 50y'$, so $y' = -\frac{9}{13}$. Then $y = 1 - \frac{9}{13}(x - 3)$.

---

## §2.6 Exercise 32

? **From Stewart §2.6 #32.** Find the tangent line to the devil's curve $y^2(y^2 - 4) = x^2(x^2 - 5)$ at $(0, -2)$.

**Answer:** $y = -2$

**Explain:** Expand: $y^4 - 4y^2 = x^4 - 5x^2$. Differentiate: $(4y^3 - 8y)y' = 4x^3 - 10x$. At $(0, -2)$: $(-32 + 16)y' = 0$, so $y' = 0$: a horizontal tangent, $y = -2$.

---

## §2.6 Exercise 33

? **From Stewart §2.6 #33.** (a) The curve with equation $y^2 = 5x^4 - x^2$ is called a kampyle of Eudoxus. Find an equation of the tangent line to this curve at the point $(1, 2)$. (Part (b), graphing, is skipped.)

**Answer:** $y = \frac92x - \frac52$

**Explain:** $2yy' = 20x^3 - 2x$. At $(1, 2)$: $4y' = 18$, so $y' = \frac92$. Then $y = 2 + \frac92(x - 1)$.

---

## §2.6 Exercise 34

? **From Stewart §2.6 #34.** The curve $y^2 = x^3 + 3x^2$ is called the Tschirnhausen cubic. (a) Find an equation of the tangent line at $(1, -2)$. (b) At what points does this curve have horizontal tangents? (Part (c), graphing, is skipped.)

**Step:** Differentiate: $2yy' = 3x^2 + 6x$.

**Step:** (a) At $(1, -2)$: $-4y' = 9$, so $y' = -\frac94$, and $y = -2 - \frac94(x - 1) = -\frac94x + \frac14$.

**Step:** (b) Horizontal: $3x^2 + 6x = 0$ with $y \neq 0$. So $x = 0$ or $x = -2$. At $x = 0$, $y = 0$, where $y'$ is $\frac00$ (the curve crosses itself there), so that point does not count.

**Answer:** (a) $y = -\frac94x + \frac14$. (b) At $x = -2$: $y^2 = -8 + 12 = 4$, so the points $(-2, 2)$ and $(-2, -2)$.

---

## Part 4: Second and Higher Derivatives (#35–40)

**Find $y''$ by implicit differentiation.** Differentiate the formula for $y'$ again, replace $y'$ by its formula, then simplify, using the curve's equation where it helps (e.g. replace $x^2 + 4y^2$ by $4$).

---

## §2.6 Exercise 35

? **From Stewart §2.6 #35.** Find $y''$ by implicit differentiation: $x^2 + 4y^2 = 4$.

**Answer:** $-\frac{x^2 + 4y^2}{16y^3}$

**Answer:** $-\frac{1}{4y^3}$

**Explain:** $2x + 8yy' = 0$ gives $y' = -\frac{x}{4y}$. Quotient rule: $y'' = -\frac{4y - 4xy'}{16y^2} = -\frac{y - xy'}{4y^2}$. Substitute $y'$: $-\frac{y + \frac{x^2}{4y}}{4y^2} = -\frac{4y^2 + x^2}{16y^3}$. On the curve $x^2 + 4y^2 = 4$, so $y'' = -\frac{4}{16y^3} = -\frac{1}{4y^3}$.

---

## §2.6 Exercise 36

? **From Stewart §2.6 #36.** Find $y''$ by implicit differentiation: $x^2 + xy + y^2 = 3$.

**Answer:** $-\frac{6(x^2 + xy + y^2)}{(x + 2y)^3}$

**Answer:** $-\frac{18}{(x + 2y)^3}$

**Explain:** $y' = -\frac{2x + y}{x + 2y}$. Quotient rule: $y'' = -\frac{(2 + y')(x + 2y) - (2x + y)(1 + 2y')}{(x + 2y)^2} = -\frac{3y - 3xy'}{(x + 2y)^2}$. Substitute $y'$: $3y + \frac{3x(2x + y)}{x + 2y} = \frac{6(x^2 + xy + y^2)}{x + 2y}$. So $y'' = -\frac{6(x^2 + xy + y^2)}{(x + 2y)^3} = -\frac{18}{(x + 2y)^3}$ on the curve.

---

## §2.6 Exercise 37

? **From Stewart §2.6 #37.** Find $y''$ by implicit differentiation: $\sin y + \cos x = 1$.

**Answer:** $\frac{\cos(x)}{\cos(y)} + \frac{\sin^2(x)\sin(y)}{\cos^3(y)}$

**Explain:** $\cos y\,y' - \sin x = 0$, so $y' = \frac{\sin x}{\cos y}$. Quotient rule: $y'' = \frac{\cos x\cos y + \sin x\sin y\,y'}{\cos^2y}$. Substitute $y'$: $\frac{\cos x}{\cos y} + \frac{\sin^2x\sin y}{\cos^3y}$.

---

## §2.6 Exercise 38

? **From Stewart §2.6 #38.** Find $y''$ by implicit differentiation: $x^3 - y^3 = 7$.

**Answer:** $\frac{2x(y^3 - x^3)}{y^5}$

**Answer:** $-\frac{14x}{y^5}$

**Explain:** $3x^2 - 3y^2y' = 0$, so $y' = \frac{x^2}{y^2}$. Then $y'' = \frac{2xy^2 - x^2\cdot2yy'}{y^4} = \frac{2xy - 2x^2\frac{x^2}{y^2}}{y^3} = \frac{2x(y^3 - x^3)}{y^5}$. On the curve $y^3 - x^3 = -7$, so $y'' = -\frac{14x}{y^5}$.

---

## §2.6 Exercise 39

? **From Stewart §2.6 #39.** If $xy + y^3 = 1$, find the value of $y''$ at the point where $x = 0$.

**Answer:** $0$

**Explain:** At $x = 0$: $y^3 = 1$, so $y = 1$. First derivative: $y + xy' + 3y^2y' = 0$, so at $(0, 1)$: $1 + 3y' = 0$ and $y' = -\frac13$. Differentiate again: $2y' + xy'' + 6y(y')^2 + 3y^2y'' = 0$. At $(0, 1)$: $-\frac23 + \frac69 + 3y'' = 0$, so $y'' = 0$.

---

## §2.6 Exercise 40

? **From Stewart §2.6 #40.** If $x^2 + xy + y^3 = 1$, find the value of $y'''$ at the point where $x = 1$.

**Answer:** $42$

**Explain:** At $x = 1$: $y + y^3 = 0$, so $y = 0$. **Once:** $2x + y + xy' + 3y^2y' = 0$ gives $y' = -2$ at $(1, 0)$. **Twice:** $2 + 2y' + xy'' + 6y(y')^2 + 3y^2y'' = 0$ gives $2 - 4 + y'' = 0$, so $y'' = 2$. **Three times:** $3y'' + xy''' + 6(y')^3 + 18yy'y'' + 3y^2y''' = 0$ gives $6 + y''' - 48 = 0$, so $y''' = 42$.

---

## Part 5: Curves and Proofs (#41–48)

#41 is a computer-algebra exercise (plotting fanciful curves) and is skipped; #42(a) and (d) need a CAS too, so only its algebra parts are here. The rest use implicit differentiation to **prove** facts about tangent lines; the method is always: find $y'$ at a general point $(x_0, y_0)$, write the tangent line, simplify with the curve's equation.

---

## §2.6 Exercise 42

? **From Stewart §2.6 #42.** The curve $2y^3 + y^2 - y^5 = x^4 - 2x^3 + x^2$ has been likened to a bouncing wagon. (b) Find equations of the tangent lines at the points $(0, 1)$ and $(0, 2)$. (c) Find the exact $x$-coordinates of the points with horizontal tangents.

**Step:** Differentiate: $(6y^2 + 2y - 5y^4)\,y' = 4x^3 - 6x^2 + 2x$.

**Step:** (b) At $x = 0$ the right side is $0$. At $(0, 1)$ the bracket is $6 + 2 - 5 = 3 \neq 0$, so $y' = 0$; at $(0, 2)$ it is $24 + 4 - 80 = -52 \neq 0$, so $y' = 0$ too.

**Step:** (c) Horizontal tangents: $4x^3 - 6x^2 + 2x = 2x(2x - 1)(x - 1) = 0$.

**Answer:** (b) $y = 1$ and $y = 2$. (c) $x = 0$, $x = \frac12$, $x = 1$.

---

## §2.6 Exercise 43

? **From Stewart §2.6 #43.** Find the points on the lemniscate $2(x^2 + y^2)^2 = 25(x^2 - y^2)$ (Exercise 31) where the tangent is horizontal.

1. $(0, 0)$ only
2. $\left(\pm\frac{5}{\sqrt2}, 0\right)$
3. $\left(\pm\frac54, \pm\frac{5\sqrt3}{4}\right)$
4. $\left(\pm\frac{5\sqrt3}{4}, \pm\frac54\right)$
5. $(\pm3, \pm1)$

**Correct:** 4
**Explain:** From #31: $4(x^2 + y^2)(2x + 2yy') = 25(2x - 2yy')$. Setting $y' = 0$: $8x(x^2 + y^2) = 50x$. With $x \neq 0$: $x^2 + y^2 = \frac{25}{4}$. Put this into the curve: $2\cdot\frac{625}{16} = 25(x^2 - y^2)$, so $x^2 - y^2 = \frac{25}{8}$. Adding and subtracting: $x^2 = \frac{75}{16}$, $y^2 = \frac{25}{16}$. Option 3 swaps $x$ and $y$; option 2 are the points with **vertical** tangents.

---

## §2.6 Exercise 44

? **From Stewart §2.6 #44.** Show by implicit differentiation that the tangent to the ellipse $\dfrac{x^2}{a^2} + \dfrac{y^2}{b^2} = 1$ at the point $(x_0, y_0)$ is $\dfrac{x_0x}{a^2} + \dfrac{y_0y}{b^2} = 1$.

**Step:** Differentiate: $\frac{2x}{a^2} + \frac{2yy'}{b^2} = 0$, so at $(x_0, y_0)$: $y' = -\frac{b^2x_0}{a^2y_0}$.

**Step:** Tangent: $y - y_0 = -\frac{b^2x_0}{a^2y_0}(x - x_0)$. Multiply by $\frac{y_0}{b^2}$: $\frac{y_0y}{b^2} - \frac{y_0^2}{b^2} = -\frac{x_0x}{a^2} + \frac{x_0^2}{a^2}$.

**Step:** Rearrange: $\frac{x_0x}{a^2} + \frac{y_0y}{b^2} = \frac{x_0^2}{a^2} + \frac{y_0^2}{b^2}$.

**Answer:** The right side is $1$, because $(x_0, y_0)$ is on the ellipse. So the tangent is $\frac{x_0x}{a^2} + \frac{y_0y}{b^2} = 1$. (If $y_0 = 0$ the tangent is vertical, $x = \pm a$, which the formula also gives.)

---

## §2.6 Exercise 45

? **From Stewart §2.6 #45.** Find an equation of the tangent line to the hyperbola $\dfrac{x^2}{a^2} - \dfrac{y^2}{b^2} = 1$ at the point $(x_0, y_0)$.

**Step:** Differentiate: $\frac{2x}{a^2} - \frac{2yy'}{b^2} = 0$, so $y' = \frac{b^2x_0}{a^2y_0}$ at $(x_0, y_0)$.

**Step:** Tangent: $y - y_0 = \frac{b^2x_0}{a^2y_0}(x - x_0)$. Multiply by $\frac{y_0}{b^2}$ and rearrange: $\frac{x_0x}{a^2} - \frac{y_0y}{b^2} = \frac{x_0^2}{a^2} - \frac{y_0^2}{b^2}$.

**Answer:** $\dfrac{x_0x}{a^2} - \dfrac{y_0y}{b^2} = 1$, since $(x_0, y_0)$ is on the hyperbola. Same pattern as the ellipse in #44.

---

## §2.6 Exercise 46

? **From Stewart §2.6 #46.** Show that the sum of the $x$- and $y$-intercepts of any tangent line to the curve $\sqrt{x} + \sqrt{y} = \sqrt{c}$ is equal to $c$.

**Step:** Differentiate: $\frac{1}{2\sqrt x} + \frac{y'}{2\sqrt y} = 0$, so at $(x_0, y_0)$: $y' = -\frac{\sqrt{y_0}}{\sqrt{x_0}}$.

**Step:** Tangent: $y - y_0 = -\frac{\sqrt{y_0}}{\sqrt{x_0}}(x - x_0)$. Set $y = 0$: $x = x_0 + y_0\frac{\sqrt{x_0}}{\sqrt{y_0}} = x_0 + \sqrt{x_0y_0}$.

**Step:** Set $x = 0$: $y = y_0 + \frac{\sqrt{y_0}}{\sqrt{x_0}}x_0 = y_0 + \sqrt{x_0y_0}$.

**Answer:** Sum of the intercepts $= x_0 + 2\sqrt{x_0y_0} + y_0 = \left(\sqrt{x_0} + \sqrt{y_0}\right)^2 = \left(\sqrt c\right)^2 = c$.

---

## §2.6 Exercise 47

? **From Stewart §2.6 #47.** Show, using implicit differentiation, that any tangent line at a point $P$ to a circle with centre $O$ is perpendicular to the radius $OP$.

**Step:** Put $O$ at the origin: the circle is $x^2 + y^2 = r^2$. Differentiate: $2x + 2yy' = 0$, so the tangent at $P(x_0, y_0)$ has slope $-\frac{x_0}{y_0}$ (if $y_0 \neq 0$).

**Step:** The radius $OP$ has slope $\frac{y_0}{x_0}$ (if $x_0 \neq 0$).

**Step:** Product of the slopes: $-\frac{x_0}{y_0}\cdot\frac{y_0}{x_0} = -1$, so the lines are perpendicular.

**Answer:** Perpendicular at every point. The leftover cases: if $y_0 = 0$ the radius is horizontal and the tangent vertical; if $x_0 = 0$ the radius is vertical and the tangent horizontal. Perpendicular again.

---

## §2.6 Exercise 48

? **From Stewart §2.6 #48.** The Power Rule can be proved using implicit differentiation for the case where $n$ is a rational number, $n = p/q$, and $y = f(x) = x^n$ is assumed beforehand to be a differentiable function. If $y = x^{p/q}$, then $y^q = x^p$. Use implicit differentiation to show that $y' = \dfrac{p}{q}x^{(p/q) - 1}$.

**Step:** Differentiate $y^q = x^p$: $qy^{q-1}y' = px^{p-1}$, so $y' = \frac{p}{q}\cdot\frac{x^{p-1}}{y^{q-1}}$.

**Step:** Substitute $y = x^{p/q}$: $y^{q-1} = x^{p(q-1)/q} = x^{p - p/q}$.

**Answer:** $y' = \frac{p}{q}x^{(p-1) - (p - p/q)} = \frac{p}{q}x^{p/q - 1}$, the power rule for $n = \frac pq$.

---

## Part 6: Linear Approximation and Differentials (§2.9)

A selection from Stewart §2.9. The tools from **Derivatives, Part 5**:

- **Linearization:** $L(x) = f(a) + f'(a)(x - a)$; to estimate $f(b)$, pick an easy $a$ near $b$.
- **Differential:** $dy = f'(x)\,dx$, the change along the tangent; $\Delta y = f(x + \Delta x) - f(x)$, the change along the curve.
- **Errors:** error $\approx dy$, relative error $\frac{dy}{y}$, percentage error $100\frac{dy}{y}$.

---

## §2.9 Exercise 1

? **From Stewart §2.9 #1.** Find the linearization $L(x)$ of $f(x) = x^3 - x^2 + 3$ at $a = -2$.

**Answer:** $16x + 23$

**Explain:** $f(-2) = -8 - 4 + 3 = -9$. $f'(x) = 3x^2 - 2x$, so $f'(-2) = 12 + 4 = 16$. $L(x) = -9 + 16(x + 2) = 16x + 23$.

---

## §2.9 Exercise 4

? **From Stewart §2.9 #4.** Find the linearization $L(x)$ of $f(x) = \dfrac{2}{\sqrt{x^2 - 5}}$ at $a = 3$.

**Answer:** $-\frac34x + \frac{13}{4}$

**Explain:** $f(3) = \frac{2}{\sqrt4} = 1$. $f = 2(x^2 - 5)^{-1/2}$, so $f' = -2x(x^2 - 5)^{-3/2}$ and $f'(3) = -\frac{6}{8} = -\frac34$. $L(x) = 1 - \frac34(x - 3)$.

---

## §2.9 Exercise 5

? **From Stewart §2.9 #5.** Find the linear approximation of $f(x) = \sqrt{1 - x}$ at $a = 0$ and use it to approximate $\sqrt{0.9}$. (The book also asks for $\sqrt{0.99}$ and a graph.)

**Answer:** $0.95$

**Tolerance:** 0.0005

**Explain:** $f(0) = 1$, $f'(x) = -\frac{1}{2\sqrt{1 - x}}$, $f'(0) = -\frac12$. So $L(x) = 1 - \frac x2$. $\sqrt{0.9} = f(0.1) \approx 1 - 0.05 = 0.95$, and $\sqrt{0.99} = f(0.01) \approx 0.995$.

---

## §2.9 Exercise 6

? **From Stewart §2.9 #6.** Find the linear approximation of $g(x) = \sqrt[3]{1 + x}$ at $a = 0$ and use it to approximate $\sqrt[3]{0.95}$. (The book also asks for $\sqrt[3]{1.1}$.)

**Answer:** $0.9833$

**Tolerance:** 0.0001

**Explain:** $g(0) = 1$, $g'(x) = \frac13(1 + x)^{-2/3}$, $g'(0) = \frac13$. So $L(x) = 1 + \frac x3$. $\sqrt[3]{0.95} = g(-0.05) \approx 1 - \frac{0.05}{3} \approx 0.9833$, and $\sqrt[3]{1.1} \approx 1.0333$.

---

## §2.9 Exercise 15

? **From Stewart §2.9 #15.** (a) Find the differential $dy$ and (b) evaluate $dy$ for $y = \tan x$, $x = \pi/4$, $dx = -0.1$. Enter the value of $dy$.

**Answer:** $-0.2$

**Explain:** (a) $dy = \sec^2x\,dx$. (b) $\sec^2\frac\pi4 = 2$, so $dy = 2(-0.1) = -0.2$.

---

## §2.9 Exercise 17

? **From Stewart §2.9 #17.** (a) Find the differential $dy$ and (b) evaluate $dy$ for $y = \sqrt{3 + x^2}$, $x = 1$, $dx = -0.1$. Enter the value of $dy$.

**Answer:** $-0.05$

**Explain:** (a) $dy = \frac{x}{\sqrt{3 + x^2}}\,dx$. (b) At $x = 1$: $\frac12(-0.1) = -0.05$.

---

## §2.9 Exercise 20

? **From Stewart §2.9 #20.** Compute $\Delta y$ and $dy$ for $y = x - x^3$, $x = 0$, $\Delta x = -0.3$. Enter $\Delta y$. (The sketch is skipped.)

**Answer:** $-0.273$

**Explain:** $\Delta y = f(-0.3) - f(0) = (-0.3 + 0.027) - 0 = -0.273$. The differential is $dy = (1 - 3x^2)\,dx = 1\cdot(-0.3) = -0.3$: close to $\Delta y$, but the cubic term is missing.

---

## §2.9 Exercise 23

? **From Stewart §2.9 #23.** Use a linear approximation (or differentials) to estimate $(1.999)^4$.

**Answer:** $15.968$

**Tolerance:** 0.0005

**Explain:** $f(x) = x^4$ at $a = 2$: $f(2) = 16$, $f'(2) = 4\cdot8 = 32$. So $(1.999)^4 \approx 16 + 32(-0.001) = 15.968$.

---

## §2.9 Exercise 25

? **From Stewart §2.9 #25.** Use a linear approximation (or differentials) to estimate $\sqrt[3]{1001}$.

**Answer:** $10.0033$

**Tolerance:** 0.0001

**Explain:** $f(x) = \sqrt[3]{x}$ at $a = 1000$: $f(1000) = 10$, $f'(x) = \frac{1}{3x^{2/3}}$, $f'(1000) = \frac{1}{300}$. So $\sqrt[3]{1001} \approx 10 + \frac{1}{300} \approx 10.0033$.

---

## §2.9 Exercise 27

? **From Stewart §2.9 #27.** Use a linear approximation (or differentials) to estimate $\tan 2^\circ$.

**Answer:** $\frac{\pi}{90}$

**Tolerance:** 0.0001

**Explain:** Calculus needs **radians**: $2^\circ = \frac{2\pi}{180} = \frac{\pi}{90}$. Linearize $\tan x$ at $0$: $\tan0 = 0$, $\sec^20 = 1$, so $\tan x \approx x$. Hence $\tan2^\circ \approx \frac{\pi}{90} \approx 0.0349$.

---

## §2.9 Exercise 31

? **From Stewart §2.9 #31.** The edge of a cube was found to be $30$ cm with a possible error in measurement of $0.1$ cm. Use differentials to estimate the maximum possible error in computing (a) the volume of the cube, in cm³.

**Answer:** $270$

**Explain:** $V = x^3$, $dV = 3x^2\,dx = 3(900)(0.1) = 270$ cm³. Relative error $\frac{270}{27000} = 0.01$, i.e. $1\%$. (b) Surface area $S = 6x^2$: $dS = 12x\,dx = 36$ cm², relative error $\frac{36}{5400} = \frac{1}{150} \approx 0.67\%$.

---

## §2.9 Exercise 33

? **From Stewart §2.9 #33.** The circumference of a sphere was measured to be $84$ cm with a possible error of $0.5$ cm. (a) Use differentials to estimate the maximum error in the calculated surface area, in cm².

**Answer:** $\frac{84}{\pi}$

**Explain:** Write the area in terms of the circumference $C = 2\pi r$: $r = \frac{C}{2\pi}$, so $S = 4\pi r^2 = \frac{C^2}{\pi}$. Then $dS = \frac{2C}{\pi}\,dC = \frac{2\cdot84}{\pi}\cdot0.5 = \frac{84}{\pi} \approx 26.7$ cm², relative error $\frac{2\,dC}{C} = \frac{1}{84}$. (b) $V = \frac{C^3}{6\pi^2}$ gives $dV = \frac{1764}{\pi^2} \approx 179$ cm³, relative error $\frac{1}{56}$.

---

## §2.9 Exercise 42

? **From Stewart §2.9 #42.** Suppose that we don't have a formula for $g(x)$ but we know that $g(2) = -4$ and $g'(x) = \sqrt{x^2 + 5}$ for all $x$. (a) Use a linear approximation to estimate $g(1.95)$.

**Answer:** $-4.15$

**Explain:** $g'(2) = \sqrt9 = 3$, so $L(x) = -4 + 3(x - 2)$. $g(1.95) \approx -4 - 0.15 = -4.15$ and $g(2.05) \approx -3.85$. (b) Both are **too small**: $g'$ is increasing for $x > 0$, so the graph bends upward and lies above its tangent line.
