:: id=ftc-exponentials-01 kp=ftc-exponentials d=1 section=ftc-exponentials-sec1
? $\displaystyle\int_0^3 e^x\,dx = e^3 - A$. Find $A$.

**Answer:** 1

**Solution:**
**Step:** The fundamental theorem says that if $F' = f$, then

$$\int_a^b f(x)\,dx = F(b) - F(a).$$

Here $f(x) = e^x$, which is its own derivative, so $F(x) = e^x$ is an antiderivative. The bounds are $a = 0$ and $b = 3$.
**Step:** Put the upper bound in first and subtract the lower bound: $e^x\big|_0^3 = e^3 - e^0$.
**Step:** Any base to the power $0$ equals $1$, so $e^0 = 1$ and the integral is $e^3 - 1$. Matching with $e^3 - A$ gives $A = 1$. Check: the answer is positive, as the area under $e^x$ must be.

---

:: id=ftc-exponentials-02 kp=ftc-exponentials d=1 section=ftc-exponentials-sec1
? $\displaystyle\int_2^7 e^x\,dx = e^7 - e^{A}$. Find $A$.

**Answer:** 2

**Solution:**
**Step:** The theorem is $\int_a^b f(x)\,dx = F(b) - F(a)$. For $f(x) = e^x$ an antiderivative is $F(x) = e^x$.
**Step:** The upper bound is $7$ and the lower bound is $2$, so the integral is $e^x\big|_2^7 = e^7 - e^2$.
**Step:** Matching with $e^7 - e^A$ shows that $A$ is the lower bound, $A = 2$. The lower bound always sits in the subtracted term.

---

:: id=ftc-exponentials-03 kp=ftc-exponentials d=2 section=ftc-exponentials-sec1
? $\displaystyle\int_0^2 3e^x\,dx = A\,(e^2 - 1)$. Find $A$.

**Answer:** 3

**Solution:**
**Step:** The theorem is $\int_a^b f(x)\,dx = F(b) - F(a)$, and a constant factor stays in front when we integrate: $\int k\,e^x\,dx = k\,e^x + C$. So an antiderivative of $3e^x$ is $F(x) = 3e^x$.
**Step:** Evaluate at the bounds: $3e^x\big|_0^2 = 3e^2 - 3e^0 = 3e^2 - 3$, using $e^0 = 1$.
**Step:** Factor out the $3$ to match the form: $3e^2 - 3 = 3\,(e^2 - 1)$, so $A = 3$.

---

:: id=ftc-exponentials-04 kp=ftc-exponentials d=2 section=ftc-exponentials-sec1
? Evaluate $\displaystyle\int_0^1 e^x\,dx$. Give the answer to $4$ decimal places.

**Answer:** 1.7183
**Tolerance:** 0.00005

**Solution:**
**Step:** The theorem is $\int_a^b f(x)\,dx = F(b) - F(a)$. An antiderivative of $e^x$ is $e^x$, so the integral is $e^x\big|_0^1$.
**Step:** Evaluate: $e^1 - e^0 = e - 1$, since $e^0 = 1$.
**Step:** Now use $e \approx 2.71828$: $e - 1 \approx 1.7183$. Check: the curve $e^x$ runs from $1$ to $e$ across a width of $1$, so an area between $1$ and $2.7$ is plausible.

---

:: id=ftc-exponentials-05 kp=ftc-exponentials d=2 section=ftc-exponentials-sec1
? Evaluate $\displaystyle\int_0^3 e^x\,dx$. Give the answer to $4$ decimal places.

**Answer:** 19.0855
**Tolerance:** 0.00005

**Solution:**
**Step:** The theorem is $\int_a^b f(x)\,dx = F(b) - F(a)$. An antiderivative of $e^x$ is $e^x$, so the integral is $e^x\big|_0^3 = e^3 - e^0 = e^3 - 1$.
**Step:** With $e^3 \approx 20.0855$, the value is $20.0855 - 1 = 19.0855$.
**Step:** Check: the integrand grows from $1$ to about $20$ over a width of $3$, so an area near $19$ is reasonable.

