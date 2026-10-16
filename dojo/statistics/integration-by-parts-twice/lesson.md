---
topic: integration-by-parts-twice
title: Integration by parts, twice
order: 238
kps:
  - key: integration-by-parts-twice
    title: "Integrating a quadratic factor times an exponential, a sine or cosine, or a log by applying integration by parts twice"
    prerequisites: [integration-by-parts/integration-by-parts, antiderivatives/antiderivatives]
---

# Lesson: full
:: id=integration-by-parts-twice-lesson minutes=18 title="Integration by parts, twice"

## When one round of by parts is not enough
:: role=tutorial kp=integration-by-parts-twice

Take $\displaystyle\int x^2 e^{3x}\,dx$. The factor $x^2$ is the one that gets simpler when we differentiate it, so we try $u = x^2$ and $v' = e^{3x}$. Recall the formula:

$$\int u\,v'\,dx = u\,v - \int v\,u'\,dx.$$

Here $u' = 2x$ and $v = \dfrac{e^{3x}}{3}$, so

$$\int x^2 e^{3x}\,dx = \frac{x^2 e^{3x}}{3} - \int \frac{e^{3x}}{3}\cdot 2x\,dx = \frac{x^2 e^{3x}}{3} - \frac23\int x\,e^{3x}\,dx.$$

We did not finish, but the power of $x$ dropped from $2$ to $1$. The new integral is exactly the kind we already know how to solve by parts. So the plan is simple: **apply the formula once, then apply it again to the leftover integral.** Each round lowers the power of $x$ by one, so a factor $x^2$ needs two rounds.

Two habits keep the algebra under control. Finish the second integral completely before you put it back, and keep the multiplier in front of it (here $-\tfrac23$) so it multiplies everything the second round produces. Add the single $+C$ at the very end.

---

:: role=check kp=integration-by-parts-twice id=integration-by-parts-twice-lesson-check-0
? We integrate $\displaystyle\int x^2 e^{3x}\,dx$ by parts with $u = x^2$ and $v' = e^{3x}$. The result is $\dfrac{x^2 e^{3x}}{3} + k\displaystyle\int x\,e^{3x}\,dx$. Find $k$.

**Answer:** -\frac{2}{3}

**Solution:**
**Step:** The formula is $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$, where $u$ is the factor we differentiate and $v$ is an antiderivative of $v'$. The leftover integral is $-\displaystyle\int v\,u'\,dx$.
**Step:** With $u = x^2$ we get $u' = 2x$, and with $v' = e^{3x}$ we get $v = \dfrac{e^{3x}}{3}$.
**Step:** Then $v\,u' = \dfrac{e^{3x}}{3}\cdot 2x = \dfrac23\,x\,e^{3x}$. The formula subtracts this integral, so the leftover is $-\dfrac23\displaystyle\int x\,e^{3x}\,dx$ and $k = -\dfrac23$.

---

## Example: a quadratic times an exponential, as a definite integral
:: role=example kp=integration-by-parts-twice id=integration-by-parts-twice-sec1

Evaluate $\displaystyle\int_0^1 (t^2-1)\,e^{3t}\,dt$.

**Step 1: plan.** The integrand is a polynomial times an exponential, so we use integration by parts, $\displaystyle\int u\,v'\,dt = u\,v - \int v\,u'\,dt$. We find the indefinite integral first and put in the limits at the end.

**Step 2: first round.** Differentiate the polynomial and integrate the exponential:
$$u = t^2-1 \Rightarrow u' = 2t, \qquad v' = e^{3t} \Rightarrow v = \frac{e^{3t}}{3}.$$
Then
$$\int (t^2-1)e^{3t}\,dt = \frac{(t^2-1)e^{3t}}{3} - \frac23\int t\,e^{3t}\,dt.$$

**Step 3: second round on the leftover.** For $\displaystyle\int t\,e^{3t}\,dt$ take $u = t$, $u' = 1$, $v' = e^{3t}$, $v = \dfrac{e^{3t}}{3}$:
$$\int t\,e^{3t}\,dt = \frac{t\,e^{3t}}{3} - \frac13\int e^{3t}\,dt = \frac{t\,e^{3t}}{3} - \frac{e^{3t}}{9}.$$

