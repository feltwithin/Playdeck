:: id=second-fundamental-theorem-01 kp=second-fundamental-theorem d=1 section=second-fundamental-theorem-sec1
? For $x > 3$, find $\displaystyle\frac{d}{dx}\int_3^x \left(5t^3 + 2t\right)dt$.

**Answer:** 5x^3+2x

**Solution:**
**Step:** The second fundamental theorem says $\dfrac{d}{dx}\displaystyle\int_a^x f(t)\,dt = f(x)$, where $a$ is a constant, the upper limit is $x$ and $f$ is continuous. All three hold here, with $a = 3$ and $f(t) = 5t^3 + 2t$, a polynomial.
**Step:** The derivative is the integrand with $x$ in place of $t$: $5x^3 + 2x$.
**Step:** We never had to integrate. The lower limit $3$ has no effect on the answer.

---

:: id=second-fundamental-theorem-02 kp=second-fundamental-theorem d=1 section=second-fundamental-theorem-sec1
? For $x > 2$, find $\displaystyle\frac{d}{dx}\int_2^x \frac{\sin t}{t^2 + 1}\,dt$.

**Answer:** \frac{\sin x}{x^2+1}

**Solution:**
**Step:** The theorem: $\dfrac{d}{dx}\displaystyle\int_a^x f(t)\,dt = f(x)$ when $a$ is constant and $f$ is continuous on the interval.
**Step:** The lower limit $2$ is constant, the upper limit is $x$, and $\dfrac{\sin t}{t^2 + 1}$ is continuous because its denominator is never $0$.
**Step:** Replace $t$ by $x$ in the integrand: the derivative is $\dfrac{\sin x}{x^2 + 1}$.

---

:: id=second-fundamental-theorem-03 kp=second-fundamental-theorem d=1 section=second-fundamental-theorem-sec1
? Find $\displaystyle\frac{d}{dx}\int_0^x e^{-3t}\,dt$.

**Answer:** e^{-3x}

**Solution:**
**Step:** The theorem is $\dfrac{d}{dx}\displaystyle\int_a^x f(t)\,dt = f(x)$ with $a$ constant and $f$ continuous. The lower limit is $0$, the upper limit is $x$ and $e^{-3t}$ is continuous everywhere.
**Step:** So the derivative is $e^{-3x}$.
**Step:** Check the long way: $\displaystyle\int_0^x e^{-3t}\,dt = \dfrac{1 - e^{-3x}}{3}$, whose derivative is $\dfrac{3e^{-3x}}{3} = e^{-3x}$. The two routes agree.

---

:: id=second-fundamental-theorem-04 kp=second-fundamental-theorem d=2 section=second-fundamental-theorem-sec1
? For $x > 1$, find $\displaystyle\frac{d}{dx}\int_1^x \frac{\ln t}{t}\,dt$.

**Answer:** \frac{\ln x}{x}

**Solution:**
**Step:** The theorem says $\dfrac{d}{dx}\displaystyle\int_a^x f(t)\,dt = f(x)$ for a constant $a$ and a continuous $f$.
**Step:** The integrand $\dfrac{\ln t}{t}$ is continuous for $t > 0$, so on the interval from $1$ to $x > 1$ the theorem applies.
**Step:** The derivative is the integrand at $x$: $\dfrac{\ln x}{x}$.
**Step:** The check: $\displaystyle\int_1^x \frac{\ln t}{t}\,dt = \frac{(\ln x)^2}{2}$, and differentiating gives $\dfrac{\ln x}{x}$.

---

:: id=second-fundamental-theorem-05 kp=second-fundamental-theorem d=2 section=second-fundamental-theorem-sec1
? Find $\displaystyle\frac{d}{dx}\int_{-1}^x \sqrt{t^2 + 8}\,dt$.

**Answer:** \sqrt{x^2+8}

**Solution:**
**Step:** Recall $\dfrac{d}{dx}\displaystyle\int_a^x f(t)\,dt = f(x)$, which needs a constant lower limit, the upper limit exactly $x$ and a continuous $f$.
**Step:** The lower limit $-1$ is constant. The integrand $\sqrt{t^2 + 8}$ is continuous for all $t$ since $t^2 + 8 > 0$.
**Step:** The answer is $\sqrt{x^2 + 8}$. The negative lower limit does not matter.

