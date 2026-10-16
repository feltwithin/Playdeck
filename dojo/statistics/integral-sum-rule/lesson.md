---
topic: integral-sum-rule
title: The sum rule for integrals
order: 223
kps:
  - key: integral-sum-rule
    title: "Antiderivatives of sums and differences: the sum and constant-factor rules with powers, roots and reciprocals"
    prerequisites: [integral-constant-multiple/integral-constant-multiple]
---

# Lesson: full
:: id=integral-sum-rule-lesson minutes=15 title="The sum rule for integrals"

## Splitting an integral over a sum
:: role=tutorial kp=integral-sum-rule

Suppose we want $\displaystyle\int (x^2 + x^5)\,dx$. We know how to integrate $x^2$ and $x^5$ separately with the power rule

$$\int x^n\,dx = \frac{x^{n+1}}{n+1} + C \qquad (n \ne -1).$$

The **sum rule** says we may integrate a sum (or a difference) one term at a time:

$$\int \big(f(x) \pm g(x)\big)\,dx = \int f(x)\,dx \pm \int g(x)\,dx.$$

Each separate integral brings its own constant, $c_1$ and $c_2$. Their sum $c_1 + c_2$ is just another arbitrary constant, so we write a single $C$ at the end. Two more facts help:

- A bare constant is a power of $x$: $\displaystyle\int 1\,dx = \int x^0\,dx = x + C$.
- The rule works for any number of terms, not only two.

---

## Example: a sum of two terms
:: role=example kp=integral-sum-rule id=integral-sum-rule-sec1

Find $\displaystyle\int (x^7 + 1)\,dx$.

**Step 1: recall the rule.** The sum rule splits the integral term by term, and the power rule handles each piece:

$$\int (f + g)\,dx = \int f\,dx + \int g\,dx, \qquad \int x^n\,dx = \frac{x^{n+1}}{n+1} + C.$$

**Step 2: split the sum.** The integrand is a sum of $x^7$ and $1$, so

$$\int (x^7 + 1)\,dx = \int x^7\,dx + \int 1\,dx.$$

**Step 3: integrate each term.** For $x^7$ the power rule gives $\dfrac{x^{8}}{8}$. The constant $1$ is $x^0$, so its integral is $\dfrac{x^{1}}{1} = x$.

**Step 4: merge the constants.** Each integral carries its own constant, and $c_1 + c_2$ is one arbitrary constant $C$:

$$\int (x^7 + 1)\,dx = \frac{x^8}{8} + x + C.$$

**Step 5: check by differentiating.** The derivative of $\dfrac{x^8}{8} + x + C$ is $x^7 + 1$, the original integrand.

---

:: role=check kp=integral-sum-rule id=integral-sum-rule-lesson-check-1a
? $\displaystyle\int (x^2 + x^8)\,dx = a\,x^{3} + b\,x^{9} + C$. Find $a$ and $b$.

**Input:** $a$:
**Answer:** \frac{1}{3}
**Input:** $b$:
**Answer:** \frac{1}{9}

**Solution:**
**Step:** The sum rule lets us integrate each term on its own: $\int (x^2 + x^8)\,dx = \int x^2\,dx + \int x^8\,dx$, and the power rule is $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$.
**Step:** For $x^2$ we get $\dfrac{x^3}{3}$, so $a = \dfrac13$. For $x^8$ we get $\dfrac{x^9}{9}$, so $b = \dfrac19$.

---

:: role=check kp=integral-sum-rule id=integral-sum-rule-lesson-check-1b
? $\displaystyle\int (x^9 - 1)\,dx = a\,x^{10} + b\,x + C$. Find $a$ and $b$.

**Input:** $a$:
**Answer:** \frac{1}{10}
**Input:** $b$:
**Answer:** -1

**Solution:**
**Step:** The sum rule also covers differences: $\int (x^9 - 1)\,dx = \int x^9\,dx - \int 1\,dx$. The constant $1$ is $x^0$, so $\int 1\,dx = x$.
**Step:** The first integral is $\dfrac{x^{10}}{10}$ and the second is $x$, so $\int (x^9 - 1)\,dx = \dfrac{x^{10}}{10} - x + C$. Hence $a = \dfrac1{10}$ and $b = -1$.

---

## Terms with coefficients
:: role=tutorial kp=integral-sum-rule

