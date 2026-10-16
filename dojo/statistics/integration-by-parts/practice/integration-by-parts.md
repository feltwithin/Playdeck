:: id=integration-by-parts-01 kp=integration-by-parts d=1 section=integration-by-parts-sec1
? Find $\displaystyle\int 3x\,e^{2x}\,dx$.

**Answer:** \frac{3xe^{2x}}{2}-\frac{3e^{2x}}{4}+C

**Solution:**
**Step:** Integration by parts says $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$. We split the integrand into a factor to differentiate, $u$, and a factor to integrate, $v'$. The constant $3$ stays in front of the whole integral.
**Step:** Take $u = x$ and $v' = e^{2x}$. Then $u' = 1$ and $v = \dfrac{e^{2x}}{2}$.
**Step:** Substitute: $\displaystyle\int x\,e^{2x}\,dx = \frac{x\,e^{2x}}{2} - \frac12\int e^{2x}\,dx = \frac{x\,e^{2x}}{2} - \frac{e^{2x}}{4}$.
**Step:** Multiply by $3$ and add the constant: $\dfrac{3x\,e^{2x}}{2} - \dfrac{3e^{2x}}{4} + C$. Check: the derivative is $\dfrac{3e^{2x}}{2} + 3x\,e^{2x} - \dfrac{3e^{2x}}{2} = 3x\,e^{2x}$.

---

:: id=integration-by-parts-02 kp=integration-by-parts d=1 section=integration-by-parts-sec1
? Find $\displaystyle\int x\,e^{5x}\,dx$.

**Answer:** \frac{xe^{5x}}{5}-\frac{e^{5x}}{25}+C

**Solution:**
**Step:** The by-parts formula is $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$. We want the factor that gets simpler under differentiation to be $u$.
**Step:** Take $u = x$, so $u' = 1$, and $v' = e^{5x}$, so $v = \dfrac{e^{5x}}{5}$.
**Step:** Substitute: $\displaystyle\int x\,e^{5x}\,dx = \frac{x\,e^{5x}}{5} - \frac15\int e^{5x}\,dx$.
**Step:** Finish: $\dfrac15\cdot\dfrac{e^{5x}}{5} = \dfrac{e^{5x}}{25}$, so the result is $\dfrac{x\,e^{5x}}{5} - \dfrac{e^{5x}}{25} + C$.

---

:: id=integration-by-parts-03 kp=integration-by-parts d=2 section=integration-by-parts-sec1
? Find $\displaystyle\int x\,e^{-3x}\,dx$.

**Answer:** -\frac{xe^{-3x}}{3}-\frac{e^{-3x}}{9}+C

**Solution:**
**Step:** Use $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$ with $u = x$ and $v' = e^{-3x}$. Then $u' = 1$ and $v = -\dfrac{e^{-3x}}{3}$, where the minus sign comes from the $-3$ in the exponent.
**Step:** Substitute: $\displaystyle\int x\,e^{-3x}\,dx = -\frac{x\,e^{-3x}}{3} - \int\left(-\frac{e^{-3x}}{3}\right)dx = -\frac{x\,e^{-3x}}{3} + \frac13\int e^{-3x}\,dx$.
**Step:** Now $\displaystyle\int e^{-3x}\,dx = -\dfrac{e^{-3x}}{3}$, so the second term is $-\dfrac{e^{-3x}}{9}$.
**Step:** The result is $-\dfrac{x\,e^{-3x}}{3} - \dfrac{e^{-3x}}{9} + C$. Check: the derivative is $-\dfrac{e^{-3x}}{3} + x\,e^{-3x} + \dfrac{e^{-3x}}{3} = x\,e^{-3x}$.

---

:: id=integration-by-parts-04 kp=integration-by-parts d=2 section=integration-by-parts-sec1
? Find $\displaystyle\int 5x\,e^{-x/2}\,dx$.

**Answer:** -10xe^{-x/2}-20e^{-x/2}+C

