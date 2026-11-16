---
topic: limits-by-factoring
title: Limits of the form 0/0 by factoring
order: 340
kps:
  - key: limits-by-factoring
    title: "Evaluating 0/0 limits of rational functions by factoring and cancelling"
    prerequisites: [limit-laws/limit-laws, infinite-limits/infinite-limits]
---

# Lesson: full
:: id=limits-by-factoring-lesson minutes=13 title="Limits of the form 0/0 by factoring"

## When substitution gives $\frac00$
:: role=tutorial kp=limits-by-factoring

If substituting $x = a$ into a quotient gives $\frac00$, the limit is **not yet decided**: it could be any number, or not exist. $\frac00$ is a signal to **rewrite** the function.

For a rational function, $\frac00$ at $x = a$ means $x - a$ is a factor of both the top and the bottom. So:

1. factor the numerator and the denominator;
2. cancel the common factor $x - a$ (allowed, because the limit never uses $x = a$ itself);
3. substitute into what is left.

If after cancelling the bottom is still $0$ but the top is not, the limit is infinite (previous lesson). And if substitution gives non-zero over zero from the start, there is nothing to cancel.

Useful factorizations: $x^2 - a^2 = (x - a)(x + a)$, $x^3 - a^3 = (x - a)(x^2 + ax + a^2)$, $x^3 + a^3 = (x + a)(x^2 - ax + a^2)$.

---

## Example: two quadratics
:: role=example kp=limits-by-factoring id=limits-by-factoring-sec1

Find $\lim_{x \to -3} \dfrac{x^2 + 3x}{x^2 - x - 12}$.

**Step 1: substitute.** Top: $9 - 9 = 0$. Bottom: $9 + 3 - 12 = 0$. So $\frac00$: rewrite.

**Step 2: factor.** $\dfrac{x(x + 3)}{(x - 4)(x + 3)}$. As promised, $x + 3$ is a factor of both.

**Step 3: cancel.** For $x \ne -3$, the quotient is $\dfrac{x}{x - 4}$.

**Step 4: substitute.** $\dfrac{-3}{-7} = \dfrac37$.

---

:: role=check kp=limits-by-factoring id=limits-by-factoring-check-1a
? **From Stewart §1.6 #11.** Find $\lim_{x \to 5} \dfrac{x^2 - 6x + 5}{x - 5}$.

**Answer:** 4

**Solution:**
**Step:** Substitution gives $\frac00$. Factor: $\frac{(x - 5)(x - 1)}{x - 5} = x - 1$ for $x \ne 5$, which tends to $4$.

---

:: role=check kp=limits-by-factoring id=limits-by-factoring-check-1b
? **From Stewart §1.6 #13.** What is $\lim_{x \to 5} \dfrac{x^2 - 5x + 6}{x - 5}$?

1. $1$
2. $0$
3. $6$
4. It does not exist: the top tends to $6$ and the bottom to $0$.
5. $-1$

**Correct:** 4

**Solution:**
**Step:** Substitute first: the top is $25 - 25 + 6 = 6$, not $0$. So this is non-zero over zero, not $\frac00$, and nothing cancels. The quotient is unbounded near $5$, with opposite signs on the two sides.

---

## Difference quotients as limits
:: role=tutorial kp=limits-by-factoring

Limits such as

$$\lim_{h \to 0} \frac{(2 + h)^3 - 8}{h}$$

are the same $\frac00$ problem with $h$ as the variable. Expand the power, let the constants cancel, factor out $h$ and cancel it. This is exactly the difference quotient from Chapter 2a, now with $h \to 0$: in Chapter 3 these limits will be called **derivatives**.

---

## Example: a cube
:: role=example kp=limits-by-factoring id=limits-by-factoring-sec2

Find $\lim_{h \to 0} \dfrac{(2 + h)^3 - 8}{h}$.

**Step 1: substitute.** $\frac{8 - 8}{0} = \frac00$: rewrite.

**Step 2: expand.** $(2 + h)^3 = 8 + 12h + 6h^2 + h^3$, so the top is $12h + 6h^2 + h^3$.

**Step 3: factor and cancel.** The top is $h(12 + 6h + h^2)$; for $h \ne 0$ the quotient is $12 + 6h + h^2$.

**Step 4: substitute $h = 0$.** The limit is $12$. (It is the slope of $y = x^3$ at $x = 2$, which will be $3 \cdot 2^2 = 12$.)

---

:: role=check kp=limits-by-factoring id=limits-by-factoring-check-2a
? **From Stewart §1.6 #17.** Find $\lim_{h \to 0} \dfrac{(-5 + h)^2 - 25}{h}$.

**Answer:** -10

**Solution:**
**Step:** $(-5 + h)^2 = 25 - 10h + h^2$, so the top is $-10h + h^2 = h(-10 + h)$. Cancel $h$ and substitute: $-10$.

---

:: role=check kp=limits-by-factoring id=limits-by-factoring-check-2b
? Find $\lim_{h \to 0} \dfrac{(1 + h)^2 - 1}{h}$.

**Answer:** 2

**Solution:**
**Step:** $(1 + h)^2 - 1 = 2h + h^2 = h(2 + h)$. Cancel $h$ to get $2 + h$, which tends to $2$.

---

# Lesson: recap
:: id=limits-by-factoring-recap minutes=2

## Method
:: role=tutorial kp=limits-by-factoring

Substitute first. $\frac00$ means "rewrite": factor top and bottom, cancel the common factor $x - a$, substitute again. Non-zero over zero means an infinite or non-existent limit, with nothing to cancel.

For $\lim_{h \to 0}$ of a difference quotient: expand, cancel the constants, factor out $h$, cancel, set $h = 0$.

Example: $\lim_{x \to -2} \frac{x + 2}{x^3 + 8} = \lim \frac{1}{x^2 - 2x + 4} = \frac{1}{12}$.
