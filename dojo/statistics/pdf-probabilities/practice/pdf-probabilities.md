:: id=pdf-probabilities-01 kp=pdf-probabilities d=1 section=pdf-probabilities-sec1
? $X$ has pdf $f(x) = \dfrac{x}{18}$ for $0 \le x \le 6$, and $0$ otherwise. Find $P(1 < X < 4)$.

**Answer:** \frac{5}{12}
**Tolerance:** 0.00005

**Solution:**
**Step:** For a continuous variable with pdf $f$, $P(a < X < b) = \int_a^b f(x)\,dx$, the area under the curve between $a$ and $b$. Here $a = 1$ and $b = 4$, both inside the support $[0, 6]$.
**Step:** Set up: $P(1 < X < 4) = \displaystyle\int_1^4 \frac{x}{18}\,dx$.
**Step:** Integrate: $\displaystyle\frac{1}{18}\cdot\frac{x^2}{2}\Big|_1^4 = \frac{1}{36}(16 - 1) = \frac{15}{36} = \frac{5}{12}$.

---

:: id=pdf-probabilities-02 kp=pdf-probabilities d=2 section=pdf-probabilities-sec1
? $X$ has pdf $f(x) = \dfrac34(1 - x^2)$ for $-1 \le x \le 1$, and $0$ otherwise. Find $P\left(0 \le X < \tfrac12\right)$.

**Answer:** \frac{11}{32}
**Tolerance:** 0.00005

**Solution:**
**Step:** The probability is the area under $f$ over the interval: $P(a \le X < b) = \int_a^b f(x)\,dx$. Because single values have probability $0$, it does not matter that one end is open.
**Step:** Here $a = 0$ and $b = \frac12$, so $P = \displaystyle\int_0^{1/2} \frac34(1 - x^2)\,dx$.
**Step:** An antiderivative of $1 - x^2$ is $x - \frac{x^3}{3}$. At $x = \frac12$ it is $\frac12 - \frac{1}{24} = \frac{11}{24}$, and at $x = 0$ it is $0$.
**Step:** Multiply by the constant: $\frac34\cdot\frac{11}{24} = \frac{11}{32}$.

---

:: id=pdf-probabilities-03 kp=pdf-probabilities d=2 section=pdf-probabilities-sec1
? $X$ has pdf $f(x) = \dfrac{x^2 + 1}{12}$ for $0 \le x \le 3$, and $0$ otherwise. Find $P(1 < X < 2)$.

**Answer:** \frac{5}{18}
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $P(a < X < b) = \int_a^b f(x)\,dx$. Both $1$ and $2$ lie inside the support $[0, 3]$, so we integrate the given formula directly.
**Step:** Set up: $P(1 < X < 2) = \displaystyle\frac{1}{12}\int_1^2 (x^2 + 1)\,dx$, taking the constant out of the integral.
**Step:** An antiderivative of $x^2 + 1$ is $\frac{x^3}{3} + x$. At $x = 2$ it is $\frac83 + 2 = \frac{14}{3}$, and at $x = 1$ it is $\frac13 + 1 = \frac43$. The difference is $\frac{10}{3}$.
**Step:** Multiply: $\frac{1}{12}\cdot\frac{10}{3} = \frac{10}{36} = \frac{5}{18}$.

---

:: id=pdf-probabilities-04 kp=pdf-probabilities d=3 section=pdf-probabilities-sec1
? $X$ has pdf $f(x) = \dfrac{3}{16}\sqrt{x}$ for $0 \le x \le 4$, and $0$ otherwise. Find $P(1 < X < 4)$.

**Answer:** \frac{7}{8}
**Tolerance:** 0.00005

**Solution:**
**Step:** The probability is $\displaystyle\int_1^4 f(x)\,dx$, the area under $f$ between $1$ and $4$. Rewrite $\sqrt{x}$ as $x^{1/2}$ so the power rule applies.
**Step:** An antiderivative of $\frac{3}{16}x^{1/2}$ is $\frac{3}{16}\cdot\frac23 x^{3/2} = \frac18 x^{3/2}$.
**Step:** Evaluate: $4^{3/2} = 8$ and $1^{3/2} = 1$, so $P(1 < X < 4) = \frac18(8 - 1) = \frac78$.
**Step:** Check: the whole support $[0, 4]$ gives $\frac18\cdot 8 = 1$, and removing $[0, 1]$ (which has area $\frac18$) leaves $\frac78$. The two routes agree.

