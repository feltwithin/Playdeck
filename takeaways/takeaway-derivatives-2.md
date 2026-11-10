## Welcome

Computing every derivative from the limit definition is slow: even $\frac{x}{x^2 + 1}$ would take half a page. In practice we use a short **table** of basic derivatives and a few **rules** that combine them. With those, any function built from powers, exponentials, logarithms and trig functions by $+$, $-$, $\times$ and $\div$ can be differentiated in a line or two.

This is Part 2 of a five-part series on Chapter 3 (Differentiation). You need **Part 1** (the definition of $f'(x)$ and the tangent line) and the **Functions** series ($e^x$, $\ln x$, trig functions).

You will learn to:

- use the **table of basic derivatives**: $x^\alpha$, $a^x$, $e^x$, $\log_a x$, $\ln x$, $\sin x$, $\cos x$,
- apply the **sum**, **constant multiple**, **product** and **quotient rules**,
- derive the derivatives of $\tan x$, $\sec x$, $\cot x$, $\csc x$,
- compute **higher-order derivatives** such as $f''$ and $f'''$.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| power rule | quy tắc lũy thừa |
| product rule, quotient rule | quy tắc đạo hàm tích, thương |
| constant multiple | hằng số nhân |
| natural logarithm | logarit tự nhiên |
| second / higher-order derivative | đạo hàm cấp hai / cấp cao |
| acceleration | gia tốc |

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears. Cards titled **Worked Example** reveal one step at a time: try the next step yourself before you reveal it.

---

## The Big Picture

Here is the whole lesson on one card. Each idea uses only the ideas above it.

1. **Table.** $(x^\alpha)' = \alpha x^{\alpha-1}$, $(a^x)' = a^x\ln a$, $(e^x)' = e^x$, $(\log_a x)' = \frac{1}{x\ln a}$, $(\ln x)' = \frac1x$, $(\sin x)' = \cos x$, $(\cos x)' = -\sin x$.
2. **Linear rules.** $c' = 0$, $(f \pm g)' = f' \pm g'$, $(cf)' = cf'$.
3. **Product rule.** $(fg)' = f'g + fg'$.
4. **Quotient rule.** $\left(\frac fg\right)' = \frac{f'g - fg'}{g^2}$. It gives $(\tan x)' = \sec^2 x$ and the other trig derivatives.
5. **Higher derivatives.** $f'' = (f')'$, $f''' = (f'')'$, …, $f^{(n)} = \frac{d^nf}{dx^n}$.

---

## The Table of Basic Derivatives

Each line can be proved from the definition (Part 1 did $x^n$ and $\sqrt x$). Learn them by heart.

| Function | Derivative | Example |
|---|---|---|
| $x^\alpha$ ($\alpha \in \mathbb{R}$) | $\alpha x^{\alpha - 1}$ | $\frac{d}{dx}\sqrt x = \frac{d}{dx}x^{1/2} = \frac{1}{2\sqrt x}$ |
| $a^x$ ($0 < a \neq 1$) | $a^x\ln a$ | $\frac{d}{dx}2^x = 2^x\ln 2$ |
| $e^x$ | $e^x$ | the case $a = e$, since $\ln e = 1$ |
| $\log_a x$ | $\frac{1}{x\ln a}$ | $\frac{d}{dx}\log_{10}x = \frac{1}{x\ln10}$ |
| $\ln x$ | $\frac{1}{x}$ | the case $a = e$ |
| $\sin x$ | $\cos x$ | |
| $\cos x$ | $-\sin x$ | note the minus sign |

**Using the power rule.** Rewrite roots and fractions as powers first: $\sqrt[3]{x} = x^{1/3}$, $\frac{1}{x^2} = x^{-2}$, $\frac{1}{\sqrt x} = x^{-1/2}$. Then $(x^{-2})' = -2x^{-3} = -\frac{2}{x^3}$.

**Why $e$ is special.** $e^x$ is the only exponential that is its own derivative, and $\ln x$ has the simplest derivative of all logarithms. That is why calculus uses base $e$.

---

## Check: The Table of Basic Derivatives

? Differentiate $f(x) = \dfrac{1}{\sqrt[3]{x}}$.

**Answer:** $-\frac{1}{3}x^{-4/3}$

**Explain:** Rewrite: $\frac{1}{\sqrt[3]{x}} = x^{-1/3}$. Power rule: $-\frac13x^{-1/3 - 1} = -\frac13x^{-4/3} = -\frac{1}{3x\sqrt[3]{x}}$. Subtracting $1$ from a negative exponent makes it **more** negative.

---

## Check: The Table of Basic Derivatives

? Find $f'(1)$ for $f(x) = 3^x$. (Give the exact value.)

**Answer:** $3\ln 3$

**Explain:** $(a^x)' = a^x\ln a$, so $f'(x) = 3^x\ln3$ and $f'(1) = 3\ln 3 \approx 3.30$. A common slip is the power rule $x\cdot3^{x-1}$: that rule is for a variable **base** with a constant exponent, not the other way round.

---

## The Linear Rules

If $f$ and $g$ are differentiable and $c$ is a constant:

1. $c' = 0$.
2. $(f \pm g)' = f' \pm g'$: differentiate a sum **term by term**.
3. $(cf)' = cf'$: constants **ride along**.

All three follow from the limit laws applied to the difference quotient.

**Example** (from the slides). $f(x) = x^3 - 2\sqrt{x}$. Term by term:

$$f'(x) = 3x^2 - 2\cdot\frac{1}{2\sqrt x} = 3x^2 - \frac{1}{\sqrt x}.$$

**Tip.** If a quotient has a **single term** below, split it before differentiating: $\frac{x^2 + 1}{x} = x + x^{-1}$, so its derivative is $1 - x^{-2}$. That is quicker than the quotient rule.

---

## Check: The Linear Rules

? Differentiate $f(x) = 4x^5 - \dfrac{3}{x} + 2e^x - 7$.

**Answer:** $20x^4 + \frac{3}{x^2} + 2e^x$

**Explain:** Term by term: $(4x^5)' = 20x^4$; $(-3x^{-1})' = 3x^{-2} = \frac{3}{x^2}$; $(2e^x)' = 2e^x$; $(-7)' = 0$.

---

## Check: The Linear Rules

? **From Stewart §2.3 #17.** Differentiate $y = \dfrac{x^2 + 4x + 3}{\sqrt x}$ by splitting the fraction first.

**Answer:** $\frac32x^{1/2} + 2x^{-1/2} - \frac32x^{-3/2}$

**Explain:** Divide each term by $x^{1/2}$: $f(x) = x^{3/2} + 4x^{1/2} + 3x^{-1/2}$. Then $f'(x) = \frac32x^{1/2} + 2x^{-1/2} - \frac32x^{-3/2}$. Equivalently $\frac{3x^2 + 4x - 3}{2x\sqrt x}$.

---

## The Product Rule

The derivative of a product is **not** the product of the derivatives. For instance $(x \cdot x)' = (x^2)' = 2x$, but $x' \cdot x' = 1$.

**Product rule.** If $f$ and $g$ are differentiable,

$$(fg)' = f'g + fg'.$$

"Derivative of the first times the second, plus the first times the derivative of the second."

**Why.** Change $x$ by $\Delta x$; then $f$ changes by $\Delta f$ and $g$ by $\Delta g$. Think of $fg$ as the area of an $f$-by-$g$ rectangle: the area grows by $\Delta f\cdot g + f\cdot\Delta g + \Delta f\,\Delta g$. Divide by $\Delta x$ and let $\Delta x \to 0$: the last piece is $\frac{\Delta f}{\Delta x}\,\Delta g \to f'\cdot0 = 0$, leaving $f'g + fg'$.

A special case: if $g = c$ is constant, $(cf)' = 0\cdot f + cf' = cf'$.

---

## Worked Example: The Product Rule

? Differentiate $f(x) = (2x + 1)\sin x$.

**Step:** It is a product: first factor $u = 2x + 1$, second factor $v = \sin x$.

**Step:** Their derivatives: $u' = 2$ and $v' = \cos x$.

**Step:** Product rule: $f' = u'v + uv' = 2\cdot\sin x + (2x + 1)\cos x$.

**Answer:** $f'(x) = 2\sin x + (2x + 1)\cos x$.

---

## Check: The Product Rule

? Differentiate $f(x) = x^2e^x$.

**Answer:** $2xe^x + x^2e^x$

**Explain:** $u = x^2$, $v = e^x$, so $u' = 2x$, $v' = e^x$. Then $f' = 2xe^x + x^2e^x = xe^x(x + 2)$.

---

## Check: The Product Rule

? Differentiate $f(x) = x\ln x - x$.

**Answer:** $\ln x$

**Explain:** Product rule on $x\ln x$: $1\cdot\ln x + x\cdot\frac1x = \ln x + 1$. Subtract $(x)' = 1$: $f'(x) = \ln x$. (So $x\ln x - x$ is a function whose derivative is $\ln x$; you will meet it again in integration.)

---

## The Quotient Rule

**Quotient rule.** If $f$ and $g$ are differentiable and $g(x) \neq 0$,

$$\left(\frac{f}{g}\right)' = \frac{f'g - fg'}{g^2}.$$

"Bottom times derivative of top, minus top times derivative of bottom, over bottom squared", written top-first here. The **order matters** because of the minus sign.

**Why.** Put $q = \frac fg$, so $f = qg$. The product rule gives $f' = q'g + qg'$. Solve for $q'$: $q' = \frac{f' - qg'}{g} = \frac{f' - \frac fg g'}{g} = \frac{f'g - fg'}{g^2}$.

A useful special case: $\left(\frac1g\right)' = \frac{0\cdot g - 1\cdot g'}{g^2} = -\frac{g'}{g^2}$.

---

## Worked Example: The Quotient Rule

? Differentiate $f(x) = \dfrac{2 + \sqrt x}{1 + 3x}$.

**Step:** Top $u = 2 + \sqrt x$, bottom $v = 1 + 3x$. The bottom has two terms, so we cannot split: use the quotient rule.

**Step:** Derivatives: $u' = \frac{1}{2\sqrt x}$, $v' = 3$.

**Step:** $f' = \frac{u'v - uv'}{v^2} = \dfrac{\frac{1}{2\sqrt x}(1 + 3x) - (2 + \sqrt x)\cdot3}{(1 + 3x)^2}$.

**Step:** Tidy the top by multiplying top and bottom by $2\sqrt x$: the top becomes $(1 + 3x) - 6\sqrt x(2 + \sqrt x) = 1 + 3x - 12\sqrt x - 6x = 1 - 3x - 12\sqrt x$.

**Answer:** $f'(x) = \dfrac{1 - 3x - 12\sqrt x}{2\sqrt x\,(1 + 3x)^2}$. In an exam, the unsimplified form from step 3 is already a correct answer.

---

## Check: The Quotient Rule

? Differentiate $f(x) = \dfrac{x}{x^2 + 1}$.

**Answer:** $\frac{1 - x^2}{(x^2 + 1)^2}$

**Explain:** $u = x$, $v = x^2 + 1$, $u' = 1$, $v' = 2x$. Then $f' = \frac{1\cdot(x^2 + 1) - x\cdot2x}{(x^2 + 1)^2} = \frac{1 - x^2}{(x^2 + 1)^2}$.

---

## Check: The Quotient Rule

? Suppose $f(2) = 3$, $f'(2) = -1$, $g(2) = 1$ and $g'(2) = 4$. Find $\left(\dfrac{f}{g}\right)'(2)$.

**Answer:** $-13$

**Explain:** $\left(\frac fg\right)'(2) = \frac{f'(2)g(2) - f(2)g'(2)}{g(2)^2} = \frac{(-1)(1) - (3)(4)}{1^2} = -13$. (For comparison, $(fg)'(2) = (-1)(1) + (3)(4) = 11$.)

