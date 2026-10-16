:: id=integral-constant-multiple-01 kp=integral-constant-multiple d=1 section=integral-constant-multiple-sec1
? Find $\displaystyle \int 6x^2\, dx$. Fill in the blanks.

**Template:** $\displaystyle \int 6x^2\, dx = \blank{2}\, x^{\blank{3}} + C$

**Solution:**
**Step:** The constant multiple rule says $\int k f(x)\,dx = k\int f(x)\,dx$, and the power rule says $\int x^n\,dx = \dfrac{x^{n+1}}{n+1} + C$. Here $k = 6$ and the power is $x^2$.
**Step:** Pull out the $6$ and integrate the power with $n = 2$: $6\int x^2\,dx = 6\cdot\dfrac{x^3}{3}$.
**Step:** Simplify $6\cdot\dfrac13 = 2$, so the result is $2x^3 + C$. Check: the derivative of $2x^3$ is $6x^2$.

---

:: id=integral-constant-multiple-02 kp=integral-constant-multiple d=1 section=integral-constant-multiple-sec1
? Find $\displaystyle \int \dfrac{y^3}{4}\, dy$. Fill in the blanks.

**Template:** $\displaystyle \int \dfrac{y^3}{4}\, dy = \blank{\frac{1}{16}}\, y^{\blank{4}} + C$

**Solution:**
**Step:** The constant multiple rule lets a constant factor leave the integral, and the power rule integrates $y^n$ to $\dfrac{y^{n+1}}{n+1}$. Rewrite the integrand as $\dfrac14 y^3$ to see the constant $\dfrac14$.
**Step:** Pull out $\dfrac14$ and use the power rule with $n = 3$: $\dfrac14\int y^3\,dy = \dfrac14\cdot\dfrac{y^4}{4}$.
**Step:** Multiply the coefficients: $\dfrac14\cdot\dfrac14 = \dfrac{1}{16}$, so the result is $\dfrac{1}{16}y^4 + C$. Check: differentiating gives $\dfrac{4}{16}y^3 = \dfrac{y^3}{4}$.

---

:: id=integral-constant-multiple-03 kp=integral-constant-multiple d=1 section=integral-constant-multiple-sec1
? Find $\displaystyle \int (-10z)\, dz$. Fill in the blanks.

**Template:** $\displaystyle \int (-10z)\, dz = \blank{-5}\, z^{\blank{2}} + C$

**Solution:**
**Step:** A constant factor may be pulled out of an integral: $\int k f(z)\,dz = k\int f(z)\,dz$. The factor $-10$ is a constant, and $z = z^1$ is a power.
**Step:** Pull out $-10$ and apply the power rule with $n = 1$: $-10\int z\,dz = -10\cdot\dfrac{z^2}{2}$.
**Step:** Simplify $-10\cdot\dfrac12 = -5$, so the result is $-5z^2 + C$. Check: the derivative of $-5z^2$ is $-10z$.

---

:: id=integral-constant-multiple-04 kp=integral-constant-multiple d=2 section=integral-constant-multiple-sec1
? Find $\displaystyle \int \dfrac{3}{5}\, x\, dx$. Fill in the blanks.

**Template:** $\displaystyle \int \dfrac{3}{5}\, x\, dx = \blank{\frac{3}{10}}\, x^{\blank{2}} + C$

**Solution:**
**Step:** The factor $\dfrac35$ is constant, so the constant multiple rule moves it outside: $\dfrac35\int x\,dx$. Then use the power rule $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$.
**Step:** With $n = 1$ the power rule gives $\int x\,dx = \dfrac{x^2}{2}$, so the integral becomes $\dfrac35\cdot\dfrac{x^2}{2}$.
**Step:** Multiply the fractions: $\dfrac35\cdot\dfrac12 = \dfrac{3}{10}$, so the result is $\dfrac{3}{10}x^2 + C$. Check: differentiating gives $\dfrac{6}{10}x = \dfrac35 x$.

---

:: id=integral-constant-multiple-05 kp=integral-constant-multiple d=2 section=integral-constant-multiple-sec1
? Find $\displaystyle \int \left(-\dfrac{u^4}{5}\right) du$. Fill in the blanks.

**Template:** $\displaystyle \int \left(-\dfrac{u^4}{5}\right) du = \blank{-\frac{1}{25}}\, u^{\blank{5}} + C$

