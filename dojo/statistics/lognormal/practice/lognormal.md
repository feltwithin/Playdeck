:: id=lognormal-01 kp=lognormal d=1 section=lognormal-sec1
? A random variable $X$ is lognormal with parameters $\theta$ and $\omega$, meaning $\ln X \sim N(\theta, \omega^2)$. Which expression equals $P(X \le x)$ for $x > 0$?

1. $\Phi\!\left(\dfrac{\ln x - \theta}{\omega}\right)$
2. $\Phi\!\left(\dfrac{x - \theta}{\omega}\right)$
3. $\Phi\!\left(\dfrac{\ln x - \theta}{\omega^2}\right)$
4. $\ln\Phi\!\left(\dfrac{x - \theta}{\omega}\right)$
5. $1 - \Phi\!\left(\dfrac{\ln x - \theta}{\omega}\right)$

**Correct:** 1

**Solution:**
**Step:** The log is an increasing function, so $X \le x$ happens exactly when $\ln X \le \ln x$. Hence $P(X \le x) = P(\ln X \le \ln x)$, and $\ln X$ is normal with mean $\theta$ and standard deviation $\omega$.
**Step:** Standardizing $\ln X$ means subtracting its mean $\theta$ and dividing by its standard deviation $\omega$, so
$$P(X \le x) = \Phi\!\left(\frac{\ln x - \theta}{\omega}\right).$$
**Step:** The option with $x$ in place of $\ln x$ forgets the log, and the option with $\omega^2$ divides by the variance instead of the standard deviation. The option $1 - \Phi(\cdot)$ is the upper tail $P(X > x)$, not the cdf. The $\ln\Phi$ option is not a probability formula.

---

:: id=lognormal-02 kp=lognormal d=1 section=lognormal-sec1
? A repair time $X$ in hours is lognormal with $\theta = 3$ and $\omega = 1$. Find $P(X \le 20.09)$. Use $\ln 20.09 \approx 3$, and round to 4 decimal places.

**Answer:** 0.5
**Tolerance:** 0.001

**Solution:**
**Step:** For a lognormal variable $P(X \le x) = \Phi\!\left(\frac{\ln x - \theta}{\omega}\right)$, where $\theta$ and $\omega$ are the mean and standard deviation of $\ln X$.
**Step:** Here $\ln 20.09 \approx 3$, so $z = \dfrac{3 - 3}{1} = 0$.
**Step:** $P(X \le 20.09) = \Phi(0) = 0.5$. Check: $20.09 \approx e^3 = e^{\theta}$ is the median of $X$, so half the probability lies below it.

---

:: id=lognormal-03 kp=lognormal d=1 section=lognormal-sec1
? A crack length $X$ in millimetres is lognormal with $\theta = 2$ and $\omega = 0.5$. Find $P(X \le 12.18)$. Use $\ln 12.18 \approx 2.5$, and round to 4 decimal places.

**Answer:** 0.8413
**Tolerance:** 0.001

**Solution:**
**Step:** Use $P(X \le x) = \Phi\!\left(\frac{\ln x - \theta}{\omega}\right)$, standardizing $\ln X$, which has mean $\theta$ and standard deviation $\omega$.
**Step:** The log of the value is $\ln 12.18 \approx 2.5$, so $z = \dfrac{2.5 - 2}{0.5} = 1$.
**Step:** $P(X \le 12.18) = \Phi(1) \approx 0.8413$. Check: $12.18$ is above the median $e^2 \approx 7.39$, so the probability must exceed $0.5$.

---

:: id=lognormal-04 kp=lognormal d=2 section=lognormal-sec1
? The load time $X$ in seconds of a web page is lognormal with $\theta = 1$ and $\omega = 2$. Find the probability that the page takes more than $54.6$ seconds. Use $\ln 54.6 \approx 4$, and round to 4 decimal places.

**Answer:** 0.0668
**Tolerance:** 0.001