---

:: id=ftc-exponentials-06 kp=ftc-exponentials d=3 section=ftc-exponentials-sec1
? $\displaystyle\int_{-2}^{0} e^x\,dx = A - e^{-2}$. Find $A$.

**Answer:** 1

**Solution:**
**Step:** The theorem is $\int_a^b f(x)\,dx = F(b) - F(a)$, with $F(x) = e^x$ for $f(x) = e^x$. Here the bounds are negative: $a = -2$ and $b = 0$.
**Step:** The upper bound goes first: $e^x\big|_{-2}^{0} = e^{0} - e^{-2}$.
**Step:** The upper bound is $0$, and $e^0 = 1$. So the integral is $1 - e^{-2}$, which matches $A - e^{-2}$ with $A = 1$.
**Step:** Check: $e^{-2} \approx 0.135$, so the value is about $0.865$. It is positive, as an area under $e^x$ must be.

---

:: id=ftc-exponentials-07 kp=ftc-exponentials d=3 section=ftc-exponentials-sec1
? Evaluate $\displaystyle\int_1^4 5e^x\,dx$. Give the answer to $4$ decimal places.

**Answer:** 259.3993
**Tolerance:** 0.00005

**Solution:**
**Step:** The theorem is $\int_a^b f(x)\,dx = F(b) - F(a)$. The constant $5$ stays in front, so $F(x) = 5e^x$.
**Step:** Evaluate at the bounds, upper bound first:

$$5e^x\Big|_1^4 = 5e^4 - 5e^1 = 5\,(e^4 - e).$$

**Step:** Use $e^4 \approx 54.59815$ and $e \approx 2.71828$: $e^4 - e \approx 51.87987$, and multiplying by $5$ gives $259.3993$.
**Step:** Check: the area under $5e^x$ from $1$ to $4$ should be large, since the integrand reaches about $273$ at $x = 4$.

---

:: id=ftc-exponentials-08 kp=ftc-exponentials d=3 section=ftc-exponentials-sec1
? $\displaystyle\int_{-1}^{0} 3e^x\,dx = A\,(1 - e^{-1})$. Find $A$.

**Answer:** 3

**Solution:**
**Step:** The theorem is $\int_a^b f(x)\,dx = F(b) - F(a)$, and the antiderivative of $3e^x$ is $F(x) = 3e^x$, with the constant in front.
**Step:** The bounds are $a = -1$ and $b = 0$, so the integral is $3e^x\big|_{-1}^{0} = 3e^{0} - 3e^{-1}$.
**Step:** Using $e^0 = 1$ and factoring out the $3$: $3 - 3e^{-1} = 3\,(1 - e^{-1})$. So $A = 3$.
**Step:** Check: $1 - e^{-1} \approx 0.632$, so the integral is about $1.896$. It is positive, as an area under $3e^x$ must be.

---

:: id=ftc-exponentials-09 kp=ftc-exponentials d=3 section=ftc-exponentials-sec1
? Evaluate $\displaystyle\int_{-1}^{1} e^x\,dx$. Give the answer to $4$ decimal places.

**Answer:** 2.3504
**Tolerance:** 0.00005

**Solution:**
**Step:** The theorem is $\int_a^b f(x)\,dx = F(b) - F(a)$, with $F(x) = e^x$. The lower bound is negative, which changes nothing about the method.
**Step:** Evaluate, upper bound first: $e^x\big|_{-1}^{1} = e^{1} - e^{-1}$.
**Step:** With $e \approx 2.71828$ and $e^{-1} = \dfrac{1}{e} \approx 0.36788$, the difference is $2.71828 - 0.36788 = 2.3504$.
**Step:** Check: the curve passes through $1$ at $x = 0$, and the interval has width $2$, so an area a little above $2$ makes sense.

---

