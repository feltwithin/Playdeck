## Welcome

How does a calculator find $\sqrt{4.05}$ or $e^{0.1}$? It cannot "see" the curve. What it can do is add and multiply. The derivatives of a function at **one** point carry enough information to rebuild the function nearby as a **polynomial**, which only needs adding and multiplying. The simplest such polynomial is the tangent line; better ones are **Taylor polynomials**.

This is Part 5, the last of the series on Chapter 3 (Differentiation). You need **Parts 1–3** (tangent lines, the rules, higher derivatives) and series from **Chapter 1** (sums $\sum$, factorials).

You will learn to:

- approximate values with the **tangent line** (linear approximation),
- use **differentials** to estimate changes and measurement errors,
- state **Taylor's theorem** with its remainder, and build Taylor polynomials,
- write the **Maclaurin series** of $e^x$ and $\frac{1}{1 + x}$.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| linear approximation, linearization | xấp xỉ tuyến tính |
| differential | vi phân |
| (relative / percentage) error | sai số (tương đối / phần trăm) |
| Taylor polynomial / series / expansion | đa thức / chuỗi / khai triển Taylor |
| Maclaurin series | chuỗi Maclaurin |
| remainder | phần dư |

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears. Cards titled **Worked Example** reveal one step at a time: try the next step yourself before you reveal it.

---

## The Big Picture

Here is the whole lesson on one card. Each idea uses only the ideas above it.

1. **Linear approximation.** Near $a$, $f(x) \approx L(x) = f(a) + f'(a)(x - a)$, the tangent line.
2. **Differentials.** $dy = f'(x)\,dx$ estimates the real change $\Delta y$; this gives measurement errors.
3. **Taylor's theorem.** $f(x) = \sum_{k=0}^{n}\frac{f^{(k)}(a)}{k!}(x - a)^k + R_n(x)$, with remainder $R_n(x) = \frac{f^{(n+1)}(\xi)}{(n + 1)!}(x - a)^{n+1}$.
4. **Taylor series.** When $R_n(x) \to 0$, the polynomials converge to $f$: $e^x = \sum\frac{x^n}{n!}$ for all $x$, and $\frac{1}{1 + x} = \sum(-1)^nx^n$ for $\lvert x\rvert < 1$.

---

## Linear Approximation

If $f$ is differentiable at $a$, the **tangent line** at $(a, f(a))$ is

$$L(x) = f(a) + f'(a)(x - a).$$

Zoom in on a smooth curve and it looks straight: near $a$ the curve and its tangent are almost the same. So for $x$ **near** $a$,

$$f(x) \approx L(x) = f(a) + f'(a)(x - a).$$

This is the **linear approximation** (or **tangent line approximation**) of $f$ at $a$, and $L$ is the **linearization**.

**How to use it.** To estimate $f(b)$ for an awkward $b$:

1. Pick a nearby $a$ where $f(a)$ and $f'(a)$ are **easy**.
2. Build $L(x) = f(a) + f'(a)(x - a)$.
3. Evaluate $L(b)$.

The approximation is good when $b$ is close to $a$, and gets worse further away.

---

## Worked Example: Approximating $\sqrt{4.05}$

? Approximate $\sqrt{4.05}$ by linear approximation, as on the slides with $f(x) = \sqrt{x + 3}$.

**Step:** Write the number as a value of $f$: $\sqrt{4.05} = \sqrt{1.05 + 3} = f(1.05)$. The nearby easy point is $a = 1$, where $f(1) = \sqrt4 = 2$.

**Step:** Derivative: $f'(x) = \frac{1}{2\sqrt{x + 3}}$, so $f'(1) = \frac{1}{2\cdot2} = \frac14$.

**Step:** Linearization: $L(x) = f(1) + f'(1)(x - 1) = 2 + \frac14(x - 1) = \frac74 + \frac x4$.

**Step:** Evaluate at $x = 1.05$: $L(1.05) = \frac74 + \frac{1.05}{4} = 1.75 + 0.2625 = 2.0125$.

