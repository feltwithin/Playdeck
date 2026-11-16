---
topic: maclaurin-series
title: Maclaurin Series and How to Use Them
order: 700
kps:
  - key: maclaurin-series
    title: "Maclaurin series of e^x, 1/(1+x), sin x and cos x; new series by substitution; limits and sums from series"
    prerequisites: [taylor-polynomials/taylor-polynomials]
---

# Lesson: full
:: id=maclaurin-series-lesson minutes=15 title="Maclaurin Series and How to Use Them"

## From polynomials to series
:: role=tutorial kp=maclaurin-series

If the remainder $R_n(x) \to 0$ as $n \to \infty$, the Taylor polynomials converge to $f(x)$, and we get the **Taylor series**

$$f(x) = \sum_{n=0}^{\infty}\frac{f^{(n)}(a)}{n!}(x - a)^n.$$

At $a = 0$ it is the **Maclaurin series**. Four series to know:

$$e^x = \sum_{n=0}^\infty\frac{x^n}{n!} = 1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots \quad\text{(all } x\text{)}$$

$$\frac{1}{1 + x} = \sum_{n=0}^\infty(-1)^nx^n = 1 - x + x^2 - x^3 + \cdots \quad(|x| < 1)$$

$$\sin x = x - \frac{x^3}{3!} + \frac{x^5}{5!} - \cdots, \qquad \cos x = 1 - \frac{x^2}{2!} + \frac{x^4}{4!} - \cdots \quad\text{(all } x\text{)}$$

For $e^x$, every derivative at $0$ is $1$, so $c_n = \frac{1}{n!}$; the remainder $\frac{e^\xi}{(n + 1)!}x^{n+1}$ tends to $0$ because factorials beat powers. For $\frac{1}{1 + x}$, $f^{(n)}(0) = (-1)^nn!$, so $c_n = (-1)^n$: it is the geometric series with ratio $-x$.

**New series from old.** Substitute for $x$ (for example $-x^2$ or $2x$), or multiply by a power of $x$. This is much faster than computing derivatives.

---

## Example: a series by substitution
:: role=example kp=maclaurin-series id=maclaurin-series-sec1

Find the first three nonzero terms of the Maclaurin series of $e^{-x^2}$.

**Step 1: start from the known series.** $e^u = 1 + u + \frac{u^2}{2} + \cdots$.

**Step 2: substitute $u = -x^2$.** $e^{-x^2} = 1 + (-x^2) + \frac{(-x^2)^2}{2} + \cdots$.

**Step 3: simplify.** $e^{-x^2} = 1 - x^2 + \frac{x^4}{2} - \cdots$, valid for all $x$.

**Step 4: compare.** Computing $f''(0)$ and $f^{(4)}(0)$ directly would need the Chain and Product Rules several times; substitution avoids all of it.

---

:: role=check kp=maclaurin-series id=maclaurin-series-check-1a
? Replace $x$ by $-x$ in the series of $e^x$. What is the coefficient of $x^3$ in the Maclaurin series of $e^{-x}$?

**Answer:** -\frac{1}{6}

**Solution:**
**Step:** Substitute $-x$ into $\sum\frac{x^n}{n!}$: $e^{-x} = \sum\frac{(-x)^n}{n!} = 1 - x + \frac{x^2}{2} - \frac{x^3}{6} + \cdots$.
**Step:** The $x^3$ term is $\frac{(-x)^3}{3!} = -\frac{x^3}{6}$, so the coefficient is $-\frac16$.

---

:: role=check kp=maclaurin-series id=maclaurin-series-check-1b
? Replace $x$ by $2x$ in the series of $\frac{1}{1 + x}$. What is the coefficient of $x^3$ in the Maclaurin series of $\frac{1}{1 + 2x}$?

**Answer:** -8

**Solution:**
**Step:** Substitute $2x$ into $\sum(-1)^nx^n$: $\frac{1}{1 + 2x} = \sum(-1)^n(2x)^n = 1 - 2x + 4x^2 - 8x^3 + \cdots$.
**Step:** So the coefficient of $x^3$ is $(-1)^3 2^3 = -8$. The series is valid for $|2x| < 1$, that is $|x| < \frac12$.

---

## Using series: limits and sums
:: role=tutorial kp=maclaurin-series

**Limits.** For a limit of the form $\frac00$ at $x = 0$, replace each function by the first few terms of its series. The lowest powers cancel, and the limit can be read off.

$$\lim_{x\to0}\frac{\sin x}{x} = \lim_{x\to0}\frac{x - \frac{x^3}{6} + \cdots}{x} = \lim_{x\to0}\left(1 - \frac{x^2}{6} + \cdots\right) = 1.$$

**Sums.** Turn the argument around: if a numerical series looks like a known series at a particular $x$, its sum is the function's value there. For example

$$\sum_{n=0}^\infty\frac{2^n}{n!} = e^2,$$

because it is the series of $e^x$ at $x = 2$.

---

## Example: a limit by series
:: role=example kp=maclaurin-series id=maclaurin-series-sec2

Find $\displaystyle\lim_{x\to0}\frac{e^x - 1 - x}{x^2}$.

**Step 1: expand.** $e^x = 1 + x + \frac{x^2}{2} + \frac{x^3}{6} + \cdots$.

**Step 2: subtract.** $e^x - 1 - x = \frac{x^2}{2} + \frac{x^3}{6} + \cdots$: the first two terms cancel.

**Step 3: divide by $x^2$.** $\frac{e^x - 1 - x}{x^2} = \frac12 + \frac{x}{6} + \cdots$.

**Step 4: let $x \to 0$.** Every term with a power of $x$ vanishes, so the limit is $\frac12$.

---

:: role=check kp=maclaurin-series id=maclaurin-series-check-2a
? Use series to find $\displaystyle\lim_{x\to0}\frac{x - \sin x}{x^3}$.

**Answer:** \frac{1}{6}

**Solution:**
**Step:** Expand: $x - \sin x = x - \left(x - \frac{x^3}{6} + \frac{x^5}{120} - \cdots\right) = \frac{x^3}{6} - \frac{x^5}{120} + \cdots$.
**Step:** Divide by $x^3$: $\frac16 - \frac{x^2}{120} + \cdots$, which tends to $\frac16$ as $x \to 0$.

---

:: role=check kp=maclaurin-series id=maclaurin-series-check-2b
? Find the sum $\displaystyle\sum_{n=0}^\infty\frac{2^n}{n!} = 1 + 2 + \frac{4}{2!} + \frac{8}{3!} + \cdots$.

**Answer:** e^2

**Solution:**
**Step:** Compare with $e^x = \sum\frac{x^n}{n!}$: the given series has $2^n$ where $e^x$ has $x^n$.
**Step:** So it is the series of $e^x$ at $x = 2$, and its sum is $e^2 \approx 7.389$.

---

# Lesson: recap
:: id=maclaurin-series-recap minutes=2

## Method
:: role=tutorial kp=maclaurin-series

Know $e^x$, $\frac{1}{1 + x}$, $\sin x$, $\cos x$. Build new series by substituting or multiplying. Limits: expand, cancel, read off. Sums: recognise a known series at a specific $x$.

Example: $\cos(2x) = 1 - \frac{(2x)^2}{2} + \cdots = 1 - 2x^2 + \cdots$.