:: id=ftc-exponentials-10 kp=ftc-exponentials d=4 section=ftc-exponentials-sec1
? $\displaystyle\int_0^{b} e^x\,dx = e^6 - 1$. Find $b$.

**Answer:** 6

**Solution:**
**Step:** The theorem gives $\int_0^{b} e^x\,dx = e^x\big|_0^{b} = e^{b} - e^{0}$, using the antiderivative $F(x) = e^x$.
**Step:** Since $e^0 = 1$, the integral is $e^{b} - 1$.
**Step:** Set this equal to the given value: $e^{b} - 1 = e^6 - 1$. Adding $1$ to both sides gives $e^{b} = e^6$.
**Step:** The function $e^x$ takes each value only once, so equal powers of $e$ have equal exponents: $b = 6$. Check: putting $b = 6$ back gives $e^6 - 1$, the stated value.

---

:: id=ftc-exponentials-11 kp=ftc-exponentials d=4 section=ftc-exponentials-sec1
? Evaluate $\displaystyle\int_0^{\ln 5} e^x\,dx$.

**Answer:** 4

**Solution:**
**Step:** The theorem is $\int_a^b f(x)\,dx = F(b) - F(a)$, with $F(x) = e^x$. Here the upper bound is $\ln 5$.
**Step:** Evaluate: $e^x\big|_0^{\ln 5} = e^{\ln 5} - e^{0}$.
**Step:** The functions $e^x$ and $\ln x$ undo each other, so $e^{\ln 5} = 5$. Also $e^0 = 1$.
**Step:** So the integral is $5 - 1 = 4$. Check: $\ln 5 \approx 1.61$ is the width of the interval and $e^x$ rises from $1$ to $5$ across it, so an area of $4$ is plausible.

---

:: id=ftc-exponentials-12 kp=ftc-exponentials d=5 section=ftc-exponentials-sec1
? Evaluate $\displaystyle\int_0^{\ln 4} 3e^x\,dx$.

**Answer:** 9

**Solution:**
**Step:** The theorem is $\int_a^b f(x)\,dx = F(b) - F(a)$. The constant stays in front, so the antiderivative of $3e^x$ is $F(x) = 3e^x$.
**Step:** Evaluate at the bounds: $3e^x\big|_0^{\ln 4} = 3e^{\ln 4} - 3e^{0}$.
**Step:** Use $e^{\ln 4} = 4$, because $e^x$ and $\ln x$ are inverses, and $e^0 = 1$.
**Step:** Substitute both: $3\cdot 4 - 3\cdot 1 = 12 - 3 = 9$.
**Step:** Check by factoring first: $3\,(e^{\ln 4} - e^0) = 3\,(4 - 1) = 9$, the same value. The constant $3$ multiplies the whole difference.

---

:: id=ftc-exponentials-13 kp=ftc-exponentials d=1 section=ftc-exponentials-sec2
? $\displaystyle\int_0^1 2^x\,dx = \dfrac{A}{\ln 2}$. Find $A$.

**Answer:** 1

**Solution:**
**Step:** For a base $a > 0$, $\int a^x\,dx = \dfrac{a^x}{\ln a} + C$, so an antiderivative of $2^x$ is $F(x) = \dfrac{2^x}{\ln 2}$. The theorem then gives $F(b) - F(a)$.
**Step:** Evaluate, upper bound first:

$$\dfrac{2^x}{\ln 2}\Bigg|_0^1 = \dfrac{2^1 - 2^0}{\ln 2} = \dfrac{2 - 1}{\ln 2} = \dfrac{1}{\ln 2}.$$

**Step:** Matching with $\dfrac{A}{\ln 2}$ gives $A = 1$. Remember that $2^0 = 1$, not $0$.

---

:: id=ftc-exponentials-14 kp=ftc-exponentials d=1 section=ftc-exponentials-sec2
? $\displaystyle\int_0^1 3^x\,dx = \dfrac{A}{\ln 3}$. Find $A$.

**Answer:** 2

