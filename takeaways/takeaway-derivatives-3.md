## Welcome

The rules from Part 2 handle sums, products and quotients. But most functions in practice are **compositions**: $\sqrt{3x + 2}$ is a square root **of** $3x + 2$, and $\sin(2x + 5)$ is a sine **of** $2x + 5$. Neither is a product or a quotient. The **chain rule** differentiates a function of a function, and it is the most used rule in calculus.

This is Part 3 of a five-part series on Chapter 3 (Differentiation). You need **Parts 1 and 2** (the table and the rules) and composition from **Functions, Part 4**.

You will learn to:

- spot the **outer** and **inner** function of a composition,
- apply the **chain rule** $\frac{df}{dx} = \frac{df}{dg}\cdot\frac{dg}{dx}$, including chains of three functions,
- use the chain rule with **values from a table or a graph**,
- use **logarithmic differentiation** for messy products, quotients and powers like $x^x$.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| chain rule | quy tắc dây chuyền (đạo hàm hàm hợp) |
| composite function | hàm hợp |
| inner / outer function | hàm trong / hàm ngoài |
| logarithmic differentiation | đạo hàm logarit |

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears. Cards titled **Worked Example** reveal one step at a time: try the next step yourself before you reveal it.

---

## The Big Picture

Here is the whole lesson on one card. Each idea uses only the ideas above it.

1. **Composition.** $f(g(x))$: first the **inner** function $g$, then the **outer** function $f$.
2. **Chain rule.** $\frac{d}{dx}f(g(x)) = f'(g(x))\cdot g'(x)$: the outer derivative, **evaluated at the inner function**, times the inner derivative.
3. **Patterns.** $\left([g]^n\right)' = n[g]^{n-1}g'$, $(e^g)' = e^gg'$, $(\ln g)' = \frac{g'}{g}$, $(\sin g)' = \cos g\cdot g'$.
4. **Values.** $(f\circ g)'(a) = f'(g(a))\,g'(a)$: read $g(a)$ first, then the slopes.
5. **Logarithmic differentiation.** Take $\ln$, differentiate, multiply back by $f$.

---

## The Chain Rule

**Theorem (chain rule).** If $f = f(g)$ and $g = g(x)$ are both differentiable, then the composite $f(x) \equiv f(g(x))$ is differentiable and

$$\frac{df}{dx} = \frac{df}{dg}\cdot\frac{dg}{dx}.$$

In Newton's notation: $\left[f(g(x))\right]' = f'(g(x))\cdot g'(x)$.

**Why it is believable.** Rates multiply. If $g$ changes $3$ times as fast as $x$, and $f$ changes $2$ times as fast as $g$, then $f$ changes $2 \cdot 3 = 6$ times as fast as $x$. In Leibniz's notation the $dg$'s seem to cancel, which is a good memory aid (but not a proof).

**Recipe.**

1. Name the **inner** function $g(x)$: the part "inside" (under the root, inside the brackets, in the exponent).
2. Differentiate the **outer** function as if $g$ were a plain variable, and **leave $g(x)$ inside unchanged**.
3. Multiply by $g'(x)$.

---

## Worked Example: Two Basic Chains

? Differentiate $f(x) = \sqrt{3x + 2}$ and $h(x) = \sin(2x + 5)$.

**Step:** For $f$: inner $g = 3x + 2$, outer $\sqrt{g} = g^{1/2}$. So $f(x) = (3x + 2)^{1/2}$.

**Step:** Outer derivative, inner unchanged: $\frac12(3x + 2)^{-1/2}$. Inner derivative: $g' = 3$.

**Step:** Multiply: $f'(x) = \frac12(3x + 2)^{-1/2}\cdot3 = \frac{3}{2\sqrt{3x + 2}}$.

**Step:** For $h$: inner $g = 2x + 5$, outer $\sin g$. Outer derivative $\cos g$, inner derivative $2$.

**Answer:** $f'(x) = \dfrac{3}{2\sqrt{3x + 2}}$ and $h'(x) = \cos(2x + 5)\cdot2 = 2\cos(2x + 5)$. Forgetting the factor $3$ or $2$ (the inner derivative) is the most common chain-rule mistake.

