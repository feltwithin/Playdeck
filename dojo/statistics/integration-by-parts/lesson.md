---
topic: integration-by-parts
title: Integration by parts
order: 237
kps:
  - key: integration-by-parts
    title: "Integrating a linear factor times an exponential or a sine or cosine by parts, as an indefinite or a definite integral"
    prerequisites: [exponential-linear-substitution/exponential-linear-substitution, power-rule-derivatives/power-rule-derivatives, fundamental-theorem/fundamental-theorem]
---

# Lesson: full
:: id=integration-by-parts-lesson minutes=18 title="Integration by parts"

## A rule for integrating a product
:: role=tutorial kp=integration-by-parts

Some integrals are products of two different kinds of function, such as $x\,e^{3x}$, and no substitution untangles them. **Integration by parts** is the tool for these. It turns the integral of a product into a simpler integral plus a boundary term:

$$\int u\,v'\,dx = u\,v - \int v\,u'\,dx.$$

To use it, split the integrand into two factors. Call one factor $u$ and the other $v'$. Then you need two quick facts: the derivative $u'$ of the first factor, and an antiderivative $v$ of the second. We never add a constant to $v$. Any single antiderivative works, and the $+C$ is added once, at the very end.

The method pays off when differentiating $u$ makes it simpler, and $v'$ is a factor you can integrate. For $x\,e^{3x}$ the natural choice is $u = x$, because $u' = 1$ is simpler, and $v' = e^{3x}$, which we can integrate.

---

:: role=check kp=integration-by-parts id=integration-by-parts-lesson-check-0
? For $\displaystyle\int x\,e^{3x}\,dx$ we choose $u = x$ and $v' = e^{3x}$. Find $v$, taking the antiderivative with no constant.

**Answer:** \frac{e^{3x}}{3}

**Solution:**
**Step:** In $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$, the function $v$ is any antiderivative of $v'$. So we integrate $v' = e^{3x}$.
**Step:** For a linear exponent, $\displaystyle\int e^{px}\,dx = \dfrac{1}{p}\,e^{px}$, so with $p = 3$ we get $v = \dfrac{e^{3x}}{3}$. The $+C$ is left out on purpose.
**Step:** Check by differentiating: $\dfrac{d}{dx}\dfrac{e^{3x}}{3} = \dfrac{3e^{3x}}{3} = e^{3x}$, which is $v'$.

---

## Example: a linear factor times an exponential
:: role=example kp=integration-by-parts id=integration-by-parts-sec1

Find $\displaystyle\int x\,e^{6x}\,dx$.

**Step 1: recall the formula.** $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$.

**Step 2: choose $u$ and $v'$.** Take $u = x$, because differentiating it gives the simple $u' = 1$. Take $v' = e^{6x}$, which we know how to integrate.

**Step 3: find $u'$ and $v$.**
$$u = x \Rightarrow u' = 1, \qquad v' = e^{6x} \Rightarrow v = \frac{e^{6x}}{6}.$$

**Step 4: substitute into the formula.**
$$\int x\,e^{6x}\,dx = x\cdot\frac{e^{6x}}{6} - \int \frac{e^{6x}}{6}\cdot 1\,dx.$$
The new integral has no factor $x$ left. That is what the method buys us.

**Step 5: finish the new integral.** Pull out the constant $\tfrac16$ and integrate $e^{6x}$:
$$\int x\,e^{6x}\,dx = \frac{x\,e^{6x}}{6} - \frac16\cdot\frac{e^{6x}}{6} + C = \frac{x\,e^{6x}}{6} - \frac{e^{6x}}{36} + C.$$

**Step 6: check by differentiating.** The product rule on the first term gives $\dfrac{e^{6x}}{6} + x\,e^{6x}$, and the second term gives $-\dfrac{e^{6x}}{6}$. The sum is $x\,e^{6x}$, the original integrand.

---

:: role=check kp=integration-by-parts id=integration-by-parts-lesson-check-1a
? Find $\displaystyle\int x\,e^{3x}\,dx$.

