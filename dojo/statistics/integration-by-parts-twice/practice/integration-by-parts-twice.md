:: id=integration-by-parts-twice-01 kp=integration-by-parts-twice d=1 section=integration-by-parts-twice-sec1
? Find $\displaystyle\int x^2\,e^{2x}\,dx$.

**Answer:** \frac{e^{2x}\left(2x^2-2x+1\right)}{4}+C

**Solution:**
**Step:** Integration by parts says $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$. A power $x^2$ drops by one degree each time we differentiate it, so $u = x^2$ and $v' = e^{2x}$. Then $u' = 2x$ and $v = \dfrac{e^{2x}}{2}$.
**Step:** First round: $\displaystyle\int x^2e^{2x}\,dx = \frac{x^2e^{2x}}{2} - \int\frac{e^{2x}}{2}\cdot 2x\,dx = \frac{x^2e^{2x}}{2} - \int x\,e^{2x}\,dx$. The leftover still has a factor $x$, so we need a second round.
**Step:** Second round with $u = x$, $v' = e^{2x}$: $\displaystyle\int x\,e^{2x}\,dx = \frac{x\,e^{2x}}{2} - \frac12\int e^{2x}\,dx = \frac{x\,e^{2x}}{2} - \frac{e^{2x}}{4}$.
**Step:** Subtract the finished second integral: $\dfrac{x^2e^{2x}}{2} - \dfrac{x\,e^{2x}}{2} + \dfrac{e^{2x}}{4} + C = \dfrac{e^{2x}(2x^2-2x+1)}{4} + C$. Check: the derivative of $\dfrac{x^2e^{2x}}{2}$ is $x\,e^{2x} + x^2e^{2x}$, and the other two terms contribute $-\dfrac{e^{2x}}{2} - x\,e^{2x} + \dfrac{e^{2x}}{2}$, which leaves $x^2e^{2x}$.

---

:: id=integration-by-parts-twice-02 kp=integration-by-parts-twice d=1 section=integration-by-parts-twice-sec1
? Find $\displaystyle\int 4t^2\,e^{t}\,dt$.

**Answer:** 4e^{t}\left(t^2-2t+2\right)+C

**Solution:**
**Step:** The formula is $\displaystyle\int u\,v'\,dt = u\,v - \int v\,u'\,dt$. The constant $4$ stays in front of the integral. Take $u = t^2$, $u' = 2t$, $v' = e^t$, $v = e^t$.
**Step:** First round: $\displaystyle\int t^2e^t\,dt = t^2e^t - 2\int t\,e^t\,dt$.
**Step:** Second round with $u = t$, $v = e^t$: $\displaystyle\int t\,e^t\,dt = t\,e^t - \int e^t\,dt = t\,e^t - e^t$.
**Step:** Put it back: $\displaystyle\int t^2e^t\,dt = t^2e^t - 2t\,e^t + 2e^t$. Multiply by $4$ and add $+C$: $4e^t(t^2-2t+2) + C$.

---

:: id=integration-by-parts-twice-03 kp=integration-by-parts-twice d=2 section=integration-by-parts-twice-sec1
? Find $\displaystyle\int (x^2+3)\,e^{2x}\,dx$.

**Answer:** \frac{e^{2x}\left(2x^2-2x+7\right)}{4}+C

**Solution:**
**Step:** Use $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$. The polynomial is $u = x^2+3$, so $u' = 2x$, and $v' = e^{2x}$, so $v = \dfrac{e^{2x}}{2}$.
**Step:** First round: $\displaystyle\int (x^2+3)e^{2x}\,dx = \frac{(x^2+3)e^{2x}}{2} - \int x\,e^{2x}\,dx$, because $v\,u' = \dfrac{e^{2x}}{2}\cdot 2x = x\,e^{2x}$.
**Step:** Second round: $\displaystyle\int x\,e^{2x}\,dx = \frac{x\,e^{2x}}{2} - \frac{e^{2x}}{4}$.
**Step:** Subtract it: $\dfrac{(x^2+3)e^{2x}}{2} - \dfrac{x\,e^{2x}}{2} + \dfrac{e^{2x}}{4} = \dfrac{e^{2x}}{4}\left(2x^2 + 6 - 2x + 1\right) = \dfrac{e^{2x}(2x^2-2x+7)}{4}$. Add $+C$.

