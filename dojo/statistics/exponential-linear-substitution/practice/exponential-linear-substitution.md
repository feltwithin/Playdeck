:: id=exponential-linear-substitution-01 kp=exponential-linear-substitution d=1 section=exponential-linear-substitution-sec1
? To find $\displaystyle\int e^{4x}\,dx$ we substitute $u = 4x$. Then $dx = A\,du$. Find $A$.

**Answer:** \frac{1}{4}

**Solution:**
**Step:** A substitution renames the exponent as $u$ and then replaces $dx$ using the derivative of $u$. Here $u = 4x$, so $\dfrac{du}{dx} = 4$.
**Step:** Solving for $dx$ means dividing by $4$: $dx = \dfrac14\,du$, so $A = \dfrac14$.
**Step:** Then $\int e^{4x}\,dx = \dfrac14\int e^{u}\,du = \dfrac14\,e^{4x} + C$. The factor $\tfrac14$ is what the chain rule's $4$ will cancel when we check.

---

:: id=exponential-linear-substitution-02 kp=exponential-linear-substitution d=1 section=exponential-linear-substitution-sec1
? $\displaystyle\int e^{5x}\,dx = A\,e^{5x} + C$. Find $A$.

**Answer:** \frac{1}{5}

**Solution:**
**Step:** For a linear exponent $px + q$, the rule is

$$\int e^{px+q}\,dx = \dfrac1p\,e^{px+q} + C,$$

which comes from $u = px + q$ and $dx = \dfrac1p\,du$. Here $p = 5$ and $q = 0$.
**Step:** So $\int e^{5x}\,dx = \dfrac15\,e^{5x} + C$ and $A = \dfrac15$.
**Step:** Check: $\dfrac{d}{dx}\left(\dfrac15\,e^{5x}\right) = \dfrac15\cdot e^{5x}\cdot 5 = e^{5x}$.

---

:: id=exponential-linear-substitution-03 kp=exponential-linear-substitution d=1 section=exponential-linear-substitution-sec1
? $\displaystyle\int e^{-2x}\,dx = A\,e^{-2x} + C$. Find $A$.

**Answer:** -\frac{1}{2}

**Solution:**
**Step:** Recall $\int e^{px+q}\,dx = \dfrac1p\,e^{px+q} + C$: we divide by the coefficient of $x$, including its sign. Here $p = -2$.
**Step:** Let $u = -2x$. Then $\dfrac{du}{dx} = -2$, so $dx = -\dfrac12\,du$ and $\int e^{-2x}\,dx = -\dfrac12\,e^{-2x} + C$. So $A = -\dfrac12$.
**Step:** Check: $-\dfrac12\cdot e^{-2x}\cdot(-2) = e^{-2x}$.

---

:: id=exponential-linear-substitution-04 kp=exponential-linear-substitution d=2 section=exponential-linear-substitution-sec1
? $\displaystyle\int 6\,e^{3x}\,dx = A\,e^{3x} + C$. Find $A$.

**Answer:** 2

**Solution:**
**Step:** Recall $\int e^{px+q}\,dx = \dfrac1p\,e^{px+q} + C$. The constant $6$ stays in front of the integral, and here $p = 3$.
**Step:** So $\int 6\,e^{3x}\,dx = 6\cdot\dfrac13\,e^{3x} + C = 2\,e^{3x} + C$, and $A = 2$.
**Step:** Check: $2\cdot e^{3x}\cdot 3 = 6\,e^{3x}$, the integrand.

---

:: id=exponential-linear-substitution-05 kp=exponential-linear-substitution d=2 section=exponential-linear-substitution-sec1
? $\displaystyle\int e^{2x+7}\,dx = A\,e^{2x+7} + C$. Find $A$.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** Recall $\int e^{px+q}\,dx = \dfrac1p\,e^{px+q} + C$. Here the exponent is $2x + 7$, so $p = 2$ and $q = 7$.
**Step:** The number $q$ only shifts the exponent. It is not in the factor, because $\dfrac{du}{dx} = 2$ for $u = 2x + 7$. So $A = \dfrac12$.
**Step:** Check: $\dfrac12\cdot e^{2x+7}\cdot 2 = e^{2x+7}$.

