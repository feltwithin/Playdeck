:: id=continuous-percentiles-01 kp=continuous-percentiles d=1 section=continuous-percentiles-sec1
? $X$ has CDF $F(x) = \dfrac{x^3}{8}$ for $0 \le x \le 2$ (and $0$ below, $1$ above). Find the median, to $3$ decimal places.

**Answer:** 1.587
**Tolerance:** 0.0005

**Solution:**
**Step:** The median $m$ is the point with half the probability below it: $P(X \le m) = F(m) = \frac12$. So we set the CDF equal to $\frac12$ and solve.
**Step:** In the support $0 \le x \le 2$ the CDF is $\frac{x^3}{8}$, so $\frac{m^3}{8} = \frac12$, which gives $m^3 = 4$.
**Step:** Take the cube root: $m = 4^{1/3} \approx 1.587$. It lies in $[0, 2]$, so it is a valid answer.

---

:: id=continuous-percentiles-02 kp=continuous-percentiles d=1 section=continuous-percentiles-sec1
? $X$ has CDF $F(x) = 0$ for $x < 1$ and $F(x) = 1 - \dfrac{1}{x^2}$ for $x \ge 1$. Find the median, to $3$ decimal places.

**Answer:** 1.414
**Tolerance:** 0.0005

**Solution:**
**Step:** The median $m$ satisfies $F(m) = \frac12$, because half the probability lies at or below it.
**Step:** The median must be at least $1$ (the start of the support), so use the second formula: $1 - \dfrac{1}{m^2} = \dfrac12$. Then $\dfrac{1}{m^2} = \dfrac12$ and $m^2 = 2$.
**Step:** Take the positive root, since $m \ge 1$: $m = \sqrt2 \approx 1.414$. Check: $F(\sqrt2) = 1 - \frac12 = \frac12$.

---

:: id=continuous-percentiles-03 kp=continuous-percentiles d=1 section=continuous-percentiles-sec1
? $X$ has CDF $F(x) = 0$ for $x < 0$ and $F(x) = 1 - e^{-x/4}$ for $x \ge 0$. Find the median, to $3$ decimal places.

**Answer:** 2.773
**Tolerance:** 0.0005

**Solution:**
**Step:** The median $m$ is defined by $F(m) = \frac12$. Since half the probability must lie below it, this is the equation to solve.
**Step:** In the support $x \ge 0$: $1 - e^{-m/4} = \frac12$, so $e^{-m/4} = \frac12$.
**Step:** Take the natural log of both sides: $-\frac{m}{4} = \ln\frac12 = -\ln 2$. So $m = 4\ln 2 \approx 2.773$.

---

:: id=continuous-percentiles-04 kp=continuous-percentiles d=1 section=continuous-percentiles-sec1
? $X$ has CDF $F(x) = 0$ for $x < 1$ and $F(x) = 1 - \dfrac{1}{x^3}$ for $x \ge 1$. Find the median, to $3$ decimal places.

**Answer:** 1.260
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall that the median $m$ satisfies $F(m) = \frac12$.
**Step:** The median lies in the support $x \ge 1$, so $1 - \dfrac{1}{m^3} = \dfrac12$, which means $\dfrac{1}{m^3} = \dfrac12$ and $m^3 = 2$.
**Step:** Take the cube root: $m = 2^{1/3} \approx 1.260$, which is above $1$, so it lies in the support.

---

:: id=continuous-percentiles-05 kp=continuous-percentiles d=2 section=continuous-percentiles-sec2
? $X$ has pdf $f(x) = \dfrac{4}{x^5}$ for $x \ge 1$, and $0$ otherwise. Find the median, to $3$ decimal places.

**Answer:** 1.189
**Tolerance:** 0.0005

**Solution:**
**Step:** The median $m$ satisfies $P(X \le m) = \frac12$. We have a pdf, not a CDF, so we build the area from the start of the support up to $m$.
**Step:** The density is $0$ below $1$, so $P(X \le m) = \displaystyle\int_1^m 4x^{-5}\,dx = \Big[-x^{-4}\Big]_1^m = 1 - \dfrac{1}{m^4}$.
**Step:** Set it equal to $\frac12$: $\dfrac{1}{m^4} = \dfrac12$, so $m^4 = 2$.
**Step:** Take the positive fourth root (the median must be at least $1$): $m = 2^{1/4} \approx 1.189$.