---

## Recap: The Other Trig Derivatives

The slides list only $\sin$ and $\cos$. The other four follow from the **quotient rule**, using $\tan x = \frac{\sin x}{\cos x}$, $\sec x = \frac{1}{\cos x}$, $\cot x = \frac{\cos x}{\sin x}$, $\csc x = \frac{1}{\sin x}$:

$$(\tan x)' = \frac{\cos x\cos x - \sin x(-\sin x)}{\cos^2x} = \frac{\cos^2x + \sin^2x}{\cos^2x} = \frac{1}{\cos^2x} = \sec^2x,$$

$$(\sec x)' = -\frac{(\cos x)'}{\cos^2x} = \frac{\sin x}{\cos^2x} = \sec x\tan x.$$

The same steps give the co-functions, each with a **minus** sign:

| $f$ | $\tan x$ | $\sec x$ | $\cot x$ | $\csc x$ |
|---|---|---|---|---|
| $f'$ | $\sec^2 x$ | $\sec x\tan x$ | $-\csc^2 x$ | $-\csc x\cot x$ |

**Memory aid.** The derivatives of the "co" functions ($\cos$, $\cot$, $\csc$) all start with a minus sign.

---

## Check: The Other Trig Derivatives

? Differentiate $f(x) = x\tan x$.

