---
topic: limits-of-sequences
title: Limits of Sequences
order: 21
kps:
  - key: limit-of-rational-sequence
    title: Limits of rational and algebraic sequences
    prerequisites: []
  - key: limit-by-growth-rates
    title: Limits by comparing growth rates (powers, exponentials, factorials, logs)
    prerequisites: [limit-of-rational-sequence]
  - key: limit-by-squeeze
    title: Limits by squeezing a bounded or oscillating factor
    prerequisites: [limit-of-rational-sequence]
mistakes:
  leading-term-slip: "Compare the highest powers of $n$ in numerator and denominator. Their coefficients give the limit when the degrees match."
  degree-comparison-slip: "Check which degree is larger. The larger power of $n$ wins, and if it is in the numerator the sequence grows without bound."
  oscillation-missed: "A factor like $(-1)^n$ flips the sign forever, so the terms cannot settle on one value unless something shrinks them to $0$."
  growth-order-reversed: "Factorials beat exponentials, exponentials beat powers, and powers beat logarithms. You reversed two of them."
  infinity-over-infinity: "$\\infty/\\infty$ is not $1$. Divide through by the dominant term first."
  squeeze-bound-wrong: "The bounding sequences must have the same limit. Bound the oscillating factor between fixed numbers first."
---

# Lesson: full
:: id=limits-of-sequences-lesson minutes=16 title="Limits of sequences"

## What a limit of a sequence says
:: role=tutorial

A sequence $(a_n)$ **converges** to $L$ if its terms get as close to $L$ as we like and stay there once $n$ is large enough. We write $\lim_{n\to\infty} a_n = L$. If no such number exists, the sequence **diverges**: it may grow without bound ($a_n \to \infty$) or keep moving without settling (for example $(-1)^n$).

This matters for series because a series is defined through the limit of its running totals, and every test we learn later reduces to a limit of this kind.

---

## Example: dividing by the highest power
:: role=example kp=limit-of-rational-sequence

Find $\displaystyle\lim_{n\to\infty} \frac{5n^2 - 3n}{2n^2 + 7}$.

Divide every term by $n^2$, the highest power in the denominator:

$$\frac{5 - 3/n}{2 + 7/n^2} \longrightarrow \frac{5 - 0}{2 + 0} = \frac52.$$

When the degrees match, the limit is the ratio of the leading coefficients. If the numerator has the lower degree the limit is $0$; if it has the higher degree the terms grow without bound.

---

:: role=check kp=limit-of-rational-sequence id=limit-of-rational-sequence-lesson-check-1
? Find $\displaystyle\lim_{n\to\infty} \frac{9n^2 + n}{3n^2 - 4}$.

**Answer:** 3
**Explain:** Divide by $n^2$: $\dfrac{9 + 1/n}{3 - 4/n^2} \to \dfrac{9}{3} = 3$.

---

:: role=check kp=limit-of-rational-sequence id=limit-of-rational-sequence-lesson-check-1b
? Find $\displaystyle\lim_{n\to\infty} \frac{7n^2 + 2}{14n^2 - n}$. Give an exact fraction.

**Answer:** \frac{1}{2}
**Explain:** Divide by $n^2$: $\dfrac{7 + 2/n^2}{14 - 1/n} \to \dfrac{7}{14} = \dfrac12$.

---

## Growth rates
:: role=tutorial

When two kinds of terms fight, the faster-growing one decides. From slowest to fastest, for large $n$:

$$\ln n \ \ll\ n^{p} \ \ll\ a^{n}\ (a > 1) \ \ll\ n! \ \ll\ n^{n}.$$

So $\dfrac{n^{5}}{2^{n}} \to 0$ and $\dfrac{n!}{10^{n}} \to \infty$.

---

## Example: exponentials against a power
:: role=example kp=limit-by-growth-rates

Find $\displaystyle\lim_{n\to\infty} \frac{4^{n} + n^{3}}{2\cdot 4^{n} - 7}$.

Divide top and bottom by $4^n$, the fastest-growing term. The pieces $n^3/4^n$ and $7/4^n$ tend to $0$:

$$\frac{1 + n^3/4^n}{2 - 7/4^n} \to \frac12.$$

---

