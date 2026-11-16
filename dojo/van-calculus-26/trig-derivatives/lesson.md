---
topic: trig-derivatives
title: Derivatives of the trigonometric functions
order: 570
kps:
  - key: trig-derivatives
    title: "Differentiating tan, cot, sec and csc, and expressions combining them with the product and quotient rules"
    prerequisites: [quotient-rule/quotient-rule]
---

# Lesson: full
:: id=trig-derivatives-lesson minutes=12 title="Derivatives of the trigonometric functions"

## Four more derivatives from the quotient rule
:: role=tutorial kp=trig-derivatives

We know $(\sin x)' = \cos x$ and $(\cos x)' = -\sin x$. The other four trigonometric functions are quotients of these, so the Quotient Rule gives their derivatives:

| $f(x)$ | $f'(x)$ |
|---|---|
| $\tan x = \frac{\sin x}{\cos x}$ | $\sec^2 x$ |
| $\cot x = \frac{\cos x}{\sin x}$ | $-\csc^2 x$ |
| $\sec x = \frac{1}{\cos x}$ | $\sec x \tan x$ |
| $\csc x = \frac{1}{\sin x}$ | $-\csc x \cot x$ |

A pattern: the "co-" functions ($\cos$, $\cot$, $\csc$) have a **minus sign**. All angles are in **radians**.

---

## Example: deriving $(\tan x)'$
:: role=example kp=trig-derivatives id=trig-derivatives-sec1

Show that $(\tan x)' = \sec^2 x$.

**Step 1: write as a quotient.** $\tan x = \dfrac{\sin x}{\cos x}$: top $\sin x$, bottom $\cos x$.

**Step 2: quotient rule.** $\dfrac{\cos x \cdot \cos x - \sin x \cdot (-\sin x)}{\cos^2 x} = \dfrac{\cos^2 x + \sin^2 x}{\cos^2 x}$.

**Step 3: the identity.** $\cos^2 x + \sin^2 x = 1$, so the derivative is $\dfrac{1}{\cos^2 x}$.

**Step 4: rename.** $\frac{1}{\cos x} = \sec x$, so $(\tan x)' = \sec^2 x$.

---

:: role=check kp=trig-derivatives id=trig-derivatives-check-1a
? Differentiate $y = \sec x$ with the quotient rule, writing $\sec x = \dfrac{1}{\cos x}$. Which result is correct?

1. $\sec x\tan x$
2. $-\sec x\tan x$
3. $\sec^2 x$
4. $\tan^2 x$
5. $-\csc x$

**Correct:** 1

**Solution:**
**Step:** $\left(\frac{1}{\cos x}\right)' = \frac{0 - 1 \cdot (-\sin x)}{\cos^2 x} = \frac{\sin x}{\cos^2 x} = \frac{1}{\cos x}\cdot\frac{\sin x}{\cos x} = \sec x\tan x$.

---

:: role=check kp=trig-derivatives id=trig-derivatives-check-1b
? Find the slope of $y = \tan x$ at $x = \dfrac{\pi}{4}$.

**Answer:** 2

**Solution:**
**Step:** $y' = \sec^2 x = \frac{1}{\cos^2 x}$. At $\frac{\pi}{4}$, $\cos^2\frac{\pi}{4} = \frac12$, so the slope is $2$.

---

## Combining with the other rules
:: role=tutorial kp=trig-derivatives

Products and quotients involving trigonometric functions use the Product and Quotient Rules with the table above. Simplify at the end with $\sin^2 x + \cos^2 x = 1$ and $1 + \tan^2 x = \sec^2 x$.

Second derivatives of trigonometric functions often need the Product Rule, for example $(\sec x)'' = (\sec x \tan x)'$.

---

## Example: a product with $\sec$
:: role=example kp=trig-derivatives id=trig-derivatives-sec2

Differentiate $y = \sec\theta\tan\theta$.

**Step 1: the rule.** A product: $y' = (\sec\theta)'\tan\theta + \sec\theta(\tan\theta)'$.

**Step 2: the table.** $(\sec\theta)' = \sec\theta\tan\theta$ and $(\tan\theta)' = \sec^2\theta$.

**Step 3: substitute.** $y' = \sec\theta\tan^2\theta + \sec^3\theta$.

**Step 4: simplify (optional).** With $\tan^2\theta = \sec^2\theta - 1$: $y' = 2\sec^3\theta - \sec\theta$.

---

:: role=check kp=trig-derivatives id=trig-derivatives-check-2a
? **From Stewart §2.4 #27.** Differentiate $y = \sec x - x$.

**Answer:** \sec x\tan x-1

**Solution:**
**Step:** Term by term: $(\sec x)' = \sec x\tan x$ and $(x)' = 1$, so $y' = \sec x\tan x - 1$.

---

:: role=check kp=trig-derivatives id=trig-derivatives-check-2b
? **From Stewart §2.4 #3.** Differentiate $y = 3\cot x - 2\cos x$.

**Answer:** -3\csc^2x+2\sin x

**Solution:**
**Step:** $(\cot x)' = -\csc^2 x$ and $(\cos x)' = -\sin x$, so $y' = -3\csc^2 x + 2\sin x$.

---

# Lesson: recap
:: id=trig-derivatives-recap minutes=2

## Method
:: role=tutorial kp=trig-derivatives

$(\tan x)' = \sec^2 x$, $(\cot x)' = -\csc^2 x$, $(\sec x)' = \sec x\tan x$, $(\csc x)' = -\csc x\cot x$ (all from the Quotient Rule; co-functions get a minus). Combine with the Product and Quotient Rules; simplify with Pythagorean identities.

Example: $(x\tan x)' = \tan x + x\sec^2 x$.
