---
topic: power-rule-derivatives
title: The power rule for derivatives
order: 234
kps:
  - key: power-rule-derivatives
    title: "Derivatives of powers: d/dx xⁿ = n xⁿ⁻¹ with negative and fractional exponents, constants, sums and constant multiples"
    prerequisites: []
---

# Lesson: full
:: id=power-rule-derivatives-lesson minutes=20 title="The power rule for derivatives"

## A shortcut for powers
:: role=tutorial kp=power-rule-derivatives

The derivative of a function tells us its rate of change at each point. Computing it from the limit definition works, but it is slow. For powers of $x$ there is a much faster rule.

The **power rule** says that for a function $f(x) = x^n$,

$$f'(x) = n\,x^{n-1}.$$

Here $n$ is the exponent. The rule does two things in order: the exponent **comes down in front** as a factor, and the exponent **drops by $1$**.

For example, $f(x) = x^4$ has $n = 4$, so $f'(x) = 4x^{4-1} = 4x^3$.

---

:: role=check kp=power-rule-derivatives id=power-rule-derivatives-lesson-check-0
? Find $f'(x)$ when $f(x) = x^5$.

**Answer:** 5x^4

**Solution:**
**Step:** The power rule says that if $f(x) = x^n$ then $f'(x) = n\,x^{n-1}$: the exponent comes down as a factor and the exponent drops by $1$. Here the exponent is $n = 5$.
**Step:** Bring the $5$ down and lower the exponent to $5 - 1 = 4$, which gives $f'(x) = 5x^4$.

---

## Example: a whole-number power
:: role=example kp=power-rule-derivatives id=power-rule-derivatives-sec1

Find $f'(x)$ when $f(x) = x^9$.

**Step 1: recall the rule.** For $f(x) = x^n$, the power rule gives $f'(x) = n\,x^{n-1}$. The cue is that the function is a single power of $x$.

**Step 2: read off $n$.** The exponent of $x^9$ is $n = 9$, so $n - 1 = 8$.

**Step 3: substitute.** The $9$ comes down as a factor and the exponent becomes $8$:
$$f'(x) = 9x^{8}.$$

**Step 4: sanity check.** The exponent dropped by exactly $1$, and the factor in front is the old exponent. If either of those is missing, the answer is wrong.

---

:: role=check kp=power-rule-derivatives id=power-rule-derivatives-lesson-check-1
? Find $f'(x)$ when $f(x) = x^{11}$.

**Answer:** 11x^{10}

**Solution:**
**Step:** The power rule: $f(x) = x^n$ has $f'(x) = n\,x^{n-1}$. The exponent is $n = 11$, so the new exponent is $11 - 1 = 10$.
**Step:** Put the $11$ in front: $f'(x) = 11x^{10}$.

---

:: role=check kp=power-rule-derivatives id=power-rule-derivatives-lesson-check-1b
? Find $f'(x)$ when $f(x) = x^{20}$.

**Answer:** 20x^{19}

**Solution:**
**Step:** Recall $\dfrac{d}{dx}\left(x^n\right) = n\,x^{n-1}$, which works for any exponent $n$ however large. Here $n = 20$.
**Step:** The exponent comes down in front and drops by $1$, so the derivative is $20x^{19}$.

---

## Negative powers
:: role=tutorial kp=power-rule-derivatives

The power rule is not limited to positive exponents. A negative exponent is another way to write a reciprocal:

$$\frac{1}{x^k} = x^{-k}.$$

So to differentiate a fraction such as $\dfrac{1}{x^3}$, first **rewrite it as a power**, $x^{-3}$, and then apply the rule with $n = -3$.

Take care with the arithmetic: lowering a negative exponent by $1$ makes it **more negative**, because $-3 - 1 = -4$, not $-2$.

---

## Example: a reciprocal power
:: role=example kp=power-rule-derivatives id=power-rule-derivatives-sec2

Find the derivative of $f(x) = \dfrac{1}{x^4}$.

**Step 1: recall the rule.** $\dfrac{d}{dx}\left(x^n\right) = n\,x^{n-1}$ for any exponent $n$. The rule needs $x$ raised to a power, and the function is a fraction, so we rewrite it first.

**Step 2: rewrite as a power.** $\dfrac{1}{x^4} = x^{-4}$, so $n = -4$.

**Step 3: apply the rule.** The $-4$ comes down and the exponent becomes $-4 - 1 = -5$:
$$f'(x) = -4x^{-5}.$$

**Step 4: tidy up.** A negative exponent can go back under a fraction:
$$f'(x) = -\frac{4}{x^5}.$$

**Step 5: sanity check.** $\dfrac{1}{x^4}$ gets smaller as $x$ grows, so it is decreasing for $x > 0$. The derivative is negative there, as it should be.

---

:: role=check kp=power-rule-derivatives id=power-rule-derivatives-lesson-check-2
? Find the derivative of $f(x) = \dfrac{1}{x^7}$.

**Answer:** -\frac{7}{x^8}