:: role=check kp=limit-by-growth-rates id=limit-by-growth-rates-lesson-check-1
? Find $\displaystyle\lim_{n\to\infty} \frac{3^{n+1} + n^{2}}{3^{n} - 5}$.

**Answer:** 3
**Explain:** Divide by $3^n$: $\dfrac{3 + n^2/3^n}{1 - 5/3^n} \to 3$.

---

:: role=check kp=limit-by-growth-rates id=limit-by-growth-rates-lesson-check-1b
? Find $\displaystyle\lim_{n\to\infty} \frac{2^{n} + 3\cdot 5^{n}}{5^{n} + n^{4}}$.

**Answer:** 3
**Explain:** Divide by $5^n$: $\dfrac{(2/5)^n + 3}{1 + n^4/5^n} \to 3$.

---

## The squeeze idea
:: role=tutorial

If $b_n \le a_n \le c_n$ for all large $n$ and $b_n \to L$ and $c_n \to L$, then $a_n \to L$. It is the tool for factors we cannot evaluate directly, such as $\sin n$ or $(-1)^n$, but whose size we can bound: $-1 \le \sin n \le 1$. A bounded factor times something that tends to $0$ also tends to $0$.

---

## Example: bounded factor over a growing denominator
:: role=example kp=limit-by-squeeze

Find $\displaystyle\lim_{n\to\infty} \frac{4 + \cos n}{n^{2}}$.

Because $-1 \le \cos n \le 1$, we have $\dfrac{3}{n^2} \le \dfrac{4 + \cos n}{n^2} \le \dfrac{5}{n^2}$. Both bounds tend to $0$, so the limit is $0$.

---

:: role=check kp=limit-by-squeeze id=limit-by-squeeze-lesson-check-1
? Find $\displaystyle\lim_{n\to\infty} \frac{n + \sin n}{n}$.

**Answer:** 1
**Explain:** The expression is $1 + \dfrac{\sin n}{n}$ and $\left|\dfrac{\sin n}{n}\right| \le \dfrac1n \to 0$.

---

:: role=check kp=limit-by-squeeze id=limit-by-squeeze-lesson-check-1b
? Find $\displaystyle\lim_{n\to\infty} \frac{(-1)^n\, n}{n^2 + 4}$.

**Answer:** 0
**Explain:** $\left|\dfrac{(-1)^n n}{n^2+4}\right| \le \dfrac{n}{n^2+4} \to 0$, so the squeeze gives $0$.

---

# Lesson: recap
:: id=limits-of-sequences-recap minutes=4

## Recap
:: role=tutorial

Rational sequences: divide by the highest power. Mixed growth: factor out the fastest term, using $\ln n \ll n^p \ll a^n \ll n! \ll n^n$. Oscillating or trig factors: bound them and squeeze.

---

## Rational sequences
:: role=example kp=limit-of-rational-sequence

$\dfrac{2n + 1}{n^2 + 5} \to 0$ because the denominator has the higher degree.

---

## Growth rates
:: role=example kp=limit-by-growth-rates

$\dfrac{6^{n}}{n!} \to 0$ because factorials outgrow exponentials.

---

## Squeeze
:: role=example kp=limit-by-squeeze

$\dfrac{(-1)^n}{n+3} \to 0$ because $\left|\dfrac{(-1)^n}{n+3}\right| \le \dfrac{1}{n}$.

---

# Practice

:: id=limit-of-rational-sequence-01 kp=limit-of-rational-sequence d=1
? Find $\displaystyle\lim_{n\to\infty} \frac{3n + 1}{n + 4}$.

**Answer:** 3
**Explain:** The degrees match, so the limit is the ratio of leading coefficients, $3/1 = 3$.

---

:: id=limit-of-rational-sequence-02 kp=limit-of-rational-sequence d=1
? Find $\displaystyle\lim_{n\to\infty} \frac{5n^2}{2n^2 + 1}$. Give an exact fraction.

**Answer:** \frac{5}{2}
**Explain:** Divide by $n^2$: $\dfrac{5}{2 + 1/n^2} \to \dfrac52$.

---

:: id=limit-of-rational-sequence-03 kp=limit-of-rational-sequence d=1
? Find $\displaystyle\lim_{n\to\infty} \frac{n + 7}{n^2 + 1}$.

**Answer:** 0
**Explain:** The denominator has the higher degree, so the terms shrink to $0$.

---

