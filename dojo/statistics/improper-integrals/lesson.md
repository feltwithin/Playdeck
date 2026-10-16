---
topic: improper-integrals
title: Improper integrals
order: 232
kps:
  - key: improper-integrals
    title: "Improper integrals as limits: convergent and divergent"
    prerequisites: [fundamental-theorem]
---

# Lesson: full
:: id=improper-integrals-lesson minutes=18 title="Improper integrals"

## Integrating all the way to infinity
:: role=tutorial kp=improper-integrals

An **improper integral** is a definite integral where at least one limit of integration is infinite. For example

$$\int_1^\infty \dfrac{4}{x^3}\,dx$$

asks for the area under $y = \dfrac4{x^3}$ to the right of $x = 1$, a region that never stops. Strangely, that area can still be a finite number, because the curve sinks toward the $x$-axis fast enough.

![The region under y = 4/x^3 to the right of x = 1: it stretches forever to the right but thins out toward the x-axis](https://posh-nightingale-269.convex.site/dojo/figures/6fd3650d74935ba1.svg)

We cannot plug $\infty$ into an antiderivative, because $\infty$ is not a number. Instead we stop at a finite number $a$, integrate as usual, and then let $a$ grow without bound:

$$\int_1^\infty f(x)\,dx = \lim_{a\to\infty}\int_1^a f(x)\,dx.$$

Here, with $f(x) = 4x^{-3}$ and the antiderivative $-2x^{-2}$:

$$\lim_{a\to\infty}\left[-\dfrac{2}{x^{2}}\right]_1^a = \lim_{a\to\infty}\left(-\dfrac{2}{a^{2}} + 2\right) = 0 + 2 = 2.$$

The only new move is the last one. In the fundamental theorem, the antiderivative at the upper limit is a number. Here it is a **limit**, and for a power of $a$ with a negative exponent, such as $\dfrac1{a^2}$, that limit is $0$.

---

## Example: an unbounded upper limit
:: role=example kp=improper-integrals id=improper-integrals-sec1

Calculate $\displaystyle\int_3^\infty \dfrac{18}{t^4}\,dt$.

**Step 1: replace the infinity by a letter.** The upper limit is unbounded, so we write

$$\int_3^\infty \dfrac{18}{t^4}\,dt = \lim_{a\to\infty}\int_3^a \dfrac{18}{t^4}\,dt.$$

**Step 2: integrate as usual.** Write the integrand as a power, $18t^{-4}$. The power rule raises the exponent by one and divides by the new exponent, so the antiderivative is $18\cdot\dfrac{t^{-3}}{-3} = -6t^{-3}$:

$$\lim_{a\to\infty}\left[-\dfrac{6}{t^{3}}\right]_3^a.$$

**Step 3: substitute the limits.** Upper limit minus lower limit:

$$\lim_{a\to\infty}\left(-\dfrac{6}{a^{3}} + \dfrac{6}{3^{3}}\right) = \lim_{a\to\infty}\left(\dfrac{2}{9} - \dfrac{6}{a^{3}}\right).$$

**Step 4: take the limit.** As $a$ grows, $\dfrac{6}{a^3}$ shrinks to $0$, so what remains is $\dfrac29$.

$$\int_3^\infty \dfrac{18}{t^4}\,dt = \dfrac29.$$

**Step 5: sanity check.** The integrand is positive, so the area must be positive. The answer $\tfrac29$ is.

---

:: role=check kp=improper-integrals id=improper-integrals-lesson-check-1a
? $\displaystyle\int_1^\infty \dfrac{5}{x^6}\,dx = A$. Find $A$.

**Answer:** 1

**Solution:**
**Step:** Write $\displaystyle\int_1^\infty \dfrac{5}{x^6}\,dx = \lim_{a\to\infty}\int_1^a 5x^{-6}\,dx$. The antiderivative of $5x^{-6}$ is $5\cdot\dfrac{x^{-5}}{-5} = -x^{-5}$.
**Step:** Then $\lim_{a\to\infty}\left(-\dfrac1{a^5} + \dfrac1{1^5}\right) = 0 + 1 = 1$, so $A = 1$.

---

:: role=check kp=improper-integrals id=improper-integrals-lesson-check-1b
? $\displaystyle\int_9^\infty \dfrac{3}{x^{3/2}}\,dx = A$. Find $A$.

**Answer:** 2

**Solution:**
**Step:** Write the integrand as $3x^{-3/2}$. Raise the exponent by one: $-\tfrac32 + 1 = -\tfrac12$, then divide by it. The antiderivative is $3\cdot\dfrac{x^{-1/2}}{-1/2} = -6x^{-1/2}$.
**Step:** $\lim_{a\to\infty}\left(-\dfrac{6}{\sqrt a} + \dfrac{6}{\sqrt9}\right) = 0 + 2 = 2$, so $A = 2$.

---

## A shifted variable: change the limits too
:: role=tutorial kp=improper-integrals

Often the integrand is a power of a *shifted* variable, like $\dfrac1{(x+1)^2}$. We handle it with a **substitution**: let $u$ be the inside expression, so the integral looks like a plain power.

Two things change when we substitute in a definite integral:

- $dx$ is replaced using $\dfrac{du}{dx}$.
- **The limits are converted to $u$-values.** Plug each limit into the rule for $u$. If $x\to\infty$, then $u\to\infty$ too (for a rule like $u = x + 1$ or $u = 2x + 1$), so an infinite limit stays infinite.

A table keeps this tidy, for example with $u = 2x + 1$:

| $x$ | $0$ | $\infty$ |
|---|---|---|
| $u$ | $1$ | $\infty$ |

Once everything is in $u$, we finish with the same limit procedure as before. We never go back to $x$, because the limits are already in $u$.

---

## Example: an unbounded upper limit with a substitution
:: role=example kp=improper-integrals id=improper-integrals-sec2

Calculate $\displaystyle\int_0^\infty \dfrac{12}{(2x+1)^3}\,dx$.

**Step 1: choose $u$.** The inside expression is $2x + 1$, so let $u = 2x + 1$. Then $\dfrac{du}{dx} = 2$, which gives $dx = \dfrac12\,du$.

**Step 2: convert the limits.** At $x = 0$, $u = 1$. As $x\to\infty$, $u\to\infty$.

| $x$ | $0$ | $\infty$ |
|---|---|---|
| $u$ | $1$ | $\infty$ |

**Step 3: rewrite the integral in $u$.** The constants $12$ and $\tfrac12$ combine into $6$:

$$\int_0^\infty \dfrac{12}{(2x+1)^3}\,dx = \int_1^\infty \dfrac{12}{u^3}\cdot\dfrac12\,du = 6\int_1^\infty u^{-3}\,du.$$

**Step 4: take the limit.** Replace $\infty$ by $a$ and integrate. The antiderivative of $u^{-3}$ is $\dfrac{u^{-2}}{-2}$:

$$6\lim_{a\to\infty}\left[-\dfrac{1}{2u^{2}}\right]_1^a = 6\lim_{a\to\infty}\left(-\dfrac{1}{2a^{2}} + \dfrac12\right) = 6\cdot\dfrac12 = 3.$$

**Step 5: check.** The integrand is positive on $[0, \infty)$, so a positive answer is right. Also, at $x = 0$ the integrand is $12$ and it falls off quickly, so an area of $3$ is believable.

---

:: role=check kp=improper-integrals id=improper-integrals-lesson-check-2a
? $\displaystyle\int_0^\infty \dfrac{1}{(x+5)^2}\,dx = A$. Find $A$.

**Answer:** \frac{1}{5}

**Solution:**
**Step:** Let $u = x + 5$, so $du = dx$. The limits become $x = 0 \to u = 5$ and $x\to\infty \to u\to\infty$, so the integral is $\displaystyle\int_5^\infty u^{-2}\,du$.
**Step:** $\lim_{a\to\infty}\left[-\dfrac1u\right]_5^a = \lim_{a\to\infty}\left(-\dfrac1a + \dfrac15\right) = \dfrac15$, so $A = \dfrac15$.

---

:: role=check kp=improper-integrals id=improper-integrals-lesson-check-2b
? $\displaystyle\int_1^\infty \dfrac{4}{(2x-1)^2}\,dx = A$. Find $A$.

**Answer:** 2

**Solution:**
**Step:** Let $u = 2x - 1$. Then $du = 2\,dx$, so $dx = \dfrac12\,du$. At $x = 1$, $u = 1$, and as $x\to\infty$, $u\to\infty$.
**Step:** The integral becomes $\displaystyle 4\cdot\dfrac12\int_1^\infty u^{-2}\,du = 2\lim_{a\to\infty}\left[-\dfrac1u\right]_1^a = 2\,(0 + 1) = 2$, so $A = 2$.

---

## The unbounded end can be the lower one
:: role=tutorial kp=improper-integrals

When the **lower** limit is $-\infty$, we mirror the idea: stop at a finite $a$ on the left, integrate from $a$ to the upper limit, and let $a\to-\infty$:

$$\int_{-\infty}^{b} f(x)\,dx = \lim_{a\to-\infty}\int_{a}^{b} f(x)\,dx.$$

The variable still goes to infinity in the same way, only to the left. A negative power of a huge negative number is still tiny: $\dfrac1a\to0$ as $a\to-\infty$ too. Substitution works the same way: $x\to-\infty$ gives $u\to-\infty$ for a rule such as $u = x - 5$.

---

## Example: an unbounded lower limit
:: role=example kp=improper-integrals id=improper-integrals-sec3

Calculate $\displaystyle\int_{-\infty}^{2} \dfrac{3}{(x-5)^2}\,dx$.

**Step 1: spot the unbounded end.** This time it is the lower limit that is $-\infty$.

**Step 2: substitute.** The inside expression is $x - 5$, so let $u = x - 5$. Then $du = dx$. At $x = 2$, $u = -3$, and as $x\to-\infty$, $u\to-\infty$.

| $x$ | $-\infty$ | $2$ |
|---|---|---|
| $u$ | $-\infty$ | $-3$ |

$$\int_{-\infty}^{2} \dfrac{3}{(x-5)^2}\,dx = 3\int_{-\infty}^{-3} u^{-2}\,du.$$

**Step 3: put a letter on the unbounded end and integrate.**

$$3\lim_{a\to-\infty}\int_a^{-3} u^{-2}\,du = 3\lim_{a\to-\infty}\left[-\dfrac1u\right]_a^{-3}.$$

**Step 4: substitute the limits.** Upper minus lower:

$$3\lim_{a\to-\infty}\left(-\dfrac{1}{-3} + \dfrac1a\right) = 3\lim_{a\to-\infty}\left(\dfrac13 + \dfrac1a\right).$$

**Step 5: take the limit.** $\dfrac1a\to0$ as $a\to-\infty$, so the value is $3\cdot\dfrac13 = 1$.

**Step 6: check.** The integrand $\dfrac{3}{(x-5)^2}$ is a positive number divided by a square, so it is positive everywhere, and the area $1$ is positive.

---

:: role=check kp=improper-integrals id=improper-integrals-lesson-check-3a
? $\displaystyle\int_{-\infty}^{-2} \dfrac{8}{x^3}\,dx = A$. Find $A$.

**Answer:** -1

**Solution:**
**Step:** Write $\displaystyle\lim_{a\to-\infty}\int_a^{-2} 8x^{-3}\,dx$. The antiderivative of $8x^{-3}$ is $8\cdot\dfrac{x^{-2}}{-2} = -\dfrac{4}{x^2}$.
**Step:** Upper minus lower: $\lim_{a\to-\infty}\left(-\dfrac{4}{(-2)^2} + \dfrac{4}{a^2}\right) = -1 + 0 = -1$, so $A = -1$. The answer is negative because $\dfrac8{x^3}$ is negative for $x<0$.

---

:: role=check kp=improper-integrals id=improper-integrals-lesson-check-3b
? $\displaystyle\int_{-\infty}^{-3} \dfrac{1}{(x+1)^2}\,dx = A$. Find $A$.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** Let $u = x + 1$, so $du = dx$. At $x = -3$, $u = -2$, and as $x\to-\infty$, $u\to-\infty$. The integral is $\displaystyle\int_{-\infty}^{-2} u^{-2}\,du$.
**Step:** $\lim_{a\to-\infty}\left[-\dfrac1u\right]_a^{-2} = \lim_{a\to-\infty}\left(\dfrac12 + \dfrac1a\right) = \dfrac12$, so $A = \dfrac12$.

---

## When the limit does not settle: divergence
:: role=tutorial kp=improper-integrals

Every improper integral ends in a limit, and a limit has two possible fates:

- If the limit is a **finite number**, the integral is **convergent** and that number is its value. All the examples so far were convergent.
- If the limit is **infinite** or **does not exist**, the integral is **divergent**. The area under the curve is unbounded, and no number is assigned to it.

Take $\displaystyle\int_1^\infty \dfrac1x\,dx$. The antiderivative of $\dfrac1x$ is $\ln|x|$, so

$$\lim_{a\to\infty}\Big[\ln|x|\Big]_1^a = \lim_{a\to\infty}\left(\ln a - \ln 1\right) = \lim_{a\to\infty}\ln a = \infty.$$

The logarithm keeps growing, slowly but without a ceiling, so this integral **diverges**.

Compare with $\displaystyle\int_1^\infty \dfrac{1}{x^2}\,dx = 1$. Both curves sink toward the axis, but $\dfrac1x$ sinks too slowly: the area under it never settles. A useful rule for $\displaystyle\int_1^\infty \dfrac{1}{x^{p}}\,dx$: it converges when $p>1$ and diverges when $p\le1$. (A power like $x^{-1/2}$ gives an antiderivative $2\sqrt x$ that grows, so $p = \tfrac12$ diverges.)

The way to decide is always the same: **do the integral with the letter $a$, then look at what the limit does.**

---

## Example: which integrals diverge?
:: role=example kp=improper-integrals id=improper-integrals-sec4

Which of these improper integrals diverge?

I. $\displaystyle\int_1^\infty \dfrac{1}{x^{2/3}}\,dx$

II. $\displaystyle\int_{-\infty}^{-1} \dfrac{1}{x}\,dx$

III. $\displaystyle\int_1^\infty \dfrac{1}{x^4}\,dx$

**Plan.** Evaluate each one with a letter and look at the limit. The ones whose limit is infinite or does not exist diverge.

**Integral I.** The antiderivative of $x^{-2/3}$ is $\dfrac{x^{1/3}}{1/3} = 3x^{1/3}$:

$$\lim_{a\to\infty}\Big[3x^{1/3}\Big]_1^a = \lim_{a\to\infty}\left(3\sqrt[3]{a} - 3\right) = \infty.$$

The cube root keeps growing, so I **diverges**.

**Integral II.** The antiderivative of $\dfrac1x$ is $\ln|x|$, and the unbounded end is the lower one:

$$\lim_{a\to-\infty}\Big[\ln|x|\Big]_a^{-1} = \lim_{a\to-\infty}\left(\ln 1 - \ln|a|\right) = \lim_{a\to-\infty}\left(-\ln|a|\right) = -\infty.$$

$|a|$ grows as $a\to-\infty$, so $-\ln|a|$ falls without bound, and II **diverges** (to $-\infty$).

**Integral III.** The antiderivative of $x^{-4}$ is $-\dfrac{1}{3x^3}$:

$$\lim_{a\to\infty}\left(-\dfrac{1}{3a^3} + \dfrac13\right) = \dfrac13.$$

The limit is a finite number, so III **converges**.

**Conclusion.** Integrals I and II diverge, and III converges.

---

:: role=check kp=improper-integrals id=improper-integrals-lesson-check-4a
? Which statement is true about $\displaystyle\int_1^\infty \dfrac{5}{x}\,dx$?

1. It converges to $5$
2. It converges to $\dfrac52$
3. It converges to $5\ln 2$
4. It diverges
5. It converges to $0$

**Correct:** 4

**Solution:**
**Step:** The antiderivative of $\dfrac5x$ is $5\ln|x|$, so the integral is $\displaystyle\lim_{a\to\infty}\Big[5\ln|x|\Big]_1^a = \lim_{a\to\infty}\,5\ln a$.
**Step:** $\ln a$ grows without bound as $a\to\infty$, so the limit is $\infty$ and the integral **diverges**. Option 4.

---

:: role=check kp=improper-integrals id=improper-integrals-lesson-check-4b
? Which of these improper integrals diverge?

I. $\displaystyle\int_1^\infty \dfrac{1}{x^{5/4}}\,dx$

II. $\displaystyle\int_1^\infty \dfrac{1}{x^{3/4}}\,dx$

1. I only
2. II only
3. Both I and II
4. Neither I nor II
5. Not enough information

**Correct:** 2

**Solution:**
**Step:** Integral I: the antiderivative of $x^{-5/4}$ is $\dfrac{x^{-1/4}}{-1/4} = -4x^{-1/4}$, so the limit is $\lim_{a\to\infty}\left(-\dfrac{4}{\sqrt[4]a} + 4\right) = 4$. It **converges**.
**Step:** Integral II: the antiderivative of $x^{-3/4}$ is $\dfrac{x^{1/4}}{1/4} = 4x^{1/4}$, so the limit is $\lim_{a\to\infty}\left(4\sqrt[4]a - 4\right) = \infty$. It **diverges**.
**Step:** Only II diverges: option 2. This matches the rule: $p = \tfrac54 > 1$ converges and $p = \tfrac34 \le 1$ diverges.

---

# Lesson: recap
:: id=improper-integrals-recap minutes=4 title="Improper integrals"

## Improper integrals in short
:: role=tutorial kp=improper-integrals

An improper integral has an infinite limit. Put a letter $a$ in place of the infinity, integrate as usual, and take the limit as $a\to\pm\infty$:

$$\int_b^\infty f\,dx = \lim_{a\to\infty}\int_b^a f\,dx,\qquad \int_{-\infty}^{b} f\,dx = \lim_{a\to-\infty}\int_a^{b} f\,dx.$$

- For a shifted variable such as $2x + 1$, substitute and **convert the limits**: an infinite limit stays infinite.
- A finite limit means **convergent** (that number is the value). An infinite limit or no limit means **divergent**.
- $\displaystyle\int_1^\infty x^{-p}\,dx$ converges exactly when $p>1$; $\dfrac1x$ gives $\ln$ and diverges.

**Fresh example.** $\displaystyle\int_0^\infty \dfrac{4}{(2x+2)^3}\,dx$. Let $u = 2x + 2$, so $dx = \dfrac12\,du$, and the limits become $2$ and $\infty$. Then

$$2\int_2^\infty u^{-3}\,du = 2\lim_{a\to\infty}\left[-\dfrac1{2u^2}\right]_2^a = 2\left(0 + \dfrac18\right) = \dfrac14.$$