**Solution:**
**Step:** "More than" is the upper tail, $P(X > x) = 1 - P(X \le x)$, and the lower tail is $P(X \le x) = \Phi\!\left(\frac{\ln x - \theta}{\omega}\right)$.
**Step:** With $\ln 54.6 \approx 4$ the standardized value is $z = \dfrac{4 - 1}{2} = 1.5$, and $\Phi(1.5) \approx 0.9332$.
**Step:** $P(X > 54.6) = 1 - 0.9332 = 0.0668$. Check: $54.6$ is far above the median $e^1 \approx 2.72$, so a small tail probability is expected.

---

:: id=lognormal-05 kp=lognormal d=2 section=lognormal-sec1
? The time $X$ in hours to finish a repair is lognormal with $\theta = 0.5$ and $\omega = 0.8$. Find the probability that a repair is finished within $4.48$ hours. Use $\ln 4.48 \approx 1.5$, and round to 4 decimal places.

**Answer:** 0.8944
**Tolerance:** 0.001

**Solution:**
**Step:** "Within $4.48$ hours" means $X \le 4.48$, so use the cdf $P(X \le x) = \Phi\!\left(\frac{\ln x - \theta}{\omega}\right)$ with $\theta = 0.5$ and $\omega = 0.8$.
**Step:** The standardized value is $z = \dfrac{\ln 4.48 - 0.5}{0.8} = \dfrac{1.5 - 0.5}{0.8} = 1.25$.
**Step:** $P(X \le 4.48) = \Phi(1.25) \approx 0.8944$. Check: the median is $e^{0.5} \approx 1.65$ hours, so most repairs finish sooner than $4.48$ hours.

---

:: id=lognormal-06 kp=lognormal d=2 section=lognormal-sec1
? The width $X$ in millimetres of a weld crack is lognormal with $\theta = 0$ and $\omega = 1$. Find the probability that a crack is wider than $2.72$ mm. Use $\ln 2.72 \approx 1$, and round to 4 decimal places.

**Answer:** 0.1587
**Tolerance:** 0.001

**Solution:**
**Step:** A crack wider than $2.72$ mm has $X > 2.72$, so we need $1 - P(X \le 2.72)$, with $P(X \le x) = \Phi\!\left(\frac{\ln x - \theta}{\omega}\right)$.
**Step:** The standardized value is $z = \dfrac{1 - 0}{1} = 1$, and $\Phi(1) \approx 0.8413$.
**Step:** $P(X > 2.72) = 1 - 0.8413 = 0.1587$. Check: $2.72 \approx e$ and the median is $e^0 = 1$, so $2.72$ is one standard deviation of the log above the median, leaving about $16\%$ in the upper tail.

---

:: id=lognormal-07 kp=lognormal d=3 section=lognormal-sec1
? A particle diameter $X$ in micrometres is lognormal with $\theta = -1$ and $\omega = 0.5$. Find $P(X \le 1)$. Round to 4 decimal places.

**Answer:** 0.9772
**Tolerance:** 0.001

**Solution:**
**Step:** The parameters are for $\ln X$, and $\theta$ may be negative, because $X = e^{W}$ is still positive when $W$ is negative. The cdf is $P(X \le x) = \Phi\!\left(\frac{\ln x - \theta}{\omega}\right)$.
**Step:** The value is $x = 1$, whose log is $\ln 1 = 0$. So the standardized value is $z = \dfrac{0 - (-1)}{0.5} = 2$.
**Step:** Be careful with the double minus: $0 - (-1) = +1$, not $-1$. Dividing by $0.5$ gives $2$.
**Step:** $P(X \le 1) = \Phi(2) \approx 0.9772$. Check: the median is $e^{-1} \approx 0.37$, so a diameter of $1$ is far above it, which gives a high probability.

---

:: id=lognormal-08 kp=lognormal d=2 section=lognormal-sec1
? A quantity $X$ is lognormal. Consider these statements.