**Answer:** \frac{x e^{3x}}{3}-\frac{e^{3x}}{9}+C

**Solution:**
**Step:** Integration by parts says $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$. Choose $u = x$ and $v' = e^{3x}$, so $u' = 1$ and $v = \dfrac{e^{3x}}{3}$.
**Step:** Substitute: $\displaystyle\int x\,e^{3x}\,dx = \frac{x\,e^{3x}}{3} - \int\frac{e^{3x}}{3}\,dx$.
**Step:** The remaining integral is $\dfrac13\cdot\dfrac{e^{3x}}{3} = \dfrac{e^{3x}}{9}$, so the result is $\dfrac{x\,e^{3x}}{3} - \dfrac{e^{3x}}{9} + C$.
**Step:** Check: the derivative is $\dfrac{e^{3x}}{3} + x\,e^{3x} - \dfrac{e^{3x}}{3} = x\,e^{3x}$.

---

:: role=check kp=integration-by-parts id=integration-by-parts-lesson-check-1b
? Find $\displaystyle\int 10\,x\,e^{-2x}\,dx$.

**Answer:** -5xe^{-2x}-\frac{5}{2}e^{-2x}+C

**Solution:**
**Step:** The constant $10$ can wait outside. Use $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$ with $u = x$ and $v' = e^{-2x}$, so $u' = 1$ and $v = -\dfrac{e^{-2x}}{2}$. The sign of the exponent's coefficient carries into $v$.
**Step:** $\displaystyle\int x\,e^{-2x}\,dx = -\frac{x\,e^{-2x}}{2} + \frac12\int e^{-2x}\,dx = -\frac{x\,e^{-2x}}{2} - \frac{e^{-2x}}{4}$. The formula subtracts $\int v\,u'\,dx$, and $v$ is negative, so the sign becomes $+\frac12\int e^{-2x}\,dx$. Integrating $e^{-2x}$ brings back a minus sign, which gives $-\frac{e^{-2x}}{4}$.
**Step:** Multiply by $10$: $-5x\,e^{-2x} - \dfrac52\,e^{-2x} + C$.

---

## Two antiderivatives for sine and cosine
:: role=tutorial kp=integration-by-parts

Products with $\sin$ or $\cos$ work in the same way, and you will need these two antiderivatives for a linear inside function $kx$:

$$\int \cos(kx)\,dx = \frac{\sin(kx)}{k} + C, \qquad \int \sin(kx)\,dx = -\frac{\cos(kx)}{k} + C.$$

Each one is easy to check by differentiating. The chain rule brings out a factor $k$, which the $\tfrac1k$ cancels. Note the minus sign in the sine rule: $\dfrac{d}{dx}\cos(kx) = -k\sin(kx)$.

---

:: role=check kp=integration-by-parts id=integration-by-parts-lesson-check-2
? Find $\displaystyle\int \cos(4x)\,dx$.

**Answer:** \frac{\sin(4x)}{4}+C

**Solution:**
**Step:** The rule is $\displaystyle\int\cos(kx)\,dx = \dfrac{\sin(kx)}{k} + C$. Here $k = 4$.
**Step:** So the integral is $\dfrac{\sin(4x)}{4} + C$.
**Step:** Check: $\dfrac{d}{dx}\dfrac{\sin(4x)}{4} = \dfrac{4\cos(4x)}{4} = \cos(4x)$.

---

## Example: a linear factor times a cosine
:: role=example kp=integration-by-parts id=integration-by-parts-sec2

Find $\displaystyle\int x\cos(5x)\,dx$.

**Step 1: recall the formula.** $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$.

**Step 2: choose $u$ and $v'$.** Again $u = x$, since its derivative is simple, and $v' = \cos(5x)$.

**Step 3: find $u'$ and $v$.**
$$u = x \Rightarrow u' = 1, \qquad v' = \cos(5x) \Rightarrow v = \frac{\sin(5x)}{5}.$$

