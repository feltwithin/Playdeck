:: id=continuous-moments-01 kp=continuous-moments d=1 section=continuous-moments-sec1
? A bit-error energy $X$ has pdf $f(x) = \dfrac{5}{x^6}$ for $x \ge 1$, and $0$ otherwise. Find $E(X^2)$, to $3$ decimal places.

**Answer:** 1.667
**Tolerance:** 0.0005

**Solution:**
**Step:** The second moment of a continuous variable is
$$E(X^2) = \int_S x^2 f(x)\,dx,$$
the integral of $x^2$ times the density over the support. Here the support is $x \ge 1$, so the integral is improper.
**Step:** The integrand is $x^2 \cdot \dfrac{5}{x^6} = 5x^{-4}$, so $E(X^2) = \displaystyle\int_1^\infty 5x^{-4}\,dx$.
**Step:** An antiderivative of $5x^{-4}$ is $-\frac53 x^{-3}$. It tends to $0$ as $x \to \infty$ and equals $-\frac53$ at $x = 1$, so $E(X^2) = 0 - \left(-\frac53\right) = \frac53 \approx 1.667$.
**Step:** Sanity check: $X \ge 1$ means $X^2 \ge 1$, so a second moment of $1.667$ (at least $1$) is consistent.

---

:: id=continuous-moments-02 kp=continuous-moments d=1 section=continuous-moments-sec1
? The strain $X$ on a beam has pdf $f(x) = \dfrac{3x^2}{8}$ for $0 \le x \le 2$, and $0$ otherwise. Find $E(X^2)$. Give your answer as a decimal.

**Answer:** 2.4
**Tolerance:** 0.0005

**Solution:**
**Step:** The second moment is $E(X^2) = \int_S x^2 f(x)\,dx$. The support is $[0, 2]$.
**Step:** The integrand is $x^2 \cdot \dfrac{3x^2}{8} = \dfrac{3x^4}{8}$, so $E(X^2) = \displaystyle\int_0^2 \frac{3x^4}{8}\,dx$.
**Step:** The antiderivative is $\dfrac{3x^5}{40}$. At $x = 2$ it equals $\dfrac{3 \cdot 32}{40} = \dfrac{12}{5}$, and at $0$ it is $0$. So $E(X^2) = 2.4$.
**Step:** Sanity check: $X \in [0, 2]$, so $X^2 \in [0, 4]$, and with the density pushed toward $x = 2$ an average of $2.4$ is reasonable.

---

:: id=continuous-moments-03 kp=continuous-moments d=1 section=continuous-moments-sec1
? A signal amplitude $X$ has pdf $f(x) = \dfrac{2x}{9}$ for $0 \le x \le 3$, and $0$ otherwise. Find $E(X^2)$. Give your answer as a decimal.

**Answer:** 4.5
**Tolerance:** 0.0005

**Solution:**
**Step:** For the second moment we put $x^2$ in front of the density: $E(X^2) = \int_S x^2 f(x)\,dx$, with $S = [0, 3]$.
**Step:** The integrand is $x^2 \cdot \dfrac{2x}{9} = \dfrac{2x^3}{9}$, so $E(X^2) = \displaystyle\int_0^3 \frac{2x^3}{9}\,dx$.
**Step:** The antiderivative is $\dfrac{x^4}{18}$. At $x = 3$ it equals $\dfrac{81}{18} = 4.5$, and at $0$ it is $0$, so $E(X^2) = 4.5$.
**Step:** Sanity check: $X \le 3$ gives $X^2 \le 9$, and with the density rising to the right an average of $4.5$ is plausible.

---

:: id=continuous-moments-04 kp=continuous-moments d=1 section=continuous-moments-sec1
? A timing error $X$ (in ms) is spread evenly over $[0, 4]$, with pdf $f(x) = \dfrac14$ for $0 \le x \le 4$, and $0$ otherwise. Find $E(X^2)$, to $3$ decimal places.

