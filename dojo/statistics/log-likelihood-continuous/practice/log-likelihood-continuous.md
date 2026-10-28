:: id=log-likelihood-continuous-01 kp=log-likelihood-continuous d=1 section=log-likelihood-continuous-sec1
? Let $X_1, \dots, X_{12}$ be i.i.d. with density
$$f(x;\theta) = \theta\,x^{-\theta-1}, \qquad x \ge 1,$$
where $\theta$ is unknown. For the observed sample, $\sum\ln x_i = 13.45$. The log-likelihood is $l(\theta) = a\ln\theta - b(\theta+1)$. Find $a$ and $b$.

**Input:** a:
**Answer:** 12
**Input:** b:
**Answer:** 13.45

**Solution:**
**Step:** The log-likelihood is the sum of the log-density over the sample. Here $\ln f(x;\theta) = \ln\theta - (\theta+1)\ln x$, so
$$l(\theta) = n\ln\theta - (\theta+1)\sum\ln x_i.$$
**Step:** The coefficient of $\ln\theta$ is the sample size, $n = 12$, because each observation adds one $\ln\theta$.
**Step:** The coefficient in front of $(\theta+1)$ is the sum of the logs, which is given: $b = 13.45$. So $l(\theta) = 12\ln\theta - 13.45(\theta+1)$.

---

:: id=log-likelihood-continuous-02 kp=log-likelihood-continuous d=1 section=log-likelihood-continuous-sec1
? Let $X_1, \dots, X_9$ be i.i.d. with density
$$f(x;\theta) = \theta\,x^{-\theta-1}, \qquad x \ge 1,$$
with unknown $\theta$. For the observed sample, $\sum\ln x_i = 7.2$. Write $l(\theta) = a\ln\theta - b(\theta+1)$ and find $a$ and $b$.

**Input:** a:
**Answer:** 9
**Input:** b:
**Answer:** 7.2

**Solution:**
**Step:** For i.i.d. data $l(\theta) = \sum\ln f(x_i;\theta)$. With this density the log-density is $\ln\theta - (\theta+1)\ln x$, so $l(\theta) = n\ln\theta - (\theta+1)\sum\ln x_i$.
**Step:** The sample size is $n = 9$, so $a = 9$.
**Step:** The sum of the logs is given as $7.2$, so $b = 7.2$ and $l(\theta) = 9\ln\theta - 7.2(\theta+1)$.

---

:: id=log-likelihood-continuous-03 kp=log-likelihood-continuous d=2 section=log-likelihood-continuous-sec1
? Let $X_1, X_2, X_3$ be i.i.d. with density
$$f(x;\theta) = \theta\,x^{-\theta-1}, \qquad x \ge 1.$$
The observed sample is $2.0, 3.2, 5.5$. The log-likelihood is $l(\theta) = a\ln\theta - b(\theta+1)$. Find $a$ and $b$, rounding $b$ to two decimal places.

**Input:** a:
**Answer:** 3
**Input:** b:
**Answer:** 3.56
**Tolerance:** 0.01

**Solution:**
**Step:** For this density $l(\theta) = n\ln\theta - (\theta+1)\sum\ln x_i$, so we need the sample size and the sum of the logs of the data.
**Step:** There are $n = 3$ values, so $a = 3$.
**Step:** The sum of the logs is the log of the product:
$$\sum\ln x_i = \ln(2.0\cdot 3.2\cdot 5.5) = \ln 35.2 \approx 3.56.$$
**Step:** Therefore $l(\theta) \approx 3\ln\theta - 3.56(\theta+1)$ and $b \approx 3.56$.

---

:: id=log-likelihood-continuous-04 kp=log-likelihood-continuous d=2 section=log-likelihood-continuous-sec1
? Let $X_1, X_2, X_3$ be i.i.d. with density
$$f(x;\theta) = \theta\,x^{-\theta-1}, \qquad x \ge 1.$$
The observed sample is $1.5, 2, 4$. The log-likelihood is $l(\theta) = a\ln\theta - b(\theta+1)$. Find $a$ and $b$, rounding $b$ to two decimal places.