:: id=limit-of-rational-sequence-04 kp=limit-of-rational-sequence d=2
? Find $\displaystyle\lim_{n\to\infty} \frac{4n^2 - 3n}{n^2 + 9}$.

**Answer:** 4
**Explain:** Divide by $n^2$: $\dfrac{4 - 3/n}{1 + 9/n^2} \to 4$.

---

:: id=limit-of-rational-sequence-05 kp=limit-of-rational-sequence d=2
? Find $\displaystyle\lim_{n\to\infty} \frac{2n + 5}{7n - 1}$. Give an exact fraction.

**Answer:** \frac{2}{7}
**Explain:** Leading coefficients: $2/7$.

---

:: id=limit-of-rational-sequence-06 kp=limit-of-rational-sequence d=2
? What happens to $\displaystyle a_n = \frac{n^2 + 1}{n + 3}$ as $n \to \infty$?

1. It converges to $0$ {mistake=degree-comparison-slip}
2. It converges to $1$ {mistake=infinity-over-infinity}
3. It diverges to $+\infty$
4. It converges to $\tfrac13$ {mistake=leading-term-slip}
5. It diverges because it oscillates {mistake=oscillation-missed}

**Correct:** 3
**Explain:** Dividing by $n$ gives $\dfrac{n + 1/n}{1 + 3/n}$, whose numerator grows without bound while the denominator tends to $1$.

---

:: id=limit-of-rational-sequence-07 kp=limit-of-rational-sequence d=2
? Find $\displaystyle\lim_{n\to\infty} \frac{6n^3 - n}{2n^3 + 5n^2}$.

**Answer:** 3
**Explain:** Divide by $n^3$: $\dfrac{6 - 1/n^2}{2 + 5/n} \to 3$.

---

:: id=limit-of-rational-sequence-08 kp=limit-of-rational-sequence d=3
? Find $\displaystyle\lim_{n\to\infty} \frac{(2n+1)(n-3)}{n^2 + 4}$.

**Answer:** 2
**Explain:** The numerator expands to $2n^2 - 5n - 3$, whose leading coefficient is $2$.
**Solution:**
**Step:** Expand: $(2n+1)(n-3) = 2n^2 - 5n - 3$.
**Step:** Divide by $n^2$: $\dfrac{2 - 5/n - 3/n^2}{1 + 4/n^2}$.
**Step:** The limit is $2/1 = 2$.

---

:: id=limit-of-rational-sequence-09 kp=limit-of-rational-sequence d=3
? Find $\displaystyle\lim_{n\to\infty} \frac{\sqrt{4n^2 + 1}}{n + 1}$.

**Answer:** 2
**Explain:** The square root behaves like $2n$ for large $n$.
**Solution:**
**Step:** Divide numerator and denominator by $n$; inside the root this is dividing by $n^2$.
**Step:** $\dfrac{\sqrt{4 + 1/n^2}}{1 + 1/n}$.
**Step:** As $n \to \infty$ this tends to $\dfrac{\sqrt4}{1} = 2$.

---

:: id=limit-of-rational-sequence-10 kp=limit-of-rational-sequence d=3
? Find $\displaystyle\lim_{n\to\infty} \frac{(3n - 1)^2}{n^2 + 2n}$.

**Answer:** 9
**Explain:** $(3n-1)^2 = 9n^2 - 6n + 1$, so the leading ratio is $9/1$.
**Solution:**
**Step:** Expand the numerator: $9n^2 - 6n + 1$.
**Step:** Divide by $n^2$: $\dfrac{9 - 6/n + 1/n^2}{1 + 2/n}$.
**Step:** The limit is $9$.

---

:: id=limit-of-rational-sequence-11 kp=limit-of-rational-sequence d=3
? What happens to $\displaystyle a_n = \frac{(-1)^n\, n}{n + 1}$ as $n \to \infty$?

1. It converges to $1$ {mistake=oscillation-missed}
2. It converges to $-1$ {mistake=oscillation-missed}
3. It converges to $0$ {mistake=degree-comparison-slip}
4. It diverges, because the terms alternate near $+1$ and $-1$
5. It diverges to $+\infty$ {mistake=infinity-over-infinity}

**Correct:** 4
**Explain:** The fraction $\dfrac{n}{n+1} \to 1$, so even-indexed terms approach $+1$ and odd-indexed terms approach $-1$. No single limit exists.

