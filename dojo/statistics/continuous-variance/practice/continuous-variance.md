:: id=continuous-variance-01 kp=continuous-variance d=1 section=continuous-variance-sec1
? The lifetime $X$ of a small relay has pdf $f(x) = \dfrac{5}{x^6}$ for $x \ge 1$, and $0$ otherwise, and $E(X) = \dfrac54$. Find $V(X)$, to $3$ decimal places.

**Answer:** 0.104
**Tolerance:** 0.0005

**Solution:**
**Step:** The variance has the shortcut form
$$V(X) = E(X^2) - [E(X)]^2,$$
where $E(X^2) = \int_S x^2 f(x)\,dx$. The mean $E(X) = \frac54$ is given, so only the second moment is missing.
**Step:** The support $x \ge 1$ is infinite, so the integral is improper: $E(X^2) = \displaystyle\int_1^\infty x^2 \cdot \frac{5}{x^6}\,dx = \int_1^\infty 5x^{-4}\,dx = \Big[-\frac53 x^{-3}\Big]_1^\infty = \frac53$.
**Step:** Subtract the square of the mean: $V(X) = \frac53 - \left(\frac54\right)^2 = \frac{80}{48} - \frac{75}{48} = \frac{5}{48} \approx 0.104$.
**Step:** Sanity check: the variance is positive, as it must be.

---

:: id=continuous-variance-02 kp=continuous-variance d=1 section=continuous-variance-sec1
? A normalized stress $X$ has pdf $f(x) = \dfrac{x^3}{4}$ for $0 \le x \le 2$, and $0$ otherwise, and $E(X) = \dfrac85$. Find $V(X)$, to $3$ decimal places.

**Answer:** 0.107
**Tolerance:** 0.0005

**Solution:**
**Step:** Use $V(X) = E(X^2) - [E(X)]^2$, with $E(X^2) = \int_S x^2 f(x)\,dx$. We are given $E(X) = \frac85$.
**Step:** The second moment: $E(X^2) = \displaystyle\int_0^2 x^2 \cdot \frac{x^3}{4}\,dx = \int_0^2 \frac{x^5}{4}\,dx = \Big[\frac{x^6}{24}\Big]_0^2 = \frac{64}{24} = \frac83$.
**Step:** Then $V(X) = \frac83 - \left(\frac85\right)^2 = \frac83 - \frac{64}{25} = \frac{200 - 192}{75} = \frac{8}{75} \approx 0.107$.
**Step:** Sanity check: all the density sits near $x = 2$, so the spread is small, and a variance near $0.1$ fits.

---

:: id=continuous-variance-03 kp=continuous-variance d=1 section=continuous-variance-sec1
? A packet delay $X$ (in ms) has pdf $f(x) = \dfrac{2x}{9}$ for $0 \le x \le 3$, and $0$ otherwise, and $E(X) = 2$. Find $V(X)$. Give your answer as a decimal.

**Answer:** 0.5
**Tolerance:** 0.0005

**Solution:**
**Step:** The shortcut formula is $V(X) = E(X^2) - [E(X)]^2$. The mean is given as $2$, so we compute $E(X^2)$.
**Step:** $E(X^2) = \displaystyle\int_0^3 x^2 \cdot \frac{2x}{9}\,dx = \int_0^3 \frac{2x^3}{9}\,dx = \Big[\frac{x^4}{18}\Big]_0^3 = \frac{81}{18} = 4.5$.
**Step:** Subtract the square of the mean: $V(X) = 4.5 - 2^2 = 0.5$.
**Step:** The standard deviation is $\sqrt{0.5} \approx 0.71$ ms, a sensible spread for a delay on $[0, 3]$.

---

:: id=continuous-variance-04 kp=continuous-variance d=1 section=continuous-variance-sec1
? A timing error $X$ (in ms) is spread evenly over $[0, 4]$, with pdf $f(x) = \dfrac14$ there and $0$ elsewhere, and $E(X) = 2$. Find $V(X)$, to $3$ decimal places.