**Input:** a:
**Answer:** 3
**Input:** b:
**Answer:** 2.48
**Tolerance:** 0.01

**Solution:**
**Step:** Recall $l(\theta) = \sum\ln f(x_i;\theta) = n\ln\theta - (\theta+1)\sum\ln x_i$ for this density.
**Step:** The sample size is $n = 3$, so $a = 3$.
**Step:** Add the logs by multiplying the data first: $1.5\cdot 2\cdot 4 = 12$, so $\sum\ln x_i = \ln 12 \approx 2.48$.
**Step:** Hence $l(\theta) \approx 3\ln\theta - 2.48(\theta+1)$, and $b \approx 2.48$.

---

:: id=log-likelihood-continuous-05 kp=log-likelihood-continuous d=3 section=log-likelihood-continuous-sec1
? Let $X_1, X_2, X_3$ be i.i.d. with density
$$f(x;\theta) = \theta\,x^{\theta-1}, \qquad 0 < x < 1,$$
where $\theta$ is unknown. The observed sample is $0.5, 0.2, 0.8$. The log-likelihood is $l(\theta) = a\ln\theta + b(\theta-1)$. Find $a$ and $b$, rounding $b$ to two decimal places.

**Input:** a:
**Answer:** 3
**Input:** b:
**Answer:** -2.53
**Tolerance:** 0.01

**Solution:**
**Step:** The log-likelihood is the sum of the log-density. For this density
$$\ln f(x;\theta) = \ln\theta + (\theta-1)\ln x,$$
using $\ln x^{p} = p\ln x$. This time the exponent is $\theta - 1$, not $-\theta-1$.
**Step:** Add over the sample: $l(\theta) = n\ln\theta + (\theta-1)\sum\ln x_i$. So $a = n = 3$.
**Step:** Combine the logs through the product: $0.5\cdot 0.2\cdot 0.8 = 0.08$, so $b = \sum\ln x_i = \ln 0.08 \approx -2.53$.
**Step:** The sign check: every $x_i$ is below $1$, so every $\ln x_i$ is negative, and so is their sum. That is why $b$ comes out negative here while it was positive for $x \ge 1$.

---

:: id=log-likelihood-continuous-06 kp=log-likelihood-continuous d=3 section=log-likelihood-continuous-sec1
? Let $X_1, X_2, X_3$ be i.i.d. with density
$$f(x;\theta) = (\theta+1)\,x^{-\theta-2}, \qquad x \ge 1,$$
where $\theta$ is unknown. The observed sample is $2, 3, 5$. The log-likelihood is $l(\theta) = a\ln(\theta+1) - b(\theta+2)$. Find $a$ and $b$, rounding $b$ to two decimal places.

**Input:** a:
**Answer:** 3
**Input:** b:
**Answer:** 3.40
**Tolerance:** 0.01

**Solution:**
**Step:** The recipe is the same: $l(\theta) = \sum\ln f(x_i;\theta)$. Here the log-density is
$$\ln f(x;\theta) = \ln(\theta+1) - (\theta+2)\ln x.$$
**Step:** Adding over the sample repeats $\ln(\theta+1)$ a total of $n$ times, so $l(\theta) = n\ln(\theta+1) - (\theta+2)\sum\ln x_i$. Thus $a = n = 3$.
**Step:** The sum of the logs is $\ln(2\cdot 3\cdot 5) = \ln 30 \approx 3.40$, which is $b$.
**Step:** Check which constants go where: the factor in front of the sum is $\theta + 2$ (the exponent of $x$), not $\theta + 1$ (the constant in the density).

---

:: id=log-likelihood-continuous-07 kp=log-likelihood-continuous d=1 section=log-likelihood-continuous-sec2
? Let $X_1, \dots, X_8$ be i.i.d. exponential with unknown rate $\theta$, so $f(x;\theta) = \theta e^{-\theta x}$ for $x \ge 0$. For the observed sample, $\sum x_i = 28.4$. The log-likelihood is $l(\theta) = a\ln\theta + b\theta$. Find $a$ and $b$.

**Input:** a:
**Answer:** 8
**Input:** b:
**Answer:** -28.4

