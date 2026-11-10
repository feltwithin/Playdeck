## Welcome

Most functions in calculus are built from a few simple ones. $\sqrt{4x - 2}$ is a square root fed by a line, and $2\sin(x - 3) + 1$ is the sine curve moved, stretched and lifted. If you can see how a function is **built**, you can find its domain, sketch it without plotting points and, in Chapter 3, differentiate it with the chain rule.

This is Part 4 of a five-part series on Chapter 2a (Functions). You need **Parts 1–3**: evaluating functions, domains, and the basic families ($x^2$, $\sqrt x$, $\frac1x$, $\sin x$, $e^x$, $\ln x$).

You will learn to:

- add, subtract, multiply and divide functions, and find the domain of the result,
- **compose** two functions, and find the domain of $f \circ g$ correctly,
- **decompose** a complicated function into simple layers,
- shift, stretch and reflect a graph, and read these **transformations** off a formula.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| composite function, $f \circ g$ | hàm hợp |
| transformation | phép biến đổi đồ thị |
| shift (translation) | tịnh tiến |
| stretch / shrink (compression) | giãn / co |
| reflection | phép đối xứng |

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears. Cards titled **Worked Example** reveal one step at a time: try the next step yourself before you reveal it.

---

## The Big Picture

Here is the whole lesson on one card. Each idea uses only the ideas above it.

1. **Combinations.** $(f \pm g)(x) = f(x) \pm g(x)$, $(fg)(x) = f(x)g(x)$, $\left(\frac fg\right)(x) = \frac{f(x)}{g(x)}$. Domain: where **both** are defined, minus the zeros of $g$ for a quotient.
2. **Composition.** $(f \circ g)(x) = f(g(x))$: the output of $g$ is the input of $f$. Order matters.
3. **Domain of $f \circ g$.** $x$ must be in $D(g)$ **and** $g(x)$ must be in $D(f)$. Find it **before** simplifying.
4. **Decomposition.** Read a formula from the inside out to find its layers.
5. **Transformations.** Changes **outside** $f$ move the graph vertically, as you expect. Changes **inside** $f$ act horizontally, and backwards: $f(x - c)$ moves **right**, $f(2x)$ **shrinks**.

---

## Combinations of Functions

We can combine any two functions $f$ and $g$ with the basic algebraic operations:

- **Sum / difference:** $(f \pm g)(x) = f(x) \pm g(x)$. Example: $f(x) = 2x$, $g(x) = x + 100$ give $(f + g)(x) = 3x + 100$.
- **Product:** $(fg)(x) = f(x)\,g(x)$. Example: $f(x) = x$, $g(x) = 2x + 100$ give $(fg)(x) = 2x^2 + 100x$.
- **Quotient:** $\left(\dfrac fg\right)(x) = \dfrac{f(x)}{g(x)}$ for $g(x) \neq 0$. Example: $f(x) = x^2 + 3x + 100$, $g(x) = x$ give $\left(\dfrac fg\right)(x) = \dfrac{x^2 + 3x + 100}{x}$, provided $x \neq 0$.

**Domains.** To compute $f(x) + g(x)$ we need **both** $f(x)$ and $g(x)$, so

$$D(f \pm g) = D(fg) = D(f) \cap D(g), \qquad D\!\left(\frac fg\right) = \{x \in D(f) \cap D(g) \mid g(x) \neq 0\}.$$

For a quotient we further restrict the domain to exclude every $x$ with $g(x) = 0$.

**Example.** $f(x) = \sqrt{x}$ and $g(x) = \sqrt{4 - x}$ have domains $[0, \infty)$ and $(-\infty, 4]$. So $f + g$ and $fg$ have domain $[0, 4]$, while $\frac fg$ has domain $[0, 4)$, since $g(4) = 0$.

---

## Check: Combinations of Functions

? Let $f(x) = \sqrt{x + 1}$ and $g(x) = \sqrt{5 - x}$. What is the domain of $f + g$?

1. $[-1, \infty)$
2. $(-\infty, 5]$
3. $[-1, 5)$
4. $\mathbb{R}$
5. $[-1, 5]$