**Answer:** $\sqrt{4.05} \approx L(1.05) = 2.0125$ (the true value is $2.01246\ldots$). **Note:** the slides print this as "$L(4.0.5)$", a typo for $L(1.05)$. Equivalently, take $f(x) = \sqrt x$ at $a = 4$: $L(x) = 2 + \frac14(x - 4)$ and $L(4.05) = 2.0125$, the same number.

---

## Check: Linear Approximation

? Use the linearization of $f(x) = \sqrt{x}$ at $a = 9$ to approximate $\sqrt{9.12}$.

**Answer:** $3.02$

**Tolerance:** 0.0005

**Explain:** $f(9) = 3$, $f'(9) = \frac{1}{2\cdot3} = \frac16$. $L(x) = 3 + \frac16(x - 9)$, so $L(9.12) = 3 + \frac{0.12}{6} = 3.02$. (True value $3.01993$.)

---

## Check: Linear Approximation

? Find the linearization of $f(x) = e^x$ at $a = 0$ and use it to approximate $e^{-0.05}$.

**Answer:** $0.95$

**Tolerance:** 0.0005

**Explain:** $f(0) = 1$ and $f'(0) = e^0 = 1$, so $L(x) = 1 + x$. Then $e^{-0.05} \approx 1 - 0.05 = 0.95$ (true value $0.95123$).

---

## Differentials and Errors

Recall from Part 1: for $y = f(x)$, the **differential** is $dy = f'(x)\,dx$. If $x$ changes by a small $\Delta x = dx$, the real change $\Delta y = f(x + \Delta x) - f(x)$ is close to $dy$:

$$\Delta y \approx dy = f'(x)\,dx.$$

On the graph, $dy$ is the rise along the **tangent line**, $\Delta y$ the rise along the **curve**. This is the linear approximation again, written as changes.

**Measurement errors.** If $x$ is measured with a possible error $dx$, then a quantity $y = f(x)$ computed from it has a possible error of about

$$dy = f'(x)\,dx \quad\text{(error)}, \qquad \frac{dy}{y} \quad\text{(relative error)}, \qquad 100\frac{dy}{y}\,\% \quad\text{(percentage error)}.$$

---

## Worked Example: Error in a Volume

? The radius of a ball is measured as $10$ cm with a possible error of $0.1$ cm. Estimate the maximum error in the computed volume $V = \frac43\pi r^3$, and the relative error.

**Step:** The error in $r$ is $dr = 0.1$. Differentiate: $\frac{dV}{dr} = 4\pi r^2$.

**Step:** So $dV = 4\pi r^2\,dr = 4\pi(10)^2(0.1) = 40\pi \approx 126$ cm³.

**Step:** The volume itself is $V = \frac43\pi(1000) = \frac{4000\pi}{3} \approx 4189$ cm³.

**Step:** Relative error: $\frac{dV}{V} = \frac{4\pi r^2\,dr}{\frac43\pi r^3} = 3\frac{dr}{r} = 3\cdot\frac{0.1}{10} = 0.03$.

**Answer:** Maximum error about $40\pi \approx 126$ cm³; relative error $0.03$, i.e. $3\%$. Note the pattern: a $1\%$ error in $r$ becomes a $3\%$ error in $r^3$.

---

## Check: Differentials and Errors

? The side of a square tile is measured as $20$ cm with a possible error of $0.05$ cm. Use differentials to estimate the maximum error in the computed area, in cm².

**Answer:** $2$

**Explain:** $A = s^2$, so $dA = 2s\,ds = 2(20)(0.05) = 2$ cm². (Relative error $\frac{2}{400} = 0.5\%$, twice the $0.25\%$ error in the side.)

---

## Check: Differentials and Errors

? For $y = x^3$ at $x = 2$ with $\Delta x = dx = 0.1$, which pair gives $\Delta y$ and $dy$?

1. $\Delta y = 1.261$ and $dy = 1.261$
2. $\Delta y = 1.2$ and $dy = 1.261$
3. $\Delta y = 1.261$ and $dy = 1.2$
4. $\Delta y = 0.001$ and $dy = 1.2$
5. $\Delta y = 9.261$ and $dy = 1.2$