**Solution:**
**Step:** The log-density is $\ln f(x;\theta) = \ln\theta - \theta x$, so over the sample the log-likelihood is
$$l(\theta) = n\ln\theta - \theta\sum x_i.$$
**Step:** The sample size is $n = 8$, so $a = 8$.
**Step:** The sum is given as $28.4$. The formula has $-\theta\sum x_i$, so the coefficient of $\theta$ is $b = -28.4$.

---

:: id=log-likelihood-continuous-08 kp=log-likelihood-continuous d=1 section=log-likelihood-continuous-sec2
? Let $X_1, \dots, X_{10}$ be i.i.d. exponential with unknown rate $\theta$. For the observed sample, $\sum x_i = 36$. Write $l(\theta) = a\ln\theta + b\theta$ and find $a$ and $b$.

**Input:** a:
**Answer:** 10
**Input:** b:
**Answer:** -36

**Solution:**
**Step:** For an exponential sample $l(\theta) = \sum\ln(\theta e^{-\theta x_i}) = n\ln\theta - \theta\sum x_i$.
**Step:** The number of observations is $n = 10$, so $a = 10$.
**Step:** The total is $\sum x_i = 36$, and it enters with a minus sign, so $b = -36$ and $l(\theta) = 10\ln\theta - 36\theta$.

---

:: id=log-likelihood-continuous-09 kp=log-likelihood-continuous d=2 section=log-likelihood-continuous-sec2
? Let $X_1, X_2, X_3$ be i.i.d. exponential with unknown rate $\theta$. The observed sample is $5.1, 4.2, 6.3$. The log-likelihood is $l(\theta) = a\ln\theta + b\theta$. Find $a$ and $b$.

**Input:** a:
**Answer:** 3
**Input:** b:
**Answer:** -15.6

**Solution:**
**Step:** The exponential log-likelihood is $l(\theta) = n\ln\theta - S\theta$ with $S = \sum x_i$, because $\ln(\theta e^{-\theta x}) = \ln\theta - \theta x$.
**Step:** The sample has $n = 3$ values, so $a = 3$.
**Step:** The sum is $S = 5.1 + 4.2 + 6.3 = 15.6$, so $b = -15.6$.
**Step:** Therefore $l(\theta) = 3\ln\theta - 15.6\theta$.

---

:: id=log-likelihood-continuous-10 kp=log-likelihood-continuous d=2 section=log-likelihood-continuous-sec2
? Let $X_1, \dots, X_4$ be i.i.d. exponential with unknown rate $\theta$. The observed waiting times are $0.5, 1.5, 2.0, 3.0$ minutes. The log-likelihood is $l(\theta) = a\ln\theta + b\theta$. Find $a$ and $b$.

**Input:** a:
**Answer:** 4
**Input:** b:
**Answer:** -7

**Solution:**
**Step:** For exponential data $l(\theta) = n\ln\theta - S\theta$, where $n$ is the number of observations and $S$ their sum.
**Step:** There are $n = 4$ waiting times, so $a = 4$.
**Step:** The total waiting time is $S = 0.5 + 1.5 + 2.0 + 3.0 = 7$, so $b = -7$ and $l(\theta) = 4\ln\theta - 7\theta$.

---

:: id=log-likelihood-continuous-11 kp=log-likelihood-continuous d=2 section=log-likelihood-continuous-sec2
? Let $X_1, \dots, X_5$ be i.i.d. exponential with unknown rate $\theta$, and suppose $\sum x_i = 12$. Fill in the blanks of the log-likelihood.

**Template:** $l(\theta) = \blank{5}\ln\theta - \blank{12}\theta$

**Solution:**
**Step:** The exponential log-likelihood is $l(\theta) = n\ln\theta - S\theta$. The first blank is the sample size and the second is the sum of the data.
**Step:** The sample size is $n = 5$, which is the first blank.
**Step:** The sum is $S = 12$ (given), which is the second blank. The minus sign is already printed in the template.

---

:: id=log-likelihood-continuous-12 kp=log-likelihood-continuous d=3 section=log-likelihood-continuous-sec2
? Let $X_1, \dots, X_6$ be i.i.d. exponential with unknown rate $\theta$, the time in hours between arrivals at a clinic. The observed times are $1.2, 0.8, 2.5, 3.1, 1.4, 2.0$. The log-likelihood is $l(\theta) = a\ln\theta + b\theta$. Find $a$ and $b$.

