:: id=continuous-cdf-01 kp=continuous-cdf d=1 section=continuous-cdf-sec1
? $X$ has pdf $f(x) = \dfrac{3}{x^4}$ for $x \ge 1$, and $0$ for $x < 1$. Its CDF is $F(x) = 0$ for $x < 1$ and $F(x) = h(x)$ for $x \ge 1$. Find $h(x)$.

**Answer:** 1-\frac{1}{x^3}

**Solution:**
**Step:** The CDF of a continuous variable is the area collected so far: $F(x) = P(X \le x) = \displaystyle\int_{-\infty}^x f(t)\,dt$. The dummy variable is $t$ because $x$ is the upper limit.
**Step:** The density is $0$ below $1$, so for $x \ge 1$ the area starts at $1$: $h(x) = \displaystyle\int_1^x 3t^{-4}\,dt$.
**Step:** An antiderivative of $3t^{-4}$ is $-t^{-3}$, so $h(x) = \Big[-t^{-3}\Big]_1^x = -x^{-3} + 1 = 1 - \dfrac{1}{x^3}$.
**Step:** Check: $h(1) = 0$, so the pieces join, and $h(x) \to 1$ as $x \to \infty$.

---

:: id=continuous-cdf-02 kp=continuous-cdf d=1 section=continuous-cdf-sec3
? $X$ has pdf $f(x) = \dfrac{x}{8}$ for $0 \le x \le 4$, and $0$ otherwise. Its CDF is $0$ for $x < 0$, $h(x)$ for $0 \le x \le 4$ and $1$ for $x > 4$. Find $h(x)$.

**Answer:** \frac{x^2}{16}

**Solution:**
**Step:** For a density on a bounded interval, the CDF has three regions: $0$ before the support, $1$ after it, and in between the area collected so far, $F(x) = \int_0^x f(t)\,dt$ here.
**Step:** In the middle region, $h(x) = \displaystyle\int_0^x \frac{t}{8}\,dt$.
**Step:** Integrate: $\displaystyle\frac18\cdot\frac{t^2}{2}\Big|_0^x = \frac{x^2}{16}$.
**Step:** Check: $h(4) = \frac{16}{16} = 1$, which matches the top piece.

---

:: id=continuous-cdf-03 kp=continuous-cdf d=1 section=continuous-cdf-sec3
? $X$ has pdf $f(x) = \dfrac{3x^2}{8}$ for $0 \le x \le 2$, and $0$ otherwise. Its CDF is $0$ for $x < 0$, $h(x)$ for $0 \le x \le 2$ and $1$ for $x > 2$. Find $h(x)$.

**Answer:** \frac{x^3}{8}

**Solution:**
**Step:** Recall that $F(x) = \int_{-\infty}^x f(t)\,dt$. Below the support nothing accumulates, so for $0 \le x \le 2$ we integrate from $0$ to $x$.
**Step:** Set up: $h(x) = \displaystyle\int_0^x \frac{3t^2}{8}\,dt$.
**Step:** Integrate: $\displaystyle\frac38\cdot\frac{t^3}{3}\Big|_0^x = \frac{x^3}{8}$.
**Step:** Check: $h(2) = \frac{8}{8} = 1$, so the middle piece reaches $1$ exactly where the top piece begins.

---

:: id=continuous-cdf-04 kp=continuous-cdf d=1 section=continuous-cdf-sec1
? $X$ has pdf $f(x) = \dfrac{2}{x^3}$ for $x \ge 1$, and $0$ for $x < 1$. Its CDF is $F(x) = 0$ for $x < 1$ and $F(x) = h(x)$ for $x \ge 1$. Find $h(x)$.

**Answer:** 1-\frac{1}{x^2}

**Solution:**
**Step:** Recall $F(x) = P(X \le x) = \displaystyle\int_{-\infty}^x f(t)\,dt$. The density is $0$ for $t < 1$, so for $x \ge 1$ the area builds from $t = 1$.
**Step:** Set up: $h(x) = \displaystyle\int_1^x 2t^{-3}\,dt$.
**Step:** An antiderivative of $2t^{-3}$ is $-t^{-2}$, so $h(x) = -x^{-2} + 1 = 1 - \dfrac{1}{x^2}$.
**Step:** Check: $h(1) = 0$, and $h(x) \to 1$ as $x \to \infty$, as a CDF must.

---