---

:: id=integration-by-parts-twice-04 kp=integration-by-parts-twice d=3 section=integration-by-parts-twice-sec1
? Find $\displaystyle\int (2x^2+1)\,e^{-x}\,dx$.

**Answer:** -e^{-x}\left(2x^2+4x+5\right)+C

**Solution:**
**Step:** Recall $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$. Take $u = 2x^2+1$, $u' = 4x$, $v' = e^{-x}$, $v = -e^{-x}$. The minus sign in $v$ comes from the $-1$ in the exponent.
**Step:** First round: $\displaystyle\int (2x^2+1)e^{-x}\,dx = -(2x^2+1)e^{-x} + 4\int x\,e^{-x}\,dx$. The sign flipped because $v$ is negative and the formula subtracts $\int v\,u'\,dx$.
**Step:** Second round with $u = x$, $v = -e^{-x}$: $\displaystyle\int x\,e^{-x}\,dx = -x\,e^{-x} + \int e^{-x}\,dx = -x\,e^{-x} - e^{-x}$.
**Step:** Multiply by $4$ and add: $-(2x^2+1)e^{-x} - 4x\,e^{-x} - 4e^{-x} = -e^{-x}(2x^2 + 1 + 4x + 4) = -e^{-x}(2x^2+4x+5)$. Add $+C$.

---

:: id=integration-by-parts-twice-05 kp=integration-by-parts-twice d=2 section=integration-by-parts-twice-sec1
? Find $\displaystyle\int x^2\,e^{-x}\,dx$.

**Answer:** -e^{-x}\left(x^2+2x+2\right)+C

**Solution:**
**Step:** The formula is $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$. Take $u = x^2$, $u' = 2x$, $v' = e^{-x}$, $v = -e^{-x}$.
**Step:** First round: $\displaystyle\int x^2e^{-x}\,dx = -x^2e^{-x} + 2\int x\,e^{-x}\,dx$.
**Step:** Second round: $\displaystyle\int x\,e^{-x}\,dx = -x\,e^{-x} - e^{-x}$, by the same formula with $u = x$.
**Step:** Multiply by $2$ and add: $-x^2e^{-x} - 2x\,e^{-x} - 2e^{-x} + C = -e^{-x}(x^2+2x+2) + C$. Check: differentiating gives $e^{-x}(x^2+2x+2) - e^{-x}(2x+2) = x^2e^{-x}$.

---

:: id=integration-by-parts-twice-06 kp=integration-by-parts-twice d=3 section=integration-by-parts-twice-sec1
? Find $\displaystyle\int x^2\,e^{-x/2}\,dx$.

**Answer:** -2e^{-x/2}\left(x^2+4x+8\right)+C

**Solution:**
**Step:** By parts, $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$. Take $u = x^2$, $u' = 2x$, $v' = e^{-x/2}$. Since $\displaystyle\int e^{-x/2}\,dx = \dfrac{e^{-x/2}}{-1/2} = -2e^{-x/2}$, we have $v = -2e^{-x/2}$.
**Step:** First round: $\displaystyle\int x^2e^{-x/2}\,dx = -2x^2e^{-x/2} + 4\int x\,e^{-x/2}\,dx$.
**Step:** Second round with $u = x$ and the same $v$: $\displaystyle\int x\,e^{-x/2}\,dx = -2x\,e^{-x/2} + 2\int e^{-x/2}\,dx = -2x\,e^{-x/2} - 4e^{-x/2}$.
**Step:** Multiply by $4$ and add: $-2x^2e^{-x/2} - 8x\,e^{-x/2} - 16e^{-x/2} = -2e^{-x/2}(x^2 + 4x + 8)$. Add $+C$.

---

:: id=integration-by-parts-twice-07 kp=integration-by-parts-twice d=4 section=integration-by-parts-twice-sec1
? Find $\displaystyle\int (2x^2-x)\,e^{-3x}\,dx$.

**Answer:** -\frac{e^{-3x}\left(18x^2+3x+1\right)}{27}+C

