---
topic: improper-exponential-integrals
title: Improper integrals of exponentials
order: 233
kps:
  - key: improper-exponential-integrals
    title: "Improper integrals of eᵖˣ⁺ᵠ and bᵖˣ⁺ᵠ, with or without a substitution"
    prerequisites: [improper-integrals, exponential-linear-substitution, ftc-exponentials]
---

# Lesson: full
:: id=improper-exponential-integrals-lesson minutes=16 title="Improper integrals of exponentials"

## Letting an exponential run off to infinity
:: role=tutorial kp=improper-exponential-integrals

An exponential is the friendliest function for an improper integral, because its end behaviour is simple. Think of the graph of $y = e^{x}$:

- as $x\to-\infty$ the curve sinks onto the axis, so $e^{x}\to 0$;
- as $x\to\infty$ it shoots up, so $e^{x}\to\infty$.

A negative exponent flips the picture: $e^{-x}\to 0$ as $x\to\infty$ and $e^{-x}\to\infty$ as $x\to-\infty$. So an exponential has a finite area on one side only, the side where it dies out.

The procedure is the one from the last lesson: put a letter on the unbounded end, integrate as usual, then take the limit. For example, with the lower end unbounded:

$$\int_{-\infty}^{3} e^{x}\,dx = \lim_{a\to-\infty}\Big[e^{x}\Big]_a^3 = \lim_{a\to-\infty}\left(e^{3} - e^{a}\right) = e^{3} - 0 = e^{3}.$$

The only new fact is the limit of the exponential, $e^{a}\to 0$ as $a\to-\infty$. The area under $e^{x}$ to the left of $x=3$ is finite, and it equals $e^{3}$.

---

:: role=check kp=improper-exponential-integrals id=improper-exponential-integrals-lesson-check-0a
? $\displaystyle\int_{-\infty}^{0} e^{x}\,dx = A$. Find $A$.

**Answer:** 1

**Solution:**
**Step:** The lower limit is unbounded, so the integral is $\displaystyle\lim_{a\to-\infty}\int_a^0 e^{x}\,dx = \lim_{a\to-\infty}\Big[e^{x}\Big]_a^0$, because $e^{x}$ is its own antiderivative.
**Step:** Upper minus lower gives $\lim_{a\to-\infty}\left(e^{0} - e^{a}\right) = 1 - 0 = 1$, since $e^{a}\to0$ as $a\to-\infty$. So $A = 1$.

---

## Example: an exponential with a decaying exponent
:: role=example kp=improper-exponential-integrals id=improper-exponential-integrals-sec1

Calculate $\displaystyle\int_{-2}^{\infty} e^{-4x}\,dx$.

**Step 1: recall the antiderivative.** For an exponent that is linear in $x$, the rule from the last lesson is

$$\int e^{px+q}\,dx = \dfrac1p\,e^{px+q} + C,$$

where $p$ is the number multiplying $x$ in the exponent. Here $p = -4$ and $q = 0$.

**Step 2: put a letter on the unbounded end.** The upper limit is $\infty$, so

$$\int_{-2}^{\infty} e^{-4x}\,dx = \lim_{a\to\infty}\int_{-2}^{a} e^{-4x}\,dx = \lim_{a\to\infty}\left[-\dfrac14\,e^{-4x}\right]_{-2}^{a}.$$

**Step 3: substitute the limits.** Upper minus lower:

$$\lim_{a\to\infty}\left(-\dfrac14\,e^{-4a} + \dfrac14\,e^{8}\right).$$

**Step 4: take the limit.** As $a\to\infty$ the exponent $-4a\to-\infty$, so $e^{-4a}\to0$. The first term vanishes and what is left is

$$\int_{-2}^{\infty} e^{-4x}\,dx = \dfrac{e^{8}}{4}.$$

**Step 5: check.** The integrand $e^{-4x}$ is positive, so the area must be positive, and $\dfrac{e^8}{4}$ is. It is large because the lower limit $-2$ sits where $e^{-4x}$ is already huge ($e^{8}$).

---

