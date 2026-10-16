---
topic: definite-integral-rules
title: Sum and constant multiple rules for definite integrals
order: 226
kps:
  - key: definite-integral-rules
    title: "Definite integrals of sums and constant multiples: split the sum, factor out the constants, then top minus bottom"
    prerequisites: [fundamental-theorem/fundamental-theorem]
---

# Lesson: full
:: id=definite-integral-rules-lesson minutes=16 title="Sum and constant multiple rules for definite integrals"

## Constants come out of a definite integral
:: role=tutorial kp=definite-integral-rules

The rules you know for indefinite integrals keep working when the integral has limits. The first one lets a constant factor leave the integral: for any constant $k$,

$$\int_a^b k\,f(x)\,dx = k\int_a^b f(x)\,dx.$$

The reason is that $k\,F(x)$ is an antiderivative of $k\,f(x)$ whenever $F$ is one for $f$, so the constant $k$ simply rides along through $F(b) - F(a)$.

Once the constant is outside, what is left is a plain power, and the fundamental theorem finishes the job. For example,

$$\int_0^2 5x\,dx = 5\int_0^2 x\,dx = 5\cdot\frac{x^2}{2}\Bigg|_0^2 = 5\cdot\frac{4 - 0}{2} = 10.$$

---

## Example: a constant times a power
:: role=example kp=definite-integral-rules id=definite-integral-rules-sec1

Evaluate $\displaystyle\int_{-1}^{3} 3x^2\,dx$.

**Step 1: recall the rule.** For a constant $k$, $\int_a^b k\,f(x)\,dx = k\int_a^b f(x)\,dx$. The factor $3$ is a constant, so it can leave the integral.

**Step 2: factor out the constant.**

$$\int_{-1}^{3} 3x^2\,dx = 3\int_{-1}^{3} x^2\,dx.$$

**Step 3: find the antiderivative.** The power rule gives $\dfrac{x^3}{3}$, so the factor $3$ and the $\dfrac13$ cancel:

$$3\cdot\frac{x^3}{3}\Bigg|_{-1}^{3} = x^3\Bigg|_{-1}^{3}.$$

**Step 4: top minus bottom.** Put the negative limit in parentheses:

$$3^3 - (-1)^3 = 27 - (-1) = 28.$$

**Step 5: sanity check.** The curve $y = 3x^2$ is never negative, so the area is positive. It reaches height $27$ at $x = 3$ and the interval has width $4$, so an area of $28$ is plausible.

---

:: role=check kp=definite-integral-rules id=definite-integral-rules-lesson-check-1a
? Evaluate $\displaystyle\int_0^3 2x^3\,dx$.

**Answer:** \frac{81}{2}

**Solution:**
**Step:** The constant multiple rule says $\int_a^b k\,f(x)\,dx = k\int_a^b f(x)\,dx$, so the integral equals $2\int_0^3 x^3\,dx$. The power rule gives $\dfrac{x^4}{4}$, and $2\cdot\dfrac{x^4}{4} = \dfrac{x^4}{2}$.
**Step:** Top minus bottom: $\dfrac{3^4}{2} - \dfrac{0^4}{2} = \dfrac{81}{2} - 0 = \dfrac{81}{2}$.

---

:: role=check kp=definite-integral-rules id=definite-integral-rules-lesson-check-1b
? Evaluate $\displaystyle\int_1^4 6\sqrt{x}\,dx$.

**Answer:** 28

**Solution:**
**Step:** Factor out the constant: $\int_1^4 6\sqrt{x}\,dx = 6\int_1^4 x^{1/2}\,dx$. The power rule gives $\dfrac{x^{3/2}}{3/2} = \dfrac23 x^{3/2}$, so with the $6$ the antiderivative is $4x^{3/2}$.
**Step:** Top minus bottom: $4\cdot 4^{3/2} - 4\cdot 1^{3/2} = 4\cdot 8 - 4\cdot 1 = 32 - 4 = 28$. Here $4^{3/2} = (\sqrt4)^3 = 8$.

---

## Splitting a sum
:: role=tutorial kp=definite-integral-rules

The second rule handles a sum or a difference. Integrate each piece over the same limits and add or subtract:

