## Welcome

How steep is the curve $y = x^2$ at the point $(1, 1)$? A straight line has one slope everywhere, but a curve bends, so its steepness changes from point to point. The same question in physics: a car's position changes with time, so how fast is it going **at this instant**? Both questions lead to one limit, the **derivative**, the main tool of differential calculus.

This is Part 1 of a five-part series on Chapter 3 (Differentiation). You need **Limits, Parts 1 and 2** and **Continuity**: one-sided limits, factoring and rationalising $\frac00$ forms.

You will learn to:

- find the slope of a **tangent line** as the limit of **secant** slopes,
- find **average** and **instantaneous velocity**,
- compute a **derivative from its definition**, in Newton's and Leibniz's notation,
- write the **equation of a tangent line**,
- spot where a function is **not differentiable**, and use **one-sided derivatives**.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| derivative, differentiate | đạo hàm, lấy đạo hàm |
| differentiable | khả vi |
| tangent line, secant line | tiếp tuyến, cát tuyến |
| slope | hệ số góc (độ dốc) |
| rate of change | tốc độ thay đổi |
| (average / instantaneous) velocity, speed | vận tốc (trung bình / tức thời), tốc độ |
| difference quotient | tỉ sai phân |
| differential | vi phân |
| corner, vertical tangent | điểm góc, tiếp tuyến thẳng đứng |

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears. Cards titled **Worked Example** reveal one step at a time: try the next step yourself before you reveal it.

---

## The Big Picture

Here is the whole lesson on one card. Each idea uses only the ideas above it.

1. **Secant slope.** Between $P(a, f(a))$ and a nearby $Q(a + h, f(a + h))$ the slope is the **difference quotient** $\frac{f(a + h) - f(a)}{h}$.
2. **Tangent slope = derivative.** Let $Q$ slide to $P$: $f'(a) = \lim_{h\to0}\frac{f(a + h) - f(a)}{h}$, if the limit exists. Then $f$ is **differentiable** at $a$.
3. **Velocity.** For a position $s = f(t)$ the same quotient is the average velocity, and its limit $f'(a)$ is the instantaneous velocity.
4. **Tangent line.** $y = f(a) + f'(a)(x - a)$.
5. **Where it fails.** A jump, a **corner** or a **vertical tangent** has no derivative. Differentiable implies continuous, but not the other way round.

---

## The Tangent Problem

A **linear** function $f(x) = mx + b$ changes at a **constant rate** $m$. A **nonlinear** function changes at a rate that **depends on $x$**: $x^2$ is almost flat near $0$ and steep near $5$. To measure how fast $f$ changes **at one point**, we use the slope of the **tangent line** there: the line that touches the curve at that point and points the way the curve is heading. (Calculus, founded by **Newton** and **Leibniz** in the 17th century, grew out of this problem and the velocity problem below.)

We want the slope of the tangent line at $P(c, f(c))$ on the curve $y = f(x)$. A slope needs **two** points, but the tangent line only gives us one.

**Strategy.** Take a second point $Q(c + h, f(c + h))$ on the curve, near $P$ ($h \neq 0$). The line $PQ$ is a **secant line**, and its slope is

$$m_{PQ} = \frac{\text{rise}}{\text{run}} = \frac{f(c + h) - f(c)}{(c + h) - c} = \frac{f(c + h) - f(c)}{h}.$$

This fraction is called the **difference quotient**.

Now let $Q$ slide along the curve towards $P$, that is, let $h \to 0$. The secant lines turn and settle on the tangent line. So the tangent line is the **limiting position** of the secants, and its slope is the limit of their slopes:

$$m = \lim_{Q\to P} m_{PQ} = \lim_{h\to0}\frac{f(c + h) - f(c)}{h}.$$

At $h = 0$ the quotient is $\frac00$, so this is exactly the kind of limit you learned to compute in Limits, Part 2: simplify first, then let $h \to 0$.

---

## Worked Example: Tangent Slopes of $y = x^2$

? Find the slope of the tangent line to $y = x^2$ at $x = 1$ and at $x = -\frac32$.

**Step:** Use $m = \lim_{h\to0}\frac{f(a + h) - f(a)}{h}$ with $f(x) = x^2$.

**Step:** At $a = 1$: $\frac{(1 + h)^2 - 1^2}{h} = \frac{1 + 2h + h^2 - 1}{h} = \frac{2h + h^2}{h} = 2 + h$ for $h \neq 0$.

**Step:** So $m = \lim_{h\to0}(2 + h) = 2$.

**Step:** At $a = -\frac32$: $\left(-\frac32 + h\right)^2 - \left(-\frac32\right)^2 = \frac94 - 3h + h^2 - \frac94 = h(h - 3)$.

**Step:** Divide by $h$ and let $h \to 0$: $m = \lim_{h\to0}(h - 3) = -3$.