**Solution:**
**Step:** Recall $\int a^x\,dx = \dfrac{a^x}{\ln a} + C$. For $a = 3$ the antiderivative is $F(x) = \dfrac{3^x}{\ln 3}$.
**Step:** The theorem gives $F(1) - F(0)$:

$$\dfrac{3^1 - 3^0}{\ln 3} = \dfrac{3 - 1}{\ln 3} = \dfrac{2}{\ln 3}.$$

**Step:** Matching with $\dfrac{A}{\ln 3}$ gives $A = 2$.

---

:: id=ftc-exponentials-15 kp=ftc-exponentials d=2 section=ftc-exponentials-sec2
? $\displaystyle\int_0^1 7^x\,dx = \dfrac{A}{\ln 7}$. Find $A$.

**Answer:** 6

**Solution:**
**Step:** The antiderivative of $a^x$ is $\dfrac{a^x}{\ln a}$, so for $a = 7$ we take $F(x) = \dfrac{7^x}{\ln 7}$. The theorem says the integral is $F(1) - F(0)$.
**Step:** The factor $\dfrac{1}{\ln 7}$ multiplies both values, so it comes out front:

$$\dfrac{7^1 - 7^0}{\ln 7} = \dfrac{7 - 1}{\ln 7} = \dfrac{6}{\ln 7}.$$

**Step:** Matching with $\dfrac{A}{\ln 7}$ gives $A = 6$.

---

:: id=ftc-exponentials-16 kp=ftc-exponentials d=2 section=ftc-exponentials-sec2
? $\displaystyle\int_0^2 3^x\,dx = \dfrac{A}{\ln 3}$. Find $A$.

**Answer:** 8

**Solution:**
**Step:** The antiderivative of $3^x$ is $F(x) = \dfrac{3^x}{\ln 3}$, and the theorem gives $F(2) - F(0)$ with the upper bound first.
**Step:** Evaluate the powers: $3^2 = 9$ and $3^0 = 1$. Then

$$\dfrac{3^2 - 3^0}{\ln 3} = \dfrac{9 - 1}{\ln 3} = \dfrac{8}{\ln 3}.$$

**Step:** Matching with $\dfrac{A}{\ln 3}$ gives $A = 8$.

---

:: id=ftc-exponentials-17 kp=ftc-exponentials d=2 section=ftc-exponentials-sec2
? $\displaystyle\int_2^4 2^x\,dx = \dfrac{A}{\ln 2}$. Find $A$.

**Answer:** 12

**Solution:**
**Step:** The antiderivative of $2^x$ is $F(x) = \dfrac{2^x}{\ln 2}$, and the theorem gives $F(4) - F(2)$.
**Step:** The two values share the denominator $\ln 2$, so subtract the numerators: $2^4 = 16$ and $2^2 = 4$, which gives

$$\dfrac{16 - 4}{\ln 2} = \dfrac{12}{\ln 2}.$$

**Step:** Matching with $\dfrac{A}{\ln 2}$ gives $A = 12$. A common slip is to subtract the bounds instead of the powers; the bounds go into the exponent.

---

:: id=ftc-exponentials-18 kp=ftc-exponentials d=3 section=ftc-exponentials-sec2
? $\displaystyle\int_0^2 4^x\,dx = \dfrac{A}{\ln 4}$. Find $A$.

**Answer:** 15

**Solution:**
**Step:** The antiderivative of $4^x$ is $F(x) = \dfrac{4^x}{\ln 4}$, and the theorem gives $F(2) - F(0)$.
**Step:** The powers are $4^2 = 16$ and $4^0 = 1$, so

$$\dfrac{4^2 - 4^0}{\ln 4} = \dfrac{16 - 1}{\ln 4} = \dfrac{15}{\ln 4}.$$

**Step:** Matching with $\dfrac{A}{\ln 4}$ gives $A = 15$.
**Step:** Check: $\ln 4 \approx 1.386$, so the value is about $10.8$. The integrand $4^x$ rises from $1$ to $16$ across a width of $2$, so this is plausible.

---