---

:: id=pdf-probabilities-05 kp=pdf-probabilities d=2 section=pdf-probabilities-sec1
? $X$ has pdf $f(x) = \dfrac{2x}{25}$ for $0 \le x \le 5$, and $0$ otherwise. Fill in the working for $P(2 < X < 4)$.

**Template:** $P(2 < X < 4) = \displaystyle\int_{\blank{2}}^{\blank{4}} \dfrac{2x}{25}\,dx = \left[\dfrac{x^{\blank{2}}}{\blank{25}}\right]_2^4$

**Solution:**
**Step:** For a continuous variable, $P(a < X < b) = \int_a^b f(x)\,dx$, the area under $f$ between $a$ and $b$. Here $a = 2$ and $b = 4$, so those are the limits of integration.
**Step:** The antiderivative of $\frac{2x}{25}$ is $\frac{2}{25}\cdot\frac{x^2}{2} = \frac{x^2}{25}$, so the exponent is $2$ and the denominator is $25$.
**Step:** Evaluating gives $\frac{16 - 4}{25} = \frac{12}{25}$, which is $P(2 < X < 4)$.

---

:: id=pdf-probabilities-06 kp=pdf-probabilities d=2 section=pdf-probabilities-sec1
? $X$ has pdf $f(x) = \dfrac{3x^2}{64}$ for $0 \le x \le 4$, and $0$ otherwise. Find $P(1 < X < 3)$.

**Answer:** \frac{13}{32}
**Tolerance:** 0.00005

**Solution:**
**Step:** For a pdf, $P(a < X < b) = \int_a^b f(x)\,dx$. Both $1$ and $3$ lie inside the support $[0, 4]$, so we integrate the formula between them.
**Step:** Set up: $P(1 < X < 3) = \displaystyle\int_1^3 \frac{3x^2}{64}\,dx$. An antiderivative of $\frac{3x^2}{64}$ is $\frac{x^3}{64}$.
**Step:** Evaluate: $\displaystyle\frac{x^3}{64}\Big|_1^3 = \frac{27 - 1}{64} = \frac{26}{64} = \frac{13}{32}$.

---

:: id=pdf-probabilities-07 kp=pdf-probabilities d=4 section=pdf-probabilities-sec1
? $X$ has pdf $f(x) = \dfrac12 \sin x$ for $0 \le x \le \pi$, and $0$ otherwise. Find $P\left(\dfrac{\pi}{3} < X < \dfrac{\pi}{2}\right)$.

**Answer:** \frac{1}{4}
**Tolerance:** 0.00005

**Solution:**
**Step:** The probability is the area under $f$ between the two limits: $\displaystyle P = \int_{\pi/3}^{\pi/2} \frac12 \sin x\,dx$. Both limits lie inside the support $[0, \pi]$.
**Step:** An antiderivative of $\sin x$ is $-\cos x$, so the integral is $\displaystyle\frac12\Big[-\cos x\Big]_{\pi/3}^{\pi/2}$.
**Step:** Evaluate the cosines: $\cos\frac{\pi}{2} = 0$ and $\cos\frac{\pi}{3} = \frac12$. So the bracket is $-0 - \left(-\frac12\right) = \frac12$.
**Step:** Multiply by the constant: $\frac12\cdot\frac12 = \frac14$. Check: the whole support gives $\frac12\big[-\cos x\big]_0^\pi = \frac12\cdot 2 = 1$, so $f$ is a valid pdf.

---

:: id=pdf-probabilities-08 kp=pdf-probabilities d=3 section=pdf-probabilities-sec1
? $X$ has pdf $f(x) = \dfrac{1}{x}$ for $1 \le x \le e$, and $0$ otherwise. Find $P(1.5 < X < 2.5)$, to $4$ decimal places.

**Answer:** 0.5108
**Tolerance:** 0.00005

