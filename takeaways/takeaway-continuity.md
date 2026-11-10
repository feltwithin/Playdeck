## Welcome

In Limits, Part 2, plugging in worked for polynomials and failed at holes, jumps and asymptotes. The functions where plugging in **always** works are called **continuous**: their graphs have no holes, jumps or breaks. Continuity is the property that most theorems of calculus need, and it gives the first of them: the **Intermediate Value Theorem**, which proves that an equation has a root without solving it.

This is Part 3 of a three-part series on Chapter 2b (Limits and Continuity). You need **Limits, Parts 1 and 2**: one-sided limits and computing limits.

You will learn to:

- test continuity at a point with the **three conditions**,
- classify discontinuities as **removable**, **jump** or **infinite**,
- decide continuity **from one side** and **on intervals**,
- use the **properties** of continuous functions to find where a function is continuous,
- make a piecewise function continuous by **choosing a constant**,
- use the **Intermediate Value Theorem** to locate roots.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| continuous, continuity | liên tục, tính liên tục |
| discontinuity | điểm gián đoạn |
| removable / jump / infinite discontinuity | gián đoạn bỏ được / gián đoạn nhảy / gián đoạn vô cực |
| continuous from the left / right | liên tục bên trái / bên phải |
| Intermediate Value Theorem (IVT) | định lý giá trị trung gian |
| root, solution of an equation | nghiệm của phương trình |

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears. Cards titled **Worked Example** reveal one step at a time: try the next step yourself before you reveal it.

---

## The Big Picture

Here is the whole lesson on one card. Each idea uses only the ideas above it.

1. **Continuous at $a$:** $\lim_{x\to a} f(x) = f(a)$. Three conditions: $f(a)$ is defined, the limit exists, and they are equal.
2. **Kinds of discontinuity:** removable (the limit exists, but $\neq f(a)$ or $f(a)$ is undefined), jump (one-sided limits differ), infinite (a one-sided limit is $\pm\infty$).
3. **One side and intervals:** at a closed endpoint only the one-sided limit from inside counts.
4. **Properties:** sums, products, quotients (where defined) and compositions of continuous functions are continuous. Polynomials, rational, exponential, log and trig functions are continuous on their domains.
5. **Piecewise:** only the break points need checking; match the one-sided limits there.
6. **IVT:** if $f$ is continuous on $[a, b]$ and $f(a)\,f(b) < 0$, then $f(c) = 0$ for some $c$ in $(a, b)$.

---

## Continuity at a Point

Informally, a continuous function has no abrupt changes in value: you can draw its graph without lifting the pen.

**Definition.** A function $f$ is **continuous at $x = a$** if

$$\lim_{x\to a} f(x) = f(a).$$

That is, all three of these conditions hold:

1. $f(a)$ is **defined**;
2. $\lim_{x\to a} f(x)$ **exists**;
3. $\lim_{x\to a} f(x) = f(a)$.

In words: $f(x) \approx f(a)$ whenever $x \approx a$. Sufficiently small changes in the input lead to arbitrarily small changes in the output. A function that is not continuous at $a$ is **discontinuous** at $a$, and $a$ is a **discontinuity**.

To show $f$ is discontinuous at $a$, it is enough to show that **one** condition fails.

---

## Worked Example: Continuity of a Piecewise Function

? Let $f(x) = \begin{cases} x^2, & x < -1, \\ x, & -1 \le x \le 1. \end{cases}$ Is $f$ continuous at $x = -1$?

**Step:** Condition 1: $f(-1)$ uses the second piece (since $-1 \le -1$): $f(-1) = -1$. Defined.

**Step:** Condition 2 needs both one-sided limits. From the left, $f(x) = x^2$: $\lim_{x\to-1^-} f(x) = (-1)^2 = 1$.

**Step:** From the right, $f(x) = x$: $\lim_{x\to-1^+} f(x) = -1$.

**Step:** $1 \neq -1$, so $\lim_{x\to-1} f(x)$ does not exist. Condition 2 fails.

**Answer:** $f$ is discontinuous at $x = -1$: a **jump** discontinuity.

---

## Check: Continuity at a Point

? Let $f(x) = \begin{cases} \dfrac{x^2 - 1}{x - 1}, & x \neq 1, \\[4pt] 3, & x = 1. \end{cases}$ Which condition of continuity fails at $x = 1$?

1. $f(1)$ is not defined.
2. $\lim_{x\to1} f(x)$ does not exist.
3. None: $f$ is continuous at $1$.
4. $\lim_{x\to1} f(x)$ is infinite.
5. $\lim_{x\to1} f(x) = 2$, which is not equal to $f(1) = 3$.