**Step 4: substitute into the formula.**
$$\int x\cos(5x)\,dx = x\cdot\frac{\sin(5x)}{5} - \int\frac{\sin(5x)}{5}\cdot 1\,dx.$$

**Step 5: finish the new integral.** Integrating $\sin(5x)$ gives $-\dfrac{\cos(5x)}{5}$, so
$$\int x\cos(5x)\,dx = \frac{x\sin(5x)}{5} - \frac15\left(-\frac{\cos(5x)}{5}\right) + C = \frac{x\sin(5x)}{5} + \frac{\cos(5x)}{25} + C.$$
The minus sign in front of the integral and the minus sign inside the sine rule combine into a plus.

**Step 6: check by differentiating.** The first term gives $\dfrac{\sin(5x)}{5} + x\cos(5x)$. The second gives $-\dfrac{5\sin(5x)}{25} = -\dfrac{\sin(5x)}{5}$. The sines cancel and $x\cos(5x)$ remains.

---

:: role=check kp=integration-by-parts id=integration-by-parts-lesson-check-3a
? Find $\displaystyle\int x\sin(6x)\,dx$.

**Answer:** -\frac{x\cos(6x)}{6}+\frac{\sin(6x)}{36}+C

**Solution:**
**Step:** Use $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$ with $u = x$ and $v' = \sin(6x)$, so $u' = 1$ and $v = -\dfrac{\cos(6x)}{6}$.
**Step:** Substitute: $\displaystyle\int x\sin(6x)\,dx = -\frac{x\cos(6x)}{6} + \frac16\int\cos(6x)\,dx$. The sign flips because we subtract $\int v\,u'\,dx$ and $v$ is negative.
**Step:** Now $\displaystyle\int\cos(6x)\,dx = \dfrac{\sin(6x)}{6}$, so the result is $-\dfrac{x\cos(6x)}{6} + \dfrac{\sin(6x)}{36} + C$.

---

:: role=check kp=integration-by-parts id=integration-by-parts-lesson-check-3b
? Find $\displaystyle\int (x+2)\sin(2x)\,dx$.

**Answer:** -\frac{(x+2)\cos(2x)}{2}+\frac{\sin(2x)}{4}+C

**Solution:**
**Step:** The factor to differentiate is $u = x + 2$, so $u' = 1$. The factor to integrate is $v' = \sin(2x)$, so $v = -\dfrac{\cos(2x)}{2}$. The formula is $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$.
**Step:** Substitute: $-\dfrac{(x+2)\cos(2x)}{2} + \dfrac12\displaystyle\int\cos(2x)\,dx$.
**Step:** $\displaystyle\int\cos(2x)\,dx = \dfrac{\sin(2x)}{2}$, so the result is $-\dfrac{(x+2)\cos(2x)}{2} + \dfrac{\sin(2x)}{4} + C$. We keep $(x+2)$ together, since it came from $u$.

---

## Definite integrals by parts
:: role=tutorial kp=integration-by-parts

For a definite integral, the boundary term $u\,v$ is evaluated at the limits too:

$$\int_a^b u\,v'\,dx = \Big[u\,v\Big]_a^b - \int_a^b v\,u'\,dx.$$

Carry the limits through both pieces, and substitute them at the end.

---

## Example: a definite integral by parts
:: role=example kp=integration-by-parts id=integration-by-parts-sec3

Evaluate $\displaystyle\int_0^{\pi/6} x\sin(3x)\,dx$.

**Step 1: recall the formula.** $\displaystyle\int_a^b u\,v'\,dx = \Big[u\,v\Big]_a^b - \int_a^b v\,u'\,dx$.

**Step 2: choose and differentiate or integrate.**
$$u = x \Rightarrow u' = 1, \qquad v' = \sin(3x) \Rightarrow v = -\frac{\cos(3x)}{3}.$$

**Step 3: substitute with the limits.**
$$\int_0^{\pi/6} x\sin(3x)\,dx = \left[-\frac{x\cos(3x)}{3}\right]_0^{\pi/6} + \frac13\int_0^{\pi/6}\cos(3x)\,dx.$$