**Input:** a:
**Answer:** 6
**Input:** b:
**Answer:** -11

**Solution:**
**Step:** Start from the density $f(x;\theta) = \theta e^{-\theta x}$. Its log-density is $\ln\theta - \theta x$, and adding over the sample gives
$$l(\theta) = n\ln\theta - \theta\sum x_i.$$
**Step:** Count the observations: $n = 6$, so $a = 6$.
**Step:** Add the data in a running total: $1.2 + 0.8 = 2.0$, then $2.0 + 2.5 = 4.5$, then $4.5 + 3.1 = 7.6$, then $7.6 + 1.4 = 9.0$, then $9.0 + 2.0 = 11.0$. So $\sum x_i = 11$ and $b = -11$.
**Step:** Check: the sample mean is $11/6 \approx 1.83$ hours, so the rate that fits these data should be about $1/1.83 \approx 0.55$ per hour. The log-likelihood $6\ln\theta - 11\theta$ indeed peaks near there.

---

:: id=log-likelihood-continuous-13 kp=log-likelihood-continuous d=3 section=log-likelihood-continuous-sec2
? Let $X_1, \dots, X_8$ be i.i.d. exponential with unknown rate $\theta$. The sample mean is $\bar{x} = 2.5$. The log-likelihood is $l(\theta) = a\ln\theta + b\theta$. Find $a$ and $b$.

**Input:** a:
**Answer:** 8
**Input:** b:
**Answer:** -20

**Solution:**
**Step:** For exponential data $l(\theta) = n\ln\theta - S\theta$, where $S = \sum x_i$ is the **sum** of the data. We are given the mean, so the sum must be recovered first.
**Step:** Since $\bar{x} = S/n$, the sum is $S = n\bar{x} = 8\cdot 2.5 = 20$.
**Step:** Read off the coefficients: $a = n = 8$ and $b = -S = -20$, so $l(\theta) = 8\ln\theta - 20\theta$.
**Step:** The common slip is to put the mean $2.5$ in place of the sum. Check the scale: $b$ should be as large in size as $n$ times a typical observation.

---

:: id=log-likelihood-continuous-14 kp=log-likelihood-continuous d=3 section=log-likelihood-continuous-sec2
? Let $X_1, X_2, X_3$ be i.i.d. with density
$$f(x;\theta) = \theta^{2}\,x\,e^{-\theta x}, \qquad x \ge 0,$$
where $\theta$ is unknown. The observed sample is $1, 2, 3$. The log-likelihood has the form $l(\theta) = a\ln\theta + b\theta + c$, where $c$ does not depend on $\theta$. Find $a$ and $b$.

**Input:** a:
**Answer:** 6
**Input:** b:
**Answer:** -6

**Solution:**
**Step:** Take the log of the density and split it with $\ln(uv) = \ln u + \ln v$ and $\ln u^{p} = p\ln u$:
$$\ln f(x;\theta) = 2\ln\theta + \ln x - \theta x.$$
**Step:** Add over the sample. The term $2\ln\theta$ is repeated $n$ times, the term $\ln x_i$ becomes $\sum\ln x_i$ (it does not involve $\theta$, so it is the constant $c$), and $-\theta x_i$ becomes $-\theta\sum x_i$:
$$l(\theta) = 2n\ln\theta + \sum\ln x_i - \theta\sum x_i.$$
**Step:** With $n = 3$, $a = 2n = 6$.
**Step:** With $\sum x_i = 1 + 2 + 3 = 6$, $b = -6$. Note the constant is $c = \ln 6$, which we do not need.
**Step:** Watch the coefficient of $\ln\theta$: the density has $\theta^2$, so each observation adds $2\ln\theta$, not $\ln\theta$.

---