$$\int_a^b \big(f(x) + g(x)\big)\,dx = \int_a^b f(x)\,dx + \int_a^b g(x)\,dx.$$

A difference works the same way, with a minus sign between the two integrals. Both pieces keep **the same limits** $a$ and $b$.

Each piece is evaluated on its own with the fundamental theorem, and then the two numbers are combined. For example,

$$\int_0^2 (x^3 + x)\,dx = \frac{x^4}{4}\Bigg|_0^2 + \frac{x^2}{2}\Bigg|_0^2 = 4 + 2 = 6.$$

---

## Example: a sum of two powers
:: role=example kp=definite-integral-rules id=definite-integral-rules-sec2

Evaluate $\displaystyle\int_1^3 (x^3 + x)\,dx$.

**Step 1: recall the rule.** $\int_a^b (f + g)\,dx = \int_a^b f\,dx + \int_a^b g\,dx$, with the same limits on both integrals.

**Step 2: split the integral.**

$$\int_1^3 (x^3 + x)\,dx = \int_1^3 x^3\,dx + \int_1^3 x\,dx.$$

**Step 3: evaluate the first piece.** An antiderivative of $x^3$ is $\dfrac{x^4}{4}$:

$$\frac{x^4}{4}\Bigg|_1^3 = \frac{81 - 1}{4} = 20.$$

**Step 4: evaluate the second piece.** An antiderivative of $x$ is $\dfrac{x^2}{2}$:

$$\frac{x^2}{2}\Bigg|_1^3 = \frac{9 - 1}{2} = 4.$$

**Step 5: add.** $20 + 4 = 24$.

**Step 6: sanity check.** On $[1, 3]$ both $x^3$ and $x$ are positive, so the area must be positive. The sum is $2$ at $x = 1$ and $30$ at $x = 3$, so over a width of $2$ an area of $24$ is believable.

---

:: role=check kp=definite-integral-rules id=definite-integral-rules-lesson-check-2a
? Evaluate $\displaystyle\int_0^2 (x^3 + x^2)\,dx$.

**Answer:** \frac{20}{3}

**Solution:**
**Step:** The sum rule says $\int_a^b (f + g)\,dx = \int_a^b f\,dx + \int_a^b g\,dx$, so the integral is $\int_0^2 x^3\,dx + \int_0^2 x^2\,dx$.
**Step:** The two pieces are $\dfrac{x^4}{4}\Big|_0^2 = 4$ and $\dfrac{x^3}{3}\Big|_0^2 = \dfrac83$. Adding gives $4 + \dfrac83 = \dfrac{12}{3} + \dfrac83 = \dfrac{20}{3}$.

---

:: role=check kp=definite-integral-rules id=definite-integral-rules-lesson-check-2b
? Evaluate $\displaystyle\int_1^4 (x - \sqrt{x})\,dx$.

**Answer:** \frac{17}{6}

**Solution:**
**Step:** For a difference the rule has a minus sign between the pieces: $\int_1^4 x\,dx - \int_1^4 x^{1/2}\,dx$. The antiderivatives are $\dfrac{x^2}{2}$ and $\dfrac23 x^{3/2}$.
**Step:** The first piece is $\dfrac{16 - 1}{2} = \dfrac{15}{2}$ and the second is $\dfrac23(8 - 1) = \dfrac{14}{3}$. Subtract: $\dfrac{15}{2} - \dfrac{14}{3} = \dfrac{45}{6} - \dfrac{28}{6} = \dfrac{17}{6}$.

---

## Using both rules together
:: role=tutorial kp=definite-integral-rules

Most integrands are sums of constant multiples, such as $4x^3 - 3$. Apply both rules: split at the plus or minus signs, then factor each constant out of its own piece:

$$\int_a^b \big(c\,f(x) + k\,g(x)\big)\,dx = c\int_a^b f(x)\,dx + k\int_a^b g(x)\,dx.$$

A plain constant term is a power too: $3 = 3x^0$, and $\int 3\,dx = 3x$. So $\displaystyle\int_a^b 3\,dx = 3(b - a)$, which is the area of a rectangle of height $3$.

---

## Example: a polynomial
:: role=example kp=definite-integral-rules id=definite-integral-rules-sec3

Evaluate $\displaystyle\int_{-1}^{3} (4x^3 - 3)\,dx$.

