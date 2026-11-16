:: id=chain-rule-01 kp=chain-rule d=1 section=chain-rule-sec1
? **From Stewart §2.5 #2.** Differentiate $y = (2x^3 + 5)^4$.

**Answer:** 24x^2(2x^3+5)^3

**Solution:**
**Step:** This is a power of a polynomial, so use the general power rule: inner $u = 2x^3 + 5$, outer $u^4$.
**Step:** The outer derivative is $4u^3 = 4(2x^3 + 5)^3$, and the inner derivative is $u' = 6x^2$.
**Step:** Multiply: $y' = 4(2x^3 + 5)^3\cdot 6x^2 = 24x^2(2x^3 + 5)^3$. Expanding the fourth power first would work but takes far longer.

---

:: id=chain-rule-02 kp=chain-rule d=1 section=chain-rule-sec1
? **From Stewart §2.5 #9.** Differentiate $F(x) = \sqrt{5x + 1}$.

**Answer:** \frac{5}{2\sqrt{5x+1}}

**Solution:**
**Step:** Write the root as a power, $F = (5x + 1)^{1/2}$, with inner $u = 5x + 1$ and inner derivative $u' = 5$.
**Step:** The outer derivative is $\frac12u^{-1/2} = \frac{1}{2\sqrt{5x + 1}}$, with the inner left unchanged.
**Step:** Multiply by $u' = 5$: $F'(x) = \frac{5}{2\sqrt{5x + 1}}$. Leaving out the $5$ is the most common chain-rule slip.

---

:: id=chain-rule-03 kp=chain-rule d=2 section=chain-rule-sec1
? **From Stewart §2.5 #1.** Write $y = \sqrt[3]{1 + 4x}$ as $y = f(u)$ with $u = g(x)$, then find $\dfrac{dy}{dx}$.

**Answer:** \frac{4}{3(1+4x)^{2/3}}

**Solution:**
**Step:** The inner function is what sits under the root: $u = 1 + 4x$. The outer function is $y = \sqrt[3]{u} = u^{1/3}$.
**Step:** In Leibniz form, $\frac{dy}{dx} = \frac{dy}{du}\cdot\frac{du}{dx}$, with $\frac{dy}{du} = \frac13u^{-2/3}$ and $\frac{du}{dx} = 4$.
**Step:** Multiply and put $u = 1 + 4x$ back: $\frac{dy}{dx} = \frac13(1 + 4x)^{-2/3}\cdot 4 = \frac{4}{3(1 + 4x)^{2/3}}$.

---

:: id=chain-rule-04 kp=chain-rule d=2 section=chain-rule-sec1
? **From Stewart §2.5 #8.** Differentiate $F(x) = (1 + x + x^2)^{99}$.

**Answer:** 99(1+2x)(1+x+x^2)^{98}

**Solution:**
**Step:** Inner $u = 1 + x + x^2$ with $u' = 1 + 2x$; outer $u^{99}$ with derivative $99u^{98}$.
**Step:** Keep the inner function intact inside the power: the outer derivative is $99(1 + x + x^2)^{98}$.
**Step:** Multiply by the inner derivative: $F'(x) = 99(1 + 2x)(1 + x + x^2)^{98}$. Nobody should expand a 99th power.

---

:: id=chain-rule-05 kp=chain-rule d=2 section=chain-rule-sec2
? **From Stewart §2.5 #3.** Differentiate $y = \tan(\pi x)$.

**Answer:** \pi\sec^2(\pi x)

**Solution:**
**Step:** The inner function is $u = \pi x$, a constant multiple of $x$, so $u' = \pi$. The outer function is $\tan u$.
**Step:** The outer derivative is $\sec^2 u = \sec^2(\pi x)$, with the inner $\pi x$ left inside.
**Step:** Multiply by $u' = \pi$: $y' = \pi\sec^2(\pi x)$. The constant from the inner function always comes out front.

---

:: id=chain-rule-06 kp=chain-rule d=3 section=chain-rule-sec1
? **From Stewart §2.5 #12.** Differentiate $f(x) = \dfrac{1}{\sqrt[3]{x^2 - 1}}$.

**Answer:** -\frac{2x}{3(x^2-1)^{4/3}}

**Solution:**
**Step:** Avoid the Quotient Rule by writing the function as one power: $f(x) = (x^2 - 1)^{-1/3}$.
**Step:** Inner $u = x^2 - 1$ with $u' = 2x$; outer $u^{-1/3}$ with derivative $-\frac13u^{-4/3}$ (the exponent drops by one, to $-\frac43$).
**Step:** Multiply: $f'(x) = -\frac13(x^2 - 1)^{-4/3}\cdot 2x$.
**Step:** Move the negative power to the denominator: $f'(x) = -\frac{2x}{3(x^2 - 1)^{4/3}}$.

---

:: id=chain-rule-07 kp=chain-rule d=3 section=chain-rule-sec2
? **From Stewart §2.5 #6.** Differentiate $y = \sin\sqrt{x}$.

**Answer:** \frac{\cos\sqrt{x}}{2\sqrt{x}}

**Solution:**
**Step:** The root is applied first and the sine last, so the inner function is $u = \sqrt x$ and the outer is $\sin u$.
**Step:** The outer derivative is $\cos u = \cos\sqrt x$, with the root still inside.
**Step:** The inner derivative is $(\sqrt x)' = \frac{1}{2\sqrt x}$.
**Step:** Multiply: $y' = \cos\sqrt x\cdot\frac{1}{2\sqrt x} = \frac{\cos\sqrt x}{2\sqrt x}$.

---

