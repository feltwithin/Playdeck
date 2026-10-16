:: id=improper-exponential-integrals-01 kp=improper-exponential-integrals d=1 section=improper-exponential-integrals-sec1
? $\displaystyle\int_{-\infty}^{0} 3e^{x}\,dx = A$. Find $A$.

**Answer:** 3

**Solution:**
**Step:** An unbounded lower limit means $\displaystyle\int_{-\infty}^{0} f\,dx = \lim_{a\to-\infty}\int_a^0 f\,dx$. The antiderivative of $e^{x}$ is $e^{x}$ itself, so that of $3e^{x}$ is $3e^{x}$.
**Step:** Upper minus lower: $\lim_{a\to-\infty}\left(3e^{0} - 3e^{a}\right) = 3 - 3\lim_{a\to-\infty}e^{a}$.
**Step:** $e^{a}\to0$ as $a\to-\infty$ (the curve sinks onto the axis on the left), so $A = 3$.

---

:: id=improper-exponential-integrals-02 kp=improper-exponential-integrals d=1 section=improper-exponential-integrals-sec1
? $\displaystyle\int_{-\infty}^{2} e^{x}\,dx = A$. Give $A$ to 4 decimal places.

**Answer:** 7.3891
**Tolerance:** 0.00005

**Solution:**
**Step:** The lower limit is $-\infty$, so we put a letter there: $\displaystyle\lim_{a\to-\infty}\int_a^2 e^{x}\,dx = \lim_{a\to-\infty}\Big[e^{x}\Big]_a^2$.
**Step:** Upper minus lower gives $\lim_{a\to-\infty}\left(e^{2} - e^{a}\right)$.
**Step:** Since $e^{a}\to0$ as $a\to-\infty$, the value is $e^{2}\approx7.3891$. It is positive, as it must be for a positive integrand.

---

:: id=improper-exponential-integrals-03 kp=improper-exponential-integrals d=2 section=improper-exponential-integrals-sec1
? $\displaystyle\int_{0}^{\infty} e^{-2x}\,dx = A$. Find $A$.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** For an exponent linear in $x$ we use $\displaystyle\int e^{px+q}\,dx = \dfrac1p e^{px+q} + C$. Here $p = -2$, so the antiderivative is $-\dfrac12 e^{-2x}$.
**Step:** The upper limit is unbounded, so the integral is $\displaystyle\lim_{a\to\infty}\left[-\dfrac12 e^{-2x}\right]_0^a = \lim_{a\to\infty}\left(-\dfrac12 e^{-2a} + \dfrac12\right)$.
**Step:** As $a\to\infty$, $-2a\to-\infty$, so $e^{-2a}\to0$ and $A = \dfrac12$.

---

:: id=improper-exponential-integrals-04 kp=improper-exponential-integrals d=2 section=improper-exponential-integrals-sec1
? $\displaystyle\int_{1}^{\infty} e^{-3x}\,dx = A$. Give $A$ to 4 decimal places.

**Answer:** 0.0166
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $\displaystyle\int e^{px+q}\,dx = \dfrac1p e^{px+q} + C$. With $p = -3$ the antiderivative is $-\dfrac13 e^{-3x}$.
**Step:** Put a letter on the unbounded upper end: $\displaystyle\lim_{a\to\infty}\left[-\dfrac13 e^{-3x}\right]_1^a = \lim_{a\to\infty}\left(-\dfrac13 e^{-3a} + \dfrac13 e^{-3}\right)$.
**Step:** $e^{-3a}\to0$ as $a\to\infty$, so $A = \dfrac{e^{-3}}{3}\approx0.0166$. It is small because $e^{-3x}$ is already tiny at the lower limit $x=1$.

---

:: id=improper-exponential-integrals-05 kp=improper-exponential-integrals d=2 section=improper-exponential-integrals-sec1
? $\displaystyle\int_{-2}^{\infty} 4e^{-x}\,dx = A$. Give $A$ to 4 decimal places.