**Correct:** 5
**Explain:** $D(f) = [-1, \infty)$ and $D(g) = (-\infty, 5]$. A sum needs both, so take the intersection: $[-1, 5]$. Both endpoints stay, because $\sqrt0$ is defined. Option 3 removes $5$, which only a **quotient** by $g$ would require.

---

## Check: Combinations of Functions

? Let $f(x) = \sqrt{x}$ and $g(x) = x - 4$. What is the domain of $\dfrac fg$?

1. $[0, \infty)$
2. $[0, 4) \cup (4, \infty)$
3. $(0, 4) \cup (4, \infty)$
4. $\mathbb{R}$ except $4$
5. $(4, \infty)$

**Correct:** 2
**Explain:** $D(f) = [0, \infty)$ and $D(g) = \mathbb{R}$, so the intersection is $[0, \infty)$. Then remove the zero of the denominator, $x = 4$. Option 4 forgets the square root's condition; option 3 wrongly removes $0$, where the **numerator** is $0$, which is allowed.

---

## Composite Functions

The **composition** of $f$ with $g$, written $f \circ g$, is

$$(f \circ g)(x) = f(g(x)):$$

the output of $g$ is used as the input of $f$. Think of two machines in a row: $x$ goes into $g$, and what comes out goes into $f$. Read $f \circ g$ as "$f$ after $g$": the function written on the **right** acts **first**.

**Example.** Let $f(x) = 3x + 2$ and $g(x) = x^2 - 1$. Find $f(g(x))$ and $g(f(x))$.

$$
\begin{aligned}
f(g(x)) &= 3(x^2 - 1) + 2 = 3x^2 - 1, \\[4pt]
g(f(x)) &= (3x + 2)^2 - 1 = 9x^2 + 12x + 3.
\end{aligned}
$$

The two answers are different: in general $f \circ g \neq g \circ f$. Order matters.

**Method.** Write the outer function's formula, and wherever its variable appears, put the **whole** inner function in brackets.

---

## Check: Composite Functions

? Let $f(x) = 2x - 5$ and $g(x) = x^2$. Find $(f \circ g)(x)$.

**Answer:** $2x^2 - 5$

**Explain:** $g$ acts first: $f(g(x)) = f(x^2) = 2x^2 - 5$. The other order, $g(f(x)) = (2x - 5)^2 = 4x^2 - 20x + 25$, is a different function.

---

## Check: Composite Functions

? Let $f(x) = 2x - 5$ and $g(x) = x^2$. Find $(g \circ g \circ f)(1)$.

**Answer:** $81$

**Explain:** Work from the inside out. $f(1) = 2 - 5 = -3$. Then $g(-3) = 9$, and $g(9) = 81$. Starting from the left ($g$ first) gives a different number.

---

## The Domain of a Composition

For $f(g(x))$ to make sense, two things must happen: $g$ must accept $x$, and $f$ must accept what $g$ produces. So

$$D(f \circ g) = \{\, x \mid x \in D(g) \ \text{and} \ g(x) \in D(f) \,\}.$$

**Find the domain from this definition, not from the simplified formula.** Simplifying can hide a condition, as the second example below shows.

**Recipe.**

1. Write down $D(f)$ and $D(g)$.
2. Start with $x \in D(g)$.
3. Add the condition $g(x) \in D(f)$, written out as an inequality in $x$.
4. Solve, and combine the two conditions.

---

## Worked Example: $f(x) = \sqrt{x + 1}$, $g(x) = 4x - 3$

? Find $f \circ g$ and its domain.

**Step:** The two domains: $D(f) = \{x \mid x + 1 \ge 0\} = [-1, \infty)$, and $D(g) = \mathbb{R}$.

**Step:** The formula: $(f \circ g)(x) = f(g(x)) = \sqrt{(4x - 3) + 1} = \sqrt{4x - 2}$.

**Step:** The domain: $x \in D(g) = \mathbb{R}$, and $g(x) \in D(f)$ means $4x - 3 \ge -1$.

**Step:** Solve: $4x \ge 2$, so $x \ge \frac12$.

