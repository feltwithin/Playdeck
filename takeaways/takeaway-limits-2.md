## Welcome

In Part 1 you read limits off tables and graphs. Now you will **compute** them exactly. Most limits fall to a short list of moves: plug in, and if plugging in gives the meaningless $\frac00$, factor, rationalise or combine fractions until it doesn't. At infinity, divide by the highest power. And when a formula oscillates, trap it between two simpler functions.

This is Part 2 of a three-part series on Chapter 2b (Limits and Continuity). You need **Limits, Part 1**: one-sided limits, infinite limits and limits at infinity.

You will learn to:

- use the **limit laws** and the direct substitution property,
- resolve $\frac00$ by **factoring**, **rationalising** and **combining fractions**,
- compute limits at infinity by **dividing by the highest power**,
- use the **Squeeze Theorem**, the **Zero Limit Theorem** and "bounded times zero",
- use $\lim_{x\to0}\frac{\sin x}{x} = 1$.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| limit laws | các quy tắc tính giới hạn |
| indeterminate form | dạng vô định |
| factor, rationalise | phân tích nhân tử, nhân liên hợp |
| conjugate | biểu thức liên hợp |
| highest power | lũy thừa bậc cao nhất |
| Squeeze Theorem | định lý kẹp |
| bounded | bị chặn |

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears. Cards titled **Worked Example** reveal one step at a time: try the next step yourself before you reveal it.

---

## The Big Picture

Here is the whole lesson on one card. Each idea uses only the ideas above it.

1. **Limit laws.** Limits pass through $+$, $-$, $\times$, $\div$ (non-zero denominator), powers and roots. So for polynomials and rational functions, **plug in** whenever $a$ is in the domain.
2. **$\frac00$ is a signal, not an answer.** Rewrite the fraction: factor and cancel, multiply by the conjugate, or combine fractions. Then plug in.
3. **At $\pm\infty$:** divide top and bottom by the highest power of $x$ in the denominator. With roots, remember $\sqrt{x^2} = \lvert x \rvert$.
4. **Squeeze:** if $f \le g \le h$ and $f, h \to L$, then $g \to L$. Special case: **bounded × (something $\to 0$) $\to 0$**.
5. **One trig limit:** $\lim_{x\to0}\frac{\sin x}{x} = 1$.

---

## The Limit Laws

**Theorem (Limit Laws).** If $\lim_{x\to a} f(x)$ and $\lim_{x\to a} g(x)$ exist, then

- (a) $\lim_{x\to a}\,[f(x) \pm g(x)] = \lim_{x\to a} f(x) \pm \lim_{x\to a} g(x)$,
- (b) $\lim_{x\to a}\,[f(x)\,g(x)] = \lim_{x\to a} f(x) \cdot \lim_{x\to a} g(x)$,
- (c) $\lim_{x\to a} \dfrac{f(x)}{g(x)} = \dfrac{\lim_{x\to a} f(x)}{\lim_{x\to a} g(x)}$, **provided** $\lim_{x\to a} g(x) \neq 0$.

The laws are also valid for $x\to\infty$ and $x\to-\infty$, and for one-sided limits.

Repeating (b) and adding a constant factor gives more: $\lim c f = c\lim f$, $\lim [f]^n = [\lim f]^n$, and $\lim \sqrt[n]{f} = \sqrt[n]{\lim f}$ (for even $n$, when $\lim f > 0$).

**Direct substitution.** Starting from $\lim_{x\to a} x = a$ and $\lim_{x\to a} c = c$, the laws build every polynomial. So for a **polynomial** $p$, $\lim_{x\to a} p(x) = p(a)$, and for a **rational function** $\frac{p}{q}$ with $q(a) \neq 0$, $\lim_{x\to a}\frac{p(x)}{q(x)} = \frac{p(a)}{q(a)}$.

The condition "if the limits exist" matters: the laws say nothing when a piece has no limit.

---

## Check: The Limit Laws

? Suppose $\lim_{x\to a} f(x) = 3$ and $\lim_{x\to a} g(x) = -1$. Find $\lim_{x\to a} \dfrac{2f(x) - [g(x)]^2}{f(x) + g(x)}$.

