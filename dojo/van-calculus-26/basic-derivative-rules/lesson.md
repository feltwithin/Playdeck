---
topic: basic-derivative-rules
title: The basic derivatives and the linear rules
order: 540
kps:
  - key: basic-derivative-rules
    title: "Differentiating powers, exponentials, logarithms, sine and cosine, and their sums and constant multiples"
    prerequisites: [derivative-from-definition/derivative-from-definition, logarithm-laws/logarithm-laws]
---

# Lesson: full
:: id=basic-rules-lesson minutes=14 title="The basic derivatives and the linear rules"

## The table of basic derivatives
:: role=tutorial kp=basic-derivative-rules

From the definition, once and for all:

| $f(x)$ | $f'(x)$ |
|---|---|
| $c$ (constant) | $0$ |
| $x^n$ ($n$ any real number) | $nx^{n-1}$ |
| $e^x$ | $e^x$ |
| $a^x$ | $a^x \ln a$ |
| $\ln x$ | $\dfrac1x$ |
| $\log_a x$ | $\dfrac{1}{x\ln a}$ |
| $\sin x$ | $\cos x$ |
| $\cos x$ | $-\sin x$ |

The **power rule** covers roots and reciprocals once they are written as powers: $\sqrt{x} = x^{1/2}$, $\frac{1}{x^3} = x^{-3}$, $\sqrt[3]{x^2} = x^{2/3}$.

---

## Example: powers in disguise
:: role=example kp=basic-derivative-rules id=basic-rules-sec1

Differentiate $f(x) = \dfrac{5}{x^3}$ and $g(x) = \sqrt[3]{x^2}$.

**Step 1: rewrite as powers.** $f(x) = 5x^{-3}$ and $g(x) = x^{2/3}$.

**Step 2: power rule on $f$.** Bring the exponent down and lower it by one: $f'(x) = 5 \cdot (-3)x^{-4} = -\dfrac{15}{x^4}$.

**Step 3: power rule on $g$.** $g'(x) = \frac23 x^{2/3 - 1} = \frac23 x^{-1/3} = \dfrac{2}{3\sqrt[3]{x}}$.

**Step 4: the trap.** Lowering a negative exponent makes it **more** negative: $-3 - 1 = -4$, not $-2$.

---

:: role=check kp=basic-derivative-rules id=basic-rules-check-1a
? Differentiate $f(x) = x^{7}$.

**Answer:** 7x^6

**Solution:**
**Step:** Power rule: bring down $7$ and lower the exponent to $6$: $f'(x) = 7x^6$.

---

:: role=check kp=basic-derivative-rules id=basic-rules-check-1b
? Differentiate $f(x) = \sqrt{x}$.

**Answer:** \frac{1}{2\sqrt{x}}

**Solution:**
**Step:** $\sqrt{x} = x^{1/2}$, so $f'(x) = \frac12 x^{-1/2} = \frac{1}{2\sqrt{x}}$, the same as from the definition.

---

## Sums and constant multiples
:: role=tutorial kp=basic-derivative-rules

The derivative is **linear**:

$$(f + g)' = f' + g', \qquad (f - g)' = f' - g', \qquad (cf)' = cf'.$$

So differentiate a sum term by term, and keep constant factors. To use these rules, first **expand** products and **split** quotients by a single power into separate terms: $\frac{x^2 + 4x}{\sqrt{x}} = x^{3/2} + 4x^{1/2}$. (General products and quotients need the product and quotient rules of the next lessons.)

Watch constants that only look like variables: $e^5$, $\pi^2$ and $2^{40}$ are numbers, so their derivatives are $0$.

---

## Example: term by term
:: role=example kp=basic-derivative-rules id=basic-rules-sec2

Differentiate $y = 3e^x - 4\ln x + 2\sin x - \pi^2$.

**Step 1: split.** By the sum and constant-multiple rules, differentiate each term and keep its coefficient.

**Step 2: the terms.** $(3e^x)' = 3e^x$, $(-4\ln x)' = -\frac4x$, $(2\sin x)' = 2\cos x$.

**Step 3: the constant.** $\pi^2$ is a number, so its derivative is $0$.

**Step 4: assemble.** $y' = 3e^x - \dfrac4x + 2\cos x$.

---

:: role=check kp=basic-derivative-rules id=basic-rules-check-2a
? **From Stewart §2.3 #5.** Differentiate $f(t) = 2t^3 - 3t^2 - 4t$.

**Answer:** 6t^2-6t-4

**Solution:**
**Step:** Term by term with the power rule: $6t^2 - 6t - 4$.

---

:: role=check kp=basic-derivative-rules id=basic-rules-check-2b
? **From Stewart §6.4 #17.** Differentiate $y = x^5 + 5^x$.

**Answer:** 5x^4+5^x\ln 5

**Solution:**
**Step:** $x^5$ is a power (variable in the base): $5x^4$. $5^x$ is an exponential (variable in the exponent): $5^x \ln 5$. Mixing the two rules up is the classic trap.

---

# Lesson: recap
:: id=basic-rules-recap minutes=3

## Method
:: role=tutorial kp=basic-derivative-rules

$(x^n)' = nx^{n-1}$ (write roots and reciprocals as powers first), $(e^x)' = e^x$, $(a^x)' = a^x\ln a$, $(\ln x)' = \frac1x$, $(\log_a x)' = \frac{1}{x\ln a}$, $(\sin x)' = \cos x$, $(\cos x)' = -\sin x$. Constants differentiate to $0$; sums term by term; constant factors stay.

Example: $\frac{d}{dx}\left(4\sqrt{x} - \frac{2}{x}\right) = \frac{2}{\sqrt x} + \frac{2}{x^2}$.
