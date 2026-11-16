---
topic: limits-at-infinity
title: Limits at infinity and end behaviour
order: 320
kps:
  - key: limits-at-infinity
    title: "Limits as x → ±∞ of powers, exponentials and polynomials, and limits that fail by oscillation"
    prerequisites: [infinite-limits/infinite-limits, exponential-functions/exponential-functions]
---

# Lesson: full
:: id=limits-at-infinity-lesson minutes=13 title="Limits at infinity and end behaviour"

## Where does $f$ go far out?
:: role=tutorial kp=limits-at-infinity

$\lim_{x \to \infty} f(x) = L$ means $f(x)$ gets as close to $L$ as we like when $x$ is large enough; similarly for $x \to -\infty$. Then $y = L$ is a **horizontal asymptote**.

The building blocks:

- $\dfrac{1}{x^n} \to 0$ as $x \to \pm\infty$, for every $n > 0$;
- $e^x \to \infty$ as $x \to \infty$, and $e^x \to 0$ as $x \to -\infty$; so $e^{-x} \to 0$ as $x \to \infty$;
- $\ln x \to \infty$ as $x \to \infty$ (slowly);
- $\left(1 + \frac1x\right)^x \to e$ as $x \to \infty$.

To find a limit of a composition such as $e^{-x^2}$, follow the inside first: $-x^2 \to -\infty$, and $e^u \to 0$ as $u \to -\infty$, so $e^{-x^2} \to 0$.

---

## Example: the Gaussian density
:: role=example kp=limits-at-infinity id=limits-at-infinity-sec1

Find $\lim_{x \to \pm\infty} \dfrac{1}{\sqrt{2\pi}} e^{-x^2/2}$, the standard normal density of Statistics.

**Step 1: the inside.** As $x \to \infty$ or $x \to -\infty$, $x^2 \to \infty$, so the exponent $-\frac{x^2}{2} \to -\infty$.

**Step 2: the exponential.** $e^u \to 0$ as $u \to -\infty$, so $e^{-x^2/2} \to 0$ at both ends.

**Step 3: the constant.** Multiplying by $\frac{1}{\sqrt{2\pi}}$ keeps the limit at $0$.

**Step 4: interpret.** The bell curve has the horizontal asymptote $y = 0$ on both sides: the density thins out far from the mean.

---

:: role=check kp=limits-at-infinity id=limits-at-infinity-check-1a
? Find $\lim_{x \to \infty} \left(3 + \dfrac{5}{x^2}\right)$.

**Answer:** 3

**Solution:**
**Step:** $\frac{5}{x^2} \to 0$ as $x \to \infty$, so the sum approaches $3 + 0 = 3$; the graph has the horizontal asymptote $y = 3$.

---

:: role=check kp=limits-at-infinity id=limits-at-infinity-check-1b
? Find $\lim_{x \to -\infty} 1.001^x$.

**Answer:** 0

**Solution:**
**Step:** For a base above $1$, $a^x \to 0$ as $x \to -\infty$, because $a^x = \frac{1}{a^{-x}}$ and $a^{-x}$ grows without bound. Slowly, but it does: the limit is $0$.

---

## End behaviour of polynomials, and oscillation
:: role=tutorial kp=limits-at-infinity

A polynomial is dominated far out by its **leading term**: factor it out,

$$x^4 - 3x^2 + 1 = x^4\left(1 - \frac{3}{x^2} + \frac{1}{x^4}\right),$$

and the bracket tends to $1$. So the polynomial behaves like $a_n x^n$: the sign of $a_n$ and whether $n$ is even or odd decide $\pm\infty$ at each end.

A limit at infinity can also fail **without** being infinite: $\lim_{x \to \infty} \cos x$ does not exist, because $\cos x$ keeps oscillating between $-1$ and $1$ and never settles. The same happens to $\sin\frac1x$ as $x \to 0$.

---

## Example: end behaviour of a polynomial
:: role=example kp=limits-at-infinity id=limits-at-infinity-sec2

Find the end behaviour of $f(x) = 2x^3 - x^4$.

**Step 1: the leading term.** The highest power is $-x^4$.

**Step 2: factor it out.** $f(x) = -x^4\left(1 - \frac{2}{x}\right)$, and the bracket tends to $1$ at both ends.

**Step 3: the leading term at each end.** $x^4 \to \infty$ as $x \to \pm\infty$ (even power), so $-x^4 \to -\infty$ at both ends.

**Step 4: conclude.** $\lim_{x \to \infty} f(x) = -\infty$ and $\lim_{x \to -\infty} f(x) = -\infty$. The term $2x^3$ matters near the origin but not far out.

---

:: role=check kp=limits-at-infinity id=limits-at-infinity-check-2a
? Find $\lim_{x \to -\infty} (x^2 + 2x^7)$.

1. $\infty$
2. $-\infty$
3. $0$
4. $2$
5. It does not exist and is not infinite.

**Correct:** 2

**Solution:**
**Step:** The leading term is $2x^7$, an odd power with a positive coefficient. As $x \to -\infty$, $x^7 \to -\infty$, so the polynomial tends to $-\infty$.

---

:: role=check kp=limits-at-infinity id=limits-at-infinity-check-2b
? **From Stewart §3.4 #24.** What is $\lim_{x \to \infty} \cos x$?

1. $1$
2. $0$
3. $-1$
4. $\infty$
5. It does not exist: $\cos x$ keeps oscillating between $-1$ and $1$.

**Correct:** 5

**Solution:**
**Step:** $\cos x$ returns to $1$ at every $x = 2n\pi$ and to $-1$ at every $x = (2n + 1)\pi$, however large $x$ is. It never settles near one value, so the limit does not exist.

---

# Lesson: recap
:: id=limits-at-infinity-recap minutes=3

## Method
:: role=tutorial kp=limits-at-infinity

$\frac{1}{x^n} \to 0$; $e^x \to \infty$ and $e^{-x} \to 0$ as $x \to \infty$; $\left(1 + \frac1x\right)^x \to e$. For a composition, follow the inside first.

A polynomial behaves like its leading term at $\pm\infty$. Oscillating functions such as $\cos x$ have no limit at infinity.

Example: $\lim_{x \to \infty} e^{-2x}(3 + x^{-1}) = 0 \cdot 3 = 0$.