---

:: id=second-fundamental-theorem-06 kp=second-fundamental-theorem d=2 section=second-fundamental-theorem-sec1
? Which statements are true?

I. $\displaystyle\frac{d}{dx}\int_1^x \cos\left(t^2\right)dt = \cos\left(x^2\right)$.

II. $\displaystyle\frac{d}{dx}\int_1^x t^2\,dt = x^2 - 1$.

III. $\displaystyle\frac{d}{dx}\int_1^x 5\,dt = 5$.

1. I only
2. II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** The theorem says $\dfrac{d}{dx}\displaystyle\int_a^x f(t)\,dt = f(x)$ for a constant $a$ and a continuous $f$. The answer is the integrand with $x$ put in, and it never contains the lower limit.
**Step:** Statement I is exactly this with $f(t) = \cos\left(t^2\right)$, which is continuous. It is true.
**Step:** Statement II claims $x^2 - 1$. The theorem gives just $x^2$. The $-1$ is a leftover from the constant in $\dfrac{x^3}{3} - \dfrac13$, which differentiates to $0$. II is false.
**Step:** Statement III: the integrand is the constant $5$, so the derivative is $5$. Directly, the integral is $5x - 5$ and its derivative is $5$. III is true.
**Step:** I and III are true: option 3.

---

:: id=second-fundamental-theorem-07 kp=second-fundamental-theorem d=1 section=second-fundamental-theorem-sec2
? Find $\displaystyle\frac{d}{dx}\int_x^1 \left(t^4 + 3t\right)dt$.

**Answer:** -x^4-3x

**Solution:**
**Step:** The theorem needs the variable on the upper limit. Here it is on the lower limit, so swap the limits and flip the sign: $\displaystyle\int_x^1 f(t)\,dt = -\int_1^x f(t)\,dt$.
**Step:** Now $\dfrac{d}{dx}\left(-\displaystyle\int_1^x \left(t^4 + 3t\right)dt\right) = -\left(x^4 + 3x\right)$, since the integrand is continuous.
**Step:** The answer is $-x^4 - 3x$.

---

:: id=second-fundamental-theorem-08 kp=second-fundamental-theorem d=1 section=second-fundamental-theorem-sec2
? Find $\displaystyle\frac{d}{dx}\int_x^5 \cos\left(t^3\right)dt$.

**Answer:** -\cos\left(x^3\right)

**Solution:**
**Step:** Recall $\dfrac{d}{dx}\displaystyle\int_a^x f(t)\,dt = f(x)$, which needs $x$ on the top. The limits are swapped by $\displaystyle\int_x^5 = -\int_5^x$.
**Step:** The integrand $\cos\left(t^3\right)$ is continuous everywhere, so the theorem applies to the integral $\displaystyle\int_5^x \cos\left(t^3\right)dt$ and gives $\cos\left(x^3\right)$.
**Step:** Keep the minus sign from the swap. The derivative of $-\displaystyle\int_5^x \cos\left(t^3\right)dt$ is $-\cos\left(x^3\right)$.

---

:: id=second-fundamental-theorem-09 kp=second-fundamental-theorem d=2 section=second-fundamental-theorem-sec2
? Find $\displaystyle\frac{d}{dx}\int_x^0 \sqrt{t^2 + 4}\,dt$.

**Answer:** -\sqrt{x^2+4}

**Solution:**
**Step:** The variable is on the lower limit, so use $\displaystyle\int_x^0 f(t)\,dt = -\int_0^x f(t)\,dt$ to move it to the top.
**Step:** The integrand $\sqrt{t^2 + 4}$ is continuous for all $t$. The theorem gives $\dfrac{d}{dx}\displaystyle\int_0^x \sqrt{t^2 + 4}\,dt = \sqrt{x^2 + 4}$.
**Step:** Keep the minus sign: the answer is $-\sqrt{x^2 + 4}$.
**Step:** Sign check: for $x < 0$ the integral from $x$ up to $0$ is positive, and a larger $x$ shortens that interval, so the integral falls. A negative derivative agrees.

---