---

:: id=continuous-percentiles-06 kp=continuous-percentiles d=2 section=continuous-percentiles-sec2
? $Y$ has pdf $f(y) = 8e^{-8y}$ for $y \ge 0$, and $0$ otherwise. Find the median, to $4$ decimal places.

**Answer:** 0.0866
**Tolerance:** 0.00005

**Solution:**
**Step:** The median $m$ satisfies $P(Y \le m) = \frac12$, so we first need the area from $0$ to $m$.
**Step:** $\displaystyle\int_0^m 8e^{-8y}\,dy = \Big[-e^{-8y}\Big]_0^m = 1 - e^{-8m}$.
**Step:** Set it equal to $\frac12$: $e^{-8m} = \frac12$. Take logs: $-8m = -\ln 2$, so $m = \dfrac{\ln 2}{8}$.
**Step:** $m = \frac{0.6931}{8} \approx 0.0866$. Check: the mean of this variable is $\frac18 = 0.125$, and the median of a right-skewed variable lies below the mean, as it does here.

---

:: id=continuous-percentiles-07 kp=continuous-percentiles d=2 section=continuous-percentiles-sec2
? $X$ has pdf $f(x) = \dfrac{3x^2}{64}$ for $0 \le x \le 4$, and $0$ otherwise. Find the median, to $3$ decimal places.

**Answer:** 3.175
**Tolerance:** 0.0005

**Solution:**
**Step:** The median $m$ satisfies $P(X \le m) = \frac12$. Integrate the density from the start of the support, $0$, to $m$.
**Step:** $\displaystyle\int_0^m \frac{3x^2}{64}\,dx = \frac{3}{64}\cdot\frac{x^3}{3}\Big|_0^m = \frac{m^3}{64}$.
**Step:** Set $\frac{m^3}{64} = \frac12$, so $m^3 = 32$ and $m = 32^{1/3} \approx 3.175$.
**Step:** Check: $3.175$ lies in $[0, 4]$ and is above the midpoint $2$, which makes sense because the density grows with $x$, pushing the probability to the right.

---

:: id=continuous-percentiles-08 kp=continuous-percentiles d=2 section=continuous-percentiles-sec2
? $X$ has pdf $f(x) = \dfrac{3}{32}\,x(4 - x)$ for $0 \le x \le 4$, and $0$ otherwise. Find the median.

**Answer:** 2
**Tolerance:** 0.0005

**Solution:**
**Step:** The median $m$ satisfies $P(X \le m) = \frac12$. First build the area from $0$ to $m$: $\displaystyle\int_0^m \frac{3}{32}(4x - x^2)\,dx = \frac{3}{32}\left(2m^2 - \frac{m^3}{3}\right) = \frac{6m^2 - m^3}{32}$.
**Step:** Test the natural guess $m = 2$, the midpoint of the support: $\frac{6\cdot 4 - 8}{32} = \frac{16}{32} = \frac12$. It works.
**Step:** The reason is symmetry. The density $\frac{3}{32}x(4 - x)$ is an arch with its peak at $x = 2$, and $f(2 + u) = f(2 - u)$, so the area splits equally on the two sides of $2$. Hence $m = 2$.

---

:: id=continuous-percentiles-09 kp=continuous-percentiles d=2 section=continuous-percentiles-sec2
? $X$ has pdf $f(x) = \dfrac{x}{2}$ for $0 \le x \le 2$, and $0$ otherwise. Find the median, to $3$ decimal places.

**Answer:** 1.414
**Tolerance:** 0.0005

**Solution:**
**Step:** The median $m$ satisfies $P(X \le m) = \frac12$, so we need the area from $0$ to $m$.
**Step:** $\displaystyle\int_0^m \frac{x}{2}\,dx = \frac12\cdot\frac{m^2}{2} = \frac{m^2}{4}$.
**Step:** Set $\frac{m^2}{4} = \frac12$, so $m^2 = 2$ and $m = \sqrt2 \approx 1.414$ (the positive root, because $m$ must lie in $[0, 2]$).