---

## Check: The Chain Rule

? Differentiate $f(x) = (x^2 + 1)^5$.

**Answer:** $10x(x^2 + 1)^4$

**Explain:** Inner $g = x^2 + 1$, outer $g^5$. Outer derivative $5g^4 = 5(x^2 + 1)^4$, inner derivative $2x$. Product: $10x(x^2 + 1)^4$. Expanding $(x^2 + 1)^5$ first would work, but slowly.

---

## Check: The Chain Rule

? Differentiate $f(x) = e^{3x^2}$.

**Answer:** $6xe^{3x^2}$

**Explain:** Inner $g = 3x^2$ (the exponent), outer $e^g$. Since $(e^g)' = e^g$, the outer derivative is $e^{3x^2}$ itself; times $g' = 6x$.

---

## Chain-Rule Patterns

With $g = g(x)$ as the inner function, the table of Part 2 becomes:

| Function | Derivative |
|---|---|
| $[g(x)]^\alpha$ | $\alpha[g(x)]^{\alpha - 1}\cdot g'(x)$ |
| $e^{g(x)}$ | $e^{g(x)}\cdot g'(x)$ |
| $a^{g(x)}$ | $a^{g(x)}\ln a\cdot g'(x)$ |
| $\ln g(x)$ | $\dfrac{g'(x)}{g(x)}$ |
| $\sin g(x)$ | $\cos g(x)\cdot g'(x)$ |
| $\cos g(x)$ | $-\sin g(x)\cdot g'(x)$ |
| $\tan g(x)$ | $\sec^2 g(x)\cdot g'(x)$ |

**Watch the notation.** $\sin^3x$ means $(\sin x)^3$: outer is the cube, inner is $\sin x$, so $(\sin^3x)' = 3\sin^2x\cos x$. But $\sin(x^3)$ has outer $\sin$ and inner $x^3$: its derivative is $\cos(x^3)\cdot3x^2$.

**A neat consequence.** $a^x = e^{x\ln a}$, so $(a^x)' = e^{x\ln a}\cdot\ln a = a^x\ln a$: the table entry from Part 2 is the chain rule in disguise.

---

## Check: Chain-Rule Patterns

? Differentiate $f(x) = \ln(x^2 + 1)$.

**Answer:** $\frac{2x}{x^2 + 1}$

**Explain:** $(\ln g)' = \frac{g'}{g}$ with $g = x^2 + 1$, $g' = 2x$: $\frac{2x}{x^2 + 1}$.

---

## Check: Chain-Rule Patterns

? Differentiate $f(x) = \cos^3 x$.

**Answer:** $-3\cos^2 x\sin x$

**Explain:** $\cos^3x = (\cos x)^3$: outer is the cube, inner is $\cos x$. So $f' = 3(\cos x)^2\cdot(-\sin x) = -3\cos^2x\sin x$.

---

## Check: Chain-Rule Patterns

? Which pair is right?

1. $(\sin x^2)' = \cos(2x)$ and $(\sin^2x)' = \cos^2x$
2. $(\sin x^2)' = \cos x^2$ and $(\sin^2x)' = 2\sin x$
3. $(\sin x^2)' = 2\sin x\cos x$ and $(\sin^2x)' = 2x\cos x^2$
4. $(\sin x^2)' = 2x\cos x^2$ and $(\sin^2x)' = 2\sin x\cos x$
5. $(\sin x^2)' = 2x\cos x$ and $(\sin^2x)' = 2\cos x$

**Correct:** 4
**Explain:** $\sin x^2 = \sin(x^2)$: outer $\sin$, inner $x^2$, so $\cos(x^2)\cdot2x$. $\sin^2x = (\sin x)^2$: outer square, inner $\sin x$, so $2\sin x\cdot\cos x$. Option 3 swaps them; option 2 forgets the inner derivatives.

---

## Chains Inside Other Rules