**Answer:** $\frac52$

**Explain:** The denominator's limit is $3 + (-1) = 2 \neq 0$, so the quotient law applies. Numerator: $2(3) - (-1)^2 = 6 - 1 = 5$. So the limit is $\frac52$. A common slip is $(-1)^2 = -1$, which gives $\frac72$.

---

## Check: The Limit Laws

? Find $\lim_{x\to2} \dfrac{x^3 - 2x + 1}{x^2 + 1}$.

**Answer:** $1$

**Explain:** This is a rational function and the denominator at $x = 2$ is $5 \neq 0$, so plug in: $\frac{8 - 4 + 1}{4 + 1} = \frac55 = 1$.

---

## When Plugging In Gives $\frac00$

If the denominator tends to $0$, the quotient law is off. Look at the numerator too:

- **non-zero over $0$**: an infinite limit or DNE (Part 1: find the signs).
- **$0$ over $0$**: an **indeterminate form**. The answer could be anything; it depends on how fast top and bottom shrink. You must **rewrite** the expression first.

The key fact that makes rewriting legal: if $f(x) = g(x)$ for all $x$ near $a$ **except at $a$**, then $\lim_{x\to a} f(x) = \lim_{x\to a} g(x)$. The limit never looks at $x = a$.

**Example (factor and cancel).** Compute $\lim_{x\to2}\dfrac{x^2 - 4}{x - 2}$. Plugging in gives $\frac00$. Factor the numerator:

$$\frac{x^2 - 4}{x - 2} = \frac{(x - 2)(x + 2)}{x - 2} = x + 2, \qquad x \neq 2.$$

Then, by the limit laws,

$$\lim_{x\to2}\frac{x^2 - 4}{x - 2} = \lim_{x\to2}(x + 2) = 4.$$

If $p(a) = 0$ for a polynomial $p$, then $(x - a)$ is a factor of $p$. So a $\frac00$ in a rational function always has a common factor to cancel.

---

## Check: Factor and Cancel

? Find $\lim_{x\to3} \dfrac{x^2 - x - 6}{x^2 - 9}$.

**Answer:** $\frac56$

**Explain:** Plugging in gives $\frac00$, so $x - 3$ is a factor of both. $\frac{(x - 3)(x + 2)}{(x - 3)(x + 3)} = \frac{x + 2}{x + 3}$ for $x \neq 3$, which tends to $\frac{5}{6}$.

---

## Check: Factor and Cancel

? Find $\lim_{x\to-2} \dfrac{x^3 + 8}{x + 2}$.

**Answer:** $12$

**Explain:** Sum of cubes: $x^3 + 8 = (x + 2)(x^2 - 2x + 4)$. After cancelling, the limit is $(-2)^2 - 2(-2) + 4 = 4 + 4 + 4 = 12$.

---

## Check: Factor and Cancel

? Find $\lim_{h\to0} \dfrac{(1 + h)^3 - 1}{h}$.

**Answer:** $3$

**Explain:** Expand: $(1 + h)^3 - 1 = 3h + 3h^2 + h^3 = h(3 + 3h + h^2)$. Cancel $h$ and let $h\to0$: the limit is $3$. This kind of limit is exactly the derivative you will meet in Chapter 3.

---

## Rationalise with the Conjugate

When a $\frac00$ involves a square root, multiply top and bottom by the **conjugate**. It turns $\sqrt{A} - B$ into $A - B^2$, which is root-free:

$$(\sqrt{A} - B)(\sqrt{A} + B) = A - B^2.$$

**Example.** $\lim_{x\to0}\dfrac{\sqrt{x + 4} - 2}{x}$. Plugging in gives $\frac{2 - 2}{0} = \frac00$.

$$\frac{\sqrt{x + 4} - 2}{x}\cdot\frac{\sqrt{x + 4} + 2}{\sqrt{x + 4} + 2} = \frac{(x + 4) - 4}{x\left(\sqrt{x + 4} + 2\right)} = \frac{1}{\sqrt{x + 4} + 2}, \quad x \neq 0.$$

Now plug in: the limit is $\frac{1}{2 + 2} = \frac14$.

