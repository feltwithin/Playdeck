---
topic: exponential-functions
title: Exponential functions and models
order: 160
kps:
  - key: exponential-functions
    title: "Using the laws of exponents, evaluating exponential models, and finding Cb^x through two points"
    prerequisites: [quadratic-functions/quadratic-functions]
---

# Lesson: full
:: id=exponential-functions-lesson minutes=14 title="Exponential functions and models"

## The function $a^x$
:: role=tutorial kp=exponential-functions

An **exponential function** is $f(x) = a^x$ with a constant base $0 < a \ne 1$; the **variable is in the exponent**.

- If $a > 1$ it increases, faster and faster; if $0 < a < 1$ it decreases, because $\left(\frac1a\right)^x = a^{-x}$ is the mirror image in the $y$-axis.
- Every graph passes through $(0, 1)$, since $a^0 = 1$.
- Domain $\mathbb{R}$, range $(0, \infty)$: $a^x$ is **never zero or negative**. The $x$-axis is a horizontal asymptote on one side.

The **laws of exponents**:

$$a^{x+y} = a^x a^y, \qquad a^{x-y} = \frac{a^x}{a^y}, \qquad (a^x)^y = a^{xy}, \qquad (ab)^x = a^x b^x.$$

To simplify a product of powers of related bases, write everything as a power of **one** base first.

---

## Example: one base
:: role=example kp=exponential-functions id=exponential-functions-sec1

Simplify $\dfrac{27^{2/3} \cdot 9^{2}}{3^{5}}$.

**Step 1: the plan.** $27$, $9$ and $3$ are all powers of $3$, so rewrite each with base $3$ and then add and subtract exponents.

**Step 2: rewrite.** $27^{2/3} = (3^3)^{2/3} = 3^2$ and $9^2 = (3^2)^2 = 3^4$, by $(a^x)^y = a^{xy}$.

**Step 3: combine.** $\dfrac{3^2 \cdot 3^4}{3^5} = 3^{2 + 4 - 5} = 3^1 = 3$.

**Step 4: check.** Directly: $27^{2/3} = (\sqrt[3]{27})^2 = 9$, so the expression is $\frac{9 \cdot 81}{243} = \frac{729}{243} = 3$ ✓.

---

:: role=check kp=exponential-functions id=exponential-functions-check-1a
? Simplify $\dfrac{8^{2/3} \cdot 2^{5}}{4^{3}}$ to a single number.

**Answer:** 2

**Solution:**
**Step:** In base $2$: $8^{2/3} = 2^2$ and $4^3 = 2^6$, so the expression is $2^{2 + 5 - 6} = 2^1 = 2$.

---

:: role=check kp=exponential-functions id=exponential-functions-check-1b
? Which statement about $f(x) = \left(\frac13\right)^x$ is true?

1. It is increasing and passes through $(0, 1)$.
2. It is decreasing and passes through $(1, 0)$.
3. Its range is $\mathbb{R}$.
4. It is decreasing, passes through $(0, 1)$, and $f(x) \to 0$ as $x \to \infty$.
5. It takes negative values for $x < 0$.

**Correct:** 4

**Solution:**
**Step:** The base $\frac13$ is between $0$ and $1$, so $f$ decreases; $f(0) = 1$; and $3^{-x} \to 0$ as $x$ grows. An exponential is never negative, and $(1, 0)$ is a point of a logarithm, not of $a^x$.

---

## The number $e$ and the models $Ce^{kt}$
:: role=tutorial kp=exponential-functions

The base $e \approx 2.71828$ is the one whose graph crosses the $y$-axis with slope exactly $1$; $e^x$ is the **natural exponential function**. Most models use it:

$$y = Ce^{kt}.$$

$C$ is the value at $t = 0$ (since $e^0 = 1$). If $k > 0$ it is **growth**, if $k < 0$ **decay** towards $0$.

A **limited growth** model $y = M - Ae^{-kt}$ ($k > 0$) starts at $M - A$ and climbs towards the ceiling $M$, its horizontal asymptote, because $e^{-kt} \to 0$.

To evaluate a model, substitute $t$ and use a calculator for the power of $e$; keep the minus sign in the exponent.

---

## Example: households with a refrigerator
:: role=example kp=exponential-functions id=exponential-functions-sec2

The percentage of households owning a refrigerator $t$ years after launch is $y = 100 - 95e^{-0.15t}$. Find it at launch and after $10$ years.

**Step 1: the model.** This is limited growth with ceiling $M = 100$ and $A = 95$.

**Step 2: at launch.** $t = 0$: $y = 100 - 95e^0 = 100 - 95 = 5\%$.