The chain rule combines with the product and quotient rules: use the outer structure first, and apply the chain rule wherever a factor is a composition. And a composition can be nested: for $f(g(h(x)))$,

$$\frac{d}{dx}f(g(h(x))) = f'(g(h(x)))\cdot g'(h(x))\cdot h'(x).$$

Peel the layers from the outside in, one derivative per layer, and **multiply** them all.

---

## Worked Example: Product With a Chain

? Differentiate $f(x) = x^2\sqrt{1 - x^2}$.

**Step:** The outer structure is a **product**: $u = x^2$, $v = \sqrt{1 - x^2}$.

**Step:** $u' = 2x$. For $v$ use the chain rule: $v' = \frac{1}{2\sqrt{1 - x^2}}\cdot(-2x) = -\frac{x}{\sqrt{1 - x^2}}$.

**Step:** Product rule: $f' = 2x\sqrt{1 - x^2} + x^2\cdot\left(-\frac{x}{\sqrt{1 - x^2}}\right)$.

**Step:** Combine over $\sqrt{1 - x^2}$: $\frac{2x(1 - x^2) - x^3}{\sqrt{1 - x^2}} = \frac{2x - 3x^3}{\sqrt{1 - x^2}}$.

**Answer:** $f'(x) = \dfrac{2x - 3x^3}{\sqrt{1 - x^2}}$.

---

## Worked Example: Three Layers

? Differentiate $f(x) = \sin^2(3x)$.

**Step:** Layers from the outside in: the square, then $\sin$, then $3x$. That is $f = [\sin(3x)]^2$.

**Step:** Square layer: $2\sin(3x)$.

**Step:** Sine layer: $\cos(3x)$. Inner layer: $(3x)' = 3$.

**Step:** Multiply: $f' = 2\sin(3x)\cdot\cos(3x)\cdot3$.

**Answer:** $f'(x) = 6\sin(3x)\cos(3x)$, which also equals $3\sin(6x)$ by the double-angle formula.

---

## Check: Chains Inside Other Rules

? Differentiate $f(x) = \dfrac{x}{\sqrt{x^2 + 4}}$.

**Answer:** $\frac{4}{(x^2 + 4)^{3/2}}$

**Explain:** Quotient rule with $u = x$, $v = \sqrt{x^2 + 4}$, $v' = \frac{x}{\sqrt{x^2 + 4}}$ (chain rule). $f' = \frac{\sqrt{x^2 + 4} - x\cdot\frac{x}{\sqrt{x^2 + 4}}}{x^2 + 4}$. Multiply top and bottom by $\sqrt{x^2 + 4}$: $\frac{x^2 + 4 - x^2}{(x^2 + 4)^{3/2}} = \frac{4}{(x^2 + 4)^{3/2}}$.

---

## Check: Chains Inside Other Rules

? Differentiate $f(x) = e^{\sin(2x)}$.

**Answer:** $2\cos(2x)e^{\sin(2x)}$

**Explain:** Three layers: $e^{(\cdot)}$, then $\sin$, then $2x$. Derivatives: $e^{\sin(2x)}$, then $\cos(2x)$, then $2$. Multiply: $2\cos(2x)\,e^{\sin(2x)}$.

---

## The Chain Rule With Values

Often you know only some **values** of $f$, $g$ and their derivatives (from a table or a graph). Then use

$$(f\circ g)'(a) = f'\big(g(a)\big)\cdot g'(a).$$

**Order of work:** first find $g(a)$, the point where $f'$ must be evaluated. Then read $f'(g(a))$ and $g'(a)$, and multiply.

The most common error is $f'(a)\,g'(a)$: evaluating the outer derivative at $a$ instead of at $g(a)$.

**From a graph** made of straight segments, $f'$ at a point is the **slope of the segment** through it. At a **corner** the derivative does not exist, and then neither may the chain-rule product.

---

## Worked Example: Reading Slopes Off Graphs

? With $f$ and $g$ as in the graph, let $u(x) = f(g(x))$, $v(x) = g(f(x))$ and $w(x) = g(g(x))$. Find $u'(1)$, $v'(1)$ and $w'(1)$, if they exist.

