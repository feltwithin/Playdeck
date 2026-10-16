:: id=continuous-expected-value-01 kp=continuous-expected-value d=1 section=continuous-expected-value-sec1
? The strain $X$ (in %) on a test beam has pdf $f(x) = \dfrac{3x^2}{8}$ for $0 \le x \le 2$, and $0$ otherwise. Find $E(X)$. Give your answer as a decimal.

**Answer:** 1.5
**Tolerance:** 0.0005

**Solution:**
**Step:** For a continuous variable with support $S$ and density $f$, the expected value is
$$E(X) = \int_S x\,f(x)\,dx.$$
We multiply the density by $x$ and integrate over the support, here $[0, 2]$.
**Step:** Substitute the density: $x \cdot \dfrac{3x^2}{8} = \dfrac{3x^3}{8}$, so $E(X) = \displaystyle\int_0^2 \frac{3x^3}{8}\,dx$.
**Step:** The antiderivative of $\frac{3x^3}{8}$ is $\frac{3x^4}{32}$. At $x = 2$ it equals $\frac{3 \cdot 16}{32} = \frac32$, and at $x = 0$ it is $0$, so $E(X) = 1.5$.
**Step:** Sanity check: the density $\frac{3x^2}{8}$ grows with $x$, so the mean should be above the midpoint $1$ of $[0, 2]$. A mean of $1.5$ fits.

---

:: id=continuous-expected-value-02 kp=continuous-expected-value d=1 section=continuous-expected-value-sec1
? The delay $X$ (in ms) of a packet has pdf $f(x) = \dfrac{2x}{9}$ for $0 \le x \le 3$, and $0$ otherwise. Find $E(X)$. Give your answer as a decimal.

**Answer:** 2
**Tolerance:** 0.0005

**Solution:**
**Step:** The mean of a continuous variable is $E(X) = \int_S x f(x)\,dx$, where $S$ is the support. Here $S = [0, 3]$.
**Step:** The integrand is $x \cdot \dfrac{2x}{9} = \dfrac{2x^2}{9}$, so $E(X) = \displaystyle\int_0^3 \frac{2x^2}{9}\,dx$.
**Step:** The antiderivative is $\dfrac{2x^3}{27}$. At $x = 3$ it is $\dfrac{2 \cdot 27}{27} = 2$, and at $0$ it is $0$. So $E(X) = 2$ ms.
**Step:** Sanity check: the density rises linearly, so the delay tends to be large. The mean $2$ is above the midpoint $1.5$ of $[0, 3]$.

---

:: id=continuous-expected-value-03 kp=continuous-expected-value d=1 section=continuous-expected-value-sec1
? The lifetime $X$ (in years) of a small relay has pdf $f(x) = \dfrac{4}{x^5}$ for $x \ge 1$, and $0$ otherwise. Find $E(X)$, to $3$ decimal places.

**Answer:** 1.333
**Tolerance:** 0.0005

**Solution:**
**Step:** The mean is $E(X) = \int_S x f(x)\,dx$. The support is $x \ge 1$, which never ends, so the integral is improper and runs from $1$ to $\infty$.
**Step:** The integrand is $x \cdot \dfrac{4}{x^5} = 4x^{-4}$, so $E(X) = \displaystyle\int_1^\infty 4x^{-4}\,dx$.
**Step:** An antiderivative of $4x^{-4}$ is $-\dfrac{4}{3}x^{-3}$. As $x \to \infty$ it tends to $0$, and at $x = 1$ it equals $-\frac43$. So $E(X) = 0 - \left(-\frac43\right) = \frac43 \approx 1.333$ years.
**Step:** The integral converges because the density shrinks fast enough (as $x^{-5}$). The mean lies above the smallest possible value $1$, as it must.

---