:: id=second-fundamental-theorem-10 kp=second-fundamental-theorem d=2 section=second-fundamental-theorem-sec2
? Find $\displaystyle\frac{d}{dx}\int_x^2 t\,e^{-t}\,dt$.

**Answer:** -xe^{-x}

**Solution:**
**Step:** The theorem needs the variable on top. Swap the limits and put a minus sign in front: $-\displaystyle\int_2^x t\,e^{-t}\,dt$.
**Step:** The integrand $t\,e^{-t}$ is continuous for all $t$, so the derivative is $-x\,e^{-x}$.
**Step:** Do not try to integrate by parts here. The theorem makes it unnecessary.

---

:: id=second-fundamental-theorem-11 kp=second-fundamental-theorem d=3 section=second-fundamental-theorem-sec2
? Find $\displaystyle\frac{d}{dx}\left(3\int_x^7 \ln\left(t^2 + 2\right)dt\right)$.

**Answer:** -3\ln\left(x^2+2\right)

**Solution:**
**Step:** Two rules combine. A constant factor stays outside the derivative, and $\displaystyle\int_x^7 f(t)\,dt = -\int_7^x f(t)\,dt$ moves the variable to the top.
**Step:** So the expression is $-3\displaystyle\int_7^x \ln\left(t^2 + 2\right)dt$. The integrand is continuous for all $t$ since $t^2 + 2 > 0$.
**Step:** By the theorem the derivative is $-3\ln\left(x^2 + 2\right)$.
**Step:** The factor $3$ and the minus sign both survive. Neither belongs to the integrand.

---

:: id=second-fundamental-theorem-12 kp=second-fundamental-theorem d=2 section=second-fundamental-theorem-sec3
? Find $f'(x)$ if $f(x) = \displaystyle\int_1^{x^2}\left(t^3 + 2\right)dt$.

**Answer:** 2x\left(x^6+2\right)

**Solution:**
**Step:** The upper limit is $u = x^2$, not $x$, so the chain rule is needed: $\dfrac{d}{dx}\displaystyle\int_a^{u(x)} f(t)\,dt = u'(x)\,f\big(u(x)\big)$.
**Step:** Here $u' = 2x$ and $f(t) = t^3 + 2$.
**Step:** Put $u$ into the integrand: $f(u) = \left(x^2\right)^3 + 2 = x^6 + 2$.
**Step:** Multiply by $u'$: $f'(x) = 2x\left(x^6 + 2\right)$.

---

:: id=second-fundamental-theorem-13 kp=second-fundamental-theorem d=2 section=second-fundamental-theorem-sec3
? For $x > 0$, find $f'(x)$ if $f(x) = \displaystyle\int_1^{\sqrt{x}}\frac{1}{t^2 + 3}\,dt$.

**Answer:** \frac{1}{2\sqrt{x}(x+3)}

**Solution:**
**Step:** The chain-rule form of the theorem: $\dfrac{d}{dx}\displaystyle\int_a^{u(x)} f(t)\,dt = u'(x)\,f\big(u(x)\big)$.
**Step:** The upper limit is $u = \sqrt{x}$, so $u' = \dfrac{1}{2\sqrt{x}}$.
**Step:** The integrand at $u$ is $\dfrac{1}{u^2 + 3} = \dfrac{1}{x + 3}$, because $u^2 = x$.
**Step:** Multiply: $f'(x) = \dfrac{1}{2\sqrt{x}}\cdot\dfrac{1}{x + 3} = \dfrac{1}{2\sqrt{x}(x + 3)}$.

---

:: id=second-fundamental-theorem-14 kp=second-fundamental-theorem d=2 section=second-fundamental-theorem-sec3
? For $x > 0$, find $f'(x)$ if $f(x) = \displaystyle\int_1^{\ln x}\frac{1}{t^2 + 5}\,dt$.

**Answer:** \frac{1}{x\left((\ln x)^2+5\right)}