:: id=log-likelihood-continuous-15 kp=log-likelihood-continuous d=2 section=log-likelihood-continuous-sec3
? Let $X_1, \dots, X_{12}$ be i.i.d. $N(\theta, 1)$ with unknown mean $\theta$. For the observed sample, $\sum x_i = 30.2$ and $\sum x_i^2 = 90.6$. The log-likelihood is
$$l(\theta) = -6\ln(2\pi) + a + b\theta + c\theta^2.$$
Find $a$, $b$ and $c$.

**Input:** a:
**Answer:** -45.3
**Input:** b:
**Answer:** 30.2
**Input:** c:
**Answer:** -6

**Solution:**
**Step:** For $N(\theta,1)$ data the log-likelihood is
$$l(\theta) = -\frac{n}{2}\ln(2\pi) - \frac{1}{2}\left(C - 2S\theta + n\theta^2\right), \qquad S = \sum x_i,\quad C = \sum x_i^2.$$
**Step:** Distribute the $-\tfrac12$ to read the coefficients: $a = -\dfrac{C}{2}$, $b = S$ and $c = -\dfrac{n}{2}$.
**Step:** With $C = 90.6$, $S = 30.2$ and $n = 12$: $a = -45.3$, $b = 30.2$ and $c = -6$.

---

:: id=log-likelihood-continuous-16 kp=log-likelihood-continuous d=2 section=log-likelihood-continuous-sec3
? Let $X_1, \dots, X_{10}$ be i.i.d. $N(\theta, 1)$. For the observed sample, $\sum x_i = 4.6$ and $\sum x_i^2 = 18.4$. The log-likelihood is
$$l(\theta) = -5\ln(2\pi) + a + b\theta + c\theta^2.$$
Find $a$, $b$ and $c$.

**Input:** a:
**Answer:** -9.2
**Input:** b:
**Answer:** 4.6
**Input:** c:
**Answer:** -5

**Solution:**
**Step:** The log-density of $N(\theta,1)$ is $-\tfrac12\ln(2\pi) - \tfrac12(x-\theta)^2$. Adding over the sample and expanding the square gives
$$l(\theta) = -\frac{n}{2}\ln(2\pi) - \frac{C}{2} + S\theta - \frac{n}{2}\theta^2.$$
**Step:** Here $n = 10$, $S = 4.6$ and $C = 18.4$.
**Step:** So $a = -\dfrac{18.4}{2} = -9.2$, $b = 4.6$ and $c = -\dfrac{10}{2} = -5$.

---

:: id=log-likelihood-continuous-17 kp=log-likelihood-continuous d=3 section=log-likelihood-continuous-sec3
? Let $X_1, \dots, X_4$ be i.i.d. $N(\theta, 1)$ with unknown mean $\theta$. The observed sample is $1.2, 0.4, 0.2, -2.0$. The log-likelihood is
$$l(\theta) = -2\ln(2\pi) + a + b\theta + c\theta^2.$$
Find $a$, $b$ and $c$.

**Input:** a:
**Answer:** -2.82
**Input:** b:
**Answer:** -0.2
**Input:** c:
**Answer:** -2

**Solution:**
**Step:** For $N(\theta,1)$ data $l(\theta) = -\dfrac{n}{2}\ln(2\pi) - \dfrac{C}{2} + S\theta - \dfrac{n}{2}\theta^2$ with $S = \sum x_i$ and $C = \sum x_i^2$. The coefficients are $a = -C/2$, $b = S$ and $c = -n/2$.
**Step:** Compute the sum: $S = 1.2 + 0.4 + 0.2 - 2.0 = -0.2$. A negative value is fine here, because the data are not all positive.
**Step:** Compute the sum of squares: $C = 1.44 + 0.16 + 0.04 + 4.00 = 5.64$.
**Step:** With $n = 4$: $a = -\dfrac{5.64}{2} = -2.82$, $b = -0.2$ and $c = -2$.
**Step:** Check: the squares are always positive, so $C > 0$ and $a < 0$. The sign of $b$ follows the sign of the sum of the data, not that of $C$.

---

:: id=log-likelihood-continuous-18 kp=log-likelihood-continuous d=3 section=log-likelihood-continuous-sec3
? Let $X_1, X_2, X_3$ be i.i.d. $N(\theta, 1)$. The observed sample is $2, -1, 3$. The log-likelihood is
$$l(\theta) = -\tfrac{3}{2}\ln(2\pi) + a + b\theta + c\theta^2.$$
Find $a$, $b$ and $c$.

