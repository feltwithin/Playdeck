---
topic: taylor-polynomials
title: Taylor Polynomials and Taylor's Theorem
order: 690
kps:
  - key: taylor-polynomials
    title: "Building Taylor polynomials from derivatives at a point, and bounding their error with Taylor's theorem"
    prerequisites: [linear-approximation/linear-approximation, higher-order-derivatives/higher-order-derivatives]
---

# Lesson: full
:: id=taylor-polynomials-lesson minutes=15 title="Taylor Polynomials and Taylor's Theorem"

## Matching more derivatives
:: role=tutorial kp=taylor-polynomials

The tangent line $L(x)$ matches $f$ in **value** and **slope** at $a$. To do better, also match the second derivative (the bending), the third, and so on, with a polynomial

$$P_n(x) = c_0 + c_1(x - a) + c_2(x - a)^2 + \dots + c_n(x - a)^n.$$

Differentiating $k$ times and setting $x = a$ leaves only $k!\,c_k$. To match $f^{(k)}(a)$ we need

$$c_k = \frac{f^{(k)}(a)}{k!}.$$

This is the **Taylor polynomial of degree $n$ of $f$ at $a$**:

$$P_n(x) = f(a) + f'(a)(x - a) + \frac{f''(a)}{2!}(x - a)^2 + \dots + \frac{f^{(n)}(a)}{n!}(x - a)^n.$$

For $n = 1$ it is the tangent line: linear approximation is the Taylor polynomial of degree $1$. At $a = 0$ it is called a **Maclaurin** polynomial.

**Method:** make a table of $f, f', f'', \dots$ at $a$, divide each by $k!$, and attach $(x - a)^k$.

---

## Example: a degree-2 polynomial for a root
:: role=example kp=taylor-polynomials id=taylor-polynomials-sec1

Find the Taylor polynomial of degree $2$ of $f(x) = \sqrt x$ at $a = 4$.

**Step 1: the derivatives.** $f(x) = x^{1/2}$, $f'(x) = \frac12x^{-1/2}$, $f''(x) = -\frac14x^{-3/2}$.

**Step 2: at $a = 4$.** $f(4) = 2$, $f'(4) = \frac14$, $f''(4) = -\frac14\cdot\frac18 = -\frac{1}{32}$.

**Step 3: divide by $k!$.** $c_0 = 2$, $c_1 = \frac14$, $c_2 = \frac{-1/32}{2} = -\frac{1}{64}$.

**Step 4: assemble.** $P_2(x) = 2 + \frac{x - 4}{4} - \frac{(x - 4)^2}{64}$. At $x = 4.05$ it gives $2.012461$, much closer to $\sqrt{4.05} = 2.0124612\ldots$ than the tangent line's $2.0125$.

---

:: role=check kp=taylor-polynomials id=taylor-polynomials-check-1a
? **From Stewart §2.9, Laboratory Project.** Find the Taylor polynomial of degree $2$ of $f(x) = \cos x$ at $a = 0$.

**Answer:** 1-\frac{x^2}{2}

**Solution:**
**Step:** The values at $0$: $f(0) = \cos 0 = 1$, $f'(0) = -\sin 0 = 0$ and $f''(0) = -\cos 0 = -1$.
**Step:** Divide by $k!$ and assemble: $P_2(x) = 1 + 0\cdot x + \frac{-1}{2!}x^2 = 1 - \frac{x^2}{2}$. The tangent line $y = 1$ misses the bending; the $x^2$ term adds it.

---

:: role=check kp=taylor-polynomials id=taylor-polynomials-check-1b
? Find the Maclaurin polynomial of degree $3$ of $f(x) = e^{2x}$.

**Answer:** 1+2x+2x^2+\frac{4}{3}x^3

**Solution:**
**Step:** Each derivative brings out a factor $2$: $f^{(k)}(x) = 2^ke^{2x}$, so $f^{(k)}(0) = 2^k$, giving the values $1, 2, 4, 8$.
**Step:** Divide by $k!$: $c_0 = 1$, $c_1 = 2$, $c_2 = \frac42 = 2$, $c_3 = \frac86 = \frac43$. So $P_3(x) = 1 + 2x + 2x^2 + \frac43x^3$.