---

:: id=exponential-linear-substitution-06 kp=exponential-linear-substitution d=3 section=exponential-linear-substitution-sec1
? $\displaystyle\int 8\,e^{-4x}\,dx = A\,e^{-4x} + C$. Find $A$.

**Answer:** -2

**Solution:**
**Step:** Recall $\int e^{px+q}\,dx = \dfrac1p\,e^{px+q} + C$. The constant $8$ stays out front and here $p = -4$.
**Step:** Let $u = -4x$, so $\dfrac{du}{dx} = -4$ and $dx = -\dfrac14\,du$.
**Step:** Then $\int 8\,e^{-4x}\,dx = 8\cdot\left(-\dfrac14\right)e^{-4x} + C = -2\,e^{-4x} + C$.
**Step:** So $A = -2$. Check: $-2\cdot e^{-4x}\cdot(-4) = 8\,e^{-4x}$.

---

:: id=exponential-linear-substitution-07 kp=exponential-linear-substitution d=3 section=exponential-linear-substitution-sec1
? $\displaystyle\int e^{1-5x}\,dx = A\,e^{1-5x} + C$. Find $A$.

**Answer:** -\frac{1}{5}

**Solution:**
**Step:** Recall $\int e^{px+q}\,dx = \dfrac1p\,e^{px+q} + C$. Write the exponent as $px + q$: $1 - 5x = -5x + 1$, so $p = -5$ and $q = 1$.
**Step:** Let $u = 1 - 5x$. Then $\dfrac{du}{dx} = -5$ and $dx = -\dfrac15\,du$.
**Step:** Substituting, $\int e^{1-5x}\,dx = -\dfrac15\,e^{1-5x} + C$ and $A = -\dfrac15$.
**Step:** Check: $-\dfrac15\cdot e^{1-5x}\cdot(-5) = e^{1-5x}$.

---

:: id=exponential-linear-substitution-08 kp=exponential-linear-substitution d=3 section=exponential-linear-substitution-sec1
? $\displaystyle\int 9\,e^{4-3x}\,dx = A\,e^{4-3x} + C$. Find $A$.

**Answer:** -3

**Solution:**
**Step:** Recall $\int e^{px+q}\,dx = \dfrac1p\,e^{px+q} + C$. In $4 - 3x$ the coefficient of $x$ is $p = -3$.
**Step:** Let $u = 4 - 3x$, so $\dfrac{du}{dx} = -3$ and $dx = -\dfrac13\,du$.
**Step:** The constant $9$ stays in front, and $9\cdot\left(-\dfrac13\right) = -3$.
**Step:** So $\int 9\,e^{4-3x}\,dx = -3\,e^{4-3x} + C$ and $A = -3$. Check: $-3\cdot e^{4-3x}\cdot(-3) = 9\,e^{4-3x}$.

---

:: id=exponential-linear-substitution-09 kp=exponential-linear-substitution d=3 section=exponential-linear-substitution-sec1
? $\displaystyle\int 3\,e^{x/4}\,dx = A\,e^{x/4} + C$. Find $A$.

**Answer:** 12

**Solution:**
**Step:** Recall $\int e^{px+q}\,dx = \dfrac1p\,e^{px+q} + C$. Write $\dfrac{x}{4} = \dfrac14\,x$, so the coefficient of $x$ is $p = \dfrac14$.
**Step:** Let $u = \dfrac x4$, so $\dfrac{du}{dx} = \dfrac14$.
**Step:** Dividing by $\dfrac14$ multiplies by $4$, so $dx = 4\,du$.
**Step:** Then $\int 3\,e^{x/4}\,dx = 3\cdot 4\,e^{x/4} + C = 12\,e^{x/4} + C$ and $A = 12$. Check: $12\cdot e^{x/4}\cdot\dfrac14 = 3\,e^{x/4}$.

---

:: id=exponential-linear-substitution-10 kp=exponential-linear-substitution d=2 section=exponential-linear-substitution-sec1
? $\displaystyle\int e^{-x}\,dx = A\,e^{-x} + C$. Find $A$.

