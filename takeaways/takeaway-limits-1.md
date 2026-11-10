## Welcome

What happens to $\dfrac{x^2 - 1}{x - 1}$ at $x = 1$? Plugging in gives $\frac00$, which means nothing. Yet the values **near** $1$ clearly settle down to something. Limits are the tool that describes "what $f(x)$ approaches", and calculus is built on them: continuity, derivatives and integrals are all defined with limits.

This is Part 1 of a three-part series on Chapter 2b (Limits and Continuity). You need the **Functions** series: domains, piecewise functions, $e^x$ and $\ln x$.

You will learn to:

- read and estimate $\lim_{x\to a} f(x)$, and tell the limit apart from the value $f(a)$,
- find **one-sided limits** and decide whether a limit exists,
- recognise **infinite limits** and find **vertical asymptotes**,
- find **limits at infinity** and **horizontal asymptotes**,
- use the two limits that define the number $e$.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| limit | giới hạn |
| one-sided limit (left / right) | giới hạn một phía (trái / phải) |
| does not exist (DNE) | không tồn tại |
| infinite limit, limit at infinity | giới hạn vô cực, giới hạn tại vô cực |
| vertical / horizontal asymptote | tiệm cận đứng / tiệm cận ngang |
| neighborhood | lân cận |
| bounded, oscillate | bị chặn, dao động |

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears. Cards titled **Worked Example** reveal one step at a time: try the next step yourself before you reveal it.

---

## The Big Picture

Here is the whole lesson on one card. Each idea uses only the ideas above it.

1. **Limit.** $\lim_{x\to a} f(x) = L$ means $f(x)$ gets as close to $L$ as we like when $x$ is close enough to $a$, **but not equal** to $a$. The value $f(a)$ plays no part.
2. **One-sided limits.** $x \to a^-$ comes from the left, $x \to a^+$ from the right. The limit exists **exactly when** both exist and are equal.
3. **Infinite limits.** $\lim_{x\to a} f(x) = \infty$ means $f(x)$ grows without bound near $a$. Then $x = a$ is a **vertical asymptote**.
4. **Limits at infinity.** $\lim_{x\to\infty} f(x) = L$ means $f(x)$ approaches $L$ far to the right. Then $y = L$ is a **horizontal asymptote**.
5. **The number $e$.** $\lim_{x\to\infty}\left(1 + \frac1x\right)^x = e$ and $\lim_{x\to0}(1 + x)^{1/x} = e$.

---

## The Idea of a Limit

Take $f(x) = \dfrac{x^2 - 1}{x - 1}$. It is **not defined** at $x = 1$. But look at values near $1$:

| $x$ | $0.9$ | $0.99$ | $0.999$ | $1.001$ | $1.01$ | $1.1$ |
|---|---|---|---|---|---|---|
| $f(x)$ | $1.9$ | $1.99$ | $1.999$ | $2.001$ | $2.01$ | $2.1$ |

As $x$ gets close to $1$ from either side, $f(x)$ gets close to $2$. We write

$$\lim_{x\to1}\frac{x^2 - 1}{x - 1} = 2.$$

**Definition (limit).** Let $f$ be defined in a **neighborhood** of $c$ (an open interval around $c$), but not necessarily at $c$ itself. We say the limit of $f(x)$ as $x$ goes to $c$ is $L$, and write $\lim_{x\to c} f(x) = L$, if we can make $f(x)$ **arbitrarily close** to $L$ by taking $x$ **sufficiently close to $c$ but not equal to $c$**.

Three facts follow straight from the definition:

- The limit ignores $f(c)$: $f(c)$ may be undefined, or a completely different number.
- A limit, if it exists, is **unique**.
- The limit of a constant is the constant, and $x$ approaches what $x$ approaches: $\lim_{x\to a} c = c$ and $\lim_{x\to a} x = a$.

---

## Check: The Idea of a Limit

? A function satisfies $\lim_{x\to3} f(x) = 7$. Which statement must be true?

1. $f(3) = 7$
2. $f(3)$ is defined, but it may differ from $7$.
3. $f(x)$ is close to $7$ whenever $x$ is close to $3$, $x \neq 3$; $f(3)$ could be $-1$ or undefined.
4. $f(x) = 7$ for every $x$ near $3$.
5. $f(7) = 3$

**Correct:** 3
**Explain:** A limit only describes values **near** $3$, never the value **at** $3$. So $f(3)$ could be $7$, $-1$, or not defined at all. Option 1 confuses the limit with the value; option 4 confuses "close to $7$" with "equal to $7$".