**Correct:** 3
**Explain:** Real change: $2.1^3 - 2^3 = 9.261 - 8 = 1.261$. Differential: $dy = 3x^2\,dx = 12(0.1) = 1.2$. They are close but not equal: $dy$ follows the tangent line. Option 5 gives $f(2.1)$, not the change.

---

## Taylor Polynomials

The tangent line matches $f$ in **value** and **slope** at $a$. To do better, also match the **second** derivative (the bending), the third, and so on. A polynomial

$$P_n(x) = c_0 + c_1(x - a) + c_2(x - a)^2 + \dots + c_n(x - a)^n$$

has $P_n^{(k)}(a) = k!\,c_k$ (differentiate $k$ times; only the $(x - a)^k$ term survives at $x = a$). To match $f^{(k)}(a)$ we need

$$c_k = \frac{f^{(k)}(a)}{k!}.$$

This gives the **Taylor polynomial of degree $n$ of $f$ at $a$**:

$$P_n(x) = f(a) + f'(a)(x - a) + \frac{f''(a)}{2!}(x - a)^2 + \dots + \frac{f^{(n)}(a)}{n!}(x - a)^n.$$

For $n = 1$ it is the tangent line $L(x)$: **linear approximation is the Taylor expansion of degree 1**. At $a = 0$ the polynomial is called a **Maclaurin** polynomial.

---

## Check: Taylor Polynomials

? Find the Taylor polynomial of degree $2$ of $f(x) = \cos x$ at $a = 0$.

**Answer:** $1 - \frac{x^2}{2}$

**Explain:** $f(0) = 1$, $f'(0) = -\sin 0 = 0$, $f''(0) = -\cos0 = -1$. So $P_2(x) = 1 + 0\cdot x + \frac{-1}{2!}x^2 = 1 - \frac{x^2}{2}$. The tangent line $y = 1$ misses the bending; the $x^2$ term adds it.

---

## Check: Taylor Polynomials

? Find the Taylor polynomial of degree $2$ of $f(x) = \sqrt{x}$ at $a = 4$.

**Answer:** $2 + \frac{x - 4}{4} - \frac{(x - 4)^2}{64}$

**Explain:** $f(4) = 2$; $f'(x) = \frac12x^{-1/2}$, $f'(4) = \frac14$; $f''(x) = -\frac14x^{-3/2}$, $f''(4) = -\frac14\cdot\frac18 = -\frac1{32}$. So $c_2 = \frac{-1/32}{2} = -\frac{1}{64}$. Then $P_2(4.05) = 2 + 0.0125 - 0.000039 = 2.012461$: much closer to $\sqrt{4.05}$ than the tangent line.

---

## Taylor's Theorem

How far is $P_n(x)$ from $f(x)$? Taylor's theorem gives the error exactly, up to one unknown point.

**Theorem (Taylor).** Let $f$ have $n + 1$ continuous derivatives on an interval containing $a$ and $x$. Then

$$f(x) = f(a) + f'(a)(x - a) + \frac{f''(a)}{2!}(x - a)^2 + \dots + \frac{f^{(n)}(a)}{n!}(x - a)^n + R_n(x),$$

where the **remainder** (in Lagrange form) is

$$R_n(x) = \frac{f^{(n+1)}(\xi)}{(n + 1)!}(x - a)^{n+1}$$

for **some** $\xi$ between $a$ and $x$.

So the remainder looks like the next term of the polynomial, except that $f^{(n+1)}$ is evaluated at an unknown $\xi$ instead of at $a$. To bound the error, bound $\lvert f^{(n+1)}\rvert$ between $a$ and $x$.

If $\lim_{n\to\infty}R_n(x) = 0$, the polynomials converge to $f(x)$ and we get the **Taylor series**

$$f(x) = \sum_{n=0}^{\infty}\frac{f^{(n)}(a)}{n!}(x - a)^n.$$

---

## Worked Example: The Maclaurin Series of $e^x$

? Find the Taylor series of $f(x) = e^x$ around $a = 0$, and show that it converges to $e^x$ for every $x$.

**Step:** Derivatives: $f^{(n)}(x) = e^x$ for all $n \ge 0$, so $f^{(n)}(0) = 1$.

**Step:** Coefficients $c_n = \frac{1}{n!}$: $e^x = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \dots + \frac{x^n}{n!} + R_n(x)$.