**Answer:** -1

**Solution:**
**Step:** Recall $\int e^{px+q}\,dx = \dfrac1p\,e^{px+q} + C$. The exponent $-x$ is $-1\cdot x$, so $p = -1$.
**Step:** Let $u = -x$, so $dx = -du$ and $\int e^{-x}\,dx = -\int e^{u}\,du = -e^{-x} + C$. So $A = -1$.
**Step:** Check: $\dfrac{d}{dx}\left(-e^{-x}\right) = -e^{-x}\cdot(-1) = e^{-x}$.

---

:: id=exponential-linear-substitution-11 kp=exponential-linear-substitution d=4 section=exponential-linear-substitution-sec1
? $\displaystyle\int 4\,e^{-2x/3}\,dx = A\,e^{-2x/3} + C$. Find $A$.

**Answer:** -6

**Solution:**
**Step:** Recall $\int e^{px+q}\,dx = \dfrac1p\,e^{px+q} + C$. Write $-\dfrac{2x}{3} = -\dfrac23\,x$, so $p = -\dfrac23$.
**Step:** Let $u = -\dfrac{2x}{3}$. Then $\dfrac{du}{dx} = -\dfrac23$ and $dx = -\dfrac32\,du$.
**Step:** The constant $4$ stays in front: $4\cdot\left(-\dfrac32\right) = -6$, so $\int 4\,e^{-2x/3}\,dx = -6\,e^{-2x/3} + C$ and $A = -6$.
**Step:** Check: $-6\cdot e^{-2x/3}\cdot\left(-\dfrac23\right) = 4\,e^{-2x/3}$.

---

:: id=exponential-linear-substitution-12 kp=exponential-linear-substitution d=4 section=exponential-linear-substitution-sec1
? A function $F$ has $F'(x) = 6\,e^{2x}$ and $F(0) = 5$. Write $F(x) = A\,e^{2x} + C$. Find $A$ and $C$.

**Input:** $A$:
**Answer:** 3
**Input:** $C$:
**Answer:** 2

**Solution:**
**Step:** $F$ is an antiderivative of $F'$, so $F(x) = \int 6\,e^{2x}\,dx$. Recall $\int e^{px+q}\,dx = \dfrac1p\,e^{px+q} + C$ with $p = 2$.
**Step:** The constant $6$ stays in front: $F(x) = 6\cdot\dfrac12\,e^{2x} + C = 3\,e^{2x} + C$, so $A = 3$.
**Step:** Use $F(0) = 5$. Since $e^0 = 1$, we get $F(0) = 3 + C$, and $3 + C = 5$ gives $C = 2$.
**Step:** Check: $F(x) = 3e^{2x} + 2$ has $F'(x) = 6e^{2x}$ and $F(0) = 5$.

---

:: id=exponential-linear-substitution-13 kp=exponential-linear-substitution d=5 section=exponential-linear-substitution-sec1
? A function $F$ has $F'(x) = 12\,e^{3-4x}$ and $F\!\left(\dfrac34\right) = 10$. Write $F(x) = A\,e^{3-4x} + C$. Find $A$ and $C$.

**Input:** $A$:
**Answer:** -3
**Input:** $C$:
**Answer:** 13

**Solution:**
**Step:** $F(x) = \int 12\,e^{3-4x}\,dx$. Recall $\int e^{px+q}\,dx = \dfrac1p\,e^{px+q} + C$; here $p = -4$ because the exponent is $-4x + 3$.
**Step:** The constant $12$ stays in front: $F(x) = 12\cdot\left(-\dfrac14\right)e^{3-4x} + C = -3\,e^{3-4x} + C$, so $A = -3$.
**Step:** At $x = \dfrac34$ the exponent is $3 - 4\cdot\dfrac34 = 0$, so $e^{3-4x} = e^0 = 1$.
**Step:** Then $F\!\left(\dfrac34\right) = -3\cdot 1 + C = -3 + C$.
**Step:** Setting $-3 + C = 10$ gives $C = 13$. Check: $F(x) = -3e^{3-4x} + 13$ has $F'(x) = -3\cdot e^{3-4x}\cdot(-4) = 12\,e^{3-4x}$.