---

:: id=limit-of-rational-sequence-12 kp=limit-of-rational-sequence d=3
? Find $\displaystyle\lim_{n\to\infty} \frac{n^3 + 2n}{(n+1)(n^2+3)}$.

**Answer:** 1
**Explain:** The denominator expands to $n^3 + n^2 + 3n + 3$, with leading coefficient $1$.
**Solution:**
**Step:** $(n+1)(n^2+3) = n^3 + n^2 + 3n + 3$.
**Step:** Both numerator and denominator have degree $3$ and leading coefficient $1$.
**Step:** The limit is $1$.

---

:: id=limit-of-rational-sequence-13 kp=limit-of-rational-sequence d=3
? Find $\displaystyle\lim_{n\to\infty} \frac{(n+1)^2 - (n-1)^2}{n}$.

**Answer:** 4
**Explain:** The numerator is $4n$, so the quotient is the constant $4$.
**Solution:**
**Step:** $(n+1)^2 - (n-1)^2 = (n^2 + 2n + 1) - (n^2 - 2n + 1) = 4n$.
**Step:** $\dfrac{4n}{n} = 4$ for every $n$.
**Step:** So the limit is $4$.

---

:: id=limit-of-rational-sequence-14 kp=limit-of-rational-sequence d=4
? Find $\displaystyle\lim_{n\to\infty} \left(\sqrt{n^2 + 3n} - n\right)$. Give an exact fraction.

**Answer:** \frac{3}{2}
**Explain:** Multiply by the conjugate to remove the root.
**Solution:**
**Step:** Multiply and divide by $\sqrt{n^2+3n} + n$.
**Step:** The numerator becomes $(n^2 + 3n) - n^2 = 3n$.
**Step:** $\dfrac{3n}{\sqrt{n^2+3n} + n} = \dfrac{3}{\sqrt{1 + 3/n} + 1} \to \dfrac{3}{2}$.

---

:: id=limit-of-rational-sequence-15 kp=limit-of-rational-sequence d=4
? The sequence $\displaystyle a_n = \frac{p n^2 + n}{6n^2 + 3}$ converges to $\tfrac23$. Find $p$.

**Answer:** 4
**Explain:** The limit is $p/6$, so $p/6 = 2/3$ gives $p = 4$.
**Solution:**
**Step:** The degrees match, so the limit is the ratio of leading coefficients $p/6$.
**Step:** Set $p/6 = 2/3$.
**Step:** $p = 4$.

---

:: id=limit-of-rational-sequence-16 kp=limit-of-rational-sequence d=5
? Find $\displaystyle\lim_{n\to\infty} \sqrt{n}\left(\sqrt{n+1} - \sqrt{n}\right)$. Give an exact fraction.

**Answer:** \frac{1}{2}
**Explain:** The conjugate turns the difference of roots into $1/(\sqrt{n+1}+\sqrt n)$.
**Solution:**
**Step:** $\sqrt{n+1} - \sqrt n = \dfrac{1}{\sqrt{n+1} + \sqrt n}$.
**Step:** The expression is $\dfrac{\sqrt n}{\sqrt{n+1} + \sqrt n} = \dfrac{1}{\sqrt{1 + 1/n} + 1}$.
**Step:** As $n \to \infty$ this tends to $\tfrac12$.

---

:: id=limit-by-growth-rates-01 kp=limit-by-growth-rates d=1
? Find $\displaystyle\lim_{n\to\infty} \frac{\ln n}{n}$.

**Answer:** 0
**Explain:** Powers of $n$ outgrow logarithms.

---

:: id=limit-by-growth-rates-02 kp=limit-by-growth-rates d=1
? What happens to $\displaystyle \frac{2^n}{n^5}$ as $n \to \infty$?

1. It tends to $0$ {mistake=growth-order-reversed}
2. It tends to $1$ {mistake=infinity-over-infinity}
3. It tends to $\tfrac{2}{5}$ {mistake=leading-term-slip}
4. It diverges to $+\infty$
5. It oscillates and diverges {mistake=oscillation-missed}

**Correct:** 4
**Explain:** Any exponential $a^n$ with $a > 1$ eventually outgrows every fixed power of $n$.

---

