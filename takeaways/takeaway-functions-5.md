## Welcome

Before a phone sends a message it **encodes** the text into binary digits, and the phone that receives it **decodes** the digits back into text. Decoding undoes encoding exactly. In mathematics, a function that undoes another one is its **inverse**. You have already met one pair: $\ln x$ undoes $e^x$. This lesson shows when a function can be undone at all, and how to find the function that undoes it.

This is Part 5, the last part of the series on Chapter 2a (Functions). You need **Part 4**: composition $f \circ g$ and the domain of a composition. After this lesson, the **exercise set** works through the assigned homework from Stewart §1.1 and §1.3.

You will learn to:

- say what the inverse $f^{-1}$ of a function is, and check a candidate by composition,
- use $D(f^{-1}) = R(f)$ and $R(f^{-1}) = D(f)$,
- decide whether a function is **one-to-one** with the horizontal line test,
- find $f^{-1}$ with the three-step recipe, including for exponentials and logarithms,
- draw the graph of $f^{-1}$ by reflecting in the line $y = x$.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| inverse function $f^{-1}$ | hàm ngược |
| one-to-one function | hàm đơn ánh (một-một) |
| horizontal line test | phép thử đường nằm ngang |
| identity $x \mapsto x$ | ánh xạ đồng nhất |
| one-way function | hàm một chiều |

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears. Cards titled **Worked Example** reveal one step at a time: try the next step yourself before you reveal it.

---

## The Big Picture

Here is the whole lesson on one card. Each idea uses only the ideas above it.

1. **Inverse.** $g = f^{-1}$ when $g(f(x)) = x$ and $f(g(x)) = x$: each undoes the other. $f(a) = b \iff f^{-1}(b) = a$.
2. **Domain and range swap.** $D(f^{-1}) = R(f)$ and $R(f^{-1}) = D(f)$.
3. **One-to-one.** Different inputs give different outputs. Then the inverse exists and is unique. Graph test: every horizontal line meets the graph at most once.
4. **Recipe.** Write $y = f(x)$, solve for $x$ in terms of $y$, then swap the letters.
5. **Graph.** The graph of $f^{-1}$ is the graph of $f$ reflected in the line $y = x$.

---

## The Inverse of a Function

If two functions $f$ and $g$ satisfy

$$g(f(x)) = x \ \text{ for every } x \in D(f) \qquad \text{and} \qquad f(g(x)) = x \ \text{ for every } x \in D(g),$$

then $g$ is called the **inverse** of $f$, written $f^{-1}$.

In words: $f$ sends $x$ to $y$, and $f^{-1}$ sends $y$ back to $x$. Doing one and then the other changes nothing. So

$$f(a) = b \iff f^{-1}(b) = a.$$

**The encoder analogy.** The sender's phone applies $f$ (encode), and the receiver's phone applies $f^{-1}$ (decode) to recover the original message. If decoding did not undo encoding exactly, messages would arrive garbled.

**Notation warning.** The $-1$ in $f^{-1}$ is **not** an exponent: $f^{-1}(x)$ does not mean $\dfrac{1}{f(x)}$. The reciprocal is written $\big(f(x)\big)^{-1}$.

---

## Check: The Inverse of a Function

? A one-to-one function $f$ has $f(5) = -2$ and $f(-2) = 7$. Find $f^{-1}(-2)$.

**Answer:** $5$

**Explain:** $f^{-1}(b) = a$ exactly when $f(a) = b$. We need the input that $f$ sends to $-2$, and $f(5) = -2$, so $f^{-1}(-2) = 5$. Answering $7$ applies $f$ to $-2$ instead of running $f$ backwards.

---

## Domain and Range Swap

Since $f^{-1}$ runs $f$ backwards, its inputs are the outputs of $f$, and its outputs are the inputs of $f$:

$$D(f^{-1}) = R(f), \qquad R(f^{-1}) = D(f).$$

**Example.** For $f(x) = x^2$ with $x \ge 0$, the inverse is $f^{-1}(x) = \sqrt{x}$. Check both compositions:

$$
\begin{aligned}
f\big(f^{-1}(x)\big) &= f(\sqrt{x}) = (\sqrt{x})^2 = x, \\[4pt]
f^{-1}\big(f(x)\big) &= f^{-1}(x^2) = \sqrt{x^2} = x \quad (\text{since } x \ge 0).
\end{aligned}
$$