**Input:** a:
**Answer:** -7
**Input:** b:
**Answer:** 4
**Input:** c:
**Answer:** -1.5

**Solution:**
**Step:** The log-likelihood of an $N(\theta,1)$ sample is $-\dfrac{n}{2}\ln(2\pi) - \dfrac{1}{2}\sum(x_i-\theta)^2$. Expanding $(x_i-\theta)^2 = x_i^2 - 2\theta x_i + \theta^2$ gives $a = -C/2$, $b = S$, $c = -n/2$.
**Step:** The sum is $S = 2 + (-1) + 3 = 4$.
**Step:** The sum of squares is $C = 4 + 1 + 9 = 14$. Do not forget that $(-1)^2 = +1$.
**Step:** With $n = 3$: $a = -7$, $b = 4$ and $c = -\dfrac{3}{2} = -1.5$.
**Step:** Check: $-\dfrac12\sum(x_i-\theta)^2$ at $\theta = 0$ should equal $a = -7$. Indeed $-\tfrac12(4 + 1 + 9) = -7$.

---

:: id=log-likelihood-continuous-19 kp=log-likelihood-continuous d=3 section=log-likelihood-continuous-sec3
? Let $X_1, \dots, X_4$ be i.i.d. $N(\theta, 1)$ with unknown mean $\theta$. The observed sample is $0.5, 1.5, 1, 2$. The log-likelihood is
$$l(\theta) = -2\ln(2\pi) + a + b\theta + c\theta^2.$$
Find $a$, $b$ and $c$.

**Input:** a:
**Answer:** -3.75
**Input:** b:
**Answer:** 5
**Input:** c:
**Answer:** -2

**Solution:**
**Step:** Recall $l(\theta) = -\dfrac{n}{2}\ln(2\pi) - \dfrac{C}{2} + S\theta - \dfrac{n}{2}\theta^2$, so $a = -C/2$, $b = S$ and $c = -n/2$.
**Step:** The sum is $S = 0.5 + 1.5 + 1 + 2 = 5$.
**Step:** The sum of squares is $C = 0.25 + 2.25 + 1 + 4 = 7.5$.
**Step:** With $n = 4$: $a = -\dfrac{7.5}{2} = -3.75$, $b = 5$ and $c = -2$.
**Step:** Check: the peak of $l(\theta)$ is at $\theta = -b/(2c) = 5/4 = 1.25$, which equals the sample mean $S/n$. A quadratic built correctly always peaks at $\bar{x}$.

---

:: id=log-likelihood-continuous-20 kp=log-likelihood-continuous d=4 section=log-likelihood-continuous-sec3
? Let $X_1, \dots, X_8$ be i.i.d. $N(\theta, 4)$: the mean $\theta$ is unknown and the variance is $4$. For the observed sample, $\sum x_i = 10$ and $\sum x_i^2 = 40$. The log-likelihood is
$$l(\theta) = -8\ln\!\left(2\sqrt{2\pi}\right) + a + b\theta + c\theta^2.$$
Find $a$, $b$ and $c$.

**Input:** a:
**Answer:** -5
**Input:** b:
**Answer:** 2.5
**Input:** c:
**Answer:** -1

**Solution:**
**Step:** The density is $f(x;\theta) = \dfrac{1}{2\sqrt{2\pi}}e^{-(x-\theta)^2/8}$, since $\sigma = 2$ and $2\sigma^2 = 8$. Its log-density is
$$\ln f(x;\theta) = -\ln\!\left(2\sqrt{2\pi}\right) - \frac{(x-\theta)^2}{8}.$$
**Step:** Add over the sample. The constant is repeated $n = 8$ times, which gives the printed first term. The rest is $-\dfrac18\sum(x_i-\theta)^2$.
**Step:** Expand: $\sum(x_i-\theta)^2 = C - 2S\theta + n\theta^2$, so
$$-\frac{1}{8}\left(C - 2S\theta + n\theta^2\right) = -\frac{C}{8} + \frac{S}{4}\theta - \frac{n}{8}\theta^2.$$
**Step:** With $C = 40$, $S = 10$ and $n = 8$: $a = -\dfrac{40}{8} = -5$, $b = \dfrac{10}{4} = 2.5$ and $c = -\dfrac{8}{8} = -1$.
**Step:** Compare with the $N(\theta,1)$ case, where the coefficients were $-C/2$, $S$ and $-n/2$. Here every one of them is divided by the variance $\sigma^2 = 4$. The peak $-b/(2c) = 1.25$ is still $\bar{x} = 10/8$.