**Answer:** Slope $2$ at $x = 1$ and slope $-3$ at $x = -\frac32$. The negative slope says the parabola is falling there, as it is left of its vertex.

---

## Check: The Tangent Problem

? Use the limit of secant slopes to find the slope of the tangent line to $y = x^2$ at $x = 3$.

**Answer:** $6$

**Explain:** $\frac{(3 + h)^2 - 9}{h} = \frac{9 + 6h + h^2 - 9}{h} = 6 + h$, which tends to $6$ as $h \to 0$. Notice the pattern from the worked example: at $x = a$ the slope of $x^2$ is $2a$.

---

## Check: The Tangent Problem

? Find the slope of the tangent line to $y = x^3$ at $x = 1$, using the limit of secant slopes.

**Answer:** $3$

**Explain:** $(1 + h)^3 = 1 + 3h + 3h^2 + h^3$, so $\frac{(1 + h)^3 - 1}{h} = \frac{3h + 3h^2 + h^3}{h} = 3 + 3h + h^2 \to 3$. Cancelling $h$ is allowed because a limit only uses $h \neq 0$.

---

## The Velocity Problem

An object moves along a straight line. Its **position** (displacement from the origin) at time $t$ is $s = f(t)$.

**Average velocity** from $t = a$ to $t = a + h$ is displacement over elapsed time:

$$v_{\text{avg}} = \frac{\text{displacement}}{\text{elapsed time}} = \frac{f(a + h) - f(a)}{h}.$$

It is the same difference quotient as before. An average over a long interval hides what happens inside it (parents who want to see their baby grow measure it every day, not once a year). So shrink the interval: as $h \to 0$ the average velocity approaches the **instantaneous velocity**

$$v(a) = \lim_{h\to0}\frac{f(a + h) - f(a)}{h}.$$

On a position–time graph, $v(a)$ is the **slope of the tangent** at $t = a$. For example, if the tangent at $t = 3$ s passes through $(1.5, 0)$ and $(5, 80)$ (metres), then $v(3) = \frac{80 - 0}{5 - 1.5} \approx 23$ m/s.

**Speed** is the size of the velocity, $\lvert v \rvert$. A velocity of $-4$ m/s means a speed of $4$ m/s in the negative direction.

---

## Worked Example: A Falling Stone

? A stone is dropped from a cliff. After $t$ seconds it has fallen $s = 5t^2$ metres. Find its average velocity over $[1, 1.1]$ and its velocity at $t = 1$.

**Step:** Average velocity on $[1, 1.1]$: $\frac{s(1.1) - s(1)}{0.1} = \frac{5(1.21) - 5}{0.1} = \frac{1.05}{0.1} = 10.5$ m/s.

**Step:** For the instantaneous velocity, use a general $h$: $s(1 + h) - s(1) = 5(1 + 2h + h^2) - 5 = 10h + 5h^2$.

**Step:** Divide by $h$: $\frac{10h + 5h^2}{h} = 10 + 5h$.

**Step:** Let $h \to 0$: $v(1) = 10$ m/s.

**Answer:** $10.5$ m/s on average over $[1, 1.1]$; exactly $10$ m/s at $t = 1$. The average over a short interval is close to, but not equal to, the instantaneous value.

---

## Check: The Velocity Problem

? A cyclist's position is $s(t) = t^2 + 2t$ metres after $t$ seconds. Find the average velocity over the interval $[2, 4]$, in m/s.

**Answer:** $8$

**Explain:** $s(4) = 16 + 8 = 24$ and $s(2) = 4 + 4 = 8$. Average velocity $= \frac{24 - 8}{4 - 2} = \frac{16}{2} = 8$ m/s.

---

## Check: The Velocity Problem

? A ball is thrown upward; its height is $s(t) = 20t - 5t^2$ metres. Find its velocity at $t = 3$ (a negative answer means it is falling).

**Answer:** $-10$

**Explain:** $s(3 + h) - s(3) = 20(3 + h) - 5(9 + 6h + h^2) - (60 - 45) = 20h - 30h - 5h^2 = -10h - 5h^2$. Divide by $h$: $-10 - 5h \to -10$. So $v(3) = -10$ m/s: the ball is falling, with speed $10$ m/s.

---

## The Derivative

The tangent problem and the velocity problem lead to the **same limit**. It also measures any rate of change: cost per extra unit, growth per day, and so on. So it gets a name.

**Definition (derivative).** Let $y = f(x)$. The **derivative of $f$ at $x = a$** is

$$f'(a) = \lim_{\Delta x\to0}\frac{f(a + \Delta x) - f(a)}{\Delta x} = \lim_{\Delta x\to0}\frac{\Delta f}{\Delta x},$$