**Answer:** $(f \circ g)(x) = \sqrt{4x - 2}$, with $D(f \circ g) = \left[\frac12, \infty\right)$. Here the simplified formula gives the same domain ($4x - 2 \ge 0$), but the next example shows that this is not always so.

---

## Worked Example: $f(x) = x^2 - 1$, $g(x) = \sqrt{x - 1}$

? Find $f \circ g$ and its domain.

**Step:** The two domains: $D(f) = \mathbb{R}$, and $D(g) = \{x \mid x - 1 \ge 0\} = [1, \infty)$.

**Step:** The formula: $(f \circ g)(x) = \left(\sqrt{x - 1}\right)^2 - 1 = (x - 1) - 1 = x - 2$.

**Step:** The domain: $x \in D(g)$ means $x \ge 1$. The second condition, $g(x) \in D(f) = \mathbb{R}$, is always true.

**Step:** So $D(f \circ g) = [1, \infty)$, even though the simplified formula $x - 2$ looks as if it works for every $x$. For example $(f \circ g)(0)$ does not exist, because $g(0) = \sqrt{-1}$ is not a real number.

**Answer:** $(f \circ g)(x) = x - 2$, with $D(f \circ g) = [1, \infty)$.

---

## Check: The Domain of a Composition

? Let $f(x) = \sqrt{x}$ and $g(x) = 3 - x$. What is the domain of $f \circ g$?

1. $[0, \infty)$
2. $[3, \infty)$
3. $[0, 3]$
4. $(-\infty, 3]$
5. $\mathbb{R}$

**Correct:** 4
**Explain:** $D(g) = \mathbb{R}$, and we need $g(x) \in D(f)$, that is $3 - x \ge 0$, so $x \le 3$. Option 1 is $D(f)$, the domain of the **outer** function, which restricts $g(x)$, not $x$.

---

## Check: The Domain of a Composition

? Let $f(x) = x^2$ and $g(x) = \sqrt{x}$. Which statement about $f \circ g$ is true?

1. $(f \circ g)(x) = x$ with domain $\mathbb{R}$.
2. $(f \circ g)(x) = x$ with domain $[0, \infty)$.
3. $(f \circ g)(x) = \lvert x \rvert$ with domain $\mathbb{R}$.
4. $(f \circ g)(x) = x^2$ with domain $[0, \infty)$.
5. $(f \circ g)$ is not defined anywhere.

**Correct:** 2
**Explain:** $f(g(x)) = (\sqrt x)^2 = x$, but only for $x \in D(g) = [0, \infty)$. The simplified formula $x$ hides that condition (option 1). Option 3 describes the **other** order: $g(f(x)) = \sqrt{x^2} = \lvert x \rvert$ on all of $\mathbb{R}$.

---

## Check: The Domain of a Composition

? Let $f(x) = \dfrac{1}{x - 1}$ and $g(x) = x^2$. What is the domain of $f \circ g$?

1. $x \neq \pm 1$
2. $x \neq 1$
3. $x > 1$
4. $\mathbb{R}$
5. $x \neq 0$

**Correct:** 1
**Explain:** $f(g(x)) = \frac{1}{x^2 - 1}$. We need $g(x) \in D(f)$, that is $x^2 \neq 1$, so $x \neq 1$ and $x \neq -1$. Option 2 copies $D(f)$ instead of asking which $x$ make $g(x) = 1$.

---

## Decomposing a Function

Calculus often needs the reverse: given a complicated function, **see** it as a composition. Read the formula **from the inside out**, the way you would evaluate it on a calculator.

**Example 1.** $H(x) = \sqrt{x^2 + 5}$. First compute $x^2 + 5$, then take the square root. So $H = f \circ g$ with

$$g(x) = x^2 + 5 \ \ (\text{inner}), \qquad f(x) = \sqrt{x} \ \ (\text{outer}).$$

**Example 2.** $K(x) = \sin^3(2x)$, which means $\big(\sin(2x)\big)^3$. Three steps: double, take the sine, cube. So $K = f \circ g \circ h$ with

$$h(x) = 2x, \qquad g(x) = \sin x, \qquad f(x) = x^3.$$