**Solution:**
**Step:** The formula is $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$. Take $u = 2x^2-x$, $u' = 4x-1$, $v' = e^{-3x}$, $v = -\dfrac{e^{-3x}}{3}$.
**Step:** First round: $\displaystyle\int (2x^2-x)e^{-3x}\,dx = -\frac{(2x^2-x)e^{-3x}}{3} + \frac13\int (4x-1)e^{-3x}\,dx$.
**Step:** Second round on the leftover, with $u = 4x-1$, $u' = 4$, $v = -\dfrac{e^{-3x}}{3}$: $\displaystyle\int (4x-1)e^{-3x}\,dx = -\frac{(4x-1)e^{-3x}}{3} + \frac43\int e^{-3x}\,dx = -\frac{(4x-1)e^{-3x}}{3} - \frac{4e^{-3x}}{9}$.
**Step:** Multiply by $\tfrac13$ and add: $-\dfrac{(2x^2-x)e^{-3x}}{3} - \dfrac{(4x-1)e^{-3x}}{9} - \dfrac{4e^{-3x}}{27}$. Over a common denominator of $27$ this is $\dfrac{e^{-3x}}{27}\left(-18x^2 + 9x - 12x + 3 - 4\right) = -\dfrac{e^{-3x}(18x^2+3x+1)}{27}$. Add $+C$.

---

:: id=integration-by-parts-twice-08 kp=integration-by-parts-twice d=3 section=integration-by-parts-twice-sec1
? Evaluate $\displaystyle\int_0^1 x^2\,e^{2x}\,dx$.

**Answer:** \frac{e^2-1}{4}

**Solution:**
**Step:** For a definite integral, find an antiderivative $F$ and compute $F(b)-F(a)$. From the by-parts formula $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$ with $u = x^2$, $v = \dfrac{e^{2x}}{2}$, the first round gives $\dfrac{x^2e^{2x}}{2} - \displaystyle\int x\,e^{2x}\,dx$.
**Step:** The second round gives $\displaystyle\int x\,e^{2x}\,dx = \dfrac{x\,e^{2x}}{2} - \dfrac{e^{2x}}{4}$, so $F(x) = \dfrac{x^2e^{2x}}{2} - \dfrac{x\,e^{2x}}{2} + \dfrac{e^{2x}}{4} = \dfrac{e^{2x}(2x^2-2x+1)}{4}$.
**Step:** Evaluate at the limits: $F(1) = \dfrac{e^2\cdot(2-2+1)}{4} = \dfrac{e^2}{4}$ and $F(0) = \dfrac{1\cdot 1}{4} = \dfrac14$.
**Step:** The integral is $F(1) - F(0) = \dfrac{e^2-1}{4} \approx 1.60$, positive as expected for a positive integrand.

---

:: id=integration-by-parts-twice-09 kp=integration-by-parts-twice d=4 section=integration-by-parts-twice-sec1
? Evaluate $\displaystyle\int_0^2 3x^2\,e^{-x/2}\,dx$.

**Answer:** 48-\frac{120}{e}

**Solution:**
**Step:** For a definite integral by parts, find $F$ with two rounds of $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$ and compute $F(2) - F(0)$. Keep the constant $3$ outside. With $u = x^2$ and $v = -2e^{-x/2}$, the first round gives $-2x^2e^{-x/2} + 4\displaystyle\int x\,e^{-x/2}\,dx$.
**Step:** The second round gives $\displaystyle\int x\,e^{-x/2}\,dx = -2x\,e^{-x/2} - 4e^{-x/2}$. So $\displaystyle\int x^2e^{-x/2}\,dx = -2e^{-x/2}(x^2+4x+8)$, and $F(x) = -6e^{-x/2}(x^2+4x+8)$ for the integral with the $3$.
**Step:** $F(2) = -6e^{-1}(4+8+8) = -\dfrac{120}{e}$ and $F(0) = -6\cdot 8 = -48$.
**Step:** The integral is $F(2) - F(0) = 48 - \dfrac{120}{e} \approx 3.85$, positive as the integrand is.

---

