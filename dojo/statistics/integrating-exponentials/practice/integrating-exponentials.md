:: id=integrating-exponentials-01 kp=integrating-exponentials d=1 section=integrating-exponentials-sec1
? $\displaystyle\int 5e^x\,dx = A\,e^x + C$. Find $A$.

**Answer:** 5

**Solution:**
**Step:** Recall that $e^x$ is its own derivative, so it is its own antiderivative: $\int e^x\,dx = e^x + C$. A constant factor stays in front: $\int k\,e^x\,dx = k\,e^x + C$.
**Step:** In $5e^x$ the constant factor is $k = 5$, so $\int 5e^x\,dx = 5\int e^x\,dx = 5e^x + C$.
**Step:** Matching with $A\,e^x + C$ gives $A = 5$. Check: differentiating $5e^x$ gives $5e^x$, the integrand.

---

:: id=integrating-exponentials-02 kp=integrating-exponentials d=1 section=integrating-exponentials-sec1
? $\displaystyle\int -4e^x\,dx = A\,e^x + C$. Find $A$.

**Answer:** -4

**Solution:**
**Step:** The rule is $\int k\,e^x\,dx = k\,e^x + C$, because $e^x$ is its own derivative and so its own antiderivative. The constant $k$ may be negative.
**Step:** Here $k = -4$, so the sign stays with the constant: $\int -4e^x\,dx = -4\int e^x\,dx = -4e^x + C$.
**Step:** Matching with $A\,e^x + C$ gives $A = -4$. Check: the derivative of $-4e^x$ is $-4e^x$, the integrand.

---

:: id=integrating-exponentials-03 kp=integrating-exponentials d=2 section=integrating-exponentials-sec1
? $\displaystyle\int \dfrac{e^x}{2}\,dx = A\,e^x + C$. Find $A$.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** The rule is $\int k\,e^x\,dx = k\,e^x + C$. It still applies when the constant is a fraction, so we first write the integrand as a constant times $e^x$.
**Step:** Dividing by $2$ is the same as multiplying by $\tfrac12$, so $\dfrac{e^x}{2} = \dfrac12 e^x$ and $k = \dfrac12$.
**Step:** Then $\int \dfrac12 e^x\,dx = \dfrac12 e^x + C$, so $A = \dfrac12$. Check: the derivative of $\tfrac12 e^x$ is $\tfrac12 e^x$.

---

:: id=integrating-exponentials-04 kp=integrating-exponentials d=2 section=integrating-exponentials-sec1
? $\displaystyle\int -e^x\,dx = A\,e^x + C$. Find $A$.

**Answer:** -1

**Solution:**
**Step:** The rule is $\int k\,e^x\,dx = k\,e^x + C$. An integrand with no visible number in front has a constant of $1$, and a minus sign means the constant is negative.
**Step:** So $-e^x = (-1)\,e^x$, with $k = -1$, and $\int -e^x\,dx = -e^x + C$.
**Step:** Matching with $A\,e^x + C$ gives $A = -1$. Check: the derivative of $-e^x$ is $-e^x$, the integrand.

---

:: id=integrating-exponentials-05 kp=integrating-exponentials d=3 section=integrating-exponentials-sec1
? $\displaystyle\int \dfrac{6e^x}{5}\,dx = A\,e^x + C$. Find $A$.

**Answer:** \frac{6}{5}

**Solution:**
**Step:** Recall $\int k\,e^x\,dx = k\,e^x + C$. We need the integrand in the form (constant) $\times\, e^x$.
**Step:** The denominator $5$ is a constant, so $\dfrac{6e^x}{5} = \dfrac65\,e^x$, and the constant is $k = \dfrac65$.
**Step:** The constant stays outside the integral: $\int \dfrac65 e^x\,dx = \dfrac65 e^x + C$, so $A = \dfrac65$.
**Step:** Check by differentiating: $\dfrac{d}{dx}\left(\dfrac65 e^x\right) = \dfrac65 e^x = \dfrac{6e^x}{5}$.

---

:: id=integrating-exponentials-06 kp=integrating-exponentials d=3 section=integrating-exponentials-sec1
? A function $F$ satisfies $F(x) = \displaystyle\int 8e^x\,dx$ with $F(0) = 11$. Then $F(x) = 8e^x + C$. Find $C$.

**Answer:** 3