**Step 4: put it back.** Multiply the finished second integral by $-\tfrac23$ and add:
$$\int (t^2-1)e^{3t}\,dt = \frac{(t^2-1)e^{3t}}{3} - \frac{2t\,e^{3t}}{9} + \frac{2e^{3t}}{27} + C.$$
Factor out $\dfrac{e^{3t}}{27}$ by writing every term over $27$:
$$= \frac{e^{3t}}{27}\left(9t^2 - 9 - 6t + 2\right) + C = \frac{e^{3t}}{27}\left(9t^2 - 6t - 7\right) + C.$$

**Step 5: evaluate.** Put $t = 1$ and $t = 0$ into $F(t) = \dfrac{e^{3t}}{27}(9t^2-6t-7)$:
$$F(1) = \frac{e^3}{27}(9-6-7) = -\frac{4e^3}{27}, \qquad F(0) = \frac{1}{27}(-7) = -\frac{7}{27}.$$
So the integral is $F(1) - F(0) = \dfrac{7 - 4e^3}{27}$.

**Step 6: sanity check.** On $[0,1]$ the factor $t^2-1$ is negative, so the integral must be negative. And $\dfrac{7-4e^3}{27} \approx -2.7$, which is negative. 

---

:: role=check kp=integration-by-parts-twice id=integration-by-parts-twice-lesson-check-1a
? Find $\displaystyle\int (x^2+1)\,e^{2x}\,dx$.

**Answer:** \frac{e^{2x}\left(2x^2-2x+3\right)}{4}+C

**Solution:**
**Step:** The formula is $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$. The polynomial $x^2+1$ is the factor to differentiate, so $u = x^2+1$, $u' = 2x$, $v' = e^{2x}$ and $v = \dfrac{e^{2x}}{2}$.
**Step:** First round: $\displaystyle\int (x^2+1)e^{2x}\,dx = \frac{(x^2+1)e^{2x}}{2} - \int e^{2x}\,x\,dx$, since $v\,u' = \dfrac{e^{2x}}{2}\cdot 2x = x\,e^{2x}$.
**Step:** Second round on $\displaystyle\int x\,e^{2x}\,dx$ with $u = x$, $v' = e^{2x}$: it equals $\dfrac{x\,e^{2x}}{2} - \dfrac{e^{2x}}{4}$.
**Step:** Subtract it: $\dfrac{(x^2+1)e^{2x}}{2} - \dfrac{x\,e^{2x}}{2} + \dfrac{e^{2x}}{4} = \dfrac{e^{2x}}{4}\left(2x^2 + 2 - 2x + 1\right) = \dfrac{e^{2x}(2x^2-2x+3)}{4}$. Add $+C$.

---

:: role=check kp=integration-by-parts-twice id=integration-by-parts-twice-lesson-check-1b
? Evaluate $\displaystyle\int_0^1 x^2 e^{-x}\,dx$.

**Answer:** 2-\frac{5}{e}

**Solution:**
**Step:** For a definite integral by parts, $\displaystyle\int_a^b u\,v'\,dx = \Big[u\,v\Big]_a^b - \int_a^b v\,u'\,dx$. Take $u = x^2$, $u' = 2x$, $v' = e^{-x}$, $v = -e^{-x}$.
**Step:** First round: $\displaystyle\int x^2e^{-x}\,dx = -x^2e^{-x} + 2\int x\,e^{-x}\,dx$. The sign changed because $v$ is negative and the formula subtracts $\int v\,u'\,dx$.
**Step:** Second round: with $u = x$ and $v = -e^{-x}$, $\displaystyle\int x\,e^{-x}\,dx = -x\,e^{-x} + \int e^{-x}\,dx = -x\,e^{-x} - e^{-x}$.
**Step:** Together: $F(x) = -x^2e^{-x} - 2x\,e^{-x} - 2e^{-x} = -e^{-x}(x^2+2x+2)$.
**Step:** Evaluate: $F(1) = -e^{-1}\cdot 5 = -\dfrac5e$ and $F(0) = -1\cdot 2 = -2$. So the integral is $F(1)-F(0) = 2 - \dfrac5e \approx 0.16$, which is positive as it should be, because $x^2e^{-x} > 0$.

---