:: role=check kp=improper-exponential-integrals id=improper-exponential-integrals-lesson-check-1a
? $\displaystyle\int_{0}^{\infty} e^{-5x}\,dx = A$. Find $A$.

**Answer:** 0.2

**Solution:**
**Step:** With $p = -5$ the antiderivative is $-\dfrac15 e^{-5x}$, so the integral is $\displaystyle\lim_{a\to\infty}\left[-\dfrac15 e^{-5x}\right]_0^a = \lim_{a\to\infty}\left(-\dfrac15 e^{-5a} + \dfrac15 e^{0}\right)$.
**Step:** $e^{-5a}\to0$ as $a\to\infty$, so the value is $\dfrac15 = 0.2$.

---

:: role=check kp=improper-exponential-integrals id=improper-exponential-integrals-lesson-check-1b
? $\displaystyle\int_{-\infty}^{1} 6e^{2x}\,dx = A$. Give $A$ to 4 decimal places.

**Answer:** 22.1672
**Tolerance:** 0.00005

**Solution:**
**Step:** The lower limit is unbounded, so we use $\displaystyle\lim_{a\to-\infty}\int_a^1 6e^{2x}\,dx$. With $p = 2$ the antiderivative is $6\cdot\dfrac12 e^{2x} = 3e^{2x}$.
**Step:** Upper minus lower: $\lim_{a\to-\infty}\left(3e^{2} - 3e^{2a}\right) = 3e^2 - 0$, because $2a\to-\infty$ makes $e^{2a}\to0$. So $A = 3e^2 \approx 22.1672$.

---

## Exponentials with another base
:: role=tutorial kp=improper-exponential-integrals

An exponential does not have to use $e$. The same procedure works for $b^{x}$ with any base $b>0$, using the rule from the last lesson:

$$\int b^{px+q}\,dx = \dfrac{1}{p\ln b}\,b^{px+q} + C.$$

The end behaviour depends on the base. If $b>1$ then $b^{x}\to0$ as $x\to-\infty$ and $b^{x}\to\infty$ as $x\to\infty$, exactly like $e^{x}$. If $0<b<1$ it is the other way round, because $\left(\tfrac12\right)^{x} = 2^{-x}$.

The final answer carries a factor $\dfrac1{\ln b}$, so it is not a whole number or a power of $e$.

---

## Example: an unbounded lower limit with base 3
:: role=example kp=improper-exponential-integrals id=improper-exponential-integrals-sec2

Calculate $\displaystyle\int_{-\infty}^{0} 5\cdot 3^{2x+1}\,dx$.

**Step 1: recall the antiderivative.** For $b^{px+q}$ the rule is $\dfrac{1}{p\ln b}\,b^{px+q}$. Here $b = 3$, $p = 2$ and $q = 1$, so the antiderivative of $3^{2x+1}$ is $\dfrac{3^{2x+1}}{2\ln 3}$. The constant $5$ just comes along.

**Step 2: put a letter on the unbounded end.** The lower limit is $-\infty$:

$$\int_{-\infty}^{0} 5\cdot 3^{2x+1}\,dx = 5\lim_{a\to-\infty}\left[\dfrac{3^{2x+1}}{2\ln 3}\right]_a^{0}.$$

**Step 3: substitute the limits.** Upper minus lower:

$$\dfrac{5}{2\ln 3}\lim_{a\to-\infty}\left(3^{1} - 3^{2a+1}\right).$$

**Step 4: take the limit.** The base is bigger than $1$ and $2a+1\to-\infty$, so $3^{2a+1}\to0$. That leaves

$$\dfrac{5}{2\ln 3}\cdot 3 = \dfrac{15}{2\ln 3}\approx 6.8268.$$

**Step 5: check.** The integrand is positive and $\ln 3\approx1.1$ is a small positive number, so a value of a few units is believable.

---

:: role=check kp=improper-exponential-integrals id=improper-exponential-integrals-lesson-check-2a
? $\displaystyle\int_{-\infty}^{0} 2^{x}\,dx = A$. Give $A$ to 4 decimal places.