**Step 4: evaluate the boundary term.** At $x = \dfrac{\pi}{6}$ we have $3x = \dfrac{\pi}{2}$ and $\cos\dfrac{\pi}{2} = 0$, so the term is $0$. At $x = 0$ the factor $x$ makes it $0$. The boundary term is $0 - 0 = 0$.

**Step 5: evaluate the remaining integral.**
$$\frac13\int_0^{\pi/6}\cos(3x)\,dx = \frac13\left[\frac{\sin(3x)}{3}\right]_0^{\pi/6} = \frac19\left(\sin\frac{\pi}{2} - \sin 0\right) = \frac19.$$

**Step 6: add the pieces.** $\displaystyle\int_0^{\pi/6} x\sin(3x)\,dx = 0 + \frac19 = \frac19$. The integrand is positive on this interval, so a positive answer fits.

---

:: role=check kp=integration-by-parts id=integration-by-parts-lesson-check-4a
? Evaluate $\displaystyle\int_0^1 x\,e^{2x}\,dx$.

**Answer:** \frac{e^2+1}{4}

**Solution:**
**Step:** The formula is $\displaystyle\int_a^b u\,v'\,dx = \Big[u\,v\Big]_a^b - \int_a^b v\,u'\,dx$. Take $u = x$, $u' = 1$, $v' = e^{2x}$ and $v = \dfrac{e^{2x}}{2}$.
**Step:** $\displaystyle\int_0^1 x\,e^{2x}\,dx = \left[\frac{x\,e^{2x}}{2}\right]_0^1 - \frac12\int_0^1 e^{2x}\,dx = \frac{e^2}{2} - 0 - \frac12\cdot\frac{e^2 - 1}{2}$.
**Step:** Combine: $\dfrac{e^2}{2} - \dfrac{e^2 - 1}{4} = \dfrac{2e^2 - e^2 + 1}{4} = \dfrac{e^2 + 1}{4}$.

---

:: role=check kp=integration-by-parts id=integration-by-parts-lesson-check-4b
? Evaluate $\displaystyle\int_0^{\pi/2} x\cos(2x)\,dx$.

**Answer:** -\frac{1}{2}

**Solution:**
**Step:** Take $u = x$, $u' = 1$, $v' = \cos(2x)$ and $v = \dfrac{\sin(2x)}{2}$. Then $\displaystyle\int_a^b u\,v'\,dx = \Big[u\,v\Big]_a^b - \int_a^b v\,u'\,dx$.
**Step:** The boundary term is $\left[\dfrac{x\sin(2x)}{2}\right]_0^{\pi/2}$. At $\dfrac{\pi}{2}$, $\sin\pi = 0$. At $0$ the factor $x$ gives $0$. So the boundary term is $0$.
**Step:** The remaining part is $-\dfrac12\displaystyle\int_0^{\pi/2}\sin(2x)\,dx = -\dfrac12\left[-\dfrac{\cos(2x)}{2}\right]_0^{\pi/2} = \dfrac14\big(\cos\pi - \cos 0\big) = \dfrac14(-1 - 1) = -\dfrac12$.

---

## Where the formula comes from
:: role=tutorial kp=integration-by-parts

The by-parts formula is the product rule read backwards. For two functions $u$ and $v$ of $x$,

$$\frac{d}{dx}(u\,v) = u\,v' + v\,u'.$$

Integrate both sides. The integral of a derivative gives back the function, so $\displaystyle\int\frac{d}{dx}(u\,v)\,dx = u\,v$. This leaves
$$u\,v = \int u\,v'\,dx + \int v\,u'\,dx,$$
and moving the second integral across gives $\displaystyle\int u\,v'\,dx = u\,v - \int v\,u'\,dx$.

---

:: role=check kp=integration-by-parts id=integration-by-parts-lesson-check-5
? Use the product rule to differentiate $x\,e^{2x}$. Then find the value of $k$ in $\dfrac{d}{dx}\left(x\,e^{2x}\right) = e^{2x} + k\,x\,e^{2x}$.

**Answer:** 2

