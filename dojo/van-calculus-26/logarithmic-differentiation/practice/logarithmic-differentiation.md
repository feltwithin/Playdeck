:: id=logarithmic-differentiation-01 kp=logarithmic-differentiation d=1 section=logarithmic-differentiation-sec1
? Taking logarithms of $y = x^3(x + 1)^5$ gives which equation?

1. $\ln y = 3\ln x\cdot 5\ln(x + 1)$
2. $\ln y = 3\ln x + 5\ln(x + 1)$
3. $\ln y = \ln 3x + \ln 5(x + 1)$
4. $\ln y = 15\ln\big(x(x + 1)\big)$
5. $\ln y = 3x + 5(x + 1)$

**Correct:** 2

**Solution:**
**Step:** The log of a product is the sum of the logs: $\ln\big(x^3(x + 1)^5\big) = \ln x^3 + \ln(x + 1)^5$.
**Step:** The log of a power brings the exponent down as a factor: $\ln x^3 = 3\ln x$ and $\ln(x + 1)^5 = 5\ln(x + 1)$.
**Step:** So $\ln y = 3\ln x + 5\ln(x + 1)$. Option 1 turns the product into a product of logs, which is the most common log-law error.

---

:: id=logarithmic-differentiation-02 kp=logarithmic-differentiation d=2 section=logarithmic-differentiation-sec2
? **From Stewart §6.4 #47.** Use logarithmic differentiation to find the derivative of $y = x^x$ ($x > 0$).

**Answer:** x^x(\ln x+1)