**Answer:** 29.5562
**Tolerance:** 0.00005

**Solution:**
**Step:** With $p = -1$ the antiderivative of $e^{-x}$ is $-e^{-x}$, so that of $4e^{-x}$ is $-4e^{-x}$. The upper limit is unbounded, so we use $\displaystyle\lim_{a\to\infty}\Big[-4e^{-x}\Big]_{-2}^a$.
**Step:** Upper minus lower: $\lim_{a\to\infty}\left(-4e^{-a} + 4e^{2}\right)$, because $-e^{-(-2)} = -e^{2}$ is subtracted.
**Step:** $e^{-a}\to0$ as $a\to\infty$, so $A = 4e^{2}\approx29.5562$.

---

:: id=improper-exponential-integrals-06 kp=improper-exponential-integrals d=3 section=improper-exponential-integrals-sec1
? $\displaystyle\int_{-\infty}^{1} e^{2x+1}\,dx = A$. Give $A$ to 4 decimal places.

**Answer:** 10.0428
**Tolerance:** 0.00005

**Solution:**
**Step:** The rule is $\displaystyle\int e^{px+q}\,dx = \dfrac1p e^{px+q} + C$. Here $p = 2$ and $q = 1$, so the antiderivative is $\dfrac12 e^{2x+1}$.
**Step:** The lower limit is unbounded: $\displaystyle\lim_{a\to-\infty}\left[\dfrac12 e^{2x+1}\right]_a^1 = \lim_{a\to-\infty}\left(\dfrac12 e^{3} - \dfrac12 e^{2a+1}\right)$.
**Step:** As $a\to-\infty$, $2a+1\to-\infty$, so $e^{2a+1}\to0$. That leaves $\dfrac{e^{3}}{2}$.
**Step:** Numerically $e^{3}\approx20.0855$, so $A\approx10.0428$. Check: the integrand is positive, so the result must be positive.

---

:: id=improper-exponential-integrals-07 kp=improper-exponential-integrals d=3 section=improper-exponential-integrals-sec1
? $\displaystyle\int_{0}^{\infty} 6e^{-3x-1}\,dx = A$. Give $A$ to 4 decimal places.

**Answer:** 0.7358
**Tolerance:** 0.00005

**Solution:**
**Step:** Use $\displaystyle\int e^{px+q}\,dx = \dfrac1p e^{px+q} + C$ with $p = -3$ and $q = -1$. The antiderivative of $6e^{-3x-1}$ is $6\cdot\dfrac{1}{-3}e^{-3x-1} = -2e^{-3x-1}$.
**Step:** The upper limit is unbounded, so $\displaystyle\lim_{a\to\infty}\Big[-2e^{-3x-1}\Big]_0^a = \lim_{a\to\infty}\left(-2e^{-3a-1} + 2e^{-1}\right)$.
**Step:** $-3a-1\to-\infty$, so $e^{-3a-1}\to0$ and the value is $2e^{-1} = \dfrac2e$.
**Step:** $\dfrac2e\approx0.7358$. A positive integrand with a rapidly decaying tail gives a modest positive area, so this is reasonable.

---

:: id=improper-exponential-integrals-08 kp=improper-exponential-integrals d=4 section=improper-exponential-integrals-sec1
? $\displaystyle\int_{2}^{\infty} e^{\,1-x/2}\,dx = A$. Find $A$.

**Answer:** 2

**Solution:**
**Step:** Write the exponent as $-\dfrac12x + 1$, so $p = -\dfrac12$ and $q = 1$. The rule $\displaystyle\int e^{px+q}\,dx = \dfrac1p e^{px+q} + C$ gives the antiderivative $-2e^{\,1-x/2}$, since $\dfrac1p = -2$.
**Step:** The upper limit is unbounded: $\displaystyle\lim_{a\to\infty}\Big[-2e^{\,1-x/2}\Big]_2^a = \lim_{a\to\infty}\left(-2e^{\,1-a/2} + 2e^{\,1-1}\right)$.
**Step:** At $x = 2$ the exponent is $1 - 1 = 0$, so the lower term is $2e^{0} = 2$. As $a\to\infty$, $1 - a/2\to-\infty$, so the first term goes to $0$.
**Step:** So $A = 2$. Note how the lower limit was chosen to make the exponent vanish; always evaluate the exponent at the limit before simplifying.