Here $D(f) = [0, \infty)$ and $R(f) = [0, \infty)$, so $D(f^{-1}) = [0, \infty)$ and $R(f^{-1}) = [0, \infty)$.

The swap is often the **easiest** way to find the domain of an inverse: compute the range of $f$.

---

## Check: Domain and Range Swap

? Let $f(x) = e^x + 1$. What is the domain of $f^{-1}$?

1. $\mathbb{R}$
2. $(0, \infty)$
3. $[1, \infty)$
4. $(1, \infty)$
5. $(-1, \infty)$

**Correct:** 4
**Explain:** $D(f^{-1}) = R(f)$. Since $e^x$ takes every value in $(0, \infty)$, $e^x + 1$ takes every value in $(1, \infty)$, but never $1$ itself. Option 1 is $D(f)$; option 2 is the range of $e^x$ before the shift.

---

## One-to-One Functions

Not every function can be undone. $f(x) = x^2$ on all of $\mathbb{R}$ sends both $3$ and $-3$ to $9$. Given the output $9$, the inverse would have to return two inputs, and a function cannot do that.

A function is **one-to-one** if **different inputs give different outputs**:

$$x_1 \neq x_2 \implies f(x_1) \neq f(x_2).$$

**Theorem (existence of an inverse).** If $f$ is one-to-one, then its inverse exists and is unique.

**Horizontal line test.** $f$ is one-to-one exactly when **no horizontal line** meets its graph more than once. (Compare: the **vertical** line test decides whether a graph is a function at all.)

**Fixing a function that is not one-to-one.** Restrict its domain. $x^2$ fails the test on $\mathbb{R}$, but on $[0, \infty)$ it is increasing, hence one-to-one, with inverse $\sqrt{x}$. A function that is **strictly increasing** or **strictly decreasing** on its domain is always one-to-one.

---

## Check: One-to-One Functions

? Which function is one-to-one on its whole domain?

1. $f(x) = x^2 - 1$
2. $f(x) = x^3 + 1$
3. $f(x) = \lvert x \rvert$
4. $f(x) = \cos x$
5. $f(x) = x^4$

**Correct:** 2
**Explain:** $x^3 + 1$ is strictly increasing, so every horizontal line meets it exactly once. The others each repeat an output: $(\pm1)^2 - 1 = 0$, $\lvert 2 \rvert = \lvert -2 \rvert$, $\cos 0 = \cos 2\pi$, $(\pm 2)^4 = 16$.

---

## Check: One-to-One Functions

? A function is given by this table. Is it one-to-one?

| $x$ | $1$ | $2$ | $3$ | $4$ | $5$ | $6$ |
|---|---|---|---|---|---|---|
| $f(x)$ | $2.0$ | $3.1$ | $4.7$ | $3.1$ | $5.5$ | $6.0$ |

1. Yes, because the inputs are all different.
2. Yes, because the outputs keep increasing.
3. No, because $f(2) = f(4)$.
4. No, because $f$ is not defined at $x = 0$.
5. It cannot be decided from a table.

**Correct:** 3
**Explain:** Two different inputs, $2$ and $4$, share the output $3.1$, so $f$ is not one-to-one and $f^{-1}(3.1)$ could not decide between $2$ and $4$. The outputs do **not** keep increasing (option 2): they drop from $4.7$ to $3.1$. Option 1 is true of every function.

---

## Steps of Finding an Inverse

To find the inverse of a one-to-one function $f$:

1. **Start** with $y = f(x)$.
2. **Solve** the equation for $x$ in terms of $y$. This gives $x = f^{-1}(y)$.
3. **Replace** $y$ by $x$ (swap the letters) to write the inverse as a function of $x$: $f^{-1}(x)$.

**Example.** $y = f(x) = x^2$, $x > 0$.

- Solve: $y = x^2 \Rightarrow x = \sqrt{y} = f^{-1}(y)$. Since $x > 0$, we take the **positive** square root only.
- Swap: $f^{-1}(x) = \sqrt{x}$.

The domain restriction decides the sign. If instead $x < 0$, then $x = -\sqrt{y}$ and $f^{-1}(x) = -\sqrt{x}$.

At the end, **verify by composition**: both $f(f^{-1}(x))$ and $f^{-1}(f(x))$ should simplify to $x$.

---

## Worked Example: $f(x) = 2x + 3$

? Find the inverse of $f(x) = 2x + 3$ and verify it.