**Solution:**
**Step:** The base and the exponent both vary, so neither the power rule nor the exponential rule applies. Take logs: $\ln y = x\ln x$.
**Step:** Differentiate both sides. The left side gives $\frac{y'}{y}$; the right side is a product: $1\cdot\ln x + x\cdot\frac1x = \ln x + 1$.
**Step:** Multiply both sides by $y = x^x$: $y' = x^x(\ln x + 1)$.

---

:: id=logarithmic-differentiation-03 kp=logarithmic-differentiation d=2 section=logarithmic-differentiation-sec1
? **From Stewart §6.4 #43.** Use logarithmic differentiation to find the derivative of $y = (x^2 + 2)^2(x^4 + 4)^4$.

**Answer:** (x^2+2)^2(x^4+4)^4\left(\frac{4x}{x^2+2}+\frac{16x^3}{x^4+4}\right)

**Solution:**
**Step:** Take logs and expand: $\ln y = 2\ln(x^2 + 2) + 4\ln(x^4 + 4)$.
**Step:** Differentiate each log with $\frac{g'}{g}$: $\frac{y'}{y} = 2\cdot\frac{2x}{x^2 + 2} + 4\cdot\frac{4x^3}{x^4 + 4} = \frac{4x}{x^2 + 2} + \frac{16x^3}{x^4 + 4}$.
**Step:** Multiply by $y$: $y' = (x^2 + 2)^2(x^4 + 4)^4\left(\frac{4x}{x^2 + 2} + \frac{16x^3}{x^4 + 4}\right)$.

---

:: id=logarithmic-differentiation-04 kp=logarithmic-differentiation d=3 section=logarithmic-differentiation-sec2
? **From Stewart §6.4 #50.** Use logarithmic differentiation to find the derivative of $y = \left(\sqrt x\right)^x$.

**Answer:** \left(\sqrt{x}\right)^x\left(\frac{1}{2}\ln x+\frac{1}{2}\right)

**Solution:**
**Step:** Take logs to bring the exponent down: $\ln y = x\ln\sqrt x$.
**Step:** Simplify with the power law first: $\ln\sqrt x = \frac12\ln x$, so $\ln y = \frac12x\ln x$.
**Step:** Differentiate with the Product Rule: $\frac{y'}{y} = \frac12\ln x + \frac12x\cdot\frac1x = \frac12\ln x + \frac12$.
**Step:** Multiply by $y$: $y' = \left(\sqrt x\right)^x\left(\frac12\ln x + \frac12\right)$. Since $(\sqrt x)^x = x^{x/2}$, this is also $\frac12x^{x/2}(\ln x + 1)$.

---

:: id=logarithmic-differentiation-05 kp=logarithmic-differentiation d=3 section=logarithmic-differentiation-sec2
? **From Stewart §6.4 #48.** Use logarithmic differentiation to find the derivative of $y = x^{\cos x}$.

**Answer:** x^{\cos x}\left(\frac{\cos x}{x}-\sin x\ln x\right)

**Solution:**
**Step:** A variable base with a variable exponent: take logs to bring the exponent down, $\ln y = \cos x\,\ln x$.
**Step:** The right side is a product of $\cos x$ and $\ln x$, so use the Product Rule.
**Step:** $\frac{y'}{y} = -\sin x\ln x + \cos x\cdot\frac1x = \frac{\cos x}{x} - \sin x\ln x$.
**Step:** Multiply by $y = x^{\cos x}$: $y' = x^{\cos x}\left(\frac{\cos x}{x} - \sin x\ln x\right)$.

---

:: id=logarithmic-differentiation-06 kp=logarithmic-differentiation d=3 section=logarithmic-differentiation-sec2
? **From Stewart §6.4 #49.** Use logarithmic differentiation to find the derivative of $y = x^{\sin x}$.

**Answer:** x^{\sin x}\left(\cos x\ln x+\frac{\sin x}{x}\right)

**Solution:**
**Step:** Take logs to bring the exponent down: $\ln y = \sin x\,\ln x$.
**Step:** Differentiate the right side with the Product Rule: the derivative of $\sin x$ is $\cos x$, and the derivative of $\ln x$ is $\frac1x$.
**Step:** So $\frac{y'}{y} = \cos x\ln x + \frac{\sin x}{x}$.
**Step:** Multiply by $y = x^{\sin x}$: $y' = x^{\sin x}\left(\cos x\ln x + \frac{\sin x}{x}\right)$.

---

:: id=logarithmic-differentiation-07 kp=logarithmic-differentiation d=3 section=logarithmic-differentiation-sec1
? **From Stewart §6.4 #45.** Use logarithmic differentiation to find the derivative of $y = \sqrt{\dfrac{x - 1}{x^4 + 1}}$.

**Answer:** \sqrt{\frac{x-1}{x^4+1}}\left(\frac{1}{2(x-1)}-\frac{2x^3}{x^4+1}\right)

**Solution:**
**Step:** Take logs. The root is the power $\frac12$, and the quotient becomes a difference: $\ln y = \frac12\ln(x - 1) - \frac12\ln(x^4 + 1)$.
**Step:** Differentiate the first term: $\frac12\cdot\frac{1}{x - 1} = \frac{1}{2(x - 1)}$.
**Step:** Differentiate the second term: $\frac12\cdot\frac{4x^3}{x^4 + 1} = \frac{2x^3}{x^4 + 1}$.
**Step:** So $\frac{y'}{y} = \frac{1}{2(x - 1)} - \frac{2x^3}{x^4 + 1}$; multiply by $y = \sqrt{\frac{x - 1}{x^4 + 1}}$.

---

:: id=logarithmic-differentiation-08 kp=logarithmic-differentiation d=4 section=logarithmic-differentiation-sec1
? **From Stewart §6.4 #44.** Use logarithmic differentiation to find the derivative of $y = \dfrac{e^{-x}\cos^2 x}{x^2 + x + 1}$.

**Answer:** \frac{e^{-x}\cos^2x}{x^2+x+1}\left(-1-2\tan x-\frac{2x+1}{x^2+x+1}\right)

**Solution:**
**Step:** Take logs and expand. $\ln e^{-x} = -x$ and $\ln\cos^2x = 2\ln\cos x$, so $\ln y = -x + 2\ln(\cos x) - \ln(x^2 + x + 1)$.
**Step:** Differentiate term by term. The first term gives $-1$.
**Step:** The second gives $2\cdot\frac{-\sin x}{\cos x} = -2\tan x$, and the third gives $-\frac{2x + 1}{x^2 + x + 1}$.
**Step:** So $\frac{y'}{y} = -1 - 2\tan x - \frac{2x + 1}{x^2 + x + 1}$; multiply by the original $y$.

---

:: id=logarithmic-differentiation-09 kp=logarithmic-differentiation d=4 section=logarithmic-differentiation-sec1
? **From Stewart §6.4 #46.** Use logarithmic differentiation to find the derivative of $y = \sqrt x\,e^{x^2 - x}(x + 1)^{2/3}$.

**Answer:** \sqrt{x}e^{x^2-x}(x+1)^{2/3}\left(\frac{1}{2x}+2x-1+\frac{2}{3(x+1)}\right)

**Solution:**
**Step:** Take logs. Three factors become three terms, and the exponential's log is just its exponent: $\ln y = \frac12\ln x + (x^2 - x) + \frac23\ln(x + 1)$.
**Step:** Differentiate each term: $\frac{1}{2x}$, then $2x - 1$, then $\frac{2}{3(x + 1)}$.
**Step:** So $\frac{y'}{y} = \frac{1}{2x} + 2x - 1 + \frac{2}{3(x + 1)}$.
**Step:** Multiply by $y$: $y' = \sqrt x\,e^{x^2 - x}(x + 1)^{2/3}\left(\frac{1}{2x} + 2x - 1 + \frac{2}{3(x + 1)}\right)$.

---

:: id=logarithmic-differentiation-10 kp=logarithmic-differentiation d=4 section=logarithmic-differentiation-sec2
? **From Stewart §6.4 #51.** Use logarithmic differentiation to find the derivative of $y = (\cos x)^x$ (where $\cos x > 0$).

**Answer:** (\cos x)^x\left(\ln(\cos x)-x\tan x\right)

**Solution:**
**Step:** Take logs to bring the exponent down: $\ln y = x\ln(\cos x)$.
**Step:** The right side is a product of $x$ and $\ln(\cos x)$. The second factor needs the Chain Rule: $\big(\ln\cos x\big)' = \frac{-\sin x}{\cos x} = -\tan x$.
**Step:** Product Rule: $\frac{y'}{y} = 1\cdot\ln(\cos x) + x\cdot(-\tan x) = \ln(\cos x) - x\tan x$.
**Step:** Multiply by $y = (\cos x)^x$: $y' = (\cos x)^x\big(\ln(\cos x) - x\tan x\big)$.

---

:: id=logarithmic-differentiation-11 kp=logarithmic-differentiation d=4 section=logarithmic-differentiation-sec2
? **From Stewart §6.4 #54.** Use logarithmic differentiation to find the derivative of $y = (\ln x)^{\cos x}$ (for $x > 1$).

**Answer:** (\ln x)^{\cos x}\left(\frac{\cos x}{x\ln x}-\sin x\ln(\ln x)\right)

**Solution:**
**Step:** Take logs to bring the exponent down: $\ln y = \cos x\,\ln(\ln x)$.
**Step:** The second factor needs the Chain Rule: $\big(\ln(\ln x)\big)' = \frac{1}{\ln x}\cdot\frac1x = \frac{1}{x\ln x}$.
**Step:** Product Rule: $\frac{y'}{y} = -\sin x\ln(\ln x) + \cos x\cdot\frac{1}{x\ln x}$.
**Step:** Multiply by $y = (\ln x)^{\cos x}$: $y' = (\ln x)^{\cos x}\left(\frac{\cos x}{x\ln x} - \sin x\ln(\ln x)\right)$.

---

:: id=logarithmic-differentiation-12 kp=logarithmic-differentiation d=5 section=logarithmic-differentiation-sec2
? **From Stewart §6.4 #52.** Use logarithmic differentiation to find the derivative of $y = (\sin x)^{\ln x}$ (where $\sin x > 0$).

**Answer:** (\sin x)^{\ln x}\left(\frac{\ln(\sin x)}{x}+\ln x\cot x\right)

**Solution:**
**Step:** Take logs to bring the exponent down: $\ln y = \ln x\cdot\ln(\sin x)$. Both factors are logarithms, so keep track of which is which.
**Step:** The first factor $\ln x$ has derivative $\frac1x$.
**Step:** The second factor needs the Chain Rule: $\big(\ln(\sin x)\big)' = \frac{\cos x}{\sin x} = \cot x$.
**Step:** Product Rule: $\frac{y'}{y} = \frac1x\ln(\sin x) + \ln x\cot x$.
**Step:** Multiply by $y = (\sin x)^{\ln x}$: $y' = (\sin x)^{\ln x}\left(\frac{\ln(\sin x)}{x} + \ln x\cot x\right)$.