---

:: id=improper-exponential-integrals-09 kp=improper-exponential-integrals d=3 section=improper-exponential-integrals-sec1
? The function $f(x) = k\,e^{-4x}$ for $x\ge0$ has $\displaystyle\int_{0}^{\infty} f(x)\,dx = 1$. Find $k$.

**Answer:** 4

**Solution:**
**Step:** We first need the integral in terms of $k$. The constant $k$ factors out, and the antiderivative of $e^{-4x}$ is $-\dfrac14e^{-4x}$ (using $\int e^{px}\,dx = \dfrac1pe^{px}$ with $p=-4$).
**Step:** The upper limit is unbounded, so $\displaystyle k\lim_{a\to\infty}\left[-\dfrac14e^{-4x}\right]_0^a = k\lim_{a\to\infty}\left(-\dfrac14e^{-4a} + \dfrac14\right)$.
**Step:** The first term goes to $0$, so the integral equals $\dfrac{k}{4}$.
**Step:** The integral must equal $1$, so $\dfrac k4 = 1$ and $k = 4$. This is the exponential density $\lambda e^{-\lambda x}$ with $\lambda = 4$, which always integrates to $1$.

---

:: id=improper-exponential-integrals-10 kp=improper-exponential-integrals d=4 section=improper-exponential-integrals-sec1
? $\displaystyle\int_{a}^{\infty} e^{-2x}\,dx = \dfrac{e^{-8}}{2}$. Find $a$.

**Answer:** 4

**Solution:**
**Step:** We evaluate the integral in terms of $a$ first. The antiderivative of $e^{-2x}$ is $-\dfrac12e^{-2x}$, since $\int e^{px}\,dx = \dfrac1pe^{px}$ with $p=-2$.
**Step:** The upper limit is unbounded, so $\displaystyle\lim_{b\to\infty}\left[-\dfrac12e^{-2x}\right]_a^b = \lim_{b\to\infty}\left(-\dfrac12e^{-2b} + \dfrac12e^{-2a}\right) = \dfrac12e^{-2a}$.
**Step:** Set this equal to the given value: $\dfrac12e^{-2a} = \dfrac12e^{-8}$, so $e^{-2a} = e^{-8}$.
**Step:** The exponential is one-to-one, so the exponents match: $-2a = -8$ and $a = 4$. Check: at $x=4$ the integrand is $e^{-8}$, a tiny tail area, consistent with $\tfrac12e^{-8}$.

---

:: id=improper-exponential-integrals-11 kp=improper-exponential-integrals d=1 section=improper-exponential-integrals-sec2
? $\displaystyle\int_{-\infty}^{0} 3^{x}\,dx = A$. Give $A$ to 4 decimal places.

**Answer:** 0.9102
**Tolerance:** 0.00005

**Solution:**
**Step:** For another base, $\displaystyle\int b^{px+q}\,dx = \dfrac{1}{p\ln b}\,b^{px+q} + C$. With $b = 3$ and $p = 1$ the antiderivative is $\dfrac{3^{x}}{\ln 3}$.
**Step:** The lower limit is unbounded, so $\displaystyle\lim_{a\to-\infty}\left[\dfrac{3^{x}}{\ln3}\right]_a^0 = \lim_{a\to-\infty}\dfrac{1 - 3^{a}}{\ln 3}$.
**Step:** $3^{a}\to0$ as $a\to-\infty$ (the base is above $1$), so $A = \dfrac1{\ln 3}\approx0.9102$.

---