---

:: id=exponential-linear-substitution-14 kp=exponential-linear-substitution d=1 section=exponential-linear-substitution-sec2
? $\displaystyle\int 2^{3x}\,dx = \dfrac{2^{3x}}{A\ln 2} + C$. Find $A$.

**Answer:** 3

**Solution:**
**Step:** For a base $a$ and a linear exponent $px + q$, the rule is

$$\int a^{px+q}\,dx = \dfrac{a^{px+q}}{p\,\ln a} + C.$$

It combines $dx = \dfrac1p\,du$ with $\int a^u\,du = \dfrac{a^u}{\ln a} + C$. Here $a = 2$ and $p = 3$.
**Step:** So $\int 2^{3x}\,dx = \dfrac{2^{3x}}{3\ln 2} + C$ and $A = 3$.
**Step:** Check: differentiating $2^{3x}$ gives $2^{3x}\cdot\ln 2\cdot 3$, which the denominator $3\ln 2$ cancels.

---

:: id=exponential-linear-substitution-15 kp=exponential-linear-substitution d=1 section=exponential-linear-substitution-sec2
? $\displaystyle\int 5^{2x}\,dx = \dfrac{5^{2x}}{A\ln 5} + C$. Find $A$.

**Answer:** 2

**Solution:**
**Step:** Recall $\int a^{px+q}\,dx = \dfrac{a^{px+q}}{p\,\ln a} + C$, from $u = px + q$ and $dx = \dfrac1p\,du$. Here $a = 5$ and $p = 2$.
**Step:** So $\int 5^{2x}\,dx = \dfrac{5^{2x}}{2\ln 5} + C$ and $A = 2$.
**Step:** The $\ln 5$ comes from the base and the $2$ from the exponent's coefficient. They multiply in the denominator.

---

:: id=exponential-linear-substitution-16 kp=exponential-linear-substitution d=2 section=exponential-linear-substitution-sec2
? $\displaystyle\int 3^{-x}\,dx = A\cdot\dfrac{3^{-x}}{\ln 3} + C$. Find $A$.

**Answer:** -1

**Solution:**
**Step:** Recall $\int a^{px+q}\,dx = \dfrac{a^{px+q}}{p\,\ln a} + C$. The exponent $-x$ has coefficient $p = -1$, and $a = 3$.
**Step:** So the factor in front is $\dfrac1p = -1$: $\int 3^{-x}\,dx = -\dfrac{3^{-x}}{\ln 3} + C$ and $A = -1$.
**Step:** Check: $\dfrac{d}{dx}\left(-\dfrac{3^{-x}}{\ln 3}\right) = -\dfrac{3^{-x}\cdot\ln 3\cdot(-1)}{\ln 3} = 3^{-x}$.

---

:: id=exponential-linear-substitution-17 kp=exponential-linear-substitution d=2 section=exponential-linear-substitution-sec2
? $\displaystyle\int 4^{5x-2}\,dx = \dfrac{4^{5x-2}}{A\ln 4} + C$. Find $A$.

**Answer:** 5

**Solution:**
**Step:** Recall $\int a^{px+q}\,dx = \dfrac{a^{px+q}}{p\,\ln a} + C$. In $5x - 2$ the coefficient of $x$ is $p = 5$, and the base is $a = 4$.
**Step:** Let $u = 5x - 2$, so $dx = \dfrac15\,du$ and $\int 4^{u}\cdot\dfrac15\,du = \dfrac{4^{u}}{5\ln 4} + C$. So $A = 5$.
**Step:** The $-2$ shifts the exponent but does not change the denominator.

---

:: id=exponential-linear-substitution-18 kp=exponential-linear-substitution d=3 section=exponential-linear-substitution-sec2
? $\displaystyle\int 7^{1-2x}\,dx = A\cdot\dfrac{7^{1-2x}}{\ln 7} + C$. Find $A$.

**Answer:** -\frac{1}{2}