---

## Check: The Idea of a Limit

? The table shows values of $g(x) = \dfrac{\sqrt{x} - 1}{x - 1}$ near $x = 1$.

| $x$ | $0.99$ | $0.999$ | $1.001$ | $1.01$ |
|---|---|---|---|---|
| $g(x)$ | $0.50126$ | $0.50013$ | $0.49988$ | $0.49876$ |

Estimate $\lim_{x\to1} g(x)$.

**Answer:** $\frac12$

**Explain:** From both sides the values close in on $0.5$. You can confirm it: $x - 1 = (\sqrt x - 1)(\sqrt x + 1)$, so $g(x) = \frac{1}{\sqrt x + 1} \to \frac12$. Note that $g(1)$ is $\frac00$, undefined, yet the limit exists.

---

## One-Sided Limits

Sometimes the values approach different numbers from the two sides. So we also look at one side at a time.

**Definition (one-sided limits).** Let $f$ be defined near $a$, but not necessarily at $a$.

- $\lim_{x\to a^+} f(x) = L$, the **right-hand limit**, if we can make $f(x)$ arbitrarily close to $L$ by taking $x$ sufficiently close to $a$ and **bigger** than $a$.
- $\lim_{x\to a^-} f(x) = L$, the **left-hand limit**, the same with $x$ **smaller** than $a$.

The two-sided limit is tied to the one-sided ones:

**Theorem.** $\lim_{x\to a} f(x)$ exists **if and only if** $\lim_{x\to a^+} f(x)$ and $\lim_{x\to a^-} f(x)$ both exist and are **equal**. In that case all three are the same number.

**Consequently**, if $\lim_{x\to a^+} f(x) \neq \lim_{x\to a^-} f(x)$, then $\lim_{x\to a} f(x)$ **does not exist** (DNE).

One-sided limits are the natural tool for **piecewise functions**, which change formula at a point: on each side of the break, use the formula that holds on that side.

---

## Worked Example: A Piecewise Limit

? Compute $\lim_{x\to1} f(x)$, where
$$f(x) = \begin{cases} x^2 - 3, & x \le 1, \\ 8, & x > 1. \end{cases}$$

**Step:** The formula changes at $x = 1$, so check the two one-sided limits separately.

**Step:** **From the left** ($x < 1$), $f(x) = x^2 - 3$, so $\lim_{x\to1^-} f(x) = 1^2 - 3 = -2$.

**Step:** **From the right** ($x > 1$), $f(x) = 8$, so $\lim_{x\to1^+} f(x) = 8$.

**Step:** The one-sided limits are different: $-2 \neq 8$.

**Answer:** $\lim_{x\to1} f(x)$ does not exist (DNE).

---

## Check: One-Sided Limits

? Let $f(x) = \begin{cases} 2x + 1, & x < 2, \\ x^2 - 1, & x \ge 2. \end{cases}$ Fill in the limits at $x = 2$.

**Choose:**
| | value |
|---|---|
| $\lim_{x\to2^-} f(x)$ | [[$3$ / $5$ {correct} / $4$ / DNE]] |
| $\lim_{x\to2^+} f(x)$ | [[$3$ {correct} / $5$ / $4$ / DNE]] |
| $\lim_{x\to2} f(x)$ | [[$3$ / $5$ / $4$ / DNE {correct}]] |

**Explain:** Left of $2$ the formula is $2x + 1 \to 5$. Right of $2$ (and at $2$) it is $x^2 - 1 \to 3$. Since $5 \neq 3$, the two-sided limit does not exist. Averaging the sides to get $4$ is not a rule: a limit either exists or it doesn't.

---

## Check: One-Sided Limits

? Let $f(x) = \begin{cases} 3x - c, & x < 1, \\ x^2 + c, & x \ge 1. \end{cases}$ For which value of $c$ does $\lim_{x\to1} f(x)$ exist?

**Answer:** $1$

**Explain:** The limit exists exactly when the one-sided limits agree. Left: $3(1) - c = 3 - c$. Right: $1^2 + c = 1 + c$. Set them equal: $3 - c = 1 + c$, so $c = 1$. Then both sides approach $2$.

---

## One-Sided Limits and Absolute Values

An absolute value is a piecewise function in disguise:

$$\lvert u \rvert = \begin{cases} u, & u \ge 0, \\ -u, & u < 0. \end{cases}$$