:: id=ftc-exponentials-19 kp=ftc-exponentials d=3 section=ftc-exponentials-sec2
? $\displaystyle\int_0^3 2\cdot 5^x\,dx = \dfrac{A}{\ln 5}$. Find $A$.

**Answer:** 248

**Solution:**
**Step:** The constant $2$ stays in front, and the antiderivative of $5^x$ is $\dfrac{5^x}{\ln 5}$. So $F(x) = \dfrac{2\cdot 5^x}{\ln 5}$, and the integral is $F(3) - F(0)$.
**Step:** Evaluate the powers: $5^3 = 125$ and $5^0 = 1$. Then

$$\dfrac{2\,(5^3 - 5^0)}{\ln 5} = \dfrac{2\,(125 - 1)}{\ln 5} = \dfrac{248}{\ln 5}.$$

**Step:** Matching with $\dfrac{A}{\ln 5}$ gives $A = 248$.
**Step:** Check: $\ln 5 \approx 1.609$, so the value is about $154$. The integrand $2\cdot 5^x$ reaches $250$ at $x = 3$, so an area in the low hundreds is plausible.

---

:: id=ftc-exponentials-20 kp=ftc-exponentials d=3 section=ftc-exponentials-sec2
? Evaluate $\displaystyle\int_1^2 10^x\,dx$. Give the answer to $4$ decimal places.

**Answer:** 39.0865
**Tolerance:** 0.00005

**Solution:**
**Step:** The antiderivative of $10^x$ is $F(x) = \dfrac{10^x}{\ln 10}$, and the theorem gives $F(2) - F(1)$.
**Step:** Combine over the common denominator: $10^2 = 100$ and $10^1 = 10$, so

$$\dfrac{100 - 10}{\ln 10} = \dfrac{90}{\ln 10}.$$

**Step:** With $\ln 10 \approx 2.302585$, the value is $90 \div 2.302585 \approx 39.0865$.
**Step:** Check: $10^x$ goes from $10$ to $100$ over a width of $1$, so an area between $10$ and $100$ is plausible.

---

:: id=ftc-exponentials-21 kp=ftc-exponentials d=4 section=ftc-exponentials-sec2
? $\displaystyle\int_0^{b} 2^x\,dx = \dfrac{7}{\ln 2}$. Find $b$.

**Answer:** 3

**Solution:**
**Step:** The antiderivative of $2^x$ is $F(x) = \dfrac{2^x}{\ln 2}$, so the integral from $0$ to $b$ is $F(b) - F(0)$.
**Step:** Evaluate: $\dfrac{2^{b} - 2^0}{\ln 2} = \dfrac{2^{b} - 1}{\ln 2}$.
**Step:** Set this equal to $\dfrac{7}{\ln 2}$. Both sides have the denominator $\ln 2$, so $2^{b} - 1 = 7$, which gives $2^{b} = 8$.
**Step:** Since $2^3 = 8$, we get $b = 3$.

---

:: id=ftc-exponentials-22 kp=ftc-exponentials d=4 section=ftc-exponentials-sec2
? $\displaystyle\int_0^1 c\cdot 3^x\,dx = \dfrac{8}{\ln 3}$. Find the constant $c$.

**Answer:** 4

**Solution:**
**Step:** The constant $c$ stays in front, and the antiderivative of $3^x$ is $\dfrac{3^x}{\ln 3}$. So the integral is $F(1) - F(0)$ with $F(x) = \dfrac{c\cdot 3^x}{\ln 3}$.
**Step:** Evaluate: $\dfrac{c\,(3^1 - 3^0)}{\ln 3} = \dfrac{c\,(3 - 1)}{\ln 3} = \dfrac{2c}{\ln 3}$.
**Step:** Set this equal to $\dfrac{8}{\ln 3}$. The denominators agree, so $2c = 8$.
**Step:** Divide by $2$: $c = 4$. Check: with $c = 4$ the integral is $\dfrac{4\cdot 2}{\ln 3} = \dfrac{8}{\ln 3}$, as given.