**Correct:** 5
**Explain:** $f(1) = 3$ is defined, and for $x \neq 1$, $f(x) = x + 1 \to 2$, so the limit exists. But $2 \neq 3$: condition 3 fails. Option 1 overlooks the second line of the definition.

---

## Check: Continuity at a Point

? Let $g(x) = \begin{cases} \dfrac{x^2 - 9}{x - 3}, & x \neq 3, \\[4pt] k, & x = 3. \end{cases}$ For which value of $k$ is $g$ continuous at $3$?

**Answer:** $6$

**Explain:** For $x \neq 3$, $g(x) = \frac{(x - 3)(x + 3)}{x - 3} = x + 3 \to 6$. Continuity needs $g(3)$ to equal the limit, so $k = 6$.

---

## Types of Discontinuity

Discontinuities come in three main kinds, named after what the graph does at $x = a$.

| Kind | What happens | Picture |
|---|---|---|
| **Removable** | $\lim_{x\to a} f(x)$ exists, but $f(a)$ is undefined or different | a hole (maybe with a dot elsewhere) |
| **Jump** | both one-sided limits exist (finite) but differ | the graph jumps from one level to another |
| **Infinite** | at least one one-sided limit is $\pm\infty$ | a vertical asymptote |

A removable discontinuity is called removable because **redefining one value**, $f(a) = \lim_{x\to a} f(x)$, makes $f$ continuous there. Jumps and infinite discontinuities can't be fixed that way.

Examples:

- $\frac{x^2 - 1}{x - 1}$ at $x = 1$: removable (limit $2$, $f(1)$ undefined).
- $\lfloor x \rfloor$ at every integer: jump.
- $\frac{1}{x^2}$ at $x = 0$: infinite.
- $\sin\frac1x$ at $x = 0$ fits none of these: it **oscillates**.

Studying the kinds of discontinuity tells you how a function breaks, which matters when you use it as a model.

---

## Check: Types of Discontinuity

? What kind of discontinuity does $f(x) = \dfrac{x^2 - 4x}{x^2 - 16}$ have at $x = 4$ and at $x = -4$?

1. Removable at $4$; infinite at $-4$
2. Infinite at both
3. Removable at both
4. Jump at $4$; infinite at $-4$
5. Infinite at $4$; removable at $-4$

**Correct:** 1
**Explain:** $f(x) = \frac{x(x - 4)}{(x - 4)(x + 4)} = \frac{x}{x + 4}$ for $x \neq 4$. At $4$ the limit is $\frac48 = \frac12$, a hole: removable. At $-4$ the numerator tends to $-4 \neq 0$ over $0$: infinite. Option 2 forgets to cancel.

---

## Check: Types of Discontinuity

? What kind of discontinuity does $h(x) = \dfrac{\lvert x - 2\rvert}{x - 2}$ have at $x = 2$?

1. Removable
2. Infinite
3. Jump
4. None: $h$ is continuous at $2$.
5. Oscillating

**Correct:** 3
**Explain:** For $x > 2$, $h(x) = 1$; for $x < 2$, $h(x) = -1$. Both one-sided limits exist and are finite but differ: a jump. It is not removable, because no single value $h(2)$ can match two different sides.

---

## Worked Example: The Telephone Charge

? A long-distance call costs $\$0.08$ for the first minute or fraction thereof and $\$0.04$ for each additional minute or fraction thereof. Let $y = f(t)$ be the total charge for a call of $t$ minutes. Formulate $f$ for $0 < t \le 3\frac12$, describe its graph, and find where $f$ is discontinuous.

**Step:** Any call up to $1$ minute costs the first-minute price: $f(t) = 0.08$ for $0 < t \le 1$.

**Step:** A call a bit longer than $1$ minute starts a new (partial) minute: $f(t) = 0.12$ for $1 < t \le 2$. Likewise $f(t) = 0.16$ for $2 < t \le 3$ and $f(t) = 0.20$ for $3 < t \le 3\frac12$.

**Step:** The graph is a **staircase**: horizontal steps, each with a closed dot at its right end (e.g. $f(1) = 0.08$) and an open dot at its left end.

**Step:** At $t = 1$: $\lim_{t\to1^-} f = 0.08$ and $\lim_{t\to1^+} f = 0.12$. Different, so $f$ jumps. The same happens at $t = 2$ and $t = 3$.

