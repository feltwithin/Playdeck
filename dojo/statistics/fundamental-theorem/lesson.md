---
topic: fundamental-theorem
title: The fundamental theorem of calculus
order: 225
kps:
  - key: fundamental-theorem
    title: "Definite integrals of powers: antiderivative at the top limit minus antiderivative at the bottom limit"
    prerequisites: [integral-sum-rule/integral-sum-rule]
---

# Lesson: full
:: id=fundamental-theorem-lesson minutes=15 title="The fundamental theorem of calculus"

## From area to antiderivatives
:: role=tutorial kp=fundamental-theorem

A **definite integral** has two numbers attached, the limits. For example,

$$\int_1^3 x^2\,dx$$

is the **signed area** between the curve $y = x^2$, the $x$-axis and the vertical lines $x = 1$ and $x = 3$. Area above the $x$-axis counts as positive and area below it counts as negative.

Adding up thin strips would be slow. The **fundamental theorem of calculus** replaces that work with an antiderivative. If $f$ is continuous on $[a, b]$ and $F$ is any function with $F'(x) = f(x)$, then

$$\int_a^b f(x)\,dx = F(b) - F(a).$$

Here $a$ is the **lower limit** and $b$ is the **upper limit**. The method has three steps:

1. Find an antiderivative $F$ with the power rule $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$. No $+C$ is needed: it would appear in both $F(b)$ and $F(a)$ and cancel in the subtraction.
2. Write the limits beside it: $F(x)\Big|_a^b$.
3. Substitute the upper limit, substitute the lower limit, and subtract: **top minus bottom**.

---

## Example: a power of x
:: role=example kp=fundamental-theorem id=fundamental-theorem-sec1

Evaluate $\displaystyle\int_1^3 x^3\,dx$.

**Step 1: recall the theorem.** If $F' = f$, then $\int_a^b f(x)\,dx = F(b) - F(a)$, with $F(b)$ the antiderivative at the top limit and $F(a)$ at the bottom.

**Step 2: find an antiderivative.** The power rule adds $1$ to the exponent and divides by the new exponent: $F(x) = \dfrac{x^4}{4}$. We leave out $+C$, since it would cancel.

**Step 3: write the limits.**

$$\int_1^3 x^3\,dx = \frac{x^4}{4}\Bigg|_1^3.$$

**Step 4: substitute and subtract.** Top limit first, then bottom, with parentheses so no sign gets lost:

$$\frac{3^4}{4} - \frac{1^4}{4} = \frac{81}{4} - \frac14 = \frac{80}{4} = 20.$$

**Step 5: sanity check.** The curve $y = x^3$ is positive on $[1, 3]$, so the signed area must be positive, and it is. The curve climbs from $1$ to $27$ over a width of $2$, so an area of $20$ is plausible.

---

:: role=check kp=fundamental-theorem id=fundamental-theorem-lesson-check-1a
? Evaluate $\displaystyle\int_0^2 x^4\,dx$.

**Answer:** \frac{32}{5}

**Solution:**
**Step:** The fundamental theorem says $\int_a^b f(x)\,dx = F(b) - F(a)$ where $F' = f$. By the power rule, $F(x) = \dfrac{x^5}{5}$ is an antiderivative of $x^4$.
**Step:** Substitute the top limit and subtract the bottom one: $\dfrac{2^5}{5} - \dfrac{0^5}{5} = \dfrac{32}{5} - 0 = \dfrac{32}{5}$.

---

:: role=check kp=fundamental-theorem id=fundamental-theorem-lesson-check-1b
? Evaluate $\displaystyle\int_{-1}^{2} x^2\,dx$.

**Answer:** 3

**Solution:**
**Step:** The theorem gives $\int_a^b f(x)\,dx = F(b) - F(a)$. Here $F(x) = \dfrac{x^3}{3}$, since the power rule turns $x^2$ into $\dfrac{x^3}{3}$.
**Step:** The lower limit is negative, so use parentheses: $F(2) - F(-1) = \dfrac{8}{3} - \dfrac{(-1)^3}{3} = \dfrac83 + \dfrac13 = \dfrac93 = 3$. The minus sign of the subtraction and the minus sign of $(-1)^3$ combine into a plus.