**Answer:** 1.333
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall $V(X) = E(X^2) - [E(X)]^2$. The mean $E(X) = 2$ is given.
**Step:** $E(X^2) = \displaystyle\int_0^4 x^2 \cdot \frac14\,dx = \Big[\frac{x^3}{12}\Big]_0^4 = \frac{64}{12} = \frac{16}{3}$.
**Step:** Then $V(X) = \frac{16}{3} - 2^2 = \frac{16}{3} - \frac{12}{3} = \frac43 \approx 1.333$.
**Step:** Sanity check: for a uniform variable on $[a, b]$ the variance is $\frac{(b-a)^2}{12} = \frac{16}{12} = \frac43$, which agrees.

---

:: id=continuous-variance-05 kp=continuous-variance d=2 section=continuous-variance-sec1
? A queueing delay $X$ (in ms) has pdf $f(x) = \dfrac{4 - x}{8}$ for $0 \le x \le 4$, and $0$ otherwise, and $E(X) = \dfrac43$. Find $V(X)$, to $3$ decimal places.

**Answer:** 0.889
**Tolerance:** 0.0005

**Solution:**
**Step:** Use $V(X) = E(X^2) - [E(X)]^2$. We are given $E(X) = \frac43$, so we compute $E(X^2) = \int_S x^2 f(x)\,dx$.
**Step:** Expand the integrand: $x^2 \cdot \dfrac{4 - x}{8} = \dfrac{4x^2 - x^3}{8}$. Then $E(X^2) = \dfrac18\displaystyle\int_0^4 (4x^2 - x^3)\,dx = \dfrac18\Big[\dfrac{4x^3}{3} - \dfrac{x^4}{4}\Big]_0^4$.
**Step:** At $x = 4$ the bracket equals $\frac{256}{3} - 64 = \frac{64}{3}$, so $E(X^2) = \frac18 \cdot \frac{64}{3} = \frac83$.
**Step:** Subtract: $V(X) = \frac83 - \left(\frac43\right)^2 = \frac{24}{9} - \frac{16}{9} = \frac89 \approx 0.889$.

---

:: id=continuous-variance-06 kp=continuous-variance d=2 section=continuous-variance-sec1
? The fraction $X$ of a day a machine is busy has pdf $f(x) = 6x(1 - x)$ for $0 \le x \le 1$, and $0$ otherwise, and $E(X) = \dfrac12$. Find $V(X)$, to $3$ decimal places.

**Answer:** 0.05
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall $V(X) = E(X^2) - [E(X)]^2$, with $E(X) = \frac12$ given.
**Step:** Expand the integrand: $x^2 \cdot 6x(1 - x) = 6x^3 - 6x^4$. Then $E(X^2) = \displaystyle\int_0^1 (6x^3 - 6x^4)\,dx = \Big[\frac{3x^4}{2} - \frac{6x^5}{5}\Big]_0^1 = \frac32 - \frac65 = \frac{3}{10}$.
**Step:** Subtract: $V(X) = \frac{3}{10} - \frac14 = \frac{6}{20} - \frac{5}{20} = \frac{1}{20} = 0.05$.
**Step:** Sanity check: $X$ stays within $[0, 1]$, so its variance is at most $\frac14$; $0.05$ is comfortably smaller.

---

:: id=continuous-variance-07 kp=continuous-variance d=2 section=continuous-variance-sec1
? A component's lifetime $X$ (in years) has pdf $f(x) = \dfrac{4}{x^5}$ for $x \ge 1$, and $0$ otherwise, and $E(X) = \dfrac43$. Find $V(X)$, to $3$ decimal places.

**Answer:** 0.222
**Tolerance:** 0.0005