:: id=continuous-cdf-05 kp=continuous-cdf d=2 section=continuous-cdf-sec1
? $X$ has pdf $f(x) = 5e^{-5x}$ for $x \ge 0$, and $0$ for $x < 0$. Its CDF is $F(x) = 0$ for $x < 0$ and $F(x) = h(x)$ for $x \ge 0$. Find $h(x)$.

**Answer:** 1-e^{-5x}

**Solution:**
**Step:** The CDF is $F(x) = \displaystyle\int_{-\infty}^x f(t)\,dt$. The density vanishes for $t < 0$, so for $x \ge 0$ the area starts accumulating at $0$.
**Step:** Set up: $h(x) = \displaystyle\int_0^x 5e^{-5t}\,dt$.
**Step:** An antiderivative of $5e^{-5t}$ is $-e^{-5t}$ (the $5$ cancels the factor from the chain rule). So $h(x) = \Big[-e^{-5t}\Big]_0^x = -e^{-5x} + 1$.
**Step:** Check: $h(0) = 0$, and $h(x) \to 1$ as $x \to \infty$.

---

:: id=continuous-cdf-06 kp=continuous-cdf d=2 section=continuous-cdf-sec3
? $X$ has pdf $f(x) = \dfrac{2}{21}(x + 1)$ for $1 \le x \le 4$, and $0$ otherwise. Its CDF is $0$ for $x < 1$, $h(x)$ for $1 \le x \le 4$ and $1$ for $x > 4$. Find $h(x)$.

**Answer:** \frac{x^2+2x-3}{21}

**Solution:**
**Step:** On a bounded support, the middle piece of the CDF is the area collected from the left end: $h(x) = \displaystyle\int_1^x f(t)\,dt$. The support starts at $1$, not $0$, so that is the lower limit.
**Step:** Set up: $h(x) = \displaystyle\frac{2}{21}\int_1^x (t + 1)\,dt$.
**Step:** An antiderivative of $t + 1$ is $\frac{t^2}{2} + t$. At $t = x$ it is $\frac{x^2}{2} + x$, and at $t = 1$ it is $\frac32$. So $h(x) = \frac{2}{21}\left(\frac{x^2}{2} + x - \frac32\right) = \frac{x^2 + 2x - 3}{21}$.
**Step:** Check: $h(1) = \frac{1 + 2 - 3}{21} = 0$ and $h(4) = \frac{16 + 8 - 3}{21} = 1$.

---

:: id=continuous-cdf-07 kp=continuous-cdf d=3 section=continuous-cdf-sec1
? $X$ has pdf $f(x) = e^{-(x - 3)}$ for $x \ge 3$, and $0$ for $x < 3$. Its CDF is $F(x) = 0$ for $x < 3$ and $F(x) = h(x)$ for $x \ge 3$. Find $h(x)$.

**Answer:** 1-e^{-(x-3)}

**Solution:**
**Step:** Recall $F(x) = \displaystyle\int_{-\infty}^x f(t)\,dt$. The density is $0$ below $3$, so for $x \ge 3$ the area starts at $3$, not at $0$.
**Step:** Set up: $h(x) = \displaystyle\int_3^x e^{-(t - 3)}\,dt$.
**Step:** An antiderivative of $e^{-(t-3)}$ is $-e^{-(t-3)}$, because the inner derivative of $-(t - 3)$ is $-1$.
**Step:** Evaluate: $h(x) = \Big[-e^{-(t-3)}\Big]_3^x = -e^{-(x-3)} + e^{0} = 1 - e^{-(x-3)}$.
**Step:** Check: $h(3) = 1 - 1 = 0$, so the CDF starts at $0$ exactly where the density starts.

---

:: id=continuous-cdf-08 kp=continuous-cdf d=2 section=continuous-cdf-sec2
? $X$ has pdf $f(x) = \dfrac16 e^{-|x|/3}$ for all real $x$. Its CDF is $F(x) = \tfrac12 e^{x/3}$ for $x < 0$ and $F(x) = h(x)$ for $x \ge 0$. Find $h(x)$.

**Answer:** 1-\frac{1}{2}e^{-x/3}

**Solution:**
**Step:** For $x \ge 0$ the CDF collects the area to the left of $0$ and then the area from $0$ to $x$: $F(x) = F(0) + \int_0^x f(t)\,dt$. The first piece of the given CDF tells us $F(0) = \frac12 e^0 = \frac12$.
**Step:** For $t \ge 0$, $|t| = t$, so $f(t) = \frac16 e^{-t/3}$ and $\displaystyle\int_0^x \frac16 e^{-t/3}\,dt = \Big[-\tfrac12 e^{-t/3}\Big]_0^x = \tfrac12 - \tfrac12 e^{-x/3}$.
**Step:** Add the two parts: $h(x) = \frac12 + \frac12 - \frac12 e^{-x/3} = 1 - \frac12 e^{-x/3}$.
**Step:** Check: $h(0) = \frac12$, matching the left piece, and $h(x) \to 1$.