So a limit with $\lvert x - a \rvert$ usually needs the two sides of $a$ separately.

**Example.** Find $\lim_{x\to3} \dfrac{\lvert x - 3 \rvert}{x - 3}$.

- For $x > 3$: $\lvert x - 3 \rvert = x - 3$, so the fraction is $1$. Hence $\lim_{x\to3^+} = 1$.
- For $x < 3$: $\lvert x - 3 \rvert = -(x - 3)$, so the fraction is $-1$. Hence $\lim_{x\to3^-} = -1$.
- The sides differ, so $\lim_{x\to3}$ does not exist.

The same splitting works for floor functions: $\lfloor x \rfloor$ jumps at every integer, so near an integer $n$ you get $\lim_{x\to n^-}\lfloor x\rfloor = n - 1$ and $\lim_{x\to n^+}\lfloor x\rfloor = n$.

---

## Check: One-Sided Limits and Absolute Values

? Find $\lim_{x\to-1} \dfrac{x^2 - 1}{\lvert x + 1 \rvert}$.

1. $2$
2. $-2$
3. $0$
4. It does not exist: the left limit is $2$ and the right limit is $-2$.
5. It does not exist: both one-sided limits are infinite.

**Correct:** 4
**Explain:** Factor: $x^2 - 1 = (x - 1)(x + 1)$. For $x > -1$, $\lvert x + 1 \rvert = x + 1$ and the fraction is $x - 1 \to -2$. For $x < -1$, $\lvert x + 1 \rvert = -(x + 1)$ and the fraction is $-(x - 1) \to 2$. Different sides, so DNE. Options 1 and 2 each look at one side only.

---

## Check: One-Sided Limits and Absolute Values

? Find $\lim_{x\to2.7} \lfloor x \rfloor$ and $\lim_{x\to3^-} \lfloor x \rfloor$. Which pair is right?

1. $2$ and $2$
2. $2$ and $3$
3. $3$ and $3$
4. $2.7$ and $3$
5. DNE and $2$

**Correct:** 1
**Explain:** Near $2.7$ (not an integer) $\lfloor x \rfloor = 2$ on a whole interval around it, so the limit is $2$. Just left of $3$, the values are $2.9$, $2.99$, … whose floor is $2$, so $\lim_{x\to3^-}\lfloor x\rfloor = 2$. The jump to $3$ only happens at $x = 3$ itself, which the left limit never reaches.

---

## Infinite Limits

Some functions don't settle near a point; they blow up.

**Definition (infinite limit).** Let $f$ be defined near $a$, but not necessarily at $a$. We write

$$\lim_{x\to a} f(x) = \infty$$

if we can make $f(x)$ **arbitrarily big** by taking $x$ sufficiently close to $a$, $x \neq a$. Likewise $\lim_{x\to a} f(x) = -\infty$ means $f(x)$ becomes arbitrarily large and **negative**, and the same idea works one side at a time ($x\to a^\pm$).

**Example.** $f(x) = \dfrac{1}{x^2}$. Near $0$ the denominator is a tiny **positive** number, so $f(x)$ is huge and positive from both sides: $\lim_{x\to0^+} f(x) = \lim_{x\to0^-} f(x) = \infty$. Hence $\lim_{x\to0} \frac{1}{x^2} = \infty$.

Note: $\infty$ is **not a number**. Writing $= \infty$ says *how* the limit fails to be a number: by growing without bound.

**Vertical asymptote.** The line $x = a$ is a **vertical asymptote** of $y = f(x)$ if at least one of the one-sided limits at $a$ is $\infty$ or $-\infty$.

---

## Worked Example: Signs Near a Vertical Asymptote

? Find $\lim_{x\to3^+} \dfrac{2x}{x - 3}$ and $\lim_{x\to3^-} \dfrac{2x}{x - 3}$.

**Step:** Plugging in $x = 3$ gives $\frac{6}{0}$: a **non-zero number over $0$**. That pattern always means an infinite limit; only the **sign** is left to find.

**Step:** Near $x = 3$ the numerator $2x$ is close to $6$, so it is **positive**.

**Step:** For $x > 3$ (just right of $3$), $x - 3$ is a small **positive** number. Positive over small positive is huge and positive: $\lim_{x\to3^+} \frac{2x}{x - 3} = \infty$.

**Step:** For $x < 3$, $x - 3$ is a small **negative** number. Positive over small negative is huge and negative: $\lim_{x\to3^-} \frac{2x}{x - 3} = -\infty$.