---

:: id=ftc-exponentials-23 kp=ftc-exponentials d=3 section=ftc-exponentials-sec3
? $\displaystyle\int_0^3 \left(e^x + 6x^2\right)dx = e^3 + A$. Find $A$.

**Answer:** 53

**Solution:**
**Step:** The integral of a sum is the sum of the integrals, so integrate each term with its own rule: $e^x \to e^x$ and $x^n \to \dfrac{x^{n+1}}{n+1}$. This gives $F(x) = e^x + 6\cdot\dfrac{x^3}{3} = e^x + 2x^3$.
**Step:** The theorem gives $F(3) - F(0)$:

$$\left(e^3 + 2\cdot 27\right) - \left(e^0 + 2\cdot 0\right) = e^3 + 54 - 1.$$

**Step:** Here $e^0 = 1$, so the integral is $e^3 + 54 - 1 = e^3 + 53$, and $A = 53$.
**Step:** Check by integrating the parts separately: $\int_0^3 e^x\,dx = e^3 - 1$ and $\int_0^3 6x^2\,dx = 54$. Adding gives $e^3 + 53$ again.

---

:: id=ftc-exponentials-24 kp=ftc-exponentials d=4 section=ftc-exponentials-sec3
? $\displaystyle\int_0^2 \left(e^x + 2x\right)dx = e^2 + A$. Find $A$.

**Answer:** 3

**Solution:**
**Step:** Integrate term by term: $e^x \to e^x$ and $2x \to 2\cdot\dfrac{x^2}{2} = x^2$. So $F(x) = e^x + x^2$.
**Step:** The theorem gives $F(2) - F(0)$:

$$\left(e^2 + 4\right) - \left(e^0 + 0\right) = e^2 + 4 - 1.$$

**Step:** Using $e^0 = 1$, the integral is $e^2 + 3$, so $A = 3$.
**Step:** Note that the lower bound $x = 0$ still contributes $e^0 = 1$, even though the polynomial part vanishes there. Check by parts: $\int_0^2 e^x\,dx = e^2 - 1$ and $\int_0^2 2x\,dx = 4$, which add to $e^2 + 3$.

---

:: id=ftc-exponentials-25 kp=ftc-exponentials d=5 section=ftc-exponentials-sec3
? $\displaystyle\int_0^1 \left(3\cdot 2^x - e^x\right)dx = \dfrac{A}{\ln 2} - e + B$. Find $A$ and $B$.

**Input:** $A$:
**Answer:** 3
**Input:** $B$:
**Answer:** 1

**Solution:**
**Step:** Integrate each term with its own rule. For the base-$2$ term, $\int 2^x\,dx = \dfrac{2^x}{\ln 2}$, so $3\cdot 2^x$ gives $\dfrac{3\cdot 2^x}{\ln 2}$. For the other, $\int e^x\,dx = e^x$. So $F(x) = \dfrac{3\cdot 2^x}{\ln 2} - e^x$.
**Step:** The theorem gives $F(1) - F(0)$:

$$\left(\dfrac{3\cdot 2}{\ln 2} - e\right) - \left(\dfrac{3\cdot 1}{\ln 2} - 1\right).$$

**Step:** Combine the $\ln 2$ terms: $\dfrac{6}{\ln 2} - \dfrac{3}{\ln 2} = \dfrac{3}{\ln 2}$. Careful with the signs on the lower bound: subtracting $-1$ gives $+1$. The total is $\dfrac{3}{\ln 2} - e + 1$.
**Step:** Matching with $\dfrac{A}{\ln 2} - e + B$ gives $A = 3$ and $B = 1$.
**Step:** Check by parts: $3\int_0^1 2^x\,dx = \dfrac{3}{\ln 2}$ and $\int_0^1 e^x\,dx = e - 1$, so the difference is $\dfrac{3}{\ln 2} - (e - 1) = \dfrac{3}{\ln 2} - e + 1$. This agrees.