**Tip:** don't multiply out the denominator. Leave $x(\sqrt{x + 4} + 2)$ factored so the $x$ cancels in plain sight.

---

## Check: Rationalise

? Find $\lim_{x\to7} \dfrac{\sqrt{x + 2} - 3}{x - 7}$.

**Answer:** $\frac16$

**Explain:** Multiply by $\frac{\sqrt{x + 2} + 3}{\sqrt{x + 2} + 3}$. The top becomes $(x + 2) - 9 = x - 7$, which cancels with the bottom, leaving $\frac{1}{\sqrt{x + 2} + 3} \to \frac{1}{3 + 3} = \frac16$.

---

## Check: Rationalise

? Find $\lim_{x\to0} \dfrac{x}{3 - \sqrt{9 - x}}$.

**Answer:** $6$

**Explain:** The root is in the denominator, so rationalise there: multiply by $\frac{3 + \sqrt{9 - x}}{3 + \sqrt{9 - x}}$. The bottom becomes $9 - (9 - x) = x$, which cancels the $x$ on top, leaving $3 + \sqrt{9 - x} \to 3 + 3 = 6$.

---

## Combine the Fractions

A fraction inside a fraction: put the small fractions over a **common denominator** first.

---

## Worked Example: Combining Fractions

? Find $\lim_{x\to2}\dfrac{\frac1x - \frac12}{x - 2}$.

**Step:** Plugging in gives $\frac{\frac12 - \frac12}{0} = \frac00$, so rewrite.

**Step:** Combine the top over the common denominator $2x$: $\frac1x - \frac12 = \frac{2 - x}{2x}$.

**Step:** Divide by $x - 2$: $\dfrac{2 - x}{2x(x - 2)}$.

**Step:** Note $2 - x = -(x - 2)$, so for $x \neq 2$ this is $\dfrac{-1}{2x}$.

**Step:** Plug in: $\dfrac{-1}{2\cdot2} = -\dfrac14$.

**Answer:** $-\frac14$

---

## Check: Combine the Fractions

? Find $\lim_{h\to0} \dfrac{\frac{1}{4 + h} - \frac14}{h}$.

**Answer:** $-\frac{1}{16}$

**Explain:** Common denominator: $\frac{1}{4 + h} - \frac14 = \frac{4 - (4 + h)}{4(4 + h)} = \frac{-h}{4(4 + h)}$. Dividing by $h$ leaves $\frac{-1}{4(4 + h)} \to -\frac{1}{16}$. Forgetting the minus sign from $4 - (4 + h)$ gives $\frac1{16}$.

---

## Check: Combine the Fractions

? Find $\lim_{x\to1}\left(\dfrac{1}{x - 1} - \dfrac{2}{x^2 - 1}\right)$.

**Answer:** $\frac12$

**Explain:** Each term alone is infinite, so combine first. With $x^2 - 1 = (x - 1)(x + 1)$: $\frac{(x + 1) - 2}{(x - 1)(x + 1)} = \frac{x - 1}{(x - 1)(x + 1)} = \frac{1}{x + 1} \to \frac12$. "$\infty - \infty$" is another indeterminate form, not $0$.

---

## Limits at Infinity: Divide by the Highest Power

For a quotient as $x\to\pm\infty$, top and bottom usually both grow. Divide **every term** by the highest power of $x$ in the **denominator**, then use $\frac{1}{x^r}\to0$.

**Example.** $\lim_{x\to\infty}\dfrac{3x^2 - x + 1}{5x^2 + 2x}$. Divide by $x^2$:

$$\frac{3 - \frac1x + \frac{1}{x^2}}{5 + \frac2x} \;\to\; \frac{3 - 0 + 0}{5 + 0} = \frac35.$$

The same move gives the general rule for a rational function $\frac{p(x)}{q(x)}$ as $x\to\pm\infty$:

| degrees | limit | horizontal asymptote |
|---|---|---|
| $\deg p < \deg q$ | $0$ | $y = 0$ |
| $\deg p = \deg q$ | ratio of leading coefficients | $y$ = that ratio |
| $\deg p > \deg q$ | $\infty$ or $-\infty$ | none |