:: id=improper-exponential-integrals-12 kp=improper-exponential-integrals d=1 section=improper-exponential-integrals-sec2
? $\displaystyle\int_{-\infty}^{0} 5^{x}\,dx = A$. Give $A$ to 4 decimal places.

**Answer:** 0.6213
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $\displaystyle\int b^{px+q}\,dx = \dfrac{1}{p\ln b}\,b^{px+q} + C$. With $b=5$ and $p=1$ the antiderivative is $\dfrac{5^{x}}{\ln 5}$.
**Step:** With the unbounded lower end, $\displaystyle\lim_{a\to-\infty}\left(\dfrac{5^{0}}{\ln5} - \dfrac{5^{a}}{\ln5}\right)$.
**Step:** $5^{a}\to0$ as $a\to-\infty$, so $A = \dfrac{1}{\ln5}\approx0.6213$.

---

:: id=improper-exponential-integrals-13 kp=improper-exponential-integrals d=2 section=improper-exponential-integrals-sec2
? $\displaystyle\int_{-\infty}^{0} 2^{x/3}\,dx = A$. Give $A$ to 4 decimal places.

**Answer:** 4.3281
**Tolerance:** 0.00005

**Solution:**
**Step:** The exponent is $\dfrac13x$, so $p = \dfrac13$ and the rule $\dfrac{1}{p\ln b}b^{px}$ gives the antiderivative $\dfrac{3}{\ln 2}\,2^{x/3}$.
**Step:** The lower limit is unbounded: $\displaystyle\lim_{a\to-\infty}\dfrac{3}{\ln2}\left(2^{0} - 2^{a/3}\right)$.
**Step:** As $a\to-\infty$, $a/3\to-\infty$ and $2^{a/3}\to0$, so $A = \dfrac{3}{\ln2}\approx4.3281$.

---

:: id=improper-exponential-integrals-14 kp=improper-exponential-integrals d=2 section=improper-exponential-integrals-sec2
? $\displaystyle\int_{-\infty}^{0} 4\cdot3^{2x}\,dx = A$. Give $A$ to 4 decimal places.

**Answer:** 1.8205
**Tolerance:** 0.00005

**Solution:**
**Step:** The constant $4$ factors out. For $3^{2x}$ we have $b=3$ and $p=2$, so the rule $\dfrac{1}{p\ln b}b^{px}$ gives the antiderivative $\dfrac{3^{2x}}{2\ln3}$.
**Step:** With the lower limit unbounded: $\displaystyle4\lim_{a\to-\infty}\dfrac{3^{0} - 3^{2a}}{2\ln3}$.
**Step:** $3^{2a}\to0$ as $a\to-\infty$, so $A = \dfrac{4}{2\ln3} = \dfrac{2}{\ln3}\approx1.8205$.

---

:: id=improper-exponential-integrals-15 kp=improper-exponential-integrals d=2 section=improper-exponential-integrals-sec2
? $\displaystyle\int_{0}^{\infty}\left(\dfrac12\right)^{x}dx = A$. Give $A$ to 4 decimal places.

**Answer:** 1.4427
**Tolerance:** 0.00005

**Solution:**
**Step:** The base $\tfrac12$ is below $1$, so $\left(\tfrac12\right)^{x}\to0$ as $x\to\infty$: the area is finite on the right. The rule $\dfrac{1}{p\ln b}b^{px}$ with $b=\tfrac12$ and $p=1$ gives the antiderivative $\dfrac{(1/2)^{x}}{\ln(1/2)} = -\dfrac{(1/2)^{x}}{\ln2}$.
**Step:** The upper limit is unbounded: $\displaystyle\lim_{a\to\infty}\left(-\dfrac{(1/2)^{a}}{\ln2} + \dfrac{1}{\ln2}\right)$.
**Step:** $(1/2)^{a}\to0$, so $A = \dfrac{1}{\ln2}\approx1.4427$.

---