**Step 1: recall the rules.** Split a sum or difference into separate integrals, and factor each constant out of its integral.

**Step 2: split and factor.**

$$\int_{-1}^{3} (4x^3 - 3)\,dx = 4\int_{-1}^{3} x^3\,dx - 3\int_{-1}^{3} 1\,dx.$$

**Step 3: find the antiderivatives.** For $x^3$ it is $\dfrac{x^4}{4}$, and for $1$ it is $x$. With the constants, the $4$ cancels the $\dfrac14$:

$$x^4\Bigg|_{-1}^{3} - 3x\Bigg|_{-1}^{3}.$$

**Step 4: top minus bottom for each piece.**

$$\big(3^4 - (-1)^4\big) - 3\big(3 - (-1)\big) = (81 - 1) - 3\cdot 4 = 80 - 12.$$

**Step 5: combine.** $80 - 12 = 68$.

**Step 6: sanity check.** The $4x^3$ part is large and positive on the right and slightly negative on the left, and the $-3$ subtracts a rectangle of area $3\cdot 4 = 12$. A positive total of $68$ makes sense.

---

:: role=check kp=definite-integral-rules id=definite-integral-rules-lesson-check-3a
? Evaluate $\displaystyle\int_0^2 (6x^2 + x)\,dx$.

**Answer:** 18

**Solution:**
**Step:** Split and factor: $6\int_0^2 x^2\,dx + \int_0^2 x\,dx$. The antiderivatives are $\dfrac{x^3}{3}$ and $\dfrac{x^2}{2}$, so the first term is $6\cdot\dfrac{x^3}{3} = 2x^3$.
**Step:** Top minus bottom: $2x^3\Big|_0^2 = 16$ and $\dfrac{x^2}{2}\Big|_0^2 = 2$. The total is $16 + 2 = 18$.

---

:: role=check kp=definite-integral-rules id=definite-integral-rules-lesson-check-3b
? Evaluate $\displaystyle\int_{-2}^{1} (2x^3 + 3x^2)\,dx$.

**Answer:** \frac{3}{2}

**Solution:**
**Step:** Split and factor: $2\int_{-2}^{1} x^3\,dx + 3\int_{-2}^{1} x^2\,dx$. After the constants the antiderivative is $F(x) = \dfrac{x^4}{2} + x^3$, since $2\cdot\dfrac{x^4}{4} = \dfrac{x^4}{2}$ and $3\cdot\dfrac{x^3}{3} = x^3$.
**Step:** Top limit: $F(1) = \dfrac12 + 1 = \dfrac32$. Bottom limit: $F(-2) = \dfrac{16}{2} + (-8) = 0$. The answer is $\dfrac32 - 0 = \dfrac32$.

---

## Roots and reciprocals in a sum
:: role=tutorial kp=definite-integral-rules

When a sum contains roots or reciprocals, rewrite every term as a power of $x$ first. Then split the sum, factor the constants, and integrate each term with the power rule:

$$\frac{1}{\sqrt{x}} = x^{-1/2}, \qquad \frac{6}{x^2} = 6x^{-2}, \qquad \frac{3}{\sqrt[3]{x}} = 3x^{-1/3}.$$

The usual cautions apply. Negative exponents bring in minus signs when you subtract, so write each limit in parentheses. The limits must keep away from $x = 0$, where reciprocal terms blow up.

---

## Example: a root and a reciprocal power
:: role=example kp=definite-integral-rules id=definite-integral-rules-sec4

Evaluate $\displaystyle\int_1^9 \left(\frac{1}{\sqrt{x}} - \frac{6}{x^2}\right)dx$.

**Step 1: recall the rules.** Rewrite each term as a power, split the difference into two integrals, and factor out the constants.

**Step 2: rewrite as powers.**

$$\int_1^9 \left(x^{-1/2} - 6x^{-2}\right)dx = \int_1^9 x^{-1/2}\,dx - 6\int_1^9 x^{-2}\,dx.$$

**Step 3: find the antiderivatives.** For $x^{-1/2}$ the new exponent is $\dfrac12$, and dividing by $\dfrac12$ gives $2x^{1/2}$. For $x^{-2}$ the new exponent is $-1$, which gives $\dfrac{x^{-1}}{-1} = -\dfrac1x$.

