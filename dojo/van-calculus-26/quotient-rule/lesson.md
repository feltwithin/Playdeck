---
topic: quotient-rule
title: The Quotient Rule
order: 560
kps:
  - key: quotient-rule
    title: "Differentiating quotients with the Quotient Rule, from formulas and from given values"
    prerequisites: [product-rule/product-rule]
---

# Lesson: full
:: id=quotient-rule-lesson minutes=12 title="The Quotient Rule"

## The rule
:: role=tutorial kp=quotient-rule

For a quotient $\frac fg$ (where $g \ne 0$):

$$\left(\frac{f}{g}\right)' = \frac{f'g - fg'}{g^2}.$$

A memory aid: "low d-high minus high d-low, over low squared". The **order** in the numerator matters, because of the minus sign: start with the derivative of the **top**.

Before using it, check whether the quotient simplifies: dividing by a single power, as in $\frac{x^2 + 1}{x}$, is easier term by term. After using it, expand the numerator only, and leave the denominator squared.

---

## Example: a rational function
:: role=example kp=quotient-rule id=quotient-rule-sec1

Differentiate $y = \dfrac{x^2 + 1}{x^3 - 1}$.

**Step 1: name the parts.** Top $f = x^2 + 1$, $f' = 2x$. Bottom $g = x^3 - 1$, $g' = 3x^2$.

**Step 2: apply the rule.** $y' = \dfrac{2x(x^3 - 1) - (x^2 + 1)3x^2}{(x^3 - 1)^2}$.

**Step 3: expand the top.** $2x^4 - 2x - 3x^4 - 3x^2 = -x^4 - 3x^2 - 2x$.

**Step 4: result.** $y' = \dfrac{-x^4 - 3x^2 - 2x}{(x^3 - 1)^2} = -\dfrac{x(x^3 + 3x + 2)}{(x^3 - 1)^2}$.

---

:: role=check kp=quotient-rule id=quotient-rule-check-1a
? Differentiate $y = \dfrac{x}{x + 1}$.

**Answer:** \frac{1}{(x+1)^2}

**Solution:**
**Step:** $y' = \frac{1 \cdot (x + 1) - x \cdot 1}{(x + 1)^2} = \frac{1}{(x + 1)^2}$.

---

:: role=check kp=quotient-rule id=quotient-rule-check-1b
? Differentiate $y = \dfrac{e^x}{x}$.

**Answer:** \frac{e^x(x-1)}{x^2}

**Solution:**
**Step:** $y' = \frac{e^x \cdot x - e^x \cdot 1}{x^2} = \frac{e^x(x - 1)}{x^2}$. At $x = 1$ the slope is $0$: a horizontal tangent.

---

## The Quotient Rule with values
:: role=tutorial kp=quotient-rule

At a single point,

$$\left(\frac fg\right)'(a) = \frac{f'(a)g(a) - f(a)g'(a)}{g(a)^2}.$$

Substitute the four values carefully; the most common slip is swapping the two products in the numerator, which flips the sign of the answer.

---

## Example: from values
:: role=example kp=quotient-rule id=quotient-rule-sec2

With $f(5) = 1$, $f'(5) = 6$, $g(5) = -3$, $g'(5) = 2$, find $\left(\frac fg\right)'(5)$.

**Step 1: the rule.** $\dfrac{f'(5)g(5) - f(5)g'(5)}{g(5)^2}$.

**Step 2: numerator.** $6(-3) - 1 \cdot 2 = -18 - 2 = -20$.

**Step 3: denominator.** $(-3)^2 = 9$.

**Step 4: result.** $-\dfrac{20}{9}$. For $\frac gf$ instead, the numerator is $2 \cdot 1 - (-3) \cdot 6 = 20$ over $1^2$: the answer $20$.

---

:: role=check kp=quotient-rule id=quotient-rule-check-2a
? With $f(5) = 1$, $f'(5) = 6$, $g(5) = -3$, $g'(5) = 2$ as above, find $\left(\frac gf\right)'(5)$.

**Answer:** 20

**Solution:**
**Step:** $\frac{g'(5)f(5) - g(5)f'(5)}{f(5)^2} = \frac{2 \cdot 1 - (-3) \cdot 6}{1} = 2 + 18 = 20$.

---

:: role=check kp=quotient-rule id=quotient-rule-check-2b
? **From Stewart §2.3 #72.** If $h(2) = 4$ and $h'(2) = -3$, find $\dfrac{d}{dx}\left(\dfrac{h(x)}{x}\right)$ at $x = 2$.

**Answer:** -\frac{5}{2}

**Solution:**
**Step:** $\frac{h'(x)x - h(x)}{x^2}$ at $2$: $\frac{-3 \cdot 2 - 4}{4} = \frac{-10}{4} = -\frac52$.

---

# Lesson: recap
:: id=quotient-rule-recap minutes=2

## Method
:: role=tutorial kp=quotient-rule

$\left(\frac fg\right)' = \frac{f'g - fg'}{g^2}$: derivative of the top first. Simplify single-power quotients first; expand only the numerator after.

Example: $\left(\frac{1}{x^2 + 1}\right)' = \frac{0 - 2x}{(x^2 + 1)^2} = -\frac{2x}{(x^2 + 1)^2}$.