:: id=improper-exponential-integrals-16 kp=improper-exponential-integrals d=3 section=improper-exponential-integrals-sec2
? $\displaystyle\int_{-\infty}^{1} 2^{2x+1}\,dx = A$. Give $A$ to 4 decimal places.

**Answer:** 5.7708
**Tolerance:** 0.00005

**Solution:**
**Step:** Here $b=2$, $p=2$ and $q=1$, so $\displaystyle\int b^{px+q}\,dx = \dfrac{1}{p\ln b}b^{px+q}$ gives the antiderivative $\dfrac{2^{2x+1}}{2\ln2}$.
**Step:** The lower limit is unbounded: $\displaystyle\lim_{a\to-\infty}\left[\dfrac{2^{2x+1}}{2\ln2}\right]_a^1 = \lim_{a\to-\infty}\dfrac{2^{3} - 2^{2a+1}}{2\ln2}$.
**Step:** The upper end has exponent $2\cdot1+1 = 3$, so $2^{3}=8$. As $a\to-\infty$, $2^{2a+1}\to0$.
**Step:** So $A = \dfrac{8}{2\ln2} = \dfrac{4}{\ln2}\approx5.7708$.

---

:: id=improper-exponential-integrals-17 kp=improper-exponential-integrals d=3 section=improper-exponential-integrals-sec2
? $\displaystyle\int_{1}^{\infty} 5\cdot3^{-x}\,dx = A$. Give $A$ to 4 decimal places.

**Answer:** 1.5171
**Tolerance:** 0.00005

**Solution:**
**Step:** With $b=3$ and $p=-1$ the antiderivative of $3^{-x}$ is $\dfrac{3^{-x}}{-\ln3}$. The constant $5$ factors out.
**Step:** The upper limit is unbounded: $\displaystyle5\lim_{a\to\infty}\left[-\dfrac{3^{-x}}{\ln3}\right]_1^a = 5\lim_{a\to\infty}\left(-\dfrac{3^{-a}}{\ln3} + \dfrac{3^{-1}}{\ln3}\right)$.
**Step:** $3^{-a}\to0$ as $a\to\infty$, so the value is $\dfrac{5}{3\ln3}$.
**Step:** Numerically $\dfrac{5}{3\ln3}\approx1.5171$. The integrand is positive, so a positive result is right.

---

:: id=improper-exponential-integrals-18 kp=improper-exponential-integrals d=4 section=improper-exponential-integrals-sec2
? $\displaystyle\int_{-\infty}^{-1} 6\cdot2^{3x+3}\,dx = A$. Give $A$ to 4 decimal places.

**Answer:** 2.8854
**Tolerance:** 0.00005

**Solution:**
**Step:** For $b^{px+q}$ the antiderivative is $\dfrac{1}{p\ln b}b^{px+q}$. Here $b=2$, $p=3$, $q=3$, so $6\cdot2^{3x+3}$ has antiderivative $\dfrac{6}{3\ln2}2^{3x+3} = \dfrac{2}{\ln2}2^{3x+3}$.
**Step:** The lower limit is unbounded: $\displaystyle\lim_{a\to-\infty}\dfrac{2}{\ln2}\left[2^{3x+3}\right]_a^{-1}$.
**Step:** At $x=-1$ the exponent is $3(-1)+3 = 0$, so the upper term is $2^{0}=1$. As $a\to-\infty$, $2^{3a+3}\to0$.
**Step:** So $A = \dfrac{2}{\ln2}\approx2.8854$. A negative upper limit is not a problem: only the exponent at that limit matters, and here it happens to be $0$.

---