**Step:** **Start:** $y = 2x + 3$.

**Step:** **Solve for $x$:** $2x = y - 3$, so $x = \dfrac{y - 3}{2} = f^{-1}(y)$.

**Step:** **Swap the letters:** $f^{-1}(x) = \dfrac{x - 3}{2}$.

**Step:** **Verify by composition:**
$$f\big(f^{-1}(x)\big) = 2\left(\frac{x - 3}{2}\right) + 3 = x, \qquad f^{-1}\big(f(x)\big) = \frac{(2x + 3) - 3}{2} = x.$$

**Answer:** $f^{-1}(x) = \dfrac{x - 3}{2}$. In words: $f$ doubles and then adds $3$; the inverse **undoes the steps in reverse order**: subtract $3$, then halve.

---

## Worked Example: A Rational Function

? Find the inverse of $f(x) = \dfrac{2x + 1}{x - 3}$, and its domain.

**Step:** **Start:** $y = \dfrac{2x + 1}{x - 3}$. Clear the fraction: $y(x - 3) = 2x + 1$, so $xy - 3y = 2x + 1$.

**Step:** **Collect the $x$ terms** on one side: $xy - 2x = 3y + 1$.

**Step:** **Factor out $x$:** $x(y - 2) = 3y + 1$, so $x = \dfrac{3y + 1}{y - 2}$.

**Step:** **Swap:** $f^{-1}(x) = \dfrac{3x + 1}{x - 2}$, defined for $x \neq 2$.

**Step:** Check one value: $f(4) = \frac{9}{1} = 9$, and $f^{-1}(9) = \frac{28}{7} = 4$ ✓. The domain of $f^{-1}$ also tells us the range of $f$: $f$ never outputs $2$.

**Answer:** $f^{-1}(x) = \dfrac{3x + 1}{x - 2}$, with domain $x \neq 2$.

---

## Check: Finding an Inverse

? Find the inverse of $f(x) = 5 - 2x$.

**Answer:** $\frac{5 - x}{2}$

**Explain:** $y = 5 - 2x \Rightarrow 2x = 5 - y \Rightarrow x = \frac{5 - y}{2}$. Swap: $f^{-1}(x) = \frac{5 - x}{2}$. Check: $f\left(\frac{5 - x}{2}\right) = 5 - (5 - x) = x$ ✓. The reciprocal $\frac{1}{5 - 2x}$ is not the inverse.

---

## Check: Finding an Inverse

? Find the inverse of $f(x) = \dfrac{x - 2}{x + 1}$.

**Answer:** $\frac{x + 2}{1 - x}$

**Explain:** $y(x + 1) = x - 2 \Rightarrow xy + y = x - 2 \Rightarrow xy - x = -2 - y \Rightarrow x(y - 1) = -(y + 2)$, so $x = \frac{y + 2}{1 - y}$. Swap: $f^{-1}(x) = \frac{x + 2}{1 - x}$. Check: $f(0) = -2$ and $f^{-1}(-2) = \frac{0}{3} = 0$ ✓.

---

## Check: Finding an Inverse

? Let $f(x) = \sqrt{2x - 4}$. Find $f^{-1}(x)$.

**Answer:** $\frac{x^2 + 4}{2}$

**Explain:** $y = \sqrt{2x - 4} \Rightarrow y^2 = 2x - 4 \Rightarrow x = \frac{y^2 + 4}{2}$. Swap: $f^{-1}(x) = \frac{x^2 + 4}{2}$. Its domain is $R(f) = [0, \infty)$, because a square root never outputs a negative number. Without that restriction $\frac{x^2 + 4}{2}$ would not be one-to-one.

---

## The Graph of an Inverse

If $(a, b)$ is on the graph of $f$, then $f(a) = b$, so $f^{-1}(b) = a$ and $(b, a)$ is on the graph of $f^{-1}$. Swapping the coordinates of every point is a **reflection in the line $y = x$**:

> The graph of $f^{-1}$ is the mirror image of the graph of $f$ in the line $y = x$.

**Examples.**

- $y = \sqrt{x}$ is the right half of the parabola $y = x^2$, reflected in $y = x$.
- $y = \ln x$ is $y = e^x$ reflected in $y = x$. The point $(0, 1)$ on $e^x$ becomes $(1, 0)$ on $\ln x$, and the horizontal asymptote $y = 0$ of $e^x$ becomes the vertical asymptote $x = 0$ of $\ln x$.