:: id=continuous-expected-value-04 kp=continuous-expected-value d=1 section=continuous-expected-value-sec1
? A normalized wear measure $X$ has pdf $f(x) = \dfrac{5x^4}{32}$ for $0 \le x \le 2$, and $0$ otherwise. Find $E(X)$, to $3$ decimal places.

**Answer:** 1.667
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall $E(X) = \int_S x f(x)\,dx$ with $S = [0, 2]$ here: multiply the density by $x$, then integrate.
**Step:** The integrand is $x \cdot \dfrac{5x^4}{32} = \dfrac{5x^5}{32}$, so $E(X) = \displaystyle\int_0^2 \frac{5x^5}{32}\,dx$.
**Step:** The antiderivative is $\dfrac{5x^6}{192}$. At $x = 2$ it equals $\dfrac{5 \cdot 64}{192} = \dfrac{320}{192} = \dfrac53$, and at $0$ it is $0$. So $E(X) = \frac53 \approx 1.667$.
**Step:** Sanity check: $x^4$ puts almost all the density near $x = 2$, so a mean well above the midpoint $1$ is right.

---

:: id=continuous-expected-value-05 kp=continuous-expected-value d=2 section=continuous-expected-value-sec1
? The rise time $X$ (in ms) of a pulse has pdf $f(x) = \dfrac{2x + 1}{6}$ for $0 \le x \le 2$, and $0$ otherwise. Find $E(X)$, to $3$ decimal places.

**Answer:** 1.222
**Tolerance:** 0.0005

**Solution:**
**Step:** The mean is $E(X) = \int_S x f(x)\,dx$. The support is $[0, 2]$ and the density is a sum of two terms, so we first multiply it by $x$ and distribute.
**Step:** $x \cdot \dfrac{2x + 1}{6} = \dfrac{2x^2 + x}{6}$, so $E(X) = \displaystyle\int_0^2 \frac{2x^2 + x}{6}\,dx$.
**Step:** An antiderivative of the numerator is $\frac{2x^3}{3} + \frac{x^2}{2}$. At $x = 2$ this equals $\frac{16}{3} + 2 = \frac{22}{3}$, and at $0$ it is $0$. Then divide by $6$: $E(X) = \dfrac{22}{3 \cdot 6} = \dfrac{11}{9} \approx 1.222$.
**Step:** Sanity check: the density rises from $\frac16$ to $\frac56$, so it leans to the right of the midpoint $1$. $1.222$ fits.

---

:: id=continuous-expected-value-06 kp=continuous-expected-value d=2 section=continuous-expected-value-sec2
? A part's processing time $X$ (in hours) has pdf
$$f(x) = \begin{cases} \dfrac12, & 0 \le x \le 1, \\[4pt] \dfrac{x}{8}, & 1 < x \le 3, \\[4pt] 0, & \text{otherwise.} \end{cases}$$
Find $E(X)$, to $3$ decimal places.

**Answer:** 1.333
**Tolerance:** 0.0005

**Solution:**
**Step:** The mean is $E(X) = \int_S x f(x)\,dx$. The formula for $f$ changes at $x = 1$, so we integrate $x f(x)$ on each piece with its own formula and add the results.
**Step:** First piece, $[0, 1]$: $\displaystyle\int_0^1 x \cdot \frac12\,dx = \Big[\frac{x^2}{4}\Big]_0^1 = \frac14$.
**Step:** Second piece, $[1, 3]$: $\displaystyle\int_1^3 x \cdot \frac{x}{8}\,dx = \Big[\frac{x^3}{24}\Big]_1^3 = \frac{27 - 1}{24} = \frac{13}{12}$.
**Step:** Add the pieces: $E(X) = \frac14 + \frac{13}{12} = \frac{3 + 13}{12} = \frac43 \approx 1.333$ hours.

---

:: id=continuous-expected-value-07 kp=continuous-expected-value d=2 section=continuous-expected-value-sec2
? A component's failure time $X$ (in years) has pdf
$$f(x) = \begin{cases} \dfrac13, & 0 \le x \le 1, \\[4pt] \dfrac{4}{3x^3}, & x > 1, \\[4pt] 0, & \text{otherwise.} \end{cases}$$
Find $E(X)$. Give your answer as a decimal.

