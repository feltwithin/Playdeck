---
topic: chains-inside-rules
title: Chains Inside Other Rules and Nested Chains
order: 615
kps:
  - key: chains-inside-rules
    title: "Combining the Chain Rule with the Product and Quotient Rules, and peeling nested compositions layer by layer"
    prerequisites: [chain-rule-exp-log/chain-rule-exp-log, quotient-rule/quotient-rule]
---

# Lesson: full
:: id=chains-inside-rules-lesson minutes=15 title="Chains Inside Other Rules and Nested Chains"

## Outer structure first
:: role=tutorial kp=chains-inside-rules

Real derivatives mix the rules. The method is always the same: look at the **outer structure** of the whole expression first.

- If it is a **product** $uv$, use $(uv)' = u'v + uv'$.
- If it is a **quotient** $\frac uv$, use $\left(\frac uv\right)' = \frac{u'v - uv'}{v^2}$.
- If it is a **composition**, use the Chain Rule.

Then, wherever a factor $u$ or $v$ is itself a composition, its derivative $u'$ or $v'$ needs the Chain Rule. Work out $u'$ and $v'$ on the side, then substitute, then simplify by factoring out common powers.

---

## Example: a product with a chain
:: role=example kp=chains-inside-rules id=chains-inside-rules-sec1

Differentiate $f(x) = x^2\sqrt{1 - x^2}$.

**Step 1: outer structure.** A product: $u = x^2$ and $v = \sqrt{1 - x^2}$.

**Step 2: the pieces.** $u' = 2x$. For $v$ use the Chain Rule: $v' = \frac{1}{2\sqrt{1 - x^2}}\cdot(-2x) = -\frac{x}{\sqrt{1 - x^2}}$.

**Step 3: Product Rule.** $f' = 2x\sqrt{1 - x^2} - \frac{x^3}{\sqrt{1 - x^2}}$.

**Step 4: one fraction.** Over the denominator $\sqrt{1 - x^2}$:

$$f'(x) = \frac{2x(1 - x^2) - x^3}{\sqrt{1 - x^2}} = \frac{2x - 3x^3}{\sqrt{1 - x^2}}.$$

---

:: role=check kp=chains-inside-rules id=chains-inside-rules-check-1a
? Differentiate $y = x(2x + 1)^3$ and factor the answer.

**Answer:** (2x+1)^2(8x+1)

**Solution:**
**Step:** Product Rule with $u = x$ and $v = (2x + 1)^3$, where the Chain Rule gives $v' = 3(2x + 1)^2\cdot 2 = 6(2x + 1)^2$.
**Step:** $y' = (2x + 1)^3 + 6x(2x + 1)^2$. Factor out $(2x + 1)^2$: $y' = (2x + 1)^2(2x + 1 + 6x) = (2x + 1)^2(8x + 1)$.

---

:: role=check kp=chains-inside-rules id=chains-inside-rules-check-1b
? Differentiate $y = \dfrac{x}{(x + 1)^2}$ and simplify.

**Answer:** \frac{1-x}{(x+1)^3}

**Solution:**
**Step:** Quotient Rule with $u = x$ and $v = (x + 1)^2$, where the Chain Rule gives $v' = 2(x + 1)$.
**Step:** $y' = \frac{(x + 1)^2 - 2x(x + 1)}{(x + 1)^4}$. Cancel one factor $(x + 1)$: $\frac{x + 1 - 2x}{(x + 1)^3} = \frac{1 - x}{(x + 1)^3}$.

---

## Nested compositions
:: role=tutorial kp=chains-inside-rules

A composition can have more than two layers. For $f(g(h(x)))$:

$$\frac{d}{dx}f(g(h(x))) = f'(g(h(x)))\cdot g'(h(x))\cdot h'(x).$$

**Peel the layers from the outside in.** Differentiate the outermost layer with everything inside left alone, then the next layer with its inside left alone, and so on down to the innermost function. **Multiply** all the factors.

Before you start, list the layers in the order they are applied to $x$. For $\sin^2(3x) = \big[\sin(3x)\big]^2$: first $3x$, then $\sin$, then the square. The square is outermost.

---

## Example: three layers
:: role=example kp=chains-inside-rules id=chains-inside-rules-sec2

Differentiate $f(x) = \sin^2(3x)$.

**Step 1: layers.** From the outside in: the square, then $\sin$, then $3x$.

**Step 2: square layer.** $\big(u^2\big)' = 2u$, giving $2\sin(3x)$.

**Step 3: sine layer, then inner layer.** $\cos(3x)$, then $(3x)' = 3$.

**Step 4: multiply.** $f'(x) = 2\sin(3x)\cdot\cos(3x)\cdot 3 = 6\sin(3x)\cos(3x)$, which also equals $3\sin(6x)$ by the double-angle formula.

---

:: role=check kp=chains-inside-rules id=chains-inside-rules-check-2a
? Differentiate $y = e^{\sin(2x)}$.

**Answer:** 2\cos(2x)e^{\sin(2x)}

**Solution:**
**Step:** Three layers from the outside in: $e^{(\cdot)}$, then $\sin$, then $2x$. Their derivatives are $e^{\sin(2x)}$, then $\cos(2x)$, then $2$.
**Step:** Multiply the three factors: $y' = 2\cos(2x)\,e^{\sin(2x)}$.

---

:: role=check kp=chains-inside-rules id=chains-inside-rules-check-2b
? Differentiate $y = \cos^2(5x)$.

**Answer:** -10\cos(5x)\sin(5x)

**Solution:**
**Step:** Layers from the outside in: the square, then $\cos$, then $5x$. Derivatives: $2\cos(5x)$, then $-\sin(5x)$, then $5$.
**Step:** Multiply the three factors: $y' = 2\cos(5x)\cdot(-\sin 5x)\cdot 5 = -10\cos(5x)\sin(5x)$.

---

# Lesson: recap
:: id=chains-inside-rules-recap minutes=2

## Method
:: role=tutorial kp=chains-inside-rules

Outer structure first (product, quotient or composition); use the Chain Rule for each factor that is a composition. Nested chains: peel from the outside in and multiply one factor per layer. Factor common powers at the end.

Example: $\big(x e^{x^2}\big)' = e^{x^2} + 2x^2e^{x^2} = (1 + 2x^2)e^{x^2}$.