**Solution:**
**Step:** The probability is $\displaystyle\int_{1.5}^{2.5} \frac1x\,dx$, the area under $f$ between $1.5$ and $2.5$. Both lie inside the support $[1, e]$, since $e \approx 2.718$.
**Step:** An antiderivative of $\frac1x$ is $\ln x$, so the area is $\ln 2.5 - \ln 1.5$.
**Step:** Combine the logarithms: $\ln 2.5 - \ln 1.5 = \ln\dfrac{2.5}{1.5} = \ln\dfrac53$.
**Step:** Evaluate: $\ln\frac53 \approx 0.5108$. Check: the whole support gives $\ln e - \ln 1 = 1$, so the density is valid.

---

:: id=pdf-probabilities-09 kp=pdf-probabilities d=1 section=pdf-probabilities-sec2
? $X$ has pdf $f(x) = \dfrac{x}{12}$ for $1 \le x \le 5$, and $0$ otherwise. Find $P(X \le 3)$.

**Answer:** \frac{1}{3}
**Tolerance:** 0.00005

**Solution:**
**Step:** $P(X \le 3)$ is the area to the left of $3$. But $f(x) = 0$ for $x < 1$, so no area accumulates there. The area runs from $x = 1$ to $x = 3$.
**Step:** Set up: $P(X \le 3) = \displaystyle\int_1^3 \frac{x}{12}\,dx$.
**Step:** Integrate: $\displaystyle\frac{1}{12}\cdot\frac{x^2}{2}\Big|_1^3 = \frac{1}{24}(9 - 1) = \frac{8}{24} = \frac13$.

---

:: id=pdf-probabilities-10 kp=pdf-probabilities d=2 section=pdf-probabilities-sec2
? $X$ has pdf $f(x) = \dfrac{3}{32}\,x(4 - x)$ for $0 \le x \le 4$, and $0$ otherwise. Find $P(X \ge 1)$.

**Answer:** \frac{27}{32}
**Tolerance:** 0.00005

**Solution:**
**Step:** $P(X \ge 1)$ is the area to the right of $1$. The density is $0$ beyond $x = 4$, so the area runs from $1$ to $4$ and no further.
**Step:** Set up: $P(X \ge 1) = \displaystyle\frac{3}{32}\int_1^4 (4x - x^2)\,dx$.
**Step:** An antiderivative of $4x - x^2$ is $2x^2 - \frac{x^3}{3}$. At $x = 4$ it is $32 - \frac{64}{3} = \frac{32}{3}$. At $x = 1$ it is $2 - \frac13 = \frac53$. The difference is $9$.
**Step:** Multiply: $\frac{3}{32}\cdot 9 = \frac{27}{32}$. Check with the complement: $P(X < 1) = \frac{3}{32}\cdot\frac53 = \frac{5}{32}$, and $1 - \frac{5}{32} = \frac{27}{32}$.

---

:: id=pdf-probabilities-11 kp=pdf-probabilities d=3 section=pdf-probabilities-sec2
? $X$ has pdf $f(x) = \dfrac{x}{12}$ for $1 \le x \le 5$, and $0$ otherwise. Find $P(2 \le X \le 7)$.

**Answer:** \frac{7}{8}
**Tolerance:** 0.00005

**Solution:**
**Step:** The probability is the area under $f$ between $2$ and $7$. The support ends at $5$, and $f = 0$ for $x > 5$, so the stretch from $5$ to $7$ adds nothing. The area really runs from $2$ to $5$.
**Step:** Set up: $P(2 \le X \le 7) = \displaystyle\int_2^5 \frac{x}{12}\,dx$.
**Step:** Integrate: $\displaystyle\frac{1}{12}\cdot\frac{x^2}{2}\Big|_2^5 = \frac{1}{24}(25 - 4) = \frac{21}{24}$.
**Step:** Simplify to $\frac78$. Check: the total area over $[1, 5]$ is $\frac{25 - 1}{24} = 1$, and removing $[1, 2]$ (area $\frac{3}{24}$) leaves $\frac{21}{24}$. Using $7$ as the limit would have been a trap.

---

:: id=pdf-probabilities-12 kp=pdf-probabilities d=3 section=pdf-probabilities-sec2
? $X$ has pdf $f(x) = \dfrac{4}{x^5}$ for $x \ge 1$, and $0$ otherwise. Find $P(X < 2)$.

**Answer:** \frac{15}{16}
**Tolerance:** 0.00005