**Solution:**
**Step:** The shortcut is $V(X) = E(X^2) - [E(X)]^2$, and $E(X) = \frac43$ is given.
**Step:** The support is infinite, so $E(X^2) = \displaystyle\int_1^\infty x^2 \cdot \frac{4}{x^5}\,dx = \int_1^\infty 4x^{-3}\,dx = \Big[-2x^{-2}\Big]_1^\infty = 2$.
**Step:** Subtract: $V(X) = 2 - \left(\frac43\right)^2 = 2 - \frac{16}{9} = \frac29 \approx 0.222$.
**Step:** Sanity check: $E(X^2) = 2$ must be at least $[E(X)]^2 = 1.78$, and it is, so the variance is positive.

---

:: id=continuous-variance-08 kp=continuous-variance d=2 section=continuous-variance-sec1
? A crack length $X$ has pdf $f(x) = \dfrac{4x^3}{15}$ for $1 \le x \le 2$, and $0$ otherwise, and $E(X) = \dfrac{124}{75}$. Find $V(X)$, to $4$ decimal places.

**Answer:** 0.0665
**Tolerance:** 0.0005

**Solution:**
**Step:** Use $V(X) = E(X^2) - [E(X)]^2$ with $E(X) = \frac{124}{75} \approx 1.6533$ given.
**Step:** The second moment: $E(X^2) = \displaystyle\int_1^2 x^2 \cdot \frac{4x^3}{15}\,dx = \int_1^2 \frac{4x^5}{15}\,dx = \Big[\frac{2x^6}{45}\Big]_1^2 = \frac{2(64 - 1)}{45} = \frac{126}{45} = 2.8$.
**Step:** Square the mean: $\left(\frac{124}{75}\right)^2 = 2.7335$ (keep at least four decimals, because the two numbers are close).
**Step:** Subtract: $V(X) = 2.8 - 2.7335 = 0.0665$. A small variance is expected, since $X$ is confined to the short interval $[1, 2]$ and most of its density is near $2$.

---

:: id=continuous-variance-09 kp=continuous-variance d=2 section=continuous-variance-sec2
? A job's wait $X$ (in minutes) has pdf $f(x) = \dfrac{x}{4}$ for $0 \le x \le 2$, $f(x) = \dfrac14$ for $2 < x \le 4$, and $0$ otherwise. It is known that $E(X) \approx 2.1667$. Find $V(X)$, to $3$ decimal places.

**Answer:** 0.972
**Tolerance:** 0.0005

**Solution:**
**Step:** The variance is $V(X) = E(X^2) - [E(X)]^2$. The pdf has two pieces, so $E(X^2)$ is a sum of two integrals, one per piece.
**Step:** First piece, $[0, 2]$: $\displaystyle\int_0^2 x^2 \cdot \frac{x}{4}\,dx = \Big[\frac{x^4}{16}\Big]_0^2 = 1$.
**Step:** Second piece, $[2, 4]$: $\displaystyle\int_2^4 x^2 \cdot \frac14\,dx = \Big[\frac{x^3}{12}\Big]_2^4 = \frac{64 - 8}{12} = \frac{14}{3} \approx 4.6667$.
**Step:** Add: $E(X^2) = 1 + 4.6667 = 5.6667$. Then $V(X) \approx 5.6667 - (2.1667)^2 = 5.6667 - 4.6944 = 0.9723 \approx 0.972$.

---

:: id=continuous-variance-10 kp=continuous-variance d=2 section=continuous-variance-sec2
? A pulse's arrival offset $X$ has the triangular pdf
$$f(x) = \begin{cases} \dfrac{x}{4}, & 0 \le x \le 2, \\[4pt] \dfrac{4 - x}{4}, & 2 < x \le 4, \\[4pt] 0, & \text{otherwise,} \end{cases}$$
and $E(X) = 2$. Find $V(X)$, to $3$ decimal places.