**Solution:**
**Step:** Recall that every antiderivative of $8e^x$ has the form $8e^x + C$, because $\int k\,e^x\,dx = k\,e^x + C$. The condition $F(0) = 11$ picks out the single value of $C$.
**Step:** Substitute $x = 0$ into $F(x) = 8e^x + C$. Since $e^0 = 1$, this gives $F(0) = 8\cdot 1 + C = 8 + C$.
**Step:** Set this equal to the given value: $8 + C = 11$, so $C = 3$.
**Step:** Check: $F(x) = 8e^x + 3$ has $F(0) = 8 + 3 = 11$, and $F'(x) = 8e^x$, as required.

---

:: id=integrating-exponentials-07 kp=integrating-exponentials d=4 section=integrating-exponentials-sec1
? A function $F$ has $F'(x) = -2e^x$ and $F(0) = 5$. Write $F(x) = A\,e^x + C$. Find $A$ and $C$.

**Input:** $A$:
**Answer:** -2
**Input:** $C$:
**Answer:** 7

**Solution:**
**Step:** $F$ is an antiderivative of $F'$, so $F(x) = \int -2e^x\,dx$. Recall $\int k\,e^x\,dx = k\,e^x + C$.
**Step:** With $k = -2$ this gives $F(x) = -2e^x + C$, so $A = -2$. The constant $C$ is still unknown.
**Step:** Use $F(0) = 5$. Since $e^0 = 1$, we get $F(0) = -2\cdot 1 + C = -2 + C$.
**Step:** Setting $-2 + C = 5$ gives $C = 7$. Check: $F(x) = -2e^x + 7$ has $F(0) = 5$ and $F'(x) = -2e^x$.

---

:: id=integrating-exponentials-08 kp=integrating-exponentials d=3 section=integrating-exponentials-sec1
? $\displaystyle\int \left(4e^x - 7e^x\right)dx = A\,e^x + C$. Find $A$.

**Answer:** -3

**Solution:**
**Step:** Recall the sum rule, $\int (f + g)\,dx = \int f\,dx + \int g\,dx$, and $\int k\,e^x\,dx = k\,e^x + C$. Both terms here are multiples of the same function $e^x$.
**Step:** Integrating each term gives $\int 4e^x\,dx = 4e^x$ and $\int -7e^x\,dx = -7e^x$.
**Step:** Add them: $4e^x - 7e^x = -3e^x$, plus one constant $C$. So $A = -3$.
**Step:** Check: combining first, $4e^x - 7e^x = -3e^x$, and $\int -3e^x\,dx = -3e^x + C$, the same result.

---

:: id=integrating-exponentials-09 kp=integrating-exponentials d=1 section=integrating-exponentials-sec2
? $\displaystyle\int 3^x\,dx = A\cdot 3^x + C$. Find $A$ to $4$ decimal places.

**Answer:** 0.9102
**Tolerance:** 0.00005

**Solution:**
**Step:** For a base $a > 0$ the derivative is $\dfrac{d}{dx}a^x = a^x\ln a$, so to undo it we divide by $\ln a$: $\int a^x\,dx = \dfrac{a^x}{\ln a} + C$.
**Step:** With $a = 3$, $\int 3^x\,dx = \dfrac{3^x}{\ln 3} + C = \dfrac{1}{\ln 3}\cdot 3^x + C$, so $A = \dfrac{1}{\ln 3}$.
**Step:** $\ln 3 \approx 1.0986$, so $A \approx 0.9102$. Check: differentiating gives $A\ln 3\cdot 3^x = 3^x$.

---

:: id=integrating-exponentials-10 kp=integrating-exponentials d=1 section=integrating-exponentials-sec2
? $\displaystyle\int 7^x\,dx = A\cdot 7^x + C$. Find $A$ to $4$ decimal places.

**Answer:** 0.5139
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $\int a^x\,dx = \dfrac{a^x}{\ln a} + C$ for a base $a > 0$. The $\ln a$ divides, because differentiating $a^x$ multiplies by $\ln a$.
**Step:** For $a = 7$ the antiderivative is $\dfrac{7^x}{\ln 7} + C$, so $A = \dfrac{1}{\ln 7}$.
**Step:** $\ln 7 \approx 1.9459$, so $A \approx 0.5139$. Check: $A\ln 7 = 1$, so the derivative of $A\cdot 7^x$ is $7^x$.

---

:: id=integrating-exponentials-11 kp=integrating-exponentials d=2 section=integrating-exponentials-sec2
? $\displaystyle\int 4\cdot 5^x\,dx = A\cdot 5^x + C$. Find $A$ to $4$ decimal places.

**Answer:** 2.4853
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $\int a^x\,dx = \dfrac{a^x}{\ln a} + C$, and that a constant factor stays in front of the integral.
**Step:** The factor $4$ comes out and the base is $a = 5$: $\int 4\cdot 5^x\,dx = 4\cdot\dfrac{5^x}{\ln 5} + C$. So $A = \dfrac{4}{\ln 5}$.
**Step:** $\ln 5 \approx 1.6094$, so $A \approx 2.4853$. Check: $A\ln 5 = 4$, so differentiating gives $4\cdot 5^x$.