:: id=integration-by-parts-twice-10 kp=integration-by-parts-twice d=1 section=integration-by-parts-twice-sec2
? We integrate $\displaystyle\int 3x^2\sin(2x)\,dx$ by parts with $u = 3x^2$ and $v' = \sin(2x)$. The result is $-\dfrac{3x^2\cos(2x)}{2} + k\displaystyle\int x\cos(2x)\,dx$. Find $k$.

**Answer:** 3

**Solution:**
**Step:** The formula is $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$, so the leftover integral is $-\displaystyle\int v\,u'\,dx$.
**Step:** With $u = 3x^2$ we get $u' = 6x$. With $v' = \sin(2x)$ we get $v = -\dfrac{\cos(2x)}{2}$, since $\displaystyle\int\sin(kx)\,dx = -\dfrac{\cos(kx)}{k}$.
**Step:** Then $v\,u' = -\dfrac{\cos(2x)}{2}\cdot 6x = -3x\cos(2x)$, and the leftover is $-\displaystyle\int(-3x\cos(2x))\,dx = 3\int x\cos(2x)\,dx$. So $k = 3$.

---

:: id=integration-by-parts-twice-11 kp=integration-by-parts-twice d=1 section=integration-by-parts-twice-sec2
? We integrate $\displaystyle\int x^2\cos x\,dx$ by parts with $u = x^2$ and $v' = \cos x$. The result is $x^2\sin x - k\displaystyle\int x\sin x\,dx$. Find $k$.

**Answer:** 2

**Solution:**
**Step:** By parts, $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$. The leftover integral is $\displaystyle\int v\,u'\,dx$, taken with a minus sign.
**Step:** Here $u = x^2$, so $u' = 2x$, and $v' = \cos x$, so $v = \sin x$.
**Step:** Then $v\,u' = 2x\sin x$, so the result is $x^2\sin x - 2\displaystyle\int x\sin x\,dx$, which gives $k = 2$.

---

:: id=integration-by-parts-twice-12 kp=integration-by-parts-twice d=2 section=integration-by-parts-twice-sec2
? Find $\displaystyle\int x^2\cos(2x)\,dx$.

**Answer:** \frac{x^2\sin(2x)}{2}+\frac{x\cos(2x)}{2}-\frac{\sin(2x)}{4}+C

**Solution:**
**Step:** Use $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$ with $u = x^2$, $u' = 2x$, $v' = \cos(2x)$, $v = \dfrac{\sin(2x)}{2}$.
**Step:** First round: $\displaystyle\int x^2\cos(2x)\,dx = \frac{x^2\sin(2x)}{2} - \int x\sin(2x)\,dx$.
**Step:** Second round with $u = x$, $v' = \sin(2x)$, $v = -\dfrac{\cos(2x)}{2}$: $\displaystyle\int x\sin(2x)\,dx = -\frac{x\cos(2x)}{2} + \frac12\int\cos(2x)\,dx = -\frac{x\cos(2x)}{2} + \frac{\sin(2x)}{4}$.
**Step:** Subtract it: $\dfrac{x^2\sin(2x)}{2} + \dfrac{x\cos(2x)}{2} - \dfrac{\sin(2x)}{4} + C$. The two minus signs from the two rounds combine into a plus on the middle term.

---

:: id=integration-by-parts-twice-13 kp=integration-by-parts-twice d=2 section=integration-by-parts-twice-sec2
? Find $\displaystyle\int (x^2+4)\sin x\,dx$.

**Answer:** -x^2\cos x+2x\sin x-2\cos x+C

**Solution:**
**Step:** The formula is $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$. Take $u = x^2+4$, $u' = 2x$, $v' = \sin x$, $v = -\cos x$.
**Step:** First round: $\displaystyle\int (x^2+4)\sin x\,dx = -(x^2+4)\cos x + 2\int x\cos x\,dx$.
**Step:** Second round with $u = x$, $v = \sin x$: $\displaystyle\int x\cos x\,dx = x\sin x - \int\sin x\,dx = x\sin x + \cos x$.
**Step:** Combine: $-(x^2+4)\cos x + 2x\sin x + 2\cos x = -x^2\cos x - 4\cos x + 2\cos x + 2x\sin x = -x^2\cos x + 2x\sin x - 2\cos x$. Add $+C$.

---