**Answer:** 5.333
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall $E(X^2) = \int_S x^2 f(x)\,dx$. A constant density just factors out of the integral.
**Step:** $E(X^2) = \displaystyle\int_0^4 x^2 \cdot \frac14\,dx = \frac14 \int_0^4 x^2\,dx$.
**Step:** The antiderivative of $x^2$ is $\frac{x^3}{3}$, and $\frac{4^3}{3} = \frac{64}{3}$. So $E(X^2) = \frac14 \cdot \frac{64}{3} = \frac{16}{3} \approx 5.333$.
**Step:** Sanity check: the mean of this variable is $2$, and $E(X^2) = 5.333$ is larger than $2^2 = 4$, as the second moment always is (it is at least the square of the mean).

---

:: id=continuous-moments-05 kp=continuous-moments d=2 section=continuous-moments-sec1
? A voltage offset $X$ has pdf
$$f(x) = \begin{cases} \dfrac15, & -1 \le x < 0, \\[4pt] \dfrac{2x}{5}, & 0 \le x \le 2, \\[4pt] 0, & \text{otherwise.} \end{cases}$$
Find $E(X^2)$, to $3$ decimal places.

**Answer:** 1.667
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall $E(X^2) = \int_S x^2 f(x)\,dx$. The formula for $f$ changes at $x = 0$, so we integrate $x^2 f(x)$ on each piece and add. Note that the first piece has negative $x$.
**Step:** First piece, $[-1, 0)$: $\displaystyle\int_{-1}^{0} x^2 \cdot \frac15\,dx = \Big[\frac{x^3}{15}\Big]_{-1}^{0} = 0 - \frac{-1}{15} = \frac1{15}$.
**Step:** Second piece, $[0, 2]$: $x^2 \cdot \dfrac{2x}{5} = \dfrac{2x^3}{5}$, so $\displaystyle\int_0^2 \frac{2x^3}{5}\,dx = \Big[\frac{x^4}{10}\Big]_0^2 = \frac{16}{10} = \frac85$.
**Step:** Add: $E(X^2) = \frac{1}{15} + \frac85 = \frac{1 + 24}{15} = \frac{25}{15} = \frac53 \approx 1.667$.

---

:: id=continuous-moments-06 kp=continuous-moments d=2 section=continuous-moments-sec1
? A waiting time $X$ (in minutes) has pdf
$$f(x) = \begin{cases} \dfrac{1}{x^2}, & 1 \le x \le 2, \\[4pt] \dfrac{x}{12}, & 2 < x \le 4, \\[4pt] 0, & \text{otherwise.} \end{cases}$$
Find $E(X^2)$. Give your answer as a decimal.

**Answer:** 6
**Tolerance:** 0.0005

**Solution:**
**Step:** The second moment is $E(X^2) = \int_S x^2 f(x)\,dx$. The pdf changes formula at $x = 2$, so we split the integral there.
**Step:** First piece, $[1, 2]$: $x^2 \cdot \dfrac{1}{x^2} = 1$, so $\displaystyle\int_1^2 1\,dx = 1$.
**Step:** Second piece, $[2, 4]$: $x^2 \cdot \dfrac{x}{12} = \dfrac{x^3}{12}$, so $\displaystyle\int_2^4 \frac{x^3}{12}\,dx = \Big[\frac{x^4}{48}\Big]_2^4 = \frac{256 - 16}{48} = 5$.
**Step:** Add: $E(X^2) = 1 + 5 = 6$.

---

:: id=continuous-moments-07 kp=continuous-moments d=2 section=continuous-moments-sec2
? The deflection $X$ of a beam has pdf $f(x) = \dfrac{3x(4 - x)}{32}$ for $0 \le x \le 4$, and $0$ otherwise. Find $E(X^3)$. Give your answer as a decimal.

**Answer:** 12.8
**Tolerance:** 0.0005