---

:: id=continuous-cdf-09 kp=continuous-cdf d=3 section=continuous-cdf-sec3
? $X$ has pdf $f(x) = \dfrac{1}{2\sqrt{x}}$ for $0 < x \le 1$, and $0$ otherwise. Its CDF is $0$ for $x \le 0$, $h(x)$ for $0 < x \le 1$ and $1$ for $x > 1$. Find $h(x)$.

**Answer:** \sqrt{x}

**Solution:**
**Step:** For $0 < x \le 1$ the CDF is the area collected from $0$: $h(x) = \displaystyle\int_0^x \frac{1}{2\sqrt{t}}\,dt$. Note that $f$ blows up at $0$, but the area is still finite.
**Step:** Rewrite the integrand as $\frac12 t^{-1/2}$. An antiderivative is $\frac12\cdot\frac{t^{1/2}}{1/2} = t^{1/2} = \sqrt{t}$.
**Step:** Evaluate: $h(x) = \sqrt{x} - \sqrt{0} = \sqrt{x}$.
**Step:** Check: $h(1) = 1$, so the middle piece meets the top piece.

---

:: id=continuous-cdf-10 kp=continuous-cdf d=3 section=continuous-cdf-sec2
? $X$ has pdf $f(x) = \dfrac16 e^{-|x|/3}$ for all real $x$. Find $F(x)$ for $x < 0$.

**Answer:** \frac{1}{2}e^{x/3}

**Solution:**
**Step:** The pdf contains $|x|$, so its formula changes at $0$. For $x < 0$ we have $|x| = -x$, which means $f(t) = \frac16 e^{t/3}$ for every $t < 0$.
**Step:** The CDF is the area collected from $-\infty$: $F(x) = \displaystyle\int_{-\infty}^x \frac16 e^{t/3}\,dt$.
**Step:** An antiderivative of $\frac16 e^{t/3}$ is $\frac12 e^{t/3}$ (the $\frac13$ from the chain rule is cancelled by the $3$ in $\frac16\cdot 3$).
**Step:** Evaluate: $\Big[\tfrac12 e^{t/3}\Big]_{-\infty}^x = \tfrac12 e^{x/3} - 0$, because $e^{t/3} \to 0$ as $t \to -\infty$. So $F(x) = \frac12 e^{x/3}$. Check: at $x = 0$ it gives $\frac12$, which is half the total area, as symmetry requires.

---

:: id=continuous-cdf-11 kp=continuous-cdf d=3 section=continuous-cdf-sec2
? $X$ has pdf $f(x) = \dfrac{2e^{2x}}{(1 + e^{2x})^2}$ for all real $x$. Find its CDF $F(x)$.

**Answer:** \frac{1}{1+e^{-2x}}

**Solution:**
**Step:** The density is positive on the whole line, so $F(x) = \displaystyle\int_{-\infty}^x f(t)\,dt$ with a single formula for every $x$.
**Step:** Substitute $u = 1 + e^{2t}$. Then $du = 2e^{2t}\,dt$, which is exactly the numerator of $f$. The integrand becomes $\dfrac{du}{u^2}$, with antiderivative $-\dfrac1u$.
**Step:** So an antiderivative of $f$ is $-\dfrac{1}{1 + e^{2t}}$. At $t \to -\infty$, $e^{2t} \to 0$ and the value is $-1$. At $t = x$ it is $-\dfrac{1}{1 + e^{2x}}$.
**Step:** Subtract: $F(x) = 1 - \dfrac{1}{1 + e^{2x}} = \dfrac{e^{2x}}{1 + e^{2x}} = \dfrac{1}{1 + e^{-2x}}$ (divide top and bottom by $e^{2x}$).
**Step:** Check: $F(x) \to 0$ as $x \to -\infty$ and $F(x) \to 1$ as $x \to \infty$, so it behaves like a CDF.

---

:: id=continuous-cdf-12 kp=continuous-cdf d=3 section=continuous-cdf-sec3
? $X$ has pdf $f(x) = \dfrac{3}{32}\,x(4 - x)$ for $0 \le x \le 4$, and $0$ otherwise. Its CDF is $0$ for $x < 0$, $h(x)$ for $0 \le x \le 4$ and $1$ for $x > 4$. Find $h(x)$.