Check by composing: $f(g(h(x))) = f(g(2x)) = f(\sin 2x) = (\sin 2x)^3$ ✓.

A decomposition is not unique ($H$ could also be built from $x^2$ and $\sqrt{x + 5}$), but the natural one has a simple **outer** layer. Chapter 3's **chain rule** differentiates layer by layer, so this skill will come back.

---

## Check: Decomposing a Function

? $F(x) = (x^3 + 1)^{10}$ is written as $f(g(x))$. Which choice works?

1. $f(x) = x^3 + 1$, $g(x) = x^{10}$
2. $f(x) = x^{10}$, $g(x) = x^3$
3. $f(x) = x^{10}$, $g(x) = x^3 + 1$
4. $f(x) = (x + 1)^{10}$, $g(x) = x^{10}$
5. $f(x) = x^3$, $g(x) = x^{10} + 1$

**Correct:** 3
**Explain:** Inside out: first compute $x^3 + 1$ (that is $g$, the inner layer), then raise to the power $10$ (that is $f$, the outer layer). Check: $f(g(x)) = (x^3 + 1)^{10}$ ✓. Option 1 swaps the layers and gives $x^{30} + 1$. Option 2 also works only if you add a third layer for the $+1$.

---

## Check: Decomposing a Function

? $G(x) = \cos\!\left(\sqrt{x} + 1\right)$ is written as $f(g(h(x)))$. Which choice works?

1. $h(x) = \cos x$, $g(x) = x + 1$, $f(x) = \sqrt{x}$
2. $h(x) = x + 1$, $g(x) = \sqrt{x}$, $f(x) = \cos x$
3. $h(x) = \sqrt{x}$, $g(x) = \cos x$, $f(x) = x + 1$
4. $h(x) = \sqrt{x}$, $g(x) = x + 1$, $f(x) = \cos x$
5. $h(x) = \cos x$, $g(x) = \sqrt x$, $f(x) = x + 1$

**Correct:** 4
**Explain:** Inside out: take the root ($h$), add $1$ ($g$), take the cosine ($f$). Option 2 adds $1$ before the root, which gives $\cos\sqrt{x + 1}$; option 3 gives $\cos(\sqrt x) + 1$.

---

## Shifting a Graph

We can get the graph of a new function by **transforming** the graph of a known one. Let $c > 0$.

**Vertical shifts** (change **outside** $f$):

- $y = f(x) + c$: shift the graph of $f$ **up** by $c$,
- $y = f(x) - c$: shift it **down** by $c$.

**Horizontal shifts** (change **inside** $f$):

- $y = f(x - c)$: shift the graph **right** by $c$,
- $y = f(x + c)$: shift it **left** by $c$.

The horizontal direction feels backwards. Here is why: $g(x) = f(x - c)$ takes at $x = a + c$ the value that $f$ took at $x = a$. Everything $f$ did at $a$, $g$ does $c$ units **later**, that is, to the right.

**Example.** $g(x) = (x - 2)^2$ is the parabola $x^2$ shifted $2$ units to the **right**: its vertex moves from $(0, 0)$ to $(2, 0)$. And $\sin\!\left(x - \frac\pi2\right)$ is the sine wave shifted $\frac\pi2$ to the right.

---

## Stretching and Reflecting a Graph

Let $c > 1$.

**Vertical stretch and shrink** (outside):

- $y = c\,f(x)$: stretch vertically by a factor $c$,
- $y = \frac1c f(x)$: shrink (compress) vertically by a factor $c$.

**Horizontal stretch and shrink** (inside, and again backwards):

- $y = f(cx)$: shrink horizontally by a factor $c$,
- $y = f\!\left(\frac{x}{c}\right)$: stretch horizontally by a factor $c$.

**Reflections:**

- $y = -f(x)$: reflect in the **$x$-axis** (flip upside down),
- $y = f(-x)$: reflect in the **$y$-axis** (flip left to right).

**Examples with $f(x) = x^2$:** $-x^2$ is a reflection over the $x$-axis; $2x^2$ is a vertical stretch by $2$; $\frac12x^2$ is a vertical compression by $2$ (heights multiplied by $\frac12$).