**Solution:**
**Step:** The $n$th moment is $E(X^n) = \int_S x^n f(x)\,dx$. For the third moment, $n = 3$, so we multiply the density by $x^3$.
**Step:** The integrand is $x^3 \cdot \dfrac{3x(4 - x)}{32} = \dfrac{3}{32}(4x^4 - x^5)$. Expanding first makes the antiderivative easy.
**Step:** $\displaystyle E(X^3) = \frac{3}{32}\int_0^4 (4x^4 - x^5)\,dx = \frac{3}{32}\Big[\frac{4x^5}{5} - \frac{x^6}{6}\Big]_0^4$. At $x = 4$ the bracket equals $\frac{4 \cdot 1024}{5} - \frac{4096}{6} = 819.2 - 682.667 = 136.533$, and at $x = 0$ it is $0$.
**Step:** Multiply by $\frac{3}{32}$: $E(X^3) = \frac{3}{32} \cdot 136.533 = 12.8$.
**Step:** Sanity check: $X \in [0, 4]$ so $X^3 \in [0, 64]$, and the density is symmetric about $x = 2$ (where $X^3 = 8$) but cubing favors large values, so $12.8$ is reasonable.

---

:: id=continuous-moments-08 kp=continuous-moments d=2 section=continuous-moments-sec2
? A crack length $X$ has pdf $f(x) = \dfrac{4x^3}{15}$ for $1 \le x \le 2$, and $0$ otherwise. Find $E(X^3)$, to $3$ decimal places.

**Answer:** 4.838
**Tolerance:** 0.0005

**Solution:**
**Step:** The third moment is $E(X^3) = \int_S x^3 f(x)\,dx$, with support $[1, 2]$.
**Step:** The integrand is $x^3 \cdot \dfrac{4x^3}{15} = \dfrac{4x^6}{15}$, so $E(X^3) = \displaystyle\int_1^2 \frac{4x^6}{15}\,dx$.
**Step:** The antiderivative is $\dfrac{4x^7}{105}$. At $x = 2$ it equals $\dfrac{4 \cdot 128}{105} = \dfrac{512}{105}$ and at $x = 1$ it equals $\dfrac{4}{105}$.
**Step:** Subtract: $E(X^3) = \dfrac{512 - 4}{105} = \dfrac{508}{105} \approx 4.838$. This lies between $1^3 = 1$ and $2^3 = 8$, as it must.

---

:: id=continuous-moments-09 kp=continuous-moments d=2 section=continuous-moments-sec2
? A sensor's offset $X$ has pdf $f(x) = \dfrac{x}{2}$ for $0 \le x \le 2$, and $0$ otherwise. Find $E(X^3)$. Give your answer as a decimal.

**Answer:** 3.2
**Tolerance:** 0.0005

**Solution:**
**Step:** The $n$th moment is $E(X^n) = \int_S x^n f(x)\,dx$. We need $n = 3$ over the support $[0, 2]$.
**Step:** The integrand is $x^3 \cdot \dfrac{x}{2} = \dfrac{x^4}{2}$, so $E(X^3) = \displaystyle\int_0^2 \frac{x^4}{2}\,dx$.
**Step:** The antiderivative is $\dfrac{x^5}{10}$. At $x = 2$ it equals $\dfrac{32}{10} = 3.2$, and at $0$ it is $0$, so $E(X^3) = 3.2$.
**Step:** Sanity check: for $X \in [0, 2]$ we have $X^3 \le 8$, and since most of the density sits near $2$, an average of $3.2$ is plausible.

---

:: id=continuous-moments-10 kp=continuous-moments d=2 section=continuous-moments-sec1
? A relay's lifetime $X$ (in years) has pdf $f(x) = \dfrac{6}{x^7}$ for $x \ge 1$, and $0$ otherwise. Find $E(X^2)$. Give your answer as a decimal.

**Answer:** 1.5
**Tolerance:** 0.0005