**Answer:** $f$ has jump discontinuities at $t = 1$, $2$ and $3$, and is continuous everywhere else in $(0, 3\frac12]$.

---

## Check: The Telephone Charge

? A car park charges $\$2$ for the first hour or part of an hour and $\$1.50$ for each additional hour or part of an hour. What is the charge, in dollars, for a stay of $2.5$ hours?

**Answer:** $5$

**Explain:** $2.5$ hours is the first hour, the second hour, and part of a third hour: $2 + 1.50 + 1.50 = \$5$. The charge function jumps at $t = 1, 2, 3, \dots$, so it is discontinuous at every whole number of hours.

---

## Continuity from One Side and on Intervals

At a jump, $f$ often matches one side. So we define:

- $f$ is **continuous from the right** at $a$ if $\lim_{x\to a^+} f(x) = f(a)$,
- $f$ is **continuous from the left** at $a$ if $\lim_{x\to a^-} f(x) = f(a)$.

The telephone charge is continuous from the left at $t = 1$, because $f(1) = 0.08$ matches the left side.

**Definition (continuity on an interval).** $f$ is:

- continuous on $(a, b)$ if it is continuous at every point of $(a, b)$;
- continuous on $[a, b)$ if it is continuous at every point of $(a, b)$ **and** $\lim_{x\to a^+} f(x) = f(a)$;
- continuous on $(a, b]$ if it is continuous at every point of $(a, b)$ **and** $\lim_{x\to b^-} f(x) = f(b)$;
- continuous on $[a, b]$ if it is continuous on $(a, b)$ and both endpoint conditions hold.

At a closed endpoint, only the side **inside** the interval matters. For example $\sqrt x$ is continuous on $[0, \infty)$, even though it isn't defined left of $0$.

Intuitively: on an interval of continuity, the graph has no holes or breaks.

---

## Check: Continuity on Intervals

? Let $f(x) = \begin{cases} x + 1, & x < 0, \\ x^2, & 0 \le x \le 2, \\ 5, & x > 2. \end{cases}$ On which intervals is $f$ continuous?

1. $(-\infty, 0]$, $(0, 2)$, $[2, \infty)$
2. $(-\infty, 0)$, $[0, 2]$, $(2, \infty)$
3. $(-\infty, \infty)$
4. $(-\infty, 0)$, $(0, 2)$, $(2, \infty)$ only, since $f$ is continuous from neither side at $0$ and $2$.
5. $(-\infty, 2]$, $(2, \infty)$

**Correct:** 2
**Explain:** At $0$: left limit $1$, right limit $0$, $f(0) = 0$. So $f$ is continuous from the **right** at $0$, and $0$ belongs with $[0, 2]$. At $2$: left limit $4$, right limit $5$, $f(2) = 4$. Continuous from the **left**, so $2$ also belongs with $[0, 2]$. Option 1 puts both endpoints on the wrong side.

---

## Properties of Continuous Functions

Checking three conditions at every point would be slow. These facts do the work for you.

**Theorem (Properties of Continuous Functions).**

- The **sum** (or difference) of two continuous functions is continuous.
- The **product** of two continuous functions is continuous. (So is a **quotient**, wherever the denominator is non-zero.)
- Every **polynomial** $P_n(x) = a_nx^n + a_{n-1}x^{n-1} + \dots + a_1x + a_0$ is continuous for all real $x$.
- Every **rational function** $f(x) = \frac{P(x)}{Q(x)}$ is continuous on its domain, $Q(x) \neq 0$.
- **Exponential functions** $a^x$ ($a > 0$, $a \neq 1$) are continuous for all real $x$.
- **Logarithmic functions** $\log_a x$ ($a > 0$, $a \neq 1$) are continuous on their domain $(0, \infty)$.
- **Trigonometric functions** are continuous on their domains. Roots are continuous on their domains.
- The **composition** of continuous functions is continuous.
- The **inverse** of a continuous one-to-one function is continuous on its domain.

**Bottom line:** a function built from these by $+$, $-$, $\times$, $\div$ and composition is continuous **wherever it is defined**. So "where is $f$ continuous?" usually becomes "what is the domain of $f$?"

---

## Using Continuity to Compute Limits

If $f$ is continuous at $a$, then by definition $\lim_{x\to a} f(x) = f(a)$: **plug in**. This is the real reason direct substitution works.

For a composition: if $\lim_{x\to a} g(x) = b$ and $f$ is continuous at $b$, then

$$\lim_{x\to a} f(g(x)) = f\left(\lim_{x\to a} g(x)\right) = f(b).$$