**Answer:** \frac{6x^2-x^3}{32}

**Solution:**
**Step:** In the middle region the CDF is the area collected from the start of the support: $h(x) = \displaystyle\int_0^x f(t)\,dt$. Expand the density first: $\frac{3}{32}t(4 - t) = \frac{3}{32}(4t - t^2)$.
**Step:** Integrate term by term: $\displaystyle\frac{3}{32}\left[2t^2 - \frac{t^3}{3}\right]_0^x = \frac{3}{32}\left(2x^2 - \frac{x^3}{3}\right)$.
**Step:** Distribute the $\frac{3}{32}$: $\frac{6x^2}{32} - \frac{x^3}{32} = \frac{6x^2 - x^3}{32}$.
**Step:** Check: $h(4) = \frac{96 - 64}{32} = 1$, so the middle piece reaches $1$ at the end of the support.

---

:: id=continuous-cdf-13 kp=continuous-cdf d=3 section=continuous-cdf-sec1
? $X$ has pdf $f(x) = \dfrac{4}{(x + 1)^5}$ for $x \ge 0$, and $0$ for $x < 0$. Its CDF is $F(x) = 0$ for $x < 0$ and $F(x) = h(x)$ for $x \ge 0$. Find $h(x)$.

**Answer:** 1-\frac{1}{(x+1)^4}

**Solution:**
**Step:** The CDF is the accumulated area, $F(x) = \displaystyle\int_{-\infty}^x f(t)\,dt$. The density is $0$ for $t < 0$, so for $x \ge 0$ the area starts at $0$.
**Step:** Set up: $h(x) = \displaystyle\int_0^x 4(t + 1)^{-5}\,dt$.
**Step:** An antiderivative of $4(t + 1)^{-5}$ is $-(t + 1)^{-4}$. The power rule gives $\frac{4(t+1)^{-4}}{-4}$, and the inner function $t + 1$ has derivative $1$, so nothing else changes.
**Step:** Evaluate: $h(x) = -(x + 1)^{-4} + 1^{-4} = 1 - \dfrac{1}{(x + 1)^4}$. Check: $h(0) = 0$.

---

:: id=continuous-cdf-14 kp=continuous-cdf d=4 section=continuous-cdf-sec3
? $X$ has pdf

$$f(x) = \begin{cases} \dfrac{x}{4}, & 0 \le x \le 1,\\[4pt] \dfrac{7}{16}, & 1 < x \le 3,\\[4pt] 0, & \text{otherwise.}\end{cases}$$

Its CDF is $0$ for $x < 0$, $\dfrac{x^2}{8}$ for $0 \le x \le 1$, $h(x)$ for $1 < x \le 3$ and $1$ for $x > 3$. Find $h(x)$.

**Answer:** \frac{7x-5}{16}

**Solution:**
**Step:** For $x > 1$ the CDF has to include everything collected on the first piece, plus the new area from $1$ to $x$: $h(x) = F(1) + \displaystyle\int_1^x f(t)\,dt$. Forgetting the first part is the usual mistake here.
**Step:** From the given first piece, $F(1) = \frac{1}{8}$.
**Step:** On $(1, 3]$ the density is the constant $\frac{7}{16}$, so $\displaystyle\int_1^x \frac{7}{16}\,dt = \frac{7}{16}(x - 1)$.
**Step:** Add: $h(x) = \frac18 + \frac{7}{16}(x - 1) = \frac{2}{16} + \frac{7x - 7}{16} = \frac{7x - 5}{16}$.
**Step:** Check: $h(1) = \frac{2}{16} = \frac18$, matching the first piece, and $h(3) = \frac{16}{16} = 1$.

---

:: id=continuous-cdf-15 kp=continuous-cdf d=4 section=continuous-cdf-sec1
? $X$ has pdf $f(x) = x\,e^{-x^2/2}$ for $x \ge 0$, and $0$ for $x < 0$. Its CDF is $F(x) = 0$ for $x < 0$ and $F(x) = h(x)$ for $x \ge 0$. Find $h(x)$.

**Answer:** 1-e^{-x^2/2}