**if the limit exists**. Then $f$ is **differentiable** at $a$.

The same limit is written three ways:

$$f'(a) = \lim_{h\to0}\frac{f(a + h) - f(a)}{h} = \lim_{\Delta x\to0}\frac{f(a + \Delta x) - f(a)}{\Delta x} = \lim_{x\to a}\frac{f(x) - f(a)}{x - a}.$$

$\Delta x$ ("delta $x$") just renames $h$ to say "the change in $x$". The third form puts $x = a + \Delta x$, so $x \to a$.

**Notation.**

- **Newton:** $f'(a)$, read "$f$ prime of $a$".
- **Leibniz:** $\dfrac{df}{dx}\Big|_{x=a}$ or $\dfrac{dy}{dx}\Big|_{x=a}$.

Letting $a$ vary gives the **derivative function** $f'(x) = \frac{df}{dx}$.

---

## Check: The Derivative

? Which expression is **not** equal to $f'(a)$ (when the limit exists)?

1. $\displaystyle\lim_{h\to0}\frac{f(a + h) - f(a)}{h}$
2. $\displaystyle\lim_{x\to a}\frac{f(x) - f(a)}{x - a}$
3. $\displaystyle\lim_{\Delta x\to0}\frac{f(a + \Delta x) - f(a)}{\Delta x}$
4. $\displaystyle\lim_{h\to0}\frac{f(a + h) - f(a)}{a}$
5. $\dfrac{df}{dx}\Big|_{x=a}$

**Correct:** 4
**Explain:** The denominator must be the **change in $x$** ($h$, $\Delta x$ or $x - a$), which goes to $0$ together with the change in $f$. Dividing by $a$ gives no slope at all; in fact the top tends to $0$, so option 4 is $0$ for any continuous $f$.

---

## Check: The Derivative

? The limit $\displaystyle\lim_{x\to2}\frac{x^4 - 16}{x - 2}$ is $f'(a)$ for $f(x) = x^4$ and $a = 2$. Find its value.

**Answer:** $32$

**Explain:** Use the third form, $\lim_{x\to a}\frac{f(x) - f(a)}{x - a}$, with $f(2) = 16$. Factor: $x^4 - 16 = (x - 2)(x + 2)(x^2 + 4)$, so the quotient is $(x + 2)(x^2 + 4) \to 4 \cdot 8 = 32$. Spotting a derivative inside a limit is a common exam question.

---

## The Differential

Two kinds of "change in $f$" appear in calculus:

- $\Delta x$ and $\Delta f = f(x + \Delta x) - f(x)$ are **actual, finite** changes.
- $dx$ and $df$ are **infinitesimal** (vanishingly small) changes, linked by the **differential**

$$df = f'(x)\,dx.$$

This is why Leibniz's notation $\frac{df}{dx}$ looks like a fraction: the derivative is the ratio of the infinitesimal changes. For a small but real $\Delta x$, the differential is a good estimate of the real change:

$$\Delta f \approx df = f'(x)\,\Delta x.$$

**Example.** $f(x) = x^2$ at $x = 3$, $\Delta x = 0.1$. Real change: $\Delta f = 3.1^2 - 9 = 0.61$. Differential: $f'(3) = 6$ (from the Tangent Problem check), so $df = 6(0.1) = 0.6$. Close, but not equal. You will use this in Part 5 (linear approximation).

---

## Check: The Differential

? For $f(x) = x^2$ at $x = 5$ with $\Delta x = 0.2$, compute the actual change $\Delta f$. (Then compare with $df = 2(5)(0.2) = 2$.)

**Answer:** $2.04$

**Explain:** $\Delta f = f(5.2) - f(5) = 27.04 - 25 = 2.04$. The differential $df = f'(5)\,\Delta x = 10(0.2) = 2$ misses only the $(\Delta x)^2 = 0.04$ term.

---

## Worked Example: Constant and Linear Functions

? From the definition, find $f'(0)$ and $f'(a)$ for $f(x) = 2$; then find $f'(1)$ and $f'(x)$ for $f(x) = 2x + 3$.

**Step:** For $f(x) = 2$: $f'(x) = \lim_{\Delta x\to0}\frac{f(x + \Delta x) - f(x)}{\Delta x} = \lim_{\Delta x\to0}\frac{2 - 2}{\Delta x} = \lim_{\Delta x\to0}0 = 0$.

**Step:** So $f'(0) = 0$ and $f'(a) = 0$ for every $a \in \mathbb{R}$: a constant does not change.

**Step:** For $f(x) = 2x + 3$: $f(x + \Delta x) - f(x) = 2(x + \Delta x) + 3 - (2x + 3) = 2\Delta x$.

**Step:** So $f'(x) = \lim_{\Delta x\to0}\frac{2\Delta x}{\Delta x} = 2$, and $f'(1) = 2$.