**Answer:** 1.5
**Tolerance:** 0.0005

**Solution:**
**Step:** The mean is $E(X) = \int_S x f(x)\,dx$. The density changes formula at $x = 1$ and the second piece extends to $\infty$, so we integrate each piece separately, the second as an improper integral.
**Step:** First piece, $[0, 1]$: $\displaystyle\int_0^1 x \cdot \frac13\,dx = \Big[\frac{x^2}{6}\Big]_0^1 = \frac16$.
**Step:** Second piece, $[1, \infty)$: the integrand is $x \cdot \dfrac{4}{3x^3} = \dfrac43 x^{-2}$, so
$$\int_1^\infty \frac43 x^{-2}\,dx = \Big[-\frac{4}{3x}\Big]_1^\infty = 0 + \frac43 = \frac43.$$
**Step:** Add: $E(X) = \frac16 + \frac43 = \frac{1 + 8}{6} = \frac32 = 1.5$ years.

---

:: id=continuous-expected-value-08 kp=continuous-expected-value d=2 section=continuous-expected-value-sec2
? A job's queueing delay $X$ (in ms) has pdf
$$f(x) = \begin{cases} \dfrac{x}{4}, & 0 \le x \le 2, \\[4pt] \dfrac14, & 2 < x \le 4, \\[4pt] 0, & \text{otherwise.} \end{cases}$$
Find $E(X)$, to $3$ decimal places.

**Answer:** 2.167
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall $E(X) = \int_S x f(x)\,dx$. The density changes at $x = 2$, so we split the integral there and use each piece's own formula.
**Step:** First piece, $[0, 2]$: $x \cdot \dfrac{x}{4} = \dfrac{x^2}{4}$, so $\displaystyle\int_0^2 \frac{x^2}{4}\,dx = \Big[\frac{x^3}{12}\Big]_0^2 = \frac{8}{12} = \frac23$.
**Step:** Second piece, $[2, 4]$: $x \cdot \dfrac14 = \dfrac{x}{4}$, so $\displaystyle\int_2^4 \frac{x}{4}\,dx = \Big[\frac{x^2}{8}\Big]_2^4 = \frac{16 - 4}{8} = \frac32$.
**Step:** Add: $E(X) = \frac23 + \frac32 = \frac{4 + 9}{6} = \frac{13}{6} \approx 2.167$ ms.

---

:: id=continuous-expected-value-09 kp=continuous-expected-value d=2 section=continuous-expected-value-sec3
? The measurement error $X$ of an instrument has pdf $f(x) = \dfrac{x}{2}$ for $0 \le x \le 2$, and $0$ otherwise. Find $E(3X - 1)$. Give your answer as a decimal.

**Answer:** 3
**Tolerance:** 0.0005

**Solution:**
**Step:** The linearity rule says $E(aX + b) = aE(X) + b$ for any random variable. So we find $E(X)$ from the pdf, then scale and shift. Here $a = 3$ and $b = -1$.
**Step:** $E(X) = \displaystyle\int_0^2 x \cdot \frac{x}{2}\,dx = \Big[\frac{x^3}{6}\Big]_0^2 = \frac86 = \frac43$.
**Step:** Apply the rule: $E(3X - 1) = 3 \cdot \frac43 - 1 = 4 - 1 = 3$.
**Step:** Sanity check: shifting down by $1$ after tripling a mean of about $1.33$ gives $3$, a value consistent with $3 \cdot 1.33 = 4$ minus $1$.

---

:: id=continuous-expected-value-10 kp=continuous-expected-value d=2 section=continuous-expected-value-sec3
? A strain gauge reading $X$ has pdf $f(x) = \dfrac{3x^2}{8}$ for $0 \le x \le 2$, and $0$ otherwise. Find $E(2X + 5)$. Give your answer as a decimal.