So the horizontal asymptote of a rational function is the same on both sides.

---

## Check: Divide by the Highest Power

? Find $\lim_{x\to\infty}\dfrac{4x^3 - x}{2x^3 + 7x^2 - 1}$.

**Answer:** $2$

**Explain:** Equal degrees ($3$ and $3$), so the limit is the ratio of leading coefficients, $\frac42 = 2$. In detail: divide by $x^3$ to get $\frac{4 - 1/x^2}{2 + 7/x - 1/x^3} \to \frac{4}{2}$.

---

## Check: Divide by the Highest Power

? What are the asymptotes of $f(x) = \dfrac{2x^2 + 1}{x^2 - 4}$?

1. Horizontal $y = 2$; vertical $x = 2$ and $x = -2$
2. Horizontal $y = 0$; vertical $x = \pm2$
3. Horizontal $y = 2$; vertical $x = 4$
4. Horizontal $y = \frac12$; vertical $x = \pm2$
5. No horizontal asymptote; vertical $x = \pm2$

**Correct:** 1
**Explain:** Equal degrees give $y = \frac21 = 2$ at both ends. The denominator $(x - 2)(x + 2)$ is $0$ at $x = \pm2$, where the numerator is $9 \neq 0$: two vertical asymptotes. Option 4 takes the ratio upside down.

---

## Roots at Infinity: $\sqrt{x^2} = \lvert x \rvert$

With a square root, divide inside the root by $x^2$, using $\sqrt{x^2} = \lvert x \rvert$:

- for $x > 0$ (so $x\to\infty$): $\sqrt{x^2} = x$,
- for $x < 0$ (so $x\to-\infty$): $\sqrt{x^2} = -x$.

**Example.** $\lim_{x\to-\infty}\dfrac{\sqrt{4x^2 + 1}}{x - 3}$. Here $x < 0$, so $\sqrt{4x^2 + 1} = \sqrt{x^2}\sqrt{4 + \frac1{x^2}} = -x\sqrt{4 + \frac{1}{x^2}}$. Then

$$\frac{-x\sqrt{4 + \frac{1}{x^2}}}{x\left(1 - \frac3x\right)} = \frac{-\sqrt{4 + \frac{1}{x^2}}}{1 - \frac3x} \;\to\; -2.$$

As $x\to\infty$ the same function tends to $+2$: two different horizontal asymptotes, $y = 2$ and $y = -2$.

**$\infty - \infty$ with a root:** multiply by the conjugate, as for $\frac00$.

$$\sqrt{x^2 + x} - x = \frac{(x^2 + x) - x^2}{\sqrt{x^2 + x} + x} = \frac{x}{\sqrt{x^2 + x} + x} = \frac{1}{\sqrt{1 + \frac1x} + 1} \to \frac12 \quad (x\to\infty).$$

---

## Check: Roots at Infinity

? Find $\lim_{x\to\infty}\left(\sqrt{x^2 + 6x} - x\right)$.

**Answer:** $3$

**Explain:** Conjugate: $\frac{(x^2 + 6x) - x^2}{\sqrt{x^2 + 6x} + x} = \frac{6x}{\sqrt{x^2 + 6x} + x}$. Divide by $x$ (positive): $\frac{6}{\sqrt{1 + 6/x} + 1} \to \frac{6}{2} = 3$. Answering $0$ treats $\infty - \infty$ as $0$.

---

## Check: Roots at Infinity

? Find $\lim_{x\to-\infty}\dfrac{\sqrt{9x^2 - x}}{2x + 5}$.

1. $\frac32$
2. $\frac92$
3. $0$
4. $-\frac32$
5. $-\infty$

**Correct:** 4
**Explain:** For $x < 0$, $\sqrt{9x^2 - x} = -x\sqrt{9 - \frac1x}$. Divide: $\frac{-x\sqrt{9 - 1/x}}{x(2 + 5/x)} = \frac{-\sqrt{9 - 1/x}}{2 + 5/x} \to -\frac32$. A square root is never negative, and $2x + 5 < 0$ here, so the answer must be negative. Option 1 uses $\sqrt{x^2} = x$, which is wrong for $x < 0$.