**Answer:** $\infty$ from the right, $-\infty$ from the left; $x = 3$ is a vertical asymptote.

---

## Check: Infinite Limits

? Find $\lim_{x\to2^-} \dfrac{x + 1}{x - 2}$.

1. $\infty$
2. $-\infty$
3. $3$
4. $0$
5. $-3$

**Correct:** 2
**Explain:** At $x = 2$ we get $\frac{3}{0}$, so the limit is infinite. The numerator is near $3$ (positive). For $x < 2$, $x - 2$ is a small negative number. Positive over small negative is large and negative: $-\infty$. Option 1 is the right-hand limit.

---

## Check: Infinite Limits

? Find $\lim_{x\to4} \dfrac{3 - x}{(x - 4)^2}$.

1. $\infty$
2. $-\infty$
3. $\infty$ from the right and $-\infty$ from the left, so DNE
4. $-1$
5. $0$

**Correct:** 2
**Explain:** The numerator approaches $3 - 4 = -1$ (negative). The denominator $(x - 4)^2$ is a small **positive** number from **both** sides, because it is a square. Negative over small positive is large and negative on both sides, so the limit is $-\infty$. Option 3 would be right for $(x - 4)$ to an **odd** power.

---

## Finding Vertical Asymptotes

For a fraction $\dfrac{p(x)}{q(x)}$, a vertical asymptote can only occur where the denominator is $0$. But not every zero of the denominator gives one:

1. **Factor** top and bottom.
2. **Cancel** common factors. A cancelled zero leaves a **hole** (the limit there is a finite number), not an asymptote.
3. The zeros of the denominator that **remain** give the vertical asymptotes.

**Example.** $f(x) = \dfrac{x^2 - x - 2}{x^2 - 4} = \dfrac{(x - 2)(x + 1)}{(x - 2)(x + 2)}$.

- At $x = 2$ the factor cancels: $f(x) = \frac{x + 1}{x + 2}$ for $x \neq 2$, so $\lim_{x\to2} f(x) = \frac34$. A hole, not an asymptote.
- At $x = -2$ the top is $(-4)(-1) = 4 \neq 0$ and the bottom is $0$, so $f$ blows up: $x = -2$ is the **only** vertical asymptote.

---

## Check: Finding Vertical Asymptotes

? Which lines are vertical asymptotes of $f(x) = \dfrac{x^2 - 9}{x^2 - 2x - 3}$?

1. $x = 3$ and $x = -1$
2. $x = 3$ only
3. $x = -1$ only
4. $x = 3$, $x = -3$ and $x = -1$
5. None

**Correct:** 3
**Explain:** Factor: $\frac{(x - 3)(x + 3)}{(x - 3)(x + 1)}$. The factor $x - 3$ cancels, so $x = 3$ is a hole, with $\lim_{x\to3} f(x) = \frac{6}{4} = \frac32$. Only $x + 1$ remains in the denominator, so $x = -1$ is the only vertical asymptote. Option 1 forgets to cancel; $x = -3$ is a zero of the **numerator**, where $f$ is $0$.

---

## Check: Finding Vertical Asymptotes

? Which lines are vertical asymptotes of $g(x) = \dfrac{x + 5}{x^2 + 4x}$?

1. $x = 0$ only
2. $x = -4$ only
3. $x = -5$
4. $x = 0$ and $x = -4$
5. $x = 0$, $x = -4$ and $x = -5$

**Correct:** 4
**Explain:** $x^2 + 4x = x(x + 4)$ is $0$ at $x = 0$ and $x = -4$. Neither factor cancels with $x + 5$, and at both points the numerator is non-zero ($5$ and $1$). So both are vertical asymptotes. $x = -5$ is where $g$ equals $0$, not where it blows up.

---

## Limits at Infinity

Now let $x$ itself grow without bound.

**Definition (limit at infinity).** If the values $f(x)$ approach a number $L$ as $x$ increases without bound, we write $\lim_{x\to\infty} f(x) = L$. Similarly $\lim_{x\to-\infty} f(x) = M$ means $f(x)$ approaches $M$ as $x$ decreases without bound.

The line $y = L$ is then a **horizontal asymptote**: far to the right, the graph hugs it.

The basic facts, all visible from tables or graphs:

- $\lim_{x\to\pm\infty} \dfrac{1}{x} = 0$, and $\lim_{x\to\pm\infty} \dfrac{1}{x^r} = 0$ for every $r > 0$ (where $x^r$ is defined).
- $\lim_{x\to-\infty} e^x = 0$ and $\lim_{x\to\infty} e^{-x} = 0$, while $\lim_{x\to\infty} e^x = \infty$.
- $\lim_{x\to\infty} \ln x = \infty$, but very slowly.