---

:: id=integrating-exponentials-12 kp=integrating-exponentials d=2 section=integrating-exponentials-sec2
? $\displaystyle\int 6\cdot 2^x\,dx = A\cdot 2^x + C$. Find $A$ to $4$ decimal places.

**Answer:** 8.6562
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $\int a^x\,dx = \dfrac{a^x}{\ln a} + C$. The constant multiplies the whole result.
**Step:** The factor is $6$ and the base is $a = 2$, so $\int 6\cdot 2^x\,dx = \dfrac{6\cdot 2^x}{\ln 2} + C$ and $A = \dfrac{6}{\ln 2}$.
**Step:** $\ln 2 \approx 0.6931$, so $A \approx 8.6562$. Check: $A\ln 2 = 6$, so the derivative of $A\cdot 2^x$ is $6\cdot 2^x$.

---

:: id=integrating-exponentials-13 kp=integrating-exponentials d=3 section=integrating-exponentials-sec2
? $\displaystyle\int -3\cdot 10^x\,dx = A\cdot 10^x + C$. Find $A$ to $4$ decimal places.

**Answer:** -1.3029
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $\int a^x\,dx = \dfrac{a^x}{\ln a} + C$, with $\ln$ the natural logarithm, not the base-$10$ one. A constant factor stays in front.
**Step:** The factor is $-3$ and the base is $a = 10$, so $\int -3\cdot 10^x\,dx = -3\cdot\dfrac{10^x}{\ln 10} + C$ and $A = \dfrac{-3}{\ln 10}$.
**Step:** $\ln 10 \approx 2.3026$, so $A \approx -1.3029$. The sign matches the negative constant.
**Step:** Check: $A\ln 10 = -3$, so differentiating $A\cdot 10^x$ gives $-3\cdot 10^x$.

---

:: id=integrating-exponentials-14 kp=integrating-exponentials d=3 section=integrating-exponentials-sec2
? $\displaystyle\int \left(\tfrac12\right)^x dx = A\cdot\left(\tfrac12\right)^x + C$. Find $A$ to $4$ decimal places.

**Answer:** -1.4427
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $\int a^x\,dx = \dfrac{a^x}{\ln a} + C$. The rule works for any base $a > 0$, including bases below $1$.
**Step:** Here $a = \tfrac12$, so $A = \dfrac{1}{\ln(1/2)}$. A base below $1$ has a negative logarithm: $\ln\tfrac12 = -\ln 2 \approx -0.6931$.
**Step:** So $A = \dfrac{1}{-0.6931} \approx -1.4427$.
**Step:** Check the sign: $\left(\tfrac12\right)^x$ is decreasing, so its antiderivative must decrease too, which a negative coefficient on a positive function gives.

---

:: id=integrating-exponentials-15 kp=integrating-exponentials d=4 section=integrating-exponentials-sec2
? $\displaystyle\int c\cdot 6^x\,dx = \dfrac{10}{\ln 6}\cdot 6^x + C$. Find the constant $c$.

**Answer:** 10

**Solution:**
**Step:** Recall $\int a^x\,dx = \dfrac{a^x}{\ln a} + C$, and that a constant factor stays in front: $\int c\cdot 6^x\,dx = c\cdot\dfrac{6^x}{\ln 6} + C$.
**Step:** The base is $a = 6$, so the left side is $\dfrac{c}{\ln 6}\cdot 6^x + C$.
**Step:** Compare with the given $\dfrac{10}{\ln 6}\cdot 6^x + C$. The coefficients of $6^x$ must agree, so $\dfrac{c}{\ln 6} = \dfrac{10}{\ln 6}$ and $c = 10$.
**Step:** Check: differentiating $\dfrac{10}{\ln 6}6^x$ gives $\dfrac{10}{\ln 6}\cdot 6^x\ln 6 = 10\cdot 6^x$.

---

:: id=integrating-exponentials-16 kp=integrating-exponentials d=2 section=integrating-exponentials-sec2
? Fill in the antiderivative.

**Template:** $\displaystyle\int 8\cdot 3^x\,dx = \blank{8}\cdot\dfrac{3^x}{\ln\blank{3}} + C$

