:: id=taylor-polynomials-01 kp=taylor-polynomials d=1 section=taylor-polynomials-sec1
? Find the Maclaurin polynomial of degree $2$ of $f(x) = e^{-x}$.

**Answer:** 1-x+\frac{x^2}{2}

**Solution:**
**Step:** Each derivative of $e^{-x}$ brings out a factor $-1$: $f(0) = 1$, $f'(0) = -1$ and $f''(0) = 1$.
**Step:** Divide each value by $k!$: the coefficients are $1$, $-1$ and $\frac12$.
**Step:** Attach the powers of $x$: $P_2(x) = 1 - x + \frac{x^2}{2}$. It is the series of $e^x$ with $x$ replaced by $-x$.

---

:: id=taylor-polynomials-02 kp=taylor-polynomials d=2 section=taylor-polynomials-sec1
? **From Stewart §2.9, Laboratory Project.** Find the Taylor polynomial of degree $2$ of $f(x) = \sqrt{x + 3}$ at $a = 1$.

**Answer:** 2+\frac{x-1}{4}-\frac{(x-1)^2}{64}

**Solution:**
**Step:** Write $f(x) = (x + 3)^{1/2}$. Then $f'(x) = \frac12(x + 3)^{-1/2}$ and $f''(x) = -\frac14(x + 3)^{-3/2}$.
**Step:** At $a = 1$, where $x + 3 = 4$: $f(1) = 2$, $f'(1) = \frac12\cdot\frac12 = \frac14$ and $f''(1) = -\frac14\cdot\frac18 = -\frac{1}{32}$.
**Step:** Divide by $k!$: $c_0 = 2$, $c_1 = \frac14$, $c_2 = \frac{-1/32}{2} = -\frac{1}{64}$.
**Step:** So $P_2(x) = 2 + \frac{x - 1}{4} - \frac{(x - 1)^2}{64}$. Its first two terms are the tangent line from the linear approximation lesson.

---

:: id=taylor-polynomials-03 kp=taylor-polynomials d=2 section=taylor-polynomials-sec2
? Use the Maclaurin polynomial of degree $2$ of $e^x$ to approximate $e^{0.2}$.

**Answer:** 1.22
**Tolerance:** 0.0005

**Solution:**
**Step:** All derivatives of $e^x$ equal $1$ at $0$, so $P_2(x) = 1 + x + \frac{x^2}{2}$.
**Step:** Evaluate at $0.2$: $P_2(0.2) = 1 + 0.2 + \frac{0.04}{2} = 1.22$.
**Step:** The true value is $1.22140\ldots$. The error, about $0.0014$, is close to the next term $\frac{(0.2)^3}{6} \approx 0.0013$.

---

:: id=taylor-polynomials-04 kp=taylor-polynomials d=2 section=taylor-polynomials-sec1
? **From Stewart §11.10 #5.** Find the Maclaurin polynomial of degree $4$ of $f(x) = xe^x$ (its first four nonzero terms).

**Answer:** x+x^2+\frac{x^3}{2}+\frac{x^4}{6}

**Solution:**
**Step:** By the Product Rule, repeated: $f'(x) = (x + 1)e^x$, $f''(x) = (x + 2)e^x$, and in general $f^{(k)}(x) = (x + k)e^x$.
**Step:** So $f^{(k)}(0) = k$: the values are $0, 1, 2, 3, 4$.
**Step:** Divide by $k!$: $c_1 = 1$, $c_2 = \frac22 = 1$, $c_3 = \frac36 = \frac12$, $c_4 = \frac{4}{24} = \frac16$.
**Step:** So $P_4(x) = x + x^2 + \frac{x^3}{2} + \frac{x^4}{6}$. A quicker route: multiply the series of $e^x$ by $x$.

---

:: id=taylor-polynomials-05 kp=taylor-polynomials d=3 section=taylor-polynomials-sec1
? **From Stewart §11.10 #8.** Find the Taylor polynomial of degree $4$ of $f(x) = \ln x$ at $a = 1$.

**Answer:** (x-1)-\frac{(x-1)^2}{2}+\frac{(x-1)^3}{3}-\frac{(x-1)^4}{4}

**Solution:**
**Step:** The derivatives: $f'(x) = x^{-1}$, $f''(x) = -x^{-2}$, $f'''(x) = 2x^{-3}$, $f^{(4)}(x) = -6x^{-4}$.
**Step:** At $a = 1$ every power of $x$ is $1$, so the values are $f(1) = 0$, then $1, -1, 2, -6$.
**Step:** Divide by $k!$: $c_1 = 1$, $c_2 = -\frac12$, $c_3 = \frac26 = \frac13$, $c_4 = -\frac{6}{24} = -\frac14$.
**Step:** So $P_4(x) = (x - 1) - \frac{(x - 1)^2}{2} + \frac{(x - 1)^3}{3} - \frac{(x - 1)^4}{4}$: the coefficients follow the pattern $\frac{(-1)^{k-1}}{k}$.