---

## Reciprocal powers
:: role=tutorial kp=fundamental-theorem

The power rule only works on a power of $x$, so rewrite a reciprocal as a negative exponent before integrating:

$$\frac{1}{x^4} = x^{-4}, \qquad \int x^{-4}\,dx = \frac{x^{-3}}{-3} = -\frac{1}{3x^3}.$$

The theorem is unchanged: substitute the limits into $F$ and subtract. Two cautions:

- Negative exponents carry a minus sign into $F$, so the signs need care when you subtract.
- The limits must stay away from $x = 0$, where $\dfrac1{x^n}$ blows up. An interval such as $[1, 3]$ or $[\tfrac12, 1]$ is fine.

---

## Example: a reciprocal power
:: role=example kp=fundamental-theorem id=fundamental-theorem-sec2

Evaluate $\displaystyle\int_1^3 \frac{1}{x^4}\,dx$.

**Step 1: recall the theorem.** $\int_a^b f(x)\,dx = F(b) - F(a)$ for any antiderivative $F$ of $f$, and the power rule is $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$ for $n \ne -1$.

**Step 2: rewrite as a power.** $\dfrac1{x^4} = x^{-4}$, so the integral is $\displaystyle\int_1^3 x^{-4}\,dx$.

**Step 3: find the antiderivative.** The new exponent is $-4 + 1 = -3$, and we divide by it:

$$F(x) = \frac{x^{-3}}{-3} = -\frac{1}{3x^3}.$$

**Step 4: substitute the limits and subtract.**

$$\int_1^3 x^{-4}\,dx = \left(-\frac{1}{3\cdot 3^3}\right) - \left(-\frac{1}{3\cdot 1^3}\right) = -\frac{1}{81} + \frac13.$$

**Step 5: combine the fractions.** $\dfrac13 = \dfrac{27}{81}$, so the answer is $\dfrac{27}{81} - \dfrac{1}{81} = \dfrac{26}{81}$.

**Step 6: sanity check.** On $[1, 3]$ the curve $y = x^{-4}$ is positive, so the area is positive. It starts at height $1$ but falls to about $0.01$, so an area well below $1$ makes sense.

---

:: role=check kp=fundamental-theorem id=fundamental-theorem-lesson-check-2a
? Evaluate $\displaystyle\int_1^2 \frac{1}{x^2}\,dx$.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** Rewrite $\dfrac1{x^2} = x^{-2}$. The power rule gives $F(x) = \dfrac{x^{-1}}{-1} = -\dfrac1x$, and the theorem says the integral is $F(2) - F(1)$.
**Step:** $F(2) - F(1) = -\dfrac12 - (-1) = -\dfrac12 + 1 = \dfrac12$.

---

:: role=check kp=fundamental-theorem id=fundamental-theorem-lesson-check-2b
? Evaluate $\displaystyle\int_{1/2}^{1} \frac{1}{x^2}\,dx$.

**Answer:** 1

**Solution:**
**Step:** As before, $\dfrac1{x^2} = x^{-2}$ has antiderivative $F(x) = -\dfrac1x$, and the integral is $F(b) - F(a)$ with $b = 1$ and $a = \dfrac12$.
**Step:** $F(1) = -1$ and $F\!\left(\tfrac12\right) = -2$, so $F(1) - F\!\left(\tfrac12\right) = -1 - (-2) = 1$. The lower limit is a fraction, so $\dfrac1{1/2} = 2$.

---

## Roots
:: role=tutorial kp=fundamental-theorem

Roots are powers with fractional exponents:

$$\sqrt{x} = x^{1/2}, \qquad \sqrt[4]{x} = x^{1/4}, \qquad \sqrt[3]{x^2} = x^{2/3}.$$