**Answer:** 0.667
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall $V(X) = E(X^2) - [E(X)]^2$. Since the pdf has two pieces, split $E(X^2)$ at $x = 2$.
**Step:** First piece, $[0, 2]$: $\displaystyle\int_0^2 x^2 \cdot \frac{x}{4}\,dx = \Big[\frac{x^4}{16}\Big]_0^2 = 1$.
**Step:** Second piece, $[2, 4]$: the integrand is $\dfrac{x^2(4 - x)}{4} = \dfrac{4x^2 - x^3}{4}$, so $\displaystyle\frac14\Big[\frac{4x^3}{3} - \frac{x^4}{4}\Big]_2^4 = \frac14\left(\frac{64}{3} - \frac{20}{3}\right) = \frac{11}{3}$.
**Step:** Add: $E(X^2) = 1 + \frac{11}{3} = \frac{14}{3}$. Then $V(X) = \frac{14}{3} - 2^2 = \frac23 \approx 0.667$.
**Step:** Sanity check: the distribution is symmetric about its mean $2$ and lies on $[0, 4]$, so a standard deviation of about $0.82$ is reasonable.

---

:: id=continuous-variance-11 kp=continuous-variance d=2 section=continuous-variance-sec2
? A vibration amplitude $X$ has pdf
$$f(x) = \begin{cases} \dfrac{3x^2}{2}, & 0 \le x \le 1, \\[4pt] \dfrac14, & 1 < x \le 3, \\[4pt] 0, & \text{otherwise,} \end{cases}$$
and $E(X) = 1.375$. Find $V(X)$, to $3$ decimal places.

**Answer:** 0.576
**Tolerance:** 0.0005

**Solution:**
**Step:** The shortcut is $V(X) = E(X^2) - [E(X)]^2$. The pdf changes at $x = 1$, so we integrate $x^2 f(x)$ on each piece.
**Step:** First piece, $[0, 1]$: $\displaystyle\int_0^1 x^2 \cdot \frac{3x^2}{2}\,dx = \Big[\frac{3x^5}{10}\Big]_0^1 = \frac{3}{10}$.
**Step:** Second piece, $[1, 3]$: $\displaystyle\int_1^3 x^2 \cdot \frac14\,dx = \Big[\frac{x^3}{12}\Big]_1^3 = \frac{27 - 1}{12} = \frac{13}{6}$.
**Step:** Add: $E(X^2) = 0.3 + 2.1667 = 2.4667$. Then $V(X) = 2.4667 - (1.375)^2 = 2.4667 - 1.8906 = 0.5760 \approx 0.576$.

---

:: id=continuous-variance-12 kp=continuous-variance d=3 section=continuous-variance-sec1
? A wear index $X$ has pdf $f(x) = \dfrac{5x^4}{32}$ for $0 \le x \le 2$, and $0$ otherwise. Find $V(X)$, to $3$ decimal places.

**Answer:** 0.079
**Tolerance:** 0.0005

**Solution:**
**Step:** The mean is not given this time, so we need both moments: $E(X) = \int_S x f(x)\,dx$ and $E(X^2) = \int_S x^2 f(x)\,dx$, and then $V(X) = E(X^2) - [E(X)]^2$.
**Step:** The mean: $E(X) = \displaystyle\int_0^2 \frac{5x^5}{32}\,dx = \Big[\frac{5x^6}{192}\Big]_0^2 = \frac{320}{192} = \frac53$.
**Step:** The second moment: $E(X^2) = \displaystyle\int_0^2 \frac{5x^6}{32}\,dx = \Big[\frac{5x^7}{224}\Big]_0^2 = \frac{640}{224} = \frac{20}{7}$.
**Step:** Subtract: $V(X) = \frac{20}{7} - \frac{25}{9} = \frac{180 - 175}{63} = \frac{5}{63} \approx 0.079$.
**Step:** Sanity check: the variable is squeezed against $x = 2$, so a small variance (standard deviation $\approx 0.28$) is expected.

---

:: id=continuous-variance-13 kp=continuous-variance d=3 section=continuous-variance-sec1
? A rise time $X$ (in ms) has pdf $f(x) = \dfrac{2x + 1}{6}$ for $0 \le x \le 2$, and $0$ otherwise. Find $V(X)$, to $3$ decimal places.

**Answer:** 0.284
**Tolerance:** 0.0005