I. $X$ is always positive.
II. $\ln X$ has a normal distribution.
III. $X$ has a normal distribution.

Which statements are true?

1. I only
2. II only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** By definition $X$ is lognormal when $\ln X$ is normal, and $X = e^{\ln X}$. Statement II is therefore true.
**Step:** The exponential $e^{w}$ is positive for every real $w$, so $X = e^{W}$ is always positive. Statement I is true. This is why a lognormal model suits times and lengths.
**Step:** Statement III is false. A normal variable can be negative and its density is symmetric, while $X$ is positive and skewed to the right. It is $\ln X$, not $X$, that is normal.

---

:: id=lognormal-09 kp=lognormal d=3 section=lognormal-sec1
? The strength $X$ of a coating is lognormal. The variance of $\ln X$ is $0.25$ and the mean of $\ln X$ is $1.5$. Find $P(X > 12.18)$. Use $\ln 12.18 \approx 2.5$, and round to 4 decimal places.

**Answer:** 0.0228
**Tolerance:** 0.001

**Solution:**
**Step:** The parameters of a lognormal variable are the mean $\theta$ and the standard deviation $\omega$ of $\ln X$. Here $\theta = 1.5$, and $0.25$ is the variance of $\ln X$, so $\omega = \sqrt{0.25} = 0.5$.
**Step:** The upper tail is $P(X > x) = 1 - \Phi\!\left(\frac{\ln x - \theta}{\omega}\right)$. With $\ln 12.18 \approx 2.5$ we get $z = \dfrac{2.5 - 1.5}{0.5} = 2$.
**Step:** $\Phi(2) \approx 0.9772$, so $P(X > 12.18) = 1 - 0.9772 = 0.0228$.
**Step:** Dividing by $0.25$ by mistake would give $z = 4$, a probability near $0$. Taking the square root first keeps $\omega$ a standard deviation.

---

:: id=lognormal-10 kp=lognormal d=2 section=lognormal-sec2
? The stress $X$ in MPa at which a fibre breaks is lognormal with $\theta = 2$ and $\omega = 1$. Find $P(7.389 < X < 54.6)$. Use $\ln 7.389 \approx 2$ and $\ln 54.6 \approx 4$, and round to 4 decimal places.

**Answer:** 0.4772
**Tolerance:** 0.001

**Solution:**
**Step:** For an interval, $P(a < X < b) = \Phi\!\left(\frac{\ln b - \theta}{\omega}\right) - \Phi\!\left(\frac{\ln a - \theta}{\omega}\right)$, because the cdf at the upper end minus the cdf at the lower end is the mass between them.
**Step:** At the lower end $z = \dfrac{2 - 2}{1} = 0$, so $\Phi(0) = 0.5$. At the upper end $z = \dfrac{4 - 2}{1} = 2$, so $\Phi(2) \approx 0.9772$.
**Step:** $P(7.389 < X < 54.6) = 0.9772 - 0.5 = 0.4772$. Check: $7.389 \approx e^2$ is the median, so the interval starts at the middle and the answer must be below $0.5$.

---

:: id=lognormal-11 kp=lognormal d=3 section=lognormal-sec2
? The fatigue life $X$ in thousands of cycles of a bracket is lognormal with $\theta = 3$ and $\omega = 0.5$. Find the probability that $X$ lies between $12.18$ and $54.6$. Use $\ln 12.18 \approx 2.5$ and $\ln 54.6 \approx 4$, and round to 4 decimal places.

**Answer:** 0.8186
**Tolerance:** 0.001

**Solution:**
**Step:** Write the interval as a difference of cdf values, $P(a < X < b) = P(X \le b) - P(X \le a)$, and find each with $\Phi\!\left(\frac{\ln x - \theta}{\omega}\right)$.
**Step:** Upper end: $z_b = \dfrac{4 - 3}{0.5} = 2$, so $P(X \le 54.6) = \Phi(2) \approx 0.9772$.
**Step:** Lower end: $z_a = \dfrac{2.5 - 3}{0.5} = -1$. By symmetry $\Phi(-1) = 1 - \Phi(1) \approx 1 - 0.8413 = 0.1587$.
**Step:** Subtract: $0.9772 - 0.1587 = 0.8185$, which agrees with $0.8186$ to the accuracy of the table. Check: the median is $e^3 \approx 20.1$, inside the interval, and the interval is two $\omega$-units wide on each side, so a probability near $0.8$ is right.