**Solution:**
**Step:** The power rule needs a power of $x$, so rewrite the reciprocal first: $\dfrac{1}{x^7} = x^{-7}$, which has $n = -7$.
**Step:** Apply $\dfrac{d}{dx}\left(x^n\right) = n\,x^{n-1}$: the exponent becomes $-7 - 1 = -8$, so $f'(x) = -7x^{-8} = -\dfrac{7}{x^8}$.

---

:: role=check kp=power-rule-derivatives id=power-rule-derivatives-lesson-check-2b
? Find the derivative of $f(x) = \dfrac{1}{x^{10}}$.

**Answer:** -\frac{10}{x^{11}}

**Solution:**
**Step:** Write the function as a power, $\dfrac{1}{x^{10}} = x^{-10}$, so that the rule $\dfrac{d}{dx}\left(x^n\right) = n\,x^{n-1}$ applies with $n = -10$.
**Step:** The new exponent is $-10 - 1 = -11$, so $f'(x) = -10x^{-11} = -\dfrac{10}{x^{11}}$. Lowering a negative exponent by $1$ makes it more negative.

---

## The differential operator and roots
:: role=tutorial kp=power-rule-derivatives

Besides $f'(x)$, there is another way to write a derivative: $\dfrac{dy}{dx}$ for $y = f(x)$, or $\dfrac{d}{dx}(\cdots)$, which means "differentiate whatever is in the brackets with respect to $x$". In this notation the power rule reads

$$\frac{d}{dx}\left(x^n\right) = n\,x^{n-1}.$$

The rule also works when $n$ is a **fraction**. A root is a fractional power, so rewrite it first:

$$\sqrt{x} = x^{1/2}, \qquad \sqrt[m]{x^k} = x^{k/m}.$$

When you lower a fractional exponent by $1$, subtract with a common denominator, for example $\dfrac12 - 1 = -\dfrac12$.

---

## Example: a root
:: role=example kp=power-rule-derivatives id=power-rule-derivatives-sec3

Find $\dfrac{dy}{dx}$ when $y = \sqrt[3]{x^2}$.

**Step 1: recall the rule.** $\dfrac{d}{dx}\left(x^n\right) = n\,x^{n-1}$ holds for fractional $n$ too. The function is a root, so we first turn it into a power.

**Step 2: rewrite the root.** Using $\sqrt[m]{x^k} = x^{k/m}$, we get $y = x^{2/3}$, so $n = \dfrac23$.

**Step 3: apply the rule.** The $\dfrac23$ comes down, and the exponent becomes $\dfrac23 - 1 = -\dfrac13$:
$$\frac{dy}{dx} = \frac23\,x^{-1/3}.$$

**Step 4: tidy up.** A negative exponent goes under a fraction, and $x^{1/3}$ is a cube root:
$$\frac{dy}{dx} = \frac{2}{3\sqrt[3]{x}}.$$

**Step 5: sanity check.** The exponent $-\dfrac13$ is the old exponent $\dfrac23$ minus $1$, and the factor in front is the old exponent, which is the same pattern as for whole numbers.

---

:: role=check kp=power-rule-derivatives id=power-rule-derivatives-lesson-check-3
? Find $\dfrac{dy}{dx}$ when $y = \sqrt[5]{x^2}$.

**Answer:** \frac{2}{5}x^{-3/5}

**Solution:**
**Step:** Roots must become powers before the rule can be used: $\sqrt[m]{x^k} = x^{k/m}$, so $y = x^{2/5}$ and $n = \dfrac25$.
**Step:** Apply $\dfrac{d}{dx}\left(x^n\right) = n\,x^{n-1}$. The new exponent is $\dfrac25 - 1 = -\dfrac35$, so $\dfrac{dy}{dx} = \dfrac25\,x^{-3/5}$.

---

:: role=check kp=power-rule-derivatives id=power-rule-derivatives-lesson-check-3b
? Find $\dfrac{dy}{dx}$ when $y = \sqrt{x^5}$.

**Answer:** \frac{5}{2}x^{3/2}

**Solution:**
**Step:** Rewrite the root as a power first. $\sqrt{x^5} = x^{5/2}$, so the exponent is $n = \dfrac52$ in the rule $\dfrac{d}{dx}\left(x^n\right) = n\,x^{n-1}$.
**Step:** The new exponent is $\dfrac52 - 1 = \dfrac32$, so $\dfrac{dy}{dx} = \dfrac52\,x^{3/2}$. Note that this time the exponent stays positive.

---

## Constants, constant multiples and sums
:: role=tutorial kp=power-rule-derivatives

A **constant** function $f(x) = k$ is a horizontal line. A horizontal line never rises or falls, so its slope is $0$ everywhere:

$$\frac{d}{dx}(k) = 0.$$

The power rule agrees. Write $k = k\,x^0$. Then the exponent $0$ comes down as a factor and multiplies everything by $0$.

Notice that $\sqrt{2}$, $\dfrac12$ and $\pi$ are all just numbers, so they are constants too. They have no $x$ in them, so their derivative is $0$.

---

## Example: a constant
:: role=example kp=power-rule-derivatives id=power-rule-derivatives-sec4

Find $f'(x)$ when $f(x) = 17$.

