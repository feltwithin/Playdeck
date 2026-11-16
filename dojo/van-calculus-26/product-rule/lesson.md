---
topic: product-rule
title: The Product Rule
order: 550
kps:
  - key: product-rule
    title: "Differentiating products with the Product Rule, from formulas and from given values"
    prerequisites: [basic-derivative-rules/basic-derivative-rules]
---

# Lesson: full
:: id=product-rule-lesson minutes=12 title="The Product Rule"

## The rule
:: role=tutorial kp=product-rule

The derivative of a product is **not** the product of the derivatives. The **Product Rule**:

$$(fg)' = f'g + fg'.$$

In words: the derivative of the first times the second, plus the first times the derivative of the second. For three factors, $(fgh)' = f'gh + fg'h + fgh'$: differentiate one factor at a time.

Use it when the factors cannot simply be multiplied out, for example $x^2 e^x$ or $x\sin x$. Then simplify by factoring out what the two terms share.

---

## Example: a polynomial times an exponential
:: role=example kp=product-rule id=product-rule-sec1

Differentiate $y = (3x^2 - 5x)e^x$.

**Step 1: name the factors.** $f = 3x^2 - 5x$ and $g = e^x$, with $f' = 6x - 5$ and $g' = e^x$.

**Step 2: apply the rule.** $y' = f'g + fg' = (6x - 5)e^x + (3x^2 - 5x)e^x$.

**Step 3: factor.** Both terms contain $e^x$: $y' = e^x(3x^2 + x - 5)$.

**Step 4: check.** At $x = 0$: $y' = -5$. Directly, near $0$, $y \approx -5x$, slope $-5$ ✓.

---

:: role=check kp=product-rule id=product-rule-check-1a
? Differentiate $y = x^2\sin x$.

**Answer:** 2x\sin x+x^2\cos x

**Solution:**
**Step:** $f = x^2$, $g = \sin x$: $y' = 2x\sin x + x^2\cos x$.

---

:: role=check kp=product-rule id=product-rule-check-1b
? Differentiate $y = x\ln x$.

**Answer:** \ln x+1

**Solution:**
**Step:** $f = x$, $g = \ln x$: $y' = 1 \cdot \ln x + x \cdot \frac1x = \ln x + 1$.

---

## The Product Rule with values
:: role=tutorial kp=product-rule

Often the functions are not given by formulas, only their values and slopes at one point. The Product Rule still works pointwise:

$$(fg)'(a) = f'(a)g(a) + f(a)g'(a).$$

Read the four numbers from the data, substitute, and compute. The same idea applies to products with a known function, such as $h(x) = \sqrt{x}\,g(x)$.

---

## Example: from a table of values
:: role=example kp=product-rule id=product-rule-sec2

Suppose $f(4) = 2$, $f'(4) = 6$, $g(4) = 5$, $g'(4) = -3$. Find $h'(4)$ for $h = fg$.

**Step 1: the rule at a point.** $h'(4) = f'(4)g(4) + f(4)g'(4)$.

**Step 2: substitute.** $6 \cdot 5 + 2 \cdot (-3)$.

**Step 3: compute.** $30 - 6 = 24$.

**Step 4: the trap.** $f'(4)g'(4) = -18$ is the wrong "product of derivatives".

---

:: role=check kp=product-rule id=product-rule-check-2a
? Suppose $f(1) = 3$, $f'(1) = 2$, $g(1) = -1$, $g'(1) = 4$. Find $(fg)'(1)$.

**Answer:** 10

**Solution:**
**Step:** $(fg)'(1) = f'(1)g(1) + f(1)g'(1) = 2(-1) + 3 \cdot 4 = -2 + 12 = 10$.

---

:: role=check kp=product-rule id=product-rule-check-2b
? **From Stewart §2.3 #71.** If $f(x) = \sqrt{x}\,g(x)$, with $g(4) = 8$ and $g'(4) = 7$, find $f'(4)$.

**Answer:** 16

**Solution:**
**Step:** $f'(x) = \frac{1}{2\sqrt x}g(x) + \sqrt x\,g'(x)$. At $4$: $\frac14 \cdot 8 + 2 \cdot 7 = 2 + 14 = 16$.

---

# Lesson: recap
:: id=product-rule-recap minutes=2

## Method
:: role=tutorial kp=product-rule

$(fg)' = f'g + fg'$; three factors: differentiate one at a time. Factor the result. With data: $(fg)'(a) = f'(a)g(a) + f(a)g'(a)$.

Example: $(x^3 e^x)' = 3x^2e^x + x^3e^x = x^2e^x(3 + x)$.