**Answer:** $\tan x + x\sec^2 x$

**Explain:** Product rule with $u = x$, $v = \tan x$: $u' = 1$, $v' = \sec^2x$. So $f' = \tan x + x\sec^2x$. ($\sec^2 x$ can also be typed as $\frac{1}{\cos^2x}$.)

---

## Check: The Other Trig Derivatives

? Which is the derivative of $\cot x$, derived with the quotient rule from $\frac{\cos x}{\sin x}$?

1. $\csc^2 x$
2. $-\csc^2 x$
3. $-\csc x\cot x$
4. $\sec^2 x$
5. $-\tan^2 x$

**Correct:** 2
**Explain:** $\left(\frac{\cos x}{\sin x}\right)' = \frac{(-\sin x)\sin x - \cos x\cos x}{\sin^2 x} = \frac{-(\sin^2x + \cos^2x)}{\sin^2x} = -\frac{1}{\sin^2x} = -\csc^2x$. Option 3 is the derivative of $\csc x$.

---

## Higher-Order Derivatives

If $f$ is differentiable, its derivative $f'$ is a new function. If $f'$ is differentiable too, its derivative is the **second derivative**:

$$f''(x) = (f')'(x) = \frac{d^2f}{dx^2}.$$

Continuing: the **third** derivative $f'''(x) = \frac{d^3f}{dx^3}$, the **fourth** $f^{(4)}(x) = \frac{d^4f}{dx^4}$, and the **$n$-th** $f^{(n)}(x) = \frac{d^nf}{dx^n}$. From the fourth on we write the order in brackets instead of more primes.

**Meaning.** $f''$ is the rate of change of the slope. For a position $s(t)$: $s'$ is the velocity $v$, and $s'' = v'$ is the **acceleration** $a$.

**Example** (from the slides). $f(x) = x^4 - 3x^3 + 2x$:

$$f'(x) = 4x^3 - 9x^2 + 2, \qquad f''(x) = 12x^2 - 18x, \qquad f'''(x) = 24x - 18.$$

Each derivative of a polynomial lowers its degree by one, so $f^{(4)}(x) = 24$ and $f^{(5)}(x) = 0$.

---

## Check: Higher-Order Derivatives

? A particle moves with position $s(t) = 2t^3 - 9t^2 + 12t$ metres. Find its acceleration at $t = 2$ s, in m/s².

**Answer:** $6$

**Explain:** $v(t) = s'(t) = 6t^2 - 18t + 12$ and $a(t) = v'(t) = 12t - 18$. So $a(2) = 24 - 18 = 6$ m/s².

---

## Check: Higher-Order Derivatives

? Find $f''(x)$ for $f(x) = x\sin x$.

**Answer:** $2\cos x - x\sin x$

**Explain:** $f' = \sin x + x\cos x$ (product rule). Differentiate again: $(\sin x)' = \cos x$ and $(x\cos x)' = \cos x - x\sin x$. Total: $f'' = 2\cos x - x\sin x$.

---

## Worked Example: A Pattern in $f^{(n)}$

? Find a formula for the $n$-th derivative of $f(x) = xe^x$.

**Step:** $f'(x) = 1\cdot e^x + xe^x = (x + 1)e^x$ by the product rule.

**Step:** $f''(x) = 1\cdot e^x + (x + 1)e^x = (x + 2)e^x$.

**Step:** $f'''(x) = e^x + (x + 2)e^x = (x + 3)e^x$. Each derivative adds one more $e^x$, so the number in the bracket goes up by $1$.

**Step:** Guess the pattern: $f^{(n)}(x) = (x + n)e^x$. It survives one more derivative: $\left((x + n)e^x\right)' = e^x + (x + n)e^x = (x + n + 1)e^x$, so the guess holds for every $n$ (by induction).

**Answer:** $f^{(n)}(x) = (x + n)e^x$. For instance $f^{(10)}(0) = 10$.

---

## Check: A Pattern in $f^{(n)}$

? Find $f^{(4)}(x)$ for $f(x) = \dfrac1x$.

**Answer:** $\frac{24}{x^5}$

**Explain:** $f = x^{-1}$, $f' = -x^{-2}$, $f'' = 2x^{-3}$, $f''' = -6x^{-4}$, $f^{(4)} = 24x^{-5}$. The pattern is $f^{(n)} = \frac{(-1)^nn!}{x^{n+1}}$: the signs alternate and the factorial builds up.

---

## Worked Example: Horizontal Tangents

? Find the points on $y = x^3 - 3x$ where the tangent line is horizontal.

**Step:** A horizontal line has slope $0$, so solve $y' = 0$.

**Step:** $y' = 3x^2 - 3 = 3(x - 1)(x + 1)$, which is $0$ at $x = 1$ and $x = -1$.

**Step:** Find the $y$-values on the curve: $y(1) = 1 - 3 = -2$ and $y(-1) = -1 + 3 = 2$.

**Answer:** The tangent is horizontal at $(1, -2)$ and $(-1, 2)$: the bottom of a valley and the top of a hill of the graph.

---

## Check: Horizontal Tangents

? At which $x$ does $f(x) = x^2e^x$ have a horizontal tangent with $x < 0$?

**Answer:** $-2$

**Explain:** $f'(x) = 2xe^x + x^2e^x = xe^x(x + 2)$. Since $e^x > 0$, $f' = 0$ exactly at $x = 0$ and $x = -2$. The negative one is $x = -2$.

---

## Check: Last Questions

? Differentiate $f(x) = \dfrac{e^x}{1 + x}$.

**Answer:** $\frac{xe^x}{(1 + x)^2}$

**Explain:** Quotient rule: $f' = \frac{e^x(1 + x) - e^x\cdot1}{(1 + x)^2} = \frac{e^x + xe^x - e^x}{(1 + x)^2} = \frac{xe^x}{(1 + x)^2}$.

---

## Check: Last Questions

? Find the tangent line to $y = x\ln x$ at $x = e$. Enter it as $y = mx + b$.

**Answer:** $y = 2x - e$

**Explain:** The point: $f(e) = e\ln e = e$. The slope: $f'(x) = \ln x + 1$, so $f'(e) = 2$. Tangent: $y = e + 2(x - e) = 2x - e$.

---

## Stewart Warm-up

The next checks are exercises from Stewart's *Calculus* (8th ed.), §2.3, §2.4 and §6.4. Before each one, ask:

1. Can I **rewrite** it as a sum of powers (split a one-term denominator, roots as powers)? Then use the table term by term.
2. Is it a **product** of two non-constant factors? Product rule.
3. Is the denominator **more than one term**? Quotient rule.
4. Does it ask for $f''$, an acceleration or the $n$-th derivative? Differentiate repeatedly and look for a pattern.

---

## Check: Stewart Warm-up

? **From Stewart §2.3 #18.** Differentiate $G(x) = \dfrac{\sqrt x + x}{x^2}$.

**Answer:** $-\frac32x^{-5/2} - x^{-2}$

**Explain:** Split: $G = x^{1/2 - 2} + x^{1 - 2} = x^{-3/2} + x^{-1}$. Then $G' = -\frac32x^{-5/2} - x^{-2}$.

---

## Check: Stewart Warm-up

? **From Stewart §2.4 #1.** Differentiate $f(x) = x^2\sin x$.

**Answer:** $2x\sin x + x^2\cos x$

**Explain:** Product rule: $(x^2)'\sin x + x^2(\sin x)' = 2x\sin x + x^2\cos x$.

---

## Check: Stewart Warm-up

? **From Stewart §2.3 #31.** Differentiate $y = \dfrac{x^2 + 1}{x^3 - 1}$.

**Answer:** $\frac{-x^4 - 3x^2 - 2x}{(x^3 - 1)^2}$

**Explain:** Quotient rule: $y' = \frac{2x(x^3 - 1) - (x^2 + 1)3x^2}{(x^3 - 1)^2} = \frac{2x^4 - 2x - 3x^4 - 3x^2}{(x^3 - 1)^2} = \frac{-x^4 - 3x^2 - 2x}{(x^3 - 1)^2}$.

---

## Check: Stewart Warm-up

? **From Stewart §2.3 #63.** The equation of motion of a particle is $s = t^3 - 3t$, where $s$ is in metres and $t$ is in seconds. Find the acceleration when the velocity is $0$, in m/s².

**Answer:** $6$

**Explain:** $v = 3t^2 - 3$ and $a = 6t$. The velocity is $0$ when $t^2 = 1$, i.e. $t = 1$ (time is positive). Then $a(1) = 6$ m/s². (The book also asks for $a(2) = 12$ m/s².)

---

## Check: Stewart Warm-up

? **From Stewart §6.4 #17.** Differentiate $f(x) = x^5 + 5^x$.

**Answer:** $5x^4 + 5^x\ln 5$

**Explain:** Two different rules side by side: $x^5$ has a variable base (power rule, $5x^4$); $5^x$ has a variable exponent (exponential rule, $5^x\ln5$).

---

## Check: Stewart Warm-up

? **From Stewart §2.3 #77.** Find the points on the curve $y = 2x^3 + 3x^2 - 12x + 1$ where the tangent is horizontal.

1. $(1, -6)$ and $(-2, 21)$
2. $(-1, 14)$ and $(2, 5)$
3. $(1, -6)$ only
4. $(0, 1)$ and $(1, -6)$
5. $(1, 0)$ and $(-2, 0)$

**Correct:** 1
**Explain:** $y' = 6x^2 + 6x - 12 = 6(x + 2)(x - 1) = 0$ at $x = 1$ and $x = -2$. Then $y(1) = 2 + 3 - 12 + 1 = -6$ and $y(-2) = -16 + 12 + 24 + 1 = 21$. Option 5 forgets to find the $y$-values on the curve.

---

## Check: Stewart Warm-up

? **From Stewart §2.4 #30.** If $f(t) = \sec t$, find $f''(\pi/4)$.

**Answer:** $3\sqrt{2}$

**Explain:** $f' = \sec t\tan t$. Product rule: $f'' = (\sec t\tan t)\tan t + \sec t\sec^2t = \sec t\tan^2t + \sec^3t$. At $\frac\pi4$: $\sec = \sqrt2$, $\tan = 1$, so $f'' = \sqrt2 + 2\sqrt2 = 3\sqrt2$.

---

## Check: Stewart Warm-up

? **From Stewart §2.3 #51.** Find an equation of the tangent line to the curve $y = \dfrac{2x}{x + 1}$ at the point $(1, 1)$. Enter it as $y = mx + b$.

**Answer:** $y = \frac12x + \frac12$

**Explain:** $y' = \frac{2(x + 1) - 2x}{(x + 1)^2} = \frac{2}{(x + 1)^2}$, so the slope at $1$ is $\frac24 = \frac12$. Tangent: $y = 1 + \frac12(x - 1) = \frac12x + \frac12$.

---

## Check: Stewart Warm-up

? **From Stewart §2.4 #51.** Find $\dfrac{d^{99}}{dx^{99}}(\sin x)$ by finding the first few derivatives and observing the pattern that occurs.

1. $\sin x$
2. $\cos x$
3. $-\sin x$
4. $-\cos x$
5. $99\cos x$

**Correct:** 4
**Explain:** The derivatives cycle with period $4$: $\sin x \to \cos x \to -\sin x \to -\cos x \to \sin x$. Since $99 = 4\cdot24 + 3$, the 99th derivative equals the 3rd: $-\cos x$.

---

## Wrap-Up

Your cheat sheet for this lesson:

- **Table:** $(x^\alpha)' = \alpha x^{\alpha-1}$; $(a^x)' = a^x\ln a$, $(e^x)' = e^x$; $(\log_a x)' = \frac{1}{x\ln a}$, $(\ln x)' = \frac1x$; $(\sin x)' = \cos x$, $(\cos x)' = -\sin x$.
- **Trig:** $(\tan x)' = \sec^2x$, $(\sec x)' = \sec x\tan x$, $(\cot x)' = -\csc^2x$, $(\csc x)' = -\csc x\cot x$.
- **Rules:** $(f \pm g)' = f' \pm g'$, $(cf)' = cf'$, $(fg)' = f'g + fg'$, $\left(\frac fg\right)' = \frac{f'g - fg'}{g^2}$.
- **Rewrite first:** roots and $\frac1{x^k}$ as powers; split a one-term denominator.
- **Higher derivatives:** $f'' = (f')'$; position → velocity → acceleration. Look for cycles ($\sin$, $\cos$) or patterns ($x^n$).

Next up: **Derivatives, Part 3: The Chain Rule.** The rules so far cannot handle $\sqrt{3x + 2}$ or $\sin(2x + 5)$: functions **inside** functions. The chain rule does, and logarithmic differentiation handles big products and powers like $x^x$.

---

## Check: Final

? Differentiate $f(x) = \dfrac{\ln x}{x}$, and enter $f'(x)$.

**Answer:** $\frac{1 - \ln x}{x^2}$

**Explain:** Quotient rule with $u = \ln x$, $v = x$: $f' = \frac{\frac1x\cdot x - \ln x\cdot1}{x^2} = \frac{1 - \ln x}{x^2}$. (So the tangent is horizontal where $\ln x = 1$, at $x = e$.)