:: id=limit-by-growth-rates-03 kp=limit-by-growth-rates d=2
? Find $\displaystyle\lim_{n\to\infty} \frac{2^n + n^3}{3\cdot 2^n}$. Give an exact fraction.

**Answer:** \frac{1}{3}
**Explain:** Divide by $2^n$: $\dfrac{1 + n^3/2^n}{3} \to \dfrac13$.

---

:: id=limit-by-growth-rates-04 kp=limit-by-growth-rates d=2
? Find $\displaystyle\lim_{n\to\infty} \frac{(n+1)!}{n!\,n}$.

**Answer:** 1
**Explain:** $(n+1)!/n! = n + 1$, so the quotient is $(n+1)/n \to 1$.

---

:: id=limit-by-growth-rates-05 kp=limit-by-growth-rates d=2
? Find $\displaystyle\lim_{n\to\infty} \frac{n^{10}}{1.5^{\,n}}$.

**Answer:** 0
**Explain:** The exponential $1.5^n$ eventually beats $n^{10}$.

---

:: id=limit-by-growth-rates-06 kp=limit-by-growth-rates d=2
? What happens to $\displaystyle \frac{n!}{10^n}$ as $n \to \infty$?

1. It tends to $0$ {mistake=growth-order-reversed}
2. It diverges to $+\infty$
3. It tends to $1$ {mistake=infinity-over-infinity}
4. It tends to $\tfrac{1}{10}$ {mistake=leading-term-slip}
5. It oscillates {mistake=oscillation-missed}

**Correct:** 2
**Explain:** Once $n > 10$ each new factor of $n!$ exceeds the factor $10$ in the denominator, so the ratio eventually grows without bound.

---

:: id=limit-by-growth-rates-07 kp=limit-by-growth-rates d=3
? Find $\displaystyle\lim_{n\to\infty} \frac{3^n + 4^n}{4^n}$.

**Answer:** 1
**Explain:** The expression equals $(3/4)^n + 1$ and $(3/4)^n \to 0$.
**Solution:**
**Step:** Split the fraction: $\dfrac{3^n}{4^n} + 1$.
**Step:** $(3/4)^n \to 0$ because $|3/4| < 1$.
**Step:** The limit is $1$.

---

:: id=limit-by-growth-rates-08 kp=limit-by-growth-rates d=3
? Find $\displaystyle\lim_{n\to\infty} \frac{5^{n+1} - 2^n}{5^n + 3}$.

**Answer:** 5
**Explain:** Write $5^{n+1} = 5\cdot 5^n$ and divide by $5^n$.
**Solution:**
**Step:** $5^{n+1} = 5 \cdot 5^n$.
**Step:** Divide top and bottom by $5^n$: $\dfrac{5 - (2/5)^n}{1 + 3/5^n}$.
**Step:** The limit is $5$.

---

:: id=limit-by-growth-rates-09 kp=limit-by-growth-rates d=3
? Find $\displaystyle\lim_{n\to\infty} \frac{(n+2)!}{n!\, n^2}$.

**Answer:** 1
**Explain:** $(n+2)!/n! = (n+1)(n+2)$, and $(n+1)(n+2)/n^2 \to 1$.
**Solution:**
**Step:** $(n+2)! = (n+2)(n+1)\,n!$.
**Step:** The quotient is $\dfrac{(n+1)(n+2)}{n^2} = \dfrac{n^2 + 3n + 2}{n^2}$.
**Step:** The limit is $1$.

---

:: id=limit-by-growth-rates-10 kp=limit-by-growth-rates d=3
? Find $\displaystyle\lim_{n\to\infty} \frac{\ln\left(n^3\right)}{\ln n}$.

**Answer:** 3
**Explain:** $\ln(n^3) = 3\ln n$, so the ratio is the constant $3$.

---

:: id=limit-by-growth-rates-11 kp=limit-by-growth-rates d=3
? Which sequence grows fastest as $n \to \infty$?

1. $n^{100}$ {mistake=growth-order-reversed}
2. $1.1^{\,n}$ {mistake=growth-order-reversed}
3. $n!$
4. $100^{\,n}$ {mistake=growth-order-reversed}
5. $\ln(n^{1000})$ {mistake=growth-order-reversed}

**Correct:** 3
**Explain:** Factorials eventually exceed every exponential $a^n$, which in turn exceed every power of $n$, which exceed logarithms.