:: id=chain-rule-08 kp=chain-rule d=3 section=chain-rule-sec2
? **From Stewart §2.5 #5.** Differentiate $y = \sqrt{\sin x}$.

**Answer:** \frac{\cos x}{2\sqrt{\sin x}}

**Solution:**
**Step:** Compare with $\sin\sqrt x$: here the sine is applied first and the root last, so the inner function is $u = \sin x$ and the outer is $\sqrt u$.
**Step:** The outer derivative is $\frac{1}{2\sqrt u} = \frac{1}{2\sqrt{\sin x}}$.
**Step:** The inner derivative is $(\sin x)' = \cos x$.
**Step:** Multiply: $y' = \frac{\cos x}{2\sqrt{\sin x}}$. The order of the two operations decides which one is outer.

---

:: id=chain-rule-09 kp=chain-rule d=3 section=chain-rule-sec2
? **From Stewart §2.5 #13.** Differentiate $F(\theta) = \cos(\theta^2)$.

**Answer:** -2\theta\sin(\theta^2)

**Solution:**
**Step:** The square is applied first, then the cosine, so the inner function is $u = \theta^2$ and the outer is $\cos u$.
**Step:** The outer derivative is $-\sin u = -\sin(\theta^2)$, and the inner derivative is $2\theta$.
**Step:** Multiply: $F'(\theta) = -\sin(\theta^2)\cdot 2\theta = -2\theta\sin(\theta^2)$.
**Step:** Compare $\cos^2\theta = (\cos\theta)^2$, whose derivative is $-2\cos\theta\sin\theta$: the notation decides the inner function.

---

:: id=chain-rule-10 kp=chain-rule d=4 section=chain-rule-sec2
? **From Stewart §2.5 #4.** Differentiate $y = \sin(\cot x)$.

**Answer:** -\csc^2x\cos(\cot x)

**Solution:**
**Step:** The cotangent is applied first, so the inner function is $u = \cot x$ and the outer is $\sin u$.
**Step:** The outer derivative is $\cos u = \cos(\cot x)$, keeping $\cot x$ inside.
**Step:** The inner derivative comes from the trig table: $(\cot x)' = -\csc^2 x$.
**Step:** Multiply: $y' = \cos(\cot x)\cdot(-\csc^2 x) = -\csc^2 x\cos(\cot x)$.

---

:: id=chain-rule-11 kp=chain-rule d=4 section=chain-rule-sec1
? **From Stewart §2.5 #10.** Differentiate $F(x) = (2 - \sin x)^{3/2}$.

**Answer:** -\frac{3}{2}\sqrt{2-\sin x}\,\cos x

**Solution:**
**Step:** A power of an inner function: inner $u = 2 - \sin x$, outer $u^{3/2}$.
**Step:** The outer derivative is $\frac32u^{1/2} = \frac32\sqrt{2 - \sin x}$.
**Step:** The inner derivative is $(2 - \sin x)' = -\cos x$; the minus sign belongs to the inner function, so it must not be dropped.
**Step:** Multiply: $F'(x) = \frac32\sqrt{2 - \sin x}\cdot(-\cos x) = -\frac32\sqrt{2 - \sin x}\,\cos x$.

---

:: id=chain-rule-12 kp=chain-rule d=4 section=chain-rule-sec2
? Which pair of derivatives is correct?

1. $\big(\sin(x^2)\big)' = \cos(2x)$ and $(\sin^2 x)' = \cos^2 x$
2. $\big(\sin(x^2)\big)' = \cos(x^2)$ and $(\sin^2 x)' = 2\sin x$
3. $\big(\sin(x^2)\big)' = 2\sin x\cos x$ and $(\sin^2 x)' = 2x\cos(x^2)$
4. $\big(\sin(x^2)\big)' = 2x\cos(x^2)$ and $(\sin^2 x)' = 2\sin x\cos x$
5. $\big(\sin(x^2)\big)' = 2x\cos x$ and $(\sin^2 x)' = 2\cos x$

**Correct:** 4

**Solution:**
**Step:** In $\sin(x^2)$ the square is applied first and the sine last: inner $x^2$, outer $\sin$. So the derivative is $\cos(x^2)\cdot 2x$.
**Step:** In $\sin^2 x = (\sin x)^2$ the sine is applied first and the square last: inner $\sin x$, outer square. So the derivative is $2\sin x\cdot\cos x$.
**Step:** Option 3 swaps the two answers, and option 2 forgets both inner derivatives.
**Step:** Option 1 differentiates inside and outside separately and composes them, which is never the Chain Rule.

---

:: id=chain-rule-13 kp=chain-rule d=5 section=chain-rule-sec1
? **From Stewart §2.5 #22.** Differentiate $f(x) = \left(x + \dfrac1x\right)^5$.

**Answer:** 5\left(x+\frac{1}{x}\right)^4\left(1-\frac{1}{x^2}\right)

**Solution:**
**Step:** The whole bracket is the inner function: $u = x + \frac1x = x + x^{-1}$, raised to the fifth power.
**Step:** The inner derivative uses the power rule on each term: $u' = 1 - x^{-2} = 1 - \frac{1}{x^2}$.
**Step:** The outer derivative is $5u^4 = 5\left(x + \frac1x\right)^4$, with the bracket left intact.
**Step:** Multiply: $f'(x) = 5\left(x + \frac1x\right)^4\left(1 - \frac1{x^2}\right)$.
**Step:** A quick check: at $x = 1$ the second factor is $1 - 1 = 0$, so $f'(1) = 0$. That fits, because $x + \frac1x$ has its smallest value for $x > 0$ at $x = 1$.
