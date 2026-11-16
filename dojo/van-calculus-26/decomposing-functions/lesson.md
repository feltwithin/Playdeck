---
topic: decomposing-functions
title: Decomposing a function into simpler ones
order: 210
kps:
  - key: decomposing-functions
    title: "Writing a given function as a composition f(g(x)) or f(g(h(x))) of simpler functions"
    prerequisites: [combining-and-composing/combining-and-composing]
---

# Lesson: full
:: id=decomposing-functions-lesson minutes=10 title="Decomposing a function into simpler ones"

## Inside and outside
:: role=tutorial kp=decomposing-functions

**Decomposing** runs composition backwards: given a complicated $F$, find simpler $f$ and $g$ with $F = f \circ g$. This is the skill the **chain rule** needs in Chapter 3.

Ask: **what would I compute first** if I evaluated $F$ at a number? That first computation is the **inside** function $g$. What is done to its result is the **outside** function $f$.

For $F(x) = \sqrt{x^2 + 1}$: you would first compute $x^2 + 1$, then take the root. So $g(x) = x^2 + 1$ and $f(x) = \sqrt{x}$.

Decompositions are not unique ($F = F \circ x$ always works, but is useless). The useful one makes each piece a basic function. To make answers checkable, these questions fix one of the pieces.

---

## Example: two layers
:: role=example kp=decomposing-functions id=decomposing-functions-sec1

Write $F(x) = (2x + x^2)^4$ as $f(g(x))$.

**Step 1: what comes first.** At $x = 1$ you would first compute $2 + 1 = 3$, then raise it to the fourth power.

**Step 2: the inside.** The first computation is $g(x) = 2x + x^2$.

**Step 3: the outside.** What is done to it is "raise to the fourth power": $f(x) = x^4$.

**Step 4: check.** $f(g(x)) = (2x + x^2)^4 = F(x)$ ✓.

---

:: role=check kp=decomposing-functions id=decomposing-functions-check-1a
? Write $F(x) = \cos^2 x$ as $f(g(x))$ with $g(x) = \cos x$. Find $f(x)$.

**Answer:** x^2

**Solution:**
**Step:** $\cos^2 x$ means $(\cos x)^2$: first take the cosine, then square. So the outside is $f(x) = x^2$.

---

:: role=check kp=decomposing-functions id=decomposing-functions-check-1b
? Write $F(x) = \dfrac{1}{x^3 + 5}$ as $f(g(x))$ with $f(x) = \dfrac1x$. Find $g(x)$.

**Answer:** x^3+5

**Solution:**
**Step:** The outside takes the reciprocal, so the inside is whatever sits in the denominator: $g(x) = x^3 + 5$. Check: $f(g(x)) = \frac{1}{x^3 + 5}$ ✓.

---

## Three layers
:: role=tutorial kp=decomposing-functions

Some functions need three layers, $F = f \circ g \circ h$, so $F(x) = f(g(h(x)))$. Peel them in the order you would compute: $h$ is done first, then $g$, then $f$.

For $F(x) = \sin^2(\cos t)$ (with variable $t$): first $\cos t$, then the sine of that, then square it. So $h(t) = \cos t$, $g(t) = \sin t$, $f(t) = t^2$.

---

## Example: a root of a root
:: role=example kp=decomposing-functions id=decomposing-functions-sec2

Write $F(x) = \sqrt{\sqrt{x} - 1}$ as $f(g(h(x)))$.

**Step 1: the order of computation.** At $x = 9$: first $\sqrt9 = 3$, then $3 - 1 = 2$, then $\sqrt2$.

**Step 2: name each step.** $h(x) = \sqrt{x}$, $g(x) = x - 1$, $f(x) = \sqrt{x}$.

**Step 3: check.** $f(g(h(x))) = f(g(\sqrt x)) = f(\sqrt x - 1) = \sqrt{\sqrt x - 1}$ ✓.

**Step 4: note.** $f$ and $h$ are the same function here; that is allowed.

---

:: role=check kp=decomposing-functions id=decomposing-functions-check-2a
? Write $F(x) = \sqrt[8]{2 + \lvert x \rvert}$ as $f(g(h(x)))$ with $h(x) = \lvert x \rvert$ and $f(x) = \sqrt[8]{x}$. Find $g(x)$.

**Answer:** 2+x

**Solution:**
**Step:** The steps are: take $\lvert x \rvert$, add $2$, take the eighth root. The middle step is $g(x) = 2 + x$.

---

:: role=check kp=decomposing-functions id=decomposing-functions-check-2b
? Write $F(t) = \sin^2(\cos t)$ as $f(g(h(t)))$ with $h(t) = \cos t$ and $g(t) = \sin t$. Find $f(t)$.

**Answer:** t^2

**Solution:**
**Step:** $\sin^2(\cos t) = \big(\sin(\cos t)\big)^2$: after the cosine and the sine comes squaring, so $f(t) = t^2$.

---

# Lesson: recap
:: id=decomposing-functions-recap minutes=2

## Method
:: role=tutorial kp=decomposing-functions

To decompose $F$, imagine evaluating it at a number. The first computation is the inside $g$ (or $h$); what is done to that result is the outside $f$. Check by composing back.

Example: $F(x) = \dfrac{\sqrt[3]{x}}{1 + \sqrt[3]{x}}$ is $f(g(x))$ with $g(x) = \sqrt[3]{x}$ and $f(x) = \dfrac{x}{1 + x}$.
