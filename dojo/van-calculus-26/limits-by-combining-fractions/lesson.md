---
topic: limits-by-combining-fractions
title: Limits by combining fractions
order: 345
kps:
  - key: limits-by-combining-fractions
    title: "Evaluating 0/0 and ∞ − ∞ limits by combining fractions over a common denominator"
    prerequisites: [limits-by-factoring/limits-by-factoring, difference-quotients/difference-quotient]
---

# Lesson: full
:: id=combining-fractions-lesson minutes=11 title="Limits by combining fractions"

## A fraction inside a fraction
:: role=tutorial kp=limits-by-combining-fractions

When the expression contains **fractions inside the numerator** (or a difference of two fractions), the common factor is hidden. Combine first:

1. put the small fractions over a **common denominator**;
2. simplify the new numerator; the factor that caused $\frac00$ appears;
3. cancel it, then substitute.

The factor often appears reversed, as $a - x$ instead of $x - a$: write $a - x = -(x - a)$, cancel, and keep the minus sign.

---

## Example: a difference of reciprocals
:: role=example kp=limits-by-combining-fractions id=combining-fractions-sec1

Find $\lim_{x \to 2} \dfrac{\frac1x - \frac12}{x - 2}$.

**Step 1: substitute.** $\frac{\frac12 - \frac12}{0} = \frac00$: rewrite.

**Step 2: combine the top.** Over $2x$: $\frac1x - \frac12 = \frac{2 - x}{2x}$.

**Step 3: divide by $x - 2$.** $\dfrac{2 - x}{2x(x - 2)} = \dfrac{-(x - 2)}{2x(x - 2)} = -\dfrac{1}{2x}$ for $x \ne 2$.

**Step 4: substitute.** $-\frac{1}{4}$. (This is the slope of $\frac1x$ at $x = 2$.)

---

:: role=check kp=limits-by-combining-fractions id=combining-fractions-check-1a
? **From Stewart §1.6 #23.** Find $\lim_{x \to 3} \dfrac{\frac1x - \frac13}{x - 3}$.

**Answer:** -\frac{1}{9}

**Solution:**
**Step:** $\frac1x - \frac13 = \frac{3 - x}{3x} = \frac{-(x - 3)}{3x}$. Dividing by $x - 3$ leaves $-\frac{1}{3x}$, which tends to $-\frac19$.

---

:: role=check kp=limits-by-combining-fractions id=combining-fractions-check-1b
? Find $\lim_{h \to 0} \dfrac{\frac{1}{2 + h} - \frac12}{h}$.

**Answer:** -\frac{1}{4}

**Solution:**
**Step:** $\frac{1}{2 + h} - \frac12 = \frac{2 - (2 + h)}{2(2 + h)} = \frac{-h}{2(2 + h)}$. Divide by $h$: $\frac{-1}{2(2 + h)} \to -\frac14$.

---

## The case $\infty - \infty$
:: role=tutorial kp=limits-by-combining-fractions

A **difference** of two fractions that both blow up, such as $\frac1t - \frac{1}{t^2 + t}$ as $t \to 0$, is the form $\infty - \infty$. Like $\frac00$, it is undecided: the two infinities may cancel to a number.

The cure is the same: combine into one fraction, simplify the numerator, cancel, substitute. Factor each denominator first so the common denominator is as small as possible.

---

## Example: $\infty - \infty$
:: role=example kp=limits-by-combining-fractions id=combining-fractions-sec2

Find $\lim_{t \to 0} \left(\dfrac1t - \dfrac{1}{t^2 + t}\right)$.

**Step 1: the form.** As $t \to 0$ both fractions blow up: $\infty - \infty$, so combine.

**Step 2: common denominator.** $t^2 + t = t(t + 1)$, so the common denominator is $t(t + 1)$: $\dfrac{(t + 1) - 1}{t(t + 1)} = \dfrac{t}{t(t + 1)}$.

**Step 3: cancel.** For $t \ne 0$ this is $\dfrac{1}{t + 1}$.

**Step 4: substitute.** The limit is $\frac11 = 1$: the two infinities cancel exactly, up to $1$.

---

:: role=check kp=limits-by-combining-fractions id=combining-fractions-check-2a
? Find $\lim_{x \to 1} \left(\dfrac{1}{x - 1} - \dfrac{2}{x^2 - 1}\right)$.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** Over $(x - 1)(x + 1)$: $\frac{(x + 1) - 2}{(x - 1)(x + 1)} = \frac{x - 1}{(x - 1)(x + 1)} = \frac{1}{x + 1}$, which tends to $\frac12$.

---

:: role=check kp=limits-by-combining-fractions id=combining-fractions-check-2b
? Find $\lim_{x \to 0} \left(\dfrac{1}{x} - \dfrac{1}{x(x + 1)}\right)$.

**Answer:** 1

**Solution:**
**Step:** Over $x(x + 1)$: $\frac{(x + 1) - 1}{x(x + 1)} = \frac{1}{x + 1}$ for $x \ne 0$, which tends to $1$.

---

# Lesson: recap
:: id=combining-fractions-recap minutes=2

## Method
:: role=tutorial kp=limits-by-combining-fractions

Fractions inside a $\frac00$ quotient, or a difference of two blowing-up fractions ($\infty - \infty$): combine over a common denominator, simplify, cancel the troublesome factor (watch $a - x = -(x - a)$), then substitute.

Example: $\lim_{h \to 0} \frac{(3 + h)^{-1} - 3^{-1}}{h} = \lim \frac{-1}{3(3 + h)} = -\frac19$.