:: id=integration-by-parts-twice-14 kp=integration-by-parts-twice d=3 section=integration-by-parts-twice-sec2
? Find $\displaystyle\int x^2\sin(3x)\,dx$.

**Answer:** -\frac{x^2\cos(3x)}{3}+\frac{2x\sin(3x)}{9}+\frac{2\cos(3x)}{27}+C

**Solution:**
**Step:** Recall $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$ and $\displaystyle\int\sin(kx)\,dx = -\dfrac{\cos(kx)}{k}$. Take $u = x^2$, $u' = 2x$, $v' = \sin(3x)$, $v = -\dfrac{\cos(3x)}{3}$.
**Step:** First round: $\displaystyle\int x^2\sin(3x)\,dx = -\frac{x^2\cos(3x)}{3} + \frac23\int x\cos(3x)\,dx$.
**Step:** Second round with $u = x$, $v = \dfrac{\sin(3x)}{3}$: $\displaystyle\int x\cos(3x)\,dx = \frac{x\sin(3x)}{3} - \frac13\int\sin(3x)\,dx = \frac{x\sin(3x)}{3} + \frac{\cos(3x)}{9}$.
**Step:** Multiply by $\tfrac23$ and add: $-\dfrac{x^2\cos(3x)}{3} + \dfrac{2x\sin(3x)}{9} + \dfrac{2\cos(3x)}{27} + C$.

---

:: id=integration-by-parts-twice-15 kp=integration-by-parts-twice d=3 section=integration-by-parts-twice-sec2
? Find $\displaystyle\int x^2\cos\left(\frac{x}{2}\right)dx$.

**Answer:** 2x^2\sin\left(\frac{x}{2}\right)+8x\cos\left(\frac{x}{2}\right)-16\sin\left(\frac{x}{2}\right)+C

**Solution:**
**Step:** The formula is $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$. For $k = \tfrac12$, $\displaystyle\int\cos(kx)\,dx = \dfrac{\sin(kx)}{k}$ gives $2\sin\left(\dfrac{x}{2}\right)$. Take $u = x^2$, $u' = 2x$, $v = 2\sin\left(\dfrac{x}{2}\right)$.
**Step:** First round: $\displaystyle\int x^2\cos\left(\frac x2\right)dx = 2x^2\sin\left(\frac x2\right) - 4\int x\sin\left(\frac x2\right)dx$.
**Step:** Second round with $u = x$ and $v = -2\cos\left(\dfrac x2\right)$: $\displaystyle\int x\sin\left(\frac x2\right)dx = -2x\cos\left(\frac x2\right) + 2\int\cos\left(\frac x2\right)dx = -2x\cos\left(\frac x2\right) + 4\sin\left(\frac x2\right)$.
**Step:** Multiply by $-4$ and add: $2x^2\sin\left(\dfrac x2\right) + 8x\cos\left(\dfrac x2\right) - 16\sin\left(\dfrac x2\right) + C$.

---

:: id=integration-by-parts-twice-16 kp=integration-by-parts-twice d=4 section=integration-by-parts-twice-sec2
? Evaluate $\displaystyle\int_0^{\pi} x^2\cos x\,dx$.

**Answer:** -2\pi

**Solution:**
**Step:** Find an antiderivative $F$ and compute $F(\pi) - F(0)$. By parts, $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$ with $u = x^2$, $v = \sin x$ gives $x^2\sin x - 2\displaystyle\int x\sin x\,dx$.
**Step:** The second round, with $u = x$ and $v = -\cos x$, gives $\displaystyle\int x\sin x\,dx = -x\cos x + \int\cos x\,dx = -x\cos x + \sin x$.
**Step:** So $F(x) = x^2\sin x + 2x\cos x - 2\sin x$.
**Step:** $F(\pi) = 0 + 2\pi(-1) - 0 = -2\pi$ and $F(0) = 0$. The integral is $-2\pi$. It is negative, which makes sense: on $\left(\dfrac\pi2,\pi\right)$ the cosine is negative and $x^2$ is larger, so the negative part outweighs the positive part.

---

:: id=integration-by-parts-twice-17 kp=integration-by-parts-twice d=4 section=integration-by-parts-twice-sec2
? Evaluate $\displaystyle\int_0^{\pi/2} x^2\sin(2x)\,dx$.