---

:: id=log-likelihood-continuous-21 kp=log-likelihood-continuous d=4 section=log-likelihood-continuous-sec2
? Let $X_1, \dots, X_7$ be i.i.d. exponential with unknown rate $\theta$, the lifetime in years of a sensor. The observed lifetimes are $0.4, 1.1, 0.7, 2.3, 1.9, 0.6, 1.5$. The log-likelihood is $l(\theta) = a\ln\theta + b\theta$. Find $a$ and $b$.

**Input:** a:
**Answer:** 7
**Input:** b:
**Answer:** -8.5

**Solution:**
**Step:** For $f(x;\theta) = \theta e^{-\theta x}$ the log-density is $\ln\theta - \theta x$, so over the sample
$$l(\theta) = n\ln\theta - \theta\sum x_i.$$
**Step:** Count the lifetimes: there are $n = 7$, so $a = 7$.
**Step:** Add them in pairs to avoid slips: $0.4 + 1.1 = 1.5$, $0.7 + 2.3 = 3.0$, $1.9 + 0.6 = 2.5$, and the last value is $1.5$. The total is $1.5 + 3.0 + 2.5 + 1.5 = 8.5$, so $b = -8.5$.
**Step:** Therefore $l(\theta) = 7\ln\theta - 8.5\theta$.
**Step:** Check with the mean lifetime $8.5/7 \approx 1.21$ years: the rate that matches it is about $0.82$ per year, where this log-likelihood peaks.

---

:: id=log-likelihood-continuous-22 kp=log-likelihood-continuous d=4 section=log-likelihood-continuous-sec1
? Let $X_1, \dots, X_5$ be i.i.d. with density
$$f(x;\theta) = \theta\,x^{-\theta-1}, \qquad x \ge 1.$$
The observed sample is $1.2, 1.5, 2.5, 3, 4$. The log-likelihood is $l(\theta) = a\ln\theta - b(\theta+1)$. Find $a$ and $b$, rounding $b$ to two decimal places.

**Input:** a:
**Answer:** 5
**Input:** b:
**Answer:** 3.99
**Tolerance:** 0.01

**Solution:**
**Step:** For this density $l(\theta) = n\ln\theta - (\theta+1)\sum\ln x_i$, which follows from $\ln f(x;\theta) = \ln\theta - (\theta+1)\ln x$.
**Step:** The sample has $n = 5$ values, so $a = 5$.
**Step:** The sum of the logs equals the log of the product. Multiply step by step: $1.2\cdot 1.5 = 1.8$, then $1.8\cdot 2.5 = 4.5$, then $4.5\cdot 3 = 13.5$, then $13.5\cdot 4 = 54$.
**Step:** So $\sum\ln x_i = \ln 54 \approx 3.99$, and $b \approx 3.99$.
**Step:** Check by adding the five logs one at a time: $0.182 + 0.405 + 0.916 + 1.099 + 1.386 \approx 3.99$. Both routes agree.

---

:: id=log-likelihood-continuous-23 kp=log-likelihood-continuous d=5 section=log-likelihood-continuous-sec3
? Let $X_1, \dots, X_{15}$ be i.i.d. $N(\theta, 1)$ with unknown mean $\theta$. The sample mean is $\bar{x} = 2$ and the sum of squares is $\sum x_i^2 = 40$. The log-likelihood is
$$l(\theta) = -\tfrac{15}{2}\ln(2\pi) + a + b\theta + c\theta^2.$$
Find $a$, $b$ and $c$.

**Input:** a:
**Answer:** -20
**Input:** b:
**Answer:** 30
**Input:** c:
**Answer:** -7.5