## Example: a quadratic times a sine
:: role=example kp=integration-by-parts-twice id=integration-by-parts-twice-sec2

Find $\displaystyle\int x^2 \sin(5x)\,dx$.

**Step 1: plan.** A polynomial times a sine is again a job for $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$. We differentiate $x^2$ and integrate $\sin(5x)$, and we use $\displaystyle\int\sin(kx)\,dx = -\frac{\cos(kx)}{k}$.

**Step 2: first round.**
$$u = x^2 \Rightarrow u' = 2x, \qquad v' = \sin(5x) \Rightarrow v = -\frac{\cos(5x)}{5}.$$
$$\int x^2\sin(5x)\,dx = -\frac{x^2\cos(5x)}{5} + \frac25\int x\cos(5x)\,dx.$$
The plus sign appears because $v$ carries a minus sign and the formula subtracts $\int v\,u'\,dx$.

**Step 3: second round.** For $\displaystyle\int x\cos(5x)\,dx$ take $u = x$, $v' = \cos(5x)$, so $u' = 1$ and $v = \dfrac{\sin(5x)}{5}$:
$$\int x\cos(5x)\,dx = \frac{x\sin(5x)}{5} - \frac15\int\sin(5x)\,dx = \frac{x\sin(5x)}{5} + \frac{\cos(5x)}{25}.$$

**Step 4: combine.** Multiply by $\tfrac25$ and add:
$$\int x^2\sin(5x)\,dx = -\frac{x^2\cos(5x)}{5} + \frac{2x\sin(5x)}{25} + \frac{2\cos(5x)}{125} + C.$$

**Step 5: check.** Differentiating the first term gives $-\dfrac{2x\cos(5x)}{5} + x^2\sin(5x)$. The second gives $\dfrac{2\sin(5x)}{25} + \dfrac{2x\cos(5x)}{5}$. The third gives $-\dfrac{2\sin(5x)}{25}$. The $x\cos$ terms cancel, the $\sin$ terms cancel, and $x^2\sin(5x)$ is left.

---

:: role=check kp=integration-by-parts-twice id=integration-by-parts-twice-lesson-check-2a
? Find $\displaystyle\int x^2\cos(3x)\,dx$.

**Answer:** \frac{x^2\sin(3x)}{3}+\frac{2x\cos(3x)}{9}-\frac{2\sin(3x)}{27}+C

**Solution:**
**Step:** The formula is $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$. Take $u = x^2$, $u' = 2x$, $v' = \cos(3x)$, $v = \dfrac{\sin(3x)}{3}$.
**Step:** First round: $\displaystyle\int x^2\cos(3x)\,dx = \frac{x^2\sin(3x)}{3} - \frac23\int x\sin(3x)\,dx$.
**Step:** Second round: $u = x$, $v' = \sin(3x)$, $v = -\dfrac{\cos(3x)}{3}$, so $\displaystyle\int x\sin(3x)\,dx = -\frac{x\cos(3x)}{3} + \frac13\int\cos(3x)\,dx = -\frac{x\cos(3x)}{3} + \frac{\sin(3x)}{9}$.
**Step:** Multiply by $-\tfrac23$ and add: $\dfrac{x^2\sin(3x)}{3} + \dfrac{2x\cos(3x)}{9} - \dfrac{2\sin(3x)}{27} + C$.

---

:: role=check kp=integration-by-parts-twice id=integration-by-parts-twice-lesson-check-2b
? Find $\displaystyle\int (x^2-2)\sin x\,dx$.

**Answer:** -x^2\cos x+2x\sin x+4\cos x+C

**Solution:**
**Step:** Use $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$ with $u = x^2-2$, $u' = 2x$, $v' = \sin x$, $v = -\cos x$.
**Step:** First round: $\displaystyle\int (x^2-2)\sin x\,dx = -(x^2-2)\cos x + 2\int x\cos x\,dx$.
**Step:** Second round: $\displaystyle\int x\cos x\,dx = x\sin x - \int\sin x\,dx = x\sin x + \cos x$.
**Step:** Combine: $-(x^2-2)\cos x + 2x\sin x + 2\cos x = -x^2\cos x + 2\cos x + 2x\sin x + 2\cos x = -x^2\cos x + 2x\sin x + 4\cos x$. Add $+C$.

---

