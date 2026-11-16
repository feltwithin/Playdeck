---
topic: logarithmic-differentiation
title: Logarithmic Differentiation
order: 630
kps:
  - key: logarithmic-differentiation
    title: "Differentiating big products, quotients and variable powers like x^x by taking logarithms first"
    prerequisites: [chains-inside-rules/chains-inside-rules]
---

# Lesson: full
:: id=logarithmic-differentiation-lesson minutes=14 title="Logarithmic Differentiation"

## Take logs, then differentiate
:: role=tutorial kp=logarithmic-differentiation

For a long product or quotient of powers, the Product and Quotient Rules get messy. Logarithms turn products into sums, quotients into differences and powers into coefficients, which are easy to differentiate.

**Method (logarithmic differentiation):**

1. Take $\ln$ of both sides of $y = f(x)$, and expand with the log laws.
2. Differentiate both sides with respect to $x$. On the left, the Chain Rule gives $\frac{d}{dx}\ln y = \frac{y'}{y}$.
3. Multiply both sides by $y$, and replace $y$ by the original formula.

The answer has the form

$$y' = y\cdot\big(\text{sum of simple fractions}\big).$$

Strictly we should take $\ln|y|$, because $y$ may be negative, but the result is the same.

---

## Example: a product and quotient of powers
:: role=example kp=logarithmic-differentiation id=logarithmic-differentiation-sec1

Differentiate $y = \dfrac{x^2\sqrt{x + 1}}{(x - 3)^4}$.

**Step 1: take logs and expand.** $\ln y = 2\ln x + \frac12\ln(x + 1) - 4\ln(x - 3)$.

**Step 2: differentiate both sides.** $\frac{y'}{y} = \frac2x + \frac{1}{2(x + 1)} - \frac{4}{x - 3}$.

**Step 3: multiply by $y$.**

$$y' = \frac{x^2\sqrt{x + 1}}{(x - 3)^4}\left(\frac2x + \frac{1}{2(x + 1)} - \frac{4}{x - 3}\right).$$

**Step 4: why it helps.** Each factor contributed one simple term: its power times its inner derivative over itself. The Quotient Rule with a Product Rule on top would be much longer.

---

:: role=check kp=logarithmic-differentiation id=logarithmic-differentiation-check-1a
? Use logarithmic differentiation on $y = x(x + 1)^2(x + 2)^3$.

**Answer:** x(x+1)^2(x+2)^3\left(\frac{1}{x}+\frac{2}{x+1}+\frac{3}{x+2}\right)

**Solution:**
**Step:** Take logs and expand the product into a sum: $\ln y = \ln x + 2\ln(x + 1) + 3\ln(x + 2)$.
**Step:** Differentiate to get $\frac{y'}{y} = \frac1x + \frac{2}{x + 1} + \frac{3}{x + 2}$, then multiply both sides by $y = x(x + 1)^2(x + 2)^3$.

---

:: role=check kp=logarithmic-differentiation id=logarithmic-differentiation-check-1b
? Use logarithmic differentiation on $y = \dfrac{\sqrt x}{(x + 1)^2}$.

**Answer:** \frac{\sqrt{x}}{(x+1)^2}\left(\frac{1}{2x}-\frac{2}{x+1}\right)

**Solution:**
**Step:** Take logs: the root becomes $\frac12\ln x$ and the squared denominator becomes $-2\ln(x + 1)$.
**Step:** Differentiate to get $\frac{y'}{y} = \frac{1}{2x} - \frac{2}{x + 1}$, then multiply both sides by $y = \frac{\sqrt x}{(x + 1)^2}$.

---

## Variable powers
:: role=tutorial kp=logarithmic-differentiation

What is the derivative of $y = x^x$? Neither rule fits:

- The power rule $(x^n)' = nx^{n-1}$ needs a **constant** exponent.
- The exponential rule $(a^x)' = a^x\ln a$ needs a **constant** base.

Here both base and exponent vary. Logarithms bring the exponent down as a factor:

$$\ln y = x\ln x.$$

Now the right side is an ordinary product, and the method works as before. In general, for $y = f(x)^{g(x)}$:

$$\ln y = g(x)\ln f(x), \qquad y' = f(x)^{g(x)}\Big(g'(x)\ln f(x) + g(x)\frac{f'(x)}{f(x)}\Big).$$

---

## Example: x to the power x
:: role=example kp=logarithmic-differentiation id=logarithmic-differentiation-sec2

Differentiate $y = x^x$ for $x > 0$.

**Step 1: take logs.** $\ln y = x\ln x$.

**Step 2: differentiate both sides.** The right side needs the Product Rule: $\frac{y'}{y} = 1\cdot\ln x + x\cdot\frac1x = \ln x + 1$.

**Step 3: multiply by $y$.** $y' = x^x(\ln x + 1)$.

**Step 4: check.** At $x = 1$: $y' = 1\cdot(0 + 1) = 1$. The wrong power-rule answer $x\cdot x^{x - 1} = x^x$ also gives $1$ there, but at $x = 2$ it gives $4$ while the true slope is $4(\ln 2 + 1) \approx 6.77$.

---

:: role=check kp=logarithmic-differentiation id=logarithmic-differentiation-check-2a
? Differentiate $y = x^{2x}$ for $x > 0$.

**Answer:** x^{2x}(2\ln x+2)

**Solution:**
**Step:** Take logs to bring the exponent down: $\ln y = 2x\ln x$.
**Step:** Product Rule on the right: $\frac{y'}{y} = 2\ln x + 2x\cdot\frac1x = 2\ln x + 2$. Multiply by $y$: $y' = x^{2x}(2\ln x + 2)$.

---

:: role=check kp=logarithmic-differentiation id=logarithmic-differentiation-check-2b
? Differentiate $y = x^{\sqrt x}$ for $x > 0$.

**Answer:** x^{\sqrt{x}}\left(\frac{\ln x}{2\sqrt{x}}+\frac{1}{\sqrt{x}}\right)

**Solution:**
**Step:** Take logs to bring the exponent down: $\ln y = \sqrt x\ln x$.
**Step:** Product Rule on the right: $\frac{y'}{y} = \frac{\ln x}{2\sqrt x} + \sqrt x\cdot\frac1x = \frac{\ln x}{2\sqrt x} + \frac{1}{\sqrt x}$. Multiply by $y = x^{\sqrt x}$.

---

# Lesson: recap
:: id=logarithmic-differentiation-recap minutes=2

## Method
:: role=tutorial kp=logarithmic-differentiation

Take $\ln$, expand with log laws, differentiate ($\frac{d}{dx}\ln y = \frac{y'}{y}$), multiply by $y$. Use it for long products and quotients, and always for variable powers $f(x)^{g(x)}$.

Example: $y = x^{\sin x}$ gives $\ln y = \sin x\ln x$, so $y' = x^{\sin x}\left(\cos x\ln x + \frac{\sin x}{x}\right)$.