The limit passes **inside** a continuous function.

**Example.** $\lim_{x\to\pi} \sin(x + \sin x)$: the inner function tends to $\pi + \sin\pi = \pi$, and $\sin$ is continuous, so the limit is $\sin\pi = 0$.

**Example.** $\lim_{x\to\infty} e^{-1/x}$: the inner $-\frac1x \to 0$, and $e^u$ is continuous at $0$, so the limit is $e^0 = 1$.

---

## Check: Properties of Continuous Functions

? Where is $f(x) = \dfrac{\ln x}{x - 3} + \sqrt{5 - x}$ continuous?

1. $(0, \infty)$
2. $(0, 5]$
3. $(0, 3) \cup (3, 5]$
4. $(-\infty, 3) \cup (3, 5]$
5. $(0, 3) \cup (3, 5)$

**Correct:** 3
**Explain:** Each piece is continuous on its domain, so find the domain. $\ln x$ needs $x > 0$; the fraction needs $x \neq 3$; the root needs $5 - x \ge 0$, so $x \le 5$. Together: $(0, 3)\cup(3, 5]$. At $x = 5$ the root is continuous from the left, which is all a closed endpoint needs; option 5 drops it.

---

## Check: Properties of Continuous Functions

? Find $\lim_{x\to1} \ln\left(\dfrac{x^2 + 3}{2x}\right)$.

**Answer:** $\ln 2$

**Explain:** The inside is a rational function with $2x \neq 0$ at $x = 1$, so it tends to $\frac{1 + 3}{2} = 2$. Since $\ln$ is continuous at $2$, the limit is $\ln 2$.

---

## Worked Example: Where Is a Piecewise Function Discontinuous?

? Find the numbers at which $f$ is discontinuous:
$$f(x) = \begin{cases} x^2, & x < -1, \\ x, & -1 \le x \le 1, \\ \dfrac1x + 1, & x > 1. \end{cases}$$

**Step:** Each piece is continuous on its own interval ($\frac1x + 1$ is fine for $x > 1$). So discontinuities can only occur at the **break points** $x = -1$ and $x = 1$.

**Step:** At $x = -1$: $\lim_{x\to-1^-} f = (-1)^2 = 1$, $\lim_{x\to-1^+} f = -1$, $f(-1) = -1$.

**Step:** The sides differ: a jump. Since $f(-1)$ matches the right side, $f$ is continuous **from the right** only.

**Step:** At $x = 1$: $\lim_{x\to1^-} f = 1$, $\lim_{x\to1^+} f = \frac11 + 1 = 2$, and $f(1) = 1$ (middle piece, since $1 \le 1$).

**Step:** The sides differ: a jump. Since $f(1) = 1$ matches the left side, $f$ is continuous **from the left** only.

**Answer:** $f$ is discontinuous at $x = -1$ (continuous from the right) and at $x = 1$ (continuous from the left).

---

## Check: Piecewise Discontinuities

? Let $g(x) = \begin{cases} 2x + 1, & x < 0, \\ e^x, & 0 \le x \le 1, \\ 3 - x, & x > 1. \end{cases}$ Where is $g$ discontinuous?

1. At $x = 0$ only
2. At $x = 0$ and $x = 1$
3. Nowhere
4. At $x = 1$ only; there $g$ is continuous from the left.
5. At $x = 1$ only; there $g$ is continuous from the right.

**Correct:** 4
**Explain:** At $0$: left $2(0) + 1 = 1$, right $e^0 = 1$, $g(0) = 1$, so $g$ is continuous. At $1$: left $e^1 = e$, right $3 - 1 = 2$, and $e \approx 2.718 \neq 2$, a jump. $g(1) = e$ matches the left side. Option 5 matches $g(1)$ with the wrong side.

---

## Choosing a Constant to Make $f$ Continuous

When a piecewise formula contains an unknown constant, continuity at the break point gives an **equation** for it: the left limit, the right limit and the value must all agree.

**Example.** Find $a$ such that $f$ is continuous everywhere:

$$f(x) = \begin{cases} ax^2 + 1, & x < -1, \\ x, & x \ge -1. \end{cases}$$

Each piece is continuous on its own interval, so the only possible discontinuity is $x = -1$. We need

$$\lim_{x\to-1^-} f(x) = \lim_{x\to-1^+} f(x) = f(-1).$$

That is, $a(-1)^2 + 1 = -1$, so $a + 1 = -1$ and $a = -2$.

**Conclusion:** $f$ is continuous everywhere if $a = -2$.

