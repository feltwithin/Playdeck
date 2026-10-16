---
topic: ftc-exponentials
title: Definite integrals of exponential functions
order: 229
kps:
  - key: ftc-exponentials
    title: "Evaluating definite integrals of eˣ and aˣ with the fundamental theorem"
    prerequisites: [fundamental-theorem, integrating-exponentials]
---

# Lesson: full
:: id=ftc-exponentials-lesson minutes=14 title="Definite integrals of exponential functions"

## The fundamental theorem with an exponential antiderivative
:: role=tutorial kp=ftc-exponentials

The fundamental theorem of calculus turns a definite integral into a subtraction. If $F$ is any antiderivative of $f$ (so $F'(x) = f(x)$) and $f$ is continuous on $[a, b]$, then

$$\int_a^b f(x)\,dx = F(b) - F(a).$$

Nothing changes when $f$ is an exponential. We only need the antiderivative, and we already have two:

$$\int e^x\,dx = e^x + C,\qquad \int a^x\,dx = \dfrac{a^x}{\ln a} + C\quad (a > 0,\ a \ne 1).$$

For a definite integral the constant $C$ is not needed, because it cancels in $F(b) - F(a)$. We write the evaluation with a bar:

$$\int_a^b f(x)\,dx = F(x)\Big|_a^b = F(b) - F(a).$$

Two facts make exponential bounds easy. First, any base to the power $0$ is $1$, so $e^0 = 1$ and $a^0 = 1$. Second, the **upper bound goes first**: $F(b) - F(a)$, never the other way round. Many bounds are left as $e^3$ or $\dfrac{3^4}{\ln 3}$ and not turned into decimals, because that is the exact answer.

---

## Example: the integral of eˣ between two bounds
:: role=example kp=ftc-exponentials id=ftc-exponentials-sec1

Evaluate $\displaystyle\int_{-1}^{2} e^x\,dx$.

**Step 1: recall the theorem.** For an antiderivative $F$ of $f$,

$$\int_a^b f(x)\,dx = F(b) - F(a).$$

Here $f(x) = e^x$, $a = -1$ and $b = 2$.

**Step 2: find an antiderivative.** Since $e^x$ is its own derivative, $F(x) = e^x$ works. We leave off $+C$ because it would cancel.

**Step 3: evaluate at the bounds.** Put the upper bound in first, then subtract the lower bound:

$$\int_{-1}^{2} e^x\,dx = e^x\Big|_{-1}^{2} = e^{2} - e^{-1}.$$

**Step 4: interpret and check.** The answer $e^2 - e^{-1} \approx 7.389 - 0.368 = 7.021$ is positive. That is right, because $e^x > 0$ everywhere, so the area under the curve is positive. A negative result here would mean the bounds were subtracted the wrong way round.

---

:: role=check kp=ftc-exponentials id=ftc-exponentials-lesson-check-1a
? $\displaystyle\int_0^8 e^x\,dx = e^8 - A$. Find $A$.

**Answer:** 1

**Solution:**
**Step:** The theorem says $\int_a^b f(x)\,dx = F(b) - F(a)$. For $f(x) = e^x$ we take $F(x) = e^x$, so the integral is $e^x\big|_0^8 = e^8 - e^0$.
**Step:** Any power of $0$ gives $1$, so $e^0 = 1$ and the integral equals $e^8 - 1$. Matching with $e^8 - A$ gives $A = 1$. Check: the answer is positive, as the area under $e^x$ must be.

---

:: role=check kp=ftc-exponentials id=ftc-exponentials-lesson-check-1b
? $\displaystyle\int_0^1 6e^x\,dx = A\,(e - 1)$. Find $A$.

**Answer:** 6

**Solution:**
**Step:** The theorem is $\int_a^b f(x)\,dx = F(b) - F(a)$, and a constant factor stays in front: $\int k\,e^x\,dx = k\,e^x + C$. So the antiderivative of $6e^x$ is $F(x) = 6e^x$.
**Step:** Evaluate: $6e^x\big|_0^1 = 6e^1 - 6e^0 = 6(e - 1)$, using $e^0 = 1$ and factoring out the $6$. Matching with $A(e-1)$ gives $A = 6$.

---

## Other bases
:: role=tutorial kp=ftc-exponentials

For a base other than $e$, the antiderivative divides by $\ln a$, because differentiating $a^x$ multiplies by $\ln a$:

$$\int a^x\,dx = \dfrac{a^x}{\ln a} + C.$$

So the fundamental theorem gives

$$\int_p^q a^x\,dx = \dfrac{a^x}{\ln a}\Bigg|_p^q = \dfrac{a^q - a^p}{\ln a}.$$

Notice that $\dfrac{1}{\ln a}$ is a single constant that multiplies **both** values, so we factor it out and subtract the powers inside the bracket. The number $\ln a$ stays in the answer; the exact answer is a fraction such as $\dfrac{6}{\ln 2}$.

---

## Example: the integral of aˣ between two bounds
:: role=example kp=ftc-exponentials id=ftc-exponentials-sec2

Evaluate $\displaystyle\int_{1}^{4} 3^x\,dx$.

**Step 1: recall the theorem and the antiderivative.** The theorem is $\int_a^b f(x)\,dx = F(b) - F(a)$, and for a base $a > 0$,

$$\int a^x\,dx = \dfrac{a^x}{\ln a} + C.$$

Here the base is $3$, the lower bound is $1$ and the upper bound is $4$.

**Step 2: write the antiderivative.** $F(x) = \dfrac{3^x}{\ln 3}$.

**Step 3: evaluate at the bounds.** Upper bound first, then subtract the lower bound:

$$\int_{1}^{4} 3^x\,dx = \dfrac{3^x}{\ln 3}\Bigg|_{1}^{4} = \dfrac{3^4}{\ln 3} - \dfrac{3^1}{\ln 3}.$$

**Step 4: combine.** Both terms share the denominator $\ln 3$, so subtract the numerators: $3^4 = 81$ and $3^1 = 3$, which gives

$$\dfrac{81 - 3}{\ln 3} = \dfrac{78}{\ln 3}.$$

**Step 5: check.** $\ln 3 \approx 1.0986$, so the value is about $71.0$. That is plausible: $3^x$ runs from $3$ to $81$ over a width of $3$, so the area is a few tens.

---

:: role=check kp=ftc-exponentials id=ftc-exponentials-lesson-check-2a
? $\displaystyle\int_0^2 5^x\,dx = \dfrac{A}{\ln 5}$. Find $A$.

**Answer:** 24

**Solution:**
**Step:** The antiderivative of $5^x$ is $\dfrac{5^x}{\ln 5}$, and the theorem gives $F(2) - F(0)$.
**Step:** So the integral is $\dfrac{5^2 - 5^0}{\ln 5} = \dfrac{25 - 1}{\ln 5} = \dfrac{24}{\ln 5}$. The value of $5^0$ is $1$, not $0$. Matching with $\dfrac{A}{\ln 5}$ gives $A = 24$.

---

:: role=check kp=ftc-exponentials id=ftc-exponentials-lesson-check-2b
? $\displaystyle\int_1^3 4^x\,dx = \dfrac{A}{\ln 4}$. Find $A$.

**Answer:** 60

**Solution:**
**Step:** The antiderivative of $4^x$ is $\dfrac{4^x}{\ln 4}$, and the theorem gives $F(3) - F(1)$ with the upper bound first.
**Step:** The integral is $\dfrac{4^3 - 4^1}{\ln 4} = \dfrac{64 - 4}{\ln 4} = \dfrac{60}{\ln 4}$. Matching with $\dfrac{A}{\ln 4}$ gives $A = 60$.

---

## Exponentials mixed with other terms
:: role=tutorial kp=ftc-exponentials

A definite integral of a sum is the sum of the definite integrals, and constants pull out front. So a mixed integrand is handled one term at a time, using the rule for each term:

$$\int_a^b \big(k\,f(x) + g(x)\big)\,dx = k\int_a^b f(x)\,dx + \int_a^b g(x)\,dx.$$

The antiderivative of each term comes from its own rule: $e^x \to e^x$, $a^x \to \dfrac{a^x}{\ln a}$, and $x^n \to \dfrac{x^{n+1}}{n+1}$. Evaluate the whole antiderivative at the bounds, one subtraction per term, and then add up.

---

## Example: a sum with an exponential term
:: role=example kp=ftc-exponentials id=ftc-exponentials-sec3

Evaluate $\displaystyle\int_0^2 \left(5e^x + 4x\right)dx$.

**Step 1: recall the rules.** The integral of a sum is the sum of the integrals, and

$$\int e^x\,dx = e^x,\qquad \int x\,dx = \dfrac{x^2}{2}.$$

The constants $5$ and $4$ stay in front of their terms.

**Step 2: write the antiderivative of the whole integrand.**

$$F(x) = 5e^x + 4\cdot\dfrac{x^2}{2} = 5e^x + 2x^2.$$

**Step 3: evaluate at the bounds.** Upper bound first:

$$F(2) - F(0) = \left(5e^2 + 2\cdot 4\right) - \left(5e^0 + 2\cdot 0\right) = 5e^2 + 8 - 5.$$

**Step 4: simplify.** Using $e^0 = 1$, the lower bound contributes $5$, so

$$\int_0^2 \left(5e^x + 4x\right)dx = 5e^2 + 3.$$

**Step 5: check.** Each piece is positive on $[0, 2]$, so the total must be positive: $5e^2 + 3 \approx 39.9$.

---

:: role=check kp=ftc-exponentials id=ftc-exponentials-lesson-check-3a
? $\displaystyle\int_0^1 \left(e^x + 6x\right)dx = e + A$. Find $A$.

**Answer:** 2

**Solution:**
**Step:** Integrate term by term: $e^x \to e^x$ and $6x \to 6\cdot\dfrac{x^2}{2} = 3x^2$, so $F(x) = e^x + 3x^2$.
**Step:** Then $F(1) - F(0) = (e + 3) - (1 + 0) = e + 2$, using $e^0 = 1$. Matching with $e + A$ gives $A = 2$.

---

:: role=check kp=ftc-exponentials id=ftc-exponentials-lesson-check-3b
? $\displaystyle\int_0^2 \left(3^x - 2x\right)dx = \dfrac{A}{\ln 3} - B$. Find $A$ and $B$.

**Input:** $A$:
**Answer:** 8
**Input:** $B$:
**Answer:** 4

**Solution:**
**Step:** Integrate term by term. The base-$3$ term gives $\dfrac{3^x}{\ln 3}$, and $2x$ gives $2\cdot\dfrac{x^2}{2} = x^2$, so $F(x) = \dfrac{3^x}{\ln 3} - x^2$.
**Step:** Evaluate: $F(2) - F(0) = \left(\dfrac{9}{\ln 3} - 4\right) - \left(\dfrac{1}{\ln 3} - 0\right) = \dfrac{8}{\ln 3} - 4$. So $A = 8$ and $B = 4$.

---

# Lesson: recap
:: id=ftc-exponentials-recap minutes=3 title="Definite integrals of exponential functions: recap"

## Recap
:: role=tutorial kp=ftc-exponentials

Find an antiderivative $F$, then compute $F(\text{upper}) - F(\text{lower})$:

$$\int_p^q e^x\,dx = e^q - e^p,\qquad \int_p^q a^x\,dx = \dfrac{a^q - a^p}{\ln a}.$$

Remember $e^0 = a^0 = 1$, the upper bound goes first, and $\ln a$ divides both powers. For a sum, integrate term by term.

Example: $\displaystyle\int_0^3 7^x\,dx = \dfrac{7^3 - 7^0}{\ln 7} = \dfrac{342}{\ln 7}$.