**Solution:**
**Step:** The second moment is $E(X^2) = \int_S x^2 f(x)\,dx$. The support is the infinite interval $[1, \infty)$, so the integral is improper.
**Step:** The integrand is $x^2 \cdot \dfrac{6}{x^7} = 6x^{-5}$, so $E(X^2) = \displaystyle\int_1^\infty 6x^{-5}\,dx$.
**Step:** An antiderivative of $6x^{-5}$ is $-\frac{6}{4}x^{-4} = -\frac32 x^{-4}$. It tends to $0$ at $\infty$ and equals $-\frac32$ at $1$, so $E(X^2) = \frac32 = 1.5$.
**Step:** Sanity check: since $X \ge 1$, we need $E(X^2) \ge 1$, and $1.5$ is consistent.

---

:: id=continuous-moments-11 kp=continuous-moments d=2 section=continuous-moments-sec2
? A fatigue measure $X$ has pdf $f(x) = \dfrac{x}{2}$ for $0 \le x \le 2$, and $0$ otherwise. Find $E(X^4)$, to $3$ decimal places.

**Answer:** 5.333
**Tolerance:** 0.0005

**Solution:**
**Step:** The fourth moment is $E(X^4) = \int_S x^4 f(x)\,dx$ with support $[0, 2]$. The recipe is the same as for the second moment, with $x^4$ in place of $x^2$.
**Step:** The integrand is $x^4 \cdot \dfrac{x}{2} = \dfrac{x^5}{2}$, so $E(X^4) = \displaystyle\int_0^2 \frac{x^5}{2}\,dx$.
**Step:** The antiderivative is $\dfrac{x^6}{12}$. At $x = 2$ it equals $\dfrac{64}{12} = \dfrac{16}{3}$, and at $0$ it is $0$. So $E(X^4) = \frac{16}{3} \approx 5.333$.
**Step:** Sanity check: $X^4 \le 16$ on $[0, 2]$, and with the density rising toward $2$ a value of about $5.3$ is plausible.

---

:: id=continuous-moments-12 kp=continuous-moments d=3 section=continuous-moments-sec2
? A vibration amplitude $X$ has pdf
$$f(x) = \begin{cases} \dfrac{3x^2}{2}, & 0 \le x \le 1, \\[4pt] \dfrac14, & 1 < x \le 3, \\[4pt] 0, & \text{otherwise.} \end{cases}$$
Find $E(X^4)$, to $3$ decimal places.

**Answer:** 12.314
**Tolerance:** 0.0005

**Solution:**
**Step:** The fourth moment is $E(X^4) = \int_S x^4 f(x)\,dx$. The density changes at $x = 1$, so we split there and use each piece's formula.
**Step:** First piece, $[0, 1]$: $x^4 \cdot \dfrac{3x^2}{2} = \dfrac{3x^6}{2}$, so $\displaystyle\int_0^1 \frac{3x^6}{2}\,dx = \Big[\frac{3x^7}{14}\Big]_0^1 = \frac{3}{14}$.
**Step:** Second piece, $[1, 3]$: $x^4 \cdot \dfrac14 = \dfrac{x^4}{4}$, so $\displaystyle\int_1^3 \frac{x^4}{4}\,dx = \Big[\frac{x^5}{20}\Big]_1^3 = \frac{243 - 1}{20} = \frac{121}{10}$.
**Step:** Add: $E(X^4) = \frac{3}{14} + \frac{121}{10} = \frac{15 + 847}{70} = \frac{862}{70} = \frac{431}{35} \approx 12.314$.
**Step:** Check: the pdf is valid ($\frac12 + \frac14 \cdot 2 = 1$), and half the probability lies on $[1, 3]$ where $X^4$ ranges up to $81$, so an average near $12$ is believable.

---

:: id=continuous-moments-13 kp=continuous-moments d=3 section=continuous-moments-sec2
? A processing time $X$ has pdf
$$f(x) = \begin{cases} \dfrac{12}{7x^4}, & 1 \le x \le 2, \\[4pt] \dfrac{2}{x^2}, & 2 < x \le 4, \\[4pt] 0, & \text{otherwise.} \end{cases}$$
Find $E(X^4)$, to $3$ decimal places.