**Solution:**
**Step:** For $x \ge 0$ the CDF is the area collected from $0$: $h(x) = \displaystyle\int_0^x t\,e^{-t^2/2}\,dt$. The factor $t$ is, up to sign, the derivative of the exponent $-\frac{t^2}{2}$, which suggests a substitution.
**Step:** Let $u = -\frac{t^2}{2}$, so $du = -t\,dt$ and $t\,dt = -du$. Then $\displaystyle\int t\,e^{-t^2/2}\,dt = -e^{-t^2/2}$, which differentiates back to the integrand.
**Step:** Evaluate between $0$ and $x$: $\Big[-e^{-t^2/2}\Big]_0^x = -e^{-x^2/2} + 1$.
**Step:** Check: $h(0) = 0$ and $h(x) \to 1$ as $x \to \infty$.

---

:: id=continuous-cdf-16 kp=continuous-cdf d=5 section=continuous-cdf-sec2
? $X$ has pdf $f(x) = \dfrac12 e^{-|x - 1|}$ for all real $x$. Its CDF is $F(x) = \tfrac12 e^{x - 1}$ for $x < 1$ and $F(x) = h(x)$ for $x \ge 1$. Find $h(x)$.

**Answer:** 1-\frac{1}{2}e^{-(x-1)}

**Solution:**
**Step:** The absolute value $|x - 1|$ changes its formula at $x = 1$, so the CDF has two pieces joined there. For $x \ge 1$ we add the area collected up to $1$ and the new area from $1$ to $x$: $h(x) = F(1) + \int_1^x f(t)\,dt$.
**Step:** From the first given piece, $F(1) = \frac12 e^{0} = \frac12$.
**Step:** For $t \ge 1$, $|t - 1| = t - 1$, so $f(t) = \frac12 e^{-(t - 1)}$. An antiderivative is $-\frac12 e^{-(t - 1)}$, so $\displaystyle\int_1^x f(t)\,dt = -\tfrac12 e^{-(x - 1)} + \tfrac12$.
**Step:** Add: $h(x) = \frac12 + \frac12 - \frac12 e^{-(x - 1)} = 1 - \frac12 e^{-(x - 1)}$.
**Step:** Check: $h(1) = 1 - \frac12 = \frac12$, matching the left piece, and $h(x) \to 1$ as $x \to \infty$. The density is symmetric about $1$, so exactly half the area lies left of $1$, which agrees with $F(1) = \frac12$.

---

:: id=continuous-cdf-17 kp=continuous-cdf d=1 section=continuous-cdf-sec4
? $X$ has CDF $F(x) = 0$ for $x < 0$ and $F(x) = 1 - e^{-x/4}$ for $x \ge 0$. Find $P(X > 2)$, to $4$ decimal places.

**Answer:** 0.6065
**Tolerance:** 0.00005

**Solution:**
**Step:** $F(x) = P(X \le x)$ is the area to the left of $x$. An upper tail is the complement: $P(X > a) = 1 - F(a)$.
**Step:** Here $a = 2$ lies in the region $x \ge 0$, so $F(2) = 1 - e^{-2/4} = 1 - e^{-0.5}$.
**Step:** Then $P(X > 2) = 1 - \left(1 - e^{-0.5}\right) = e^{-0.5} \approx 0.6065$.

---

:: id=continuous-cdf-18 kp=continuous-cdf d=1 section=continuous-cdf-sec4
? $X$ has CDF

$$F(x) = \begin{cases} 0, & x < 2,\\[4pt] \dfrac{x - 2}{6}, & 2 \le x \le 8,\\[4pt] 1, & x > 8.\end{cases}$$

Find $P(X > 6)$.

**Answer:** \frac{1}{3}
**Tolerance:** 0.00005

**Solution:**
**Step:** Since $F(x)$ is the probability that $X$ is at most $x$, the probability of exceeding $6$ is the complement: $P(X > 6) = 1 - F(6)$.
**Step:** The value $6$ lies in $[2, 8]$, so $F(6) = \frac{6 - 2}{6} = \frac23$.
**Step:** Then $P(X > 6) = 1 - \frac23 = \frac13$.

---

:: id=continuous-cdf-19 kp=continuous-cdf d=2 section=continuous-cdf-sec4
? $X$ has CDF

$$F(x) = \begin{cases} 0, & x < 0,\\[4pt] \dfrac{x^2}{49}, & 0 \le x \le 7,\\[4pt] 1, & x > 7.\end{cases}$$

Find $P(2 \le X \le 5)$.

**Answer:** \frac{3}{7}
**Tolerance:** 0.00005