**Answer:** $(2)' = 0$ everywhere; $(2x + 3)' = 2$ everywhere. The slope of a line is constant: it is the coefficient of $x$.

---

## Worked Example: The Square Root

? Find $\dfrac{df}{dx}$ for $f(x) = \sqrt{x}$, $x > 0$, from the definition.

**Step:** $f'(x) = \lim_{\Delta x\to0}\frac{\sqrt{x + \Delta x} - \sqrt{x}}{\Delta x}$. At $\Delta x = 0$ this is $\frac00$, and the top has a difference of roots: **rationalise**.

**Step:** Multiply top and bottom by the conjugate $\sqrt{x + \Delta x} + \sqrt{x}$. The top becomes $(x + \Delta x) - x = \Delta x$.

**Step:** So the quotient is $\frac{\Delta x}{\Delta x\left(\sqrt{x + \Delta x} + \sqrt{x}\right)} = \frac{1}{\sqrt{x + \Delta x} + \sqrt{x}}$.

**Step:** Let $\Delta x \to 0$: the bottom tends to $2\sqrt{x}$, which is not $0$ because $x > 0$.

**Answer:** $\dfrac{df}{dx} = f'(x) = \dfrac{1}{2\sqrt{x}}$ for $x > 0$.

---

## Check: The Square Root

? Use the definition (rationalise, as for $\sqrt{x}$) to find $f'(x)$ for $f(x) = \sqrt{x + 4}$, $x > -4$.

**Answer:** $\frac{1}{2\sqrt{x + 4}}$

**Explain:** $\frac{\sqrt{x + 4 + \Delta x} - \sqrt{x + 4}}{\Delta x}$; multiply by the conjugate: the top becomes $\Delta x$, leaving $\frac{1}{\sqrt{x + 4 + \Delta x} + \sqrt{x + 4}} \to \frac{1}{2\sqrt{x + 4}}$. It is the $\sqrt{x}$ result shifted left by $4$.

---

## Worked Example: A Quadratic

? Find $\dfrac{df}{dx}$ for $f(x) = x^2 - x + 1$ from the definition.

**Step:** Expand $f(x + \Delta x) = (x + \Delta x)^2 - (x + \Delta x) + 1 = x^2 + 2x\Delta x + (\Delta x)^2 - x - \Delta x + 1$.

**Step:** Subtract $f(x) = x^2 - x + 1$: everything without $\Delta x$ cancels, leaving $2x\Delta x + (\Delta x)^2 - \Delta x$.

**Step:** Divide by $\Delta x$: $2x + \Delta x - 1$.

**Step:** Let $\Delta x \to 0$: $2x - 1$.

**Answer:** $\dfrac{df}{dx} = f'(x) = 2x - 1$.

---

## Check: A Quadratic

? Find $f'(x)$ from the definition for $f(x) = 3x^2 + 2x - 5$.

**Answer:** $6x + 2$

**Explain:** $f(x + \Delta x) - f(x) = 3\left(2x\Delta x + (\Delta x)^2\right) + 2\Delta x = 6x\Delta x + 3(\Delta x)^2 + 2\Delta x$. Divide by $\Delta x$: $6x + 3\Delta x + 2 \to 6x + 2$. The constant $-5$ cancels straight away.

---

## Check: A Quadratic

? Find $f'(x)$ from the definition for $f(x) = \dfrac{1}{x}$, $x \neq 0$.

**Answer:** $-\frac{1}{x^2}$

**Explain:** Combine the fractions: $\frac{1}{x + \Delta x} - \frac1x = \frac{x - (x + \Delta x)}{x(x + \Delta x)} = \frac{-\Delta x}{x(x + \Delta x)}$. Divide by $\Delta x$: $\frac{-1}{x(x + \Delta x)} \to -\frac{1}{x^2}$.

---

## Worked Example: The Power $x^n$

? Let $n \in \mathbb{N}$ and $f(x) = x^n$. Find $f'(x)$ from the definition.

**Step:** By the binomial theorem, $(x + \Delta x)^n = \sum_{k=0}^{n}\binom{n}{k}x^{n-k}(\Delta x)^k = x^n + nx^{n-1}\Delta x + \binom n2 x^{n-2}(\Delta x)^2 + \dots$

**Step:** Subtract $x^n$ (the $k = 0$ term): $(x + \Delta x)^n - x^n = \sum_{k=1}^{n}\binom{n}{k}x^{n-k}(\Delta x)^k$.

**Step:** Divide by $\Delta x$: $\sum_{k=1}^{n}\binom{n}{k}x^{n-k}(\Delta x)^{k-1} = nx^{n-1} + \binom n2 x^{n-2}\Delta x + \dots$

**Step:** Let $\Delta x \to 0$: every term after the first still has a factor $\Delta x$ and vanishes.