**Answer:** 39.048
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall $E(X^4) = \int_S x^4 f(x)\,dx$. The pdf changes formula at $x = 2$, so we split there.
**Step:** First piece, $[1, 2]$: the powers of $x$ cancel, $x^4 \cdot \dfrac{12}{7x^4} = \dfrac{12}{7}$, so $\displaystyle\int_1^2 \frac{12}{7}\,dx = \frac{12}{7}(2 - 1) = \frac{12}{7}$.
**Step:** Second piece, $[2, 4]$: $x^4 \cdot \dfrac{2}{x^2} = 2x^2$, so $\displaystyle\int_2^4 2x^2\,dx = \Big[\frac{2x^3}{3}\Big]_2^4 = \frac{2(64 - 8)}{3} = \frac{112}{3}$.
**Step:** Add: $E(X^4) = \frac{12}{7} + \frac{112}{3} = \frac{36 + 784}{21} = \frac{820}{21} \approx 39.048$.
**Step:** Check: the pdf is valid, since the first piece has area $\frac{12}{7}\cdot\frac13\left(1 - \frac18\right) = \frac12$ and the second $2\left(\frac12 - \frac14\right) = \frac12$. Values of $X$ near $4$ give $X^4$ near $256$, so the average is pulled well above $16$.

---

:: id=continuous-moments-14 kp=continuous-moments d=3 section=continuous-moments-sec1
? A response time $X$ has pdf
$$f(x) = \begin{cases} \dfrac14, & 0 \le x \le 2, \\[4pt] \dfrac{32}{x^5}, & x > 2, \\[4pt] 0, & \text{otherwise.} \end{cases}$$
Find $E(X^2)$, to $3$ decimal places.

**Answer:** 4.667
**Tolerance:** 0.0005

**Solution:**
**Step:** The second moment is $E(X^2) = \int_S x^2 f(x)\,dx$. We split at $x = 2$, and the second piece is a tail running to $\infty$, so its integral is improper.
**Step:** First piece, $[0, 2]$: $\displaystyle\int_0^2 x^2 \cdot \frac14\,dx = \Big[\frac{x^3}{12}\Big]_0^2 = \frac{8}{12} = \frac23$.
**Step:** Second piece, $[2, \infty)$: $x^2 \cdot \dfrac{32}{x^5} = 32x^{-3}$, so
$$\int_2^\infty 32x^{-3}\,dx = \Big[-16x^{-2}\Big]_2^\infty = 0 + \frac{16}{4} = 4.$$
**Step:** Add: $E(X^2) = \frac23 + 4 = \frac{14}{3} \approx 4.667$.
**Step:** Check: the pdf is valid, since the tail has area $\int_2^\infty 32x^{-5}\,dx = \frac{32}{4 \cdot 16} = \frac12$ and the flat part has area $\frac12$.

---

:: id=continuous-moments-15 kp=continuous-moments d=2 section=continuous-moments-sec3
? A strain $X$ has pdf $f(x) = \dfrac{3x^2}{8}$ for $0 \le x \le 2$, and $0$ otherwise. Find $E(2X^2 + 3)$. Give your answer as a decimal.

**Answer:** 7.8
**Tolerance:** 0.0005

**Solution:**
**Step:** Expected value is linear, so $E(aX^2 + c) = aE(X^2) + c$. Here $a = 2$ and $c = 3$, so we need $E(X^2)$ only.
**Step:** The second moment is $E(X^2) = \displaystyle\int_0^2 x^2 \cdot \frac{3x^2}{8}\,dx = \int_0^2 \frac{3x^4}{8}\,dx = \Big[\frac{3x^5}{40}\Big]_0^2 = \frac{96}{40} = 2.4$.
**Step:** Combine: $E(2X^2 + 3) = 2 \cdot 2.4 + 3 = 7.8$.
**Step:** The constant $3$ just shifts the mean, so it never enters the integral.

---

:: id=continuous-moments-16 kp=continuous-moments d=3 section=continuous-moments-sec3
? A normalized stress $X$ has pdf $f(x) = x^2 + \dfrac23$ for $0 \le x \le 1$, and $0$ otherwise, and it is known that $E(X) = \dfrac{7}{12}$. Find $E(3X^3 - 4X + 2)$, to $3$ decimal places.