**Solution:**
**Step:** Recall $\int a^{px+q}\,dx = \dfrac{a^{px+q}}{p\,\ln a} + C$. Write $1 - 2x = -2x + 1$, so $p = -2$, and the base is $a = 7$.
**Step:** Let $u = 1 - 2x$. Then $\dfrac{du}{dx} = -2$ and $dx = -\dfrac12\,du$.
**Step:** Substituting, $\int 7^{u}\left(-\dfrac12\right)du = -\dfrac12\cdot\dfrac{7^{u}}{\ln 7} + C$.
**Step:** So $A = -\dfrac12$. Check: $-\dfrac12\cdot\dfrac{7^{1-2x}\cdot\ln 7\cdot(-2)}{\ln 7} = 7^{1-2x}$.

---

:: id=exponential-linear-substitution-19 kp=exponential-linear-substitution d=3 section=exponential-linear-substitution-sec2
? $\displaystyle\int 6\cdot 2^{3x}\,dx = A\cdot\dfrac{2^{3x}}{\ln 2} + C$. Find $A$.

**Answer:** 2

**Solution:**
**Step:** Recall $\int a^{px+q}\,dx = \dfrac{a^{px+q}}{p\,\ln a} + C$. The constant $6$ stays in front; here $a = 2$ and $p = 3$.
**Step:** Apply the rule: $\int 6\cdot 2^{3x}\,dx = 6\cdot\dfrac{2^{3x}}{3\ln 2} + C$.
**Step:** Simplify the numbers: $\dfrac63 = 2$, so the result is $2\cdot\dfrac{2^{3x}}{\ln 2} + C$.
**Step:** Matching with $A\cdot\dfrac{2^{3x}}{\ln 2}$ gives $A = 2$.

---

:: id=exponential-linear-substitution-20 kp=exponential-linear-substitution d=4 section=exponential-linear-substitution-sec2
? $\displaystyle\int 10\cdot 5^{-2x}\,dx = A\cdot\dfrac{5^{-2x}}{\ln 5} + C$. Find $A$.

**Answer:** -5

**Solution:**
**Step:** Recall $\int a^{px+q}\,dx = \dfrac{a^{px+q}}{p\,\ln a} + C$. Here $a = 5$ and $p = -2$, and the constant $10$ stays in front.
**Step:** Let $u = -2x$, so $\dfrac{du}{dx} = -2$ and $dx = -\dfrac12\,du$.
**Step:** Then $\int 10\cdot 5^{-2x}\,dx = 10\cdot\left(-\dfrac12\right)\cdot\dfrac{5^{-2x}}{\ln 5} + C = -5\cdot\dfrac{5^{-2x}}{\ln 5} + C$.
**Step:** So $A = -5$. Check: $-5\cdot\dfrac{5^{-2x}\cdot\ln 5\cdot(-2)}{\ln 5} = 10\cdot 5^{-2x}$.

---

:: id=exponential-linear-substitution-21 kp=exponential-linear-substitution d=4 section=exponential-linear-substitution-sec3
? $\displaystyle\int_0^1 2^{3x}\,dx = \dfrac{7}{A\ln 2}$. Find $A$.

**Answer:** 3

**Solution:**
**Step:** The fundamental theorem says $\int_a^b f(x)\,dx = F(b) - F(a)$. By the linear-exponent rule $\int a^{px+q}\,dx = \dfrac{a^{px+q}}{p\,\ln a} + C$, an antiderivative of $2^{3x}$ is $F(x) = \dfrac{2^{3x}}{3\ln 2}$.
**Step:** Upper bound first: $F(1) - F(0) = \dfrac{2^3}{3\ln 2} - \dfrac{2^0}{3\ln 2}$.
**Step:** Use $2^3 = 8$ and $2^0 = 1$, and subtract over the shared denominator: $\dfrac{8 - 1}{3\ln 2} = \dfrac{7}{3\ln 2}$.
**Step:** Matching with $\dfrac{7}{A\ln 2}$ gives $A = 3$. The $3$ comes from the exponent's coefficient and stays in the denominator.

---