---

:: id=lognormal-12 kp=lognormal d=2 section=lognormal-sec2
? The lifetime $X$ in hours of a pump seal is lognormal with $\theta = 3$ and $\omega = 0.7$. Find the median of $X$. Round to 2 decimal places.

**Answer:** 20.09
**Tolerance:** 0.01

**Solution:**
**Step:** The median of $\ln X$ is its mean $\theta$, because a normal distribution is symmetric. Since $e^{w}$ is increasing, the median of $X$ is $e^{\theta}$. It does not depend on $\omega$.
**Step:** Substitute $\theta = 3$, giving a median of $e^{\theta} = e^{3}$.
**Step:** Evaluate: $e^{3} \approx 20.09$ hours. The value $\omega = 0.7$ is not needed; it only affects the spread and the mean.

---

:: id=lognormal-13 kp=lognormal d=3 section=lognormal-sec2
? The time $X$ in minutes to complete a software build is lognormal with median $100$ minutes. Find the parameter $\theta$ of the distribution. Round to 3 decimal places.

**Answer:** 4.605
**Tolerance:** 0.005

**Solution:**
**Step:** The median of a lognormal variable is $e^{\theta}$, since $\theta$ is the median of the normal variable $\ln X$.
**Step:** Set $e^{\theta} = 100$ and solve for $\theta$ by taking the natural log of both sides: $\theta = \ln 100$.
**Step:** $\ln 100 = 2\ln 10 \approx 2\times2.3026 = 4.605$.
**Step:** Check: $e^{4.605} \approx 100$. Notice that $\theta$ is the log of the median, not the median itself, so a median of $100$ does not give $\theta = 100$.

---

:: id=lognormal-14 kp=lognormal d=3 section=lognormal-sec2
? The delay $X$ in milliseconds of a message is lognormal with $\theta = 2$ and $\omega = 0.5$. Find the 95th percentile of $X$, using $\Phi(1.645) = 0.95$. Round to 2 decimal places.

**Answer:** 16.82
**Tolerance:** 0.05

**Solution:**
**Step:** The 95th percentile $x_{0.95}$ satisfies $P(X \le x_{0.95}) = 0.95$. The lognormal cdf is $\Phi\!\left(\frac{\ln x - \theta}{\omega}\right)$, so we need $\dfrac{\ln x_{0.95} - \theta}{\omega} = z$ with $\Phi(z) = 0.95$, that is $z = 1.645$.
**Step:** Solve for the log: $\ln x_{0.95} = \theta + z\omega = 2 + 1.645\times0.5 = 2.8225$.
**Step:** Undo the log: $x_{0.95} = e^{2.8225} \approx 16.82$ milliseconds.
**Step:** Check: the median is $e^2 \approx 7.39$, and $16.82$ lies above it, as a 95th percentile must.

---

:: id=lognormal-15 kp=lognormal d=4 section=lognormal-sec2
? The length $X$ in millimetres of a manufactured part is lognormal with $\theta = 3$ and $\omega = 0.4$. Find $c$ such that $P(X \le c) = 0.8413$, using $\Phi(1) = 0.8413$. Round to 2 decimal places.

**Answer:** 29.96
**Tolerance:** 0.05