A graph can **cross** a horizontal asymptote (unlike a vertical one), and it can have two different horizontal asymptotes, one on each side.

---

## Example: The Gaussian Density

The function

$$f(x) = \frac{1}{\sigma\sqrt{2\pi}}\, e^{-\frac12\left(\frac{x - \mu}{\sigma}\right)^2}$$

is the **normal** (Gaussian) density. Its graph is the bell curve, centred at the mean $\mu$, with spread set by the standard deviation $\sigma > 0$. You will use it constantly in Statistics. It is named after Carl Friedrich Gauss (1777–1855).

**Why it tends to $0$ at both ends.** As $x \to \pm\infty$, the square $\left(\frac{x - \mu}{\sigma}\right)^2 \to \infty$, so the exponent $-\frac12(\dots)^2 \to -\infty$. And $e^{u} \to 0$ as $u \to -\infty$. So

$$\lim_{x\to\pm\infty} f(x) = 0,$$

and the $x$-axis $y = 0$ is a horizontal asymptote on both sides. The constant $\frac{1}{\sigma\sqrt{2\pi}}$ only scales the height.

---

## Check: Limits at Infinity

? What are $\lim_{x\to\infty}\left(3 + 2e^{-x}\right)$ and $\lim_{x\to-\infty}\left(3 + 2e^{-x}\right)$?

1. $3$ and $3$
2. $5$ and $3$
3. $3$ and $\infty$
4. $\infty$ and $3$
5. $3$ and $-\infty$

**Correct:** 3
**Explain:** As $x\to\infty$, $e^{-x}\to0$, so the expression tends to $3$: $y = 3$ is a horizontal asymptote on the right. As $x\to-\infty$, $-x\to\infty$, so $e^{-x}\to\infty$ and the expression tends to $\infty$: no asymptote on the left. Option 2 plugs in $x = 0$.

---

## Check: Limits at Infinity

? Find $\lim_{x\to\infty} \left(4 - \dfrac{6}{\sqrt{x}}\right)$.

**Answer:** $4$

**Explain:** $\frac{6}{\sqrt x} = \frac{6}{x^{1/2}}$ and $\frac{1}{x^r} \to 0$ for $r = \frac12 > 0$. So the expression tends to $4 - 0 = 4$, and $y = 4$ is a horizontal asymptote.

---

## End Behaviour of Polynomials

A limit at infinity can also be infinite: $\lim_{x\to\infty} x^2 = \infty$, $\lim_{x\to-\infty} x^3 = -\infty$.

For a polynomial, the **leading term** (highest power) wins at both ends. Factor it out:

$$2x^3 - 5x^2 + 7 = x^3\left(2 - \frac5x + \frac{7}{x^3}\right).$$

The bracket tends to $2$, so the polynomial behaves like $2x^3$: it tends to $\infty$ as $x\to\infty$ and to $-\infty$ as $x\to-\infty$.

To read off the leading term:

- **sign** of the leading coefficient,
- **parity** of the degree: an even power is positive at both ends, an odd power keeps the sign of $x$.

Watch out for $\infty - \infty$: $\lim_{x\to\infty}(x^2 - x)$ is **not** "$\infty - \infty = 0$". Factoring gives $x^2(1 - \frac1x) \to \infty$.

---

## Check: End Behaviour of Polynomials

? Find $\lim_{x\to-\infty} \left(3x^4 - 10x^5 + x\right)$.

1. $\infty$
2. $-\infty$
3. $3$
4. $-10$
5. $0$

**Correct:** 1
**Explain:** The leading term is $-10x^5$. For $x \to -\infty$, $x^5 \to -\infty$ (odd power), and multiplying by $-10$ flips the sign: $-10x^5 \to \infty$. Option 2 uses $3x^4$, the first term written, which is not the highest power.

---

## Check: End Behaviour of Polynomials

? Let $p(x) = (1 - x)(x + 2)^2$. Which pair gives $\lim_{x\to\infty} p(x)$ and $\lim_{x\to-\infty} p(x)$?

1. $\infty$ and $\infty$
2. $-\infty$ and $-\infty$
3. $-\infty$ and $\infty$
4. $\infty$ and $-\infty$
5. $0$ and $0$