---

:: id=limit-by-growth-rates-12 kp=limit-by-growth-rates d=4
? Find $\displaystyle\lim_{n\to\infty} n^{1/n}$.

**Answer:** 1
**Explain:** $n^{1/n} = e^{(\ln n)/n}$ and $(\ln n)/n \to 0$.
**Solution:**
**Step:** Write $n^{1/n} = e^{\frac{\ln n}{n}}$.
**Step:** Since $\ln n \ll n$, the exponent tends to $0$.
**Step:** So the limit is $e^0 = 1$.

---

:: id=limit-by-growth-rates-13 kp=limit-by-growth-rates d=4
? Find $\displaystyle\lim_{n\to\infty} \frac{9^{n}}{3^{2n} + n^{5}}$.

**Answer:** 1
**Explain:** $3^{2n} = 9^n$, so divide by $9^n$ and note $n^5/9^n \to 0$.
**Solution:**
**Step:** $3^{2n} = 9^n$.
**Step:** Divide top and bottom by $9^n$: $\dfrac{1}{1 + n^5/9^n}$.
**Step:** $n^5/9^n \to 0$, so the limit is $1$.

---

:: id=limit-by-growth-rates-14 kp=limit-by-growth-rates d=4
? Find $\displaystyle\lim_{n\to\infty} \frac{(n+1)! + (n+2)!}{(n+1)!\; n}$.

**Answer:** 1
**Explain:** Factor $(n+1)!$: the numerator is $(n+1)!\,\bigl(1 + (n+2)\bigr)$.
**Solution:**
**Step:** $(n+2)! = (n+2)(n+1)!$.
**Step:** The quotient is $\dfrac{1 + (n+2)}{n} = \dfrac{n + 3}{n}$.
**Step:** The limit is $1$.

---

:: id=limit-by-growth-rates-15 kp=limit-by-growth-rates d=4
? Find $\displaystyle\lim_{n\to\infty} \frac{2^{n+1} + 3^{n}}{3^{n+1} - 2^{n}}$. Give an exact fraction.

**Answer:** \frac{1}{3}
**Explain:** Divide by $3^n$ and note $(2/3)^n \to 0$.
**Solution:**
**Step:** Divide numerator and denominator by $3^n$.
**Step:** $\dfrac{2(2/3)^n + 1}{3 - (2/3)^n}$.
**Step:** As $(2/3)^n \to 0$ this tends to $\tfrac13$.

---

:: id=limit-by-growth-rates-16 kp=limit-by-growth-rates d=5
? Find $\displaystyle\lim_{n\to\infty} \frac{\ln\left(2^n + 3^n\right)}{n}$. Give your answer to $3$ decimal places.

**Answer:** 1.099
**Tolerance:** 0.0006
**Explain:** $3^n$ dominates inside the log, so the limit is $\ln 3 \approx 1.0986$.
**Solution:**
**Step:** Factor out the dominant term: $2^n + 3^n = 3^n\bigl(1 + (2/3)^n\bigr)$.
**Step:** $\ln(2^n + 3^n) = n\ln 3 + \ln\bigl(1 + (2/3)^n\bigr)$.
**Step:** Divide by $n$: $\ln 3 + \dfrac{\ln(1 + (2/3)^n)}{n} \to \ln 3 \approx 1.099$.

---

:: id=limit-by-squeeze-01 kp=limit-by-squeeze d=1
? Find $\displaystyle\lim_{n\to\infty} \frac{\sin n}{n}$.

**Answer:** 0
**Explain:** $-\dfrac1n \le \dfrac{\sin n}{n} \le \dfrac1n$ and both bounds tend to $0$.

---

:: id=limit-by-squeeze-02 kp=limit-by-squeeze d=1
? Find $\displaystyle\lim_{n\to\infty} \frac{(-1)^n}{n}$.

**Answer:** 0
**Explain:** The absolute value is $1/n \to 0$.

---

:: id=limit-by-squeeze-03 kp=limit-by-squeeze d=2
? Find $\displaystyle\lim_{n\to\infty} \frac{3 + \sin n}{n}$.

**Answer:** 0
**Explain:** The numerator stays between $2$ and $4$, so the quotient is between $2/n$ and $4/n$.

---

