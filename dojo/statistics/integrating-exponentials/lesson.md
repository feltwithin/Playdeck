---
topic: integrating-exponentials
title: Integrating exponential functions
order: 224
kps:
  - key: integrating-exponentials
    title: "Antiderivatives of eˣ and aˣ, alone and inside sums"
    prerequisites: [integral-sum-rule]
---

# Lesson: full
:: id=integrating-exponentials-lesson minutes=16 title="Integrating exponential functions"

## The antiderivative of eˣ
:: role=tutorial kp=integrating-exponentials

The function $e^x$ is its own derivative:

$$\dfrac{d}{dx}\, e^x = e^x.$$

An antiderivative of $f$ is a function whose derivative is $f$. Since differentiating $e^x$ gives back $e^x$, the function $e^x$ is an antiderivative of itself. Adding the constant $C$ covers every antiderivative:

$$\int e^x\,dx = e^x + C.$$

A constant factor stays in front, exactly as in the constant-multiple rule: $\int k\,e^x\,dx = k\int e^x\,dx = k\,e^x + C$.

---

## Example: a constant times eˣ
:: role=example kp=integrating-exponentials id=integrating-exponentials-sec1

Find $\displaystyle\int 9e^x\,dx$.

**Step 1: recall the rule.** For any constant $k$,

$$\int k\,e^x\,dx = k\,e^x + C.$$

**Step 2: spot the pattern.** The integrand is a constant, $9$, times $e^x$, so $k = 9$.

**Step 3: pull out the constant and integrate.** The constant waits outside while $e^x$ is integrated:

$$\int 9e^x\,dx = 9\int e^x\,dx = 9e^x + C.$$

**Step 4: check by differentiating.** $\dfrac{d}{dx}\left(9e^x + C\right) = 9e^x$, which is the original integrand.

---

:: role=check kp=integrating-exponentials id=integrating-exponentials-lesson-check-1a
? $\displaystyle\int 4e^x\,dx = A\,e^x + C$. Find $A$.

**Answer:** 4

**Solution:**
**Step:** The rule is $\int k\,e^x\,dx = k\,e^x + C$. The constant factor is $k = 4$, so $\int 4e^x\,dx = 4e^x + C$ and $A = 4$. Check: differentiating $4e^x$ gives $4e^x$, the integrand.

---

:: role=check kp=integrating-exponentials id=integrating-exponentials-lesson-check-1b
? $\displaystyle\int -6e^x\,dx = A\,e^x + C$. Find $A$.

**Answer:** -6

**Solution:**
**Step:** The rule is $\int k\,e^x\,dx = k\,e^x + C$, and $k$ may be negative. Here $k = -6$, so $\int -6e^x\,dx = -6e^x + C$ and $A = -6$. Check: the derivative of $-6e^x$ is $-6e^x$.

---

## Other bases
:: role=tutorial kp=integrating-exponentials

For $e^x$ the derivative leaves the function unchanged. For a general base $a > 0$ it leaves behind a factor $\ln a$:

$$\dfrac{d}{dx}\, a^x = a^x \ln a.$$

To undo this we must remove that factor, so we **divide** by $\ln a$:

$$\int a^x\,dx = \dfrac{a^x}{\ln a} + C.$$

Check the case $a = e$: $\ln e = 1$, and the formula gives $e^x + C$, the rule we already know. For $a = 2$ we get $\int 2^x\,dx = \dfrac{2^x}{\ln 2} + C$. Do not mix the two up: $\int a^x\,dx$ is **not** $a^x \ln a$, which is the derivative.

---

## Example: a constant times aˣ
:: role=example kp=integrating-exponentials id=integrating-exponentials-sec2

Find $\displaystyle\int -5\cdot 8^x\,dx$.

**Step 1: recall the rule.** For a base $a > 0$,

$$\int a^x\,dx = \dfrac{a^x}{\ln a} + C.$$

**Step 2: separate the constant.** The integrand is $-5$ times $8^x$, so the factor $-5$ comes out front, and the base is $a = 8$.

**Step 3: integrate $8^x$.** Divide by $\ln 8$:

$$\int -5\cdot 8^x\,dx = -5\int 8^x\,dx = -5\cdot\dfrac{8^x}{\ln 8} + C.$$

**Step 4: check.** Differentiating $\dfrac{8^x}{\ln 8}$ gives $\dfrac{8^x\ln 8}{\ln 8} = 8^x$, so the $\ln 8$ cancels and the integrand $-5\cdot 8^x$ returns.

---

:: role=check kp=integrating-exponentials id=integrating-exponentials-lesson-check-2a
? $\displaystyle\int 3^x\,dx = A\cdot 3^x + C$. Find $A$ to $4$ decimal places.

**Answer:** 0.9102
**Tolerance:** 0.00005

**Solution:**
**Step:** The rule is $\int a^x\,dx = \dfrac{a^x}{\ln a} + C$, so with $a = 3$ the antiderivative is $\dfrac{3^x}{\ln 3} + C$ and $A = \dfrac{1}{\ln 3}$.
**Step:** $\ln 3 \approx 1.0986$, so $A \approx 0.9102$. Check: differentiating $A\cdot 3^x$ gives $A\ln 3\cdot 3^x = 3^x$.

