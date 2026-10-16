---
topic: exponential-linear-substitution
title: Exponentials with a linear exponent
order: 231
kps:
  - key: exponential-linear-substitution
    title: "Integrating eᵖˣ⁺ᵠ and aᵖˣ⁺ᵠ by substitution"
    prerequisites: [integrating-exponentials]
---

# Lesson: full
:: id=exponential-linear-substitution-lesson minutes=14 title="Exponentials with a linear exponent"

## When the exponent is not just x
:: role=tutorial kp=exponential-linear-substitution

We know $\int e^x\,dx = e^x + C$. What about $\int e^{3x}\,dx$? The exponent is $3x$, not $x$, so the rule does not apply directly. A **substitution** fixes that: rename the exponent as a new variable, so the integral looks like the one we already know.

Let $u = 3x$. Differentiating gives

$$\dfrac{du}{dx} = 3 \quad\Longrightarrow\quad dx = \dfrac13\,du.$$

Now replace $3x$ by $u$ and $dx$ by $\tfrac13\,du$, then integrate in $u$:

$$\int e^{3x}\,dx = \int e^{u}\cdot\dfrac13\,du = \dfrac13\int e^{u}\,du = \dfrac13\,e^{u} + C = \dfrac13\,e^{3x} + C.$$

The last step puts $3x$ back in place of $u$, because the question was asked in $x$.

Always check by differentiating the answer. The chain rule gives

$$\dfrac{d}{dx}\left(\dfrac13\,e^{3x}\right) = \dfrac13\cdot e^{3x}\cdot 3 = e^{3x},$$

which is the original integrand. The factor $3$ from the chain rule cancels the $\tfrac13$ we introduced.

---

## Example: eᵖˣ⁺ᵠ with a negative coefficient
:: role=example kp=exponential-linear-substitution id=exponential-linear-substitution-sec1

Calculate $\displaystyle\int e^{7-2x}\,dx$.

**Step 1: spot the pattern.** The exponent $7 - 2x$ is linear in $x$ (a number times $x$, plus a number), so a substitution turns the integral into $\int e^u\,du$.

**Step 2: choose $u$ and find $dx$.** Let $u$ be the whole exponent, $u = 7 - 2x$. Then

$$\dfrac{du}{dx} = -2 \quad\Longrightarrow\quad dx = -\dfrac12\,du.$$

The minus sign comes along with the factor.

**Step 3: substitute and integrate.** Replace the exponent by $u$ and $dx$ by $-\tfrac12\,du$:

$$\int e^{7-2x}\,dx = \int e^{u}\cdot\left(-\dfrac12\right)du = -\dfrac12\int e^{u}\,du = -\dfrac12\,e^{u} + C.$$

**Step 4: go back to $x$.** Put $u = 7 - 2x$ back:

$$\int e^{7-2x}\,dx = -\dfrac12\,e^{7-2x} + C.$$

**Step 5: check.** Differentiate: $-\dfrac12\cdot e^{7-2x}\cdot(-2) = e^{7-2x}$. The two minus signs cancel and we land on the integrand.

---

:: role=check kp=exponential-linear-substitution id=exponential-linear-substitution-lesson-check-1a
? $\displaystyle\int e^{6x}\,dx = A\,e^{6x} + C$. Find $A$.

**Answer:** \frac{1}{6}

**Solution:**
**Step:** The exponent $6x$ is linear, so let $u = 6x$. Then $\dfrac{du}{dx} = 6$, so $dx = \dfrac16\,du$.
**Step:** $\int e^{6x}\,dx = \dfrac16\int e^{u}\,du = \dfrac16\,e^{u} + C = \dfrac16\,e^{6x} + C$, so $A = \dfrac16$. Check: the chain rule gives $\dfrac16\cdot e^{6x}\cdot 6 = e^{6x}$.

---

:: role=check kp=exponential-linear-substitution id=exponential-linear-substitution-lesson-check-1b
? $\displaystyle\int 10\,e^{-5x}\,dx = A\,e^{-5x} + C$. Find $A$.