So a sketch of $f$ gives a sketch of $f^{-1}$ for free: draw the diagonal $y = x$, and flip.

---

## Check: The Graph of an Inverse

? The point $(2, 7)$ lies on the graph of a one-to-one function $f$. Which point must lie on the graph of $f^{-1}$?

1. $(7, 2)$
2. $(-2, -7)$
3. $\left(\frac12, \frac17\right)$
4. $(2, -7)$
5. $(-7, -2)$

**Correct:** 1
**Explain:** $f(2) = 7$, so $f^{-1}(7) = 2$: the point is $(7, 2)$, the reflection of $(2, 7)$ in $y = x$. Option 3 takes reciprocals, which is the $\frac{1}{f}$ trap.

---

## Inverses of Exponentials and Logarithms

$y = a^x \iff x = \log_a y$, so $a^x$ and $\log_a x$ are inverses of each other. The recipe therefore works for exponential and logarithmic functions too:

- if $x$ is in an **exponent**, isolate the power and take a logarithm,
- if $x$ is inside a **logarithm**, isolate the log and exponentiate.

The domain of the inverse is the range of $f$. Logarithms need positive inputs, so the domain usually comes out of the solving.

The next card is an example.

---

## Worked Example: Inverting an Exponential

? Find the inverse of $f(x) = 2e^{3x} - 1$ and its domain.

**Step:** **Start:** $y = 2e^{3x} - 1$.

**Step:** **Isolate the power:** $2e^{3x} = y + 1$, so $e^{3x} = \dfrac{y + 1}{2}$.

**Step:** **Take $\ln$:** $3x = \ln\dfrac{y + 1}{2}$, so $x = \dfrac13\ln\dfrac{y + 1}{2}$.

**Step:** **Swap:** $f^{-1}(x) = \dfrac13\ln\dfrac{x + 1}{2}$.

**Step:** **Domain:** the logarithm needs $\frac{x + 1}{2} > 0$, that is $x > -1$. This matches $R(f)$: $2e^{3x} > 0$, so $f(x) > -1$.

**Answer:** $f^{-1}(x) = \dfrac13\ln\dfrac{x + 1}{2}$, with domain $(-1, \infty)$.

---

## Check: Inverses of Exponentials and Logarithms

? Find the inverse of $f(x) = \ln(x - 2)$.

**Answer:** $e^x + 2$

**Explain:** $y = \ln(x - 2) \Rightarrow x - 2 = e^y \Rightarrow x = e^y + 2$. Swap: $f^{-1}(x) = e^x + 2$, with domain $\mathbb{R}$ (the range of $\ln$). Check: $f(e^x + 2) = \ln(e^x) = x$ ✓.

---

## Check: Inverses of Exponentials and Logarithms

? What is the inverse of $f(x) = 10^{x + 1}$?

1. $f^{-1}(x) = \log_{10} x - 1$
2. $f^{-1}(x) = \log_{10} x + 1$
3. $f^{-1}(x) = \dfrac{1}{10^{x + 1}}$
4. $f^{-1}(x) = \log_{10}(x + 1)$
5. $f^{-1}(x) = \log_{x}10 - 1$

**Correct:** 1
**Explain:** $y = 10^{x + 1} \Rightarrow x + 1 = \log_{10} y \Rightarrow x = \log_{10} y - 1$. Swap: $\log_{10} x - 1$, for $x > 0$. Undo the steps in reverse order: $f$ adds $1$ and then raises $10$ to that power; the inverse takes $\log_{10}$ and then subtracts $1$. Option 3 is the reciprocal trap.

---

## One-Way Functions

Inverses have a famous application in **cryptography**, for example in blockchains. There, $f$ is chosen to be a **one-way function**:

$$x = \text{private key}, \qquad f(x) = \text{public key}.$$

Such an $f$ is one-to-one, so the inverse $f^{-1}$ **exists** mathematically. But it is designed so that $f$ is easy to compute, while computing $f^{-1}$, that is, recovering the private key from the public key, is **computationally infeasible**: every known method would take an impractically long time, even on the fastest computers.

So "the inverse exists" and "the inverse is easy to find" are different statements. For every function in this course, the three-step recipe finds the inverse in a few lines; for a one-way function, no such recipe is known.

---

## Check: Last Questions

? Let $f(x) = x^3 + 2x$, which is strictly increasing. Find $f^{-1}(3)$.