**Examples with $f(x) = \sin x$:** $-\sin x$ reflects it over the $x$-axis; $2\sin x$ stretches it vertically by $2$ (heights between $-2$ and $2$); $\frac12\sin x$ shrinks it vertically; $\sin(2x)$ shrinks it horizontally by $2$ (period $\pi$); $\sin\frac x2$ stretches it horizontally by $2$ (period $4\pi$).

---

## Check: Transformations

? How is the graph of $g(x) = (x + 3)^2$ obtained from the graph of $y = x^2$?

1. Shift up $3$
2. Shift right $3$
3. Shift down $3$
4. Stretch vertically by $3$
5. Shift left $3$

**Correct:** 5
**Explain:** The change $x \to x + 3$ is **inside** the function, so it moves the graph horizontally, and backwards from the sign: $f(x + c)$ shifts **left** by $c$. The vertex moves from $(0, 0)$ to $(-3, 0)$, where $x + 3 = 0$. Option 2 is the sign trap.

---

## Check: Transformations

? How is the graph of $y = \sin\!\left(\frac{x}{3}\right)$ obtained from the graph of $y = \sin x$?

1. Shrink horizontally by a factor $3$; the period becomes $\frac{2\pi}{3}$.
2. Stretch horizontally by a factor $3$; the period becomes $6\pi$.
3. Shrink vertically by a factor $3$.
4. Stretch vertically by a factor $3$.
5. Shift right by $3$.

**Correct:** 2
**Explain:** $f\!\left(\frac xc\right)$ with $c = 3$ stretches horizontally by $3$: the wave takes $3$ times as long to repeat, so the period is $3 \cdot 2\pi = 6\pi$. Option 1 describes $\sin(3x)$. Heights are unchanged, which rules out options 3 and 4.

---

## Check: Transformations

? The graph of $y = x^3$ is shifted $1$ unit left and then $4$ units down. Write the equation of the new graph.

**Answer:** $(x + 1)^3 - 4$

**Explain:** Left $1$ is inside: replace $x$ by $x + 1$, giving $(x + 1)^3$. Down $4$ is outside: subtract $4$. So $y = (x + 1)^3 - 4$. Writing $(x - 1)^3$ moves the graph **right**.

---

## Worked Example: Several Transformations

? Describe how to get the graph of $y = -2(x - 3)^2 + 1$ from $y = x^2$, and find its vertex.

**Step:** Read the formula the way you would compute it from $x$: first $x - 3$, then square, then multiply by $-2$, then add $1$.

**Step:** $(x - 3)^2$: shift $x^2$ **right** $3$. The vertex moves to $(3, 0)$.

**Step:** $2(x - 3)^2$: stretch vertically by $2$, so the parabola gets narrower. The vertex stays at $(3, 0)$.

**Step:** $-2(x - 3)^2$: reflect in the $x$-axis, so it now opens **downward**.

**Step:** $-2(x - 3)^2 + 1$: shift **up** $1$. The vertex moves to $(3, 1)$.

**Answer:** Shift right $3$, stretch vertically by $2$, reflect in the $x$-axis, shift up $1$. The result is a narrow downward parabola with vertex $(3, 1)$.

To read a quadratic like $x^2 + 6x + 7$ this way, first **complete the square**: $x^2 + 6x + 7 = (x + 3)^2 - 2$, which is $x^2$ shifted left $3$ and down $2$.

---

## Check: Several Transformations

? Which describes the graph of $y = 2 - \lvert x + 1 \rvert$?

1. A V opening upward with its corner at $(1, 2)$.
2. A V opening downward with its corner at $(1, 2)$.
3. A V opening downward with its corner at $(-1, 2)$.
4. A V opening upward with its corner at $(-1, -2)$.
5. A V opening downward with its corner at $(-1, -2)$.

**Correct:** 3
**Explain:** Start from $\lvert x \rvert$ (corner at the origin, opening up). $\lvert x + 1 \rvert$ shifts it **left** $1$; the minus sign in $-\lvert x + 1 \rvert$ flips it to open downward; adding $2$ lifts the corner to $(-1, 2)$. Option 2 has the horizontal shift the wrong way.

---