---

## The Squeeze Theorem

When a formula oscillates, algebra can't simplify it. Instead, trap it.

**Theorem (Squeeze Theorem).** If $f(x) \le g(x) \le h(x)$ for all $x$ near $a$ (except possibly at $a$), and

$$\lim_{x\to a} f(x) = \lim_{x\to a} h(x) = L,$$

then $\lim_{x\to a} g(x) = L$.

**Example.** Find $\lim_{x\to0} x^2\sin\frac1x$.

You **cannot** use the product law: $\lim_{x\to0}\sin\frac1x$ does not exist. But $-1 \le \sin\frac1x \le 1$ for all $x \neq 0$, and $x^2 \ge 0$, so

$$-x^2 \le x^2\sin\tfrac1x \le x^2.$$

As $\lim_{x\to0}(-x^2) = \lim_{x\to0}x^2 = 0$, the Squeeze Theorem gives $\lim_{x\to0}x^2\sin\frac1x = 0$.

---

## Check: The Squeeze Theorem

? Suppose $3x - 2 \le f(x) \le x^2 - x + 2$ for all $x$. Find $\lim_{x\to2} f(x)$.

**Answer:** $4$

**Explain:** Both bounds are polynomials, so plug in: $3(2) - 2 = 4$ and $4 - 2 + 2 = 4$. They agree, so $f$ is squeezed to $4$. (The bounds are consistent: $x^2 - x + 2 - (3x - 2) = (x - 2)^2 \ge 0$.)

---

## Check: The Squeeze Theorem

? To prove $\lim_{x\to0} x^4\cos\dfrac{2}{x} = 0$, which pair of bounds works for all $x \neq 0$?

1. $-1 \le x^4\cos\frac2x \le 1$
2. $0 \le x^4\cos\frac2x \le x^4$
3. $-x^4 \le x^4\cos\frac2x \le x^4$
4. $-\frac2x \le x^4\cos\frac2x \le \frac2x$
5. $x^4 \le x^4\cos\frac2x \le 2x^4$

**Correct:** 3
**Explain:** Multiply $-1 \le \cos\frac2x \le 1$ by $x^4 \ge 0$: $-x^4 \le x^4\cos\frac2x \le x^4$, and both bounds tend to $0$. Option 1 is true but useless: the bounds tend to $-1$ and $1$, not to the same number. Option 2 is false whenever the cosine is negative.

---

## The Zero Limit Theorem

**Theorem (Zero Limit Theorem).**

$$\lim_{x\to a}\lvert f(x) \rvert = 0 \iff \lim_{x\to a} f(x) = 0.$$

It lets you prove a limit is $0$ by working with $\lvert f \rvert$, which is never negative. That is handy because $x$ near $0$ can be **negative**, and multiplying an inequality by a negative number reverses it. Absolute values avoid splitting into one-sided limits.

**Example (again).** $0 \le \left\lvert \sin\frac1x \right\rvert \le 1$ for $x \neq 0$, so $0 \le \left\lvert x^2\sin\frac1x\right\rvert \le x^2$. Squeeze: $\lim_{x\to0}\left\lvert x^2\sin\frac1x\right\rvert = 0$, hence $\lim_{x\to0} x^2\sin\frac1x = 0$.

**Note:** the theorem is only about the limit $0$. For example $\lvert f \rvert \to 1$ does **not** give $f \to 1$: $f(x) = \frac{\lvert x\rvert}{x}$ has $\lvert f \rvert = 1$ but no limit at $0$.

---

## Worked Example: $x\,e^{\cos(1/x)}$

? Find $\lim_{x\to0} x\,e^{\cos(1/x)}$.

**Step:** $\lim_{x\to0}e^{\cos(1/x)}$ does not exist (the cosine oscillates), so the product law is off. Try the Zero Limit Theorem.

**Step:** Take the absolute value: $\left\lvert x\,e^{\cos(1/x)}\right\rvert = \lvert x \rvert\,e^{\cos(1/x)}$, since $e^{u} > 0$.