With **two** unknowns and two break points, you get two equations: solve them together.

---

## Check: Choosing a Constant

? Find $a$ so that $f(x) = \begin{cases} ax + 3, & x < 2, \\ x^2 - a, & x \ge 2 \end{cases}$ is continuous everywhere.

**Answer:** $\frac13$

**Explain:** The only break is $x = 2$. Left: $2a + 3$. Right and $f(2)$: $4 - a$. Set them equal: $2a + 3 = 4 - a$, so $3a = 1$ and $a = \frac13$.

---

## Check: Choosing a Constant

? Find $a$ and $b$ so that $f(x) = \begin{cases} x^2 + a, & x < 1, \\ bx, & 1 \le x \le 2, \\ 2x + a, & x > 2 \end{cases}$ is continuous everywhere.

**Choose:**
$a =$ [[$1$ / $2$ {correct} / $3$ / $4$]] and $b =$ [[$2$ / $3$ {correct} / $4$ / $5$]]

**Explain:** At $x = 1$: $1 + a = b$. At $x = 2$: $2b = 4 + a$. Substitute $b = 1 + a$: $2 + 2a = 4 + a$, so $a = 2$ and $b = 3$. Check: at $1$ both sides give $3$; at $2$ both give $6$.

---

## Worked Example: $x\sin\frac1x$ Is Continuous

? Show that $f(x) = \begin{cases} x\sin\dfrac1x, & x \neq 0, \\[4pt] 0, & x = 0 \end{cases}$ is continuous everywhere on $\mathbb{R}$.

**Step:** For $x \neq 0$, $x\sin\frac1x$ is a product and composition of continuous functions, defined there, so it is continuous. The only point to check is $x = 0$.

**Step:** At $x = 0$ we need $\lim_{x\to0} x\sin\frac1x$.

**Step:** Since $\left\lvert\sin\frac1x\right\rvert \le 1$ for all $x \neq 0$, we have $0 \le \left\lvert x\sin\frac1x\right\rvert \le \lvert x\rvert$.

**Step:** $\lim_{x\to0}\lvert x\rvert = 0$, so by the Squeeze Theorem $\lim_{x\to0}\left\lvert x\sin\frac1x\right\rvert = 0$, and by the Zero Limit Theorem $\lim_{x\to0} f(x) = 0$.

**Step:** $f(0) = 0$, so $\lim_{x\to0} f(x) = f(0)$.

**Answer:** $f$ is continuous at $0$, hence everywhere on $\mathbb{R}$.

---

## Check: Continuity at an Oscillation

? Let $h(x) = \begin{cases} \sin\dfrac1x, & x \neq 0, \\[4pt] 0, & x = 0. \end{cases}$ Is $h$ continuous at $0$?

1. Yes: $\lim_{x\to0}h(x) = 0 = h(0)$ by bounded times zero.
2. Yes: $h(0) = 0$ is defined.
3. No: the discontinuity is removable; set $h(0) = 1$.
4. No: $h$ has a jump at $0$.
5. No: $\lim_{x\to0}\sin\frac1x$ does not exist, because the values oscillate between $-1$ and $1$.

**Correct:** 5
**Explain:** Without a factor tending to $0$ in front, nothing tames the oscillation, so condition 2 fails. Option 1 applies "bounded times zero" where there is no zero factor. It is not a jump either: there are no one-sided limits at all.

---

## The Intermediate Value Theorem

**Theorem (Intermediate Value Theorem, IVT).** Suppose $f$ is **continuous** on the closed interval $[a, b]$ and $f(a)\cdot f(b) < 0$. Then there exists a number $c$ in $(a, b)$ such that

$$f(c) = 0.$$

**Interpretation:** if a continuous function changes sign on an interval, its graph must cross the $x$-axis somewhere in that interval. A continuous graph cannot get from below the axis to above it without touching it.

The general form: if $f$ is continuous on $[a, b]$ and $N$ is **any** number between $f(a)$ and $f(b)$, then $f(c) = N$ for some $c$ in $(a, b)$. (Apply the sign version to $f(x) - N$.)

Three things to remember:

- The theorem says a root **exists**; it does not say where exactly, or how many.
- **Continuity on the closed interval** is essential. $f(x) = \frac1x$ has $f(-1) = -1 < 0 < 1 = f(1)$, but no root: it is not continuous at $0$.
- To use it on an equation like $g(x) = h(x)$, move everything to one side: $f(x) = g(x) - h(x) = 0$.

---

## Worked Example: Locating a Root