**Answer:** 0.667
**Tolerance:** 0.0005

**Solution:**
**Step:** By linearity, $E(3X^3 - 4X + 2) = 3E(X^3) - 4E(X) + 2$. The problem gives $E(X) = \frac{7}{12}$, so the missing piece is the third moment.
**Step:** $E(X^3) = \displaystyle\int_0^1 x^3\left(x^2 + \frac23\right)dx = \int_0^1 \left(x^5 + \frac23 x^3\right)dx = \Big[\frac{x^6}{6} + \frac{x^4}{6}\Big]_0^1 = \frac16 + \frac16 = \frac13$.
**Step:** Combine: $3 \cdot \frac13 - 4 \cdot \frac{7}{12} + 2 = 1 - \frac73 + 2 = \frac23 \approx 0.667$.
**Step:** Check: on $[0, 1]$ the quantity $3x^3 - 4x + 2$ equals $2$ at $x = 0$, dips to about $0.22$ near $x = 0.67$, and returns to $1$ at $x = 1$. Its average under this density cannot go below that dip, and $0.667$ is above it, so the answer is plausible.

---

:: id=continuous-moments-17 kp=continuous-moments d=2 section=continuous-moments-sec3
? A signal $X$ has pdf $f(x) = \dfrac{2x}{9}$ for $0 \le x \le 3$, and $0$ otherwise, and it is known that $E(X) = 2$. Find $E(6X^2 - X)$. Give your answer as a decimal.

**Answer:** 25
**Tolerance:** 0.0005

**Solution:**
**Step:** By linearity, $E(6X^2 - X) = 6E(X^2) - E(X)$. We are given $E(X) = 2$, so only the second moment needs an integral.
**Step:** $E(X^2) = \displaystyle\int_0^3 x^2 \cdot \frac{2x}{9}\,dx = \int_0^3 \frac{2x^3}{9}\,dx = \Big[\frac{x^4}{18}\Big]_0^3 = \frac{81}{18} = 4.5$.
**Step:** Combine: $E(6X^2 - X) = 6 \cdot 4.5 - 2 = 27 - 2 = 25$.

---

:: id=continuous-moments-18 kp=continuous-moments d=4 section=continuous-moments-sec1
? A centered noise value $X$ has pdf
$$f(x) = \begin{cases} \dfrac15, & -2 \le x < -1, \\[4pt] \dfrac15, & -1 \le x < 1, \\[4pt] \dfrac{4x}{15}, & 1 \le x \le 2, \\[4pt] 0, & \text{otherwise.} \end{cases}$$
Find $E(X^2)$. Give your answer as a decimal.

**Answer:** 1.6
**Tolerance:** 0.0005

**Solution:**
**Step:** The second moment is $E(X^2) = \int_S x^2 f(x)\,dx$. There are three pieces, with breakpoints at $-1$ and $1$, so we integrate $x^2 f(x)$ on each and add. Two of the pieces lie partly on negative $x$.
**Step:** Piece on $[-2, -1)$: $\displaystyle\int_{-2}^{-1} \frac{x^2}{5}\,dx = \Big[\frac{x^3}{15}\Big]_{-2}^{-1} = \frac{-1 - (-8)}{15} = \frac{7}{15}$.
**Step:** Piece on $[-1, 1)$: $\displaystyle\int_{-1}^{1} \frac{x^2}{5}\,dx = \Big[\frac{x^3}{15}\Big]_{-1}^{1} = \frac{1 - (-1)}{15} = \frac{2}{15}$.
**Step:** Piece on $[1, 2]$: $x^2 \cdot \dfrac{4x}{15} = \dfrac{4x^3}{15}$, so $\displaystyle\int_1^2 \frac{4x^3}{15}\,dx = \Big[\frac{x^4}{15}\Big]_1^2 = \frac{16 - 1}{15} = 1$.
**Step:** Add: $E(X^2) = \frac{7}{15} + \frac{2}{15} + 1 = \frac{24}{15} = \frac85 = 1.6$.
**Step:** Check: $X \in [-2, 2]$ so $X^2 \le 4$, and the density is highest on $[1, 2]$ where $X^2 \ge 1$. An average of $1.6$ is plausible. The pdf is valid: $\frac15 + \frac25 + \frac{4(4 - 1)}{30} = \frac15 + \frac25 + \frac25 = 1$.