**Step:** $\cos\frac1x \le 1$, and $e^u$ is **increasing**, so $e^{\cos(1/x)} \le e^1 = e$.

**Step:** So $0 \le \left\lvert x\,e^{\cos(1/x)}\right\rvert \le e\lvert x \rvert$ for all $x \neq 0$.

**Step:** $\lim_{x\to0} e\lvert x\rvert = 0$, so by the Squeeze Theorem $\lim_{x\to0}\left\lvert x\,e^{\cos(1/x)}\right\rvert = 0$.

**Step:** By the Zero Limit Theorem, $\lim_{x\to0} x\,e^{\cos(1/x)} = 0$.

**Answer:** $0$

---

## Bounded Times Zero

The examples share one pattern, worth stating as a theorem.

**Theorem (consequence of the Squeeze Theorem).** Suppose $f(x)$ is **bounded** near $a$: $\lvert f(x)\rvert \le M$ for some constant $M$. If $\lim_{x\to a} g(x) = 0$, then

$$\lim_{x\to a} f(x)\,g(x) = 0.$$

*Why:* $0 \le \lvert f g\rvert \le M\lvert g\rvert \to 0$, then the Zero Limit Theorem.

**Examples.**

1. $f(x) = \sin\frac1x$ is bounded by $1$ and $g(x) = x \to 0$, so $\lim_{x\to0}x\sin\frac1x = 0$.
2. $f(x) = \cos\frac1x$ is bounded by $1$ and $g(x) = x^2 \to 0$, so $\lim_{x\to0}x^2\cos\frac1x = 0$.

It works at infinity too: $\lim_{x\to\infty}\frac{\sin x}{x} = \lim_{x\to\infty}\sin x\cdot\frac1x = 0$.

---

## Check: Bounded Times Zero

? Which limit can **not** be found with "bounded times zero"?

1. $\lim_{x\to0} x^3\sin\dfrac{1}{x^2}$
2. $\lim_{x\to\infty} \dfrac{\cos 3x}{x^2}$
3. $\lim_{x\to0} \sqrt{\lvert x\rvert}\,\cos\dfrac{1}{x}$
4. $\lim_{x\to\infty} \dfrac{2 + \sin x}{x}$
5. $\lim_{x\to0} \dfrac{1}{x}\sin\dfrac1x$

**Correct:** 5
**Explain:** In option 5 the factor $\frac1x$ does not tend to $0$; it blows up. In fact that limit does not exist. Every other option is a bounded factor ($\sin$, $\cos$, $2 + \sin x \in [1, 3]$) times something tending to $0$.

---

## Check: Bounded Times Zero

? Find $\lim_{x\to\infty} \dfrac{5x + \cos x}{x}$.

**Answer:** $5$

**Explain:** Split: $\frac{5x + \cos x}{x} = 5 + \cos x\cdot\frac1x$. The second term is bounded times zero, so it tends to $0$. The limit is $5$.

---

## A Key Trig Limit: $\frac{\sin x}{x}$

The slides don't list it, but you will need it in Chapter 3 for the derivative of $\sin x$:

$$\lim_{x\to0}\frac{\sin x}{x} = 1 \qquad (x \text{ in radians}).$$

Plugging in gives $\frac00$, and no algebra cancels it. Stewart (§2.4) proves it with the Squeeze Theorem: comparing areas in the unit circle gives $\cos x \le \frac{\sin x}{x} \le 1$ for small $x \neq 0$, and $\cos x \to 1$.

Consequences, by substitution:

- $\lim_{x\to0}\dfrac{\sin kx}{x} = k$: write $\frac{\sin kx}{x} = k\cdot\frac{\sin kx}{kx}$ and let $u = kx \to 0$.
- $\lim_{x\to0}\dfrac{\tan x}{x} = \lim_{x\to0}\dfrac{\sin x}{x}\cdot\dfrac{1}{\cos x} = 1\cdot1 = 1$.

Don't confuse it with $\lim_{x\to\infty}\frac{\sin x}{x} = 0$ (bounded times zero): the point $x$ goes to changes everything.

---

## Check: The Trig Limit

? Find $\lim_{x\to0}\dfrac{\sin 5x}{2x}$.