---

:: id=continuous-percentiles-10 kp=continuous-percentiles d=2 section=continuous-percentiles-sec3
? $X$ has CDF $F(x) = \dfrac{x^2}{36}$ for $0 \le x \le 6$ (and $0$ below, $1$ above). Find the interquartile range, to $3$ decimal places.

**Answer:** 2.196
**Tolerance:** 0.0005

**Solution:**
**Step:** The interquartile range is $\text{IQR} = q_3 - q_1$, where $F(q_1) = \frac14$ and $F(q_3) = \frac34$. We find both quartiles first.
**Step:** Lower quartile: $\frac{q_1^2}{36} = \frac14$, so $q_1^2 = 9$ and $q_1 = 3$ (positive root, inside $[0, 6]$).
**Step:** Upper quartile: $\frac{q_3^2}{36} = \frac34$, so $q_3^2 = 27$ and $q_3 = 3\sqrt3 \approx 5.196$.
**Step:** Subtract: $\text{IQR} = 5.196 - 3 = 2.196$.

---

:: id=continuous-percentiles-11 kp=continuous-percentiles d=2 section=continuous-percentiles-sec3
? $X$ has CDF $F(x) = 0$ for $x < 0$ and $F(x) = 1 - e^{-x/3}$ for $x \ge 0$. Find the interquartile range, to $3$ decimal places.

**Answer:** 3.296
**Tolerance:** 0.0005

**Solution:**
**Step:** $\text{IQR} = q_3 - q_1$ with $F(q_1) = \frac14$ and $F(q_3) = \frac34$. Solve $1 - e^{-q/3} = p$ in general: $e^{-q/3} = 1 - p$, so $q = -3\ln(1 - p)$.
**Step:** Lower quartile ($p = \frac14$): $q_1 = -3\ln\frac34 = 3\ln\frac43 \approx 0.863$.
**Step:** Upper quartile ($p = \frac34$): $q_3 = -3\ln\frac14 = 3\ln 4 \approx 4.159$.
**Step:** Subtract: $\text{IQR} = 3\ln 4 - 3\ln\frac43 = 3\ln 3 \approx 3.296$.

---

:: id=continuous-percentiles-12 kp=continuous-percentiles d=3 section=continuous-percentiles-sec3
? $X$ has CDF $F(x) = \dfrac{x^3}{27}$ for $0 \le x \le 3$ (and $0$ below, $1$ above). Find the interquartile range, to $3$ decimal places.

**Answer:** 0.836
**Tolerance:** 0.0005

**Solution:**
**Step:** The interquartile range is $q_3 - q_1$, where $q_1$ and $q_3$ solve $F(q) = 0.25$ and $F(q) = 0.75$.
**Step:** Lower quartile: $\frac{q_1^3}{27} = \frac14$, so $q_1^3 = 6.75$ and $q_1 = 6.75^{1/3} \approx 1.890$.
**Step:** Upper quartile: $\frac{q_3^3}{27} = \frac34$, so $q_3^3 = 20.25$ and $q_3 = 20.25^{1/3} \approx 2.726$.
**Step:** Subtract: $\text{IQR} \approx 2.7257 - 1.8899 = 0.836$. Check: both quartiles lie in $[0, 3]$, and the IQR is far smaller than the support's length, which fits a density concentrated near $x = 3$.

---

:: id=continuous-percentiles-13 kp=continuous-percentiles d=3 section=continuous-percentiles-sec3
? $X$ has pdf $f(x) = \dfrac{2}{x^3}$ for $x \ge 1$, and $0$ otherwise. Find the interquartile range, to $3$ decimal places.

**Answer:** 0.845
**Tolerance:** 0.0005