**Answer:** 1.4427
**Tolerance:** 0.00005

**Solution:**
**Step:** With $b = 2$, $p = 1$, $q = 0$ the antiderivative is $\dfrac{2^{x}}{\ln 2}$, so the integral is $\displaystyle\lim_{a\to-\infty}\left[\dfrac{2^{x}}{\ln2}\right]_a^0 = \lim_{a\to-\infty}\dfrac{1 - 2^{a}}{\ln 2}$.
**Step:** $2^{a}\to0$ as $a\to-\infty$, so $A = \dfrac{1}{\ln 2}\approx1.4427$.

---

:: role=check kp=improper-exponential-integrals id=improper-exponential-integrals-lesson-check-2b
? $\displaystyle\int_{0}^{\infty} 4\cdot\left(\dfrac13\right)^{x}\,dx = A$. Give $A$ to 4 decimal places.

**Answer:** 3.6410
**Tolerance:** 0.00005

**Solution:**
**Step:** The base is $\tfrac13<1$, so $\left(\tfrac13\right)^{x}\to0$ as $x\to\infty$ and the upper limit is the safe side. The antiderivative of $\left(\tfrac13\right)^{x}$ is $\dfrac{(1/3)^{x}}{\ln(1/3)} = -\dfrac{(1/3)^{x}}{\ln 3}$.
**Step:** Upper minus lower: $4\lim_{a\to\infty}\left(-\dfrac{(1/3)^{a}}{\ln 3} + \dfrac{1}{\ln 3}\right) = \dfrac{4}{\ln 3}\approx3.6410$.

---

## A substitution first
:: role=tutorial kp=improper-exponential-integrals

Sometimes the exponent is not linear, but its derivative sits next to the exponential. For $x^{3}\cdot 2^{-x^{4}}$, the exponent is $-x^4$ and $x^3$ is, up to a constant, its derivative. A **substitution** $u = x^{4}$ turns it into a plain exponential.

Substitution works in an improper integral just as before. Rewrite $dx$, then **convert the limits** with the rule for $u$: plug each limit into $u(x)$ and write what the new limit becomes. A table keeps it tidy.

Watch the direction of the infinity. For $u = x^{4}$, $x\to\infty$ gives $u\to\infty$. But for $u = x^{2}$, the limit $x\to-\infty$ gives $u\to+\infty$ too, so a lower limit can become an upper one. Convert each limit before doing anything else.

---

:: role=check kp=improper-exponential-integrals id=improper-exponential-integrals-lesson-check-3pre
? We substitute $u = x^{3}$ in $\displaystyle\int_{-\infty}^{0} x^{2}\,e^{x^{3}}\,dx$. What does the lower limit $x\to-\infty$ become?

1. $u\to 0$
2. $u\to -\infty$
3. $u\to \infty$
4. $u\to -1$
5. $u$ has no limit

**Correct:** 2

**Solution:**
**Step:** To convert a limit we plug it into the rule $u = x^{3}$. A very large negative number cubed is still a very large negative number.
**Step:** So $x\to-\infty$ gives $u\to-\infty$. The limits stay in the same order, and the integral becomes $\tfrac13\displaystyle\int_{-\infty}^{0} e^{u}\,du$. Option 2.

---

## Example: an exponential with a substitution
:: role=example kp=improper-exponential-integrals id=improper-exponential-integrals-sec3

Calculate $\displaystyle\int_{1}^{\infty} x^{2}\cdot 3^{-x^{3}}\,dx$.

**Step 1: choose $u$.** The exponent is $-x^{3}$, and $x^{2}$ is (a multiple of) its derivative, so let $u = x^{3}$. Then $\dfrac{du}{dx} = 3x^{2}$, which gives $x^{2}\,dx = \dfrac13\,du$.

**Step 2: convert the limits.** At $x = 1$, $u = 1$. As $x\to\infty$, $u\to\infty$.

| $x$ | $1$ | $\infty$ |
|---|---|---|
| $u$ | $1$ | $\infty$ |