**Answer:** 8
**Tolerance:** 0.0005

**Solution:**
**Step:** We use $E(aX + b) = aE(X) + b$, with $a = 2$ and $b = 5$. Only $E(X)$ needs an integral.
**Step:** $E(X) = \displaystyle\int_0^2 x \cdot \frac{3x^2}{8}\,dx = \int_0^2 \frac{3x^3}{8}\,dx = \Big[\frac{3x^4}{32}\Big]_0^2 = \frac{48}{32} = \frac32$.
**Step:** Then $E(2X + 5) = 2 \cdot \frac32 + 5 = 3 + 5 = 8$.
**Step:** The shift of $5$ simply moves the mean by $5$; it plays no role in the integral.

---

:: id=continuous-expected-value-11 kp=continuous-expected-value d=3 section=continuous-expected-value-sec3
? A relay's lifetime $X$ (in years) has pdf $f(x) = \dfrac{6}{x^7}$ for $x \ge 1$, and $0$ otherwise. The relay costs $4$ units to install and loses $2$ units of value per year of life, so its net value is $4 - 2X$. Find $E(4 - 2X)$, to $3$ decimal places.

**Answer:** 1.6
**Tolerance:** 0.0005

**Solution:**
**Step:** The linearity rule is $E(aX + b) = aE(X) + b$. Here $4 - 2X$ has $a = -2$ and $b = 4$; a negative $a$ is no problem. We need $E(X)$ first.
**Step:** The support is $x \ge 1$, so the integral is improper: $E(X) = \displaystyle\int_1^\infty x \cdot \frac{6}{x^7}\,dx = \int_1^\infty 6x^{-6}\,dx$.
**Step:** An antiderivative of $6x^{-6}$ is $-\frac65 x^{-5}$, which tends to $0$ at $\infty$ and equals $-\frac65$ at $1$. So $E(X) = \frac65 = 1.2$.
**Step:** Apply the rule: $E(4 - 2X) = 4 - 2 \cdot 1.2 = 4 - 2.4 = 1.6$.
**Step:** Check: the mean life is a little over $1$ year, so the mean net value is $4$ minus a bit over $2$, which is $1.6$.

---

:: id=continuous-expected-value-12 kp=continuous-expected-value d=3 section=continuous-expected-value-sec3
? A job's queueing delay $X$ (in ms) has pdf
$$f(x) = \begin{cases} \dfrac{x}{4}, & 0 \le x \le 2, \\[4pt] \dfrac14, & 2 < x \le 4, \\[4pt] 0, & \text{otherwise.} \end{cases}$$
Find $E(6X + 3)$. Give your answer as a decimal.

**Answer:** 16
**Tolerance:** 0.0005

**Solution:**
**Step:** The linearity rule is $E(aX + b) = aE(X) + b$ (here $a = 6$, $b = 3$). It holds however many pieces the pdf has, so we only need $E(X)$, computed piece by piece.
**Step:** First piece, $[0, 2]$: $\displaystyle\int_0^2 x \cdot \frac{x}{4}\,dx = \Big[\frac{x^3}{12}\Big]_0^2 = \frac23$.
**Step:** Second piece, $[2, 4]$: $\displaystyle\int_2^4 x \cdot \frac14\,dx = \Big[\frac{x^2}{8}\Big]_2^4 = \frac{16 - 4}{8} = \frac32$.
**Step:** So $E(X) = \frac23 + \frac32 = \frac{13}{6}$, and $E(6X + 3) = 6 \cdot \frac{13}{6} + 3 = 13 + 3 = 16$.
**Step:** Check: $E(X) \approx 2.17$ lies in the support $[0, 4]$, and $6 \cdot 2.17 + 3 \approx 16$.

---