**Solution:**
**Step:** With a function of $x$ as the upper limit, $\dfrac{d}{dx}\displaystyle\int_a^{u(x)} f(t)\,dt = u'(x)\,f\big(u(x)\big)$.
**Step:** The upper limit is $u = \ln x$, so $u' = \dfrac1x$.
**Step:** The integrand $\dfrac{1}{t^2 + 5}$ is continuous everywhere. At $u = \ln x$ it equals $\dfrac{1}{(\ln x)^2 + 5}$.
**Step:** So $f'(x) = \dfrac{1}{x}\cdot\dfrac{1}{(\ln x)^2 + 5} = \dfrac{1}{x\left((\ln x)^2 + 5\right)}$.

---

:: id=second-fundamental-theorem-15 kp=second-fundamental-theorem d=3 section=second-fundamental-theorem-sec3
? Which statements are true?

I. $\displaystyle\frac{d}{dx}\int_1^{x^2} t\,dt = 2x^3$.

II. $\displaystyle\frac{d}{dx}\int_1^{x^2} \cos t\,dt = \cos\left(x^2\right)$.

III. $\displaystyle\frac{d}{dx}\int_2^{x^2} 7\,dt = 14x$.

1. I only
2. I and II only
3. II and III only
4. I and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** With an upper limit $u(x)$, the rule is $\dfrac{d}{dx}\displaystyle\int_a^{u(x)} f(t)\,dt = u'(x)\,f\big(u(x)\big)$. The answer always carries the factor $u'(x)$. Here $u = x^2$ and $u' = 2x$.
**Step:** Statement I: $f(t) = t$, so $f(u) = x^2$ and the derivative is $2x\cdot x^2 = 2x^3$. True.
**Step:** Statement II gives $\cos\left(x^2\right)$ but the factor $2x$ is missing. The correct derivative is $2x\cos\left(x^2\right)$. False.
**Step:** Statement III: $f = 7$, so the derivative is $2x\cdot 7 = 14x$. Directly, the integral is $7x^2 - 14$, which differentiates to $14x$. True.
**Step:** I and III are true: option 4.

---

:: id=second-fundamental-theorem-16 kp=second-fundamental-theorem d=4 section=second-fundamental-theorem-sec3
? For $x > 0$, find $f'(x)$ if $f(x) = \displaystyle\int_2^{3x}\frac{t^2}{t + 1}\,dt$.

**Answer:** \frac{27x^2}{3x+1}

**Solution:**
**Step:** The chain-rule form of the theorem is $\dfrac{d}{dx}\displaystyle\int_a^{u(x)} f(t)\,dt = u'(x)\,f\big(u(x)\big)$.
**Step:** The upper limit is $u = 3x$ with $u' = 3$. The integrand $\dfrac{t^2}{t + 1}$ is continuous for $t > -1$, and the interval from $2$ to $3x$ stays inside that range for $x > 0$.
**Step:** The integrand at $u$ is $\dfrac{(3x)^2}{3x + 1} = \dfrac{9x^2}{3x + 1}$.
**Step:** Multiply by $u' = 3$: $f'(x) = \dfrac{27x^2}{3x + 1}$.
**Step:** The factor $3$ is easy to forget, and it is exactly the chain-rule factor from the inner function $3x$.

---

:: id=second-fundamental-theorem-17 kp=second-fundamental-theorem d=4 section=second-fundamental-theorem-sec3
? For $-\dfrac{\pi}{2} < x < \dfrac{\pi}{2}$, find $f'(x)$ if $f(x) = \displaystyle\int_0^{\sin x}\sqrt{1 - t^2}\,dt$.

**Answer:** \cos^2 x

**Solution:**
**Step:** Use $\dfrac{d}{dx}\displaystyle\int_a^{u(x)} f(t)\,dt = u'(x)\,f\big(u(x)\big)$. The upper limit is $u = \sin x$, so $u' = \cos x$.
**Step:** The integrand $\sqrt{1 - t^2}$ is continuous for $-1 \le t \le 1$, and $\sin x$ stays in that range.
**Step:** At $u = \sin x$ the integrand is $\sqrt{1 - \sin^2 x} = \sqrt{\cos^2 x} = |\cos x|$. On $-\dfrac\pi2 < x < \dfrac\pi2$ we have $\cos x > 0$, so this equals $\cos x$.
**Step:** Multiply: $f'(x) = \cos x\cdot\cos x = \cos^2 x$.
**Step:** The condition on $x$ matters: it is what lets the square root drop its absolute value.