**Solution:**
**Step:** The formula is $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$. Keep the constant $5$ outside and take $u = x$, $v' = e^{-x/2}$.
**Step:** Then $u' = 1$, and since $\displaystyle\int e^{-x/2}\,dx = \frac{e^{-x/2}}{-1/2} = -2e^{-x/2}$, we have $v = -2e^{-x/2}$.
**Step:** Substitute: $\displaystyle\int x\,e^{-x/2}\,dx = -2x\,e^{-x/2} + 2\int e^{-x/2}\,dx = -2x\,e^{-x/2} - 4e^{-x/2}$.
**Step:** Multiply by $5$: $-10x\,e^{-x/2} - 20e^{-x/2} + C$.

---

:: id=integration-by-parts-05 kp=integration-by-parts d=2 section=integration-by-parts-sec1
? Find $\displaystyle\int x\,3^x\,dx$.

**Answer:** \frac{x3^x}{\ln 3}-\frac{3^x}{(\ln 3)^2}+C

**Solution:**
**Step:** Recall $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$ and $\displaystyle\int a^x\,dx = \dfrac{a^x}{\ln a}$.
**Step:** Take $u = x$, $u' = 1$, $v' = 3^x$ and $v = \dfrac{3^x}{\ln 3}$.
**Step:** Substitute: $\displaystyle\int x\,3^x\,dx = \frac{x\,3^x}{\ln 3} - \frac{1}{\ln 3}\int 3^x\,dx$.
**Step:** The last integral is $\dfrac{3^x}{\ln 3}$, so the result is $\dfrac{x\,3^x}{\ln 3} - \dfrac{3^x}{(\ln 3)^2} + C$. The number $\ln 3$ is a constant, so it stays outside the integral.

---

:: id=integration-by-parts-06 kp=integration-by-parts d=3 section=integration-by-parts-sec1
? Find $\displaystyle\int x\,5^x\,dx$.

**Answer:** \frac{x5^x}{\ln 5}-\frac{5^x}{(\ln 5)^2}+C

**Solution:**
**Step:** The by-parts formula is $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$, and the exponential rule is $\displaystyle\int a^x\,dx = \dfrac{a^x}{\ln a}$.
**Step:** The factor $x$ gets simpler when differentiated, so $u = x$ and $u' = 1$. The other factor is $v' = 5^x$, so $v = \dfrac{5^x}{\ln 5}$.
**Step:** Substitute: $\displaystyle\int x\,5^x\,dx = \frac{x\,5^x}{\ln 5} - \int\frac{5^x}{\ln 5}\,dx$.
**Step:** Integrate $5^x$ once more, which brings another factor $\dfrac{1}{\ln 5}$: the result is $\dfrac{x\,5^x}{\ln 5} - \dfrac{5^x}{(\ln 5)^2} + C$.

---

:: id=integration-by-parts-07 kp=integration-by-parts d=3 section=integration-by-parts-sec1
? Find $\displaystyle\int (2x+1)\,e^{-x}\,dx$.

**Answer:** -(2x+3)e^{-x}+C

**Solution:**
**Step:** Recall $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$. The linear factor $2x + 1$ becomes a constant when differentiated, so take $u = 2x + 1$ and $v' = e^{-x}$.
**Step:** Then $u' = 2$ and $v = -e^{-x}$.
**Step:** Substitute: $\displaystyle\int (2x+1)\,e^{-x}\,dx = -(2x+1)e^{-x} + 2\int e^{-x}\,dx = -(2x+1)e^{-x} - 2e^{-x}$.
**Step:** Factor out $-e^{-x}$: $-e^{-x}\big((2x+1) + 2\big) = -(2x+3)e^{-x}$, so the result is $-(2x+3)e^{-x} + C$. Check: the derivative of $-(2x+3)e^{-x}$ is $-2e^{-x} + (2x+3)e^{-x} = (2x+1)e^{-x}$.

---

:: id=integration-by-parts-08 kp=integration-by-parts d=2 section=integration-by-parts-sec1
? We integrate $\displaystyle\int x\,e^{-4x}\,dx$ by parts. Which statements are true?