:: id=continuous-expected-value-13 kp=continuous-expected-value d=3 section=continuous-expected-value-sec3
? A sensor's drift $X$ (in mV) has pdf
$$f(x) = \begin{cases} 1 - x, & 0 \le x \le 1, \\[4pt] \dfrac14, & 1 < x \le 3, \\[4pt] 0, & \text{otherwise.} \end{cases}$$
Find $E(4X - 1)$, to $3$ decimal places.

**Answer:** 3.667
**Tolerance:** 0.0005

**Solution:**
**Step:** Use $E(aX + b) = aE(X) + b$ with $a = 4$, $b = -1$. First find $E(X)$ by integrating $x f(x)$ on each piece and adding.
**Step:** First piece, $[0, 1]$: $x(1 - x) = x - x^2$, so $\displaystyle\int_0^1 (x - x^2)\,dx = \Big[\frac{x^2}{2} - \frac{x^3}{3}\Big]_0^1 = \frac12 - \frac13 = \frac16$.
**Step:** Second piece, $[1, 3]$: $\displaystyle\int_1^3 x \cdot \frac14\,dx = \Big[\frac{x^2}{8}\Big]_1^3 = \frac{9 - 1}{8} = 1$.
**Step:** So $E(X) = \frac16 + 1 = \frac76$, and $E(4X - 1) = 4 \cdot \frac76 - 1 = \frac{14}{3} - 1 = \frac{11}{3} \approx 3.667$.
**Step:** Check: the pdf integrates to $\frac12 + \frac12 = 1$, so it is valid, and $E(X) \approx 1.17$ lies inside $[0, 3]$.

---

:: id=continuous-expected-value-14 kp=continuous-expected-value d=2 section=continuous-expected-value-sec1
? A centered signal offset $X$ has pdf $f(x) = \dfrac{1 + x}{2}$ for $-1 \le x \le 1$, and $0$ otherwise. Find $E(X)$, to $3$ decimal places.

**Answer:** 0.333
**Tolerance:** 0.0005

**Solution:**
**Step:** The mean is $E(X) = \int_S x f(x)\,dx$. The support is $[-1, 1]$, so the limits are $-1$ and $1$; the lower limit is negative this time.
**Step:** The integrand is $x \cdot \dfrac{1 + x}{2} = \dfrac{x + x^2}{2}$, so $E(X) = \displaystyle\int_{-1}^{1} \frac{x + x^2}{2}\,dx$.
**Step:** An antiderivative is $\frac{x^2}{4} + \frac{x^3}{6}$. At $x = 1$ it equals $\frac14 + \frac16$, and at $x = -1$ it equals $\frac14 - \frac16$. The difference is $\frac26 = \frac13 \approx 0.333$.
**Step:** The density is bigger on the right side ($f(1) = 1$ but $f(-1) = 0$), so a positive mean is what we expect.

---

:: id=continuous-expected-value-15 kp=continuous-expected-value d=3 section=continuous-expected-value-sec2
? A packet's travel time $X$ (in ms) has pdf
$$f(x) = \begin{cases} \dfrac{3}{10}, & 0 \le x \le 1, \\[4pt] \dfrac{7}{5x^3}, & x > 1, \\[4pt] 0, & \text{otherwise.} \end{cases}$$
Find $E(X)$. Give your answer as a decimal.

**Answer:** 1.55
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall $E(X) = \int_S x f(x)\,dx$. The formula changes at $x = 1$ and the second piece runs to $\infty$, so we split there and treat the second integral as improper.
**Step:** First piece, $[0, 1]$: $\displaystyle\int_0^1 x \cdot \frac{3}{10}\,dx = \Big[\frac{3x^2}{20}\Big]_0^1 = \frac{3}{20}$.
**Step:** Second piece, $[1, \infty)$: the integrand is $x \cdot \dfrac{7}{5x^3} = \dfrac75 x^{-2}$, so
$$\int_1^\infty \frac75 x^{-2}\,dx = \Big[-\frac{7}{5x}\Big]_1^\infty = \frac75.$$
**Step:** Add: $E(X) = \frac{3}{20} + \frac75 = \frac{3 + 28}{20} = \frac{31}{20} = 1.55$ ms.
**Step:** Check that the pdf is valid: $\frac{3}{10} + \int_1^\infty \frac{7}{5x^3}\,dx = \frac{3}{10} + \frac{7}{10} = 1$. The tail $x^{-3}$ is heavy enough to pull the mean up to $1.55$, above the end of the flat part.