---

:: id=taylor-polynomials-06 kp=taylor-polynomials d=3 section=taylor-polynomials-sec1
? **From Stewart §11.10 #6.** Find the Taylor polynomial of degree $3$ of $f(x) = \dfrac{1}{1 + x}$ at $a = 2$.

**Answer:** \frac{1}{3}-\frac{x-2}{9}+\frac{(x-2)^2}{27}-\frac{(x-2)^3}{81}

**Solution:**
**Step:** The derivatives follow a pattern: $f^{(k)}(x) = (-1)^kk!\,(1 + x)^{-k-1}$.
**Step:** At $a = 2$, where $1 + x = 3$: $f^{(k)}(2) = \frac{(-1)^kk!}{3^{k+1}}$.
**Step:** Dividing by $k!$ cancels the factorial: $c_k = \frac{(-1)^k}{3^{k+1}}$, giving $\frac13, -\frac19, \frac{1}{27}, -\frac{1}{81}$.
**Step:** So $P_3(x) = \frac13 - \frac{x - 2}{9} + \frac{(x - 2)^2}{27} - \frac{(x - 2)^3}{81}$.

---

:: id=taylor-polynomials-07 kp=taylor-polynomials d=3 section=taylor-polynomials-sec1
? **From Stewart §11.10 #19.** Write $f(x) = x^5 + 2x^3 + x$ in powers of $(x - 2)$. What is the coefficient of $(x - 2)^2$?

**Answer:** 92

**Solution:**
**Step:** The coefficient of $(x - 2)^2$ in the Taylor expansion at $2$ is $c_2 = \frac{f''(2)}{2!}$.
**Step:** Differentiate twice: $f'(x) = 5x^4 + 6x^2 + 1$ and $f''(x) = 20x^3 + 12x$.
**Step:** At $2$: $f''(2) = 160 + 24 = 184$.
**Step:** So $c_2 = \frac{184}{2} = 92$. For a polynomial the Taylor expansion is exact: $f(x) = 50 + 105(x - 2) + 92(x - 2)^2 + 42(x - 2)^3 + 10(x - 2)^4 + (x - 2)^5$.

---

:: id=taylor-polynomials-08 kp=taylor-polynomials d=4 section=taylor-polynomials-sec1
? **From Stewart §11.10 #9.** Find the Taylor polynomial of degree $3$ of $f(x) = \sin x$ at $a = \frac\pi6$.

**Answer:** \frac{1}{2}+\frac{\sqrt{3}}{2}\left(x-\frac{\pi}{6}\right)-\frac{1}{4}\left(x-\frac{\pi}{6}\right)^2-\frac{\sqrt{3}}{12}\left(x-\frac{\pi}{6}\right)^3

**Solution:**
**Step:** The derivatives cycle: $\sin x$, $\cos x$, $-\sin x$, $-\cos x$.
**Step:** At $\frac\pi6$: $\sin\frac\pi6 = \frac12$ and $\cos\frac\pi6 = \frac{\sqrt3}{2}$, so the values are $\frac12, \frac{\sqrt3}{2}, -\frac12, -\frac{\sqrt3}{2}$.
**Step:** Divide by $k!$: $c_0 = \frac12$, $c_1 = \frac{\sqrt3}{2}$, $c_2 = -\frac14$, $c_3 = -\frac{\sqrt3}{12}$.
**Step:** So $P_3(x) = \frac12 + \frac{\sqrt3}{2}\left(x - \frac\pi6\right) - \frac14\left(x - \frac\pi6\right)^2 - \frac{\sqrt3}{12}\left(x - \frac\pi6\right)^3$.

---

:: id=taylor-polynomials-09 kp=taylor-polynomials d=4 section=taylor-polynomials-sec1
? **From Stewart §11.10 #7.** Find the Taylor polynomial of degree $3$ of $f(x) = \sqrt[3]{x}$ at $a = 8$.

**Answer:** 2+\frac{x-8}{12}-\frac{(x-8)^2}{288}+\frac{5(x-8)^3}{20736}

**Solution:**
**Step:** The derivatives: $f' = \frac13x^{-2/3}$, $f'' = -\frac29x^{-5/3}$, $f''' = \frac{10}{27}x^{-8/3}$.
**Step:** At $8$, use $8^{1/3} = 2$: $8^{-2/3} = \frac14$, $8^{-5/3} = \frac{1}{32}$, $8^{-8/3} = \frac{1}{256}$. So the values are $2$, $\frac{1}{12}$, $-\frac{2}{288} = -\frac{1}{144}$ and $\frac{10}{6912} = \frac{5}{3456}$.
**Step:** Divide by $k!$: $c_2 = -\frac{1}{288}$ and $c_3 = \frac{5}{3456\cdot 6} = \frac{5}{20736}$.
**Step:** So $P_3(x) = 2 + \frac{x - 8}{12} - \frac{(x - 8)^2}{288} + \frac{5(x - 8)^3}{20736}$.