I. Taking $u = x$ gives $u' = 1$, which is simpler than $u$.

II. Taking $u = e^{-4x}$ and $v' = x$ leads to a new integral that contains $x^2$.

III. Taking $u = x$ gives $v = -4e^{-4x}$.

1. I only
2. II only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Integration by parts is $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$. The choice is good when the new integral $\displaystyle\int v\,u'\,dx$ is simpler than the original.
**Step:** Statement I is true: the derivative of $x$ is the constant $1$, which is simpler.
**Step:** Statement II is true. With $u = e^{-4x}$ and $v' = x$ we get $v = \dfrac{x^2}{2}$ and $u' = -4e^{-4x}$, so the new integral is $\displaystyle\int -2x^2e^{-4x}\,dx$, harder than the original.
**Step:** Statement III is false. With $v' = e^{-4x}$ we divide by $-4$, so $v = -\dfrac{e^{-4x}}{4}$, not $-4e^{-4x}$. Only I and II are true.

---

:: id=integration-by-parts-09 kp=integration-by-parts d=1 section=integration-by-parts-sec2
? Find $\displaystyle\int 3x\sin x\,dx$.

**Answer:** -3x\cos x+3\sin x+C

**Solution:**
**Step:** The by-parts formula is $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$, and $\displaystyle\int\sin x\,dx = -\cos x$. Keep the constant $3$ outside.
**Step:** Take $u = x$, $u' = 1$, $v' = \sin x$ and $v = -\cos x$.
**Step:** Substitute: $\displaystyle\int x\sin x\,dx = -x\cos x + \int\cos x\,dx = -x\cos x + \sin x$.
**Step:** Multiply by $3$: $-3x\cos x + 3\sin x + C$. Check: the derivative is $-3\cos x + 3x\sin x + 3\cos x = 3x\sin x$.

---

:: id=integration-by-parts-10 kp=integration-by-parts d=1 section=integration-by-parts-sec2
? Find $\displaystyle\int 4x\cos x\,dx$.

**Answer:** 4x\sin x+4\cos x+C

**Solution:**
**Step:** Use $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$ on $x\cos x$ and multiply by $4$ at the end.
**Step:** Take $u = x$, $u' = 1$, $v' = \cos x$ and $v = \sin x$.
**Step:** Substitute: $\displaystyle\int x\cos x\,dx = x\sin x - \int\sin x\,dx = x\sin x + \cos x$, since $\displaystyle\int\sin x\,dx = -\cos x$.
**Step:** Multiply by $4$: $4x\sin x + 4\cos x + C$.

---

:: id=integration-by-parts-11 kp=integration-by-parts d=2 section=integration-by-parts-sec2
? Find $\displaystyle\int x\sin(2x)\,dx$.

**Answer:** -\frac{x\cos(2x)}{2}+\frac{\sin(2x)}{4}+C

**Solution:**
**Step:** Recall $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$ and $\displaystyle\int\sin(kx)\,dx = -\dfrac{\cos(kx)}{k}$.
**Step:** Take $u = x$, $u' = 1$, $v' = \sin(2x)$ and $v = -\dfrac{\cos(2x)}{2}$.
**Step:** Substitute: $-\dfrac{x\cos(2x)}{2} + \dfrac12\displaystyle\int\cos(2x)\,dx$. The sign changes to plus because $v$ is negative.
**Step:** Since $\displaystyle\int\cos(2x)\,dx = \dfrac{\sin(2x)}{2}$, the result is $-\dfrac{x\cos(2x)}{2} + \dfrac{\sin(2x)}{4} + C$.

---

:: id=integration-by-parts-12 kp=integration-by-parts d=2 section=integration-by-parts-sec2
? Find $\displaystyle\int x\cos(4x)\,dx$.

**Answer:** \frac{x\sin(4x)}{4}+\frac{\cos(4x)}{16}+C