---

:: id=continuous-expected-value-16 kp=continuous-expected-value d=3 section=continuous-expected-value-sec1
? A normalized load $X$ has pdf $f(x) = \dfrac32\sqrt{x}$ for $0 \le x \le 1$, and $0$ otherwise. Find $E(X)$. Give your answer as a decimal.

**Answer:** 0.6
**Tolerance:** 0.0005

**Solution:**
**Step:** The mean is $E(X) = \int_S x f(x)\,dx$ with $S = [0, 1]$. The density contains a square root, which we write as a power: $\sqrt{x} = x^{1/2}$.
**Step:** The integrand is $x \cdot \dfrac32 x^{1/2} = \dfrac32 x^{3/2}$. Powers add when we multiply: $x^1 \cdot x^{1/2} = x^{3/2}$.
**Step:** The antiderivative of $x^{3/2}$ is $\frac{x^{5/2}}{5/2} = \frac25 x^{5/2}$, so
$$E(X) = \frac32 \cdot \frac25 \Big[x^{5/2}\Big]_0^1 = \frac35 = 0.6.$$
**Step:** Check: the density $\frac32\sqrt{x}$ grows with $x$ (from $0$ up to $1.5$), so the mean should be above $0.5$. $0.6$ fits.

---

:: id=continuous-expected-value-17 kp=continuous-expected-value d=3 section=continuous-expected-value-sec3
? The torque error $X$ of an actuator has pdf $f(x) = \dfrac{4x^3}{15}$ for $1 \le x \le 2$, and $0$ otherwise. Find $E(5X - 3)$, to $3$ decimal places.

**Answer:** 5.267
**Tolerance:** 0.0005

**Solution:**
**Step:** The linearity rule is $E(aX + b) = aE(X) + b$, with $a = 5$ and $b = -3$. We need $E(X)$ first.
**Step:** The integrand is $x \cdot \dfrac{4x^3}{15} = \dfrac{4x^4}{15}$, so $E(X) = \displaystyle\int_1^2 \frac{4x^4}{15}\,dx$.
**Step:** The antiderivative is $\dfrac{4x^5}{75}$. At $x = 2$ it equals $\dfrac{128}{75}$ and at $x = 1$ it equals $\dfrac{4}{75}$, so $E(X) = \dfrac{124}{75} \approx 1.653$.
**Step:** Apply the rule: $E(5X - 3) = 5 \cdot \dfrac{124}{75} - 3 = \dfrac{124}{15} - \dfrac{45}{15} = \dfrac{79}{15} \approx 5.267$.
**Step:** Check: $E(X) \approx 1.65$ lies in $[1, 2]$, and $5 \cdot 1.65 - 3 \approx 5.27$.

---

:: id=continuous-expected-value-18 kp=continuous-expected-value d=4 section=continuous-expected-value-sec2
? A task's duration $X$ (in hours) has pdf
$$f(x) = \begin{cases} \dfrac25, & 0 \le x \le 1, \\[4pt] \dfrac{2x}{5}, & 1 < x \le 2, \\[4pt] 0, & \text{otherwise.} \end{cases}$$
Find $E(X)$, to $3$ decimal places.

