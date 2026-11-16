:: id=higher-derivatives-01 kp=higher-order-derivatives d=1 section=higher-derivatives-sec1
? **From Stewart §2.2 #52.** Find $f''(x)$ for $f(x) = x^3 - 3x$.

**Answer:** 6x

**Solution:**
**Step:** The second derivative is the derivative of the derivative, so differentiate twice with the power rule.
**Step:** First derivative, term by term: $(x^3)' = 3x^2$ and $(-3x)' = -3$, so $f'(x) = 3x^2 - 3$.
**Step:** Second derivative: differentiate $3x^2 - 3$ to get $f''(x) = 6x$. The constant $-3$ disappears at this step.

---

:: id=higher-derivatives-02 kp=higher-order-derivatives d=2 section=higher-derivatives-sec1
? **From Stewart §2.2 #53.** For $f(x) = 2x^2 - x^3$, find $f'''(x)$.

**Answer:** -6

**Solution:**
**Step:** Differentiate three times, simplifying each time before the next step.
**Step:** First derivative by the power rule: $f'(x) = 4x - 3x^2$. Second: $f''(x) = 4 - 6x$.
**Step:** Third: differentiating $4 - 6x$ gives $f'''(x) = -6$, a constant; the fourth derivative would be $0$.

---

:: id=higher-derivatives-03 kp=higher-order-derivatives d=2 section=higher-derivatives-sec1
? **From Stewart §2.3 #64.** A particle moves with $s = t^4 - 2t^3 + t^2 - t$ metres. Find its acceleration at $t = 1$, in m/s².

**Answer:** 2

**Solution:**
**Step:** Acceleration is the derivative of velocity, which is the derivative of position: $a = s''(t)$.
**Step:** Velocity: $v = s' = 4t^3 - 6t^2 + 2t - 1$. Acceleration: $a = v' = 12t^2 - 12t + 2$.
**Step:** At $t = 1$: $a(1) = 12 - 12 + 2 = 2$ m/s², positive, so the velocity is increasing at that moment.

---

:: id=higher-derivatives-04 kp=higher-order-derivatives d=3 section=higher-derivatives-sec1
? **From Stewart §2.3 #62.** Find $f''(x)$ for $f(x) = \dfrac{1}{3 - x}$.

**Answer:** \frac{2}{(3-x)^3}

**Solution:**
**Step:** Write $f(x) = (3 - x)^{-1}$. Its derivative by the quotient rule (top $1$, bottom $3 - x$ with derivative $-1$) is $\frac{0 - 1 \cdot (-1)}{(3 - x)^2} = \frac{1}{(3 - x)^2}$.
**Step:** Differentiate $\frac{1}{(3 - x)^2} = \frac{1}{9 - 6x + x^2}$ again with the quotient rule: the bottom's derivative is $-6 + 2x = -2(3 - x)$.
**Step:** So $f''(x) = \frac{0 - 1 \cdot (-2)(3 - x)}{(3 - x)^4} = \frac{2(3 - x)}{(3 - x)^4} = \frac{2}{(3 - x)^3}$.
**Step:** Check at $x = 2$: $f'' = 2$, and indeed $f(x) = \frac{1}{3 - x}$ curves upward there.

---

:: id=higher-derivatives-05 kp=higher-order-derivatives d=3 section=higher-derivatives-sec1
? **From Stewart §2.4 #29.** For $H(\theta) = \theta\sin\theta$, find $H''(\theta)$.

**Answer:** 2\cos\theta-\theta\sin\theta

**Solution:**
**Step:** First derivative by the Product Rule: $H'(\theta) = \sin\theta + \theta\cos\theta$.
**Step:** Differentiate again term by term. $(\sin\theta)' = \cos\theta$, and $(\theta\cos\theta)' = \cos\theta - \theta\sin\theta$ by the Product Rule.
**Step:** Add: $H''(\theta) = \cos\theta + \cos\theta - \theta\sin\theta = 2\cos\theta - \theta\sin\theta$.
**Step:** The Product Rule is needed twice, which is typical of second derivatives of products.

---

:: id=higher-derivatives-06 kp=higher-order-derivatives d=2 section=higher-derivatives-sec2
? **From Stewart §2.4 #51.** Find $\dfrac{d^{99}}{dx^{99}}\sin x$.

**Answer:** -\cos x

**Solution:**
**Step:** The derivatives of $\sin x$ cycle with period $4$: $\cos x$, $-\sin x$, $-\cos x$, $\sin x$.
**Step:** Divide the order by the period: $99 = 4 \cdot 24 + 3$, so after $96$ derivatives we are back at $\sin x$, and the 99th derivative equals the 3rd.
**Step:** The third derivative of $\sin x$ is $-\cos x$ (from $\cos x$, then $-\sin x$, then $-\cos x$).

---

:: id=higher-derivatives-07 kp=higher-order-derivatives d=3 section=higher-derivatives-sec2
? **From Stewart §2.3 #88.** Find the $n$-th derivative of $f(x) = x^n$, for a whole number $n$.

1. $nx^{n-1}$
2. $n!$
3. $n!\,x$
4. $0$
5. $n^n$

**Correct:** 2

**Solution:**
**Step:** Each derivative of a power brings the exponent down and lowers it by one. After $k$ derivatives of $x^n$ we have $n(n - 1)\cdots(n - k + 1)x^{n - k}$.
**Step:** After $n$ derivatives the exponent is $0$, and the factors are $n(n - 1)\cdots 1 = n!$.
**Step:** So $f^{(n)}(x) = n!$, a constant. One more derivative would give $0$ (option 4).
**Step:** Check with $n = 3$: $x^3 \to 3x^2 \to 6x \to 6 = 3!$ ✓.

---

:: id=higher-derivatives-08 kp=higher-order-derivatives d=4 section=higher-derivatives-sec2
? **From Stewart §2.3 #88.** For $f(x) = \dfrac{1}{x}$, find $f^{(4)}(x)$.

**Answer:** \frac{24}{x^5}

**Solution:**
**Step:** Write $f(x) = x^{-1}$ and apply the power rule repeatedly, watching the signs.
**Step:** First three derivatives: $f' = -x^{-2}$, then $f'' = (-1)(-2)x^{-3} = 2x^{-3}$, then $f''' = 2(-3)x^{-4} = -6x^{-4}$.
**Step:** Fourth: $f^{(4)} = (-6)(-4)x^{-5} = 24x^{-5} = \frac{24}{x^5}$; each step multiplies by the current exponent.
**Step:** The pattern is $f^{(n)}(x) = \frac{(-1)^n n!}{x^{n + 1}}$: for $n = 4$ the sign is $+$ and $4! = 24$ ✓.