**Solution:**
**Step:** We have a pdf, so first build the CDF. The density is $0$ below $1$, so for $x \ge 1$: $F(x) = \displaystyle\int_1^x 2t^{-3}\,dt = \Big[-t^{-2}\Big]_1^x = 1 - \dfrac{1}{x^2}$.
**Step:** Lower quartile: $1 - \frac{1}{q_1^2} = \frac14$, so $\frac{1}{q_1^2} = \frac34$ and $q_1^2 = \frac43$. Hence $q_1 = \sqrt{4/3} \approx 1.1547$.
**Step:** Upper quartile: $1 - \frac{1}{q_3^2} = \frac34$, so $\frac{1}{q_3^2} = \frac14$ and $q_3 = 2$.
**Step:** Subtract: $\text{IQR} = 2 - 1.1547 = 0.8453 \approx 0.845$. Both quartiles are at least $1$, so they lie in the support.

---

:: id=continuous-percentiles-14 kp=continuous-percentiles d=2 section=continuous-percentiles-sec3
? $X$ has CDF $F(x) = 0$ for $x < 1$ and $F(x) = 1 - \dfrac{1}{x^4}$ for $x \ge 1$. Find the upper quartile $q_3$, to $3$ decimal places.

**Answer:** 1.414
**Tolerance:** 0.0005

**Solution:**
**Step:** The upper quartile is the $75$th percentile, the point with $75\%$ of the probability below it: $F(q_3) = \frac34$.
**Step:** In the support $x \ge 1$: $1 - \dfrac{1}{q_3^4} = \dfrac34$, so $\dfrac{1}{q_3^4} = \dfrac14$ and $q_3^4 = 4$.
**Step:** Take the positive fourth root: $q_3 = 4^{1/4} = \sqrt2 \approx 1.414$.

---

:: id=continuous-percentiles-15 kp=continuous-percentiles d=2 section=continuous-percentiles-sec3
? $X$ has CDF $F(x) = \dfrac{x^3}{64}$ for $0 \le x \le 4$ (and $0$ below, $1$ above). Find the lower quartile $q_1$, to $3$ decimal places.

**Answer:** 2.520
**Tolerance:** 0.0005

**Solution:**
**Step:** The lower quartile is the $25$th percentile, with a quarter of the probability below it: $F(q_1) = \frac14$.
**Step:** In the support: $\dfrac{q_1^3}{64} = \dfrac14$, so $q_1^3 = 16$.
**Step:** Take the cube root: $q_1 = 16^{1/3} \approx 2.520$, which lies in $[0, 4]$.

---

:: id=continuous-percentiles-16 kp=continuous-percentiles d=3 section=continuous-percentiles-sec4
? $Y$ has pdf $f(y) = \dfrac12 e^{-y/2}$ for $y \ge 0$, and $0$ otherwise. Find the $90$th percentile, to $3$ decimal places.

**Answer:** 4.605
**Tolerance:** 0.0005

**Solution:**
**Step:** The $90$th percentile is $y_p$ with $p = 0.90$ and $P(Y \le y_p) = 0.90$. With a pdf we first build the CDF.
**Step:** $P(Y \le y) = \displaystyle\int_0^y \frac12 e^{-t/2}\,dt = \Big[-e^{-t/2}\Big]_0^y = 1 - e^{-y/2}$.
**Step:** Set $1 - e^{-y/2} = 0.90$, so $e^{-y/2} = 0.10$. Take logs: $-\frac{y}{2} = \ln 0.1$, so $y = -2\ln 0.1 = 2\ln 10$.
**Step:** $y \approx 4.605$. Sanity check: the mean is $2$, and the $90$th percentile of an exponential is a bit over twice the mean, so $4.6$ is right.

---

:: id=continuous-percentiles-17 kp=continuous-percentiles d=5 section=continuous-percentiles-sec4
? $X$ has pdf

$$f(x) = \begin{cases} \dfrac12, & 0 \le x \le 1,\\[4pt] \dfrac32\,e^{-3(x - 1)}, & x > 1,\\[4pt] 0, & \text{otherwise.}\end{cases}$$

Find the $80$th percentile, to $3$ decimal places.

**Answer:** 1.305
**Tolerance:** 0.0005