**Step 3: after 10 years.** The exponent is $-0.15 \cdot 10 = -1.5$, and $e^{-1.5} \approx 0.2231$, so $y \approx 100 - 21.2 = 78.8\%$.

**Step 4: interpret.** The curve rises fast at first, then levels off towards $100\%$, which it never quite reaches.

---

:: role=check kp=exponential-functions id=exponential-functions-check-2a
? For the model $y = 100 - 95e^{-0.15t}$, find the percentage after $5$ years, to one decimal place.

**Answer:** 55.1
**Tolerance:** 0.05

**Solution:**
**Step:** $e^{-0.75} \approx 0.4724$, so $y \approx 100 - 95(0.4724) \approx 100 - 44.9 = 55.1\%$. Dropping the minus sign in the exponent gives a hugely negative number, which no percentage can be.

---

:: role=check kp=exponential-functions id=exponential-functions-check-2b
? A culture grows as $N(t) = 500e^{0.4t}$, with $t$ in hours. Which statement is true?

1. $N$ grows by $0.4$ bacteria every hour.
2. $N$ approaches $500$ as $t \to \infty$.
3. $N(0) = 500$, and $N$ is a decay model because $0.4 < 1$.
4. $N(0) = 0.4$ and $N$ grows without bound.
5. $N(0) = 500$, and $N$ grows without bound because $k = 0.4 > 0$.

**Correct:** 5

**Solution:**
**Step:** $N(0) = 500e^0 = 500$, and the sign of $k$ decides growth or decay: $k = 0.4 > 0$ is growth. Option 3 confuses the rate $k$ with a base: $e^{0.4t} \approx 1.49^t$ has base above $1$.

---

## An exponential through two points
:: role=tutorial kp=exponential-functions

To find $f(x) = Cb^x$ through two points, write each point as an equation.

- If one point has $x = 0$, it gives $C$ at once, because $b^0 = 1$.
- Otherwise **divide** the two equations: $C$ cancels and leaves a power of $b$.

An exponential base must be **positive**, so of $b = \pm 2$ only $b = 2$ is allowed. An exponential **multiplies** by $b$ for each step of $1$ in $x$; a line would add a constant.

---

## Example: neither point at $x = 0$
:: role=example kp=exponential-functions id=exponential-functions-sec3

Find $f(x) = Cb^x$ through $(1, 6)$ and $(3, 24)$.

**Step 1: two equations.** $Cb = 6$ and $Cb^3 = 24$.

**Step 2: divide.** $\dfrac{Cb^3}{Cb} = \dfrac{24}{6}$, so $b^2 = 4$ and $b = 2$ (the base must be positive).

**Step 3: back-substitute.** $C \cdot 2 = 6$, so $C = 3$, and $f(x) = 3 \cdot 2^x$.

**Step 4: check.** $f(3) = 3 \cdot 8 = 24$ ✓. From $x = 1$ to $x = 3$ the value multiplies by $4 = 2^2$.

---

:: role=check kp=exponential-functions id=exponential-functions-check-3a
? The function $f(x) = Cb^x$ passes through $(0, 5)$ and $(2, 45)$. Find $b$.

**Answer:** 3

**Solution:**
**Step:** $f(0) = C = 5$. Then $5b^2 = 45$, so $b^2 = 9$ and $b = 3$, the positive root. The values go $5, 15, 45$: multiplying by $3$ each step.

---

:: role=check kp=exponential-functions id=exponential-functions-check-3b
? The function $f(x) = Cb^x$ passes through $(1, 10)$ and $(2, 20)$. Find $C$.

**Answer:** 5

**Solution:**
**Step:** Dividing $Cb^2 = 20$ by $Cb = 10$ gives $b = 2$. Then $2C = 10$, so $C = 5$, and $f(0) = 5$.

---

# Lesson: recap
:: id=exponential-functions-recap minutes=3

## Method
:: role=tutorial kp=exponential-functions

$a^x$ ($0 < a \ne 1$): through $(0, 1)$, range $(0, \infty)$, increasing if $a > 1$. Simplify by writing everything in one base.

$Ce^{kt}$: $C$ is the start, $k > 0$ growth, $k < 0$ decay. $M - Ae^{-kt}$ levels off at $M$.

$Cb^x$ through two points: a point at $x = 0$ gives $C$; otherwise divide the equations to get $b > 0$.

Example: through $(0, 2)$ and $(2, \frac29)$: $C = 2$, $b^2 = \frac19$, $f(x) = 2\left(\frac13\right)^x$.