---

:: role=check kp=integrating-exponentials id=integrating-exponentials-lesson-check-2b
? $\displaystyle\int 6\cdot 5^x\,dx = A\cdot 5^x + C$. Find $A$ to $4$ decimal places.

**Answer:** 3.7280
**Tolerance:** 0.00005

**Solution:**
**Step:** The rule is $\int a^x\,dx = \dfrac{a^x}{\ln a} + C$. The factor $6$ comes out front and the base is $a = 5$, so the antiderivative is $6\cdot\dfrac{5^x}{\ln 5} + C$ and $A = \dfrac{6}{\ln 5}$.
**Step:** $\ln 5 \approx 1.6094$, so $A \approx 3.7280$. Check: the derivative $A\ln 5\cdot 5^x = 6\cdot 5^x$ matches the integrand.

---

## Sums of exponentials
:: role=tutorial kp=integrating-exponentials

An integral of a sum is the sum of the integrals, and constants pull out of each term (the sum and constant-multiple rules). So a mixed integrand is handled one term at a time, using the rule that fits each term: $e^x$, $a^x$ or a power $x^n$. Only one constant $C$ is added at the end, because the separate constants merge into one.

---

## Example: a sum of terms
:: role=example kp=integrating-exponentials id=integrating-exponentials-sec3

Find $\displaystyle\int \left(3\cdot 2^x + 5e^x - 4x\right)dx$.

**Step 1: recall the rules.** The integral of a sum is the sum of the integrals, and

$$\int e^x\,dx = e^x,\qquad \int a^x\,dx = \dfrac{a^x}{\ln a},\qquad \int x^n\,dx = \dfrac{x^{n+1}}{n+1}.$$

**Step 2: split into terms.** Each term has its own constant factor:

$$\int \left(3\cdot 2^x + 5e^x - 4x\right)dx = 3\int 2^x\,dx + 5\int e^x\,dx - 4\int x\,dx.$$

**Step 3: integrate each term.** The base-$2$ term gives $\dfrac{2^x}{\ln 2}$, the $e^x$ term gives $e^x$, and $x = x^1$ gives $\dfrac{x^2}{2}$.

**Step 4: put them together.** One constant $C$ at the end:

$$3\cdot\dfrac{2^x}{\ln 2} + 5e^x - 4\cdot\dfrac{x^2}{2} + C = \dfrac{3\cdot 2^x}{\ln 2} + 5e^x - 2x^2 + C.$$

**Step 5: check.** Differentiating gives $3\cdot 2^x + 5e^x - 4x$, term by term, the original integrand.

---

:: role=check kp=integrating-exponentials id=integrating-exponentials-lesson-check-3a
? $\displaystyle\int \left(7e^x + 6x\right)dx = A\,e^x + B\,x^2 + C$. Find $A$ and $B$.

**Input:** $A$:
**Answer:** 7
**Input:** $B$:
**Answer:** 3

**Solution:**
**Step:** Integrate term by term. The $e^x$ term gives $7\int e^x\,dx = 7e^x$, so $A = 7$. The power term gives $6\int x\,dx = 6\cdot\dfrac{x^2}{2} = 3x^2$, so $B = 3$. Check: the derivative $7e^x + 6x$ is the integrand.

---

:: role=check kp=integrating-exponentials id=integrating-exponentials-lesson-check-3b
? $\displaystyle\int \left(2\cdot 4^x - 3e^x\right)dx = A\cdot 4^x + B\,e^x + C$. Find $A$ to $4$ decimal places, and $B$.

**Input:** $A$:
**Answer:** 1.4427
**Tolerance:** 0.00005
**Input:** $B$:
**Answer:** -3

**Solution:**
**Step:** Split into terms. The base-$4$ term uses $\int a^x\,dx = \dfrac{a^x}{\ln a}$, so $2\int 4^x\,dx = \dfrac{2\cdot 4^x}{\ln 4}$ and $A = \dfrac{2}{\ln 4} \approx 1.4427$. (Note $\ln 4 = 2\ln 2$, so $A = \dfrac{1}{\ln 2}$.)
**Step:** The $e^x$ term gives $-3\int e^x\,dx = -3e^x$, so $B = -3$. Check: differentiating $A\cdot 4^x$ gives $2\cdot 4^x$, and $-3e^x$ gives $-3e^x$.

---

# Lesson: recap
:: id=integrating-exponentials-recap minutes=3 title="Integrating exponential functions: recap"

## Recap
:: role=tutorial kp=integrating-exponentials

Three rules, each undoing a derivative:

$$\int e^x\,dx = e^x + C,\qquad \int a^x\,dx = \dfrac{a^x}{\ln a} + C,\qquad \int x^n\,dx = \dfrac{x^{n+1}}{n+1} + C.$$

Constants pull out front, sums split term by term, and one $C$ closes the answer. The base-$a$ rule divides by $\ln a$; it does not multiply.

Example: $\displaystyle\int \left(10\cdot 3^x - 2e^x\right)dx = \dfrac{10\cdot 3^x}{\ln 3} - 2e^x + C$.