:: id=improper-exponential-integrals-19 kp=improper-exponential-integrals d=2 section=improper-exponential-integrals-sec3
? $\displaystyle\int_{0}^{\infty} x\,e^{-x^{2}}\,dx = A$. Find $A$.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** The exponent is $-x^{2}$ and $x$ is a multiple of its derivative, so substitute $u = x^{2}$. Then $du = 2x\,dx$, so $x\,dx = \dfrac12\,du$.
**Step:** Convert the limits: $x=0$ gives $u=0$ and $x\to\infty$ gives $u\to\infty$. The integral becomes $\dfrac12\displaystyle\int_0^\infty e^{-u}\,du$.
**Step:** Put a letter on the upper end: $\dfrac12\displaystyle\lim_{a\to\infty}\Big[-e^{-u}\Big]_0^a = \dfrac12\lim_{a\to\infty}\left(1 - e^{-a}\right)$.
**Step:** $e^{-a}\to0$, so $A = \dfrac12\cdot1 = \dfrac12$.

---

:: id=improper-exponential-integrals-20 kp=improper-exponential-integrals d=2 section=improper-exponential-integrals-sec3
? $\displaystyle\int_{0}^{\infty} \dfrac{e^{-\sqrt{x}}}{\sqrt{x}}\,dx = A$. Find $A$.

**Answer:** 2

**Solution:**
**Step:** The exponent is $-\sqrt x$ and $\dfrac{1}{\sqrt x}$ is a multiple of the derivative of $\sqrt x$, so let $u = \sqrt x$. Then $du = \dfrac{1}{2\sqrt x}\,dx$, so $\dfrac{dx}{\sqrt x} = 2\,du$.
**Step:** Convert the limits: $x=0$ gives $u=0$, and $x\to\infty$ gives $u\to\infty$. The integral is $2\displaystyle\int_0^\infty e^{-u}\,du$.
**Step:** With a letter on the upper end, $2\displaystyle\lim_{a\to\infty}\Big[-e^{-u}\Big]_0^a = 2\lim_{a\to\infty}\left(1 - e^{-a}\right)$.
**Step:** $e^{-a}\to0$, so $A = 2$.

---

:: id=improper-exponential-integrals-21 kp=improper-exponential-integrals d=2 section=improper-exponential-integrals-sec3
? $\displaystyle\int_{-\infty}^{0} x^{2}\,e^{x^{3}}\,dx = A$. Find $A$.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** The exponent is $x^{3}$ and $x^{2}$ is a multiple of its derivative, so let $u=x^{3}$. Then $du = 3x^{2}\,dx$, so $x^{2}\,dx = \dfrac13\,du$.
**Step:** Convert the limits: $x\to-\infty$ gives $u\to-\infty$ (a cube keeps the sign), and $x=0$ gives $u=0$. The integral is $\dfrac13\displaystyle\int_{-\infty}^{0}e^{u}\,du$.
**Step:** With a letter on the lower end, $\dfrac13\displaystyle\lim_{a\to-\infty}\Big[e^{u}\Big]_a^0 = \dfrac13\lim_{a\to-\infty}\left(1 - e^{a}\right)$.
**Step:** $e^{a}\to0$ as $a\to-\infty$, so $A=\dfrac13$.

---

:: id=improper-exponential-integrals-22 kp=improper-exponential-integrals d=4 section=improper-exponential-integrals-sec3
? $\displaystyle\int_{1}^{\infty} x^{2}\,e^{-x^{3}}\,dx = A$. Give $A$ to 4 decimal places.

**Answer:** 0.1226
**Tolerance:** 0.00005

**Solution:**
**Step:** The exponent is $-x^{3}$ and $x^{2}$ matches its derivative up to a constant, so let $u = x^{3}$. Then $x^{2}\,dx = \dfrac13\,du$.
**Step:** Convert the limits: $x=1$ gives $u=1$, and $x\to\infty$ gives $u\to\infty$.
**Step:** The integral is $\dfrac13\displaystyle\int_1^\infty e^{-u}\,du = \dfrac13\lim_{a\to\infty}\Big[-e^{-u}\Big]_1^a = \dfrac13\lim_{a\to\infty}\left(-e^{-a} + e^{-1}\right)$.
**Step:** $e^{-a}\to0$, so $A = \dfrac{1}{3e}\approx0.1226$. Check: the lower limit is $u=1$, not $0$, which is why the answer is far below $\tfrac13$.