**Answer:** $\frac52$

**Explain:** $\frac{\sin 5x}{2x} = \frac52\cdot\frac{\sin 5x}{5x}$, and $\frac{\sin 5x}{5x} \to 1$ as $5x\to0$. So the limit is $\frac52$. Cancelling the $x$'s to get $\frac{\sin 5}{2}$ is not allowed: $x$ is inside the sine.

---

## Check: The Trig Limit

? Find $\lim_{x\to0}\dfrac{\tan 3x}{x}$.

**Answer:** $3$

**Explain:** $\frac{\tan 3x}{x} = 3\cdot\frac{\sin 3x}{3x}\cdot\frac{1}{\cos 3x} \to 3\cdot1\cdot1 = 3$.

---

## Last Questions: Computing Limits

Before each of the next checks, choose the move first:

- plug in works → done,
- $\frac00$ with polynomials → factor; with a root → conjugate; with fractions → common denominator,
- $x\to\pm\infty$ → divide by the highest power (watch $\sqrt{x^2} = \lvert x \rvert$),
- an oscillating factor → squeeze or bounded × zero.

---

## Check: Last Questions

? Find $\lim_{x\to4}\dfrac{\sqrt{x} - 2}{x - 4}$.

1. $0$
2. $\frac14$
3. $\frac12$
4. $4$
5. It does not exist.

**Correct:** 2
**Explain:** $\frac00$ with a root. Either rationalise, or notice $x - 4 = (\sqrt x - 2)(\sqrt x + 2)$. Both give $\frac{1}{\sqrt x + 2} \to \frac14$. Option 4 is the reciprocal: $\sqrt x + 2 \to 4$ belongs in the denominator.

---

## Check: Last Questions

? Find $\lim_{x\to\infty}\left(2x - \sqrt{4x^2 + x}\right)$.

**Answer:** $-\frac14$

**Explain:** $\infty - \infty$, so use the conjugate: $\frac{4x^2 - (4x^2 + x)}{2x + \sqrt{4x^2 + x}} = \frac{-x}{2x + \sqrt{4x^2 + x}}$. Divide by $x > 0$: $\frac{-1}{2 + \sqrt{4 + 1/x}} \to \frac{-1}{4}$.

---

## Check: Last Questions

? Find $\lim_{x\to0}\left(x^2\sin\dfrac1x + \dfrac{x^2 + x}{x}\right)$.

**Answer:** $1$

**Explain:** Two parts. $x^2\sin\frac1x \to 0$ (bounded times zero). $\frac{x^2 + x}{x} = x + 1 \to 1$ for $x \neq 0$. Both limits exist, so the sum law gives $0 + 1 = 1$.

---

## Stewart Warm-up

The next checks are exercises from Stewart's *Calculus* (8th ed.), §1.6 and §3.4. Name the move before you compute.

---

## Check: Stewart Warm-up

? **From Stewart §1.6 #12.** Evaluate $\lim_{x\to-3}\dfrac{x^2 + 3x}{x^2 - x - 12}$.

**Answer:** $\frac37$

**Explain:** Plugging in gives $\frac{9 - 9}{9 + 3 - 12} = \frac00$. Factor: $\frac{x(x + 3)}{(x - 4)(x + 3)} = \frac{x}{x - 4}$, which tends to $\frac{-3}{-7} = \frac37$.

---

## Check: Stewart Warm-up

? **From Stewart §1.6 #22.** Evaluate $\lim_{u\to2}\dfrac{\sqrt{4u + 1} - 3}{u - 2}$.

**Answer:** $\frac23$

**Explain:** Conjugate: the top becomes $(4u + 1) - 9 = 4(u - 2)$. Cancel $u - 2$: $\frac{4}{\sqrt{4u + 1} + 3} \to \frac{4}{3 + 3} = \frac23$.

---

## Check: Stewart Warm-up

? **From Stewart §1.6 #26.** Evaluate $\lim_{t\to0}\left(\dfrac1t - \dfrac{1}{t^2 + t}\right)$.

**Answer:** $1$