**Solution:**
**Step:** For a continuous variable, $P(a \le X \le b) = F(b) - F(a)$. $F(b)$ is the area left of $b$, $F(a)$ the area left of $a$, and their difference is the area between.
**Step:** Both $2$ and $5$ lie in $[0, 7]$, so use the middle formula: $F(5) = \frac{25}{49}$ and $F(2) = \frac{4}{49}$.
**Step:** Subtract: $\frac{25}{49} - \frac{4}{49} = \frac{21}{49} = \frac37$.

---

:: id=continuous-cdf-20 kp=continuous-cdf d=3 section=continuous-cdf-sec4
? $X$ has CDF $F(x) = 0$ for $x < 0$ and $F(x) = 1 - e^{-0.2x}$ for $x \ge 0$. Find $P(3 \le X \le 8)$, to $4$ decimal places.

**Answer:** 0.3469
**Tolerance:** 0.00005

**Solution:**
**Step:** The interval rule is $P(a \le X \le b) = F(b) - F(a)$, because the CDF accumulates area from the left.
**Step:** With $a = 3$ and $b = 8$, both in the region $x \ge 0$: $F(8) = 1 - e^{-1.6}$ and $F(3) = 1 - e^{-0.6}$.
**Step:** Subtract: $F(8) - F(3) = \left(1 - e^{-1.6}\right) - \left(1 - e^{-0.6}\right) = e^{-0.6} - e^{-1.6}$.
**Step:** Evaluate: $e^{-0.6} \approx 0.5488$ and $e^{-1.6} \approx 0.2019$, so the probability is about $0.3469$. Check: the two $1$'s cancel, so the order of subtraction matters, and the larger exponential must come first for a positive answer.

---

:: id=continuous-cdf-21 kp=continuous-cdf d=2 section=continuous-cdf-sec4
? $X$ has CDF

$$F(x) = \begin{cases} 0, & x < 0,\\[4pt] \dfrac{x^3}{27}, & 0 \le x \le 3,\\[4pt] 1, & x > 3.\end{cases}$$

Find $P(1 < X < 2)$.

**Answer:** \frac{7}{27}
**Tolerance:** 0.00005

**Solution:**
**Step:** Since endpoints carry no probability for a continuous variable, $P(1 < X < 2) = F(2) - F(1)$.
**Step:** Both values lie in $[0, 3]$, so $F(2) = \frac{8}{27}$ and $F(1) = \frac{1}{27}$.
**Step:** Subtract: $\frac{8}{27} - \frac{1}{27} = \frac{7}{27}$.

---

:: id=continuous-cdf-22 kp=continuous-cdf d=3 section=continuous-cdf-sec4
? $X$ has CDF $F(x) = \dfrac{1}{1 + e^{-x}}$ for all real $x$. Find $P(-1 < X < 1)$, to $4$ decimal places.

**Answer:** 0.4621
**Tolerance:** 0.00005

**Solution:**
**Step:** The interval rule is $P(a < X < b) = F(b) - F(a)$. This CDF has one formula for all real $x$, so there is no case to choose.
**Step:** With $a = -1$ and $b = 1$: $F(1) = \dfrac{1}{1 + e^{-1}} \approx \dfrac{1}{1.3679} \approx 0.7311$.
**Step:** And $F(-1) = \dfrac{1}{1 + e^{1}} \approx \dfrac{1}{3.7183} \approx 0.2689$.
**Step:** Subtract: $0.7311 - 0.2689 = 0.4622$, and with more digits the value is $0.46212$, so $0.4621$. Check: this CDF is symmetric about $0$ (since $F(-1) = 1 - F(1)$), so the answer equals $2F(1) - 1$.

---

:: id=continuous-cdf-23 kp=continuous-cdf d=3 section=continuous-cdf-sec4
? $X$ has CDF

$$F(x) = \begin{cases} 0, & x < 0,\\[4pt] \dfrac{6x^2 - x^3}{32}, & 0 \le x \le 4,\\[4pt] 1, & x > 4.\end{cases}$$

Find $P(X > 3)$.

**Answer:** \frac{5}{32}
**Tolerance:** 0.00005

**Solution:**
**Step:** $F(3)$ is the probability that $X$ is at most $3$. The probability of exceeding $3$ is what is left: $P(X > 3) = 1 - F(3)$.
**Step:** Since $3$ lies in $[0, 4]$, use the middle formula: $F(3) = \dfrac{6\cdot 9 - 27}{32} = \dfrac{54 - 27}{32} = \dfrac{27}{32}$.
**Step:** Subtract from $1$: $P(X > 3) = 1 - \frac{27}{32} = \frac{5}{32}$.
**Step:** Check: $F(4) = \frac{96 - 64}{32} = 1$, so the formula is consistent with the top piece, and a tail probability of about $0.16$ is plausible for a density that tapers toward $x = 4$.