**Solution:**
**Step:** We know the probability and want the value, so reverse the cdf. The condition $P(X \le c) = \Phi\!\left(\frac{\ln c - \theta}{\omega}\right) = 0.8413$ means $\dfrac{\ln c - \theta}{\omega} = 1$, because $\Phi(1) = 0.8413$.
**Step:** Solve for the log: $\ln c = \theta + 1\times\omega = 3 + 0.4 = 3.4$.
**Step:** Undo the log: $c = e^{3.4} \approx 29.96$ millimetres.
**Step:** Check: $c$ is above the median $e^3 \approx 20.09$, as it must be for a probability above $0.5$. The factor is $e^{0.4} \approx 1.49$, so $c$ is about $1.49$ times the median.

---

:: id=lognormal-16 kp=lognormal d=4 section=lognormal-sec2
? The time $X$ in hours to fix a fault is lognormal with $\theta = 1$ and an unknown $\omega$. It is known that $P(X \le 54.6) = 0.9772$. Use $\ln 54.6 \approx 4$ and $\Phi(2) = 0.9772$ to find $\omega$.

**Answer:** 1.5
**Tolerance:** 0.01

**Solution:**
**Step:** The cdf is $P(X \le x) = \Phi\!\left(\frac{\ln x - \theta}{\omega}\right)$. Since $\Phi(2) = 0.9772$, the given probability means $\dfrac{\ln 54.6 - \theta}{\omega} = 2$.
**Step:** Substitute $\ln 54.6 \approx 4$ and $\theta = 1$: $\dfrac{4 - 1}{\omega} = 2$, so $\dfrac{3}{\omega} = 2$.
**Step:** Solve: $\omega = \dfrac{3}{2} = 1.5$.
**Step:** Check: with $\omega = 1.5$, $z = (4 - 1)/1.5 = 2$ and $\Phi(2) = 0.9772$. Notice that $\omega$ is a standard deviation, so it must be positive.

---

:: id=lognormal-17 kp=lognormal d=4 section=lognormal-sec2
? A lifetime $X$ is lognormal with $\omega = 0.5$ and an unknown $\theta$. It is known that $P(X > 7.389) = 0.1587$. Use $\ln 7.389 \approx 2$ and $\Phi(1) = 0.8413$ to find $\theta$.

**Answer:** 1.5
**Tolerance:** 0.01

**Solution:**
**Step:** The upper tail is $P(X > x) = 1 - \Phi\!\left(\frac{\ln x - \theta}{\omega}\right)$. Setting this equal to $0.1587$ gives $\Phi\!\left(\frac{\ln x - \theta}{\omega}\right) = 1 - 0.1587 = 0.8413$.
**Step:** Since $\Phi(1) = 0.8413$, the standardized value is $1$: $\dfrac{\ln 7.389 - \theta}{0.5} = 1$.
**Step:** Substitute $\ln 7.389 \approx 2$ and multiply by $0.5$: $2 - \theta = 0.5$, so $\theta = 1.5$.
**Step:** Check: with $\theta = 1.5$, $z = (2 - 1.5)/0.5 = 1$, so $P(X > 7.389) = 1 - 0.8413 = 0.1587$.

---

:: id=lognormal-18 kp=lognormal d=1 section=lognormal-sec3
? A random variable $X$ is lognormal with parameters $\theta$ and $\omega$. Which expression equals $E[X]$?

1. $e^{\theta + \omega^2/2}$
2. $e^{\theta}$
3. $\theta$
4. $e^{\theta + \omega^2}$
5. $e^{\theta + \omega/2}$

**Correct:** 1

**Solution:**
**Step:** For a lognormal variable the mean is $E[X] = e^{\theta + \omega^2/2}$, where $\theta$ and $\omega$ are the mean and standard deviation of $\ln X$.
**Step:** The option $e^{\theta}$ is the median of $X$, which is smaller than the mean because the distribution is skewed to the right. The option $\theta$ is the mean of $\ln X$, not of $X$.
**Step:** The option $e^{\theta + \omega^2}$ forgets the factor $\tfrac12$, and $e^{\theta + \omega/2}$ uses $\omega$ instead of $\omega^2$. A check: when $\omega = 0$ there is no spread and $X = e^{\theta}$ exactly, which the correct formula gives.