**Solution:**
**Step:** The product rule is $\dfrac{d}{dx}(u\,v) = u\,v' + v\,u'$. Take $u = x$ and $v = e^{2x}$, so $u' = 1$ and $v' = 2e^{2x}$.
**Step:** Then $\dfrac{d}{dx}\left(x\,e^{2x}\right) = x\cdot 2e^{2x} + e^{2x}\cdot 1 = e^{2x} + 2x\,e^{2x}$, so $k = 2$.
**Step:** This is the by-parts formula in disguise. Integrate both sides: $x\,e^{2x} = \displaystyle\int e^{2x}\,dx + \int 2x\,e^{2x}\,dx$. Moving the first integral across gives $\displaystyle\int 2x\,e^{2x}\,dx = x\,e^{2x} - \int e^{2x}\,dx$, which is exactly what by parts gives for $u = 2x$ and $v' = e^{2x}$.

---

## Choosing $u$ and $v'$ well
:: role=tutorial kp=integration-by-parts

The two factors could be assigned the other way round, and the formula would still be true. But the result may be worse. For $\displaystyle\int x\,e^{3x}\,dx$, taking $u = e^{3x}$ and $v' = x$ gives $v = \dfrac{x^2}{2}$ and

$$\int x\,e^{3x}\,dx = \frac{x^2}{2}e^{3x} - \int \frac{x^2}{2}\cdot 3e^{3x}\,dx.$$

The new integral has $x^2$ in it, so it is harder than the one we started with. Always pick $u$ so that $u'$ is simpler, which here means $u = x$, the factor that shrinks when differentiated. A power of $x$ drops one degree each time it is differentiated, while $e^{3x}$ and $\sin$ or $\cos$ stay the same kind of function.

---

:: role=check kp=integration-by-parts id=integration-by-parts-lesson-check-6
? Suppose we integrate $\displaystyle\int x\,e^{3x}\,dx$ with the poor choice $u = e^{3x}$ and $v' = x$. The new integral is $\displaystyle\int k\,x^2\,e^{3x}\,dx$. Find $k$.

**Answer:** \frac{3}{2}

**Solution:**
**Step:** With $u = e^{3x}$ and $v' = x$ we get $u' = 3e^{3x}$ and $v = \dfrac{x^2}{2}$. The formula's new integral is $\displaystyle\int v\,u'\,dx$.
**Step:** Multiply: $v\,u' = \dfrac{x^2}{2}\cdot 3e^{3x} = \dfrac32\,x^2\,e^{3x}$, so $k = \dfrac32$.
**Step:** The new integral still has a product and a higher power of $x$. That is why $u = x$ is the better choice here.

# Lesson: recap
:: id=integration-by-parts-recap minutes=4 title="Integration by parts: recap"

## Integrating a product by parts
:: role=tutorial kp=integration-by-parts

$$\int u\,v'\,dx = u\,v - \int v\,u'\,dx, \qquad \int_a^b u\,v'\,dx = \Big[u\,v\Big]_a^b - \int_a^b v\,u'\,dx.$$

For a linear factor times an exponential or a sine or cosine, take $u$ to be the linear factor, so $u'$ is a constant, and $v'$ to be the other factor. Find $v$ with no constant, substitute, and finish the simpler integral. Add $+C$ once at the end. For $\sin(kx)$ and $\cos(kx)$ remember $\int\cos(kx)\,dx = \dfrac{\sin(kx)}{k}$ and $\int\sin(kx)\,dx = -\dfrac{\cos(kx)}{k}$.

**Example.** Find $\displaystyle\int x\,e^{-4x}\,dx$. Take $u = x$, $u' = 1$, $v' = e^{-4x}$, $v = -\dfrac{e^{-4x}}{4}$. Then
$$\int x\,e^{-4x}\,dx = -\frac{x\,e^{-4x}}{4} + \frac14\int e^{-4x}\,dx = -\frac{x\,e^{-4x}}{4} - \frac{e^{-4x}}{16} + C.$$
Differentiate the answer to check it.