**Explain:** Common denominator $t(t + 1)$: $\frac{(t + 1) - 1}{t(t + 1)} = \frac{t}{t(t + 1)} = \frac{1}{t + 1} \to 1$.

---

## Check: Stewart Warm-up

? **From Stewart §3.4 #12.** Find $\lim_{x\to-\infty}\dfrac{4x^3 + 6x^2 - 2}{2x^3 - 4x + 5}$.

**Answer:** $2$

**Explain:** Equal degrees: divide by $x^3$ to get $\frac{4 + 6/x - 2/x^3}{2 - 4/x^2 + 5/x^3} \to \frac42 = 2$. The sign of $x$ doesn't matter here: both leading terms are odd powers.

---

## Check: Stewart Warm-up

? **From Stewart §3.4 #18.** Find $\lim_{x\to-\infty}\dfrac{\sqrt{1 + 4x^6}}{2 - x^3}$.

1. $-2$
2. $2$
3. $4$
4. $0$
5. $\infty$

**Correct:** 2
**Explain:** For $x < 0$, $\sqrt{x^6} = \lvert x^3 \rvert = -x^3$. So $\sqrt{1 + 4x^6} = -x^3\sqrt{\frac{1}{x^6} + 4}$. Divide top and bottom by $-x^3$: $\frac{\sqrt{1/x^6 + 4}}{-2/x^3 + 1} \to \frac{2}{1} = 2$. Check the sign: the top is positive and $2 - x^3 > 0$ for $x < 0$. Option 1 uses $\sqrt{x^6} = x^3$.

---

## Check: Stewart Warm-up

? **From Stewart §3.4 #22.** Find $\lim_{x\to-\infty}\left(\sqrt{4x^2 + 3x} + 2x\right)$.

**Answer:** $-\frac34$

**Explain:** Conjugate: $\frac{(4x^2 + 3x) - 4x^2}{\sqrt{4x^2 + 3x} - 2x} = \frac{3x}{\sqrt{4x^2 + 3x} - 2x}$. For $x < 0$, $\sqrt{4x^2 + 3x} = -x\sqrt{4 + 3/x}$, so the bottom is $-x\left(\sqrt{4 + 3/x} + 2\right)$. Then $\frac{3x}{-x(\sqrt{4 + 3/x} + 2)} \to \frac{3}{-4} = -\frac34$.

---

## Wrap-Up

Your cheat sheet for this lesson:

- **Limit laws:** sum, product, quotient (denominator limit $\neq 0$), powers, roots; also at $\pm\infty$. Polynomials and rational functions: **plug in** when $a$ is in the domain.
- **$\frac{c}{0}$, $c \neq 0$:** infinite or DNE. **$\frac00$:** rewrite, because equal-except-at-$a$ means equal limits.
- **Rewrites:** factor and cancel; conjugate for roots; common denominator for fractions; $\infty - \infty$ is indeterminate too.
- **At $\pm\infty$:** divide by the highest power in the denominator; degree rule for rational functions; $\sqrt{x^2} = \lvert x\rvert = -x$ when $x < 0$.
- **Squeeze:** $f \le g \le h$, $f, h \to L$ ⇒ $g \to L$. **Zero Limit:** $\lvert f\rvert \to 0 \iff f \to 0$. **Bounded × zero → zero.**
- **Trig:** $\frac{\sin x}{x}\to1$ as $x \to 0$; $\frac{\sin kx}{x} \to k$; $\frac{\sin x}{x}\to0$ as $x\to\infty$.

Next up: **Continuity.** "Plug in" is exactly what continuity means. You will classify discontinuities, make piecewise functions continuous, and use the Intermediate Value Theorem to prove equations have roots.

---

## Check: Final

? Find $\lim_{x\to0}\dfrac{\sqrt{1 + x} - 1}{x}$.

1. $0$
2. $1$
3. $2$
4. $\frac12$
5. It does not exist.

**Correct:** 4
**Explain:** $\frac00$ with a root, so multiply by the conjugate $\sqrt{1 + x} + 1$. The top becomes $(1 + x) - 1 = x$, which cancels: $\frac{1}{\sqrt{1 + x} + 1} \to \frac12$. Option 3 is the reciprocal.