**Solution:**
**Step:** Recall $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$ and $\displaystyle\int\cos(kx)\,dx = \dfrac{\sin(kx)}{k}$.
**Step:** Take $u = x$, $u' = 1$, $v' = \cos(4x)$ and $v = \dfrac{\sin(4x)}{4}$.
**Step:** Substitute: $\dfrac{x\sin(4x)}{4} - \dfrac14\displaystyle\int\sin(4x)\,dx$.
**Step:** Now $\displaystyle\int\sin(4x)\,dx = -\dfrac{\cos(4x)}{4}$, so the result is $\dfrac{x\sin(4x)}{4} + \dfrac{\cos(4x)}{16} + C$.

---

:: id=integration-by-parts-13 kp=integration-by-parts d=3 section=integration-by-parts-sec2
? Find $\displaystyle\int (x+1)\cos(2x)\,dx$.

**Answer:** \frac{(x+1)\sin(2x)}{2}+\frac{\cos(2x)}{4}+C

**Solution:**
**Step:** The formula is $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$. The linear factor is the one to differentiate: $u = x + 1$, $u' = 1$.
**Step:** The other factor is $v' = \cos(2x)$, so $v = \dfrac{\sin(2x)}{2}$.
**Step:** Substitute: $\dfrac{(x+1)\sin(2x)}{2} - \dfrac12\displaystyle\int\sin(2x)\,dx$.
**Step:** Since $\displaystyle\int\sin(2x)\,dx = -\dfrac{\cos(2x)}{2}$, the second term is $+\dfrac{\cos(2x)}{4}$. The result is $\dfrac{(x+1)\sin(2x)}{2} + \dfrac{\cos(2x)}{4} + C$.

---

:: id=integration-by-parts-14 kp=integration-by-parts d=3 section=integration-by-parts-sec2
? Find $\displaystyle\int (2x-1)\sin(3x)\,dx$.

**Answer:** -\frac{(2x-1)\cos(3x)}{3}+\frac{2\sin(3x)}{9}+C

**Solution:**
**Step:** Recall $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$. Take $u = 2x - 1$, so $u' = 2$, and $v' = \sin(3x)$, so $v = -\dfrac{\cos(3x)}{3}$.
**Step:** Substitute: $-\dfrac{(2x-1)\cos(3x)}{3} + \displaystyle\int\dfrac{\cos(3x)}{3}\cdot 2\,dx = -\dfrac{(2x-1)\cos(3x)}{3} + \dfrac23\int\cos(3x)\,dx$. This time $u' = 2$, not $1$, so a factor $2$ appears.
**Step:** Since $\displaystyle\int\cos(3x)\,dx = \dfrac{\sin(3x)}{3}$, the last term is $\dfrac{2\sin(3x)}{9}$.
**Step:** The result is $-\dfrac{(2x-1)\cos(3x)}{3} + \dfrac{2\sin(3x)}{9} + C$.

---

:: id=integration-by-parts-15 kp=integration-by-parts d=4 section=integration-by-parts-sec2
? Find $\displaystyle\int (x-4)\sin\left(\frac{x}{2}\right)dx$.

**Answer:** -2(x-4)\cos\left(\frac{x}{2}\right)+4\sin\left(\frac{x}{2}\right)+C

**Solution:**
**Step:** The formula is $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$ and $\displaystyle\int\sin(kx)\,dx = -\dfrac{\cos(kx)}{k}$. Here $k = \dfrac12$, so dividing by $k$ means multiplying by $2$.
**Step:** Take $u = x - 4$, $u' = 1$, $v' = \sin\left(\dfrac{x}{2}\right)$ and $v = -2\cos\left(\dfrac{x}{2}\right)$.
**Step:** Substitute: $-2(x-4)\cos\left(\dfrac{x}{2}\right) + 2\displaystyle\int\cos\left(\dfrac{x}{2}\right)dx$.
**Step:** Since $\displaystyle\int\cos\left(\dfrac{x}{2}\right)dx = 2\sin\left(\dfrac{x}{2}\right)$, the last term is $4\sin\left(\dfrac{x}{2}\right)$. The result is $-2(x-4)\cos\left(\dfrac{x}{2}\right) + 4\sin\left(\dfrac{x}{2}\right) + C$.