---

:: id=continuous-cdf-24 kp=continuous-cdf d=2 section=continuous-cdf-sec4
? $X$ has CDF $F(x) = 0$ for $x < 1$ and $F(x) = 1 - \dfrac{1}{x^2}$ for $x \ge 1$. Find $P(2 < X \le 4)$.

**Answer:** \frac{3}{16}
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall $P(a < X \le b) = F(b) - F(a)$, because the CDF is the area collected up to each point.
**Step:** Both $2$ and $4$ lie in the region $x \ge 1$: $F(4) = 1 - \frac{1}{16} = \frac{15}{16}$ and $F(2) = 1 - \frac14 = \frac34 = \frac{12}{16}$.
**Step:** Subtract: $\frac{15}{16} - \frac{12}{16} = \frac{3}{16}$.

---

:: id=continuous-cdf-25 kp=continuous-cdf d=4 section=continuous-cdf-sec4
? $X$ has CDF

$$F(x) = \begin{cases} 0, & x < 0,\\[4pt] \dfrac{x^2}{8}, & 0 \le x \le 1,\\[4pt] \dfrac{7x - 5}{16}, & 1 < x \le 3,\\[4pt] 1, & x > 3.\end{cases}$$

Find $P(0.5 < X < 2)$.

**Answer:** \frac{17}{32}
**Tolerance:** 0.00005

**Solution:**
**Step:** The interval rule is $P(a < X < b) = F(b) - F(a)$. The CDF has several pieces, so for each endpoint we must pick the piece that contains it.
**Step:** The upper end $b = 2$ lies in $(1, 3]$, so $F(2) = \frac{14 - 5}{16} = \frac{9}{16}$.
**Step:** The lower end $a = 0.5$ lies in $[0, 1]$, so $F(0.5) = \frac{0.25}{8} = \frac{1}{32}$.
**Step:** Subtract: $\frac{9}{16} - \frac{1}{32} = \frac{18}{32} - \frac{1}{32} = \frac{17}{32}$.
**Step:** Check: the pieces agree at $x = 1$, since $\frac{1}{8}$ and $\frac{7 - 5}{16} = \frac18$, so the CDF is continuous and the subtraction is safe.

---

:: id=continuous-cdf-26 kp=continuous-cdf d=1 section=continuous-cdf-sec3
? $X$ has CDF $F(x) = \dfrac{x^2}{9}$ for $0 \le x \le 3$ (and $0$ below, $1$ above). Find the pdf $f(x)$ for $0 < x < 3$.

**Answer:** \frac{2x}{9}

**Solution:**
**Step:** The CDF is the integral of the pdf, $F(x) = \int_{-\infty}^x f(t)\,dt$. By the fundamental theorem of calculus, differentiating undoes it: $f(x) = F'(x)$ wherever $F$ is differentiable.
**Step:** On $0 < x < 3$ we have $F(x) = \frac{x^2}{9}$, so $f(x) = \frac{d}{dx}\left(\frac{x^2}{9}\right) = \frac{2x}{9}$.
**Step:** Check: $\int_0^3 \frac{2x}{9}\,dx = \frac{9}{9} = 1$, so this is a valid density.

---

:: id=continuous-cdf-27 kp=continuous-cdf d=2 section=continuous-cdf-sec1
? $X$ has CDF $F(x) = 0$ for $x < 0$ and $F(x) = 1 - e^{-x/2}$ for $x \ge 0$. Find the pdf $f(x)$ for $x > 0$.

**Answer:** \frac{1}{2}e^{-x/2}

**Solution:**
**Step:** The pdf is the derivative of the CDF: $f(x) = F'(x)$, because $F$ is the integral of $f$.
**Step:** For $x > 0$, $F(x) = 1 - e^{-x/2}$. The derivative of the constant $1$ is $0$, and the derivative of $-e^{-x/2}$ is $-e^{-x/2}\cdot\left(-\frac12\right) = \frac12 e^{-x/2}$ by the chain rule.
**Step:** So $f(x) = \frac12 e^{-x/2}$ for $x > 0$. Check: $\int_0^\infty \frac12 e^{-x/2}\,dx = 1$, as a pdf requires.

---

