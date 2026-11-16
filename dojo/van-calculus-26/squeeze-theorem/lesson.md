---
topic: squeeze-theorem
title: The Squeeze Theorem
order: 370
kps:
  - key: squeeze-theorem
    title: "Finding limits with the Squeeze Theorem and the bounded-times-zero rule"
    prerequisites: [limit-laws/limit-laws, limits-at-infinity/limits-at-infinity]
---

# Lesson: full
:: id=squeeze-lesson minutes=13 title="The Squeeze Theorem"

## Trapped between two functions
:: role=tutorial kp=squeeze-theorem

**The Squeeze Theorem.** Suppose, for all $x$ near $a$ (except possibly at $a$),

$$g(x) \le f(x) \le h(x), \qquad \text{and} \qquad \lim_{x \to a} g(x) = \lim_{x \to a} h(x) = L.$$

Then $\lim_{x \to a} f(x) = L$. The function in the middle is trapped, so it has nowhere else to go. The same holds for $x \to \pm\infty$.

The theorem needs **both** conditions: the two inequalities, and **equal** limits of the outer functions. If the outer limits differ, it says nothing.

The simplest use: the bounds are given, and you only compute the two outer limits.

---

## Example: given bounds
:: role=example kp=squeeze-theorem id=squeeze-sec1

If $4x - 9 \le f(x) \le x^2 - 4x + 7$ for $x \ge 0$, find $\lim_{x \to 4} f(x)$.

**Step 1: the theorem.** $f$ is squeezed between $g(x) = 4x - 9$ and $h(x) = x^2 - 4x + 7$; if their limits at $4$ agree, that is the limit of $f$.

**Step 2: the lower bound.** $\lim_{x \to 4} (4x - 9) = 16 - 9 = 7$.

**Step 3: the upper bound.** $\lim_{x \to 4} (x^2 - 4x + 7) = 16 - 16 + 7 = 7$.

**Step 4: conclude.** Both outer limits are $7$, so by the Squeeze Theorem $\lim_{x \to 4} f(x) = 7$.

---

:: role=check kp=squeeze-theorem id=squeeze-check-1a
? **From Stewart §1.6 #38.** If $2x \le g(x) \le x^4 - x^2 + 2$ for all $x$, find $\lim_{x \to 1} g(x)$.

**Answer:** 2

**Solution:**
**Step:** The bounds tend to $2 \cdot 1 = 2$ and $1 - 1 + 2 = 2$ at $x = 1$. They agree, so by the Squeeze Theorem $\lim g = 2$.

---

:: role=check kp=squeeze-theorem id=squeeze-check-1b
? **From Stewart Ch. 1 Review #39.** If $2x - 1 \le f(x) \le x^2$ for $0 < x < 3$, find $\lim_{x \to 1} f(x)$.

**Answer:** 1

**Solution:**
**Step:** At $x = 1$ the lower bound tends to $2 - 1 = 1$ and the upper to $1$. Equal outer limits, so the limit is $1$.

---

## Bounded times zero
:: role=tutorial kp=squeeze-theorem

Products like $x^2 \sin\frac1x$ cannot use the product law, because $\lim \sin\frac1x$ does not exist. But the oscillating factor is **bounded**: $-1 \le \sin\frac1x \le 1$. Multiply through by $x^2 \ge 0$:

$$-x^2 \le x^2\sin\tfrac1x \le x^2,$$

and both bounds tend to $0$. So the product tends to $0$.

The general rule (**Zero Limit Theorem**): if $\lvert f(x) \rvert \le g(x)$ and $g(x) \to 0$, then $f(x) \to 0$. In words, **bounded times something tending to $0$ tends to $0$**. Useful bounds: $\lvert\sin u\rvert \le 1$, $\lvert\cos u\rvert \le 1$, and $e^{\cos u} \le e$.

---

## Example: an oscillating factor
:: role=example kp=squeeze-theorem id=squeeze-sec2

Find $\lim_{x \to 0} x\,e^{\cos(1/x)}$.

**Step 1: why not the product law.** $\cos\frac1x$ oscillates, so $e^{\cos(1/x)}$ has no limit at $0$.

**Step 2: bound the oscillating factor.** $\cos\frac1x \le 1$ and $e^u$ is increasing, so $0 < e^{\cos(1/x)} \le e$.

**Step 3: bound the absolute value.** $\left\lvert x\,e^{\cos(1/x)} \right\rvert \le e\lvert x \rvert$, and $e\lvert x\rvert \to 0$.

**Step 4: conclude.** By the Zero Limit Theorem (the Squeeze Theorem on the absolute value), the limit is $0$.

---

:: role=check kp=squeeze-theorem id=squeeze-check-2a
? Find $\lim_{x \to 0} x^4\cos\dfrac{2}{x}$.

**Answer:** 0

**Solution:**
**Step:** $-1 \le \cos\frac2x \le 1$, so $-x^4 \le x^4\cos\frac2x \le x^4$. Both bounds tend to $0$, so the limit is $0$.

---

:: role=check kp=squeeze-theorem id=squeeze-check-2b
? **From Stewart §3.4 #61.** Find $\lim_{x \to \infty} \dfrac{\sin x}{x}$.

**Answer:** 0

**Solution:**
**Step:** $\lvert \sin x \rvert \le 1$, so $\left\lvert\frac{\sin x}{x}\right\rvert \le \frac1x$ for $x > 0$, and $\frac1x \to 0$. So the limit is $0$: bounded over something growing.

---

# Lesson: recap
:: id=squeeze-recap minutes=2

## Method
:: role=tutorial kp=squeeze-theorem

Squeeze: $g \le f \le h$ near $a$ and $g, h \to L$ give $f \to L$. Both outer limits must be equal.

Bounded times zero: if $\lvert f \rvert \le g \to 0$, then $f \to 0$. Bound $\sin$ and $\cos$ by $1$, then multiply by the factor tending to $0$.

Example: $\lim_{x \to \infty} e^{-2x}\cos x = 0$, since $\lvert e^{-2x}\cos x \rvert \le e^{-2x} \to 0$.