Most integrands have numbers in front of the terms. The constant-factor rule pulls a number out of an integral, and together with the sum rule it gives

$$\int \big(k_1 f(x) \pm k_2 g(x)\big)\,dx = k_1 \int f(x)\,dx \pm k_2 \int g(x)\,dx.$$

So each term is integrated on its own, and its coefficient simply rides along. Always simplify the coefficient at the end: for example, $2\cdot\dfrac{x^4}{4} = \dfrac{x^4}{2}$.

---

## Example: two terms with coefficients
:: role=example kp=integral-sum-rule id=integral-sum-rule-sec2

Find $\displaystyle\int (5x^4 - 2x)\,dx$.

**Step 1: recall the rule.** With the sum and constant-factor rules, the integral splits and the coefficients come out front:

$$\int (k_1 f - k_2 g)\,dx = k_1\int f\,dx - k_2\int g\,dx.$$

**Step 2: split and pull out the coefficients.**

$$\int (5x^4 - 2x)\,dx = 5\int x^4\,dx - 2\int x\,dx.$$

**Step 3: integrate each power.** $\int x^4\,dx = \dfrac{x^5}{5}$, and $x = x^1$, so $\int x\,dx = \dfrac{x^2}{2}$.

**Step 4: multiply and simplify.**

$$5\cdot\frac{x^5}{5} - 2\cdot\frac{x^2}{2} + C = x^5 - x^2 + C.$$

**Step 5: check by differentiating.** The derivative of $x^5 - x^2$ is $5x^4 - 2x$.

---

:: role=check kp=integral-sum-rule id=integral-sum-rule-lesson-check-2a
? $\displaystyle\int (14x^6 - 4x^3)\,dx = a\,x^{7} + b\,x^{4} + C$. Find $a$ and $b$.

**Input:** $a$:
**Answer:** 2
**Input:** $b$:
**Answer:** -1

**Solution:**
**Step:** The sum and constant-factor rules give $\int (14x^6 - 4x^3)\,dx = 14\int x^6\,dx - 4\int x^3\,dx$, and each power is integrated by $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$.
**Step:** $14\cdot\dfrac{x^7}{7} = 2x^7$ and $4\cdot\dfrac{x^4}{4} = x^4$. So the integral is $2x^7 - x^4 + C$, giving $a = 2$ and $b = -1$.

---

:: role=check kp=integral-sum-rule id=integral-sum-rule-lesson-check-2b
? $\displaystyle\int (2x^5 - 9x^2)\,dx = a\,x^{6} + b\,x^{3} + C$. Find $a$ and $b$.

**Input:** $a$:
**Answer:** \frac{1}{3}
**Input:** $b$:
**Answer:** -3

**Solution:**
**Step:** Split the integral and pull out each coefficient: $\int (2x^5 - 9x^2)\,dx = 2\int x^5\,dx - 9\int x^2\,dx$.
**Step:** Integrating gives $2\cdot\dfrac{x^6}{6} - 9\cdot\dfrac{x^3}{3} = \dfrac{x^6}{3} - 3x^3$. So $a = \dfrac13$ and $b = -3$.

---

## Roots and reciprocals as powers
:: role=tutorial kp=integral-sum-rule

The power rule needs the integrand written as a power of $x$. Roots and reciprocals are powers with a fraction or a negative exponent, so rewrite them first:

$$\sqrt{x} = x^{1/2}, \qquad \sqrt[3]{x^2} = x^{2/3}, \qquad \frac{1}{x^3} = x^{-3}, \qquad \frac{1}{\sqrt{x}} = x^{-1/2}.$$

Then apply $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$ as usual: add $1$ to the exponent and divide by the new exponent. Dividing by a fraction means multiplying by its flip, so $\dfrac{x^{3/2}}{3/2} = \dfrac{2}{3}x^{3/2}$. The rule fails only at $n = -1$, that is, for $\dfrac1x$ itself, which has its own rule.

---

## Example: powers, roots and a constant
:: role=example kp=integral-sum-rule id=integral-sum-rule-sec3

Find $\displaystyle\int \big(4(\sqrt{x})^3 + 3x^2 - 7\big)\,dx$.

**Step 1: recall the rules.** Sum and constant-factor rules split the integral; the power rule integrates each power:

$$\int x^n\,dx = \frac{x^{n+1}}{n+1} \quad (n \ne -1), \qquad \int 1\,dx = x.$$

**Step 2: write every term as a power of $x$.** $(\sqrt{x})^3 = (x^{1/2})^3 = x^{3/2}$, so the integrand is $4x^{3/2} + 3x^2 - 7$.

**Step 3: split.**

$$4\int x^{3/2}\,dx + 3\int x^2\,dx - 7\int 1\,dx.$$

**Step 4: integrate each term.** For $x^{3/2}$ the new exponent is $\dfrac32 + 1 = \dfrac52$, so $\int x^{3/2}\,dx = \dfrac{x^{5/2}}{5/2} = \dfrac25 x^{5/2}$. Also $\int x^2\,dx = \dfrac{x^3}{3}$ and $\int 1\,dx = x$.

**Step 5: multiply by the coefficients and simplify.**

$$4\cdot\frac25 x^{5/2} + 3\cdot\frac{x^3}{3} - 7x + C = \frac85 x^{5/2} + x^3 - 7x + C.$$

**Step 6: check.** Differentiate $\dfrac85 x^{5/2}$: the exponent drops to $\dfrac32$ and the coefficient becomes $\dfrac85\cdot\dfrac52 = 4$. The other two terms differentiate to $3x^2$ and $-7$.

---

:: role=check kp=integral-sum-rule id=integral-sum-rule-lesson-check-3a
? $\displaystyle\int (x^2 + 6\sqrt{x})\,dx = a\,x^{3} + b\,x^{3/2} + C$. Find $a$ and $b$.

**Input:** $a$:
**Answer:** \frac{1}{3}
**Input:** $b$:
**Answer:** 4

**Solution:**
**Step:** Rewrite the root as a power, $6\sqrt{x} = 6x^{1/2}$, then split: $\int x^2\,dx + 6\int x^{1/2}\,dx$, using $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$.
**Step:** $\int x^2\,dx = \dfrac{x^3}{3}$, so $a = \dfrac13$. And $\int x^{1/2}\,dx = \dfrac{x^{3/2}}{3/2} = \dfrac23 x^{3/2}$, so the coefficient is $6\cdot\dfrac23 = 4 = b$.

---

:: role=check kp=integral-sum-rule id=integral-sum-rule-lesson-check-3b
? $\displaystyle\int \left(10x^4 + \dfrac{3}{\sqrt{x}}\right)dx = a\,x^{5} + b\,x^{1/2} + C$. Find $a$ and $b$.

**Input:** $a$:
**Answer:** 2
**Input:** $b$:
**Answer:** 6

**Solution:**
**Step:** Rewrite the reciprocal root as a power: $\dfrac{3}{\sqrt{x}} = 3x^{-1/2}$. Then split the sum and pull out the coefficients: $10\int x^4\,dx + 3\int x^{-1/2}\,dx$.
**Step:** $10\cdot\dfrac{x^5}{5} = 2x^5$, so $a = 2$. For the second term the new exponent is $-\dfrac12 + 1 = \dfrac12$, so $\int x^{-1/2}\,dx = \dfrac{x^{1/2}}{1/2} = 2x^{1/2}$, and $3\cdot 2 = 6 = b$.

---

# Lesson: recap
:: id=integral-sum-rule-recap minutes=3 title="Recap: the sum rule for integrals"

## Integrating sums and differences
:: role=tutorial kp=integral-sum-rule

- The sum rule: $\int (f \pm g)\,dx = \int f\,dx \pm \int g\,dx$. Integrate term by term, then write one constant $C$ at the end.
- With the constant-factor rule: $\int (k_1 f \pm k_2 g)\,dx = k_1\int f\,dx \pm k_2\int g\,dx$.
- Power rule for each term: $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$ for $n \ne -1$, and $\int 1\,dx = x$.
- Rewrite roots and reciprocals first: $\sqrt[3]{x} = x^{1/3}$, $\dfrac1{x^2} = x^{-2}$. Dividing by a fraction multiplies by its flip.

Example: $\displaystyle\int \left(6x^5 - \frac{4}{x^3}\right)dx = 6\cdot\frac{x^6}{6} - 4\cdot\frac{x^{-2}}{-2} + C = x^6 + \frac{2}{x^2} + C.$