**Answer:** -2

**Solution:**
**Step:** The constant $10$ stays in front. For the exponent let $u = -5x$, so $\dfrac{du}{dx} = -5$ and $dx = -\dfrac15\,du$.
**Step:** $\int 10\,e^{-5x}\,dx = 10\cdot\left(-\dfrac15\right)\int e^{u}\,du = -2\,e^{u} + C = -2\,e^{-5x} + C$, so $A = -2$. Check: $-2\cdot e^{-5x}\cdot(-5) = 10\,e^{-5x}$.

---

## Other bases
:: role=tutorial kp=exponential-linear-substitution

The same substitution works for a base $a$ other than $e$. The only change is the last integral: $\int a^{u}\,du = \dfrac{a^{u}}{\ln a} + C$. So a factor $\dfrac1{\ln a}$ appears next to the factor from $dx$.

The base never moves into the substitution. Only the exponent becomes $u$; the $a$ stays where it was.

---

## Example: aᵖˣ⁺ᵠ
:: role=example kp=exponential-linear-substitution id=exponential-linear-substitution-sec2

Calculate $\displaystyle\int 5^{3+2x}\,dx$.

**Step 1: spot the pattern.** The base is the constant $5$ and the exponent $3 + 2x$ is linear, so we substitute for the exponent and then use $\int a^u\,du = \dfrac{a^u}{\ln a} + C$ with $a = 5$.

**Step 2: choose $u$ and find $dx$.** Let $u = 3 + 2x$. Then

$$\dfrac{du}{dx} = 2 \quad\Longrightarrow\quad dx = \dfrac12\,du.$$

**Step 3: substitute and integrate.**

$$\int 5^{3+2x}\,dx = \int 5^{u}\cdot\dfrac12\,du = \dfrac12\int 5^{u}\,du = \dfrac12\cdot\dfrac{5^{u}}{\ln 5} + C.$$

**Step 4: go back to $x$ and combine.** The two constants $\tfrac12$ and $\tfrac1{\ln 5}$ multiply into one denominator:

$$\int 5^{3+2x}\,dx = \dfrac{5^{3+2x}}{2\ln 5} + C.$$

**Step 5: check.** Differentiating $5^{3+2x}$ gives $5^{3+2x}\cdot\ln 5\cdot 2$. Multiplying by $\dfrac1{2\ln 5}$ leaves $5^{3+2x}$, the integrand.

---

:: role=check kp=exponential-linear-substitution id=exponential-linear-substitution-lesson-check-2a
? $\displaystyle\int 2^{4x}\,dx = \dfrac{2^{4x}}{A\ln 2} + C$. Find $A$.

**Answer:** 4

**Solution:**
**Step:** Let $u = 4x$, so $\dfrac{du}{dx} = 4$ and $dx = \dfrac14\,du$. The base $2$ stays, and $\int 2^u\,du = \dfrac{2^u}{\ln 2} + C$.
**Step:** $\int 2^{4x}\,dx = \dfrac14\cdot\dfrac{2^{u}}{\ln 2} + C = \dfrac{2^{4x}}{4\ln 2} + C$, so $A = 4$.

---

:: role=check kp=exponential-linear-substitution id=exponential-linear-substitution-lesson-check-2b
? $\displaystyle\int 6^{1-x}\,dx = A\cdot\dfrac{6^{1-x}}{\ln 6} + C$. Find $A$.

**Answer:** -1

**Solution:**
**Step:** Let $u = 1 - x$, so $\dfrac{du}{dx} = -1$ and $dx = -du$. The factor $-1$ comes out in front.
**Step:** $\int 6^{1-x}\,dx = -\int 6^{u}\,du = -\dfrac{6^{u}}{\ln 6} + C = -\dfrac{6^{1-x}}{\ln 6} + C$, so $A = -1$.

---

## The general formulas, and definite integrals
:: role=tutorial kp=exponential-linear-substitution