**Step:** Remainder: $R_n(x) = \frac{e^\xi}{(n + 1)!}x^{n+1}$ with $\xi$ between $0$ and $x$. So $\lvert R_n(x)\rvert \le e^{\lvert x\rvert}\frac{\lvert x\rvert^{n+1}}{(n + 1)!}$.

**Step:** For fixed $x$, $\frac{\lvert x\rvert^{n+1}}{(n + 1)!} \to 0$ as $n \to \infty$ (factorials beat powers, Chapter 1). So $R_n(x) \to 0$.

**Answer:** $e^x = \displaystyle\sum_{n=0}^{\infty}\frac{x^n}{n!} = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots$ for all $x \in \mathbb{R}$. At $x = 1$ this gives $e = 1 + 1 + \frac12 + \frac16 + \frac1{24} + \cdots$.

---

## Check: The Series of $e^x$

? Use the Taylor polynomial of degree $2$ of $e^x$ at $0$ to approximate $e^{0.1}$.

**Answer:** $1.105$

**Tolerance:** 0.0005

**Explain:** $P_2(x) = 1 + x + \frac{x^2}{2}$, so $P_2(0.1) = 1 + 0.1 + 0.005 = 1.105$. The true value is $1.10517$; the remainder $\frac{e^\xi}{3!}(0.1)^3 \le \frac{e^{0.1}}{6000} \approx 0.00018$ bounds the error.

---

## Check: The Series of $e^x$

? Replace $x$ by $-x$ in the series of $e^x$. What is the coefficient of $x^3$ in the Maclaurin series of $e^{-x}$?

**Answer:** $-\frac16$

**Explain:** $e^{-x} = \sum\frac{(-x)^n}{n!} = 1 - x + \frac{x^2}{2} - \frac{x^3}{6} + \cdots$. The $x^3$ term is $\frac{(-x)^3}{3!} = -\frac{x^3}{6}$.

---

## Worked Example: The Series of $\frac{1}{1 + x}$

? Find the Taylor series of $f(x) = \dfrac{1}{1 + x}$ around $a = 0$.

**Step:** Derivatives: $f = (1 + x)^{-1}$, $f' = -(1 + x)^{-2}$, $f'' = 2(1 + x)^{-3}$, $f''' = -6(1 + x)^{-4}$. The pattern: $f^{(n)}(x) = (-1)^nn!\,(1 + x)^{-n-1}$.

**Step:** At $0$: $f^{(n)}(0) = (-1)^nn!$, so $c_n = \frac{(-1)^nn!}{n!} = (-1)^n$.

**Step:** Series: $\frac{1}{1 + x} = 1 - x + x^2 - x^3 + \dots + (-1)^nx^n + \cdots$.

**Step:** Remainder: $R_n(x) = \frac{f^{(n+1)}(\xi)}{(n + 1)!}x^{n+1} = (-1)^{n+1}\frac{x^{n+1}}{(1 + \xi)^{n+2}}$, which tends to $0$ when $\lvert x\rvert < 1$ (for $0 \le x < 1$ directly; for negative $x$ one uses another argument).

**Answer:** $\dfrac{1}{1 + x} = \displaystyle\sum_{n=0}^{\infty}(-1)^nx^n$ for $\lvert x\rvert < 1$. It is the geometric series from Chapter 1 with ratio $-x$, which diverges for $\lvert x\rvert \ge 1$.

---

## Check: The Series of $\frac{1}{1 + x}$

? Replace $x$ by $2x$ in the series of $\frac{1}{1 + x}$. What is the coefficient of $x^3$ in the Maclaurin series of $\frac{1}{1 + 2x}$?

**Answer:** $-8$

**Explain:** $\frac{1}{1 + 2x} = \sum(-1)^n(2x)^n = 1 - 2x + 4x^2 - 8x^3 + \cdots$, valid for $\lvert 2x\rvert < 1$, i.e. $\lvert x\rvert < \frac12$.

---

## Check: The Series of $\frac{1}{1 + x}$

? Use the Taylor polynomial of degree $2$ of $\frac{1}{1 + x}$ at $0$ to approximate $\frac{1}{1.1}$.