:: id=limit-by-squeeze-04 kp=limit-by-squeeze d=2
? Find $\displaystyle\lim_{n\to\infty} \frac{2n + (-1)^n}{3n}$. Give an exact fraction.

**Answer:** \frac{2}{3}
**Explain:** The expression is $\tfrac23 + \dfrac{(-1)^n}{3n}$ and the second part tends to $0$.

---

:: id=limit-by-squeeze-05 kp=limit-by-squeeze d=2
? Find $\displaystyle\lim_{n\to\infty} \frac{n\cos n}{n^2 + 1}$.

**Answer:** 0
**Explain:** $\left|\dfrac{n\cos n}{n^2+1}\right| \le \dfrac{n}{n^2+1} \to 0$.

---

:: id=limit-by-squeeze-06 kp=limit-by-squeeze d=2
? What happens to $\displaystyle a_n = \sin\!\left(\frac{n\pi}{2}\right)$ as $n \to \infty$?

1. It converges to $0$ {mistake=squeeze-bound-wrong}
2. It converges to $1$ {mistake=oscillation-missed}
3. It diverges, cycling through $1, 0, -1, 0, \dots$
4. It diverges to $+\infty$ {mistake=infinity-over-infinity}
5. It converges to $\tfrac12$ {mistake=squeeze-bound-wrong}

**Correct:** 3
**Explain:** The terms repeat $1, 0, -1, 0$ forever. Nothing shrinks them, so there is no limit.

---

:: id=limit-by-squeeze-07 kp=limit-by-squeeze d=3
? Find $\displaystyle\lim_{n\to\infty} \frac{\sin\left(n^2\right)}{\sqrt{n}}$.

**Answer:** 0
**Explain:** Whatever $n^2$ is, $|\sin| \le 1$, so $\left|\dfrac{\sin(n^2)}{\sqrt n}\right| \le \dfrac{1}{\sqrt n}$.
**Solution:**
**Step:** The sine factor satisfies $-1 \le \sin(n^2) \le 1$.
**Step:** So the sequence is squeezed between $-1/\sqrt n$ and $1/\sqrt n$.
**Step:** Both bounds tend to $0$.

---

:: id=limit-by-squeeze-08 kp=limit-by-squeeze d=3
? Find $\displaystyle\lim_{n\to\infty} \frac{2^n \sin n}{3^n}$.

**Answer:** 0
**Explain:** The magnitude is at most $(2/3)^n \to 0$.
**Solution:**
**Step:** $\left|\dfrac{2^n \sin n}{3^n}\right| \le \left(\dfrac23\right)^n$.
**Step:** $(2/3)^n \to 0$.
**Step:** The squeeze gives $0$.

---

:: id=limit-by-squeeze-09 kp=limit-by-squeeze d=3
? Find $\displaystyle\lim_{n\to\infty} \frac{\lfloor \sqrt2\, n \rfloor}{n}$ to $3$ decimal places. Here $\lfloor x\rfloor$ is the greatest integer not exceeding $x$.

**Answer:** 1.414
**Tolerance:** 0.0006
**Explain:** $\sqrt2 n - 1 < \lfloor \sqrt2 n\rfloor \le \sqrt2 n$, so the quotient is squeezed to $\sqrt 2$.
**Solution:**
**Step:** By definition $\sqrt2\,n - 1 < \lfloor\sqrt2\,n\rfloor \le \sqrt2\,n$.
**Step:** Divide by $n$: $\sqrt2 - \dfrac1n < \dfrac{\lfloor\sqrt2 n\rfloor}{n} \le \sqrt2$.
**Step:** Both bounds tend to $\sqrt 2 \approx 1.414$.

---

:: id=limit-by-squeeze-10 kp=limit-by-squeeze d=3
? Find $\displaystyle\lim_{n\to\infty} \frac{n + \cos n}{n + \sin n}$.

**Answer:** 1
**Explain:** Divide by $n$: $\dfrac{1 + \cos n / n}{1 + \sin n / n}$, and both fractions $\to 0$.
**Solution:**
**Step:** Divide numerator and denominator by $n$.
**Step:** $\dfrac{\cos n}{n} \to 0$ and $\dfrac{\sin n}{n} \to 0$ by the squeeze.
**Step:** So the quotient tends to $\dfrac{1 + 0}{1 + 0} = 1$.

---