**Correct:** 3
**Explain:** Multiply the leading terms of the factors: $(-x)(x^2) = -x^3$. For $x\to\infty$, $-x^3\to-\infty$; for $x\to-\infty$, $x^3\to-\infty$, so $-x^3\to\infty$. You never need to expand the product fully.

---

## Limits That Do Not Exist by Oscillation

A limit can fail to exist without any jump or blow-up: the values may keep **oscillating**.

- $\lim_{x\to\infty} \cos x$ does not exist: $\cos x$ keeps running through every value in $[-1, 1]$ and never settles.
- $\lim_{x\to0} \sin\frac{1}{x}$ does not exist: as $x\to0$, $\frac1x$ races to $\pm\infty$, and $\sin\frac1x$ swings between $-1$ and $1$ infinitely often. For example $\sin\frac1x = 0$ at $x = \frac{1}{n\pi}$ but $= 1$ at $x = \frac{2}{(4n + 1)\pi}$, and both sequences of points approach $0$.

So "does not exist" has three typical causes: different one-sided limits, unbounded growth, and oscillation. In **Limits, Part 2** you will see that multiplying an oscillating factor by something that tends to $0$ can rescue the limit: $x\sin\frac1x \to 0$.

---

## Check: Limits That Do Not Exist

? Which of these limits exists (as a finite number)?

1. $\lim_{x\to\infty} \sin x$
2. $\lim_{x\to0} \cos\dfrac1x$
3. $\lim_{x\to\infty} \dfrac{1}{2 + \sin x}\cdot\dfrac{1}{x}$
4. $\lim_{x\to0} \dfrac{1}{x}$
5. $\lim_{x\to1} \lfloor x \rfloor$

**Correct:** 3
**Explain:** In option 3, $\frac{1}{2 + \sin x}$ stays between $\frac13$ and $1$ while $\frac1x \to 0$, so the product is squeezed to $0$. Options 1 and 2 oscillate; option 4 is $\infty$ on the right and $-\infty$ on the left; option 5 has left limit $0$ and right limit $1$.

---

## The Number $e$ as a Limit

One of the most important limits in mathematics, due to Euler:

$$\lim_{x\to\infty}\left(1 + \frac1x\right)^x = e \qquad\text{and}\qquad \lim_{x\to0}(1 + x)^{1/x} = e.$$

The number $e \approx 2.71828$ is named after the Swiss mathematician Leonhard Euler (1707–1783). Through whole numbers, $e = \lim_{m\to\infty}\left(1 + \frac1m\right)^m$.

The two forms are the same limit: put $x = \frac1t$ in the first, and $x\to\infty$ becomes $t\to0^+$.

**Watch out:** $\left(1 + \frac1x\right)^x$ is a "$1^\infty$" form. It is **not** $1$: the base approaches $1$ while the exponent grows, and the two effects balance at $e$.

**Variations** use a substitution. For example, with $u = \frac{x}{2}$:

$$\left(1 + \frac2x\right)^x = \left[\left(1 + \frac1u\right)^u\right]^2 \to e^2.$$

---

## Check: The Number $e$ as a Limit

? Find $\lim_{x\to\infty}\left(1 + \dfrac1x\right)^{3x}$.

**Answer:** $e^3$

**Explain:** Write $\left(1 + \frac1x\right)^{3x} = \left[\left(1 + \frac1x\right)^x\right]^3$. The inner part tends to $e$, so the whole tends to $e^3 \approx 20.09$. Answering $1$ treats the base as exactly $1$, the classic $1^\infty$ trap.

---

## Check: The Number $e$ as a Limit

? Find $\lim_{x\to0}(1 + 5x)^{1/x}$.

**Answer:** $e^5$

**Explain:** Let $u = 5x$, so $\frac1x = \frac5u$ and $u\to0$ as $x\to0$. Then $(1 + 5x)^{1/x} = \left[(1 + u)^{1/u}\right]^5 \to e^5$.

---

## Check: Last Questions

? Let $h(x) = \dfrac{x^2 + x - 6}{x^2 - 4}$. Which statement is true?

1. $x = 2$ and $x = -2$ are both vertical asymptotes.
2. $\lim_{x\to2} h(x) = \frac54$, and $x = -2$ is the only vertical asymptote.
3. $\lim_{x\to2} h(x)$ does not exist.
4. $\lim_{x\to-2} h(x) = 0$.
5. $h$ has no vertical asymptotes.