**Answer:** \frac{\pi^2}{8}-\frac{1}{2}

**Solution:**
**Step:** Find $F$ with two rounds of $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$, then compute $F\left(\frac\pi2\right) - F(0)$. First round: $u = x^2$, $v = -\dfrac{\cos(2x)}{2}$, giving $-\dfrac{x^2\cos(2x)}{2} + \displaystyle\int x\cos(2x)\,dx$.
**Step:** Second round: $u = x$, $v = \dfrac{\sin(2x)}{2}$, giving $\displaystyle\int x\cos(2x)\,dx = \frac{x\sin(2x)}{2} - \frac12\int\sin(2x)\,dx = \frac{x\sin(2x)}{2} + \frac{\cos(2x)}{4}$.
**Step:** So $F(x) = -\dfrac{x^2\cos(2x)}{2} + \dfrac{x\sin(2x)}{2} + \dfrac{\cos(2x)}{4}$.
**Step:** At $x = \dfrac\pi2$: $\cos\pi = -1$ and $\sin\pi = 0$, so $F = \dfrac{\pi^2}{8} + 0 - \dfrac14$. At $x = 0$: $F = 0 + 0 + \dfrac14$. The integral is $\dfrac{\pi^2}{8} - \dfrac14 - \dfrac14 = \dfrac{\pi^2}{8} - \dfrac12 \approx 0.73$, positive as expected, since $\sin(2x) \ge 0$ on $\left[0, \dfrac\pi2\right]$.

---

:: id=integration-by-parts-twice-18 kp=integration-by-parts-twice d=3 section=integration-by-parts-twice-sec2
? We integrate $\displaystyle\int x^2\sin(4x)\,dx$ by parts with $u = x^2$ and $v' = \sin(4x)$. Which statements are true?

I. After the first round, the leftover integral is $+\dfrac12\displaystyle\int x\cos(4x)\,dx$.

II. One more round, with $u = x$ and $v' = \cos(4x)$, finishes the job.

III. The final answer has no $x^2$ term.

1. I only
2. I and II only
3. II and III only
4. I and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** By parts is $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$. Here $u = x^2$, $u' = 2x$, $v' = \sin(4x)$ and $v = -\dfrac{\cos(4x)}{4}$.
**Step:** Statement I is true. $v\,u' = -\dfrac{\cos(4x)}{4}\cdot 2x = -\dfrac{x\cos(4x)}{2}$, and the formula subtracts $\int v\,u'\,dx$, so the leftover is $+\dfrac12\displaystyle\int x\cos(4x)\,dx$.
**Step:** Statement II is true. The leftover has a linear factor $x$, which the second round differentiates to the constant $1$. The leftover then reduces to $\displaystyle\int\sin(4x)\,dx$, which needs no more by-parts rounds.
**Step:** Statement III is false. The boundary term of the first round is $u\,v = -\dfrac{x^2\cos(4x)}{4}$, and nothing cancels it. The answer is $-\dfrac{x^2\cos(4x)}{4} + \dfrac{x\sin(4x)}{8} + \dfrac{\cos(4x)}{32} + C$, which keeps its $x^2$ term.
**Step:** Combining the verdicts: I true, II true, III false, so only I and II are true.

---

:: id=integration-by-parts-twice-19 kp=integration-by-parts-twice d=1 section=integration-by-parts-twice-sec3
? We integrate $\displaystyle\int 10x^4(\ln x)^2\,dx$ by parts with $u = (\ln x)^2$ and $v' = 10x^4$. The result is $2x^5(\ln x)^2 - k\displaystyle\int x^4\ln x\,dx$. Find $k$.

**Answer:** 4

**Solution:**
**Step:** By parts is $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$. We need $u'$ and $v$.
**Step:** The chain rule gives $u' = 2\ln x\cdot\dfrac1x = \dfrac{2\ln x}{x}$. The power rule gives $v = \displaystyle\int 10x^4\,dx = 2x^5$.
**Step:** Then $v\,u' = 2x^5\cdot\dfrac{2\ln x}{x} = 4x^4\ln x$, so the leftover is $-4\displaystyle\int x^4\ln x\,dx$ and $k = 4$.