## Check: Several Transformations

? Reflect the graph of $y = e^x$ in the $y$-axis and then shift it up $3$ units. Write the equation of the new graph.

**Answer:** $e^{-x} + 3$

**Explain:** Reflecting in the $y$-axis replaces $x$ by $-x$: $e^{-x}$. Shifting up $3$ adds $3$ outside. Writing $-e^x + 3$ reflects in the $x$-axis instead.

---

## Check: Last Questions

? Let $f(x) = \dfrac{1}{x}$ and $g(x) = 2x + 6$. Find $(f \circ g)(x)$.

**Answer:** $\frac{1}{2x + 6}$

**Explain:** $f(g(x)) = \frac{1}{2x + 6}$. The domain needs $g(x) \neq 0$, that is $x \neq -3$. The other order gives $g(f(x)) = \frac2x + 6$, which excludes $x = 0$.

---

## Check: Last Questions

? The graph of $y = f(x)$ passes through the point $(2, 5)$. Which point must lie on the graph of $y = 3f(x - 1)$?

1. $(1, 15)$
2. $(3, 15)$
3. $(3, 8)$
4. $(6, 4)$
5. $(2, 15)$

**Correct:** 2
**Explain:** $x - 1$ inside shifts right $1$, so $x = 2$ becomes $x = 3$; the factor $3$ outside multiplies the height, so $5$ becomes $15$. Check: at $x = 3$, $3f(3 - 1) = 3f(2) = 15$ ✓. Option 1 shifts the wrong way; option 3 adds $3$ instead of multiplying.

---

## Check: Last Questions

? Let $f(x) = \sqrt{x}$ and $g(x) = x^2 - 4$. What is the domain of $f \circ g$?

1. $[2, \infty)$
2. $[-2, 2]$
3. $\mathbb{R}$
4. $(-\infty, -2] \cup [2, \infty)$
5. $[0, \infty)$

**Correct:** 4
**Explain:** $f(g(x)) = \sqrt{x^2 - 4}$ needs $x^2 - 4 \ge 0$, that is $x^2 \ge 4$, so $x \le -2$ or $x \ge 2$. Option 1 forgets the negative side; option 2 is where $x^2 - 4 \le 0$, the opposite condition.

---

## Stewart Warm-up

The next checks are exercises from Stewart's *Calculus* (8th ed.), §1.3 and §6.2. The homework exercises §1.3 #31–66 have their own exercise set at the end of this series. Before each one, ask:

1. Is the change **inside** $f$ (horizontal, backwards) or **outside** (vertical, as expected)?
2. Is there a stretch **and** a shift? Rewrite the formula (complete the square, factor out a constant) so each step is visible.

---

## Check: Stewart Warm-up

? **From Stewart §1.3 #2(d).** Explain how the graph of $y = f(8x)$ is obtained from the graph of $y = f(x)$.

1. Shrink horizontally by a factor $8$.
2. Stretch horizontally by a factor $8$.
3. Stretch vertically by a factor $8$.
4. Shift left $8$ units.
5. Shrink vertically by a factor $8$.

**Correct:** 1
**Explain:** The $8$ is **inside**, multiplying $x$, so it acts horizontally and backwards: $f(8x)$ reaches at $x = \frac a8$ the value $f$ reached at $x = a$, so everything happens $8$ times sooner. That is a horizontal **shrink** by $8$. Option 3 describes $8f(x)$; option 4 describes $f(x + 8)$.

---

## Check: Stewart Warm-up

? **From Stewart §1.3 #15.** How is the graph of $y = x^2 - 4x + 5$ obtained from the graph of $y = x^2$?

1. Shift left $2$ and up $1$.
2. Shift right $4$ and up $5$.
3. Shift right $2$ and up $1$.
4. Shift right $2$ and down $1$.
5. Stretch by $4$ and shift up $5$.

**Correct:** 3
**Explain:** Complete the square: $x^2 - 4x + 5 = (x^2 - 4x + 4) + 1 = (x - 2)^2 + 1$. So shift $x^2$ right $2$ and up $1$; the vertex is $(2, 1)$. Option 2 reads the coefficients without completing the square.