**Answer:** 1.133
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall $E(X) = \int_S x f(x)\,dx$. The density has two pieces that meet at $x = 1$, so we integrate $x f(x)$ on each piece with its own formula and add.
**Step:** Before integrating, we can confirm the pdf is valid: $\frac25 + \int_1^2 \frac{2x}{5}\,dx = \frac25 + \frac{4 - 1}{5} = \frac25 + \frac35 = 1$. Good.
**Step:** First piece, $[0, 1]$: $\displaystyle\int_0^1 x \cdot \frac25\,dx = \Big[\frac{x^2}{5}\Big]_0^1 = \frac15$.
**Step:** Second piece, $[1, 2]$: the integrand is $x \cdot \dfrac{2x}{5} = \dfrac{2x^2}{5}$, so $\displaystyle\int_1^2 \frac{2x^2}{5}\,dx = \Big[\frac{2x^3}{15}\Big]_1^2 = \frac{2(8 - 1)}{15} = \frac{14}{15}$.
**Step:** Add: $E(X) = \frac15 + \frac{14}{15} = \frac{3 + 14}{15} = \frac{17}{15} \approx 1.133$ hours.
**Step:** Check: $1.133$ is inside $[0, 2]$, and $\frac35$ of the probability lies on $[1, 2]$, so the mean is a bit above $1$.

---

:: id=continuous-expected-value-19 kp=continuous-expected-value d=4 section=continuous-expected-value-sec3
? A temperature offset $X$ (in degrees) has pdf
$$f(x) = \begin{cases} \dfrac14, & -1 \le x \le 0, \\[4pt] \dfrac{3x}{8}, & 0 < x \le 2, \\[4pt] 0, & \text{otherwise.} \end{cases}$$
Find $E(2X - 3)$. Give your answer as a decimal.

**Answer:** -1.25
**Tolerance:** 0.0005

**Solution:**
**Step:** We use $E(aX + b) = aE(X) + b$ with $a = 2$, $b = -3$, so the work is in $E(X)$. The density has two pieces that meet at $x = 0$, and the first lies on negative values.
**Step:** First piece, $[-1, 0]$: $\displaystyle\int_{-1}^{0} x \cdot \frac14\,dx = \Big[\frac{x^2}{8}\Big]_{-1}^{0} = 0 - \frac18 = -\frac18$. It is negative, because $x$ is negative on that piece.
**Step:** Second piece, $[0, 2]$: $\displaystyle\int_0^2 x \cdot \frac{3x}{8}\,dx = \Big[\frac{x^3}{8}\Big]_0^2 = 1$.
**Step:** Add: $E(X) = -\frac18 + 1 = \frac78$.
**Step:** Apply the rule: $E(2X - 3) = 2 \cdot \frac78 - 3 = \frac74 - 3 = -\frac54 = -1.25$.
**Step:** Check: the pdf is valid, since $\frac14 + \frac{3 \cdot 4}{16} = \frac14 + \frac34 = 1$.

---

:: id=continuous-expected-value-20 kp=continuous-expected-value d=4 section=continuous-expected-value-sec3
? A repair time $X$ (in days) has pdf
$$f(x) = \begin{cases} \dfrac14, & 0 \le x \le 2, \\[4pt] \dfrac{4}{x^3}, & x > 2, \\[4pt] 0, & \text{otherwise.} \end{cases}$$
Find $E(3X - 4)$. Give your answer as a decimal.

**Answer:** 3.5
**Tolerance:** 0.0005

**Solution:**
**Step:** The rule $E(aX + b) = aE(X) + b$ with $a = 3$, $b = -4$ reduces the problem to $E(X)$. The density changes at $x = 2$ and the second piece is a tail, so we split and use an improper integral for the tail.
**Step:** First piece, $[0, 2]$: $\displaystyle\int_0^2 x \cdot \frac14\,dx = \Big[\frac{x^2}{8}\Big]_0^2 = \frac48 = \frac12$.
**Step:** Second piece, $[2, \infty)$: $x \cdot \dfrac{4}{x^3} = 4x^{-2}$, so
$$\int_2^\infty 4x^{-2}\,dx = \Big[-\frac{4}{x}\Big]_2^\infty = 0 + 2 = 2.$$
**Step:** Add: $E(X) = \frac12 + 2 = \frac52$. Then $E(3X - 4) = 3 \cdot \frac52 - 4 = \frac{15}{2} - 4 = \frac72 = 3.5$.
**Step:** Check: the pdf integrates to $\frac12 + \int_2^\infty 4x^{-3}\,dx = \frac12 + \frac12 = 1$, and $E(X) = 2.5$ lies beyond $2$, where the tail begins, as the tail's weight ($\frac12$) pushes it.