---

:: id=lognormal-19 kp=lognormal d=2 section=lognormal-sec3
? The response time $X$ in milliseconds of a server is lognormal with $\theta = 1$ and $\omega = 2$. Find $E[X]$. Round to 2 decimal places.

**Answer:** 20.09
**Tolerance:** 0.01

**Solution:**
**Step:** The mean of a lognormal variable is $E[X] = e^{\theta + \omega^2/2}$, where $\omega$ is the standard deviation of $\ln X$.
**Step:** Here $\omega^2/2 = 4/2 = 2$, so the exponent is $\theta + \omega^2/2 = 1 + 2 = 3$.
**Step:** $E[X] = e^{3} \approx 20.09$ milliseconds. Check: the median is $e^1 \approx 2.72$, far below the mean, because $\omega = 2$ gives a heavy right tail.

---

:: id=lognormal-20 kp=lognormal d=2 section=lognormal-sec3
? The size $X$ in micrometres of a dust particle is lognormal with $\theta = 0$ and $\omega = 1$. Find $E[X]$. Round to 4 decimal places.

**Answer:** 1.6487
**Tolerance:** 0.001

**Solution:**
**Step:** Use $E[X] = e^{\theta + \omega^2/2}$ for a lognormal variable with $\ln X \sim N(\theta, \omega^2)$.
**Step:** With $\theta = 0$ and $\omega = 1$ the exponent is $0 + \tfrac12 = 0.5$.
**Step:** $E[X] = e^{0.5} \approx 1.6487$. Check: the median is $e^0 = 1$, and the mean $1.6487$ is above it, as the right skew requires.

---

:: id=lognormal-21 kp=lognormal d=5 section=lognormal-sec3
? The wait $X$ in seconds for a sensor reading is lognormal with $\theta = 2$ and $\omega = 1$. Find the probability that $X$ is larger than its own mean, $E[X]$. Round to 4 decimal places.

**Answer:** 0.3085
**Tolerance:** 0.001

**Solution:**
**Step:** First find the mean with $E[X] = e^{\theta + \omega^2/2}$. Here $\theta + \omega^2/2 = 2 + \tfrac12 = 2.5$, so $E[X] = e^{2.5} \approx 12.18$ seconds.
**Step:** Now we need $P(X > e^{2.5})$. The upper tail is $1 - \Phi\!\left(\frac{\ln x - \theta}{\omega}\right)$, and the log of the mean is exactly the exponent: $\ln E[X] = 2.5$.
**Step:** The standardized value is $z = \dfrac{2.5 - 2}{1} = 0.5$. In general $\ln E[X] - \theta = \omega^2/2$, so $z = \omega/2$ here.
**Step:** $\Phi(0.5) \approx 0.6915$, so $P(X > E[X]) = 1 - 0.6915 = 0.3085$.
**Step:** Check: the mean lies above the median $e^2 \approx 7.39$, so less than half of the probability lies above it, and $0.3085 < 0.5$ agrees.

---

:: id=lognormal-22 kp=lognormal d=3 section=lognormal-sec3
? A quantity $X$ is lognormal with $\omega > 0$. Which statement about its mean and median is true?

1. The mean equals the median, because $\ln X$ is symmetric.
2. The mean is larger than the median, by the factor $e^{\omega^2/2}$.
3. The mean is smaller than the median, by the factor $e^{-\omega^2/2}$.
4. The mean is larger than the median only when $\theta > 0$.
5. The mean is larger than the median by the amount $\omega^2/2$.

**Correct:** 2