**Solution:**
**Step:** Recall the constant multiple rule and the power rule $\int u^n\,du = \dfrac{u^{n+1}}{n+1}$. The integrand is $-\dfrac15 u^4$, a constant $-\dfrac15$ times a power.
**Step:** Pull out the constant and integrate with $n = 4$: $-\dfrac15\int u^4\,du = -\dfrac15\cdot\dfrac{u^5}{5}$.
**Step:** Multiply the coefficients: $-\dfrac15\cdot\dfrac15 = -\dfrac{1}{25}$, so the result is $-\dfrac{1}{25}u^5 + C$. Check: differentiating gives $-\dfrac{5}{25}u^4 = -\dfrac{u^4}{5}$.

---

:: id=integral-constant-multiple-06 kp=integral-constant-multiple d=1 section=integral-constant-multiple-sec2
? Find $\displaystyle \int 7\, dx$. Fill in the blank.

**Template:** $\displaystyle \int 7\, dx = \blank{7}\, x + C$

**Solution:**
**Step:** For any constant $k$, $\int k\,dx = kx + C$. This follows from $k = k x^0$ and the power rule with $n = 0$.
**Step:** Here $k = 7$ and the variable of integration is $x$, so the integral is $7x + C$.
**Step:** Check by differentiating: $\dfrac{d}{dx}(7x) = 7$, which is the integrand.

---

:: id=integral-constant-multiple-07 kp=integral-constant-multiple d=1 section=integral-constant-multiple-sec2
? Find $\displaystyle \int (-5)\, dy$. Fill in the blank.

**Template:** $\displaystyle \int (-5)\, dy = \blank{-5}\, y + C$

**Solution:**
**Step:** The rule for integrating a constant is $\int k\,dy = ky + C$. It comes from writing $k = k y^0$ and applying the power rule.
**Step:** The constant is $k = -5$, and the variable is $y$, so the integral is $-5y + C$.
**Step:** Check: $\dfrac{d}{dy}(-5y) = -5$, which matches the integrand.

---

:: id=integral-constant-multiple-08 kp=integral-constant-multiple d=1 section=integral-constant-multiple-sec2
? Find $\displaystyle \int \dfrac{3}{5}\, dz$. Fill in the blank.

**Template:** $\displaystyle \int \dfrac{3}{5}\, dz = \blank{\frac{3}{5}}\, z + C$

**Solution:**
**Step:** A fraction such as $\dfrac35$ is still a constant, and $\int k\,dz = kz + C$ for any constant $k$.
**Step:** With $k = \dfrac35$ the result is $\dfrac35 z + C$. The variable is $z$ because the integral ends in $dz$.
**Step:** Check: differentiating $\dfrac35 z$ with respect to $z$ gives $\dfrac35$.

---

:: id=integral-constant-multiple-09 kp=integral-constant-multiple d=2 section=integral-constant-multiple-sec2
? Find $\displaystyle \int \left(-\dfrac{4}{9}\right) dt$. Fill in the blank.

**Template:** $\displaystyle \int \left(-\dfrac{4}{9}\right) dt = \blank{-\frac{4}{9}}\, t + C$

**Solution:**
**Step:** Recall $\int k\,dt = kt + C$ for a constant $k$: write $k = k t^0$, pull $k$ out, and the power rule with $n = 0$ gives $t$.
**Step:** The integrand is the constant $k = -\dfrac49$, so the result is $-\dfrac49 t + C$.
**Step:** Check: $\dfrac{d}{dt}\left(-\dfrac49 t\right) = -\dfrac49$, the integrand. A negative constant just gives a negative coefficient.

---

:: id=integral-constant-multiple-10 kp=integral-constant-multiple d=3 section=integral-constant-multiple-sec1
? Find $\displaystyle \int \dfrac{7}{3}\, x^6\, dx$. Fill in the blanks.

**Template:** $\displaystyle \int \dfrac{7}{3}\, x^6\, dx = \blank{\frac{1}{3}}\, x^{\blank{7}} + C$

**Solution:**
**Step:** The constant multiple rule moves the constant $\dfrac73$ outside, and the power rule gives $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$. So $\int \dfrac73 x^6\,dx = \dfrac73\int x^6\,dx$.
**Step:** The power rule with $n = 6$ gives $\dfrac{x^7}{7}$, so the integral is $\dfrac73\cdot\dfrac{x^7}{7}$.
**Step:** The $7$ in the numerator cancels the $7$ in the denominator, leaving $\dfrac13 x^7 + C$.
**Step:** Check: differentiating $\dfrac13 x^7$ gives $\dfrac73 x^6$, the integrand. Notice that the new power and the old coefficient's numerator matched, so it cancelled neatly.

---