Integrate them with the same power rule. Dividing by a fraction means multiplying by its flip, so $\dfrac{x^{3/2}}{3/2} = \dfrac23 x^{3/2}$. When you substitute a limit, evaluate the power in two stages: take the root first, then raise to the numerator. For instance $4^{3/2} = (\sqrt4)^3 = 8$. Choosing limits that are perfect powers keeps the arithmetic clean.

---

## Example: a root
:: role=example kp=fundamental-theorem id=fundamental-theorem-sec3

Evaluate $\displaystyle\int_0^{16} \sqrt[4]{x}\,dx$.

**Step 1: recall the theorem and the rule.** $\int_a^b f(x)\,dx = F(b) - F(a)$, and $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$, which also holds for fractional $n$.

**Step 2: rewrite the root as a power.** $\sqrt[4]{x} = x^{1/4}$.

**Step 3: find the antiderivative.** The new exponent is $\dfrac14 + 1 = \dfrac54$. Dividing by $\dfrac54$ multiplies by $\dfrac45$:

$$F(x) = \frac{x^{5/4}}{5/4} = \frac45\,x^{5/4}.$$

**Step 4: substitute the limits.** $16^{5/4} = (\sqrt[4]{16})^5 = 2^5 = 32$, and $0^{5/4} = 0$. So

$$\frac45\cdot 32 - \frac45\cdot 0 = \frac{128}{5}.$$

**Step 5: sanity check.** The area is positive because $\sqrt[4]{x} \ge 0$. The curve rises from $0$ to $2$ across a width of $16$, and it is concave, so the area sits between $16$ and $32$. The answer $25.6$ does.

---

:: role=check kp=fundamental-theorem id=fundamental-theorem-lesson-check-3a
? Evaluate $\displaystyle\int_0^{25} \sqrt{x}\,dx$.

**Answer:** \frac{250}{3}

**Solution:**
**Step:** Write $\sqrt{x} = x^{1/2}$. The power rule gives $F(x) = \dfrac{x^{3/2}}{3/2} = \dfrac23 x^{3/2}$, and the theorem says the integral is $F(25) - F(0)$.
**Step:** $25^{3/2} = (\sqrt{25})^3 = 125$, so $F(25) = \dfrac23\cdot125 = \dfrac{250}{3}$ and $F(0) = 0$. The integral is $\dfrac{250}{3}$.

---

:: role=check kp=fundamental-theorem id=fundamental-theorem-lesson-check-3b
? Evaluate $\displaystyle\int_1^9 \sqrt{x}\,dx$.

**Answer:** \frac{52}{3}

**Solution:**
**Step:** The antiderivative of $x^{1/2}$ is $F(x) = \dfrac23 x^{3/2}$, and the integral is $F(9) - F(1)$ by the fundamental theorem.
**Step:** $9^{3/2} = 27$ and $1^{3/2} = 1$, so $F(9) - F(1) = \dfrac23(27 - 1) = \dfrac23\cdot 26 = \dfrac{52}{3}$. The lower limit is $1$, not $0$, so $F(1)$ does not vanish.

---

# Lesson: recap
:: id=fundamental-theorem-recap minutes=3 title="Recap: the fundamental theorem of calculus"

## Evaluating a definite integral
:: role=tutorial kp=fundamental-theorem

- The theorem: if $F' = f$, then $\displaystyle\int_a^b f(x)\,dx = F(b) - F(a)$. It is the signed area under $f$ from $a$ to $b$.
- Method: antiderivative by the power rule (no $+C$), write the limits as $F(x)\Big|_a^b$, then **top minus bottom**.
- Rewrite reciprocals and roots as powers first: $\dfrac1{x^3} = x^{-3}$, $\sqrt[3]{x} = x^{1/3}$.
- Put parentheses around each substituted limit, especially a negative one, so no sign is lost.

Example: $\displaystyle\int_1^4 \frac{1}{\sqrt{x}}\,dx = 2\sqrt{x}\Big|_1^4 = 2\cdot 2 - 2\cdot 1 = 2.$
