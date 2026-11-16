---
topic: rational-limits-at-infinity
title: Limits at infinity of rational and root functions
order: 360
kps:
  - key: rational-limits-at-infinity
    title: "Limits at ±∞ by dividing by the highest power, with √(x²) = |x| for roots, and horizontal asymptotes"
    prerequisites: [limits-at-infinity/limits-at-infinity, limits-by-conjugates/limits-by-conjugates]
---

# Lesson: full
:: id=rational-infinity-lesson minutes=15 title="Limits at infinity of rational and root functions"

## Divide by the highest power
:: role=tutorial kp=rational-limits-at-infinity

For a quotient of polynomials as $x \to \pm\infty$, both top and bottom blow up: the form $\frac{\infty}{\infty}$, which is undecided. Divide **every term** of the top and the bottom by the **highest power of $x$ in the denominator**. Every term then becomes a constant or tends to $0$ (since $\frac{1}{x^n} \to 0$).

The outcome depends only on the degrees:

- top degree **less** than bottom degree: limit $0$;
- **equal** degrees: limit = ratio of the leading coefficients;
- top degree **greater**: the limit is $\pm\infty$.

A finite limit $L$ at $\infty$ or $-\infty$ gives the **horizontal asymptote** $y = L$.

---

## Example: equal degrees
:: role=example kp=rational-limits-at-infinity id=rational-infinity-sec1

Find $\lim_{x \to \infty} \dfrac{2x^2 - 7}{5x^2 + x - 3}$.

**Step 1: the form.** Both parts tend to $\infty$: $\frac{\infty}{\infty}$, so rewrite.

**Step 2: divide by $x^2$.** $\dfrac{2 - \frac{7}{x^2}}{5 + \frac1x - \frac{3}{x^2}}$.

**Step 3: take limits term by term.** Every fraction with $x$ in its bottom tends to $0$, leaving $\frac{2}{5}$.

**Step 4: interpret.** Equal degrees give the ratio of the leading coefficients, $\frac25$; the graph has the horizontal asymptote $y = \frac25$.

---

:: role=check kp=rational-limits-at-infinity id=rational-infinity-check-1a
? **From Stewart §3.4 #9.** Find $\lim_{x \to \infty} \dfrac{3x - 2}{2x + 1}$.

**Answer:** \frac{3}{2}

**Solution:**
**Step:** Divide top and bottom by $x$: $\frac{3 - \frac2x}{2 + \frac1x} \to \frac32$. Equal degrees, so the answer is the ratio of the leading coefficients.

---

:: role=check kp=rational-limits-at-infinity id=rational-infinity-check-1b
? **From Stewart §3.4 #10.** Find $\lim_{x \to \infty} \dfrac{1 - x^2}{x^3 - x + 1}$.

**Answer:** 0

**Solution:**
**Step:** Divide by $x^3$: $\frac{\frac{1}{x^3} - \frac1x}{1 - \frac{1}{x^2} + \frac{1}{x^3}} \to \frac{0}{1} = 0$. The top has the lower degree.

---

## Roots at infinity: $\sqrt{x^2} = \lvert x \rvert$
:: role=tutorial kp=rational-limits-at-infinity

With a square root, the "highest power" inside $\sqrt{x^2 + \dots}$ is really $x$, because $\sqrt{x^2} = \lvert x \rvert$. To move $x$ into the root, use

$$\sqrt{x^2} = \lvert x \rvert = \begin{cases} x, & x > 0, \\ -x, & x < 0. \end{cases}$$

So for $x \to -\infty$, dividing a root by $x$ gives $\frac{\sqrt{x^2 + \dots}}{x} = -\sqrt{1 + \dots}$: a **minus sign appears**. This is why limits at $\infty$ and $-\infty$ can differ for root functions.

A difference $\sqrt{\dots} - x$ that is $\infty - \infty$ is first rationalised with the conjugate, then divided.

---

## Example: a root at $-\infty$
:: role=example kp=rational-limits-at-infinity id=rational-infinity-sec2

Find $\lim_{x \to -\infty} \dfrac{\sqrt{1 + 4x^6}}{2 - x^3}$.

**Step 1: the highest power.** The bottom has $x^3$, and inside the root $\sqrt{x^6} = \lvert x^3 \rvert$. For $x < 0$, $x^3 < 0$, so $\sqrt{x^6} = -x^3$.

**Step 2: divide by $x^3$.** Bottom: $\frac{2}{x^3} - 1 \to -1$. Top: $\frac{\sqrt{1 + 4x^6}}{x^3} = \frac{\sqrt{1 + 4x^6}}{-\sqrt{x^6}} = -\sqrt{\frac{1}{x^6} + 4} \to -2$.

**Step 3: combine.** The limit is $\frac{-2}{-1} = 2$.

**Step 4: compare.** At $+\infty$ the same steps give $\frac{2}{-1} = -2$: the minus sign from $\lvert x^3 \rvert$ is the whole difference.

---

:: role=check kp=rational-limits-at-infinity id=rational-infinity-check-2a
? **From Stewart §3.4 #17.** Find $\lim_{x \to \infty} \dfrac{\sqrt{1 + 4x^6}}{2 - x^3}$.

**Answer:** -2

**Solution:**
**Step:** For $x > 0$, $\sqrt{x^6} = x^3$, so dividing by $x^3$ gives $\frac{\sqrt{\frac{1}{x^6} + 4}}{\frac{2}{x^3} - 1} \to \frac{2}{-1} = -2$.

---

:: role=check kp=rational-limits-at-infinity id=rational-infinity-check-2b
? **From Stewart §3.4 #21.** Find $\lim_{x \to \infty} \left(\sqrt{9x^2 + x} - 3x\right)$.

**Answer:** \frac{1}{6}

**Solution:**
**Step:** $\infty - \infty$: multiply by the conjugate to get $\frac{x}{\sqrt{9x^2 + x} + 3x}$, then divide by $x$: $\frac{1}{\sqrt{9 + \frac1x} + 3} \to \frac16$.

---

# Lesson: recap
:: id=rational-infinity-recap minutes=3

## Method
:: role=tutorial kp=rational-limits-at-infinity

$\frac{\infty}{\infty}$: divide every term by the highest power in the denominator. Degrees: lower top → $0$; equal → ratio of leading coefficients; higher top → $\pm\infty$.

Roots: $\sqrt{x^2} = \lvert x \rvert$, so at $-\infty$ a minus sign appears. $\sqrt{\dots} - x$: rationalise first.

Example: $\lim_{x \to -\infty} \frac{x}{\sqrt{x^2 + 1}} = -1$, while at $+\infty$ it is $1$.