---

:: id=integration-by-parts-twice-20 kp=integration-by-parts-twice d=2 section=integration-by-parts-twice-sec3
? Find $\displaystyle\int x(\ln x)^2\,dx$.

**Answer:** \frac{x^2\left(2(\ln x)^2-2\ln x+1\right)}{4}+C

**Solution:**
**Step:** Recall $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$ and $\dfrac{d}{dx}\ln x = \dfrac1x$. The log is the factor to differentiate: $u = (\ln x)^2$, $u' = \dfrac{2\ln x}{x}$, $v' = x$, $v = \dfrac{x^2}{2}$.
**Step:** First round: $\displaystyle\int x(\ln x)^2\,dx = \frac{x^2(\ln x)^2}{2} - \int\frac{x^2}{2}\cdot\frac{2\ln x}{x}\,dx = \frac{x^2(\ln x)^2}{2} - \int x\ln x\,dx$.
**Step:** Second round with $u = \ln x$, $v = \dfrac{x^2}{2}$: $\displaystyle\int x\ln x\,dx = \frac{x^2\ln x}{2} - \frac12\int x\,dx = \frac{x^2\ln x}{2} - \frac{x^2}{4}$.
**Step:** Subtract it: $\dfrac{x^2(\ln x)^2}{2} - \dfrac{x^2\ln x}{2} + \dfrac{x^2}{4} = \dfrac{x^2}{4}\left(2(\ln x)^2 - 2\ln x + 1\right)$. Add $+C$.

---

:: id=integration-by-parts-twice-21 kp=integration-by-parts-twice d=3 section=integration-by-parts-twice-sec3
? Find $\displaystyle\int\frac{(\ln x)^2}{x^2}\,dx$.

**Answer:** -\frac{(\ln x)^2+2\ln x+2}{x}+C

**Solution:**
**Step:** Write the integrand as $(\ln x)^2\cdot x^{-2}$. By parts, $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$ with $u = (\ln x)^2$, $u' = \dfrac{2\ln x}{x}$, $v' = x^{-2}$, $v = -\dfrac1x$ (power rule with $n = -2$).
**Step:** First round: $\displaystyle\int\frac{(\ln x)^2}{x^2}\,dx = -\frac{(\ln x)^2}{x} + 2\int\frac{\ln x}{x^2}\,dx$. The sign changed because $v$ is negative.
**Step:** Second round with $u = \ln x$, $u' = \dfrac1x$, $v = -\dfrac1x$: $\displaystyle\int x^{-2}\ln x\,dx = -\frac{\ln x}{x} + \int x^{-2}\,dx = -\frac{\ln x}{x} - \frac1x$.
**Step:** Multiply by $2$ and add: $-\dfrac{(\ln x)^2}{x} - \dfrac{2\ln x}{x} - \dfrac2x = -\dfrac{(\ln x)^2 + 2\ln x + 2}{x}$. Add $+C$.

---

:: id=integration-by-parts-twice-22 kp=integration-by-parts-twice d=3 section=integration-by-parts-twice-sec3
? Find $\displaystyle\int 6x^2(\ln x)^2\,dx$.

**Answer:** \frac{2x^3\left(9(\ln x)^2-6\ln x+2\right)}{9}+C

**Solution:**
**Step:** The formula is $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$. Take $u = (\ln x)^2$, $u' = \dfrac{2\ln x}{x}$, $v' = 6x^2$, $v = 2x^3$.
**Step:** First round: $\displaystyle 2x^3(\ln x)^2 - \int 2x^3\cdot\frac{2\ln x}{x}\,dx = 2x^3(\ln x)^2 - 4\int x^2\ln x\,dx$.
**Step:** Second round with $u = \ln x$, $v = \dfrac{x^3}{3}$: $\displaystyle\int x^2\ln x\,dx = \frac{x^3\ln x}{3} - \frac13\int x^2\,dx = \frac{x^3\ln x}{3} - \frac{x^3}{9}$.
**Step:** Multiply by $-4$ and add: $2x^3(\ln x)^2 - \dfrac{4x^3\ln x}{3} + \dfrac{4x^3}{9} = \dfrac{2x^3}{9}\left(9(\ln x)^2 - 6\ln x + 2\right)$. Add $+C$.