:: id=exponential-linear-substitution-22 kp=exponential-linear-substitution d=2 section=exponential-linear-substitution-sec3
? $\displaystyle\int_0^1 3\,e^{3x}\,dx = e^{A} - 1$. Find $A$.

**Answer:** 3

**Solution:**
**Step:** The fundamental theorem says $\int_a^b f(x)\,dx = F(b) - F(a)$. By $\int e^{px+q}\,dx = \dfrac1p\,e^{px+q} + C$, the antiderivative of $3e^{3x}$ is $F(x) = 3\cdot\dfrac13\,e^{3x} = e^{3x}$.
**Step:** $F(1) - F(0) = e^{3} - e^{0} = e^3 - 1$, using $e^0 = 1$.
**Step:** Matching with $e^{A} - 1$ gives $A = 3$.

---

:: id=exponential-linear-substitution-23 kp=exponential-linear-substitution d=3 section=exponential-linear-substitution-sec3
? $\displaystyle\int_0^1 e^{-2x}\,dx = \dfrac{1 - e^{-A}}{2}$. Find $A$.

**Answer:** 2

**Solution:**
**Step:** The theorem is $\int_a^b f(x)\,dx = F(b) - F(a)$. With $p = -2$, the rule $\int e^{px+q}\,dx = \dfrac1p\,e^{px+q} + C$ gives $F(x) = -\dfrac12\,e^{-2x}$.
**Step:** Upper bound first: $F(1) - F(0) = -\dfrac12\,e^{-2} - \left(-\dfrac12\,e^{0}\right)$.
**Step:** Since $e^0 = 1$, this is $\dfrac12 - \dfrac12\,e^{-2} = \dfrac{1 - e^{-2}}{2}$.
**Step:** Matching with $\dfrac{1 - e^{-A}}{2}$ gives $A = 2$. Check: the result is positive, as the integrand $e^{-2x} > 0$ requires.

---

:: id=exponential-linear-substitution-24 kp=exponential-linear-substitution d=3 section=exponential-linear-substitution-sec3
? $\displaystyle\int_1^2 e^{3x-3}\,dx = \dfrac{e^{A} - 1}{3}$. Find $A$.

**Answer:** 3

**Solution:**
**Step:** The theorem is $\int_a^b f(x)\,dx = F(b) - F(a)$. With $p = 3$ and $q = -3$, an antiderivative is $F(x) = \dfrac13\,e^{3x-3}$.
**Step:** At the upper bound $x = 2$ the exponent is $3\cdot 2 - 3 = 3$. At the lower bound $x = 1$ it is $3\cdot 1 - 3 = 0$, and $e^0 = 1$.
**Step:** So $F(2) - F(1) = \dfrac13\,e^{3} - \dfrac13\,e^{0} = \dfrac13\,e^{3} - \dfrac13$.
**Step:** Factor out $\dfrac13$ to get $\dfrac{e^{3} - 1}{3}$, so $A = 3$.

---

:: id=exponential-linear-substitution-25 kp=exponential-linear-substitution d=4 section=exponential-linear-substitution-sec3
? Evaluate $\displaystyle\int_0^2 e^{-x/2}\,dx$. Give the answer to $4$ decimal places.

**Answer:** 1.2642
**Tolerance:** 0.00005

**Solution:**
**Step:** The theorem is $\int_a^b f(x)\,dx = F(b) - F(a)$. The exponent $-\dfrac x2$ has coefficient $p = -\dfrac12$, so $\int e^{-x/2}\,dx = \dfrac{1}{-1/2}\,e^{-x/2} + C = -2\,e^{-x/2} + C$.
**Step:** Upper bound first: $F(2) - F(0) = -2\,e^{-1} - \left(-2\,e^{0}\right)$.
**Step:** Since $e^0 = 1$, this is $2 - 2e^{-1} = 2\left(1 - e^{-1}\right)$.
**Step:** With $e^{-1} \approx 0.367879$ this is $2\cdot 0.632121 \approx 1.2642$. Check: the integrand falls from $1$ to about $0.37$ over a width of $2$, so an area near $1.26$ is plausible.