**Solution:**
**Step:** The $80$th percentile $x_p$ satisfies $P(X \le x_p) = 0.8$. First decide which piece it lies in. The first piece, $[0, 1]$, holds area $\frac12 \cdot 1 = \frac12$, and $0.5 < 0.8$, so the percentile lies beyond $1$, in the exponential piece.
**Step:** For $x > 1$ the CDF is the area of the first piece plus the new area: $F(x) = \frac12 + \displaystyle\int_1^x \frac32 e^{-3(t - 1)}\,dt = \frac12 + \frac12\left(1 - e^{-3(x - 1)}\right) = 1 - \frac12 e^{-3(x - 1)}$.
**Step:** Set $F(x) = 0.8$: $\frac12 e^{-3(x - 1)} = 0.2$, so $e^{-3(x - 1)} = 0.4$.
**Step:** Take logs: $-3(x - 1) = \ln 0.4$, so $x = 1 + \dfrac{\ln 2.5}{3} \approx 1 + 0.3054 = 1.305$.
**Step:** Check: $1.305 > 1$, so it lies in the piece we assumed, and $F(1.305) = 1 - \frac12(0.4) = 0.8$.

---

:: id=continuous-percentiles-18 kp=continuous-percentiles d=2 section=continuous-percentiles-sec4
? $Y$ has pdf $f(y) = e^{-y}$ for $y \ge 0$, and $0$ otherwise. Find the $20$th percentile, to $3$ decimal places.

**Answer:** 0.223
**Tolerance:** 0.0005

**Solution:**
**Step:** The $20$th percentile corresponds to $p = 0.20$, so we need $y_p$ with $P(Y \le y_p) = 0.20$.
**Step:** Build the area from $0$: $\displaystyle\int_0^y e^{-t}\,dt = 1 - e^{-y}$.
**Step:** Set $1 - e^{-y} = 0.20$, so $e^{-y} = 0.80$. Take logs: $-y = \ln 0.8$, so $y = -\ln 0.8 = \ln 1.25 \approx 0.223$.

---

:: id=continuous-percentiles-19 kp=continuous-percentiles d=2 section=continuous-percentiles-sec4
? $X$ has pdf $f(x) = \dfrac{x}{12}$ for $1 \le x \le 5$, and $0$ otherwise. Find the $27$th percentile, to $3$ decimal places.

**Answer:** 2.735
**Tolerance:** 0.0005

**Solution:**
**Step:** The $27$th percentile is the point $x_p$ with $p = 0.27$ and $P(X \le x_p) = 0.27$. The density is $0$ below $1$, so the area starts at $1$.
**Step:** $P(X \le x) = \displaystyle\int_1^x \frac{t}{12}\,dt = \frac{x^2 - 1}{24}$.
**Step:** Set $\frac{x^2 - 1}{24} = 0.27$, so $x^2 - 1 = 6.48$ and $x^2 = 7.48$.
**Step:** Take the positive root, since $x$ must lie in $[1, 5]$: $x = \sqrt{7.48} \approx 2.735$.

---

:: id=continuous-percentiles-20 kp=continuous-percentiles d=3 section=continuous-percentiles-sec4
? $X$ has pdf $f(x) = \dfrac{4}{3x^2}$ for $1 \le x \le 4$, and $0$ otherwise. Find the $60$th percentile, to $3$ decimal places.

**Answer:** 1.818
**Tolerance:** 0.0005

**Solution:**
**Step:** The $60$th percentile $x_p$ satisfies $P(X \le x_p) = 0.60$. First build the CDF from the start of the support at $1$.
**Step:** $P(X \le x) = \displaystyle\int_1^x \frac{4}{3t^2}\,dt = \frac43\Big[-\frac1t\Big]_1^x = \frac43\left(1 - \frac1x\right)$.
**Step:** Set $\frac43\left(1 - \frac1x\right) = 0.6$, so $1 - \frac1x = 0.45$ and $\frac1x = 0.55$.
**Step:** So $x = \frac{1}{0.55} \approx 1.818$. Check: it lies in $[1, 4]$, and at $x = 4$ the CDF would be $\frac43\cdot\frac34 = 1$, so the density is valid.

---

:: id=continuous-percentiles-21 kp=continuous-percentiles d=3 section=continuous-percentiles-sec4
? $X$ has pdf $f(x) = \dfrac{3}{x^4}$ for $x \ge 1$, and $0$ otherwise. Find the $90$th percentile, to $3$ decimal places.