**Answer:** $1$

**Explain:** Solving $y = x^3 + 2x$ for $x$ is hard, but we don't need the formula: $f^{-1}(3)$ is the input with $f(x) = 3$. Try small numbers: $f(1) = 1 + 2 = 3$. So $f^{-1}(3) = 1$. Since $f$ is one-to-one, this is the only answer.

---

## Check: Last Questions

? Which statement about $f(x) = \dfrac{1}{x}$ is true?

1. $f$ is not one-to-one, so it has no inverse.
2. $f^{-1}(x) = x$.
3. $f^{-1}(x) = -\dfrac{1}{x}$.
4. $f^{-1}(x) = \dfrac{1}{x}$: $f$ is its own inverse.
5. $f^{-1}(x) = x^{-1}$ only for $x > 0$.

**Correct:** 4
**Explain:** $y = \frac1x \Rightarrow x = \frac1y$, so $f^{-1}(x) = \frac1x$ on its whole domain $x \neq 0$. Check: $f(f(x)) = \frac{1}{1/x} = x$ ✓. Its graph is symmetric in the line $y = x$, so reflecting it changes nothing.

---

## Check: Last Questions

? Let $f(x) = (x - 1)^2$ with domain $x \ge 1$. Which is $f^{-1}$?

1. $f^{-1}(x) = 1 - \sqrt{x}$, $x \ge 0$
2. $f^{-1}(x) = \sqrt{x} - 1$, $x \ge 0$
3. $f^{-1}(x) = \sqrt{x - 1}$, $x \ge 1$
4. $f^{-1}(x) = \dfrac{1}{(x - 1)^2}$, $x \neq 1$
5. $f^{-1}(x) = 1 + \sqrt{x}$, $x \ge 0$

**Correct:** 5
**Explain:** $y = (x - 1)^2 \Rightarrow x - 1 = \pm\sqrt{y}$. Since $x \ge 1$, $x - 1 \ge 0$, so take the **positive** root: $x = 1 + \sqrt{y}$. Swap: $f^{-1}(x) = 1 + \sqrt{x}$, with domain $R(f) = [0, \infty)$. Option 1 takes the negative root, which belongs to the other half of the parabola.

---

## Stewart Warm-up

The next checks are exercises from Stewart's *Calculus* (8th ed.), §6.1 and §6.3. Before each one, ask:

1. Do I need the **formula** of $f^{-1}$, or only one **value**? For a value, solve $f(x) = b$ by inspection.
2. When solving for $x$, which root or sign does the **domain** allow?

---

## Check: Stewart Warm-up

? **From Stewart §6.1 #10.** Is $f(x) = x^4 - 16$ one-to-one?

1. Yes, because it is a polynomial.
2. Yes, because it is increasing.
3. No, because $f(0) = -16 < 0$.
4. Yes, because $x^4$ grows very fast.
5. No, because $f(2) = f(-2) = 0$.

**Correct:** 5
**Explain:** Two different inputs give the same output: $2^4 - 16 = 0 = (-2)^4 - 16$. So the horizontal line $y = 0$ meets the graph twice. The function is even, and no even function (other than on a one-point domain) is one-to-one. It is decreasing on $(-\infty, 0]$, so option 2 is false.

---

## Check: Stewart Warm-up

? **From Stewart §6.1 #18(a).** If $f(x) = x^5 + x^3 + x$, find $f^{-1}(3)$.

**Answer:** $1$

**Explain:** Look for the input that gives $3$: $f(1) = 1 + 1 + 1 = 3$. So $f^{-1}(3) = 1$. (Part (b), $f(f^{-1}(2)) = 2$, needs no computation at all: $f$ undoes $f^{-1}$.)

---

## Check: Stewart Warm-up

? **From Stewart §6.1 #19.** If $h(x) = x + \sqrt{x}$, find $h^{-1}(6)$.

**Answer:** $4$

**Explain:** We need $x + \sqrt x = 6$. Try perfect squares: $x = 4$ gives $4 + 2 = 6$. So $h^{-1}(6) = 4$. (Algebraically, with $u = \sqrt x \ge 0$: $u^2 + u - 6 = (u + 3)(u - 2) = 0$, so $u = 2$ and $x = 4$.)

---

## Check: Stewart Warm-up

? **From Stewart §6.1 #24.** Find a formula for the inverse of $f(x) = \dfrac{4x - 1}{2x + 3}$.

