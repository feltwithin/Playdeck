:: id=chain-rule-exp-log-01 kp=chain-rule-exp-log d=1 section=chain-rule-exp-log-sec1
? **From Stewart §6.2 #36.** Differentiate $y = e^{x^2 - x}$.

**Answer:** (2x-1)e^{x^2-x}

**Solution:**
**Step:** The exponent is the inner function: $u = x^2 - x$, so $u' = 2x - 1$.
**Step:** The exponential copies itself, $(e^u)' = e^u$, so the outer derivative is $e^{x^2 - x}$ with the exponent unchanged.
**Step:** Multiply by the inner derivative: $y' = (2x - 1)e^{x^2 - x}$.

---

:: id=chain-rule-exp-log-02 kp=chain-rule-exp-log d=2 section=chain-rule-exp-log-sec1
? **From Stewart §6.2 #35.** Differentiate $f(x) = e^{ax^3}$, where $a$ is a constant.

**Answer:** 3ax^2e^{ax^3}

**Solution:**
**Step:** The inner function is the exponent, $u = ax^3$. Since $a$ is a constant, $u' = 3ax^2$.
**Step:** The outer derivative is $e^{ax^3}$ itself, with the exponent left as it is.
**Step:** Multiply: $f'(x) = 3ax^2e^{ax^3}$. The constant $a$ appears twice: once in the exponent and once in front.

---

:: id=chain-rule-exp-log-03 kp=chain-rule-exp-log d=2 section=chain-rule-exp-log-sec2
? **From Stewart §6.4 #3.** Differentiate $f(x) = \sin(\ln x)$.

**Answer:** \frac{\cos(\ln x)}{x}

**Solution:**
**Step:** The logarithm is applied first, so the inner function is $u = \ln x$ and the outer function is $\sin u$.
**Step:** The outer derivative is $\cos u = \cos(\ln x)$, and the inner derivative is $(\ln x)' = \frac1x$.
**Step:** Multiply: $f'(x) = \cos(\ln x)\cdot\frac1x = \frac{\cos(\ln x)}{x}$.

---

:: id=chain-rule-exp-log-04 kp=chain-rule-exp-log d=2 section=chain-rule-exp-log-sec2
? **From Stewart §6.4 #5.** Differentiate $f(x) = \ln\dfrac1x$.

**Answer:** -\frac{1}{x}

**Solution:**
**Step:** Simplify with a log law before differentiating: $\ln\frac1x = \ln 1 - \ln x = -\ln x$.
**Step:** Now the derivative is immediate: $f'(x) = -\frac1x$.
**Step:** The Chain Rule agrees: with $g = \frac1x = x^{-1}$, $\frac{g'}{g} = \frac{-x^{-2}}{x^{-1}} = -\frac1x$. Simplifying first was quicker.

---

:: id=chain-rule-exp-log-05 kp=chain-rule-exp-log d=3 section=chain-rule-exp-log-sec1
? **From Stewart §6.2 #41.** Differentiate $y = x^2e^{-3x}$ and factor the answer.

**Answer:** x(2-3x)e^{-3x}

**Solution:**
**Step:** The function is a product, $x^2$ times $e^{-3x}$, so start with the Product Rule: $y' = (x^2)'e^{-3x} + x^2\big(e^{-3x}\big)'$.
**Step:** The second factor needs the Chain Rule: its exponent $-3x$ has derivative $-3$, so $\big(e^{-3x}\big)' = -3e^{-3x}$.
**Step:** Substitute: $y' = 2xe^{-3x} - 3x^2e^{-3x}$.
**Step:** Both terms share $xe^{-3x}$, so factor it out: $y' = x(2 - 3x)e^{-3x}$.

---

:: id=chain-rule-exp-log-06 kp=chain-rule-exp-log d=3 section=chain-rule-exp-log-sec2
? **From Stewart §6.4 #4.** Differentiate $f(x) = \ln(\sin^2 x)$.

**Answer:** 2\cot x

**Solution:**
**Step:** Use the power law first: $\ln(\sin^2 x) = \ln\big((\sin x)^2\big) = 2\ln(\sin x)$ (valid where $\sin x > 0$; the derivative is the same everywhere it is defined).
**Step:** Now apply $(\ln g)' = \frac{g'}{g}$ with $g = \sin x$ and $g' = \cos x$.
**Step:** So $f'(x) = 2\cdot\frac{\cos x}{\sin x}$.
**Step:** Since $\frac{\cos x}{\sin x} = \cot x$, the answer is $f'(x) = 2\cot x$.