---

:: id=taylor-polynomials-10 kp=taylor-polynomials d=4 section=taylor-polynomials-sec2
? **From Stewart §11.10 #49.** Use the Maclaurin polynomial $1 - \frac{x^2}{2}$ of $\cos x$ to approximate $\cos 5^\circ$, to five decimal places.

**Answer:** 0.99619
**Tolerance:** 0.000005

**Solution:**
**Step:** The Maclaurin polynomial needs radians: $5^\circ = \frac{5\pi}{180} = \frac{\pi}{36} \approx 0.0872665$.
**Step:** Evaluate: $1 - \frac12(0.0872665)^2 = 1 - \frac{0.0076154}{2} = 1 - 0.0038077$.
**Step:** So $\cos 5^\circ \approx 0.99619$.
**Step:** Is that accurate enough? For $\cos x$ the degree-2 and degree-3 polynomials are the same, so $|R_3| \le \frac{x^4}{4!} \approx 0.0000024$, which does not change the fifth decimal.

---

:: id=taylor-polynomials-11 kp=taylor-polynomials d=4 section=taylor-polynomials-sec2
? The Maclaurin polynomial of degree $2$ of $e^x$ is used to approximate $e^{0.5}$. Using $e^\xi < 2$ for $0 < \xi < 0.5$, which bound does Taylor's theorem give for the error?

1. $|R_2| < \frac{2(0.5)^3}{6} \approx 0.042$
2. $|R_2| < \frac{(0.5)^2}{2} = 0.125$
3. $|R_2| < 2(0.5)^3 = 0.25$
4. $|R_2| < \frac{(0.5)^3}{6} \approx 0.021$, because $e^\xi = 1$
5. $|R_2| < \frac{2(0.5)^4}{24} \approx 0.005$

**Correct:** 1

**Solution:**
**Step:** For $n = 2$ the remainder is $R_2(x) = \frac{f'''(\xi)}{3!}x^3$, and every derivative of $e^x$ is $e^x$, so $f'''(\xi) = e^\xi$.
**Step:** With $e^\xi < 2$ and $x = 0.5$: $|R_2| < \frac{2}{6}(0.5)^3 = \frac{0.25}{6} \approx 0.042$.
**Step:** Option 4 evaluates $e^\xi$ at $0$, but $\xi$ is unknown, so we must use the largest possible value. Option 5 uses the remainder for degree $3$.
**Step:** Check: $P_2(0.5) = 1.625$ and $e^{0.5} = 1.6487\ldots$, an actual error of $0.024$, inside the bound.

---

:: id=taylor-polynomials-12 kp=taylor-polynomials d=5 section=taylor-polynomials-sec2
? **From Stewart §11.10 #50.** Use the Maclaurin series of $e^x$ to compute $\dfrac{1}{\sqrt[3]{e}}$ correct to five decimal places.

**Answer:** 0.71653
**Tolerance:** 0.000005

**Solution:**
**Step:** Write the number as a value of $e^x$: $\frac{1}{\sqrt[3]e} = e^{-1/3}$, so use $x = -\frac13$ in $1 + x + \frac{x^2}{2!} + \frac{x^3}{3!} + \cdots$.
**Step:** The terms are $1$, $-0.333333$, $0.055556$, $-0.006173$, $0.000514$, $-0.000034$, $0.0000019$.
**Step:** How many terms? The terms alternate in sign and shrink, so the error is less than the first term left out. The next term is $\frac{(1/3)^7}{7!} \approx 0.0000001$, small enough.
**Step:** Adding the seven terms gives $0.716531$.
**Step:** So $\frac{1}{\sqrt[3]e} \approx 0.71653$.

---

:: id=taylor-polynomials-13 kp=taylor-polynomials d=5 section=taylor-polynomials-sec1
? **From Stewart §11.10 #82.** If $f(x) = (1 + x^3)^{30}$, what is $f^{(58)}(0)$?

**Answer:** 0

**Solution:**
**Step:** Differentiating $58$ times by hand is hopeless. Instead use the link between derivatives and coefficients: $f^{(58)}(0) = 58!\,c_{58}$, where $c_{58}$ is the coefficient of $x^{58}$ in the Maclaurin expansion.
**Step:** Expanding $(1 + x^3)^{30}$ with the binomial theorem gives only powers $x^{3k}$: $1 + 30x^3 + \binom{30}{2}x^6 + \cdots + x^{90}$.
**Step:** A polynomial is its own Maclaurin series, so these are exactly the coefficients $c_n$.
**Step:** $58$ is not a multiple of $3$, so there is no $x^{58}$ term and $c_{58} = 0$.
**Step:** Therefore $f^{(58)}(0) = 58!\cdot 0 = 0$.