**Solution:**
**Step:** The median is $e^{\theta}$ and the mean is $e^{\theta + \omega^2/2}$. Their ratio is $\dfrac{e^{\theta + \omega^2/2}}{e^{\theta}} = e^{\omega^2/2}$, so the mean is the median times $e^{\omega^2/2}$.
**Step:** For every $\omega > 0$ we have $\omega^2/2 > 0$, so $e^{\omega^2/2} > 1$ and the mean is larger than the median. This is the right skew: a few huge values drag the mean up.
**Step:** The first statement confuses the symmetry of $\ln X$ with the symmetry of $X$: the log is symmetric, but $e^{w}$ stretches the upper half, so $X$ is not.
**Step:** The ratio $e^{\omega^2/2}$ does not involve $\theta$, so the fourth statement is false. The third has the sign wrong, and the fifth gives an amount that is added instead of a factor that multiplies.

---

:: id=lognormal-23 kp=lognormal d=3 section=lognormal-sec3
? The capacity $X$ in gigabytes of a data file is lognormal with $\theta = 0$ and $\omega = 1$. Find $\operatorname{Var}[X]$. Round to 3 decimal places.

**Answer:** 4.671
**Tolerance:** 0.005

**Solution:**
**Step:** The variance of a lognormal variable is $\operatorname{Var}[X] = e^{2\theta + \omega^2}\left(e^{\omega^2} - 1\right)$, with $\theta$ and $\omega$ the mean and standard deviation of $\ln X$.
**Step:** For $\theta = 0$ and $\omega = 1$ the first factor is $e^{0 + 1} = e \approx 2.7183$.
**Step:** The second factor is $e^{1} - 1 \approx 1.7183$.
**Step:** $\operatorname{Var}[X] = 2.7183\times1.7183 \approx 4.671$. Check: the mean is $e^{0.5} \approx 1.6487$, whose square is about $2.718$, and the variance $4.671$ exceeds it, which is typical when $\omega = 1$.

---

:: id=lognormal-24 kp=lognormal d=4 section=lognormal-sec3
? The time $X$ in hours between two inspections is lognormal with $\theta = 1$ and $\omega = 0.5$. Find the variance of $X$. Round to 3 decimal places.

**Answer:** 2.695
**Tolerance:** 0.005

**Solution:**
**Step:** The variance is $\operatorname{Var}[X] = e^{2\theta + \omega^2}\left(e^{\omega^2} - 1\right)$. Here $\omega^2 = 0.25$, which is the variance of $\ln X$, so the formula takes $0.25$ and not $0.5$.
**Step:** The first factor is $e^{2\times1 + 0.25} = e^{2.25} \approx 9.4877$.
**Step:** The second factor is $e^{0.25} - 1 \approx 1.2840 - 1 = 0.2840$.
**Step:** $\operatorname{Var}[X] \approx 9.4877\times0.2840 \approx 2.695$.
**Step:** Check: the mean is $e^{1 + 0.125} \approx 3.08$, so the standard deviation $\sqrt{2.695} \approx 1.64$ is about half the mean. A small $\omega$ gives a modest spread, which fits.

---

:: id=lognormal-25 kp=lognormal d=5 section=lognormal-sec3
? The lifetime $X$ in years of a component is lognormal. Its median is $20$ and its mean is $30$. Find the parameter $\omega$ of the distribution. Round to 3 decimal places.

**Answer:** 0.9005
**Tolerance:** 0.005

**Solution:**
**Step:** The median is $e^{\theta}$ and the mean is $e^{\theta + \omega^2/2}$. The unknown $\theta$ cancels in the ratio:
$$\frac{\text{mean}}{\text{median}} = e^{\omega^2/2}.$$
**Step:** Substitute the given values: $e^{\omega^2/2} = \dfrac{30}{20} = 1.5$.
**Step:** Take the natural log of both sides: $\dfrac{\omega^2}{2} = \ln 1.5 \approx 0.4055$, so $\omega^2 = 2\times0.4055 = 0.8109$.
**Step:** Take the square root, since $\omega > 0$: $\omega = \sqrt{0.8109} \approx 0.9005$, which is $0.901$ to three decimal places.
**Step:** Check: then $\theta = \ln 20 \approx 2.996$, and $e^{2.996 + 0.4055} \approx 30$, matching the mean.