---

:: id=chain-rule-exp-log-07 kp=chain-rule-exp-log d=3 section=chain-rule-exp-log-sec2
? **From Stewart §6.4 #9.** Differentiate $g(x) = \ln\big(xe^{-2x}\big)$.

**Answer:** \frac{1}{x}-2

**Solution:**
**Step:** The log of a product splits into a sum: $\ln\big(xe^{-2x}\big) = \ln x + \ln e^{-2x}$.
**Step:** The logarithm undoes the exponential, $\ln e^{-2x} = -2x$, so $g(x) = \ln x - 2x$.
**Step:** Differentiate term by term: $g'(x) = \frac1x - 2$.
**Step:** Working directly with $\frac{g'}{g}$ and the Product Rule gives $\frac{(1 - 2x)e^{-2x}}{xe^{-2x}}$, which simplifies to the same $\frac{1 - 2x}{x}$.

---

:: id=chain-rule-exp-log-08 kp=chain-rule-exp-log d=3 section=chain-rule-exp-log-sec2
? **From Stewart §6.4 #7.** Differentiate $f(x) = \log_{10}(1 + \cos x)$.

**Answer:** -\frac{\sin x}{(1+\cos x)\ln10}

**Solution:**
**Step:** For a base other than $e$, use $\big(\log_b g\big)' = \frac{g'}{g\ln b}$. Here $b = 10$.
**Step:** The inner function is $g = 1 + \cos x$, with $g' = -\sin x$.
**Step:** Substitute: $f'(x) = \frac{-\sin x}{(1 + \cos x)\ln 10}$.
**Step:** The $\ln 10$ is just a constant from the change of base, $\log_{10}u = \frac{\ln u}{\ln 10}$.

---

:: id=chain-rule-exp-log-09 kp=chain-rule-exp-log d=3 section=chain-rule-exp-log-sec1
? **From Stewart §6.4 #26.** Differentiate $y = 3^{\cos 2t}$.

**Answer:** -2(\ln3)\sin(2t)\,3^{\cos(2t)}

**Solution:**
**Step:** The base is $3$, so use $\big(a^g\big)' = a^g\ln a\cdot g'$ with the exponent $g = \cos 2t$ as the inner function.
**Step:** The exponent itself is a chain: $g' = -\sin(2t)\cdot 2 = -2\sin 2t$.
**Step:** Multiply: $y' = 3^{\cos 2t}\ln 3\cdot(-2\sin 2t)$.
**Step:** Collect the constants in front: $y' = -2(\ln 3)\sin(2t)\,3^{\cos 2t}$. The $\ln 3$ appears because the base is $3$, not $e$.

---

:: id=chain-rule-exp-log-10 kp=chain-rule-exp-log d=4 section=chain-rule-exp-log-sec1
? **From Stewart §6.2 #42.** Differentiate $y = \tan\big(1 + e^{2t}\big)$.

**Answer:** 2e^{2t}\sec^2(1+e^{2t})

**Solution:**
**Step:** There are three layers: $2t$ inside $e^{(\cdot)}$, inside $1 + (\cdot)$, inside $\tan$. Work from the outside in.
**Step:** Outer layer: $(\tan u)' = \sec^2 u$, so we get $\sec^2(1 + e^{2t})$ with the inside unchanged.
**Step:** Next layer: the derivative of $1 + e^{2t}$ is $\big(e^{2t}\big)' = e^{2t}\cdot 2$, which already includes the innermost factor $2$.
**Step:** Multiply all the factors: $y' = \sec^2(1 + e^{2t})\cdot 2e^{2t} = 2e^{2t}\sec^2(1 + e^{2t})$.