**Solution:**
**Step:** $P(X < 2)$ is the area to the left of $2$. The density is $0$ for $x < 1$, so no area accumulates there and the area runs from $1$ to $2$: $\displaystyle\int_1^2 4x^{-5}\,dx$.
**Step:** An antiderivative of $4x^{-5}$ is $-x^{-4} = -\frac{1}{x^4}$.
**Step:** At $x = 2$ it is $-\frac{1}{16}$, and at $x = 1$ it is $-1$. The area is $-\frac{1}{16} + 1 = \frac{15}{16}$.
**Step:** Check: the answer is below $1$, and it is large because this density is tallest at $x = 1$ ($f(1) = 4$) and falls away fast, so most of its area sits between $1$ and $2$.

---

:: id=pdf-probabilities-13 kp=pdf-probabilities d=1 section=pdf-probabilities-sec2
? $X$ has pdf $f(x) = \dfrac{2x + 1}{12}$ for $0 \le x \le 3$, and $0$ otherwise. Find $P(X \le 2)$.

**Answer:** \frac{1}{2}
**Tolerance:** 0.00005

**Solution:**
**Step:** $P(X \le 2)$ is the area to the left of $2$. The density is $0$ for $x < 0$, so the area starts at the start of the support, $x = 0$.
**Step:** Set up: $P(X \le 2) = \displaystyle\int_0^2 \frac{2x + 1}{12}\,dx$. An antiderivative of $2x + 1$ is $x^2 + x$.
**Step:** Evaluate: $\displaystyle\frac{1}{12}\Big[x^2 + x\Big]_0^2 = \frac{1}{12}(4 + 2) = \frac{6}{12} = \frac12$.

---

:: id=pdf-probabilities-14 kp=pdf-probabilities d=2 section=pdf-probabilities-sec2
? $X$ has pdf $f(x) = \dfrac{2x + 1}{12}$ for $0 \le x \le 3$, and $0$ otherwise. Find $P(X > 1)$.

**Answer:** \frac{5}{6}
**Tolerance:** 0.00005

**Solution:**
**Step:** $P(X > 1)$ is the area to the right of $1$. The density is $0$ beyond $x = 3$, so the area stops at the end of the support: $P(X > 1) = \displaystyle\int_1^3 \frac{2x + 1}{12}\,dx$.
**Step:** An antiderivative of $\frac{2x + 1}{12}$ is $\frac{x^2 + x}{12}$. At $x = 3$ it is $\frac{12}{12} = 1$, and at $x = 1$ it is $\frac{2}{12}$.
**Step:** Subtract: $1 - \frac{2}{12} = \frac{10}{12} = \frac56$. Using $\infty$ as the upper limit would give the same area, because $f$ adds nothing past $3$.

---

:: id=pdf-probabilities-15 kp=pdf-probabilities d=4 section=pdf-probabilities-sec2
? $X$ has pdf $f(x) = \dfrac{3}{x^2}$ for $1.5 \le x \le 3$, and $0$ otherwise. Find $P(0 < X < 2)$.

**Answer:** \frac{1}{2}
**Tolerance:** 0.00005

**Solution:**
**Step:** The probability is the area under $f$ between $0$ and $2$. The support starts at $1.5$, and $f = 0$ below it, so the stretch from $0$ to $1.5$ adds nothing. The area runs from $1.5$ to $2$.
**Step:** Set up: $P(0 < X < 2) = \displaystyle\int_{1.5}^2 \frac{3}{x^2}\,dx$. An antiderivative of $3x^{-2}$ is $-\frac{3}{x}$.
**Step:** Evaluate: at $x = 2$ the antiderivative is $-\frac32$, and at $x = 1.5$ it is $-\frac{3}{1.5} = -2$. The area is $-\frac32 + 2 = \frac12$.
**Step:** Check: the whole support gives $-\frac33 + 2 = 1$, so $f$ is a valid pdf. Integrating from $0$ would have failed, because $\frac{3}{x^2}$ blows up there: the support is what tells you where to start.

---

:: id=pdf-probabilities-16 kp=pdf-probabilities d=3 section=pdf-probabilities-sec2
? $X$ has pdf $f(x) = \dfrac{2}{x^2}$ for $1 \le x \le 2$, and $0$ otherwise. Find $P(-1 \le X \le 1.25)$.