? Show that the equation $x^3 - x - 2 = 0$ has a real root between $x = 1$ and $x = 2$.

**Step:** Define $f(x) = x^3 - x - 2$. It is a polynomial, hence continuous everywhere, in particular on $[1, 2]$.

**Step:** Compute $f(1) = 1 - 1 - 2 = -2$.

**Step:** Compute $f(2) = 8 - 2 - 2 = 4$.

**Step:** $f(1) < 0 < f(2)$, so $f(1)\,f(2) < 0$. By the IVT there exists $c \in (1, 2)$ with $f(c) = 0$.

**Answer:** $x^3 - x - 2 = 0$ has at least one real root between $1$ and $2$.

---

## Check: The Intermediate Value Theorem

? In which interval does the IVT guarantee a root of $x^3 + x - 5 = 0$?

1. $(-1, 0)$
2. $(0, 1)$
3. $(1, 2)$
4. $(2, 3)$
5. $(3, 4)$

**Correct:** 3
**Explain:** $f(x) = x^3 + x - 5$ is a polynomial, so continuous. $f(1) = -3 < 0$ and $f(2) = 5 > 0$: a sign change on $[1, 2]$. The other intervals have no sign change: $f(-1) = -7$, $f(0) = -5$, $f(3) = 25$, $f(4) = 63$.

---

## Check: The Intermediate Value Theorem

? Let $f(x) = \dfrac{1}{x - 2}$. Then $f(1) = -1 < 0$ and $f(3) = 1 > 0$. Does $f$ have a root in $(1, 3)$?

1. Yes, by the IVT.
2. Yes, at $x = 2$.
3. Yes, but the IVT can't say where.
4. No: $f$ is not continuous on $[1, 3]$, so the IVT does not apply, and $\frac{1}{x - 2}$ is never $0$.
5. No: $f(1)\,f(3) > 0$.

**Correct:** 4
**Explain:** $f$ has an infinite discontinuity at $x = 2$, inside $[1, 3]$. The sign change happens by jumping through $\pm\infty$, not by crossing the axis. A fraction with numerator $1$ is never $0$. Always check continuity on the **whole** closed interval before using the IVT.

---

## Worked Example: Two Roots

? Show that the equation $\dfrac{1}{1 - x} + \dfrac{2}{2 - x} + \dfrac{3}{3 - x} = 0$ has at least two real roots, one in $(1, 2)$ and one in $(2, 3)$.

**Step:** The left side is not continuous at $1, 2, 3$, so clear denominators first. For $x \neq 1, 2, 3$, multiply by $(1 - x)(2 - x)(3 - x)$: the equation is equivalent to
$$(2 - x)(3 - x) + 2(1 - x)(3 - x) + 3(1 - x)(2 - x) = 0.$$

**Step:** Define $f(x) = (2 - x)(3 - x) + 2(1 - x)(3 - x) + 3(1 - x)(2 - x)$. It is a polynomial, hence continuous everywhere.

**Step:** Evaluate at the three points. At each one, two of the three terms vanish: $f(1) = (1)(2) = 2$, $f(2) = 2(-1)(1) = -2$, $f(3) = 3(-2)(-1) = 6$.

**Step:** $f(1) > 0 > f(2)$, so the IVT gives $c_1 \in (1, 2)$ with $f(c_1) = 0$. And $f(2) < 0 < f(3)$ gives $c_2 \in (2, 3)$ with $f(c_2) = 0$.

**Step:** Neither $c_1$ nor $c_2$ is $1$, $2$ or $3$, so both are roots of the original equation.

**Answer:** At least two real roots, one in $(1, 2)$ and one in $(2, 3)$. (The slides print $f(1) = -2$, $f(2) = 2$, $f(3) = -3$; the signs are flipped, but the sign changes, and so the conclusion, are the same.)

---

## Check: Two Roots

? To show that $x^4 - 3x^2 + 1 = 0$ has at least two roots in $(0, 2)$, which values of $f(x) = x^4 - 3x^2 + 1$ do the job?

1. $f(0) = 1$ and $f(2) = 5$
2. $f(0) = 1$, $f(1) = -1$, $f(2) = 5$
3. $f(1) = -1$ and $f(2) = 5$ only
4. $f(0) = 1$, $f(1) = 1$, $f(2) = 5$
5. $f(-1) = -1$, $f(0) = 1$, $f(1) = -1$