:: id=integral-constant-multiple-11 kp=integral-constant-multiple d=3 section=integral-constant-multiple-sec1
? Find $\displaystyle \int \left(-\dfrac{9}{2}\right) w^2\, dw$. Fill in the blanks.

**Template:** $\displaystyle \int \left(-\dfrac{9}{2}\right) w^2\, dw = \blank{-\frac{3}{2}}\, w^{\blank{3}} + C$

**Solution:**
**Step:** The factor $-\dfrac92$ does not contain $w$, so it is a constant that the constant multiple rule lets us pull out. The rest, $w^2$, is a power we integrate with $\int w^n\,dw = \dfrac{w^{n+1}}{n+1}$.
**Step:** The power rule with $n = 2$ gives $\dfrac{w^3}{3}$, so the integral is $-\dfrac92\cdot\dfrac{w^3}{3}$.
**Step:** Multiply the coefficients: $-\dfrac92\cdot\dfrac13 = -\dfrac{9}{6} = -\dfrac32$, so the result is $-\dfrac32 w^3 + C$.
**Step:** Check: differentiating gives $-\dfrac32\cdot 3w^2 = -\dfrac92 w^2$, the integrand.

---

:: id=integral-constant-multiple-12 kp=integral-constant-multiple d=3 section=integral-constant-multiple-sec1
? Find $\displaystyle \int \dfrac{5}{x^2}\, dx$. Fill in the blanks.

**Template:** $\displaystyle \int \dfrac{5}{x^2}\, dx = \blank{-5}\, x^{\blank{-1}} + C$

**Solution:**
**Step:** Write the integrand as a constant times a power: $\dfrac{5}{x^2} = 5x^{-2}$. The power rule $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$ also works for negative $n$, as long as $n \ne -1$.
**Step:** Pull out the constant $5$ and use $n = -2$: $5\int x^{-2}\,dx = 5\cdot\dfrac{x^{-1}}{-1}$.
**Step:** Simplify: $5\cdot\dfrac{1}{-1} = -5$, so the result is $-5x^{-1} + C$, which is $-\dfrac5x + C$.
**Step:** Check: the derivative of $-5x^{-1}$ is $-5\cdot(-1)x^{-2} = 5x^{-2}$. The sign flips because the exponent $n+1$ is negative.

---

:: id=integral-constant-multiple-13 kp=integral-constant-multiple d=3 section=integral-constant-multiple-sec1
? Find $\displaystyle \int 0.6\, u^4\, du$. Fill in the blanks.

**Template:** $\displaystyle \int 0.6\, u^4\, du = \blank{0.12}\, u^{\blank{5}} + C$

**Solution:**
**Step:** A decimal such as $0.6$ is a constant, so the constant multiple rule pulls it out: $0.6\int u^4\,du$. The power rule gives $\int u^n\,du = \dfrac{u^{n+1}}{n+1}$.
**Step:** With $n = 4$ the power rule gives $\dfrac{u^5}{5}$, so the integral is $0.6\cdot\dfrac{u^5}{5}$.
**Step:** Divide the coefficient by $5$: $\dfrac{0.6}{5} = 0.12$, so the result is $0.12u^5 + C$.
**Step:** Check: differentiating gives $0.12\cdot 5u^4 = 0.6u^4$, the integrand.

---

:: id=integral-constant-multiple-14 kp=integral-constant-multiple d=3 section=integral-constant-multiple-sec1
? Find $\displaystyle \int \dfrac{x^5}{10}\, dx$. Fill in the blanks.

**Template:** $\displaystyle \int \dfrac{x^5}{10}\, dx = \blank{\frac{1}{60}}\, x^{\blank{6}} + C$

**Solution:**
**Step:** Dividing by $10$ is multiplying by the constant $\dfrac{1}{10}$, so $\dfrac{x^5}{10} = \dfrac{1}{10}x^5$. The constant multiple rule pulls $\dfrac1{10}$ out of the integral.
**Step:** The power rule with $n = 5$ gives $\int x^5\,dx = \dfrac{x^6}{6}$, so the integral is $\dfrac{1}{10}\cdot\dfrac{x^6}{6}$.
**Step:** Multiply the denominators: $10\cdot 6 = 60$, so the result is $\dfrac{1}{60}x^6 + C$.
**Step:** Check: differentiating gives $\dfrac{6}{60}x^5 = \dfrac{x^5}{10}$.

---

:: id=integral-constant-multiple-15 kp=integral-constant-multiple d=3 section=integral-constant-multiple-sec2
? Let $a$ be a constant. Find $\displaystyle \int a\, dx$. Fill in the blank.