:: id=limit-by-squeeze-11 kp=limit-by-squeeze d=3
? Find $\displaystyle\lim_{n\to\infty} \left(\frac{\sin n}{2}\right)^{n}$.

**Answer:** 0
**Explain:** Since $|\sin n/2| \le \tfrac12$, the magnitude is at most $(1/2)^n \to 0$.
**Solution:**
**Step:** $\left|\dfrac{\sin n}{2}\right| \le \dfrac12$.
**Step:** So $\left|\left(\dfrac{\sin n}{2}\right)^{n}\right| \le \left(\dfrac12\right)^{n}$.
**Step:** The squeeze gives limit $0$.

---

:: id=limit-by-squeeze-12 kp=limit-by-squeeze d=4
? Find $\displaystyle\lim_{n\to\infty} \sqrt[n]{2^n + 3^n}$.

**Answer:** 3
**Explain:** $3^n \le 2^n + 3^n \le 2\cdot 3^n$, so the $n$th root is between $3$ and $3\cdot 2^{1/n}$.
**Solution:**
**Step:** $3^n \le 2^n + 3^n \le 2\cdot 3^n$.
**Step:** Take $n$th roots: $3 \le \sqrt[n]{2^n+3^n} \le 3\cdot 2^{1/n}$.
**Step:** As $2^{1/n} \to 1$, both bounds tend to $3$.

---

:: id=limit-by-squeeze-13 kp=limit-by-squeeze d=4
? Find $\displaystyle\lim_{n\to\infty} \sqrt[n]{5 + \sin n}$.

**Answer:** 1
**Explain:** $4 \le 5 + \sin n \le 6$, so the $n$th root is between $4^{1/n}$ and $6^{1/n}$, both tending to $1$.
**Solution:**
**Step:** $4 \le 5 + \sin n \le 6$.
**Step:** Take $n$th roots: $4^{1/n} \le \sqrt[n]{5+\sin n} \le 6^{1/n}$.
**Step:** $c^{1/n} \to 1$ for every positive constant $c$.

---

:: id=limit-by-squeeze-14 kp=limit-by-squeeze d=4
? Find $\displaystyle\lim_{n\to\infty} \sqrt[n]{1^n + 2^n + 3^n + 4^n}$.

**Answer:** 4
**Explain:** $4^n \le \text{sum} \le 4\cdot 4^n$, so the root is squeezed to $4$.
**Solution:**
**Step:** Each of the four terms is at most $4^n$, so the sum is at most $4\cdot 4^n$.
**Step:** The sum is at least $4^n$.
**Step:** Taking $n$th roots: $4 \le \sqrt[n]{\text{sum}} \le 4\cdot 4^{1/n}$.
**Step:** Since $4^{1/n} \to 1$, both bounds tend to $4$.

---

:: id=limit-by-squeeze-15 kp=limit-by-squeeze d=5
? Find $\displaystyle\lim_{n\to\infty} \left(\frac{n}{n^2 + 1} + \frac{n}{n^2 + 2} + \cdots + \frac{n}{n^2 + n}\right)$.

**Answer:** 1
**Explain:** There are $n$ terms, each between $\dfrac{n}{n^2+n}$ and $\dfrac{n}{n^2+1}$.
**Solution:**
**Step:** Each term lies between the smallest, $\dfrac{n}{n^2 + n}$, and the largest, $\dfrac{n}{n^2 + 1}$.
**Step:** With $n$ terms the sum is between $\dfrac{n^2}{n^2 + n}$ and $\dfrac{n^2}{n^2 + 1}$.
**Step:** Both bounds tend to $1$, so the limit is $1$.

---

:: id=limit-by-squeeze-16 kp=limit-by-squeeze d=5
? Find $\displaystyle\lim_{n\to\infty} \frac{n^2 + n\cos n}{n^2 + 2n\sin n + 3}$.

**Answer:** 1
**Explain:** Divide by $n^2$; the terms $\cos n / n$ and $2\sin n / n$ are squeezed to $0$.
**Solution:**
**Step:** Divide numerator and denominator by $n^2$: $\dfrac{1 + \cos n / n}{1 + 2\sin n/n + 3/n^2}$.
**Step:** $|\cos n/n| \le 1/n$ and $|2\sin n/n| \le 2/n$.
**Step:** All the small terms tend to $0$, so the limit is $1$.