**Solution:**
**Step:** The mean is not given, so we compute $E(X)$ and $E(X^2)$ and use $V(X) = E(X^2) - [E(X)]^2$.
**Step:** The mean: $x \cdot \dfrac{2x + 1}{6} = \dfrac{2x^2 + x}{6}$, so $E(X) = \dfrac16\Big[\dfrac{2x^3}{3} + \dfrac{x^2}{2}\Big]_0^2 = \dfrac16\left(\dfrac{16}{3} + 2\right) = \dfrac{11}{9}$.
**Step:** The second moment: $x^2 \cdot \dfrac{2x + 1}{6} = \dfrac{2x^3 + x^2}{6}$, so $E(X^2) = \dfrac16\Big[\dfrac{x^4}{2} + \dfrac{x^3}{3}\Big]_0^2 = \dfrac16\left(8 + \dfrac83\right) = \dfrac{16}{9}$.
**Step:** Subtract: $V(X) = \frac{16}{9} - \left(\frac{11}{9}\right)^2 = \frac{144}{81} - \frac{121}{81} = \frac{23}{81} \approx 0.284$.
**Step:** Sanity check: for a variable confined to $[0, 2]$ the variance cannot exceed $1$, and $0.284$ is well below that.

---

:: id=continuous-variance-14 kp=continuous-variance d=4 section=continuous-variance-sec2
? A response time $X$ has pdf
$$f(x) = \begin{cases} \dfrac14, & 0 \le x \le 2, \\[4pt] \dfrac{32}{x^5}, & x > 2, \\[4pt] 0, & \text{otherwise.} \end{cases}$$
Find $V(X)$, to $3$ decimal places.

**Answer:** 1.306
**Tolerance:** 0.0005

**Solution:**
**Step:** No mean is given, so we need $E(X)$ and $E(X^2)$, each as a sum over the two pieces, with an improper integral for the tail. Then $V(X) = E(X^2) - [E(X)]^2$.
**Step:** The mean: $\displaystyle\int_0^2 x \cdot \frac14\,dx = \Big[\frac{x^2}{8}\Big]_0^2 = \frac12$, and $\displaystyle\int_2^\infty x \cdot \frac{32}{x^5}\,dx = \int_2^\infty 32x^{-4}\,dx = \Big[-\frac{32}{3}x^{-3}\Big]_2^\infty = \frac{32}{24} = \frac43$. So $E(X) = \frac12 + \frac43 = \frac{11}{6}$.
**Step:** The second moment: $\displaystyle\int_0^2 \frac{x^2}{4}\,dx = \Big[\frac{x^3}{12}\Big]_0^2 = \frac23$, and $\displaystyle\int_2^\infty 32x^{-3}\,dx = \Big[-16x^{-2}\Big]_2^\infty = 4$. So $E(X^2) = \frac23 + 4 = \frac{14}{3}$.
**Step:** Subtract: $V(X) = \frac{14}{3} - \left(\frac{11}{6}\right)^2 = \frac{168}{36} - \frac{121}{36} = \frac{47}{36} \approx 1.306$.
**Step:** Check: the pdf is valid, since $\frac12 + \int_2^\infty 32x^{-5}\,dx = \frac12 + \frac12 = 1$, and the variance is positive.

---

:: id=continuous-variance-15 kp=continuous-variance d=3 section=continuous-variance-sec1
? A normalized load $X$ has pdf $f(x) = \dfrac32\sqrt{x}$ for $0 \le x \le 1$, and $0$ otherwise. Find $V(X)$, to $3$ decimal places.

**Answer:** 0.069
**Tolerance:** 0.0005

**Solution:**
**Step:** We need both moments, then $V(X) = E(X^2) - [E(X)]^2$. Write $\sqrt{x} = x^{1/2}$ so the powers add when we multiply by $x$ or $x^2$.
**Step:** The mean: $E(X) = \displaystyle\int_0^1 x \cdot \frac32 x^{1/2}\,dx = \frac32\Big[\frac{2x^{5/2}}{5}\Big]_0^1 = \frac35$.
**Step:** The second moment: $E(X^2) = \displaystyle\int_0^1 x^2 \cdot \frac32 x^{1/2}\,dx = \frac32\Big[\frac{2x^{7/2}}{7}\Big]_0^1 = \frac37$.
**Step:** Subtract: $V(X) = \frac37 - \left(\frac35\right)^2 = \frac37 - \frac{9}{25} = \frac{75 - 63}{175} = \frac{12}{175} \approx 0.069$.