:: id=continuous-cdf-28 kp=continuous-cdf d=3 section=continuous-cdf-sec3
? $X$ has CDF $F(x) = \dfrac{x^3}{64}$ for $0 \le x \le 4$ (and $0$ below, $1$ above). Find the value of the pdf at $x = 2$, that is, $f(2)$.

**Answer:** \frac{3}{16}
**Tolerance:** 0.00005

**Solution:**
**Step:** The pdf is the derivative of the CDF, $f(x) = F'(x)$, so first we need a formula for $f$ on $0 < x < 4$.
**Step:** Differentiate $F(x) = \frac{x^3}{64}$ with the power rule: $f(x) = \frac{3x^2}{64}$.
**Step:** The point $x = 2$ lies inside the support, so substitute: $f(2) = \frac{3\cdot 4}{64} = \frac{12}{64} = \frac{3}{16}$.
**Step:** Check: $\int_0^4 \frac{3x^2}{64}\,dx = \frac{64}{64} = 1$, so $f$ is a valid density, and $f(2) = 0.1875$ is a density value, not a probability.

---

:: id=continuous-cdf-29 kp=continuous-cdf d=1 section=continuous-cdf-sec3
? $X$ has pdf $f(x) = \dfrac{x}{8}$ for $0 \le x \le 4$, and $0$ otherwise. Fill in the working for its CDF on $0 \le x \le 4$.

**Template:** $F(x) = \displaystyle\int_{\blank{0}}^{x} \dfrac{t}{8}\,dt = \dfrac{x^{\blank{2}}}{\blank{16}}$

**Solution:**
**Step:** The CDF is $F(x) = \int_{-\infty}^x f(t)\,dt$. Since the density is $0$ below $0$, the area starts at the lower end of the support, which is $0$.
**Step:** The antiderivative of $\frac{t}{8}$ is $\frac{t^2}{16}$, so evaluating from $0$ to $x$ gives $\frac{x^2}{16}$: the exponent is $2$ and the denominator is $16$.
**Step:** Check: at $x = 4$ the value is $\frac{16}{16} = 1$.

---

:: id=continuous-cdf-30 kp=continuous-cdf d=2 section=continuous-cdf-sec4
? $X$ has CDF $F(x) = \dfrac{x^2}{36}$ for $0 \le x \le 6$ (and $0$ below, $1$ above). Fill in the working for $P(1 \le X \le 4)$.

**Template:** $P(1 \le X \le 4) = F(\blank{4}) - F(\blank{1}) = \dfrac{\blank{16}}{36} - \dfrac{\blank{1}}{36}$

**Solution:**
**Step:** For a continuous variable, $P(a \le X \le b) = F(b) - F(a)$. The upper end $b = 4$ goes in the first slot and the lower end $a = 1$ in the second.
**Step:** Both values lie in $[0, 6]$, so $F(4) = \frac{4^2}{36} = \frac{16}{36}$ and $F(1) = \frac{1^2}{36} = \frac{1}{36}$.
**Step:** The difference is $\frac{16 - 1}{36} = \frac{15}{36} = \frac{5}{12}$.

---

:: id=continuous-cdf-31 kp=continuous-cdf d=4 section=continuous-cdf-sec2
? $X$ has pdf $f(x) = \dfrac{1}{\pi(1 + x^2)}$ for all real $x$. Find its CDF $F(x)$.

**Answer:** \frac{1}{2}+\frac{\arctan x}{\pi}

**Solution:**
**Step:** The density is positive on the whole real line, so $F(x) = \displaystyle\int_{-\infty}^x f(t)\,dt$ with a single formula, and the lower limit is $-\infty$.
**Step:** The integrand $\dfrac{1}{1 + t^2}$ has antiderivative $\arctan t$, so $\displaystyle\int \frac{1}{\pi(1 + t^2)}\,dt = \frac{\arctan t}{\pi}$.
**Step:** Evaluate between $-\infty$ and $x$. As $t \to -\infty$, $\arctan t \to -\frac{\pi}{2}$, so the lower value is $-\frac{1}{2}$. The upper value is $\frac{\arctan x}{\pi}$.
**Step:** Subtract: $F(x) = \frac{\arctan x}{\pi} - \left(-\frac12\right) = \frac12 + \frac{\arctan x}{\pi}$.
**Step:** Check: as $x \to \infty$, $\arctan x \to \frac{\pi}{2}$, so $F \to \frac12 + \frac12 = 1$, and $F(0) = \frac12$ by symmetry.