---

:: id=integration-by-parts-16 kp=integration-by-parts d=2 section=integration-by-parts-sec2
? We integrate $\displaystyle\int x\cos(5x)\,dx$ by parts with $u = x$ and $v' = \cos(5x)$. Which statements are true?

I. $v = \dfrac{\sin(5x)}{5}$.

II. $v = 5\sin(5x)$.

III. The remaining integral is $\displaystyle\int\frac{\sin(5x)}{5}\,dx$.

1. I only
2. I and II only
3. II and III only
4. I and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** Integration by parts is $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$. We need $v$, an antiderivative of $v' = \cos(5x)$, and $u' = 1$.
**Step:** Statement I is true: $\displaystyle\int\cos(5x)\,dx = \dfrac{\sin(5x)}{5}$, because the chain rule factor $5$ is divided out.
**Step:** Statement II is false. Multiplying by $5$ is what differentiation does, not integration.
**Step:** Statement III is true: the new integral is $\displaystyle\int v\,u'\,dx = \int\dfrac{\sin(5x)}{5}\cdot 1\,dx$. Only I and III are true.

---

:: id=integration-by-parts-17 kp=integration-by-parts d=1 section=integration-by-parts-sec3
? Evaluate $\displaystyle\int_0^1 x\,e^x\,dx$.

**Answer:** 1

**Solution:**
**Step:** The definite formula is $\displaystyle\int_a^b u\,v'\,dx = \Big[u\,v\Big]_a^b - \int_a^b v\,u'\,dx$.
**Step:** Take $u = x$, $u' = 1$, $v' = e^x$ and $v = e^x$.
**Step:** Substitute: $\displaystyle\int_0^1 x\,e^x\,dx = \Big[x\,e^x\Big]_0^1 - \int_0^1 e^x\,dx = (e - 0) - (e - 1)$.
**Step:** The result is $e - e + 1 = 1$.

---

:: id=integration-by-parts-18 kp=integration-by-parts d=2 section=integration-by-parts-sec3
? Evaluate $\displaystyle\int_0^{1/2} 4x\,e^{2x}\,dx$.

**Answer:** 1

**Solution:**
**Step:** Recall $\displaystyle\int_a^b u\,v'\,dx = \Big[u\,v\Big]_a^b - \int_a^b v\,u'\,dx$. Keep the factor $4$ outside.
**Step:** Take $u = x$, $u' = 1$, $v' = e^{2x}$ and $v = \dfrac{e^{2x}}{2}$. Then $\displaystyle\int_0^{1/2} x\,e^{2x}\,dx = \left[\dfrac{x\,e^{2x}}{2}\right]_0^{1/2} - \dfrac12\int_0^{1/2} e^{2x}\,dx$.
**Step:** The boundary term is $\dfrac{(1/2)\,e}{2} - 0 = \dfrac{e}{4}$. The remaining integral is $\dfrac12\cdot\dfrac{e - 1}{2} = \dfrac{e-1}{4}$. So the integral without the $4$ is $\dfrac{e}{4} - \dfrac{e-1}{4} = \dfrac14$.
**Step:** Multiply by $4$: the answer is $1$.

---

:: id=integration-by-parts-19 kp=integration-by-parts d=2 section=integration-by-parts-sec3
? Evaluate $\displaystyle\int_0^{\pi/2} x\sin x\,dx$.

**Answer:** 1

**Solution:**
**Step:** The formula is $\displaystyle\int_a^b u\,v'\,dx = \Big[u\,v\Big]_a^b - \int_a^b v\,u'\,dx$.
**Step:** Take $u = x$, $u' = 1$, $v' = \sin x$ and $v = -\cos x$.
**Step:** Substitute: $\displaystyle\int_0^{\pi/2} x\sin x\,dx = \Big[-x\cos x\Big]_0^{\pi/2} + \int_0^{\pi/2}\cos x\,dx$.
**Step:** The boundary term is $-\dfrac{\pi}{2}\cos\dfrac{\pi}{2} - 0 = 0$, and $\displaystyle\int_0^{\pi/2}\cos x\,dx = \sin\dfrac{\pi}{2} - \sin 0 = 1$. The answer is $1$.