**Answer:** 2.154
**Tolerance:** 0.0005

**Solution:**
**Step:** The $90$th percentile $x_p$ satisfies $P(X \le x_p) = 0.90$. We have a pdf, so first build the CDF from the start of the support.
**Step:** $P(X \le x) = \displaystyle\int_1^x 3t^{-4}\,dt = \Big[-t^{-3}\Big]_1^x = 1 - \dfrac{1}{x^3}$.
**Step:** Set $1 - \dfrac{1}{x^3} = 0.90$, so $\dfrac{1}{x^3} = 0.10$ and $x^3 = 10$.
**Step:** Take the cube root: $x = 10^{1/3} \approx 2.154$. It exceeds $1$, so it lies in the support.

---

:: id=continuous-percentiles-22 kp=continuous-percentiles d=2 section=continuous-percentiles-sec4
? $X$ has pdf $f(x) = \dfrac{3x^2}{64}$ for $0 \le x \le 4$, and $0$ otherwise. Find the $10$th percentile, to $3$ decimal places.

**Answer:** 1.857
**Tolerance:** 0.0005

**Solution:**
**Step:** The $10$th percentile is the point $x_p$ with $P(X \le x_p) = 0.10$.
**Step:** The density is $0$ below $0$, so build the area from the start of the support: $\displaystyle\int_0^x \frac{3t^2}{64}\,dt = \frac{x^3}{64}$.
**Step:** Set this area equal to $p$, that is $\frac{x^3}{64} = 0.10$. Multiplying both sides by $64$ gives $x^3 = 6.4$.
**Step:** Take the cube root: $x = 6.4^{1/3} \approx 1.857$. It lies in $[0, 4]$, so it is a valid answer, and it is small because little of the probability sits near $0$.

---

:: id=continuous-percentiles-23 kp=continuous-percentiles d=3 section=continuous-percentiles-sec4
? $X$ has pdf $f(x) = \dfrac{3}{16}\sqrt{x}$ for $0 \le x \le 4$, and $0$ otherwise. Find the $75$th percentile (the upper quartile), to $3$ decimal places.

**Answer:** 3.302
**Tolerance:** 0.0005

**Solution:**
**Step:** The $75$th percentile satisfies $P(X \le x_p) = 0.75$. Build the CDF from $0$, writing $\sqrt{t}$ as $t^{1/2}$.
**Step:** $\displaystyle\int_0^x \frac{3}{16}t^{1/2}\,dt = \frac{3}{16}\cdot\frac23\,x^{3/2} = \frac{x^{3/2}}{8}$.
**Step:** Set $\frac{x^{3/2}}{8} = 0.75$, so $x^{3/2} = 6$.
**Step:** Raise both sides to the power $\frac23$ to undo the $\frac32$: $x = 6^{2/3} \approx 3.302$. Check: this is inside $[0, 4]$, and $\frac{3.302^{1.5}}{8} = \frac{6}{8} = 0.75$.

---

:: id=continuous-percentiles-24 kp=continuous-percentiles d=3 section=continuous-percentiles-sec4
? $X$ has pdf $f(x) = 0.2\,e^{-0.2x}$ for $x \ge 0$, and $0$ otherwise. Find the $5$th percentile, to $3$ decimal places.

**Answer:** 0.256
**Tolerance:** 0.0005

**Solution:**
**Step:** The $5$th percentile corresponds to $p = 0.05$: we need $x_p$ with $P(X \le x_p) = 0.05$.
**Step:** The area from $0$ to $x$ is $\displaystyle\int_0^x 0.2e^{-0.2t}\,dt = 1 - e^{-0.2x}$.
**Step:** Set $1 - e^{-0.2x} = 0.05$, so $e^{-0.2x} = 0.95$. Take logs: $-0.2x = \ln 0.95$.
**Step:** So $x = \dfrac{-\ln 0.95}{0.2} \approx \dfrac{0.05129}{0.2} \approx 0.256$. Sanity check: the mean is $5$, and only $5\%$ of the probability lies below $0.256$, which is plausible for a density that starts high and decays.