---

:: id=continuous-moments-19 kp=continuous-moments d=3 section=continuous-moments-sec2
? A wear index $X$ has pdf $f(x) = \dfrac{5x^4}{32}$ for $0 \le x \le 2$, and $0$ otherwise. Find $E(X^5)$. Give your answer as a decimal.

**Answer:** 16
**Tolerance:** 0.0005

**Solution:**
**Step:** The fifth moment is $E(X^5) = \int_S x^5 f(x)\,dx$, with support $[0, 2]$. The pattern for the $n$th moment is the same for every $n$: multiply the density by $x^n$ and integrate.
**Step:** The integrand is $x^5 \cdot \dfrac{5x^4}{32} = \dfrac{5x^9}{32}$, so $E(X^5) = \displaystyle\int_0^2 \frac{5x^9}{32}\,dx$.
**Step:** The antiderivative is $\dfrac{5x^{10}}{320} = \dfrac{x^{10}}{64}$. At $x = 2$ it equals $\dfrac{1024}{64} = 16$, and at $0$ it is $0$. So $E(X^5) = 16$.
**Step:** Check: $X^5 \le 32$ on $[0, 2]$ and the density piles up near $x = 2$, so an average of $16$ is plausible.

---

:: id=continuous-moments-20 kp=continuous-moments d=4 section=continuous-moments-sec2
? A packet delay $X$ has pdf
$$f(x) = \begin{cases} \dfrac{12}{7x^4}, & 1 \le x \le 2, \\[4pt] \dfrac{32}{x^5}, & x > 2, \\[4pt] 0, & \text{otherwise.} \end{cases}$$
Find $E(X^3)$, to $3$ decimal places.

**Answer:** 17.188
**Tolerance:** 0.0005

**Solution:**
**Step:** The third moment is $E(X^3) = \int_S x^3 f(x)\,dx$. We split at $x = 2$, and the second piece is an infinite tail. The tail decays as $x^{-5}$, which is faster than the $x^{-4}$ needed for a third moment, so the integral converges.
**Step:** First piece, $[1, 2]$: $x^3 \cdot \dfrac{12}{7x^4} = \dfrac{12}{7x}$, so $\displaystyle\int_1^2 \frac{12}{7x}\,dx = \frac{12}{7}\Big[\ln x\Big]_1^2 = \frac{12\ln 2}{7} \approx 1.188$.
**Step:** Second piece, $[2, \infty)$: $x^3 \cdot \dfrac{32}{x^5} = 32x^{-2}$, so $\displaystyle\int_2^\infty 32x^{-2}\,dx = \Big[-\frac{32}{x}\Big]_2^\infty = 16$.
**Step:** Add: $E(X^3) = 16 + \frac{12\ln 2}{7} \approx 17.188$.
**Step:** Check: the pdf is valid, since the first piece has area $\frac12$ and the tail $\int_2^\infty 32x^{-5}\,dx = \frac12$. Half the probability is beyond $x = 2$, where $X^3 \ge 8$, so a value above $8$ is expected.

---

:: id=continuous-moments-21 kp=continuous-moments d=5 section=continuous-moments-sec3
? A noise value $X$ has pdf
$$f(x) = \begin{cases} \dfrac15, & -2 \le x < 1, \\[4pt] \dfrac{4x}{15}, & 1 \le x \le 2, \\[4pt] 0, & \text{otherwise.} \end{cases}$$
Find $E\big[(2X - 1)^2\big]$, to $3$ decimal places.

**Answer:** 6.111
**Tolerance:** 0.0005