**Answer:** $0.91$

**Tolerance:** 0.0005

**Explain:** $P_2(x) = 1 - x + x^2$, so $P_2(0.1) = 1 - 0.1 + 0.01 = 0.91$. The true value is $0.90909\ldots$; the error is about the next term, $0.001$.

---

## Check: Taylor's Theorem

? The Maclaurin polynomial of degree $3$ of $\sin x$ is $x - \frac{x^3}{6}$. By Taylor's theorem, which bound on the error at $x = 0.5$ is correct? (Use $n = 3$; $\lvert\sin^{(4)}\rvert = \lvert\sin\rvert \le 1$.)

1. $\lvert R_3(0.5)\rvert \le \frac{(0.5)^3}{3!} \approx 0.0208$
2. $\lvert R_3(0.5)\rvert \le \frac{(0.5)^4}{4} \approx 0.0156$
3. $\lvert R_3(0.5)\rvert \le (0.5)^4 = 0.0625$
4. $\lvert R_3(0.5)\rvert \le \frac{(0.5)^4}{4!} \approx 0.0026$
5. $R_3(0.5) = 0$, because the series of $\sin x$ is exact.

**Correct:** 4
**Explain:** $R_3(x) = \frac{f^{(4)}(\xi)}{4!}x^4$ and $\lvert f^{(4)}(\xi)\rvert = \lvert\sin\xi\rvert \le 1$, so $\lvert R_3(0.5)\rvert \le \frac{0.0625}{24} \approx 0.0026$. Option 1 is the size of the last term used, not the remainder; option 2 forgets the factorial.

---

## Check: Last Questions

? Find the linearization of $f(x) = \ln x$ at $a = 1$ and use it to approximate $\ln 1.04$.

**Answer:** $0.04$

**Tolerance:** 0.0005

**Explain:** $f(1) = 0$, $f'(1) = 1$, so $L(x) = x - 1$ and $\ln1.04 \approx 0.04$ (true value $0.03922$). This is Stewart §6.4 #92's linearization.

---

## Check: Last Questions

? Find the Maclaurin polynomial of degree $3$ of $f(x) = (1 + x)^3$.

**Answer:** $1 + 3x + 3x^2 + x^3$

**Explain:** $f(0) = 1$, $f'(0) = 3$, $f''(0) = 6$, $f'''(0) = 6$. Coefficients $1, 3, \frac62, \frac66$: $1 + 3x + 3x^2 + x^3$. The Taylor polynomial of a cubic of degree $3$ **is** the cubic: $R_3 = 0$ because $f^{(4)} = 0$.

---

## Stewart Warm-up

The next checks are exercises from Stewart's *Calculus* (8th ed.), §2.9 and §11.10. Before each one, ask:

1. **Approximate a number?** Find an easy nearby point $a$, build $L(x) = f(a) + f'(a)(x - a)$, evaluate.
2. **Error or change?** $dy = f'(x)\,dx$; relative error $\frac{dy}{y}$.
3. **Taylor terms?** $c_k = \frac{f^{(k)}(a)}{k!}$, or substitute into a known series ($e^x$, $\frac{1}{1 + x}$).

---

## Check: Stewart Warm-up

? **From Stewart §2.9 #26.** Use a linear approximation (or differentials) to estimate $\sqrt{100.5}$.

**Answer:** $10.025$

**Tolerance:** 0.0005

**Explain:** $f(x) = \sqrt x$ at $a = 100$: $f(100) = 10$, $f'(100) = \frac{1}{20}$. So $\sqrt{100.5} \approx 10 + \frac{0.5}{20} = 10.025$. The same idea as $\sqrt{4.05}$.

---

## Check: Stewart Warm-up

? **From Stewart §2.9 #19.** For $y = x^2 - 4x$, $x = 3$, $\Delta x = 0.5$: compute $\Delta y$. (For comparison, $dy = f'(3)\Delta x = 2(0.5) = 1$.)

**Answer:** $1.25$

**Explain:** $f(3.5) = 12.25 - 14 = -1.75$ and $f(3) = 9 - 12 = -3$. So $\Delta y = -1.75 - (-3) = 1.25$. The tangent-line estimate $dy = 1$ undershoots because the parabola bends upward.