---

:: id=continuous-percentiles-25 kp=continuous-percentiles d=4 section=continuous-percentiles-sec4
? $X$ has pdf

$$f(x) = \begin{cases} \dfrac{x}{8}, & 0 \le x < 2,\\[4pt] \dfrac{6 - x}{8}, & 2 \le x \le 4,\\[4pt] 0, & \text{otherwise.}\end{cases}$$

Find the $60$th percentile, to $3$ decimal places.

**Answer:** 2.775
**Tolerance:** 0.0005

**Solution:**
**Step:** The $60$th percentile satisfies $P(X \le x_p) = 0.60$. First decide which piece it lies in. The first piece holds area $\int_0^2 \frac{x}{8}\,dx = \frac14$, and $0.25 < 0.60$, so the percentile lies in the second piece, $2 \le x \le 4$.
**Step:** For $x$ in the second piece the CDF is the first piece's area plus the new area: $F(x) = \frac14 + \displaystyle\int_2^x \frac{6 - t}{8}\,dt = \frac14 + \frac18\left(6x - \frac{x^2}{2} - 10\right)$.
**Step:** Set $F(x) = 0.6$: $\frac18\left(6x - \frac{x^2}{2} - 10\right) = 0.35$, so $6x - \frac{x^2}{2} - 10 = 2.8$. Multiply by $-2$ and rearrange: $x^2 - 12x + 25.6 = 0$.
**Step:** The quadratic formula gives $x = \dfrac{12 \pm \sqrt{144 - 102.4}}{2} = \dfrac{12 \pm 6.450}{2}$, so $x \approx 2.775$ or $x \approx 9.225$.
**Step:** Keep the root inside the second piece's range $[2, 4]$: $x \approx 2.775$. Check: $F(2.775) \approx 0.25 + \frac18(16.65 - 3.85 - 10) = 0.25 + 0.35 = 0.60$.

---

:: id=continuous-percentiles-26 kp=continuous-percentiles d=1 section=continuous-percentiles-sec4
? $X$ has CDF

$$F(x) = \begin{cases} 0, & x < 2,\\[4pt] \dfrac{x - 2}{6}, & 2 \le x \le 8,\\[4pt] 1, & x > 8.\end{cases}$$

Find the $90$th percentile.

**Answer:** 7.4
**Tolerance:** 0.0005

**Solution:**
**Step:** The $90$th percentile $x_p$ satisfies $F(x_p) = 0.90$, since $90\%$ of the probability lies at or below it.
**Step:** Solve in the middle region, where $F$ is increasing from $0$ to $1$: $\dfrac{x - 2}{6} = 0.9$, so $x - 2 = 5.4$.
**Step:** Add $2$: $x = 7.4$. It lies in $[2, 8]$, so it is valid. For a uniform-looking CDF like this, the $90$th percentile sits $90\%$ of the way along the support, and $2 + 0.9\cdot 6 = 7.4$ agrees.

---

:: id=continuous-percentiles-27 kp=continuous-percentiles d=2 section=continuous-percentiles-sec4
? $X$ has CDF $F(x) = 0$ for $x < 0$ and $F(x) = 1 - e^{-x/8}$ for $x \ge 0$. Find the $25$th percentile, to $3$ decimal places.

**Answer:** 2.301
**Tolerance:** 0.0005

**Solution:**
**Step:** The $25$th percentile is the point with $F(x_p) = 0.25$.
**Step:** In the support $x \ge 0$: $1 - e^{-x/8} = 0.25$, so $e^{-x/8} = 0.75$.
**Step:** Take logs: $-\frac{x}{8} = \ln 0.75$, so $x = -8\ln 0.75 = 8\ln\frac43 \approx 2.301$.

---

:: id=continuous-percentiles-28 kp=continuous-percentiles d=1 section=continuous-percentiles-sec2
? $X$ has pdf $f(x) = \dfrac{2}{x^3}$ for $x \ge 1$, and $0$ otherwise. Fill in the working for its median $m$.