**Solution:**
**Step:** The function $(2X - 1)^2$ is a quadratic in $X$, so first expand it: $(2X - 1)^2 = 4X^2 - 4X + 1$. By linearity,
$$E\big[(2X - 1)^2\big] = 4E(X^2) - 4E(X) + 1.$$
We need both the first and the second moment of $X$.
**Step:** First moment: $E(X) = \displaystyle\int_{-2}^{1} \frac{x}{5}\,dx + \int_1^2 \frac{4x^2}{15}\,dx = \Big[\frac{x^2}{10}\Big]_{-2}^{1} + \Big[\frac{4x^3}{45}\Big]_1^2 = \frac{1 - 4}{10} + \frac{4 \cdot 7}{45} = -\frac{3}{10} + \frac{28}{45} = \frac{29}{90}$.
**Step:** Second moment: $E(X^2) = \displaystyle\int_{-2}^{1} \frac{x^2}{5}\,dx + \int_1^2 \frac{4x^3}{15}\,dx = \Big[\frac{x^3}{15}\Big]_{-2}^{1} + \Big[\frac{x^4}{15}\Big]_1^2 = \frac{1 + 8}{15} + \frac{16 - 1}{15} = \frac{9}{15} + 1 = \frac85$.
**Step:** Combine: $4 \cdot \frac85 - 4 \cdot \frac{29}{90} + 1 = \frac{32}{5} - \frac{58}{45} + 1 = \frac{288 - 58 + 45}{45} = \frac{275}{45} = \frac{55}{9} \approx 6.111$.
**Step:** Check: the pdf is valid ($3 \cdot \frac15 + \int_1^2 \frac{4x}{15}\,dx = \frac35 + \frac25 = 1$). And $E[(2X-1)^2] \ge (2E(X) - 1)^2 \approx 0.1$, so a value near $6$ is consistent, since $X$ spreads over $[-2, 2]$ and $(2X-1)^2$ reaches $25$ at $x = -2$.

---

:: id=continuous-moments-22 kp=continuous-moments d=3 section=continuous-moments-sec3
? A queue length $X$ has pdf $f(x) = \dfrac{2x}{9}$ for $0 \le x \le 3$, and $0$ otherwise, and it is known that $E(X) = 2$. Find $E\big[X(3 - X)\big]$. Give your answer as a decimal.

**Answer:** 1.5
**Tolerance:** 0.0005

**Solution:**
**Step:** Expand the product first: $X(3 - X) = 3X - X^2$. By linearity, $E\big[X(3 - X)\big] = 3E(X) - E(X^2)$. Only the second moment is missing.
**Step:** $E(X^2) = \displaystyle\int_0^3 x^2 \cdot \frac{2x}{9}\,dx = \Big[\frac{x^4}{18}\Big]_0^3 = \frac{81}{18} = 4.5$.
**Step:** Combine: $E\big[X(3 - X)\big] = 3 \cdot 2 - 4.5 = 1.5$.
**Step:** Check: $X(3-X)$ is at most $2.25$ on $[0, 3]$ (at $x = 1.5$), so a mean of $1.5$ is plausible.

---

:: id=continuous-moments-23 kp=continuous-moments d=1 section=continuous-moments-sec3
? A load $X$ has pdf $f(x) = \dfrac{x}{2}$ for $0 \le x \le 2$, and $0$ otherwise. Find $E(2X^2 + 3)$. Give your answer as a decimal.

**Answer:** 7
**Tolerance:** 0.0005

**Solution:**
**Step:** Expected value is linear, so $E(2X^2 + 3) = 2E(X^2) + 3$. We first need the second moment $E(X^2) = \int_S x^2 f(x)\,dx$.
**Step:** $E(X^2) = \displaystyle\int_0^2 x^2 \cdot \frac{x}{2}\,dx = \int_0^2 \frac{x^3}{2}\,dx = \Big[\frac{x^4}{8}\Big]_0^2 = 2$.
**Step:** Then $E(2X^2 + 3) = 2 \cdot 2 + 3 = 7$.