---

:: id=higher-derivatives-09 kp=higher-order-derivatives d=4 section=higher-derivatives-sec2
? **From Stewart §2.4 #52.** Find $\dfrac{d^{35}}{dx^{35}}(x\sin x)$.

**Answer:** -x\cos x-35\sin x

**Solution:**
**Step:** Find the first few derivatives to see a pattern. $(x\sin x)' = \sin x + x\cos x$, then $'' = 2\cos x - x\sin x$, $''' = -3\sin x - x\cos x$, $'''' = -4\cos x + x\sin x$.
**Step:** The pattern: the $n$-th derivative is $x \cdot (\sin x)^{(n)} + n(\sin x)^{(n - 1)}$.
**Step:** For $n = 35$: $35 = 4 \cdot 8 + 3$, so $(\sin x)^{(35)} = -\cos x$ and $(\sin x)^{(34)} = -\sin x$.
**Step:** So the 35th derivative is $-x\cos x - 35\sin x$.
**Step:** Check the pattern at $n = 3$: $x(-\cos x) + 3(-\sin x)$ matches $'''$ above ✓.

---

:: id=higher-derivatives-10 kp=higher-order-derivatives d=5 section=higher-derivatives-sec1
? **From Stewart §2.3 #89.** Find a quadratic $P(x) = ax^2 + bx + c$ with $P(2) = 5$, $P'(2) = 3$ and $P''(2) = 2$.

**Answer:** x^2-x+3

**Solution:**
**Step:** Write the derivatives in terms of the unknown coefficients: $P'(x) = 2ax + b$ and $P''(x) = 2a$.
**Step:** Start with the condition that has only one unknown: $P''(2) = 2a = 2$, so $a = 1$.
**Step:** Next, $P'(2) = 2a \cdot 2 + b = 4 + b = 3$, so $b = -1$.
**Step:** Finally $P(2) = 4a + 2b + c = 4 - 2 + c = 5$, so $c = 3$.
**Step:** So $P(x) = x^2 - x + 3$. Check: $P(2) = 5$, $P'(2) = 3$, $P''(2) = 2$ ✓.