---

:: id=improper-exponential-integrals-23 kp=improper-exponential-integrals d=3 section=improper-exponential-integrals-sec3
? $\displaystyle\int_{0}^{\infty} x\cdot2^{-x^{2}}\,dx = A$. Give $A$ to 4 decimal places.

**Answer:** 0.7213
**Tolerance:** 0.00005

**Solution:**
**Step:** The exponent is $-x^{2}$ and $x$ matches its derivative up to a constant, so let $u = x^{2}$. Then $x\,dx = \dfrac12\,du$, and the limits convert as $x=0\to u=0$ and $x\to\infty\to u\to\infty$.
**Step:** The integral is $\dfrac12\displaystyle\int_0^\infty 2^{-u}\,du$. With $b=2$ and $p=-1$, the antiderivative of $2^{-u}$ is $-\dfrac{2^{-u}}{\ln2}$.
**Step:** With a letter on the upper end: $\dfrac12\lim_{a\to\infty}\left(-\dfrac{2^{-a}}{\ln2} + \dfrac{1}{\ln2}\right)$. The first term goes to $0$.
**Step:** So $A = \dfrac{1}{2\ln2}\approx0.7213$.

---

:: id=improper-exponential-integrals-24 kp=improper-exponential-integrals d=4 section=improper-exponential-integrals-sec3
? $\displaystyle\int_{0}^{\infty} \dfrac{e^{-\sqrt{5x}}}{\sqrt{x}}\,dx = A$. Give $A$ to 4 decimal places.

**Answer:** 0.8944
**Tolerance:** 0.00005

**Solution:**
**Step:** The exponent is $-\sqrt{5x}$, so let $u = \sqrt{5x}$. Then $du = \dfrac{5}{2\sqrt{5x}}\,dx = \dfrac{\sqrt5}{2\sqrt x}\,dx$, because $\sqrt{5x} = \sqrt5\sqrt x$.
**Step:** Solving for what appears in the integral gives $\dfrac{dx}{\sqrt x} = \dfrac{2}{\sqrt5}\,du$. The limits convert as $x=0\to u=0$ and $x\to\infty\to u\to\infty$.
**Step:** The integral is $\dfrac{2}{\sqrt5}\displaystyle\int_0^\infty e^{-u}\,du = \dfrac{2}{\sqrt5}\lim_{a\to\infty}\left(1 - e^{-a}\right) = \dfrac{2}{\sqrt5}$.
**Step:** So $A = \dfrac{2}{\sqrt5}\approx0.8944$.

---

:: id=improper-exponential-integrals-25 kp=improper-exponential-integrals d=4 section=improper-exponential-integrals-sec3
? $\displaystyle\int_{4}^{\infty} \dfrac{e^{-\sqrt{x}}}{\sqrt{x}}\,dx = A$. Give $A$ to 4 decimal places.

**Answer:** 0.2707
**Tolerance:** 0.00005

**Solution:**
**Step:** The exponent is $-\sqrt x$, so let $u=\sqrt x$. Then $\dfrac{dx}{\sqrt x} = 2\,du$.
**Step:** Convert the limits carefully: $x=4$ gives $u=\sqrt4=2$, not $4$, and $x\to\infty$ gives $u\to\infty$. The integral is $2\displaystyle\int_2^\infty e^{-u}\,du$.
**Step:** With a letter on the upper end: $2\displaystyle\lim_{a\to\infty}\Big[-e^{-u}\Big]_2^a = 2\lim_{a\to\infty}\left(-e^{-a} + e^{-2}\right)$.
**Step:** $e^{-a}\to0$, so $A = 2e^{-2}\approx0.2707$. Check: this is smaller than the answer $2$ for the same integrand starting at $0$, as it should be, since we have thrown away the part of the area between $0$ and $4$.