**Solution:**
**Step:** Recall $\int a^x\,dx = \dfrac{a^x}{\ln a} + C$, with any constant factor written in front.
**Step:** The constant factor is $8$, so it is the first blank, and the base is $a = 3$.
**Step:** The base $3$ appears in the denominator as $\ln 3$, the second blank. So $\int 8\cdot 3^x\,dx = 8\cdot\dfrac{3^x}{\ln 3} + C$.

---

:: id=integrating-exponentials-17 kp=integrating-exponentials d=1 section=integrating-exponentials-sec3
? $\displaystyle\int \left(e^x + 2^x\right)dx = A\,e^x + B\cdot 2^x + C$. Find $A$ and $B$ to $4$ decimal places.

**Input:** $A$:
**Answer:** 1
**Input:** $B$:
**Answer:** 1.4427
**Tolerance:** 0.00005

**Solution:**
**Step:** An integral of a sum is the sum of the integrals, and the two rules are $\int e^x\,dx = e^x$ and $\int a^x\,dx = \dfrac{a^x}{\ln a}$.
**Step:** The first term gives $e^x$ (a constant factor of $1$), so $A = 1$.
**Step:** The second term has base $a = 2$ and gives $\dfrac{2^x}{\ln 2}$, so $B = \dfrac{1}{\ln 2} \approx 1.4427$.
**Step:** Check: differentiating $e^x + \dfrac{2^x}{\ln 2}$ gives $e^x + 2^x$.

---

:: id=integrating-exponentials-18 kp=integrating-exponentials d=2 section=integrating-exponentials-sec3
? $\displaystyle\int \left(3e^x - 5x\right)dx = A\,e^x + B\,x^2 + C$. Find $A$ and $B$.

**Input:** $A$:
**Answer:** 3
**Input:** $B$:
**Answer:** -\frac{5}{2}

**Solution:**
**Step:** The integral of a sum splits into the integrals of its terms. We use $\int e^x\,dx = e^x$ and the power rule $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$.
**Step:** The first term: $\int 3e^x\,dx = 3e^x$, so $A = 3$.
**Step:** The second term: $x = x^1$, so $\int -5x\,dx = -5\cdot\dfrac{x^2}{2} = -\dfrac52 x^2$ and $B = -\dfrac52$.
**Step:** Check: differentiating $3e^x - \tfrac52 x^2$ gives $3e^x - 5x$.

---

:: id=integrating-exponentials-19 kp=integrating-exponentials d=2 section=integrating-exponentials-sec3
? $\displaystyle\int \left(4\cdot 3^x + 2e^x\right)dx = A\cdot 3^x + B\,e^x + C$. Find $A$ to $4$ decimal places, and $B$.

**Input:** $A$:
**Answer:** 3.6410
**Tolerance:** 0.00005
**Input:** $B$:
**Answer:** 2

**Solution:**
**Step:** Split the sum and pull each constant out: the base-$3$ term uses $\int a^x\,dx = \dfrac{a^x}{\ln a}$ and the other uses $\int e^x\,dx = e^x$.
**Step:** $\int 4\cdot 3^x\,dx = \dfrac{4\cdot 3^x}{\ln 3}$, so $A = \dfrac{4}{\ln 3} \approx 3.6410$.
**Step:** $\int 2e^x\,dx = 2e^x$, so $B = 2$. Check: differentiating gives $4\cdot 3^x + 2e^x$, since the $\ln 3$ cancels.

---

:: id=integrating-exponentials-20 kp=integrating-exponentials d=3 section=integrating-exponentials-sec3
? $\displaystyle\int \left(6e^x + 7^x - 3x^2\right)dx = A\,e^x + B\cdot 7^x + D\,x^3 + C$. Find $A$, $B$ (to $4$ decimal places) and $D$.

**Input:** $A$:
**Answer:** 6
**Input:** $B$:
**Answer:** 0.5139
**Tolerance:** 0.00005
**Input:** $D$:
**Answer:** -1

**Solution:**
**Step:** Integrate term by term, using $\int e^x = e^x$, $\int a^x = \dfrac{a^x}{\ln a}$ and $\int x^n = \dfrac{x^{n+1}}{n+1}$.
**Step:** The $e^x$ term: $\int 6e^x\,dx = 6e^x$, so $A = 6$.
**Step:** The $7^x$ term has constant factor $1$: $\int 7^x\,dx = \dfrac{7^x}{\ln 7}$, so $B = \dfrac{1}{\ln 7} \approx 0.5139$.
**Step:** The power term: $\int -3x^2\,dx = -3\cdot\dfrac{x^3}{3} = -x^3$, so $D = -1$.
**Step:** Check: differentiating $6e^x + \dfrac{7^x}{\ln 7} - x^3$ gives $6e^x + 7^x - 3x^2$.

---