## When the log is the factor to differentiate
:: role=tutorial kp=integration-by-parts-twice

Logarithms need one new fact: $\dfrac{d}{dx}\ln x = \dfrac1x$. A log is hard to integrate directly, but its derivative is a simple power. So in a product with a log, **the log is $u$**, the factor to differentiate, and the power of $x$ is $v'$. The power rule $\displaystyle\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$ gives $v$.

The pattern is neat. The $\tfrac1x$ from $u'$ multiplies $v$ and lowers the power by one, so the leftover integral loses its log, or loses one power of it. A squared log $(\ln x)^2$ has derivative $\dfrac{2\ln x}{x}$, which still has one log in it. So a squared log needs two rounds, and each round removes one log.

---

:: role=check kp=integration-by-parts-twice id=integration-by-parts-twice-lesson-check-3
? Find $\displaystyle\int x^2\ln x\,dx$.

**Answer:** \frac{x^3\ln x}{3}-\frac{x^3}{9}+C

**Solution:**
**Step:** By parts, $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$. The log is the factor to differentiate: $u = \ln x$, $u' = \dfrac1x$, and $v' = x^2$, $v = \dfrac{x^3}{3}$.
**Step:** Substitute: $\displaystyle\int x^2\ln x\,dx = \frac{x^3\ln x}{3} - \int\frac{x^3}{3}\cdot\frac1x\,dx = \frac{x^3\ln x}{3} - \frac13\int x^2\,dx$.
**Step:** Since $\displaystyle\int x^2\,dx = \dfrac{x^3}{3}$, the result is $\dfrac{x^3\ln x}{3} - \dfrac{x^3}{9} + C$.

---

## Example: a squared log, as a definite integral
:: role=example kp=integration-by-parts-twice id=integration-by-parts-twice-sec3

Evaluate $\displaystyle\int_1^e 3x^2(\ln x)^2\,dx$.

**Step 1: plan.** The integrand is a power times a squared log, so we use $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$ with the log as $u$. We find the indefinite integral and then put in the limits.

**Step 2: first round.**
$$u = (\ln x)^2 \Rightarrow u' = \frac{2\ln x}{x}, \qquad v' = 3x^2 \Rightarrow v = x^3.$$
$$\int 3x^2(\ln x)^2\,dx = x^3(\ln x)^2 - \int x^3\cdot\frac{2\ln x}{x}\,dx = x^3(\ln x)^2 - 2\int x^2\ln x\,dx.$$
The $x$ in the denominator cancelled one power of $x^3$, and one log is gone.

**Step 3: second round.** The leftover $\displaystyle\int x^2\ln x\,dx$ is the integral we just solved:
$$\int x^2\ln x\,dx = \frac{x^3\ln x}{3} - \frac{x^3}{9}.$$

**Step 4: combine.** Multiply by $-2$:
$$\int 3x^2(\ln x)^2\,dx = x^3(\ln x)^2 - \frac{2x^3\ln x}{3} + \frac{2x^3}{9} + C = \frac{x^3}{9}\left(9(\ln x)^2 - 6\ln x + 2\right) + C.$$

**Step 5: evaluate.** Let $F(x) = \dfrac{x^3}{9}\left(9(\ln x)^2 - 6\ln x + 2\right)$. At $x = e$, $\ln e = 1$, so $F(e) = \dfrac{e^3}{9}(9 - 6 + 2) = \dfrac{5e^3}{9}$. At $x = 1$, $\ln 1 = 0$, so $F(1) = \dfrac{1}{9}\cdot 2 = \dfrac29$. The integral is $F(e) - F(1) = \dfrac{5e^3 - 2}{9}$.

**Step 6: sanity check.** The integrand is positive on $[1,e]$, so the answer must be positive: $\dfrac{5e^3-2}{9} \approx 10.9$. 

---

:: role=check kp=integration-by-parts-twice id=integration-by-parts-twice-lesson-check-4a
? Find $\displaystyle\int 4x^3(\ln x)^2\,dx$.

**Answer:** \frac{x^4\left(8(\ln x)^2-4\ln x+1\right)}{8}+C