---

:: id=integration-by-parts-20 kp=integration-by-parts d=3 section=integration-by-parts-sec3
? Evaluate $\displaystyle\int_0^1 x\,e^{-2x}\,dx$.

**Answer:** \frac{1-3e^{-2}}{4}

**Solution:**
**Step:** Recall $\displaystyle\int_a^b u\,v'\,dx = \Big[u\,v\Big]_a^b - \int_a^b v\,u'\,dx$.
**Step:** Take $u = x$, $u' = 1$, $v' = e^{-2x}$ and $v = -\dfrac{e^{-2x}}{2}$. The integral becomes $\left[-\dfrac{x\,e^{-2x}}{2}\right]_0^1 + \dfrac12\displaystyle\int_0^1 e^{-2x}\,dx$.
**Step:** The boundary term is $-\dfrac{e^{-2}}{2} - 0$. The integral is $\dfrac12\left[-\dfrac{e^{-2x}}{2}\right]_0^1 = \dfrac12\cdot\dfrac{1 - e^{-2}}{2} = \dfrac{1 - e^{-2}}{4}$.
**Step:** Add: $-\dfrac{e^{-2}}{2} + \dfrac{1 - e^{-2}}{4} = \dfrac{-2e^{-2} + 1 - e^{-2}}{4} = \dfrac{1 - 3e^{-2}}{4}$.

---

:: id=integration-by-parts-21 kp=integration-by-parts d=3 section=integration-by-parts-sec3
? Evaluate $\displaystyle\int_0^{\pi/3} x\cos(3x)\,dx$.

**Answer:** -\frac{2}{9}

**Solution:**
**Step:** The formula is $\displaystyle\int_a^b u\,v'\,dx = \Big[u\,v\Big]_a^b - \int_a^b v\,u'\,dx$.
**Step:** Take $u = x$, $u' = 1$, $v' = \cos(3x)$ and $v = \dfrac{\sin(3x)}{3}$. The integral is $\left[\dfrac{x\sin(3x)}{3}\right]_0^{\pi/3} - \dfrac13\displaystyle\int_0^{\pi/3}\sin(3x)\,dx$.
**Step:** The boundary term is $0$: at $\dfrac{\pi}{3}$, $\sin\pi = 0$, and at $0$ the factor $x$ is $0$.
**Step:** The remaining part is $-\dfrac13\left[-\dfrac{\cos(3x)}{3}\right]_0^{\pi/3} = \dfrac19\big(\cos\pi - \cos 0\big) = \dfrac19(-1 - 1) = -\dfrac29$.

---

:: id=integration-by-parts-22 kp=integration-by-parts d=3 section=integration-by-parts-sec3
? Evaluate $\displaystyle\int_0^{\pi}(x+1)\sin x\,dx$.

**Answer:** \pi+2

**Solution:**
**Step:** Recall $\displaystyle\int_a^b u\,v'\,dx = \Big[u\,v\Big]_a^b - \int_a^b v\,u'\,dx$. Take $u = x + 1$, $u' = 1$, $v' = \sin x$ and $v = -\cos x$.
**Step:** Substitute: $\Big[-(x+1)\cos x\Big]_0^{\pi} + \displaystyle\int_0^{\pi}\cos x\,dx$.
**Step:** At $x = \pi$ the boundary term is $-(\pi+1)(-1) = \pi + 1$. At $x = 0$ it is $-(1)(1) = -1$. The difference is $\pi + 1 - (-1) = \pi + 2$.
**Step:** The remaining integral is $\sin\pi - \sin 0 = 0$, so the answer is $\pi + 2$.

---

:: id=integration-by-parts-23 kp=integration-by-parts d=4 section=integration-by-parts-sec3
? Evaluate $\displaystyle\int_1^2 x\,e^{3x}\,dx$.