---

## Check: Stewart Warm-up

? **From Stewart §2.9 #32.** The radius of a circular disk is given as $24$ cm with a maximum error in measurement of $0.2$ cm. Use differentials to estimate the maximum error in the calculated area of the disk.

**Answer:** $9.6\pi$

**Explain:** $A = \pi r^2$, $dA = 2\pi r\,dr = 2\pi(24)(0.2) = 9.6\pi \approx 30.2$ cm². Relative error $\frac{dA}{A} = 2\frac{dr}{r} = \frac{0.4}{24} = \frac{1}{60} \approx 1.7\%$.

---

## Check: Stewart Warm-up

? **From Stewart §11.10 #5.** Use the definition of a Taylor series to find the first four nonzero terms of the series for $f(x) = xe^x$ centred at $a = 0$. Enter their sum.

**Answer:** $x + x^2 + \frac{x^3}{2} + \frac{x^4}{6}$

**Explain:** By the definition: $f^{(n)}(x) = (x + n)e^x$ (Part 2), so $f^{(n)}(0) = n$ and $c_n = \frac{n}{n!} = \frac{1}{(n - 1)!}$ for $n \ge 1$. Shortcut: multiply the series of $e^x$ by $x$: $x\left(1 + x + \frac{x^2}{2} + \frac{x^3}{6} + \cdots\right)$.

---

## Check: Stewart Warm-up

? **From Stewart §11.10 #62.** Use series to evaluate $\displaystyle\lim_{x\to0}\frac{1 - \cos x}{1 + x - e^x}$.

**Answer:** $-1$

**Explain:** Top: $1 - \cos x = \frac{x^2}{2} - \frac{x^4}{24} + \cdots$ (from $\cos x = 1 - \frac{x^2}{2} + \cdots$). Bottom: $1 + x - \left(1 + x + \frac{x^2}{2} + \frac{x^3}{6} + \cdots\right) = -\frac{x^2}{2} - \frac{x^3}{6} - \cdots$. Divide top and bottom by $x^2$: $\frac{\frac12 - \cdots}{-\frac12 - \cdots} \to -1$.

---

## Wrap-Up

Your cheat sheet for this lesson:

- **Linearization:** $L(x) = f(a) + f'(a)(x - a)$; $f(b) \approx L(b)$ for $b$ near an easy $a$. ($\sqrt{4.05} \approx L(1.05) = 2.0125$ with $f = \sqrt{x + 3}$.)
- **Differentials:** $\Delta y \approx dy = f'(x)\,dx$. Error $dy$, relative error $\frac{dy}{y}$; a power $x^k$ multiplies the relative error by $k$.
- **Taylor polynomial:** $P_n(x) = \sum_{k=0}^n\frac{f^{(k)}(a)}{k!}(x - a)^k$; degree $1$ is the tangent line.
- **Remainder:** $R_n(x) = \frac{f^{(n+1)}(\xi)}{(n + 1)!}(x - a)^{n+1}$, $\xi$ between $a$ and $x$. Bound $\lvert f^{(n+1)}\rvert$ to bound the error.
- **Series:** $e^x = \sum\frac{x^n}{n!}$ (all $x$); $\frac{1}{1 + x} = \sum(-1)^nx^n$ ($\lvert x\rvert < 1$). Substitute ($-x$, $2x$, multiply by $x$) to get new series.

That completes Chapter 3. Next: the practice sets **Derivatives: Exercises, Parts 1 and 2** (the §2.5 and §2.6 homework) and the **Derivatives: Exam** set.

---

## Check: Final

? Use the Taylor polynomial of degree $3$ of $e^x$ at $0$ to approximate $e^{-0.2}$, to four decimal places.

**Answer:** $0.8187$

**Tolerance:** 0.00006

**Explain:** $P_3(x) = 1 + x + \frac{x^2}{2} + \frac{x^3}{6}$. At $x = -0.2$: $1 - 0.2 + 0.02 - 0.001333 = 0.818667 \approx 0.8187$. The true value is $0.818731$; the error is below $\frac{(0.2)^4}{24} \approx 0.00007$.