**Correct:** 2
**Explain:** $f$ is a polynomial, so continuous. $f(0) = 1 > 0$, $f(1) = 1 - 3 + 1 = -1 < 0$, $f(2) = 16 - 12 + 1 = 5 > 0$: two sign changes, so one root in $(0, 1)$ and one in $(1, 2)$. Option 1 has no sign change on $[0, 2]$, which proves nothing. Option 3 gives only one root.

---

## Check: Last Questions

? Find $c$ so that $f(x) = \begin{cases} \dfrac{\sqrt{x} - 3}{x - 9}, & x \neq 9, \\[4pt] c, & x = 9 \end{cases}$ is continuous at $9$.

**Answer:** $\frac16$

**Explain:** Rationalise, or use $x - 9 = (\sqrt x - 3)(\sqrt x + 3)$: for $x \neq 9$, $f(x) = \frac{1}{\sqrt x + 3} \to \frac16$. Continuity needs $c = \frac16$.

---

## Check: Last Questions

? Which function is continuous on the whole interval $[-1, 1]$?

1. $\dfrac{x}{x^2 - 1}$
2. $\ln(x + 1)$
3. $\dfrac{\sin x}{x}$
4. $\lfloor x \rfloor$
5. $\dfrac{e^x}{x^2 + 1}$

**Correct:** 5
**Explain:** $e^x$ and $x^2 + 1$ are continuous everywhere and $x^2 + 1 \ge 1$ is never $0$, so the quotient is continuous on $\mathbb{R}$. Option 1 fails at $\pm1$; option 2 is undefined at $-1$; option 3 is undefined at $0$; option 4 jumps at $0$ and $1$.

---

## Check: Last Questions

? Let $f(x) = \begin{cases} \dfrac{\sin 2x}{x}, & x < 0, \\[4pt] a + x^2, & x \ge 0. \end{cases}$ Find $a$ so that $f$ is continuous at $0$.

**Answer:** $2$

**Explain:** Left: $\frac{\sin 2x}{x} = 2\cdot\frac{\sin 2x}{2x} \to 2$. Right and $f(0)$: $a + 0 = a$. Continuity needs $a = 2$.

---

## Stewart Warm-up

All of Stewart §1.8 #1–62 is your homework, worked in **Limits: Exercises**. These checks come from the end of §1.8 (Stewart's *Calculus*, 8th ed.). Before each one, ask:

1. At which points could continuity fail? (Break points, zeros of denominators, ends of domains.)
2. For a root: which function changes sign, and is it continuous on the **closed** interval?

---

## Check: Stewart Warm-up

? **From Stewart §1.8 #67.** For what values of $x$ is $f$ continuous?
$$f(x) = \begin{cases} 0 & \text{if } x \text{ is rational}, \\ 1 & \text{if } x \text{ is irrational}. \end{cases}$$

1. At every rational $x$
2. At every irrational $x$
3. At $x = 0$ only
4. For no value of $x$
5. For all $x$

**Correct:** 4
**Explain:** Every interval around any $a$ contains both rationals and irrationals, so $f$ takes both values $0$ and $1$ arbitrarily close to $a$. The limit at $a$ never exists, so $f$ is continuous nowhere.

---

## Check: Stewart Warm-up

? **From Stewart §1.8 #68.** For what values of $x$ is $g$ continuous?
$$g(x) = \begin{cases} 0 & \text{if } x \text{ is rational}, \\ x & \text{if } x \text{ is irrational}. \end{cases}$$

1. For no value of $x$
2. At $x = 0$ only
3. At every irrational $x$
4. For all $x$
5. At every rational $x$

**Correct:** 2
**Explain:** In all cases $0 \le \lvert g(x)\rvert \le \lvert x\rvert$, so $g(x)\to0 = g(0)$ as $x\to0$: continuous at $0$. At any $a \neq 0$, nearby values are close to $0$ (rationals) and close to $a$ (irrationals), so there is no limit.

---

## Check: Stewart Warm-up

? **From Stewart §1.8 #69.** Is there a number that is exactly $1$ more than its cube?

1. Yes: $f(x) = x^3 - x + 1$ is continuous with $f(-2) = -5 < 0 < 1 = f(-1)$, so the IVT gives a root in $(-2, -1)$.
2. No: $x = x^3 + 1$ has no real solution.
3. Yes: $x = 1$.
4. Yes: $x = 0$.
5. It can't be decided without solving the cubic.

**Correct:** 1
**Explain:** "$x$ is $1$ more than its cube" means $x = x^3 + 1$, i.e. $x^3 - x + 1 = 0$. The IVT proves a solution exists without finding it. Options 3 and 4 fail the check: $1 \neq 1^3 + 1$ and $0 \neq 0^3 + 1$.