**Template:** $\displaystyle \int a\, dx = \blank{a}\, x + C$

**Solution:**
**Step:** The rule for integrating a constant is $\int k\,dx = kx + C$. A constant can be a letter, as here, because $a$ does not change when $x$ changes.
**Step:** Treat $a$ like any number: write $a = a x^0$, pull $a$ out, and the power rule with $n = 0$ gives $x$. The result is $ax + C$.
**Step:** The letter is the constant, and $x$ is the variable of integration. Mixing these up and writing $\dfrac{a^2}{2}$ would be wrong, because we integrate with respect to $x$, not $a$.
**Step:** Check: $\dfrac{d}{dx}(ax) = a$, the integrand.

---

:: id=integral-constant-multiple-16 kp=integral-constant-multiple d=3 section=integral-constant-multiple-sec1
? Which of the following equalities are true?

I. $\displaystyle \int 8x^3\, dx = 8\int x^3\, dx$

II. $\displaystyle \int x \cdot x^2\, dx = x\int x^2\, dx$

III. $\displaystyle \int \dfrac{x^5}{3}\, dx = \dfrac{1}{3}\int x^5\, dx$

1. I only
2. II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** The constant multiple rule says $\int k f(x)\,dx = k\int f(x)\,dx$ only when $k$ is a **constant**, a number that does not depend on the variable of integration. A factor containing $x$ cannot leave an integral over $x$.
**Step:** Statement I: $8$ is a constant, so $8$ can leave the integral. True.
**Step:** Statement II: the factor $x$ depends on the variable of integration, so it cannot be pulled out. In fact $\int x^3\,dx = \dfrac{x^4}{4}$, while $x\int x^2\,dx = \dfrac{x^4}{3}$. False.
**Step:** Statement III: $\dfrac{x^5}{3} = \dfrac13 x^5$, and $\dfrac13$ is a constant, so it can leave the integral. True. Only I and III hold.

---

:: id=integral-constant-multiple-17 kp=integral-constant-multiple d=4 section=integral-constant-multiple-sec1
? Find $\displaystyle \int \left(-\dfrac{4}{x^3}\right) dx$. Fill in the blanks.

**Template:** $\displaystyle \int \left(-\dfrac{4}{x^3}\right) dx = \blank{2}\, x^{\blank{-2}} + C$

**Solution:**
**Step:** Write the integrand as a constant times a power: $-\dfrac{4}{x^3} = -4x^{-3}$. The power rule $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$ holds for every $n \ne -1$, negative values included.
**Step:** Pull out the constant $-4$ and use $n = -3$: $-4\int x^{-3}\,dx = -4\cdot\dfrac{x^{-2}}{-2}$.
**Step:** The denominator $n + 1 = -2$ is negative. Two negatives multiply to a positive: $-4\cdot\dfrac{1}{-2} = 2$. So the result is $2x^{-2} + C$.
**Step:** Check: the derivative of $2x^{-2}$ is $2\cdot(-2)x^{-3} = -4x^{-3}$, the integrand. A sign slip here is the usual trap.

---

:: id=integral-constant-multiple-18 kp=integral-constant-multiple d=4 section=integral-constant-multiple-sec1
? Find $\displaystyle \int \dfrac{3}{4x^2}\, dx$. Fill in the blanks.

**Template:** $\displaystyle \int \dfrac{3}{4x^2}\, dx = \blank{-\frac{3}{4}}\, x^{\blank{-1}} + C$

**Solution:**
**Step:** Rewrite $\dfrac{3}{4x^2}$ as the constant $\dfrac34$ times the power $x^{-2}$. The constant multiple rule pulls $\dfrac34$ out, and the power rule integrates $x^{-2}$.
**Step:** With $n = -2$, the power rule gives $\int x^{-2}\,dx = \dfrac{x^{-1}}{-1} = -x^{-1}$.
**Step:** Multiply by the constant: $\dfrac34\cdot(-x^{-1}) = -\dfrac34 x^{-1}$, so the result is $-\dfrac34 x^{-1} + C$.
**Step:** Check: differentiating gives $-\dfrac34\cdot(-1)x^{-2} = \dfrac34 x^{-2}$, which is the integrand.

---

:: id=integral-constant-multiple-19 kp=integral-constant-multiple d=4 section=integral-constant-multiple-sec1
? Find $\displaystyle \int \dfrac{12}{x}\, dx$. Fill in the blank.

**Template:** $\displaystyle \int \dfrac{12}{x}\, dx = \blank{12}\, \ln|x| + C$