**Step 1: recall the fact.** The derivative of a constant function is $0$, since its graph is a horizontal line with slope $0$.

**Step 2: spot the cue.** There is no $x$ in $17$, so $f$ is constant, and the power rule is not even needed.

**Step 3: conclude.** $f'(x) = 0$.

**Step 4: sanity check.** With the power rule, $17 = 17x^0$ gives $0\cdot 17x^{-1} = 0$. The two routes agree.

---

:: role=check kp=power-rule-derivatives id=power-rule-derivatives-lesson-check-4
? Find $f'(x)$ when $f(x) = \sqrt{7}$.

**Answer:** 0

**Solution:**
**Step:** The derivative of a constant function is $0$. $\sqrt{7}$ is a fixed number with no $x$ in it, so $f(x) = \sqrt{7}$ is a horizontal line.
**Step:** A horizontal line has slope $0$ everywhere, so $f'(x) = 0$. The root does not make it a power of $x$: it is a number, not an expression in $x$.

---

:: role=check kp=power-rule-derivatives id=power-rule-derivatives-lesson-check-4b
? Find $f'(x)$ when $f(x) = \dfrac{3}{8}$.

**Answer:** 0

**Solution:**
**Step:** A function with no $x$ in it is constant, and $\dfrac{d}{dx}(k) = 0$ for every constant $k$.
**Step:** Here $k = \dfrac38$, so $f'(x) = 0$. The graph is a horizontal line at height $\dfrac38$.

---

## Sums and constant multiples
:: role=tutorial kp=power-rule-derivatives

Most functions are built from several powers. Two rules let us differentiate them one piece at a time:

$$\frac{d}{dx}\bigl(c\,f(x)\bigr) = c\,f'(x), \qquad \frac{d}{dx}\bigl(f(x) + g(x)\bigr) = f'(x) + g'(x).$$

The first says a constant factor just waits outside: differentiate the rest, then multiply. The second says to differentiate each term separately. Subtraction works the same way, and a constant term simply disappears.

---

## Example: a polynomial
:: role=example kp=power-rule-derivatives id=power-rule-derivatives-sec5

Find $f'(x)$ when $f(x) = 6x^3 - 4x + 10$.

**Step 1: recall the rules.** The derivative of a sum is the sum of the derivatives, a constant factor stays in front, $\dfrac{d}{dx}\left(x^n\right) = n\,x^{n-1}$, and $\dfrac{d}{dx}(k) = 0$.

**Step 2: split into terms.** There are three terms: $6x^3$, $-4x$ and $10$.

**Step 3: differentiate each term.**
$$\frac{d}{dx}\left(6x^3\right) = 6\cdot 3x^2 = 18x^2, \qquad \frac{d}{dx}(-4x) = -4\cdot 1 = -4, \qquad \frac{d}{dx}(10) = 0.$$
For $-4x$, remember that $x = x^1$, so the derivative of $x$ is $1\cdot x^0 = 1$.

**Step 4: add the pieces.**
$$f'(x) = 18x^2 - 4.$$

---

:: role=check kp=power-rule-derivatives id=power-rule-derivatives-lesson-check-5
? Find $f'(x)$ when $f(x) = 5x^4 + 2x^2 - 9$.

**Answer:** 20x^3+4x

**Solution:**
**Step:** Differentiate term by term, keeping the constant factors in front: $\dfrac{d}{dx}\left(5x^4\right) = 5\cdot 4x^3 = 20x^3$ and $\dfrac{d}{dx}\left(2x^2\right) = 2\cdot 2x = 4x$.
**Step:** The constant $-9$ has derivative $0$. Adding the pieces gives $f'(x) = 20x^3 + 4x$.

---

:: role=check kp=power-rule-derivatives id=power-rule-derivatives-lesson-check-5b
? Find $f'(x)$ when $f(x) = 3x^5 - 7x + 1$.

**Answer:** 15x^4-7

**Solution:**
**Step:** Use the power rule on each term and keep the constant factors: $\dfrac{d}{dx}\left(3x^5\right) = 3\cdot 5x^4 = 15x^4$.
**Step:** $\dfrac{d}{dx}(-7x) = -7$, since $x = x^1$ has derivative $1$, and the constant $1$ has derivative $0$. So $f'(x) = 15x^4 - 7$.

---

# Lesson: recap
:: id=power-rule-derivatives-recap minutes=4 title="The power rule for derivatives: recap"

## Differentiating powers
:: role=tutorial kp=power-rule-derivatives

For any exponent $n$,
$$\frac{d}{dx}\left(x^n\right) = n\,x^{n-1}:$$
the exponent comes down as a factor, and the exponent drops by $1$. Rewrite reciprocals as $x^{-k}$ and roots as $x^{k/m}$ first. A constant has derivative $0$. A constant factor stays in front, and a sum is differentiated term by term.

**Example.** Differentiate $y = \dfrac{1}{\sqrt{x}} + 3x^2$. Rewrite the first term as $x^{-1/2}$, then
$$\frac{dy}{dx} = -\frac12 x^{-3/2} + 6x = -\frac{1}{2x^{3/2}} + 6x.$$