---

:: id=second-fundamental-theorem-18 kp=second-fundamental-theorem d=4 section=second-fundamental-theorem-sec3
? For $x > 0$, find $f'(x)$ if $f(x) = \displaystyle\int_1^{1/x}\ln t\,dt$.

**Answer:** \frac{\ln x}{x^2}

**Solution:**
**Step:** With the upper limit $u(x) = \dfrac1x$, the rule is $\dfrac{d}{dx}\displaystyle\int_a^{u(x)} f(t)\,dt = u'(x)\,f\big(u(x)\big)$.
**Step:** $u' = -\dfrac{1}{x^2}$. The integrand $\ln t$ is continuous for $t > 0$, and $\dfrac1x > 0$.
**Step:** At $u$ the integrand is $\ln\dfrac1x = -\ln x$.
**Step:** Multiply: $f'(x) = -\dfrac{1}{x^2}\cdot\left(-\ln x\right) = \dfrac{\ln x}{x^2}$. The two minus signs cancel.

---

:: id=second-fundamental-theorem-19 kp=second-fundamental-theorem d=2 section=second-fundamental-theorem-sec4
? Find $f'(2)$ if $f(x) = \displaystyle\int_x^{3x}(t + 1)\,dt$.

**Answer:** 18

**Solution:**
**Step:** Both limits contain $x$, but the theorem needs a constant lower limit. Split at a constant, for example $0$: $\displaystyle\int_x^{3x} = -\int_0^x + \int_0^{3x}$.
**Step:** The first piece gives $-(x + 1)$. The second has upper limit $u = 3x$ with $u' = 3$, so it gives $3(3x + 1)$.
**Step:** $f'(x) = 3(3x + 1) - (x + 1) = 8x + 2$.
**Step:** At $x = 2$: $f'(2) = 16 + 2 = 18$.

---

:: id=second-fundamental-theorem-20 kp=second-fundamental-theorem d=3 section=second-fundamental-theorem-sec4
? Find $f'(2)$ if $f(x) = \displaystyle\int_x^{x^2}\left(t^2 - 3\right)dt$.

**Answer:** 51

**Solution:**
**Step:** The rule for variable limits on both ends: split at a constant and use $\dfrac{d}{dx}\displaystyle\int_a^{u(x)} f(t)\,dt = u'(x)\,f\big(u(x)\big)$ on each piece, so $f'(x) = (\text{top})' \cdot f(\text{top}) - (\text{bottom})' \cdot f(\text{bottom})$.
**Step:** The top limit is $x^2$ with derivative $2x$. The bottom limit is $x$ with derivative $1$. The integrand is $t^2 - 3$, continuous everywhere.
**Step:** $f'(x) = 2x\left(x^4 - 3\right) - \left(x^2 - 3\right)$.
**Step:** At $x = 2$: $4\left(16 - 3\right) - (4 - 3) = 52 - 1 = 51$.

---

:: id=second-fundamental-theorem-21 kp=second-fundamental-theorem d=3 section=second-fundamental-theorem-sec4
? Find $F'(0)$ if $F(x) = \displaystyle\int_{2x}^{\sin x}\sqrt{1 + t^2}\,dt$.

**Answer:** -1

**Solution:**
**Step:** Split at a constant, with the variable on top in both pieces: $F(x) = -\displaystyle\int_0^{2x}\sqrt{1 + t^2}\,dt + \int_0^{\sin x}\sqrt{1 + t^2}\,dt$. The integrand is continuous everywhere.
**Step:** Each piece follows $\dfrac{d}{dx}\displaystyle\int_a^{u(x)} f(t)\,dt = u'(x)\,f\big(u(x)\big)$, so $F'(x) = \cos x\sqrt{1 + \sin^2 x} - 2\sqrt{1 + 4x^2}$.
**Step:** At $x = 0$: $\cos 0 = 1$ and $\sin 0 = 0$, so the first term is $1\cdot\sqrt{1} = 1$. The second term is $2\sqrt{1} = 2$.
**Step:** Subtract the second term from the first: $F'(0) = 1 - 2 = -1$.

---