**Answer:** \frac{5e^6-2e^3}{9}

**Solution:**
**Step:** The formula is $\displaystyle\int_a^b u\,v'\,dx = \Big[u\,v\Big]_a^b - \int_a^b v\,u'\,dx$. Take $u = x$, $u' = 1$, $v' = e^{3x}$ and $v = \dfrac{e^{3x}}{3}$.
**Step:** An antiderivative is $F(x) = \dfrac{x\,e^{3x}}{3} - \dfrac{e^{3x}}{9}$, from $\displaystyle\int x\,e^{3x}\,dx = \dfrac{x\,e^{3x}}{3} - \dfrac13\int e^{3x}\,dx$.
**Step:** At $x = 2$: $\dfrac{2e^6}{3} - \dfrac{e^6}{9} = \dfrac{6e^6 - e^6}{9} = \dfrac{5e^6}{9}$. At $x = 1$: $\dfrac{e^3}{3} - \dfrac{e^3}{9} = \dfrac{2e^3}{9}$.
**Step:** Subtract: $F(2) - F(1) = \dfrac{5e^6 - 2e^3}{9}$. The lower limit is not $0$, so the boundary term does not vanish.

---

:: id=integration-by-parts-24 kp=integration-by-parts d=4 section=integration-by-parts-sec3
? Evaluate $\displaystyle\int_0^2 (3-x)\,e^{x/2}\,dx$.

**Answer:** 6e-10

**Solution:**
**Step:** Recall $\displaystyle\int_a^b u\,v'\,dx = \Big[u\,v\Big]_a^b - \int_a^b v\,u'\,dx$. Take $u = 3 - x$, so $u' = -1$, and $v' = e^{x/2}$, so $v = 2e^{x/2}$.
**Step:** Substitute: $\Big[2(3-x)e^{x/2}\Big]_0^2 + 2\displaystyle\int_0^2 e^{x/2}\,dx$. The sign is plus, because $-\int v\,u' = -\int v\cdot(-1) = +\int v$.
**Step:** The boundary term is $2(1)e - 2(3)(1) = 2e - 6$.
**Step:** The remaining integral is $2\cdot\left[2e^{x/2}\right]_0^2 = 4(e - 1)$. The total is $2e - 6 + 4e - 4 = 6e - 10$.

---

:: id=integration-by-parts-25 kp=integration-by-parts d=5 section=integration-by-parts-sec3
? Evaluate $\displaystyle\int_{\pi/6}^{\pi/2} 3x\cos(3x)\,dx$.

**Answer:** -\frac{2\pi}{3}

**Solution:**
**Step:** The formula is $\displaystyle\int_a^b u\,v'\,dx = \Big[u\,v\Big]_a^b - \int_a^b v\,u'\,dx$. Take $u = 3x$, $u' = 3$, $v' = \cos(3x)$ and $v = \dfrac{\sin(3x)}{3}$.
**Step:** An antiderivative is $F(x) = x\sin(3x) + \dfrac{\cos(3x)}{3}$, since $\displaystyle\int 3x\cos(3x)\,dx = x\sin(3x) - \int\sin(3x)\,dx$ and $\displaystyle\int\sin(3x)\,dx = -\dfrac{\cos(3x)}{3}$.
**Step:** At $x = \dfrac{\pi}{2}$: $3x = \dfrac{3\pi}{2}$, where $\sin = -1$ and $\cos = 0$, so $F = -\dfrac{\pi}{2}$.
**Step:** At $x = \dfrac{\pi}{6}$: $3x = \dfrac{\pi}{2}$, where $\sin = 1$ and $\cos = 0$, so $F = \dfrac{\pi}{6}$.
**Step:** Subtract: $-\dfrac{\pi}{2} - \dfrac{\pi}{6} = -\dfrac{3\pi}{6} - \dfrac{\pi}{6} = -\dfrac{2\pi}{3}$. A negative answer fits, since $\cos(3x)$ is negative on most of this interval.