---

:: id=continuous-variance-16 kp=continuous-variance d=3 section=continuous-variance-sec1
? A centered signal offset $X$ has pdf $f(x) = \dfrac{1 + x}{2}$ for $-1 \le x \le 1$, and $0$ otherwise. Find $V(X)$, to $3$ decimal places.

**Answer:** 0.222
**Tolerance:** 0.0005

**Solution:**
**Step:** We need $E(X)$ and $E(X^2)$ over the support $[-1, 1]$, whose lower limit is negative. Then $V(X) = E(X^2) - [E(X)]^2$.
**Step:** The mean: $E(X) = \displaystyle\int_{-1}^{1} \frac{x + x^2}{2}\,dx = \frac12\Big[\frac{x^2}{2} + \frac{x^3}{3}\Big]_{-1}^{1} = \frac12\left(\frac23\right) = \frac13$. The odd term $\frac{x^2}{2}$ cancels between the limits.
**Step:** The second moment: $E(X^2) = \displaystyle\int_{-1}^{1} \frac{x^2 + x^3}{2}\,dx = \frac12\Big[\frac{x^3}{3} + \frac{x^4}{4}\Big]_{-1}^{1} = \frac12\left(\frac23\right) = \frac13$. Here the $x^4$ term cancels.
**Step:** Subtract: $V(X) = \frac13 - \left(\frac13\right)^2 = \frac13 - \frac19 = \frac29 \approx 0.222$.

---

:: id=continuous-variance-17 kp=continuous-variance d=4 section=continuous-variance-sec2
? A noise value $X$ has pdf
$$f(x) = \begin{cases} \dfrac15, & -2 \le x < 1, \\[4pt] \dfrac{4x}{15}, & 1 \le x \le 2, \\[4pt] 0, & \text{otherwise.} \end{cases}$$
Find $V(X)$, to $3$ decimal places.

**Answer:** 1.496
**Tolerance:** 0.0005

**Solution:**
**Step:** Both moments are needed, each as a sum over the two pieces: $V(X) = E(X^2) - [E(X)]^2$. The first piece contains negative values of $x$.
**Step:** The mean: $\displaystyle\int_{-2}^{1} \frac{x}{5}\,dx = \Big[\frac{x^2}{10}\Big]_{-2}^{1} = \frac{1 - 4}{10} = -\frac{3}{10}$, and $\displaystyle\int_1^2 x \cdot \frac{4x}{15}\,dx = \Big[\frac{4x^3}{45}\Big]_1^2 = \frac{28}{45}$. So $E(X) = -\frac{3}{10} + \frac{28}{45} = \frac{29}{90} \approx 0.3222$.
**Step:** The second moment: $\displaystyle\int_{-2}^{1} \frac{x^2}{5}\,dx = \Big[\frac{x^3}{15}\Big]_{-2}^{1} = \frac{1 + 8}{15} = \frac35$, and $\displaystyle\int_1^2 \frac{4x^3}{15}\,dx = \Big[\frac{x^4}{15}\Big]_1^2 = 1$. So $E(X^2) = \frac35 + 1 = \frac85$.
**Step:** Subtract: $V(X) = 1.6 - (0.3222)^2 = 1.6 - 0.1038 = 1.4962 \approx 1.496$.
**Step:** Check: the pdf is valid ($3 \cdot \frac15 + \frac25 = 1$), and $X$ ranges over $[-2, 2]$, so a standard deviation of about $1.22$ is plausible.

---

:: id=continuous-variance-18 kp=continuous-variance d=2 section=continuous-variance-sec3
? A sensor's error $X$ has variance $V(X) = \dfrac89$. A corrected reading is $Y = 3X + 1$. Find $V(Y)$. Give your answer as a decimal.