---

:: id=integration-by-parts-twice-23 kp=integration-by-parts-twice d=4 section=integration-by-parts-twice-sec3
? Evaluate $\displaystyle\int_1^e 4x(\ln x)^2\,dx$.

**Answer:** e^2-1

**Solution:**
**Step:** Find an antiderivative $F$ and compute $F(e) - F(1)$. By parts, $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$ with $u = (\ln x)^2$, $v = 2x^2$ (for $v' = 4x$) gives $2x^2(\ln x)^2 - 4\displaystyle\int x\ln x\,dx$.
**Step:** The second round, with $u = \ln x$ and $v = \dfrac{x^2}{2}$, gives $\displaystyle\int x\ln x\,dx = \dfrac{x^2\ln x}{2} - \dfrac{x^2}{4}$. So $F(x) = 2x^2(\ln x)^2 - 2x^2\ln x + x^2$.
**Step:** At $x = e$ we have $\ln e = 1$, so $F(e) = 2e^2 - 2e^2 + e^2 = e^2$. At $x = 1$ we have $\ln 1 = 0$, so $F(1) = 1$.
**Step:** The integral is $e^2 - 1 \approx 6.39$, positive as the integrand is.

---

:: id=integration-by-parts-twice-24 kp=integration-by-parts-twice d=5 section=integration-by-parts-twice-sec3
? Evaluate $\displaystyle\int_1^e\frac{(\ln x)^2}{x^2}\,dx$.

**Answer:** 2-\frac{5}{e}

**Solution:**
**Step:** Use $F(e) - F(1)$ for an antiderivative $F$. By parts, $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$ with $u = (\ln x)^2$ and $v = -\dfrac1x$ gives $-\dfrac{(\ln x)^2}{x} + 2\displaystyle\int\dfrac{\ln x}{x^2}\,dx$.
**Step:** The second round, with $u = \ln x$ and $v = -\dfrac1x$, gives $\displaystyle\int x^{-2}\ln x\,dx = -\dfrac{\ln x}{x} - \dfrac1x$. So $F(x) = -\dfrac{(\ln x)^2 + 2\ln x + 2}{x}$.
**Step:** At $x = e$: $\ln e = 1$, so $F(e) = -\dfrac{1 + 2 + 2}{e} = -\dfrac5e$.
**Step:** At $x = 1$: $\ln 1 = 0$, so $F(1) = -\dfrac{0+0+2}{1} = -2$.
**Step:** The integral is $F(e) - F(1) = -\dfrac5e + 2 = 2 - \dfrac5e \approx 0.16$. It is positive and small, which fits an integrand that is $0$ at $x = 1$ and at most $\dfrac{1}{e^2}$ on the interval.

---

:: id=integration-by-parts-twice-25 kp=integration-by-parts-twice d=3 section=integration-by-parts-twice-sec3
? We want $\displaystyle\int x^2(\ln x)^2\,dx$. Which statements are true?

I. Taking $u = (\ln x)^2$ and $v' = x^2$ is a good first choice.

II. Taking $u = x^2$ and $v' = (\ln x)^2$ is a good first choice, since $x^2$ gets simpler when differentiated.

III. After the first round with $u = (\ln x)^2$, the leftover integral has one factor of $\ln x$ instead of two.

1. I only
2. I and II only
3. II and III only
4. I and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** By parts is $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$. We choose $u$ so that $u'$ is simpler and $v'$ is something we can integrate.
**Step:** Statement I is true. $(\ln x)^2$ has the derivative $\dfrac{2\ln x}{x}$, with only one log, and $v' = x^2$ integrates by the power rule to $\dfrac{x^3}{3}$.
**Step:** Statement II is false. To get $v$ we would have to integrate $(\ln x)^2$, which is harder than the integral we began with. Making $u'$ simple does not help if $v$ is out of reach.
**Step:** Statement III is true. $v\,u' = \dfrac{x^3}{3}\cdot\dfrac{2\ln x}{x} = \dfrac{2x^2\ln x}{3}$, which holds a single log. A second round removes it.
**Step:** Combining the verdicts: I true, II false, III true, so only I and III are true.