$$2\sqrt{x}\Bigg|_1^9 - 6\left(-\frac1x\right)\Bigg|_1^9 = 2\sqrt{x}\Bigg|_1^9 + \frac6x\Bigg|_1^9.$$

**Step 4: top minus bottom for each piece.**

$$2(3 - 1) + 6\left(\frac19 - 1\right) = 4 + 6\left(-\frac89\right) = 4 - \frac{16}{3}.$$

**Step 5: combine.** $4 - \dfrac{16}{3} = \dfrac{12}{3} - \dfrac{16}{3} = -\dfrac43$.

**Step 6: sanity check.** On $[1, 9]$ the term $\dfrac{6}{x^2}$ is larger than $\dfrac1{\sqrt x}$ near $x = 1$ (height $6$ against $1$), so the integrand starts negative and the area can come out negative. It then turns positive, but only by a little, so a small negative total fits.

---

:: role=check kp=definite-integral-rules id=definite-integral-rules-lesson-check-4a
? Evaluate $\displaystyle\int_1^2 \left(\frac{4}{x^3} + x\right)dx$.

**Answer:** 3

**Solution:**
**Step:** Rewrite $\dfrac4{x^3} = 4x^{-3}$ and split: $4\int_1^2 x^{-3}\,dx + \int_1^2 x\,dx$. The power rule gives $\dfrac{x^{-2}}{-2} = -\dfrac{1}{2x^2}$ for the first, so with the $4$ it is $-\dfrac{2}{x^2}$.
**Step:** The first piece is $-\dfrac{2}{x^2}\Big|_1^2 = -\dfrac24 - (-2) = \dfrac32$. The second is $\dfrac{x^2}{2}\Big|_1^2 = \dfrac{4 - 1}{2} = \dfrac32$. The total is $\dfrac32 + \dfrac32 = 3$.

---

:: role=check kp=definite-integral-rules id=definite-integral-rules-lesson-check-4b
? Evaluate $\displaystyle\int_1^8 \left(\frac{3}{\sqrt[3]{x}} - x\right)dx$.

**Answer:** -18

**Solution:**
**Step:** Rewrite $\dfrac{3}{\sqrt[3]{x}} = 3x^{-1/3}$ and split: $3\int_1^8 x^{-1/3}\,dx - \int_1^8 x\,dx$. The power rule gives $\dfrac{x^{2/3}}{2/3} = \dfrac32 x^{2/3}$, so with the $3$ the first antiderivative is $\dfrac92 x^{2/3}$.
**Step:** The first piece: $8^{2/3} = 4$ and $1^{2/3} = 1$, so $\dfrac92(4 - 1) = \dfrac{27}{2}$. The second piece: $\dfrac{x^2}{2}\Big|_1^8 = \dfrac{64 - 1}{2} = \dfrac{63}{2}$.
**Step:** Subtract: $\dfrac{27}{2} - \dfrac{63}{2} = -\dfrac{36}{2} = -18$. The negative sign is plausible because the $x$ term is much larger than the cube-root term on most of $[1, 8]$.

---

# Lesson: recap
:: id=definite-integral-rules-recap minutes=3 title="Recap: sum and constant multiple rules for definite integrals"

## Splitting and factoring
:: role=tutorial kp=definite-integral-rules

- Constant multiple: $\displaystyle\int_a^b k\,f(x)\,dx = k\int_a^b f(x)\,dx$.
- Sum or difference: $\displaystyle\int_a^b \big(f(x) \pm g(x)\big)\,dx = \int_a^b f(x)\,dx \pm \int_a^b g(x)\,dx$, with the same limits on each piece.
- Method: rewrite roots and reciprocals as powers, split at the plus or minus signs, factor out the constants, integrate each piece with the power rule, and take **top minus bottom**.
- A plain constant is a power: $\displaystyle\int_a^b c\,dx = c\,(b - a)$.

Example: $\displaystyle\int_1^4 \left(6x - \frac{3}{\sqrt{x}}\right)dx = 3x^2\Big|_1^4 - 6\sqrt{x}\Big|_1^4 = 3\cdot 15 - 6\cdot 1 = 39.$