---

:: id=continuous-expected-value-21 kp=continuous-expected-value d=3 section=continuous-expected-value-sec3
? The fraction $X$ of a day a machine is busy has pdf $f(x) = 6x(1 - x)$ for $0 \le x \le 1$, and $0$ otherwise. Find $E(8X + 1)$. Give your answer as a decimal.

**Answer:** 5
**Tolerance:** 0.0005

**Solution:**
**Step:** With $E(aX + b) = aE(X) + b$, $a = 8$ and $b = 1$, we first need $E(X)$ from the pdf.
**Step:** Expand the integrand: $x \cdot 6x(1 - x) = 6x^2 - 6x^3$. So $E(X) = \displaystyle\int_0^1 (6x^2 - 6x^3)\,dx$.
**Step:** The antiderivative is $2x^3 - \frac{3x^4}{2}$. At $x = 1$ it equals $2 - \frac32 = \frac12$, and at $0$ it is $0$, so $E(X) = \frac12$.
**Step:** The density $6x(1-x)$ is symmetric about $\frac12$, so a mean of exactly $\frac12$ is what we expect. Then $E(8X + 1) = 8 \cdot \frac12 + 1 = 5$.

---

:: id=continuous-expected-value-22 kp=continuous-expected-value d=5 section=continuous-expected-value-sec2
? A communication session's length $X$ (in hours) has pdf
$$f(x) = \begin{cases} \dfrac{x}{2}, & 0 \le x \le 1, \\[4pt] \dfrac14, & 1 < x \le 2, \\[4pt] \dfrac{4}{x^3}, & x > 2, \\[4pt] 0, & \text{otherwise.} \end{cases}$$
Find $E(X)$, to $3$ decimal places.

**Answer:** 2.542
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall $E(X) = \int_S x f(x)\,dx$. The density has three pieces, with breakpoints at $x = 1$ and $x = 2$, and the last piece is an infinite tail. We compute $\int x f(x)\,dx$ on each piece and add the three results.
**Step:** First piece, $[0, 1]$: $x \cdot \dfrac{x}{2} = \dfrac{x^2}{2}$, so $\displaystyle\int_0^1 \frac{x^2}{2}\,dx = \Big[\frac{x^3}{6}\Big]_0^1 = \frac16$.
**Step:** Second piece, $[1, 2]$: $x \cdot \dfrac14 = \dfrac{x}{4}$, so $\displaystyle\int_1^2 \frac{x}{4}\,dx = \Big[\frac{x^2}{8}\Big]_1^2 = \frac{4 - 1}{8} = \frac38$.
**Step:** Third piece, $[2, \infty)$: $x \cdot \dfrac{4}{x^3} = 4x^{-2}$, so $\displaystyle\int_2^\infty 4x^{-2}\,dx = \Big[-\frac4x\Big]_2^\infty = 2$.
**Step:** Add the three: $E(X) = \frac16 + \frac38 + 2 = \frac{4}{24} + \frac{9}{24} + \frac{48}{24} = \frac{61}{24} \approx 2.542$ hours.
**Step:** Check: the pdf is valid, since $\frac14 + \frac14 + \int_2^\infty 4x^{-3}\,dx = \frac14 + \frac14 + \frac12 = 1$. Half of the probability lies beyond $2$, so a mean above $2$ is expected.