**Answer:** 8
**Tolerance:** 0.0005

**Solution:**
**Step:** For constants $a$ and $b$, $V(aX + b) = a^2 V(X)$. Adding $b$ shifts every value equally and leaves the spread unchanged; multiplying by $a$ multiplies squared distances by $a^2$.
**Step:** Here $a = 3$ and $b = 1$, so $V(Y) = 3^2 \cdot \frac89 = 9 \cdot \frac89 = 8$.
**Step:** The shift $+1$ plays no role. The standard deviation is $\sqrt{8} \approx 2.83$, which is $3$ times $\sqrt{8/9} \approx 0.94$.

---

:: id=continuous-variance-19 kp=continuous-variance d=3 section=continuous-variance-sec3
? A delay $X$ (in ms) has pdf $f(x) = \dfrac{2x}{9}$ for $0 \le x \le 3$, and $0$ otherwise. Find $V(4X - 5)$. Give your answer as a decimal.

**Answer:** 8
**Tolerance:** 0.0005

**Solution:**
**Step:** The rule $V(aX + b) = a^2 V(X)$ means we need $V(X)$ first; here $a = 4$ and $b = -5$.
**Step:** Compute the moments. $E(X) = \displaystyle\int_0^3 \frac{2x^2}{9}\,dx = \Big[\frac{2x^3}{27}\Big]_0^3 = 2$ and $E(X^2) = \displaystyle\int_0^3 \frac{2x^3}{9}\,dx = \Big[\frac{x^4}{18}\Big]_0^3 = 4.5$.
**Step:** So $V(X) = 4.5 - 2^2 = 0.5$.
**Step:** Apply the rule: $V(4X - 5) = 4^2 \cdot 0.5 = 16 \cdot 0.5 = 8$. The $-5$ has no effect on the variance.

---

:: id=continuous-variance-20 kp=continuous-variance d=3 section=continuous-variance-sec3
? A queueing delay $X$ (in ms) has pdf $f(x) = \dfrac{4 - x}{8}$ for $0 \le x \le 4$, and $0$ otherwise, and $E(X) = \dfrac43$. Find the standard deviation of $X$, to $3$ decimal places.

**Answer:** 0.943
**Tolerance:** 0.0005

**Solution:**
**Step:** The standard deviation is the square root of the variance: $\sigma = \sqrt{V(X)}$, with $V(X) = E(X^2) - [E(X)]^2$. We are given $E(X) = \frac43$.
**Step:** The second moment: $E(X^2) = \dfrac18\displaystyle\int_0^4 (4x^2 - x^3)\,dx = \dfrac18\Big[\dfrac{4x^3}{3} - \dfrac{x^4}{4}\Big]_0^4 = \dfrac18 \cdot \dfrac{64}{3} = \dfrac83$.
**Step:** The variance: $V(X) = \frac83 - \frac{16}{9} = \frac89$.
**Step:** Take the square root: $\sigma = \sqrt{8/9} = \frac{2\sqrt2}{3} \approx 0.943$ ms. It has the same units as $X$, unlike the variance (ms$^2$).

---

:: id=continuous-variance-21 kp=continuous-variance d=3 section=continuous-variance-sec1
? A relay's lifetime $X$ (in years) has pdf $f(x) = \dfrac{6}{x^7}$ for $x \ge 1$, and $0$ otherwise. Find $V(X)$, to $3$ decimal places.

**Answer:** 0.06
**Tolerance:** 0.0005

**Solution:**
**Step:** The mean is not given, so we compute both $E(X)$ and $E(X^2)$, then $V(X) = E(X^2) - [E(X)]^2$. The support is infinite, so both integrals are improper.
**Step:** The mean: $E(X) = \displaystyle\int_1^\infty x \cdot \frac{6}{x^7}\,dx = \int_1^\infty 6x^{-6}\,dx = \Big[-\frac65 x^{-5}\Big]_1^\infty = \frac65$.
**Step:** The second moment: $E(X^2) = \displaystyle\int_1^\infty 6x^{-5}\,dx = \Big[-\frac32 x^{-4}\Big]_1^\infty = \frac32$.
**Step:** Subtract: $V(X) = \frac32 - \left(\frac65\right)^2 = 1.5 - 1.44 = 0.06$.
**Step:** Sanity check: the lifetime stays close to its minimum $1$ (the tail decays quickly), so a small variance is expected.