**Answer:** \frac{2}{5}
**Tolerance:** 0.00005

**Solution:**
**Step:** The probability is the area under $f$ between $-1$ and $1.25$. The density is $0$ below the start of the support at $1$, so the area runs from $1$ to $1.25$.
**Step:** Set up: $P(-1 \le X \le 1.25) = \displaystyle\int_1^{1.25} \frac{2}{x^2}\,dx$. An antiderivative of $2x^{-2}$ is $-\frac{2}{x}$.
**Step:** Evaluate: at $x = 1.25$ it is $-\frac{2}{1.25} = -1.6$, and at $x = 1$ it is $-2$. The area is $-1.6 + 2 = 0.4$.
**Step:** So the probability is $0.4 = \frac25$. The lower limit $-1$ only signals "start from the beginning of the support".

---

:: id=pdf-probabilities-17 kp=pdf-probabilities d=1 section=pdf-probabilities-sec3
? $X$ has pdf

$$f(x) = \begin{cases} \dfrac{x}{2}, & 0 \le x \le 1,\\[4pt] \dfrac38, & 1 < x \le 3,\\[4pt] 0, & \text{otherwise.}\end{cases}$$

Find $P(0 < X < 1)$.

**Answer:** \frac{1}{4}
**Tolerance:** 0.00005

**Solution:**
**Step:** The probability is the area under $f$ between $0$ and $1$. The pdf has two formulas, but the interval $(0, 1)$ falls entirely inside the first one, so we use only $\frac{x}{2}$.
**Step:** Set up: $P(0 < X < 1) = \displaystyle\int_0^1 \frac{x}{2}\,dx$.
**Step:** Integrate: $\displaystyle\frac12\cdot\frac{x^2}{2}\Big|_0^1 = \frac14$.

---

:: id=pdf-probabilities-18 kp=pdf-probabilities d=2 section=pdf-probabilities-sec3
? $X$ has pdf

$$f(x) = \begin{cases} \dfrac{x}{2}, & 0 \le x \le 1,\\[4pt] \dfrac38, & 1 < x \le 3,\\[4pt] 0, & \text{otherwise.}\end{cases}$$

Find $P\left(\tfrac12 \le X \le 2\right)$.

**Answer:** \frac{9}{16}
**Tolerance:** 0.00005

**Solution:**
**Step:** The formula for $f$ changes at $x = 1$, which sits inside the interval $[\frac12, 2]$. So we split the integral at $1$ and use the right formula on each part: $\displaystyle\int_{1/2}^{1} \frac{x}{2}\,dx + \int_1^2 \frac38\,dx$.
**Step:** First piece: $\displaystyle\frac12\cdot\frac{x^2}{2}\Big|_{1/2}^{1} = \frac14\left(1 - \frac14\right) = \frac{3}{16}$.
**Step:** Second piece: $\displaystyle\frac38\cdot(2 - 1) = \frac38 = \frac{6}{16}$.
**Step:** Add the two areas: $\frac{3}{16} + \frac{6}{16} = \frac{9}{16}$.

---

:: id=pdf-probabilities-19 kp=pdf-probabilities d=3 section=pdf-probabilities-sec3
? $X$ has pdf

$$f(x) = \begin{cases} \dfrac{x}{8}, & 0 \le x < 2,\\[4pt] \dfrac{6 - x}{8}, & 2 \le x \le 4,\\[4pt] 0, & \text{otherwise.}\end{cases}$$

Find $P(1 \le X \le 3)$.

**Answer:** \frac{5}{8}
**Tolerance:** 0.00005

**Solution:**
**Step:** The probability is the area under $f$ from $1$ to $3$. The formula changes at $x = 2$, inside this interval, so we split there: $P = \displaystyle\int_1^2 \frac{x}{8}\,dx + \int_2^3 \frac{6 - x}{8}\,dx$.
**Step:** First piece: $\displaystyle\frac18\cdot\frac{x^2}{2}\Big|_1^2 = \frac{1}{16}(4 - 1) = \frac{3}{16}$.
**Step:** Second piece: an antiderivative of $6 - x$ is $6x - \frac{x^2}{2}$. At $x = 3$ it is $18 - 4.5 = 13.5$, and at $x = 2$ it is $12 - 2 = 10$. The difference is $3.5$, so the piece is $\frac{3.5}{8} = \frac{7}{16}$.
**Step:** Add: $\frac{3}{16} + \frac{7}{16} = \frac{10}{16} = \frac58$.