![Grid graph of f (orange) through (-1,1), (0,0), (2,4), (6,3) and g (blue) through (0,6), (2,0), (5,2), all straight segments](https://posh-nightingale-269.convex.site/dojo/figures/a9095b145ef62b3e.svg)

**Step:** Slopes of the segments. $f$: $-1$ on $[-1, 0]$, $\frac{4 - 0}{2 - 0} = 2$ on $[0, 2]$, $\frac{3 - 4}{6 - 2} = -\frac14$ after $2$. $g$: $\frac{0 - 6}{2 - 0} = -3$ on $[0, 2]$, $\frac{2 - 0}{5 - 2} = \frac23$ after $2$.

**Step:** $u'(1) = f'(g(1))\,g'(1)$. Read $g(1) = 3$, so we need $f'(3) = -\frac14$; and $g'(1) = -3$. So $u'(1) = \left(-\frac14\right)(-3) = \frac34$.

**Step:** $v'(1) = g'(f(1))\,f'(1)$. Read $f(1) = 2$, so we need $g'(2)$. But $g$ has a **corner** at $x = 2$ (slopes $-3$ and $\frac23$), so $g'(2)$ does not exist.

**Step:** $w'(1) = g'(g(1))\,g'(1) = g'(3)\cdot(-3) = \frac23\cdot(-3) = -2$.

**Answer:** $u'(1) = \frac34$, $v'(1)$ does not exist (corner of $g$ at $f(1) = 2$), $w'(1) = -2$. (This is Stewart §2.5 #65, the example on the slides.)

---

## Check: The Chain Rule With Values

? Using the same graphs of $f$ and $g$, find $u'(4)$, where $u(x) = f(g(x))$.

![Grid graph of f (orange) through (-1,1), (0,0), (2,4), (6,3) and g (blue) through (0,6), (2,0), (5,2), all straight segments](https://posh-nightingale-269.convex.site/dojo/figures/a9095b145ef62b3e.svg)

**Answer:** $\frac43$

**Explain:** First $g(4) = \frac43$ (on the segment from $(2, 0)$ with slope $\frac23$: $0 + \frac23\cdot2 = \frac43$). $\frac43$ lies in $[0, 2]$, where $f$ has slope $2$, so $f'\!\left(\frac43\right) = 2$. And $g'(4) = \frac23$. So $u'(4) = 2\cdot\frac23 = \frac43$.

---

## Check: The Chain Rule With Values

? Using the same graphs, find $v'(3)$, where $v(x) = g(f(x))$.

![Grid graph of f (orange) through (-1,1), (0,0), (2,4), (6,3) and g (blue) through (0,6), (2,0), (5,2), all straight segments](https://posh-nightingale-269.convex.site/dojo/figures/a9095b145ef62b3e.svg)

**Answer:** $-\frac16$

**Explain:** First $f(3) = 4 - \frac14 = \frac{15}{4}$ (one step past $x = 2$ on the slope $-\frac14$ segment). $\frac{15}4 > 2$, so $g'\!\left(\frac{15}4\right) = \frac23$. And $f'(3) = -\frac14$. So $v'(3) = \frac23\cdot\left(-\frac14\right) = -\frac16$.

---

## Check: The Chain Rule With Values

? **From Stewart §2.5 #63.** A table of values for $f$, $g$, $f'$ and $g'$ is given.

| $x$ | $f(x)$ | $g(x)$ | $f'(x)$ | $g'(x)$ |
|---|---|---|---|---|
| $1$ | $3$ | $2$ | $4$ | $6$ |
| $2$ | $1$ | $8$ | $5$ | $7$ |
| $3$ | $7$ | $2$ | $7$ | $9$ |

If $h(x) = f(g(x))$, find $h'(1)$.

**Answer:** $30$

**Explain:** $g(1) = 2$, so $h'(1) = f'(2)\,g'(1) = 5\cdot6 = 30$. The trap is $f'(1)\,g'(1) = 24$. (Likewise $H(x) = g(f(x))$ gives $H'(1) = g'(f(1))\,f'(1) = g'(3)\cdot4 = 36$.)

---

## Logarithmic Differentiation

Some functions are long products and quotients of powers, like $\frac{x^{3/4}\sqrt{x^2 + 5}}{(x^4 + 1)^5}$. The quotient rule works but gets messy. Others, like $x^x$, have the variable in the base **and** the exponent, and no rule so far applies at all.

**Method of logarithmic differentiation.**

1. **Take logarithms** of both sides, $\ln f(x) = \ln(\dots)$, and use the log laws to turn products into sums, quotients into differences and powers into factors:
$$\ln(AB) = \ln A + \ln B, \quad \ln\frac AB = \ln A - \ln B, \quad \ln A^r = r\ln A.$$
2. **Differentiate** both sides with respect to $x$. On the left, the chain rule gives $\frac{d}{dx}\ln f(x) = \frac{f'(x)}{f(x)}$.
3. **Solve for $f'(x)$**: multiply both sides by $f(x)$.

(Strictly, use $\ln\lvert f\rvert$ when $f$ can be negative; the derivative comes out the same.)

---

## Worked Example: Logarithmic Differentiation

? Differentiate $f(x) = \dfrac{x^{3/4}\sqrt{x^2 + 5}}{(x^4 + 1)^5}$.

**Step:** Take logs: $\ln f(x) = \ln\left(x^{3/4}\sqrt{x^2 + 5}\right) - \ln(x^4 + 1)^5$.

**Step:** Log laws: $\ln f(x) = \frac34\ln x + \frac12\ln(x^2 + 5) - 5\ln(x^4 + 1)$.

**Step:** Differentiate both sides (chain rule on each log): $\frac{f'(x)}{f(x)} = \frac{3}{4x} + \frac12\cdot\frac{2x}{x^2 + 5} - 5\cdot\frac{4x^3}{x^4 + 1} = \frac{3}{4x} + \frac{x}{x^2 + 5} - \frac{20x^3}{x^4 + 1}$.

**Step:** Multiply by $f(x)$.

**Answer:** $f'(x) = \dfrac{x^{3/4}\sqrt{x^2 + 5}}{(x^4 + 1)^5}\left(\dfrac{3}{4x} + \dfrac{x}{x^2 + 5} - \dfrac{20x^3}{x^4 + 1}\right)$.

---

## Check: Logarithmic Differentiation

? The slides' second example: $f(x) = \dfrac{(x^2 + 1)^{3/2}e^{2x}}{x^5\sqrt[3]{x^4 + 2}}$. After taking logs and differentiating, $\frac{f'(x)}{f(x)}$ equals:

1. $\dfrac{3}{2(x^2 + 1)} + 2x - \dfrac5x - \dfrac{1}{3(x^4 + 2)}$
2. $\dfrac{3x}{x^2 + 1} + 2 - \dfrac5x - \dfrac{4x^3}{3(x^4 + 2)}$
3. $\dfrac{3x}{x^2 + 1} + 2 + \dfrac5x + \dfrac{4x^3}{3(x^4 + 2)}$
4. $\dfrac{3x}{x^2 + 1} + e^{2x} - \dfrac5x - \dfrac{4x^3}{3(x^4 + 2)}$
5. $\dfrac{3x}{x^2 + 1} + 2 - 5x^4 - \dfrac{4x^3}{x^4 + 2}$

**Correct:** 2
**Explain:** $\ln f = \frac32\ln(x^2 + 1) + 2x - 5\ln x - \frac13\ln(x^4 + 2)$, because $\ln e^{2x} = 2x$. Differentiate: $\frac32\cdot\frac{2x}{x^2 + 1} = \frac{3x}{x^2 + 1}$, then $2$, then $-\frac5x$, then $-\frac13\cdot\frac{4x^3}{x^4 + 2}$. Option 3 forgets that the denominator's logs are **subtracted**; option 1 forgets the inner derivatives.

---

## Worked Example: A Variable Power $x^x$

? Differentiate $f(x) = x^x$, $x > 0$.

**Step:** Neither rule fits: the power rule needs a constant exponent, the exponential rule a constant base. So take logs: $\ln f(x) = \ln x^x = x\ln x$.

**Step:** Differentiate both sides. Right side, product rule: $1\cdot\ln x + x\cdot\frac1x = \ln x + 1$. So $\frac{f'(x)}{f(x)} = \ln x + 1$.

**Step:** Multiply by $f(x) = x^x$.

**Answer:** $f'(x) = x^x(\ln x + 1)$. (Equivalently write $x^x = e^{x\ln x}$ and use the chain rule.)

---

## Check: A Variable Power

? Differentiate $f(x) = x^{\sin x}$, $x > 0$.

**Answer:** $x^{\sin x}\left(\cos(x)\ln(x) + \frac{\sin x}{x}\right)$

**Explain:** $\ln f = \sin x\ln x$. Product rule: $\frac{f'}{f} = \cos x\ln x + \sin x\cdot\frac1x$. Multiply by $f = x^{\sin x}$.

---

## Check: Last Questions

? Differentiate $f(x) = \ln\left(\sin x\right)$ on $0 < x < \pi$.

**Answer:** $\cot x$

**Explain:** $(\ln g)' = \frac{g'}{g}$ with $g = \sin x$: $\frac{\cos x}{\sin x} = \cot x$.

---

## Check: Last Questions

? Find the tangent line to $y = \sqrt{1 + x^3}$ at the point $(2, 3)$. Enter it as $y = mx + b$.

**Answer:** $y = 2x - 1$

**Explain:** $y' = \frac{3x^2}{2\sqrt{1 + x^3}}$, so at $x = 2$ the slope is $\frac{12}{2\cdot3} = 2$. Tangent: $y = 3 + 2(x - 2) = 2x - 1$. (This is Stewart §2.5 #52.)

---

## Stewart Warm-up

The next checks are exercises from Stewart's *Calculus* (8th ed.), §2.5 and §6.4. (The §2.5 homework, #1–55, has its own practice set.) Before each one, ask:

1. What is the **outermost** operation? Product or quotient → those rules first; a function of something → chain rule.
2. How many **layers**? One derivative factor per layer, multiplied.
3. Values only? Find the **inner value** first.
4. Variable in base and exponent, or a long product of powers? **Logarithmic differentiation.**

---

## Check: Stewart Warm-up

? **From Stewart §2.5 #61.** If $F(x) = f(g(x))$, where $f(-2) = 8$, $f'(-2) = 4$, $f'(5) = 3$, $g(5) = -2$ and $g'(5) = 6$, find $F'(5)$.

**Answer:** $24$

**Explain:** $F'(5) = f'(g(5))\,g'(5) = f'(-2)\cdot6 = 4\cdot6 = 24$. The given $f'(5) = 3$ is a distractor: $f'$ is needed at $g(5) = -2$, not at $5$.

---

## Check: Stewart Warm-up

? **From Stewart §2.5 #69.** If $r(x) = f(g(h(x)))$, where $h(1) = 2$, $g(2) = 3$, $h'(1) = 4$, $g'(2) = 5$ and $f'(3) = 6$, find $r'(1)$.

**Answer:** $120$

**Explain:** Three layers: $r'(1) = f'(g(h(1)))\cdot g'(h(1))\cdot h'(1)$. Inner values: $h(1) = 2$, $g(2) = 3$. So $r'(1) = f'(3)\,g'(2)\,h'(1) = 6\cdot5\cdot4 = 120$.

---

## Check: Stewart Warm-up

? **From Stewart §6.4 #3.** Differentiate $f(x) = \sin(\ln x)$.

**Answer:** $\frac{\cos(\ln x)}{x}$

**Explain:** Outer $\sin$, inner $\ln x$: $\cos(\ln x)\cdot\frac1x$.

---

## Check: Stewart Warm-up

? **From Stewart §6.4 #35.** Find $f'(1)$ for $f(x) = \ln(x + \ln x)$.

**Answer:** $2$

**Explain:** $f'(x) = \frac{1 + \frac1x}{x + \ln x}$. At $x = 1$: $\frac{1 + 1}{1 + 0} = 2$.

---

## Check: Stewart Warm-up

? **From Stewart §2.5 #75.** The displacement of a particle on a vibrating string is given by $s(t) = 10 + \frac14\sin(10\pi t)$, where $s$ is in centimetres and $t$ in seconds. Find the velocity of the particle after $t$ seconds.

**Answer:** $\frac{5\pi}{2}\cos(10\pi t)$

**Explain:** The constant $10$ drops out. Chain rule on the sine: $\frac14\cos(10\pi t)\cdot10\pi = \frac{5\pi}{2}\cos(10\pi t)$ cm/s.

---

## Check: Stewart Warm-up

? **From Stewart §6.4 #43.** Use logarithmic differentiation to find the derivative of $y = (x^2 + 2)^2(x^4 + 4)^4$.

**Answer:** $(x^2 + 2)^2(x^4 + 4)^4\left(\frac{4x}{x^2 + 2} + \frac{16x^3}{x^4 + 4}\right)$

**Explain:** $\ln y = 2\ln(x^2 + 2) + 4\ln(x^4 + 4)$. Differentiate: $\frac{y'}{y} = \frac{2\cdot2x}{x^2 + 2} + \frac{4\cdot4x^3}{x^4 + 4}$. Multiply by $y$.

---

## Check: Stewart Warm-up

? **From Stewart §2.5 #73.** Find $D^{103}\cos 2x$ (the 103rd derivative) by finding the first few derivatives and observing the pattern.

1. $2^{103}\cos2x$
2. $-2^{103}\cos 2x$
3. $2^{103}\sin2x$
4. $-2^{103}\sin2x$
5. $103\cdot2\sin2x$

**Correct:** 3
**Explain:** Each derivative brings a factor $2$ (chain rule) and moves one step round the cycle $\cos \to -\sin \to -\cos \to \sin \to \cos$. $103 = 4\cdot25 + 3$, so it is the third step: $\sin$, with a plus sign. Hence $2^{103}\sin 2x$.

---

## Wrap-Up

Your cheat sheet for this lesson:

- **Chain rule:** $\frac{df}{dx} = \frac{df}{dg}\cdot\frac{dg}{dx}$, i.e. $[f(g(x))]' = f'(g(x))\,g'(x)$. Outer derivative with the inside unchanged, times the inner derivative.
- **Patterns:** $(g^\alpha)' = \alpha g^{\alpha-1}g'$; $(e^g)' = e^gg'$; $(\ln g)' = \frac{g'}{g}$; $(\sin g)' = g'\cos g$; $(\cos g)' = -g'\sin g$.
- **Layers:** one factor per layer, from the outside in. $\sin^nx = (\sin x)^n$, not $\sin(x^n)$.
- **Values:** $(f\circ g)'(a) = f'(g(a))\,g'(a)$; find $g(a)$ first; a corner at $g(a)$ can make it fail.
- **Log differentiation:** $\ln f$ → log laws → $\frac{f'}{f}$ → multiply by $f$. Use it for $x^x$, $x^{\sin x}$ and long products/quotients.

Next up: **Derivatives, Part 4: Implicit Functions and Inverses.** What if $y$ is not given as a formula, as on the circle $x^2 + y^2 = 1$? Differentiate the equation itself, with the chain rule on every $y$.

---

## Check: Final

? Differentiate $f(x) = \left(\dfrac{x - 1}{x + 1}\right)^3$.

**Answer:** $\frac{6(x - 1)^2}{(x + 1)^4}$

**Explain:** Outer cube: $3\left(\frac{x - 1}{x + 1}\right)^2$. Inner quotient: $\frac{(x + 1) - (x - 1)}{(x + 1)^2} = \frac{2}{(x + 1)^2}$. Multiply: $3\cdot\frac{(x - 1)^2}{(x + 1)^2}\cdot\frac{2}{(x + 1)^2} = \frac{6(x - 1)^2}{(x + 1)^4}$.