---

:: id=continuous-variance-22 kp=continuous-variance d=4 section=continuous-variance-sec3
? A response time $X$ has pdf
$$f(x) = \begin{cases} \dfrac14, & 0 \le x \le 2, \\[4pt] \dfrac{32}{x^5}, & x > 2, \\[4pt] 0, & \text{otherwise,} \end{cases}$$
and its mean and second moment are $E(X) = \dfrac{11}{6}$ and $E(X^2) = \dfrac{14}{3}$. Find $V(2 - 3X)$, to $3$ decimal places.

**Answer:** 11.75
**Tolerance:** 0.0005

**Solution:**
**Step:** First find the variance of $X$ itself with $V(X) = E(X^2) - [E(X)]^2$, using the given moments.
**Step:** $V(X) = \frac{14}{3} - \left(\frac{11}{6}\right)^2 = \frac{168}{36} - \frac{121}{36} = \frac{47}{36}$.
**Step:** Now use $V(aX + b) = a^2 V(X)$. Writing $2 - 3X = -3X + 2$ shows $a = -3$ and $b = 2$. The sign of $a$ vanishes when squared, and $b$ has no effect.
**Step:** $V(2 - 3X) = (-3)^2 \cdot \frac{47}{36} = 9 \cdot \frac{47}{36} = \frac{47}{4} = 11.75$.
**Step:** Check: the standard deviation of $X$ is about $1.14$, so that of $2 - 3X$ is $3 \cdot 1.14 \approx 3.43$, and $3.43^2 \approx 11.75$.

---

:: id=continuous-variance-23 kp=continuous-variance d=5 section=continuous-variance-sec3
? A noise value $X$ has pdf
$$f(x) = \begin{cases} \dfrac15, & -2 \le x < 1, \\[4pt] \dfrac{4x}{15}, & 1 \le x \le 2, \\[4pt] 0, & \text{otherwise.} \end{cases}$$
Find the variance of $Y = 2X + 1$, to $3$ decimal places.

**Answer:** 5.985
**Tolerance:** 0.0005

**Solution:**
**Step:** We use $V(aX + b) = a^2 V(X)$ with $a = 2$ and $b = 1$, so the real work is computing $V(X) = E(X^2) - [E(X)]^2$ from the pdf, which has two pieces.
**Step:** The mean: $E(X) = \displaystyle\int_{-2}^{1} \frac{x}{5}\,dx + \int_1^2 \frac{4x^2}{15}\,dx = \Big[\frac{x^2}{10}\Big]_{-2}^{1} + \Big[\frac{4x^3}{45}\Big]_1^2 = -\frac{3}{10} + \frac{28}{45} = \frac{29}{90}$.
**Step:** The second moment: $E(X^2) = \displaystyle\int_{-2}^{1} \frac{x^2}{5}\,dx + \int_1^2 \frac{4x^3}{15}\,dx = \Big[\frac{x^3}{15}\Big]_{-2}^{1} + \Big[\frac{x^4}{15}\Big]_1^2 = \frac{9}{15} + 1 = \frac85$.
**Step:** So $V(X) = \frac85 - \left(\frac{29}{90}\right)^2 = 1.6 - 0.10383 = 1.49617$.
**Step:** Scale: $V(2X + 1) = 2^2 \cdot 1.49617 = 5.98467 \approx 5.985$. The shift $+1$ does not change the variance.
**Step:** Check: $V(X)$ is positive and $Y = 2X + 1$ ranges over $[-3, 5]$, so a variance near $6$ (standard deviation $\approx 2.4$) is plausible.