**Template:** $\displaystyle\int_{\blank{1}}^{m} \dfrac{2}{x^3}\,dx = \blank{1} - \dfrac{1}{m^2} = \blank{0.5}$

**Solution:**
**Step:** The median $m$ satisfies $P(X \le m) = \frac12$. The density is $0$ below $1$, so the area from the start of the support to $m$ is an integral with lower limit $1$.
**Step:** An antiderivative of $2x^{-3}$ is $-x^{-2}$, so $\int_1^m 2x^{-3}\,dx = -\frac{1}{m^2} + 1 = 1 - \frac{1}{m^2}$.
**Step:** This area must equal $\frac12$, which is the right-hand blank. Solving gives $m^2 = 2$, so $m = \sqrt2$.

---

:: id=continuous-percentiles-29 kp=continuous-percentiles d=2 section=continuous-percentiles-sec3
? $X$ has CDF $F(x) = \dfrac{x^2}{16}$ for $0 \le x \le 4$ (and $0$ below, $1$ above). Fill in the equations that define the two quartiles.

**Template:** $F(q_1) = \dfrac{q_1^2}{16} = \blank{0.25}, \qquad F(q_3) = \dfrac{q_3^2}{16} = \blank{0.75}$

**Solution:**
**Step:** The lower quartile is the $25$th percentile, so a quarter of the probability lies below it: $F(q_1) = 0.25$.
**Step:** The upper quartile is the $75$th percentile, so $F(q_3) = 0.75$.
**Step:** Solving gives $q_1^2 = 4$ so $q_1 = 2$, and $q_3^2 = 12$ so $q_3 = 2\sqrt3 \approx 3.464$.

---

:: id=continuous-percentiles-30 kp=continuous-percentiles d=4 section=continuous-percentiles-sec3
? $X$ has pdf $f(x) = x\,e^{-x^2/2}$ for $x \ge 0$, and $0$ otherwise. Find the interquartile range, to $3$ decimal places.

**Answer:** 0.907
**Tolerance:** 0.0005

**Solution:**
**Step:** $\text{IQR} = q_3 - q_1$, with $F(q_1) = 0.25$ and $F(q_3) = 0.75$. We have a pdf, so we need the CDF first.
**Step:** An antiderivative of $t\,e^{-t^2/2}$ is $-e^{-t^2/2}$ (differentiate it to check). So $F(x) = \displaystyle\int_0^x t\,e^{-t^2/2}\,dt = 1 - e^{-x^2/2}$.
**Step:** Solve $F(q) = p$ in general: $e^{-q^2/2} = 1 - p$, so $q^2 = -2\ln(1 - p)$ and $q = \sqrt{-2\ln(1 - p)}$.
**Step:** Lower quartile: $q_1 = \sqrt{2\ln\frac43} = \sqrt{0.5754} \approx 0.7585$. Upper quartile: $q_3 = \sqrt{2\ln 4} = \sqrt{2.7726} \approx 1.6651$.
**Step:** Subtract: $\text{IQR} \approx 1.6651 - 0.7585 = 0.9066 \approx 0.907$.

---

:: id=continuous-percentiles-31 kp=continuous-percentiles d=3 section=continuous-percentiles-sec2
? $Y$ has pdf $f(y) = 0.4\,e^{-0.4y}$ for $y \ge 0$, and $0$ otherwise. Find the median, to $3$ decimal places.

**Answer:** 1.733
**Tolerance:** 0.0005

**Solution:**
**Step:** The median $m$ satisfies $P(Y \le m) = \frac12$. With a pdf, we first compute the area from $0$ to $m$.
**Step:** $\displaystyle\int_0^m 0.4e^{-0.4y}\,dy = \Big[-e^{-0.4y}\Big]_0^m = 1 - e^{-0.4m}$.
**Step:** Set it equal to $\frac12$: $e^{-0.4m} = \frac12$. Take logs: $-0.4m = -\ln 2$, so $m = \dfrac{\ln 2}{0.4}$.
**Step:** $m \approx \dfrac{0.6931}{0.4} \approx 1.733$. Check: the mean is $\frac{1}{0.4} = 2.5$, and the median of a right-skewed variable lies below the mean, as here.