Doing the substitution once for a general linear exponent $px + q$ gives two formulas you can use directly:

$$\int e^{px+q}\,dx = \dfrac1p\,e^{px+q} + C,\qquad \int a^{px+q}\,dx = \dfrac{a^{px+q}}{p\,\ln a} + C.$$

In words: **divide by the coefficient of $x$** (and by $\ln a$ when the base is not $e$). The number $q$ only shifts the exponent and does not appear in the factor.

For a definite integral we use the antiderivative with the fundamental theorem, $\int_a^b f\,dx = F(b) - F(a)$. The substitution only changes how we find $F$.

---

## Example: a definite integral with a linear exponent
:: role=example kp=exponential-linear-substitution id=exponential-linear-substitution-sec3

Evaluate $\displaystyle\int_1^3 e^{2x-2}\,dx$.

**Step 1: find an antiderivative.** Here $p = 2$ and $q = -2$. Divide by the coefficient $p = 2$:

$$F(x) = \dfrac12\,e^{2x-2}.$$

**Step 2: apply the fundamental theorem.** The upper bound goes first:

$$\int_1^3 e^{2x-2}\,dx = F(3) - F(1) = \dfrac12\,e^{2\cdot 3 - 2} - \dfrac12\,e^{2\cdot 1 - 2}.$$

**Step 3: simplify the exponents.** $2\cdot 3 - 2 = 4$ and $2\cdot 1 - 2 = 0$, and $e^0 = 1$:

$$\dfrac12\,e^{4} - \dfrac12 = \dfrac{e^{4} - 1}{2}.$$

**Step 4: check.** The integrand is positive, so the answer must be positive: $\dfrac{e^4 - 1}{2} \approx 26.8$. A $\dfrac12$ missing from the antiderivative would double this value.

---

:: role=check kp=exponential-linear-substitution id=exponential-linear-substitution-lesson-check-3a
? $\displaystyle\int_0^1 4\,e^{4x}\,dx = e^{A} - 1$. Find $A$.

**Answer:** 4

**Solution:**
**Step:** The antiderivative of $e^{4x}$ is $\dfrac14\,e^{4x}$, so the antiderivative of $4e^{4x}$ is $F(x) = e^{4x}$: the $4$ and the $\tfrac14$ cancel.
**Step:** $F(1) - F(0) = e^{4} - e^{0} = e^4 - 1$, so $A = 4$.

---

:: role=check kp=exponential-linear-substitution id=exponential-linear-substitution-lesson-check-3b
? $\displaystyle\int_0^3 2\,e^{-2x}\,dx = 1 - e^{-A}$. Find $A$.

**Answer:** 6

**Solution:**
**Step:** The antiderivative of $e^{-2x}$ is $-\dfrac12\,e^{-2x}$, so for $2e^{-2x}$ it is $F(x) = -e^{-2x}$.
**Step:** $F(3) - F(0) = -e^{-6} - (-e^{0}) = 1 - e^{-6}$, so $A = 6$. Check: the integrand is positive and $1 - e^{-6} \approx 0.9975 > 0$.

---

# Lesson: recap
:: id=exponential-linear-substitution-recap minutes=3 title="Exponentials with a linear exponent: recap"

## Recap
:: role=tutorial kp=exponential-linear-substitution

Let $u$ be the linear exponent $px + q$, so $dx = \dfrac1p\,du$. Then

$$\int e^{px+q}\,dx = \dfrac1p\,e^{px+q} + C,\qquad \int a^{px+q}\,dx = \dfrac{a^{px+q}}{p\,\ln a} + C.$$

Divide by the coefficient of $x$ (keeping its sign), and by $\ln a$ for a base other than $e$. For definite integrals, use this antiderivative and subtract: upper bound minus lower bound.

Example: $\displaystyle\int_0^1 3^{2x}\,dx = \dfrac{3^{2x}}{2\ln 3}\Bigg|_0^1 = \dfrac{9 - 1}{2\ln 3} = \dfrac{4}{\ln 3}$.