---

## Check: Stewart Warm-up

? **From Stewart §1.3 #13.** How is the graph of $y = 2\cos 3x$ obtained from the graph of $y = \cos x$?

1. Shrink horizontally by $2$ and stretch vertically by $3$.
2. Stretch horizontally by $3$ and stretch vertically by $2$.
3. Shift right $3$ and stretch vertically by $2$.
4. Shrink horizontally by $3$ and stretch vertically by $2$.
5. Shrink horizontally by $3$ and shift up $2$.

**Correct:** 4
**Explain:** Inside, $3x$ shrinks horizontally by $3$ (the period becomes $\frac{2\pi}{3}$). Outside, the factor $2$ stretches vertically, so the heights run from $-2$ to $2$. Option 2 has the horizontal effect backwards; option 5 confuses multiplying by $2$ with adding $2$.

---

## Check: Stewart Warm-up

? **From Stewart §6.2 #14(a).** The graph of $y = e^x$ is reflected about the line $y = 4$. Find the equation of the resulting graph.

**Answer:** $8 - e^x$

**Explain:** Reflecting about $y = 4$ keeps $x$ and sends a height $y$ to $4 - (y - 4) = 8 - y$: a point $1$ unit above the line goes to $1$ unit below it. So $y = 8 - e^x$. A neat way to see it: reflect in the $x$-axis ($-e^x$), then shift up $8$.

---

## Check: Stewart Warm-up

? **From Stewart §6.2 #13(b).** Find the equation of the graph that results from shifting the graph of $y = e^x$ $2$ units to the right.

**Answer:** $e^{x - 2}$

**Explain:** A shift right by $2$ is the inside change $x \to x - 2$: $y = e^{x - 2}$. Writing $e^x - 2$ shifts **down** $2$ instead, and $e^{x + 2}$ shifts **left**.

---

## Wrap-Up

Your cheat sheet for this lesson:

- **$f \pm g$, $fg$:** domain $D(f) \cap D(g)$. **$\frac fg$:** also remove the zeros of $g$.
- **$f \circ g$:** $f(g(x))$, the right-hand function acts first; $f \circ g \neq g \circ f$ in general.
- **Domain of $f \circ g$:** $x \in D(g)$ and $g(x) \in D(f)$. Work it out **before** simplifying ($(\sqrt{x - 1})^2 - 1 = x - 2$ only for $x \ge 1$).
- **Decompose** inside out: the last operation you would do on a calculator is the outer function.
- **Shifts** ($c > 0$): $f(x) \pm c$ up/down; $f(x - c)$ right, $f(x + c)$ left.
- **Stretches** ($c > 1$): $cf(x)$ vertical stretch, $f(cx)$ horizontal **shrink**, $f\!\left(\frac xc\right)$ horizontal stretch.
- **Reflections:** $-f(x)$ in the $x$-axis, $f(-x)$ in the $y$-axis.
- **Several at once:** follow the order in which you would compute $y$ from $x$; complete the square for quadratics.

Next up: **Functions, Part 5: Inverse Functions.** You will learn when a function can be undone, how to find $f^{-1}$, and why $D(f^{-1}) = R(f)$.

---

## Check: Final

? Let $f(x) = \sqrt{x + 1}$ and $g(x) = 4x - 3$. Find $(g \circ f)(x)$ and its domain.

1. $\sqrt{4x - 2}$, domain $\left[\frac12, \infty\right)$
2. $4\sqrt{x + 1} - 3$, domain $\left[\frac34, \infty\right)$
3. $4\sqrt{x + 1} - 3$, domain $\mathbb{R}$
4. $\sqrt{4x - 3} + 1$, domain $\left[\frac34, \infty\right)$
5. $4\sqrt{x + 1} - 3$, domain $[-1, \infty)$

**Correct:** 5
**Explain:** Now $f$ acts first: $g(f(x)) = 4\sqrt{x + 1} - 3$. The domain needs $x \in D(f) = [-1, \infty)$, and $g$ accepts every real number, so nothing more is removed. Option 1 is $f \circ g$, the slides' Example 1; option 2 wrongly asks the **output** to be non-negative.