**Answer:** $\frac{3x + 1}{4 - 2x}$

**Explain:** $y(2x + 3) = 4x - 1 \Rightarrow 2xy + 3y = 4x - 1 \Rightarrow 2xy - 4x = -1 - 3y \Rightarrow x(2y - 4) = -(3y + 1)$, so $x = \frac{3y + 1}{4 - 2y}$. Swap: $f^{-1}(x) = \frac{3x + 1}{4 - 2x}$.

---

## Check: Stewart Warm-up

? **From Stewart §6.1 #21.** The formula $C = \frac59(F - 32)$, where $F \ge -459.67$, expresses the Celsius temperature $C$ as a function of the Fahrenheit temperature $F$. Find the inverse: $F$ as a function of $C$.

**Answer:** $\frac{9}{5}C + 32$

**Explain:** Multiply by $\frac95$: $\frac95 C = F - 32$, so $F = \frac95 C + 32$. The domain of the inverse is the range of the original: $F \ge -459.67$ gives $C \ge \frac59(-459.67 - 32) = -273.15$, absolute zero.

---

## Check: Stewart Warm-up

? **From Stewart §6.3 #61.** Find a formula for the inverse of $y = e^{x^3}$.

1. $y = \ln(x^3)$
2. $y = \sqrt[3]{\ln x}$
3. $y = (\ln x)^3$
4. $y = e^{\sqrt[3]{x}}$
5. $y = \dfrac{1}{e^{x^3}}$

**Correct:** 2
**Explain:** Undo the steps in reverse: $f$ cubes and then exponentiates, so the inverse takes $\ln$ and then the cube root. Formally: $y = e^{x^3} \Rightarrow x^3 = \ln y \Rightarrow x = \sqrt[3]{\ln y}$, then swap. Option 3 undoes the steps in the wrong order.

---

## Wrap-Up

Your cheat sheet for this lesson:

- **Inverse:** $f^{-1}(f(x)) = x$ and $f(f^{-1}(x)) = x$. $f(a) = b \iff f^{-1}(b) = a$.
- **Not the reciprocal:** $f^{-1}(x) \neq \frac{1}{f(x)}$.
- **Swap:** $D(f^{-1}) = R(f)$, $R(f^{-1}) = D(f)$.
- **One-to-one** $\Rightarrow$ the inverse exists and is unique. Horizontal line test. Strictly monotone functions are one-to-one; restrict the domain to make others so.
- **Recipe:** $y = f(x)$; solve for $x$; swap the letters. Choose the root or sign that the domain allows. Verify by composition.
- **Reverse the steps:** the inverse undoes $f$'s operations in the opposite order.
- **Exponentials and logs:** isolate the power and take $\ln$, or isolate the log and exponentiate.
- **Graph:** reflect in $y = x$; $(a, b) \to (b, a)$.
- **One-way functions:** the inverse exists, but no one can compute it in practice.

Next up: **Functions: Exercises.** Worked solutions to the assigned homework from Stewart §1.1 (#23–54) and §1.3 (#31–66).

---

## Check: Final

? Let $f(x) = \dfrac{3x - 1}{x + 2}$. Which is $f^{-1}$, and what is its domain?

1. $f^{-1}(x) = \dfrac{x + 2}{3x - 1}$, $x \neq \frac13$
2. $f^{-1}(x) = \dfrac{2x + 1}{3 - x}$, $x \neq 3$
3. $f^{-1}(x) = \dfrac{2x - 1}{x - 3}$, $x \neq 3$
4. $f^{-1}(x) = \dfrac{2x + 1}{3 - x}$, $x \neq -2$
5. $f^{-1}(x) = \dfrac{x - 2}{3x + 1}$, $x \neq -\frac13$

**Correct:** 2
**Explain:** $y(x + 2) = 3x - 1 \Rightarrow xy + 2y = 3x - 1 \Rightarrow xy - 3x = -1 - 2y \Rightarrow x(y - 3) = -(2y + 1)$, so $x = \frac{2y + 1}{3 - y}$. Swap: $f^{-1}(x) = \frac{2x + 1}{3 - x}$, defined for $x \neq 3$; so $f$ never outputs $3$. Check: $f(0) = -\frac12$ and $f^{-1}\left(-\frac12\right) = \frac{0}{3.5} = 0$ ✓. Option 1 is the reciprocal; option 4 copies the domain of $f$ instead of swapping.