**Solution:**
**Step:** The power rule fails for $n = -1$, because $n + 1$ would be $0$. The special rule is $\int \dfrac1x\,dx = \ln|x| + C$. Here $\dfrac{12}{x} = 12\cdot\dfrac1x$, a constant times $\dfrac1x$.
**Step:** The constant multiple rule pulls $12$ out of the integral: $12\int\dfrac1x\,dx$.
**Step:** Apply the special rule: $12\ln|x| + C$. The constant stays in front of the logarithm.
**Step:** Check: $\dfrac{d}{dx}\left(12\ln|x|\right) = \dfrac{12}{x}$, the integrand.

---

:: id=integral-constant-multiple-20 kp=integral-constant-multiple d=4 section=integral-constant-multiple-sec1
? Which of the following equalities are true?

I. $\displaystyle \int 5x^2\, dx = 5\int x^2\, dx$

II. $\displaystyle \int t\cdot e^2\, dt = t\int e^2\, dt$

III. $\displaystyle \int \dfrac{\pi}{2}\, t^3\, dt = \dfrac{\pi}{2}\int t^3\, dt$

1. I only
2. III only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** The constant multiple rule, $\int k f(x)\,dx = k\int f(x)\,dx$, needs $k$ to be a constant. Numbers such as $5$, $\pi$ and $e^2$ are constants. A factor with the variable of integration, such as $t$ here, is not.
**Step:** Statement I: $5$ is a constant, so it can leave the integral. True.
**Step:** Statement II: the factor $e^2$ is a constant, but the factor pulled out is $t$, which depends on the variable of integration. The left side equals $e^2\cdot\dfrac{t^2}{2}$, while the right side is $t\cdot e^2 t = e^2t^2$. False.
**Step:** Statement III: $\dfrac\pi2$ is a number, not a variable, so it is a constant and can leave the integral. True. Only I and III hold.

---

:: id=integral-constant-multiple-21 kp=integral-constant-multiple d=5 section=integral-constant-multiple-sec1
? Find $\displaystyle \int \left(-\dfrac{5}{6}\right) x^{-4}\, dx$. Fill in the blanks.

**Template:** $\displaystyle \int \left(-\dfrac{5}{6}\right) x^{-4}\, dx = \blank{\frac{5}{18}}\, x^{\blank{-3}} + C$

**Solution:**
**Step:** The constant multiple rule pulls $-\dfrac56$ out of the integral, leaving the power $x^{-4}$. The power rule $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$ works for $n = -4$ because $n \ne -1$.
**Step:** The new exponent is $n + 1 = -4 + 1 = -3$, and the divisor is also $-3$. So $\int x^{-4}\,dx = \dfrac{x^{-3}}{-3}$.
**Step:** Multiply by the constant: $-\dfrac56\cdot\dfrac{1}{-3} = \dfrac{5}{18}$, because a negative times a negative is positive. The result is $\dfrac{5}{18}x^{-3} + C$.
**Step:** Check by differentiating: $\dfrac{5}{18}\cdot(-3)x^{-4} = -\dfrac{5}{6}x^{-4}$, the integrand.
**Step:** The common slip is to forget that the divisor is negative and keep a negative coefficient. The derivative check catches it.

---

:: id=integral-constant-multiple-22 kp=integral-constant-multiple d=5 section=integral-constant-multiple-sec1
? Find $\displaystyle \int \left(-\dfrac{7}{2x}\right) dx$. Fill in the blank.

**Template:** $\displaystyle \int \left(-\dfrac{7}{2x}\right) dx = \blank{-\frac{7}{2}}\, \ln|x| + C$

**Solution:**
**Step:** The integrand has $x$ to the power $-1$, because $-\dfrac{7}{2x} = -\dfrac72\cdot\dfrac1x$. The power rule fails for $n = -1$ (it would divide by $0$), so we use $\int\dfrac1x\,dx = \ln|x| + C$.
**Step:** The factor $-\dfrac72$ is a constant, so the constant multiple rule moves it outside: $-\dfrac72\int\dfrac1x\,dx$.
**Step:** Apply the logarithm rule: $-\dfrac72\ln|x| + C$. The coefficient is the constant that was pulled out, unchanged.
**Step:** Check: $\dfrac{d}{dx}\left(-\dfrac72\ln|x|\right) = -\dfrac72\cdot\dfrac1x = -\dfrac{7}{2x}$.
**Step:** Why not $x^0$? Using the power rule here would give $\dfrac{x^0}{0}$, which is undefined, so the rule for $\dfrac1x$ is a separate fact.