:: id=second-fundamental-theorem-22 kp=second-fundamental-theorem d=3 section=second-fundamental-theorem-sec4
? Find $f'(0)$ if $f(x) = \displaystyle\int_x^{3x}e^{-t}\,dt$.

**Answer:** 2

**Solution:**
**Step:** For variable limits at both ends, $f'(x) = (\text{top})'\,f(\text{top}) - (\text{bottom})'\,f(\text{bottom})$. This comes from splitting at a constant and applying the theorem twice.
**Step:** The top is $3x$ with derivative $3$, and the bottom is $x$ with derivative $1$. The integrand $e^{-t}$ is continuous everywhere.
**Step:** $f'(x) = 3e^{-3x} - e^{-x}$.
**Step:** Substitute $x = 0$, where $e^0 = 1$: $f'(0) = 3 - 1 = 2$.
**Step:** Check by integrating: $f(x) = e^{-x} - e^{-3x}$, so $f'(x) = -e^{-x} + 3e^{-3x}$. Same.

---

:: id=second-fundamental-theorem-23 kp=second-fundamental-theorem d=4 section=second-fundamental-theorem-sec4
? For $x > 1$, find $f'(x)$ if $f(x) = \displaystyle\int_x^{x^2}\frac{1}{t}\,dt$.

**Answer:** \frac{1}{x}

**Solution:**
**Step:** Both limits are variable, so use $f'(x) = (\text{top})'\,f(\text{top}) - (\text{bottom})'\,f(\text{bottom})$, with $f(t) = \dfrac1t$ continuous on $t > 0$.
**Step:** The top is $x^2$ with derivative $2x$ and the integrand there is $\dfrac{1}{x^2}$. The bottom is $x$ with derivative $1$ and the integrand there is $\dfrac1x$.
**Step:** $f'(x) = 2x\cdot\dfrac{1}{x^2} - \dfrac1x = \dfrac2x - \dfrac1x = \dfrac1x$.
**Step:** Check: $f(x) = \ln x^2 - \ln x = \ln x$, and the derivative of $\ln x$ is $\dfrac1x$.

---

:: id=second-fundamental-theorem-24 kp=second-fundamental-theorem d=4 section=second-fundamental-theorem-sec4
? Find $f'(x)$ if $f(x) = \displaystyle\int_{-x}^{x}e^{-t^2}\,dt$.

**Answer:** 2e^{-x^2}

**Solution:**
**Step:** Both limits contain $x$: the top is $x$ and the bottom is $-x$. Use $f'(x) = (\text{top})'\,f(\text{top}) - (\text{bottom})'\,f(\text{bottom})$ for a continuous integrand. Here $e^{-t^2}$ is continuous everywhere.
**Step:** The top has derivative $1$ and gives $e^{-x^2}$. The bottom has derivative $-1$ and the integrand there is $e^{-(-x)^2} = e^{-x^2}$.
**Step:** $f'(x) = 1\cdot e^{-x^2} - (-1)e^{-x^2} = 2e^{-x^2}$.
**Step:** This makes sense. The integrand is symmetric about $0$, so the area from $-x$ to $x$ grows from both ends at once.

---

:: id=second-fundamental-theorem-25 kp=second-fundamental-theorem d=5 section=second-fundamental-theorem-sec4
? For $x > 0$, find $f'(x)$ if $f(x) = \displaystyle\int_{1/x}^{x}\frac{1}{t}\,dt$.

**Answer:** \frac{2}{x}

**Solution:**
**Step:** With variable limits on both ends, $f'(x) = (\text{top})'\,f(\text{top}) - (\text{bottom})'\,f(\text{bottom})$. The integrand $\dfrac1t$ is continuous for $t > 0$.
**Step:** The top is $x$ with derivative $1$, and the integrand there is $\dfrac1x$.
**Step:** The bottom is $\dfrac1x$ with derivative $-\dfrac{1}{x^2}$, and the integrand there is $\dfrac{1}{1/x} = x$.
**Step:** $f'(x) = 1\cdot\dfrac1x - \left(-\dfrac{1}{x^2}\right)\cdot x = \dfrac1x + \dfrac1x = \dfrac2x$.
**Step:** Check: $f(x) = \ln x - \ln\dfrac1x = 2\ln x$, with derivative $\dfrac2x$.