---

## Check: Stewart Warm-up

? **From Stewart §1.8 #71.** Why is $f(x) = \begin{cases} x^4\sin(1/x), & x \neq 0, \\ 0, & x = 0 \end{cases}$ continuous on $(-\infty, \infty)$?

1. Because $\sin(1/x)$ is continuous at $0$.
2. Because $f(0) = 0$ is defined.
3. Away from $0$ it is built from continuous functions; at $0$, $0 \le \lvert f(x)\rvert \le x^4 \to 0$, so $\lim_{x\to0} f(x) = 0 = f(0)$.
4. Because $\lim_{x\to0} x^4 = 0$ and $\lim_{x\to0}\sin(1/x) = 0$, so the product law gives $0$.
5. Because every function defined at every real number is continuous.

**Correct:** 3
**Explain:** This is the slides' $x\sin\frac1x$ argument with $x^4$. Option 4 uses the product law, but $\lim_{x\to0}\sin\frac1x$ does not exist. Options 2 and 5 only give condition 1 of the three.

---

## Check: Stewart Warm-up

? **From Stewart §1.8 #72(c).** If $\lvert f\rvert$ is continuous, does it follow that $f$ is continuous?

1. Yes, because $f = \pm\lvert f\rvert$.
2. Yes, by the Zero Limit Theorem.
3. Yes, because $\lvert x\rvert$ is continuous.
4. Only if $f$ is a polynomial.
5. No. For example $f(x) = 1$ for $x \ge 0$ and $-1$ for $x < 0$: $\lvert f\rvert = 1$ is continuous, but $f$ jumps at $0$.

**Correct:** 5
**Explain:** Taking absolute values can hide a jump between $L$ and $-L$. The Zero Limit Theorem (option 2) only works for the limit $0$. The other direction is true: if $f$ is continuous, so is $\lvert f\rvert$, as a composition of continuous functions.

---

## Check: Stewart Warm-up

? **From Stewart §1.8 #73.** A Tibetan monk leaves the monastery at 7:00 am and takes his usual path to the top of the mountain, arriving at 7:00 pm. The next morning he starts at 7:00 am at the top and takes the same path back, arriving at the monastery at 7:00 pm. To show there is a point on the path he crosses at exactly the same time of day on both days, which function should you apply the IVT to?

1. $u(t)$, his distance from the monastery on day 1
2. $d(t) = u(t) - v(t)$, where $u(t)$ and $v(t)$ are his distances from the monastery at time $t$ on days 1 and 2
3. $u(t) + v(t)$
4. His speed on day 2
5. The time he spends at the top

**Correct:** 2
**Explain:** Let the path have length $D$. $d$ is continuous on $[7, 19]$ (hours), with $d(7) = 0 - D < 0$ and $d(19) = D - 0 > 0$. So $d(t) = 0$ for some $t$: at that time of day he is at the same place on both days.

---

## Wrap-Up

Your cheat sheet for this lesson:

- **Continuous at $a$:** $f(a)$ defined, $\lim_{x\to a} f$ exists, they are equal. One failure is enough for a discontinuity.
- **Removable:** limit exists; fix with $f(a) = \lim$. **Jump:** finite one-sided limits differ. **Infinite:** a one-sided limit is $\pm\infty$. Oscillation fits none.
- **One side:** continuous from the left/right when that one-sided limit equals $f(a)$. On $[a, b]$, endpoints only need the inside side.
- **Properties:** polynomials, rational, exponential, log, trig, roots, and their sums, products, quotients and compositions are continuous where defined. **Continuous ⇒ plug in**; limits pass inside continuous functions.
- **Piecewise:** check only the break points. **Find $a$:** set left limit = right limit = value.
- **IVT:** continuous on $[a, b]$, $f(a)f(b) < 0$ ⇒ a root in $(a, b)$. Move everything to one side first; check continuity on the whole closed interval.

Next up: **Limits: Exercises**, every homework exercise from Stewart §1.6 and §1.8 with worked solutions, then **Limits: Exam Practice** from the Chapter 1 Review.

---

## Check: Final

? Find $k$ so that $f(x) = \begin{cases} kx^2 - 1, & x \le 2, \\ x + k, & x > 2 \end{cases}$ is continuous everywhere.

**Answer:** $1$

**Explain:** The only break point is $x = 2$. Left and $f(2)$: $4k - 1$. Right: $2 + k$. Set them equal: $4k - 1 = 2 + k$, so $3k = 3$ and $k = 1$. Both sides then approach $3$.