**Solution:**
**Step:** For $N(\theta,1)$ data, expanding $-\tfrac12\sum(x_i-\theta)^2$ gives the coefficients $a = -C/2$, $b = S$ and $c = -n/2$, where $S = \sum x_i$ and $C = \sum x_i^2$.
**Step:** The problem gives the **mean**, not the sum. Since $\bar{x} = S/n$, the sum is $S = n\bar{x} = 15\cdot 2 = 30$, so $b = 30$.
**Step:** The sum of squares is given directly as $C = 40$, so $a = -\dfrac{40}{2} = -20$.
**Step:** The quadratic coefficient is $c = -\dfrac{15}{2} = -7.5$.
**Step:** The full function is $l(\theta) = -\tfrac{15}{2}\ln(2\pi) - 20 + 30\theta - 7.5\theta^2$.
**Step:** Check: the peak is at $\theta = -b/(2c) = 30/15 = 2$, which equals $\bar{x}$ as it must.

---

:: id=log-likelihood-continuous-24 kp=log-likelihood-continuous d=5 section=log-likelihood-continuous-sec1
? Let $X_1, \dots, X_4$ be i.i.d. with density
$$f(x;\theta) = 2\theta\,x^{-2\theta-1}, \qquad x \ge 1,$$
where $\theta$ is unknown. The observed sample is $2, 5, 8, 10$. The log-likelihood has the form $l(\theta) = a\ln\theta + b\theta + c$, where $c$ does not depend on $\theta$. Find $a$ and $b$, rounding $b$ to two decimal places.

**Input:** a:
**Answer:** 4
**Input:** b:
**Answer:** -13.37
**Tolerance:** 0.01

**Solution:**
**Step:** Take the log of the density and split it with the log laws:
$$\ln f(x;\theta) = \ln 2 + \ln\theta - (2\theta+1)\ln x = \ln 2 + \ln\theta - 2\theta\ln x - \ln x.$$
**Step:** Add over the sample. The terms $\ln 2$ and $-\ln x_i$ do not involve $\theta$, so together they form the constant $c$. The remaining terms give
$$l(\theta) = n\ln\theta - 2\theta\sum\ln x_i + c.$$
**Step:** The coefficient of $\ln\theta$ is $a = n = 4$.
**Step:** The sum of the logs is $\ln(2\cdot 5\cdot 8\cdot 10) = \ln 800 \approx 6.685$.
**Step:** The coefficient of $\theta$ is $b = -2\sum\ln x_i \approx -2\cdot 6.685 = -13.37$.
**Step:** Check the factor $2$: it comes from the $2\theta$ in the exponent of $x$. Forgetting it gives $-6.68$, which is only half the correct size.

---

:: id=log-likelihood-continuous-25 kp=log-likelihood-continuous d=5 section=log-likelihood-continuous-sec3
? Let $X_1, \dots, X_8$ be i.i.d. $N(\theta, 1)$ with unknown mean $\theta$. For the observed sample, $\sum x_i = 5$ and $\sum x_i^2 = 12$. Fill in the blanks of the log-likelihood.

**Template:** $l(\theta) = -4\ln(2\pi) - \blank{6} + \blank{5}\theta - \blank{4}\theta^2$

**Solution:**
**Step:** For $N(\theta,1)$ data $l(\theta) = -\dfrac{n}{2}\ln(2\pi) - \dfrac{C}{2} + S\theta - \dfrac{n}{2}\theta^2$, where $S = \sum x_i$ and $C = \sum x_i^2$.
**Step:** The first term has $\dfrac{n}{2} = 4$, which confirms $n = 8$.
**Step:** The first blank is the constant $\dfrac{C}{2} = \dfrac{12}{2} = 6$. It is printed with a minus sign, so the term is $-6$.
**Step:** The second blank is the coefficient of $\theta$, which is $S = 5$.
**Step:** The third blank is the coefficient of $\theta^2$ in magnitude, $\dfrac{n}{2} = 4$, again printed with a minus sign.
**Step:** The whole function is $l(\theta) = -4\ln(2\pi) - 6 + 5\theta - 4\theta^2$, a downward parabola.
