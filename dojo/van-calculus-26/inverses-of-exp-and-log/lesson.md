---
topic: inverses-of-exp-and-log
title: Inverses of exponential and logarithmic functions
order: 250
kps:
  - key: inverses-of-exp-and-log
    title: "Finding inverses of functions built from exponentials and logarithms, with their domains"
    prerequisites: [finding-inverses/finding-inverses, exponential-and-log-equations/exp-log-equations]
---

# Lesson: full
:: id=inverses-of-exp-and-log-lesson minutes=12 title="Inverses of exponential and logarithmic functions"

## Exponentials and logarithms undo each other
:: role=tutorial kp=inverses-of-exp-and-log

$a^x$ and $\log_a x$ are inverse functions: $y = a^x \iff x = \log_a y$. In particular $e^x$ and $\ln x$ undo each other:

$$\ln(e^x) = x, \qquad e^{\ln x} = x \ (x > 0).$$

So the same three steps find the inverse of any function built from them: write $y = f(x)$, solve for $x$ (take $\ln$ to free an exponent, exponentiate to free a logarithm), and swap.

The domains swap as always: $e^x$ has range $(0, \infty)$, so $\ln x$ has domain $(0, \infty)$. Check that every logarithm in your answer has a positive input on the stated domain.

---

## Example: inverting an exponential
:: role=example kp=inverses-of-exp-and-log id=inverses-of-exp-and-log-sec1

Find the inverse of $f(x) = 3^{2x - 4}$.

**Step 1: write $y = f(x)$.** $y = 3^{2x - 4}$, with $y > 0$.

**Step 2: free the exponent.** Take $\log_3$: $\log_3 y = 2x - 4$.

**Step 3: solve and swap.** $x = \frac12\log_3 y + 2$, so $f^{-1}(x) = \frac12\log_3 x + 2$, for $x > 0$.

**Step 4: check.** $f(2) = 3^0 = 1$, and $f^{-1}(1) = 0 + 2 = 2$ ✓.

---

:: role=check kp=inverses-of-exp-and-log id=inverses-of-exp-and-log-check-1a
? Find the inverse of $f(x) = e^{x} + 4$.

**Answer:** \ln(x-4)

**Solution:**
**Step:** $y = e^x + 4$ gives $e^x = y - 4$, so $x = \ln(y - 4)$. Swap: $f^{-1}(x) = \ln(x - 4)$, for $x > 4$, the range of $f$.

---

:: role=check kp=inverses-of-exp-and-log id=inverses-of-exp-and-log-check-1b
? **From Stewart §6.3 #61.** Find the inverse of $f(x) = e^{x^3}$.

**Answer:** \sqrt[3]{\ln x}

**Solution:**
**Step:** $y = e^{x^3}$ gives $\ln y = x^3$, so $x = \sqrt[3]{\ln y}$. Swap: $f^{-1}(x) = \sqrt[3]{\ln x}$, for $x > 0$.

---

## Inverting a logarithm
:: role=tutorial kp=inverses-of-exp-and-log

When $x$ sits inside a logarithm, isolate the logarithm, then **exponentiate** both sides with the log's base: $\log_a(\text{stuff}) = c \iff \text{stuff} = a^c$.

The inverse of a log-type function is an exponential, so its domain is often all of $\mathbb{R}$, while its range is the original domain.

---

## Example: inverting a logarithm
:: role=example kp=inverses-of-exp-and-log id=inverses-of-exp-and-log-sec2

Find the inverse of $f(x) = 2\ln(x - 1)$.

**Step 1: isolate the log.** $y = 2\ln(x - 1)$, so $\ln(x - 1) = \frac y2$.

**Step 2: exponentiate.** $x - 1 = e^{y/2}$.

**Step 3: solve and swap.** $x = 1 + e^{y/2}$, so $f^{-1}(x) = 1 + e^{x/2}$, for every real $x$.

**Step 4: check.** $f(1 + e) = 2\ln e = 2$, and $f^{-1}(2) = 1 + e$ ✓. The range of $f^{-1}$ is $(1, \infty)$, the domain of $f$.

---

:: role=check kp=inverses-of-exp-and-log id=inverses-of-exp-and-log-check-2a
? Find the inverse of $f(x) = \ln(x + 3)$.

**Answer:** e^x-3

**Solution:**
**Step:** $y = \ln(x + 3)$ gives $x + 3 = e^y$, so $x = e^y - 3$. Swap: $f^{-1}(x) = e^x - 3$, defined for all $x$.

---

:: role=check kp=inverses-of-exp-and-log id=inverses-of-exp-and-log-check-2b
? **From Stewart §6.3 #62.** Find the inverse of $f(x) = (\ln x)^2$, $x \ge 1$.

**Answer:** e^{\sqrt{x}}

**Solution:**
**Step:** For $x \ge 1$, $\ln x \ge 0$, so $y = (\ln x)^2$ gives $\ln x = \sqrt{y}$ (the positive root) and $x = e^{\sqrt y}$. So $f^{-1}(x) = e^{\sqrt x}$, $x \ge 0$.

---

# Lesson: recap
:: id=inverses-of-exp-and-log-recap minutes=2

## Method
:: role=tutorial kp=inverses-of-exp-and-log

Exponent with the unknown: isolate the power, take $\ln$ (or $\log_a$). Logarithm with the unknown: isolate it, exponentiate. Then swap $x$ and $y$, and give the domain of the inverse (the range of $f$).

Example: $f(x) = \log_4(x^3 + 2)$ gives $x^3 + 2 = 4^y$, so $f^{-1}(x) = \sqrt[3]{4^x - 2}$.