**Answer:** $\dfrac{d}{dx}x^n = nx^{n-1}$, the **power rule**. In Part 2 you will see it holds for every real exponent, e.g. $(\sqrt x)' = (x^{1/2})' = \frac12x^{-1/2}$, matching the worked example.

---

## Check: The Power $x^n$

? Use the power rule to find $f'(2)$ for $f(x) = x^5$.

**Answer:** $80$

**Explain:** $f'(x) = 5x^4$, so $f'(2) = 5 \cdot 16 = 80$.

---

## Check: The Power $x^n$

? Recognise the limit $\displaystyle\lim_{h\to0}\frac{(1 + h)^{10} - 1}{h}$ as a derivative and find its value.

**Answer:** $10$

**Explain:** It is $f'(1)$ for $f(x) = x^{10}$ (first form, $a = 1$, $f(1) = 1$). By the power rule $f'(x) = 10x^9$, so $f'(1) = 10$. Expanding $(1 + h)^{10}$ by hand would work too, but slowly.

---

## The Tangent Line

The tangent line at $(a, f(a))$ passes through that point and has slope $f'(a)$. By the point–slope form of a line:

$$y = f(a) + f'(a)(x - a).$$

**Recipe.**

1. Compute $f(a)$, the point.
2. Compute $f'(a)$, the slope.
3. Substitute into $y = f(a) + f'(a)(x - a)$ and simplify to $y = mx + b$.

**Example.** $y = x^2$ at $x = 1$: the point is $(1, 1)$, the slope is $2$, so $y = 1 + 2(x - 1) = 2x - 1$.

---

## Check: The Tangent Line

? Find the tangent line to $y = x^3$ at the point $(1, 1)$. Enter it as $y = mx + b$.

**Answer:** $y = 3x - 2$

**Explain:** The slope is $f'(1) = 3$ (from the earlier check, or the power rule $3x^2$ at $1$). Then $y = 1 + 3(x - 1) = 3x - 2$.

---

## Check: The Tangent Line

? Find the tangent line to $y = \dfrac1x$ at $x = 2$. Enter it as $y = mx + b$.

**Answer:** $y = -\frac14x + 1$

**Explain:** The point is $\left(2, \frac12\right)$. The slope is $f'(2) = -\frac{1}{2^2} = -\frac14$ (from $(\frac1x)' = -\frac1{x^2}$). So $y = \frac12 - \frac14(x - 2) = -\frac14x + 1$.

---

## When a Function Is Not Differentiable

Not every function has a derivative everywhere. There are three classic ways to fail at a point $a$:

1. **Discontinuity** (a jump, a hole, an asymptote). The secants from the two sides don't settle on one line.
2. **Corner** (sharp edge). The function is continuous, but the slope **changes abruptly**: the left and right secant slopes approach different numbers. Example: $\lvert x \rvert$ at $0$.
3. **Vertical tangent.** The curve is continuous and smooth-looking, but the tangent is vertical, so the secant slopes tend to $\pm\infty$. Example: $\sqrt[3]{x}$ at $0$.

