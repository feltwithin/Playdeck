---
topic: limit-laws
title: The limit laws and direct substitution
order: 330
kps:
  - key: limit-laws
    title: "Computing limits with the limit laws and by direct substitution"
    prerequisites: [one-sided-limits/one-sided-limits]
---

# Lesson: full
:: id=limit-laws-lesson minutes=12 title="The limit laws and direct substitution"

## The limit laws
:: role=tutorial kp=limit-laws

If $\lim_{x \to a} f(x)$ and $\lim_{x \to a} g(x)$ both exist, then

$$\lim(f \pm g) = \lim f \pm \lim g, \qquad \lim(cf) = c\lim f, \qquad \lim(fg) = \lim f \cdot \lim g,$$

$$\lim\frac fg = \frac{\lim f}{\lim g} \ \text{ if } \lim g \ne 0, \qquad \lim f^n = (\lim f)^n, \qquad \lim\sqrt[n]{f} = \sqrt[n]{\lim f}$$

(for even $n$, when $\lim f > 0$).

A consequence is **direct substitution**: for a polynomial or a rational function $f$ with $a$ in its domain, $\lim_{x \to a} f(x) = f(a)$. The same holds for roots, exponentials, logs and trigonometric functions at points of their domains.

Direct substitution fails when it produces $\frac{\text{something}}{0}$. Then you need the techniques of the next lessons.

---

## Example: laws with given limits
:: role=example kp=limit-laws id=limit-laws-sec1

Suppose $\lim_{x \to 2} f(x) = 4$, $\lim_{x \to 2} g(x) = -2$ and $\lim_{x \to 2} h(x) = 0$. Find $\lim_{x \to 2} \big(f + 5g\big)$ and $\lim_{x \to 2} \dfrac{3f}{g}$, and decide about $\lim_{x \to 2} \dfrac{g}{h}$.

**Step 1: sum and multiple.** $\lim(f + 5g) = 4 + 5(-2) = -6$.

**Step 2: quotient.** The bottom limit is $-2 \ne 0$, so the quotient law applies: $\lim\frac{3f}{g} = \frac{3 \cdot 4}{-2} = -6$.

**Step 3: the forbidden quotient.** $\lim h = 0$, so the quotient law does not apply to $\frac gh$. The top tends to $-2 \ne 0$ and the bottom to $0$: non-zero over zero.

**Step 4: conclude.** $\lim \frac gh$ does not exist (it is infinite in size). Knowing only the limits, we cannot even say its sign.

---

:: role=check kp=limit-laws id=limit-laws-check-1a
? With the same $f$, $g$, $h$, find $\lim_{x \to 2} \sqrt{f(x)}$.

**Answer:** 2

**Solution:**
**Step:** The root law gives $\sqrt{\lim f} = \sqrt4 = 2$, allowed because $\lim f = 4 > 0$.

---

:: role=check kp=limit-laws id=limit-laws-check-1b
? With the same $f$, $g$, $h$, find $\lim_{x \to 2} \dfrac{g(x)h(x)}{f(x)}$.

**Answer:** 0

**Solution:**
**Step:** The bottom limit is $4 \ne 0$, so $\lim\frac{gh}{f} = \frac{(-2)(0)}{4} = 0$. A zero on top is no problem; only a zero bottom limit blocks the quotient law.

---

## Direct substitution
:: role=tutorial kp=limit-laws

For polynomials, rational functions and combinations of the standard functions, at a point of the domain, simply **substitute**. Before substituting into a quotient, check that the denominator is not $0$ at $a$.

If a problem asks you to justify each step, name the laws: sum, constant multiple, product, quotient, power, root. Otherwise, substitution is the quick summary of all of them.

---

## Example: a quotient by substitution
:: role=example kp=limit-laws id=limit-laws-sec2

Find $\lim_{t \to -2} \dfrac{t^4 - 2}{2t^2 - 3t + 2}$.

**Step 1: check the denominator.** At $t = -2$: $2(4) + 6 + 2 = 16 \ne 0$. So the quotient law, and direct substitution, apply.

**Step 2: the numerator.** $(-2)^4 - 2 = 16 - 2 = 14$.

**Step 3: divide.** $\frac{14}{16} = \frac78$.

**Step 4: note.** If the denominator had been $0$, substitution would say nothing; that is the cue for the techniques that follow.

---

:: role=check kp=limit-laws id=limit-laws-check-2a
? **From Stewart §1.6 #3.** Find $\lim_{x \to 3} (5x^3 - 3x^2 + x - 6)$.

**Answer:** 105

**Solution:**
**Step:** A polynomial allows direct substitution: $5 \cdot 27 - 3 \cdot 9 + 3 - 6 = 135 - 27 + 3 - 6 = 105$.

---

:: role=check kp=limit-laws id=limit-laws-check-2b
? **From Stewart §1.6 #6.** Find $\lim_{u \to -2} \sqrt{u^4 + 3u + 6}$.

**Answer:** 4

**Solution:**
**Step:** The inside tends to $16 - 6 + 6 = 16 > 0$, so by the root law the limit is $\sqrt{16} = 4$.

---

# Lesson: recap
:: id=limit-laws-recap minutes=2

## Method
:: role=tutorial kp=limit-laws

When the separate limits exist, limits pass through sums, multiples, products, powers and roots, and through quotients whose bottom limit is not $0$.

At a point of the domain, polynomials, rational functions and standard functions allow direct substitution. A denominator tending to $0$ blocks it.

Example: $\lim_{x \to 1} \frac{x + 3}{x^2 + 1} = \frac{4}{2} = 2$.