---

:: id=pdf-probabilities-20 kp=pdf-probabilities d=3 section=pdf-probabilities-sec3
? $X$ has pdf

$$f(x) = \begin{cases} \dfrac14, & 0 \le x < 2,\\[4pt] \dfrac{4 - x}{4}, & 2 \le x \le 4,\\[4pt] 0, & \text{otherwise.}\end{cases}$$

Find $P(1 \le X \le 3)$.

**Answer:** \frac{5}{8}
**Tolerance:** 0.00005

**Solution:**
**Step:** The probability is the area under $f$ from $1$ to $3$. The formula changes at $x = 2$, inside the interval, so split there: $\displaystyle\int_1^2 \frac14\,dx + \int_2^3 \frac{4 - x}{4}\,dx$.
**Step:** First piece: the density is the constant $\frac14$ over a width of $1$, so the area is $\frac14$.
**Step:** Second piece: an antiderivative of $4 - x$ is $4x - \frac{x^2}{2}$. At $x = 3$ it is $12 - 4.5 = 7.5$, and at $x = 2$ it is $8 - 2 = 6$. The difference is $1.5$, so the piece is $\frac{1.5}{4} = \frac38$.
**Step:** Add: $\frac14 + \frac38 = \frac28 + \frac38 = \frac58$.

---

:: id=pdf-probabilities-21 kp=pdf-probabilities d=4 section=pdf-probabilities-sec3
? $X$ has pdf

$$f(x) = \begin{cases} \dfrac14, & 0 \le x < 2,\\[4pt] \dfrac{4 - x}{4}, & 2 \le x \le 4,\\[4pt] 0, & \text{otherwise.}\end{cases}$$

Find $P(X < 3.5)$.

**Answer:** \frac{31}{32}
**Tolerance:** 0.00005

**Solution:**
**Step:** $P(X < 3.5)$ is the area to the left of $3.5$. The density is $0$ below $0$, so the area runs from $0$ to $3.5$, and the formula changes at $2$: $\displaystyle\int_0^2 \frac14\,dx + \int_2^{3.5} \frac{4 - x}{4}\,dx$.
**Step:** First piece: a constant $\frac14$ over a width of $2$ gives an area of $\frac12$.
**Step:** Second piece: with the antiderivative $4x - \frac{x^2}{2}$, the value at $3.5$ is $14 - 6.125 = 7.875$ and at $2$ it is $6$. The difference is $1.875$, so the piece is $\frac{1.875}{4} = 0.46875$.
**Step:** Add: $0.5 + 0.46875 = 0.96875 = \frac{31}{32}$. Check with the complement: $P(X \ge 3.5) = \int_{3.5}^4 \frac{4 - x}{4}\,dx = \frac{1}{32}$, and $1 - \frac{1}{32} = \frac{31}{32}$.

---

:: id=pdf-probabilities-22 kp=pdf-probabilities d=3 section=pdf-probabilities-sec3
? $X$ has pdf

$$f(x) = \begin{cases} \dfrac{x}{4}, & 0 \le x < 2,\\[4pt] \dfrac14, & 2 \le x \le 4,\\[4pt] 0, & \text{otherwise.}\end{cases}$$

Find $P(1.5 < X < 3.5)$.

**Answer:** \frac{19}{32}
**Tolerance:** 0.00005

**Solution:**
**Step:** The probability is the area under $f$ from $1.5$ to $3.5$. The formula changes at $x = 2$, inside the interval, so split there: $\displaystyle\int_{1.5}^2 \frac{x}{4}\,dx + \int_2^{3.5} \frac14\,dx$.
**Step:** First piece: $\displaystyle\frac14\cdot\frac{x^2}{2}\Big|_{1.5}^2 = \frac18(4 - 2.25) = \frac{1.75}{8} = \frac{7}{32}$.
**Step:** Second piece: a constant $\frac14$ over a width of $1.5$ gives $\frac{1.5}{4} = \frac38 = \frac{12}{32}$.
**Step:** Add: $\frac{7}{32} + \frac{12}{32} = \frac{19}{32}$.