**Correct:** 2
**Explain:** Factor: $h(x) = \frac{(x + 3)(x - 2)}{(x + 2)(x - 2)} = \frac{x + 3}{x + 2}$ for $x \neq 2$. So $\lim_{x\to2} h = \frac{5}{4}$: a hole. At $x = -2$ the numerator is $1 \neq 0$ and the denominator is $0$, so it blows up there.

---

## Check: Last Questions

? Find $\lim_{x\to0^-} \dfrac{x - 1}{x^2(x + 2)}$.

1. $\infty$
2. $-\infty$
3. $-\frac12$
4. $0$
5. $\infty$ from the left, $-\infty$ from the right

**Correct:** 2
**Explain:** Plugging in gives $\frac{-1}{0}$, so the limit is infinite. Near $0$: the numerator is near $-1$ (negative), $x^2$ is small and positive, and $x + 2$ is near $2$ (positive). Negative over small positive is $-\infty$, and since $x^2 > 0$ on both sides, the right-hand limit is also $-\infty$.

---

## Check: Last Questions

? Let $f(x) = \begin{cases} e^{x}, & x < 0, \\ a + \ln(x + 1), & x \ge 0. \end{cases}$ Find $a$ so that $\lim_{x\to0} f(x)$ exists.

**Answer:** $1$

**Explain:** Left: $e^x \to e^0 = 1$. Right: $a + \ln(0 + 1) = a + 0 = a$. The limit exists exactly when $a = 1$.

---

## Stewart Warm-up

The next checks are exercises from Stewart's *Calculus* (8th ed.), §1.5 and §3.4. Before each one, ask:

1. Does plugging in give a **number**? Then that is usually the limit (you will justify this in Part 2).
2. Does it give **non-zero over $0$**? Then the limit is infinite: find the sign on each side.
3. Does the formula **change** at the point (piecewise, $\lvert\ \rvert$, floor)? Then take one-sided limits.
4. Is $x\to\pm\infty$? Find the dominant term.

---

## Check: Stewart Warm-up

? **From Stewart §1.5 #2.** Suppose $\lim_{x\to1^-} f(x) = 3$ and $\lim_{x\to1^+} f(x) = 7$. Is it possible that $\lim_{x\to1} f(x)$ exists?

1. Yes, and it equals $5$.
2. Yes, if $f(1) = 3$ or $f(1) = 7$.
3. Yes, it equals $7$, the right-hand limit.
4. It depends on whether $f$ is defined at $1$.
5. No: the one-sided limits are different, so the limit does not exist.

**Correct:** 5
**Explain:** The limit exists only when both one-sided limits exist and are equal. Here $3 \neq 7$, so no choice of $f(1)$ can help: the value at $1$ never affects a limit.

---

## Check: Stewart Warm-up

? **From Stewart §1.5 #13.** Let $f(x) = \dfrac{1}{1 + 2^{1/x}}$. Fill in the limits at $0$.

**Choose:**
| | value |
|---|---|
| $\lim_{x\to0^-} f(x)$ | [[$0$ / $1$ {correct} / $\frac12$ / DNE]] |
| $\lim_{x\to0^+} f(x)$ | [[$0$ {correct} / $1$ / $\frac12$ / DNE]] |
| $\lim_{x\to0} f(x)$ | [[$0$ / $1$ / $\frac12$ / DNE {correct}]] |

**Explain:** For $x\to0^-$, $\frac1x\to-\infty$, so $2^{1/x}\to0$ and $f\to\frac{1}{1 + 0} = 1$. For $x\to0^+$, $\frac1x\to\infty$, so $2^{1/x}\to\infty$ and $f\to0$. Different sides, so the two-sided limit does not exist. $\frac12$ is $f$ with $2^{1/x}$ replaced by $1$, which never happens near $0$.

---

## Check: Stewart Warm-up

? **From Stewart §1.5 #31.** Find $\lim_{x\to1} \dfrac{2 - x}{(x - 1)^2}$.

1. $\infty$
2. $-\infty$
3. $1$
4. Does not exist: $\infty$ on one side, $-\infty$ on the other.
5. $0$

**Correct:** 1
**Explain:** The numerator tends to $2 - 1 = 1 > 0$. The denominator $(x - 1)^2$ is a small **positive** number on both sides. Positive over small positive is $\infty$ from both sides, so the limit is $\infty$.

---

## Check: Stewart Warm-up

? **From Stewart §1.5 #40.** Find the vertical asymptotes of $f(x) = \dfrac{x^2 + 1}{3x - 2x^2}$.