**Step 3: rewrite the integral in $u$.**

$$\int_{1}^{\infty} x^{2}\cdot 3^{-x^{3}}\,dx = \dfrac13\int_{1}^{\infty} 3^{-u}\,du.$$

**Step 4: integrate with a letter.** With $b = 3$ and $p = -1$, the antiderivative of $3^{-u}$ is $\dfrac{3^{-u}}{-\ln 3}$:

$$\dfrac13\lim_{a\to\infty}\left[-\dfrac{3^{-u}}{\ln 3}\right]_1^{a} = -\dfrac{1}{3\ln 3}\lim_{a\to\infty}\left(3^{-a} - 3^{-1}\right).$$

**Step 5: take the limit.** $3^{-a}\to0$ as $a\to\infty$, so the value is

$$-\dfrac{1}{3\ln 3}\left(0 - \dfrac13\right) = \dfrac{1}{9\ln 3}\approx 0.1011.$$

**Step 6: check.** The integrand is positive and the area is small and positive, as expected since $3^{-x^3}$ collapses quickly once $x>1$.

---

:: role=check kp=improper-exponential-integrals id=improper-exponential-integrals-lesson-check-3a
? $\displaystyle\int_{0}^{\infty} x\,e^{-3x^{2}}\,dx = A$. Find $A$ to 4 decimal places.

**Answer:** 0.1667
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $u = 3x^{2}$, so $du = 6x\,dx$ and $x\,dx = \dfrac16\,du$. The limits convert to $x=0\to u=0$ and $x\to\infty\to u\to\infty$, so the integral is $\dfrac16\displaystyle\int_0^\infty e^{-u}\,du$.
**Step:** $\displaystyle\int_0^\infty e^{-u}\,du = \lim_{a\to\infty}\left(1 - e^{-a}\right) = 1$, so $A = \dfrac16\approx0.1667$.

---

:: role=check kp=improper-exponential-integrals id=improper-exponential-integrals-lesson-check-3b
? $\displaystyle\int_{-\infty}^{0} x^{2}\cdot 2^{x^{3}}\,dx = A$. Find $A$ to 4 decimal places.

**Answer:** 0.4809
**Tolerance:** 0.00005

**Solution:**
**Step:** Let $u = x^{3}$, so $x^{2}\,dx = \dfrac13\,du$. Both limits stay in place: $x\to-\infty$ gives $u\to-\infty$ and $x = 0$ gives $u = 0$. The integral is $\dfrac13\displaystyle\int_{-\infty}^{0} 2^{u}\,du$.
**Step:** The antiderivative of $2^{u}$ is $\dfrac{2^{u}}{\ln2}$, and $2^{a}\to0$ as $a\to-\infty$, so the value is $\dfrac13\cdot\dfrac{1}{\ln 2}\approx0.4809$.

---

# Lesson: recap
:: id=improper-exponential-integrals-recap minutes=4 title="Improper integrals of exponentials"

## Improper exponentials in short
:: role=tutorial kp=improper-exponential-integrals

Put a letter on the unbounded end, integrate with

$$\int e^{px+q}\,dx = \dfrac1p\,e^{px+q} + C,\qquad \int b^{px+q}\,dx = \dfrac{1}{p\ln b}\,b^{px+q} + C,$$

then take the limit. The exponential dies out on one side only: $e^{px+q}\to0$ when $px\to-\infty$. When the integrand is $f'(x)\,e^{f(x)}$-shaped, substitute and convert the limits. A well-known case is the exponential density: for $\lambda>0$,

$$\int_0^\infty \lambda e^{-\lambda x}\,dx = \lim_{a\to\infty}\left[-e^{-\lambda x}\right]_0^a = 1.$$

**Fresh example.** $\displaystyle\int_{-\infty}^{0} 4\cdot 5^{3x}\,dx = 4\lim_{a\to-\infty}\left[\dfrac{5^{3x}}{3\ln5}\right]_a^0 = \dfrac{4}{3\ln 5}\left(1 - 0\right) = \dfrac{4}{3\ln 5}\approx0.8284.$