---

## Taylor's theorem: how big is the error?
:: role=tutorial kp=taylor-polynomials

**Taylor's theorem.** If $f$ has $n + 1$ continuous derivatives between $a$ and $x$, then $f(x) = P_n(x) + R_n(x)$, where the **remainder** is

$$R_n(x) = \frac{f^{(n+1)}(\xi)}{(n + 1)!}(x - a)^{n+1}$$

for **some** $\xi$ between $a$ and $x$.

The remainder looks like the **next** term of the polynomial, except that $f^{(n+1)}$ is evaluated at an unknown point $\xi$. To bound the error, find a number $M$ with $|f^{(n+1)}| \le M$ between $a$ and $x$. Then

$$|R_n(x)| \le \frac{M}{(n + 1)!}|x - a|^{n+1}.$$

---

## Example: approximating and bounding the error
:: role=example kp=taylor-polynomials id=taylor-polynomials-sec2

Use the Maclaurin polynomial of degree $2$ of $e^x$ to approximate $e^{0.1}$, and bound the error.

**Step 1: the polynomial.** All derivatives of $e^x$ equal $1$ at $0$, so $P_2(x) = 1 + x + \frac{x^2}{2}$.

**Step 2: evaluate.** $P_2(0.1) = 1 + 0.1 + 0.005 = 1.105$.

**Step 3: the remainder.** $R_2(0.1) = \frac{e^\xi}{3!}(0.1)^3$ for some $\xi$ in $(0, 0.1)$. Since $e^\xi < e^{0.1} < 2$, $|R_2| < \frac{2}{6}(0.001) \approx 0.00033$.

**Step 4: compare.** The true value is $1.10517\ldots$; the actual error $0.00017$ is within the bound.

---

:: role=check kp=taylor-polynomials id=taylor-polynomials-check-2a
? Use the Taylor polynomial of degree $2$ of $\dfrac{1}{1 + x}$ at $0$ to approximate $\dfrac{1}{1.1}$.

**Answer:** 0.91
**Tolerance:** 0.0005

**Solution:**
**Step:** The derivatives at $0$ are $1, -1, 2$, so the coefficients are $1, -1, \frac22 = 1$ and $P_2(x) = 1 - x + x^2$.
**Step:** Evaluate at $0.1$: $1 - 0.1 + 0.01 = 0.91$. The true value is $0.90909\ldots$; the error is about the size of the next term, $0.001$.

---

:: role=check kp=taylor-polynomials id=taylor-polynomials-check-2b
? The Maclaurin polynomial of degree $3$ of $\sin x$ is $x - \frac{x^3}{6}$. Using $|\sin^{(4)} x| \le 1$, which bound on the error at $x = 0.5$ does Taylor's theorem give?

1. $|R_3(0.5)| \le \frac{(0.5)^3}{3!} \approx 0.0208$
2. $|R_3(0.5)| \le \frac{(0.5)^4}{4} \approx 0.0156$
3. $|R_3(0.5)| \le (0.5)^4 = 0.0625$
4. $|R_3(0.5)| \le \frac{(0.5)^4}{4!} \approx 0.0026$
5. $R_3(0.5) = 0$, because the polynomial is exact.

**Correct:** 4

**Solution:**
**Step:** With $n = 3$ the remainder is $R_3(x) = \frac{f^{(4)}(\xi)}{4!}x^4$, and $|f^{(4)}(\xi)| = |\sin\xi| \le 1$.
**Step:** So $|R_3(0.5)| \le \frac{0.0625}{24} \approx 0.0026$. Option 1 is the size of the last term used, and option 2 forgets the factorial.

---

# Lesson: recap
:: id=taylor-polynomials-recap minutes=2

## Method
:: role=tutorial kp=taylor-polynomials

$P_n(x) = \sum_{k=0}^n\frac{f^{(k)}(a)}{k!}(x - a)^k$: table of derivatives at $a$, divide by $k!$. Error: $|R_n(x)| \le \frac{M}{(n + 1)!}|x - a|^{n+1}$ with $|f^{(n+1)}| \le M$.

Example: $\ln(1 + x) \approx x - \frac{x^2}{2}$ near $0$.