**Solution:**
**Step:** The formula is $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$, with the log as $u$. Take $u = (\ln x)^2$, $u' = \dfrac{2\ln x}{x}$, $v' = 4x^3$, $v = x^4$.
**Step:** First round: $x^4(\ln x)^2 - \displaystyle\int x^4\cdot\frac{2\ln x}{x}\,dx = x^4(\ln x)^2 - 2\int x^3\ln x\,dx$.
**Step:** Second round: $u = \ln x$, $v' = x^3$, $v = \dfrac{x^4}{4}$, so $\displaystyle\int x^3\ln x\,dx = \frac{x^4\ln x}{4} - \frac14\int x^3\,dx = \frac{x^4\ln x}{4} - \frac{x^4}{16}$.
**Step:** Multiply by $-2$ and add: $x^4(\ln x)^2 - \dfrac{x^4\ln x}{2} + \dfrac{x^4}{8} = \dfrac{x^4}{8}\left(8(\ln x)^2 - 4\ln x + 1\right)$. Add $+C$.

---

:: role=check kp=integration-by-parts-twice id=integration-by-parts-twice-lesson-check-4b
? Evaluate $\displaystyle\int_1^e \frac{(\ln x)^2}{x^3}\,dx$.

**Answer:** \frac{e^2-5}{4e^2}

**Solution:**
**Step:** Write the integrand as $(\ln x)^2\cdot x^{-3}$ and use $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$. Take $u = (\ln x)^2$, $u' = \dfrac{2\ln x}{x}$, $v' = x^{-3}$, $v = -\dfrac{1}{2x^2}$ (power rule with $n=-3$).
**Step:** First round: $\displaystyle\int\frac{(\ln x)^2}{x^3}\,dx = -\frac{(\ln x)^2}{2x^2} + \int\frac{\ln x}{x^3}\,dx$.
**Step:** Second round on $\displaystyle\int x^{-3}\ln x\,dx$: $u = \ln x$, $u' = \dfrac1x$, $v = -\dfrac{1}{2x^2}$, so it equals $-\dfrac{\ln x}{2x^2} + \dfrac12\int x^{-3}\,dx = -\dfrac{\ln x}{2x^2} - \dfrac{1}{4x^2}$.
**Step:** So $F(x) = -\dfrac{(\ln x)^2}{2x^2} - \dfrac{\ln x}{2x^2} - \dfrac{1}{4x^2}$. At $x = e$: $F(e) = -\dfrac{1}{2e^2} - \dfrac{1}{2e^2} - \dfrac{1}{4e^2} = -\dfrac{5}{4e^2}$. At $x = 1$: $F(1) = -\dfrac14$.
**Step:** The integral is $F(e)-F(1) = \dfrac14 - \dfrac{5}{4e^2} = \dfrac{e^2-5}{4e^2}$, which is positive, as the integrand is.

# Lesson: recap
:: id=integration-by-parts-twice-recap minutes=4 title="Integration by parts, twice: recap"

## Applying by parts twice
:: role=tutorial kp=integration-by-parts-twice

$$\int u\,v'\,dx = u\,v - \int v\,u'\,dx.$$

A quadratic times an exponential, sine or cosine needs two rounds. Take $u$ to be the polynomial, so $u'$ is a linear factor, and do the formula once. The leftover integral has a linear factor, so do the formula again. Keep the multiplier in front of the leftover integral and finish it before you substitute it back. For a power of $x$ times $(\ln x)^2$ or $\ln x$, the log is $u$, since $\dfrac{d}{dx}\ln x = \dfrac1x$. For a definite integral, find the antiderivative first and then substitute the limits.

**Example.** Find $\displaystyle\int x^2 e^{-2x}\,dx$. Take $u = x^2$, $u' = 2x$, $v' = e^{-2x}$, $v = -\dfrac{e^{-2x}}{2}$:
$$\int x^2e^{-2x}\,dx = -\frac{x^2e^{-2x}}{2} + \int x\,e^{-2x}\,dx.$$
The second round, with $u = x$ and the same $v$, gives $\displaystyle\int x\,e^{-2x}\,dx = -\frac{x\,e^{-2x}}{2} - \frac{e^{-2x}}{4}$. So
$$\int x^2e^{-2x}\,dx = -\frac{e^{-2x}}{4}\left(2x^2 + 2x + 1\right) + C.$$
Differentiate the answer to check it.