:: id=integrating-exponentials-21 kp=integrating-exponentials d=3 section=integrating-exponentials-sec3
? $\displaystyle\int \left(5^x - 8e^x\right)dx = A\cdot 5^x + B\,e^x + C$. Find $A$ to $4$ decimal places, and $B$.

**Input:** $A$:
**Answer:** 0.6213
**Tolerance:** 0.00005
**Input:** $B$:
**Answer:** -8

**Solution:**
**Step:** The integral of a difference is the difference of the integrals, and each term uses its own rule: $\int a^x\,dx = \dfrac{a^x}{\ln a}$ and $\int e^x\,dx = e^x$.
**Step:** The first term has base $a = 5$ and no extra constant, so it gives $\dfrac{5^x}{\ln 5}$ and $A = \dfrac{1}{\ln 5} \approx 0.6213$.
**Step:** The second term: $\int -8e^x\,dx = -8e^x$, so $B = -8$. The minus sign belongs to the constant.
**Step:** Check: the derivative of $\dfrac{5^x}{\ln 5} - 8e^x$ is $5^x - 8e^x$.

---

:: id=integrating-exponentials-22 kp=integrating-exponentials d=3 section=integrating-exponentials-sec3
? $\displaystyle\int \left(10e^x + 4x^3 + 3\right)dx = A\,e^x + B\,x^4 + D\,x + C$. Find $A$, $B$ and $D$.

**Input:** $A$:
**Answer:** 10
**Input:** $B$:
**Answer:** 1
**Input:** $D$:
**Answer:** 3

**Solution:**
**Step:** Split the sum and integrate each term: $\int e^x = e^x$, $\int x^n = \dfrac{x^{n+1}}{n+1}$, and the integral of a constant $k$ is $k\,x$.
**Step:** $\int 10e^x\,dx = 10e^x$, so $A = 10$.
**Step:** $\int 4x^3\,dx = 4\cdot\dfrac{x^4}{4} = x^4$, so $B = 1$.
**Step:** $\int 3\,dx = 3x$, so $D = 3$. Check: differentiating $10e^x + x^4 + 3x$ gives $10e^x + 4x^3 + 3$.

---

:: id=integrating-exponentials-23 kp=integrating-exponentials d=4 section=integrating-exponentials-sec3
? A function $F$ has $F'(x) = 2e^x + 3x$ and $F(0) = 4$. Then $F(x) = 2e^x + \tfrac32 x^2 + C$. Find $C$.

**Answer:** 2

**Solution:**
**Step:** $F$ is an antiderivative of $F'$. Integrating term by term, $\int 2e^x\,dx = 2e^x$ and $\int 3x\,dx = \dfrac32 x^2$, which gives the stated form with one unknown constant $C$.
**Step:** Use $F(0) = 4$. At $x = 0$ we have $e^0 = 1$ and $\tfrac32\cdot 0^2 = 0$, so $F(0) = 2\cdot 1 + 0 + C = 2 + C$.
**Step:** Set $2 + C = 4$, so $C = 2$.
**Step:** Check: $F(x) = 2e^x + \tfrac32 x^2 + 2$ has $F(0) = 4$ and $F'(x) = 2e^x + 3x$.

---

:: id=integrating-exponentials-24 kp=integrating-exponentials d=4 section=integrating-exponentials-sec3
? $\displaystyle\int \left(3\cdot 2^x - 4e^x + x\right)dx = A\cdot 2^x + B\,e^x + D\,x^2 + C$. Find $A$ (to $4$ decimal places), $B$ and $D$.

**Input:** $A$:
**Answer:** 4.3281
**Tolerance:** 0.00005
**Input:** $B$:
**Answer:** -4
**Input:** $D$:
**Answer:** \frac{1}{2}

**Solution:**
**Step:** Split into three terms and use $\int a^x\,dx = \dfrac{a^x}{\ln a}$, $\int e^x\,dx = e^x$ and $\int x^n\,dx = \dfrac{x^{n+1}}{n+1}$. Constants stay in front.
**Step:** The base-$2$ term: $\int 3\cdot 2^x\,dx = \dfrac{3\cdot 2^x}{\ln 2}$, so $A = \dfrac{3}{\ln 2} \approx 4.3281$.
**Step:** The $e^x$ term: $\int -4e^x\,dx = -4e^x$, so $B = -4$.
**Step:** The power term: $\int x\,dx = \dfrac{x^2}{2}$, so $D = \dfrac12$.
**Step:** Check: differentiating $\dfrac{3\cdot 2^x}{\ln 2} - 4e^x + \dfrac{x^2}{2}$ gives $3\cdot 2^x - 4e^x + x$.