1. $x = 0$ only
2. $x = \frac32$ only
3. $x = 0$ and $x = \frac32$
4. $x = 0$ and $x = -\frac32$
5. $x = \pm1$

**Correct:** 3
**Explain:** The denominator $3x - 2x^2 = x(3 - 2x)$ is $0$ at $x = 0$ and $x = \frac32$. The numerator $x^2 + 1$ is never $0$, so nothing cancels, and both are vertical asymptotes. Option 4 has a sign slip in solving $3 - 2x = 0$.

---

## Check: Stewart Warm-up

? **From Stewart §3.4 #55.** Find the limits of $y = (3 - x)(1 + x)^2(1 - x)^4$ as $x\to\infty$ and as $x\to-\infty$.

1. $\infty$ and $\infty$
2. $-\infty$ and $-\infty$
3. $\infty$ and $-\infty$
4. $-\infty$ and $\infty$
5. $3$ and $3$

**Correct:** 4
**Explain:** Multiply the leading terms: $(-x)(x^2)(x^4) = -x^7$. For $x\to\infty$, $-x^7\to-\infty$. For $x\to-\infty$, $x^7\to-\infty$, so $-x^7\to\infty$.

---

## Check: Stewart Warm-up

? **From Stewart §1.5 #26.** Values of $\dfrac{5^t - 1}{t}$ near $t = 0$:

| $t$ | $\pm0.5$ | $\pm0.1$ | $\pm0.01$ | $\pm0.001$ |
|---|---|---|---|---|
| left ($t < 0$) | $1.1056$ | $1.4866$ | $1.5966$ | $1.6081$ |
| right ($t > 0$) | $2.4721$ | $1.7462$ | $1.6225$ | $1.6107$ |

Guess the value of $\lim_{t\to0}\dfrac{5^t - 1}{t}$ to two decimal places.

**Answer:** $1.61$

**Tolerance:** 0.005

**Explain:** The left values rise and the right values fall, and both close in on about $1.609$. To two decimals the limit is $1.61$. (In Chapter 3 you will see why: the exact value is $\ln 5 \approx 1.6094$, the slope of $5^t$ at $t = 0$.)

---

## Wrap-Up

Your cheat sheet for this lesson:

- **Limit:** $f(x)\to L$ as $x\to a$, $x \neq a$. The value $f(a)$ is irrelevant. Limits are unique; $\lim c = c$, $\lim_{x\to a} x = a$.
- **Exists** $\iff$ left and right limits exist and are equal. Piecewise, $\lvert\ \rvert$ and floor need one-sided limits.
- **Non-zero over $0$** means an infinite limit; read the sign on each side. Even powers in the denominator give the same sign on both sides.
- **Vertical asymptotes:** factor, cancel (a cancelled zero is a hole), the remaining zeros of the denominator.
- **At infinity:** $\frac{1}{x^r}\to0$; $e^{-x}\to0$ as $x\to\infty$; a polynomial follows its leading term.
- **DNE** for three reasons: different sides, unbounded, oscillation.
- **$e$:** $\left(1 + \frac1x\right)^x\to e$, $(1 + x)^{1/x}\to e$; $1^\infty$ is not $1$.

Next up: **Limits, Part 2: Computing Limits.** You will prove that plugging in works, handle $\frac00$ by factoring, rationalising and combining fractions, divide by the highest power at infinity, and use the Squeeze Theorem.

---

## Check: Final

? Let $f(x) = \begin{cases} \dfrac{1}{x - 1}, & x < 1, \\[4pt] x + 2, & x \ge 1. \end{cases}$ Which statement is true at $x = 1$?

1. $\lim_{x\to1} f(x) = 3$
2. $\lim_{x\to1^-} f(x) = -\infty$ and $\lim_{x\to1^+} f(x) = 3$, so $\lim_{x\to1} f(x)$ does not exist.
3. $\lim_{x\to1^-} f(x) = \infty$, so $x = 1$ is a vertical asymptote.
4. $x = 1$ is not a vertical asymptote, because $f(1) = 3$ is defined.
5. $\lim_{x\to1^-} f(x) = 0$

**Correct:** 2
**Explain:** For $x < 1$, $x - 1$ is a small negative number, so $\frac{1}{x - 1}\to-\infty$. For $x > 1$, $x + 2 \to 3$. The sides differ, so the limit does not exist. And $x = 1$ **is** a vertical asymptote: one infinite one-sided limit is enough, whatever $f(1)$ is. Option 1 only checks the right side.