---

:: id=chain-rule-exp-log-11 kp=chain-rule-exp-log d=4 section=chain-rule-exp-log-sec2
? **From Stewart §6.4 #13.** Differentiate $G(y) = \ln\dfrac{(2y + 1)^5}{\sqrt{y^2 + 1}}$ (for $y > -\frac12$).

**Answer:** \frac{10}{2y+1}-\frac{y}{y^2+1}

**Solution:**
**Step:** Break the log apart before differentiating: quotient to difference, powers to coefficients.
**Step:** $G(y) = 5\ln(2y + 1) - \frac12\ln(y^2 + 1)$.
**Step:** First term: $5\cdot\frac{2}{2y + 1} = \frac{10}{2y + 1}$, using $\frac{g'}{g}$ with $g = 2y + 1$.
**Step:** Second term: $\frac12\cdot\frac{2y}{y^2 + 1} = \frac{y}{y^2 + 1}$.
**Step:** So $G'(y) = \frac{10}{2y + 1} - \frac{y}{y^2 + 1}$. The Quotient Rule inside $\frac{g'}{g}$ would have reached the same result much more slowly.

---

:: id=chain-rule-exp-log-12 kp=chain-rule-exp-log d=4 section=chain-rule-exp-log-sec1
? **From Stewart §6.2 #48.** Differentiate $y = \sqrt{1 + xe^{-2x}}$.

**Answer:** \frac{(1-2x)e^{-2x}}{2\sqrt{1+xe^{-2x}}}

**Solution:**
**Step:** The outer function is the square root, with inner $u = 1 + xe^{-2x}$: $y' = \frac{u'}{2\sqrt u}$.
**Step:** The inner function contains a product, $x\cdot e^{-2x}$, so $u'$ needs the Product Rule: $u' = 1\cdot e^{-2x} + x\big(e^{-2x}\big)'$.
**Step:** The Chain Rule gives $\big(e^{-2x}\big)' = -2e^{-2x}$, so $u' = e^{-2x} - 2xe^{-2x} = (1 - 2x)e^{-2x}$.
**Step:** Put it together: $y' = \frac{(1 - 2x)e^{-2x}}{2\sqrt{1 + xe^{-2x}}}$.

---

:: id=chain-rule-exp-log-13 kp=chain-rule-exp-log d=5 section=chain-rule-exp-log-sec2
? **From Stewart §6.4 #22.** Differentiate $y = \ln\sqrt{\dfrac{a^2 - z^2}{a^2 + z^2}}$ with respect to $z$, where $a$ is a constant and $|z| < |a|$. Give one fraction.

**Answer:** -\frac{2a^2z}{a^4-z^4}

**Solution:**
**Step:** Use the log laws first. The root is a power $\frac12$, and the quotient becomes a difference: $y = \frac12\ln(a^2 - z^2) - \frac12\ln(a^2 + z^2)$.
**Step:** Differentiate with $\frac{g'}{g}$, remembering that $a$ is constant: $\frac12\cdot\frac{-2z}{a^2 - z^2} = -\frac{z}{a^2 - z^2}$ and $\frac12\cdot\frac{2z}{a^2 + z^2} = \frac{z}{a^2 + z^2}$.
**Step:** So $y' = -\frac{z}{a^2 - z^2} - \frac{z}{a^2 + z^2}$.
**Step:** Common denominator $(a^2 - z^2)(a^2 + z^2) = a^4 - z^4$: the numerator is $-z(a^2 + z^2) - z(a^2 - z^2) = -2a^2z$.
**Step:** Therefore $y' = -\frac{2a^2z}{a^4 - z^4}$.