![One curve: a corner at x = -3, a jump at x = 1 (filled dot below, open dot above), and a vertical tangent at x = 4](https://posh-nightingale-269.convex.site/dojo/figures/bff460262ddfa4c3.svg)

Where $f$ **is** differentiable, its graph is **smooth**: no hole, no break, no sharp edge, no vertical tangent.

---

## Check: Not Differentiable

? In the graph on the previous card, which statement is true?

1. $f$ is not differentiable at $x = 1$ only, because that is the only break.
2. $f$ is not differentiable at $x = -3$, $x = 1$ and $x = 4$.
3. $f$ is not differentiable at $x = -3$ and $x = 1$; at $x = 4$ the curve is continuous, so it is differentiable.
4. $f$ is not differentiable at $x = 1$ and $x = 4$; a corner still has a tangent.
5. $f$ is differentiable everywhere it is defined.

**Correct:** 2
**Explain:** $x = -3$ is a **corner** (slopes about $0.9$ on the left and $-0.5$ on the right). $x = 1$ is a **jump**, so $f$ is not even continuous. $x = 4$ is a **vertical tangent**: continuous, but the slope blows up. Option 3 forgets that continuity is not enough.

---

## Check: Not Differentiable

? Why is $f(x) = \sqrt[3]{x}$ not differentiable at $x = 0$?

1. It is not continuous at $0$.
2. It has a corner at $0$.
3. It is not defined at $0$.
4. The difference quotient $\frac{\sqrt[3]{h} - 0}{h} = \frac{1}{h^{2/3}} \to \infty$: the tangent at $0$ is vertical.
5. It is differentiable at $0$, with $f'(0) = 0$.

**Correct:** 4
**Explain:** $\sqrt[3]{x}$ is defined and continuous at $0$ with $f(0) = 0$. But $\frac{h^{1/3}}{h} = h^{-2/3}$, and $h^{2/3} > 0$ is tiny on both sides, so the quotient tends to $+\infty$. An infinite limit is not a derivative: the tangent line is the vertical line $x = 0$.

---

## Differentiable Implies Continuous

**Theorem.** If $f$ is differentiable at $a$, then $f$ is continuous at $a$.

**Proof.** Since $f$ is differentiable at $a$, $\lim_{x\to a}\frac{f(x) - f(a)}{x - a} = f'(a)$. For $x \neq a$ write

$$f(x) - f(a) = \frac{f(x) - f(a)}{x - a}\cdot(x - a).$$

Take the limit with the product law (both limits exist):

$$\lim_{x\to a}\left[f(x) - f(a)\right] = f'(a)\cdot\lim_{x\to a}(x - a) = f'(a)\cdot0 = 0.$$

So $\lim_{x\to a}f(x) = f(a)$: that is continuity at $a$. $\blacksquare$

**The converse is false.** $f(x) = \lvert x \rvert$ is continuous at $0$, but it has a corner there, so it is not differentiable.

In practice the theorem is used backwards (its contrapositive): **not continuous ⇒ not differentiable**. A jump is never differentiable.

---

## Check: Differentiable Implies Continuous

? Decide each statement.

**Choose:**
| | Statement | |
|---|---|---|
| 1 | If $f$ is differentiable at $2$, then $\lim_{x\to2}f(x) = f(2)$. | [[True {correct} / False]] |
| 2 | If $f$ is continuous at $2$, then $f'(2)$ exists. | [[True / False {correct}]] |
| 3 | If $f$ has a jump at $2$, then $f'(2)$ does not exist. | [[True {correct} / False]] |
| 4 | If $f'(2)$ does not exist, then $f$ is not continuous at $2$. | [[True / False {correct}]] |

**Explain:** **1 True:** that is the theorem. **2 False:** $\lvert x - 2\rvert$ is continuous at $2$ but has a corner. **3 True:** not continuous ⇒ not differentiable. **4 False:** again $\lvert x - 2\rvert$, or a vertical tangent like $\sqrt[3]{x - 2}$: no derivative, but continuous.

---

## Check: Differentiable Implies Continuous

? Let $f(x) = \begin{cases} x^2, & x \le 1, \\ x + 3, & x > 1. \end{cases}$ Why is $f$ not differentiable at $x = 1$?

1. Because the formula changes at $x = 1$.
2. Because the slopes $2x$ and $1$ differ at $x = 1$, so it is a corner.
3. Because $f(1)$ is not defined.
4. Because $\lim_{x\to1^-}f(x) = 1$ and $\lim_{x\to1^+}f(x) = 4$: $f$ is not continuous at $1$.
5. It is differentiable at $1$.

**Correct:** 4
**Explain:** Always check continuity first. The left limit is $1^2 = 1$, the right limit is $1 + 3 = 4$: a jump, so no derivative, whatever the slopes are. Option 1 is not a reason by itself: a piecewise function can be differentiable where its formula changes (see the next cards).

---

## One-Sided Derivatives

At a point where the formula changes, compute the slope from each side separately:

$$f'_+(a) = \lim_{\Delta x\to0^+}\frac{f(a + \Delta x) - f(a)}{\Delta x}, \qquad f'_-(a) = \lim_{\Delta x\to0^-}\frac{f(a + \Delta x) - f(a)}{\Delta x}.$$

These are the **right-hand** and **left-hand derivatives**. Like any limit:

$$f'(a) \text{ exists} \iff f'_+(a) \text{ and } f'_-(a) \text{ exist and are equal.}$$

**Recipe for a piecewise function at the break point $a$:**

1. Check **continuity** at $a$. If it fails, stop: not differentiable.
2. Find $f'_-(a)$ and $f'_+(a)$ from the two formulas.
3. Equal ⇒ $f'(a)$ is that common value. Different ⇒ a corner, no derivative.

Away from the break point, just differentiate the formula that holds there.

---

## Worked Example: $f(x) = 2\lvert x \rvert + 1$

? Let $f(x) = 2\lvert x \rvert + 1$. Find $f'(-2)$, $f'(1)$ and $f'(0)$, if they exist.

**Step:** Write it piecewise: $f(x) = 2x + 1$ for $x \ge 0$ and $f(x) = -2x + 1$ for $x < 0$.

**Step:** Near $x = -2$ only the left formula is used: $f'(-2) = (-2x + 1)'\big|_{x=-2} = -2$.

**Step:** Near $x = 1$: $f'(1) = (2x + 1)'\big|_{x=1} = 2$.

**Step:** At $0$, $f(0) = 1$ and $f$ is continuous. Right side: $f'_+(0) = \lim_{\Delta x\to0^+}\frac{(2\Delta x + 1) - 1}{\Delta x} = \lim\frac{2\Delta x}{\Delta x} = 2$.

**Step:** Left side: $f'_-(0) = \lim_{\Delta x\to0^-}\frac{(-2\Delta x + 1) - 1}{\Delta x} = -2$.

**Answer:** $f'(-2) = -2$, $f'(1) = 2$, and $f'(0)$ **does not exist**: $f'_+(0) = 2 \neq -2 = f'_-(0)$, a sharp edge at $x = 0$.

---

## Check: One-Sided Derivatives

? Let $f(x) = \lvert x - 2 \rvert + x$. Fill in the one-sided derivatives at $x = 2$.

**Choose:**
| | value |
|---|---|
| $f'_-(2)$ | [[$0$ {correct} / $1$ / $2$ / $-1$]] |
| $f'_+(2)$ | [[$0$ / $1$ / $2$ {correct} / $-1$]] |
| $f'(2)$ | [[$0$ / $1$ / $2$ / does not exist {correct}]] |

**Explain:** For $x < 2$: $f(x) = -(x - 2) + x = 2$, a constant, slope $0$. For $x \ge 2$: $f(x) = (x - 2) + x = 2x - 2$, slope $2$. $f$ is continuous at $2$ (both give $2$), but the slopes differ: a corner. Averaging to $1$ is not a rule.

---

## Check: One-Sided Derivatives

? Let $f(x) = \begin{cases} x^2 + 1, & x \le 1, \\ 2x, & x > 1. \end{cases}$ Is $f$ differentiable at $x = 1$? If so, enter $f'(1)$.

**Answer:** $2$

**Explain:** **Continuity:** left $1 + 1 = 2$, right $2(1) = 2$, and $f(1) = 2$. **Slopes:** left $(x^2 + 1)' = 2x \to 2$, right $(2x)' = 2$. They agree, so $f'(1) = 2$: the line $y = 2x$ is the tangent to the parabola at $(1, 2)$, and the graph has no corner.

---

## Check: Last Questions

? A particle's position is $s(t) = t^3$ metres. Find its average velocity on $[1, 3]$ and its velocity at $t = 2$. Which pair is right?

1. $13$ m/s and $12$ m/s
2. $13$ m/s and $8$ m/s
3. $12$ m/s and $12$ m/s
4. $26$ m/s and $12$ m/s
5. $13$ m/s and $6$ m/s

**Correct:** 1
**Explain:** Average: $\frac{27 - 1}{3 - 1} = 13$ m/s. Instantaneous: $s'(t) = 3t^2$, so $v(2) = 12$ m/s. Option 4 forgets to divide by the elapsed time $2$; option 2 uses $t^3$ instead of its derivative.

---

## Stewart Warm-up

The next checks are exercises from Stewart's *Calculus* (8th ed.), §1.4, §2.1 and §2.2. Before each one, ask:

1. Is it a **slope or a velocity at one point**? Set up $\lim_{h\to0}\frac{f(a + h) - f(a)}{h}$, simplify, let $h \to 0$.
2. Does it ask for **$f'(x)$ or $f'(a)$ by definition**? Same limit with a letter; expand, cancel $h$, then let $h \to 0$.
3. Does it ask **"which $f$ and $a$"**? Match the limit with one of the three forms.
4. Does the formula **change** or have an absolute value? Check continuity, then the one-sided slopes.

---

## Check: Stewart Warm-up

? **From Stewart §2.1 #13.** If a ball is thrown into the air with a velocity of $40$ ft/s, its height (in feet) after $t$ seconds is given by $y = 40t - 16t^2$. Find the velocity when $t = 2$, in ft/s.

**Answer:** $-24$

**Explain:** $y(2 + h) - y(2) = 40h - 16(4h + h^2) = -24h - 16h^2$. Divide by $h$: $-24 - 16h \to -24$. The ball is coming down at $24$ ft/s.

---

## Check: Stewart Warm-up

? **From Stewart §2.1 #31.** Find $f'(a)$ for $f(x) = 3x^2 - 4x + 1$.

**Answer:** $6a - 4$

**Explain:** $f(a + h) - f(a) = 3(2ah + h^2) - 4h = 6ah + 3h^2 - 4h$. Divide by $h$: $6a + 3h - 4 \to 6a - 4$.

---

## Check: Stewart Warm-up

? **From Stewart §2.1 #39.** The limit $\displaystyle\lim_{x\to2}\frac{x^6 - 64}{x - 2}$ represents the derivative of some function $f$ at some number $a$. Which pair is right?

1. $f(x) = x^6$, $a = 2$
2. $f(x) = x^6 - 64$, $a = 64$
3. $f(x) = x^6$, $a = 64$
4. $f(x) = \frac{x^6 - 64}{x - 2}$, $a = 2$
5. $f(x) = x^2$, $a = 6$

**Correct:** 1
**Explain:** Match $\lim_{x\to a}\frac{f(x) - f(a)}{x - a}$: $a = 2$, and $f(a) = 64 = 2^6$, so $f(x) = x^6$. (So the limit is $6 \cdot 2^5 = 192$.) Option 4 confuses the difference quotient with the function.

---

## Check: Stewart Warm-up

? **From Stewart §1.4 #3.** The point $P(2, -1)$ lies on the curve $y = \dfrac{1}{1 - x}$. Find the slope of the tangent line at $P$ (use the limit of secant slopes).

**Answer:** $1$

**Explain:** $f(2 + h) = \frac{1}{1 - (2 + h)} = -\frac{1}{1 + h}$. So $\frac{f(2 + h) - f(2)}{h} = \frac{-\frac{1}{1 + h} + 1}{h} = \frac{\frac{h}{1 + h}}{h} = \frac{1}{1 + h} \to 1$. The tangent is $y = x - 3$.

---

## Check: Stewart Warm-up

? **From Stewart §2.2 #57.** Show that $f(x) = \lvert x - 6 \rvert$ is not differentiable at $6$, and find a formula for $f'$. Which is right?

1. $f'(x) = 1$ for all $x$
2. $f'(x) = -1$ for $x < 6$ and $1$ for $x > 6$; at $6$, $f'_-(6) = -1 \neq 1 = f'_+(6)$
3. $f'(x) = 1$ for $x < 6$ and $-1$ for $x > 6$; corner at $6$
4. $f'(x) = \frac{x - 6}{\lvert x - 6\rvert}$ for all $x$, including $6$
5. $f$ is not continuous at $6$, so $f'(6)$ does not exist

**Correct:** 2
**Explain:** For $x > 6$, $f(x) = x - 6$ with slope $1$. For $x < 6$, $f(x) = 6 - x$ with slope $-1$. At $6$, $f$ is continuous ($f(6) = 0$) but the one-sided derivatives differ: a corner. Option 4 is right away from $6$ but is $\frac00$ at $6$; option 5 is false, since $\lvert x - 6 \rvert$ is continuous.

---

## Wrap-Up

Your cheat sheet for this lesson:

- **Difference quotient** $\frac{f(a + h) - f(a)}{h}$: secant slope, average velocity, average rate of change.
- **Derivative:** $f'(a) = \lim_{h\to0}\frac{f(a + h) - f(a)}{h} = \lim_{x\to a}\frac{f(x) - f(a)}{x - a}$. Notation $f'(a)$, $\frac{df}{dx}\big|_{x=a}$.
- **By definition:** expand, cancel the $h$ (rationalise roots, combine fractions), then let $h \to 0$.
- **Results so far:** $(c)' = 0$, $(mx + b)' = m$, $(x^n)' = nx^{n-1}$, $(\sqrt x)' = \frac{1}{2\sqrt x}$, $\left(\frac1x\right)' = -\frac1{x^2}$.
- **Tangent line:** $y = f(a) + f'(a)(x - a)$. **Velocity** $v = s'(t)$, **speed** $\lvert v\rvert$. **Differential** $df = f'(x)\,dx$, and $\Delta f \approx df$.
- **No derivative** at a jump, a corner ($f'_- \neq f'_+$) or a vertical tangent. Differentiable ⇒ continuous; not conversely ($\lvert x\rvert$).

Next up: **Derivatives, Part 2: The Rules.** Instead of the definition every time, you will use a table of basic derivatives ($x^\alpha$, $e^x$, $\ln x$, $\sin x$, $\cos x$) and the sum, product and quotient rules, then take higher derivatives.

---

## Check: Final

? Let $f(x) = \begin{cases} x^2, & x \le 2, \\ 4x - 4, & x > 2. \end{cases}$ Which statement is true at $x = 2$?

1. $f$ is not continuous at $2$, so it is not differentiable there.
2. $f$ is continuous at $2$ but has a corner, so $f'(2)$ does not exist.
3. $f$ is continuous at $2$ and $f'(2) = 4$.
4. $f'(2) = 2$, the average of the slopes.
5. $f'(2)$ does not exist because the formula changes at $2$.

**Correct:** 3
**Explain:** Continuity: left $2^2 = 4$, right $4(2) - 4 = 4$, and $f(2) = 4$. Slopes: left $2x \to 4$, right $4$. Equal, so $f'(2) = 4$, and $y = 4x - 4$ is exactly the tangent line to $y = x^2$ at $(2, 4)$. A change of formula alone (option 5) proves nothing.
