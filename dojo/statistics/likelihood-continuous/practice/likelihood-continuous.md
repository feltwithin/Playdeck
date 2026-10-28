:: id=likelihood-continuous-01 kp=likelihood-continuous d=1 section=likelihood-continuous-sec1
? Let $X_1, \dots, X_9$ be i.i.d. with density
$$f(x;\theta) = \theta\,x^{-\theta-1}, \qquad x \ge 1,$$
where $\theta$ is unknown. For the observed sample, $\prod x_i = 12.5$. Find $L(\theta)$.

**Answer:** \theta^{9}\cdot 12.5^{-\theta-1}

**Solution:**
**Step:** The likelihood is $L(\theta) = \prod f(x_i;\theta)$. Every factor contributes one $\theta$ and one $x_i^{-\theta-1}$, and the shared exponent lets us collect the bases:
$$L(\theta) = \theta^{n}\left(\prod x_i\right)^{-\theta-1}.$$
**Step:** Here $n = 9$ and $\prod x_i = 12.5$.
**Step:** Substituting gives $L(\theta) = \theta^{9}\cdot 12.5^{-\theta-1}$.

---

:: id=likelihood-continuous-02 kp=likelihood-continuous d=1 section=likelihood-continuous-sec1
? Let $X_1, \dots, X_6$ be i.i.d. with density
$$f(x;\theta) = \theta\,x^{-\theta-1}, \qquad x \ge 1,$$
with unknown $\theta$. For the observed sample, $\prod x_i = 30$. Find $L(\theta)$.

**Answer:** \theta^{6}\cdot 30^{-\theta-1}

**Solution:**
**Step:** For i.i.d. data, $L(\theta) = \prod f(x_i;\theta)$. With this density the $n$ copies of $\theta$ give $\theta^{n}$, and the powers $x_i^{-\theta-1}$ combine to $\left(\prod x_i\right)^{-\theta-1}$.
**Step:** The sample size is $n = 6$ and the product is $30$.
**Step:** So $L(\theta) = \theta^{6}\cdot 30^{-\theta-1}$.

---

:: id=likelihood-continuous-03 kp=likelihood-continuous d=2 section=likelihood-continuous-sec1
? Let $X_1, X_2, X_3$ be i.i.d. with density
$$f(x;\theta) = \theta\,x^{-\theta-1}, \qquad x \ge 1.$$
The observed sample is $2, 3, 4$. Find $L(\theta)$.

**Answer:** \theta^{3}\cdot 24^{-\theta-1}

**Solution:**
**Step:** The likelihood for this density is $L(\theta) = \theta^{n}\left(\prod x_i\right)^{-\theta-1}$, so we need the sample size and the product of the observations.
**Step:** There are $n = 3$ values and $\prod x_i = 2 \cdot 3 \cdot 4 = 24$.
**Step:** Therefore $L(\theta) = \theta^{3}\cdot 24^{-\theta-1}$.

---

:: id=likelihood-continuous-04 kp=likelihood-continuous d=2 section=likelihood-continuous-sec1
? Let $X_1, X_2, X_3$ be i.i.d. with density
$$f(x;\theta) = \theta\,x^{-\theta-1}, \qquad x \ge 1.$$
The observed sample is $1.5, 2, 4$. Find $L(\theta)$.

**Answer:** \theta^{3}\cdot 12^{-\theta-1}

**Solution:**
**Step:** Recall $L(\theta) = \prod f(x_i;\theta) = \theta^{n}\left(\prod x_i\right)^{-\theta-1}$ for this density.
**Step:** The sample size is $n = 3$. The product is $1.5 \cdot 2 \cdot 4 = 3 \cdot 4 = 12$.
**Step:** Hence $L(\theta) = \theta^{3}\cdot 12^{-\theta-1}$.

---

:: id=likelihood-continuous-05 kp=likelihood-continuous d=3 section=likelihood-continuous-sec1
? Let $X_1, X_2, X_3$ be i.i.d. with density
$$f(x;\theta) = (\theta+1)\,x^{-\theta-2}, \qquad x \ge 1,$$
where $\theta$ is unknown. The observed sample is $2, 3, 5$. Find $L(\theta)$.

**Answer:** (\theta+1)^{3}\cdot 30^{-\theta-2}

**Solution:**
**Step:** The recipe is the same as before: $L(\theta) = \prod f(x_i;\theta)$. Here the constant in each factor is $\theta+1$, not $\theta$, and the shared exponent is $-\theta-2$.
**Step:** The $n$ copies of $\theta+1$ multiply to $(\theta+1)^{n}$. The factors $x_i^{-\theta-2}$ share one exponent, so they collect as $\left(\prod x_i\right)^{-\theta-2}$.
**Step:** The sample size is $n = 3$ and $\prod x_i = 2 \cdot 3 \cdot 5 = 30$.
**Step:** Therefore $L(\theta) = (\theta+1)^{3}\cdot 30^{-\theta-2}$. The exponent of the product is the one in the density, $-\theta-2$, and not $-\theta-1$.

---

:: id=likelihood-continuous-06 kp=likelihood-continuous d=3 section=likelihood-continuous-sec1
? Let $X_1, X_2, X_3$ be i.i.d. with density
$$f(x;\theta) = \theta\,x^{\theta-1}, \qquad 0 < x < 1,$$
where $\theta$ is unknown. The observed sample is $0.5, 0.2, 0.8$. Find $L(\theta)$.

**Answer:** \theta^{3}\cdot 0.08^{\theta-1}

**Solution:**
**Step:** For i.i.d. data $L(\theta) = \prod f(x_i;\theta)$. In every factor the constant is $\theta$, and the data value appears with the exponent $\theta - 1$.
**Step:** So the $n$ copies of $\theta$ give $\theta^{n}$ and the powers collect as $\left(\prod x_i\right)^{\theta-1}$.
**Step:** Here $n = 3$ and $\prod x_i = 0.5 \cdot 0.2 \cdot 0.8 = 0.1 \cdot 0.8 = 0.08$.
**Step:** Therefore $L(\theta) = \theta^{3}\cdot 0.08^{\theta-1}$. The exponent is $\theta-1$ here (not $-\theta-1$), so read the sign from the density.

---

:: id=likelihood-continuous-07 kp=likelihood-continuous d=4 section=likelihood-continuous-sec1
? Let $X_1, X_2, X_3$ be i.i.d. with density
$$f(x;\theta) = \theta^{2}\,x\,e^{-\theta x}, \qquad x \ge 0,$$
where $\theta$ is unknown. The observed sample is $1, 2, 3$. Find $L(\theta)$.

**Answer:** 6\theta^{6}e^{-6\theta}

**Solution:**
**Step:** The likelihood is $L(\theta) = \prod f(x_i;\theta)$. Each factor has three parts: $\theta^2$, the data value $x_i$, and $e^{-\theta x_i}$. We multiply each kind of part separately.
**Step:** The constants give $\left(\theta^{2}\right)^{n} = \theta^{2n}$. The values give $\prod x_i$, a plain number. The exponentials add their exponents: $\prod e^{-\theta x_i} = e^{-\theta\sum x_i}$.
**Step:** With $n = 3$ we get $\theta^{6}$. The product is $1 \cdot 2 \cdot 3 = 6$ and the sum is $1 + 2 + 3 = 6$.
**Step:** Putting the parts together, $L(\theta) = 6\,\theta^{6}e^{-6\theta}$.
**Step:** Check the powers of $\theta$: the exponent is $2n = 6$, not $n = 3$, because the density already contains $\theta^2$.

---

:: id=likelihood-continuous-08 kp=likelihood-continuous d=4 section=likelihood-continuous-sec1
? Let $X_1, \dots, X_{12}$ be i.i.d. with density
$$f(x;\theta) = (\theta+1)\,x^{-\theta-2}, \qquad x \ge 1.$$
For the observed sample, $\prod x_i = 95$. Find $L(\theta)$.

**Answer:** (\theta+1)^{12}\cdot 95^{-\theta-2}

**Solution:**
**Step:** For this density the constant in each factor is $\theta+1$ and the shared exponent is $-\theta-2$, so $L(\theta) = (\theta+1)^{n}\left(\prod x_i\right)^{-\theta-2}$.
**Step:** The sample size is $n = 12$ and the product is given as $95$. We do not need the individual values.
**Step:** Substituting, $L(\theta) = (\theta+1)^{12}\cdot 95^{-\theta-2}$.
**Step:** Check by counting: each of the $12$ observations contributes one factor $\theta+1$, so the exponent of $\theta+1$ is $12$.

---

:: id=likelihood-continuous-09 kp=likelihood-continuous d=5 section=likelihood-continuous-sec1
? Let $X_1, \dots, X_5$ be i.i.d. with density
$$f(x;\theta) = \theta\,x^{-\theta-1}, \qquad x \ge 1.$$
For the observed sample, the sum of the natural logarithms is $\sum \ln x_i = 2.4$. Find $L(\theta)$ in terms of $e$, as $\theta^{n}e^{\,h(\theta)}$ with $h(\theta)$ linear in $\theta$.

**Answer:** \theta^{5}e^{-2.4(\theta+1)}

**Solution:**
**Step:** For this density $L(\theta) = \theta^{n}\left(\prod x_i\right)^{-\theta-1}$. The problem gives the sum of logs instead of the product, so we convert: $\prod x_i = e^{\ln\prod x_i} = e^{\sum\ln x_i}$, because the log of a product is the sum of the logs.
**Step:** With $\sum\ln x_i = 2.4$, the product is $\prod x_i = e^{2.4}$.
**Step:** Substitute into the likelihood: $L(\theta) = \theta^{5}\left(e^{2.4}\right)^{-\theta-1}$.
**Step:** Use $\left(e^{a}\right)^{b} = e^{ab}$: $\left(e^{2.4}\right)^{-\theta-1} = e^{-2.4(\theta+1)}$. So $L(\theta) = \theta^{5}e^{-2.4(\theta+1)}$.
**Step:** Check with a special case: if $\sum\ln x_i$ were $0$, all $x_i$ would equal $1$ and $L(\theta)$ would be $\theta^5$, which agrees with $e^{0} = 1$.

---

:: id=likelihood-continuous-10 kp=likelihood-continuous d=1 section=likelihood-continuous-sec2
? Let $X_1, \dots, X_5$ be i.i.d. exponential with unknown rate $\theta$. For the observed sample, $\sum x_i = 9.6$. Find $L(\theta)$.

**Answer:** \theta^{5}e^{-9.6\theta}

**Solution:**
**Step:** The exponential density is $f(x;\theta) = \theta e^{-\theta x}$ for $x \ge 0$. Multiplying $n$ densities gives the likelihood
$$L(\theta) = \theta^{n}e^{-S\theta}, \qquad S = \sum x_i.$$
**Step:** Here $n = 5$ and $S = 9.6$.
**Step:** So $L(\theta) = \theta^{5}e^{-9.6\theta}$.

---

:: id=likelihood-continuous-11 kp=likelihood-continuous d=1 section=likelihood-continuous-sec2
? Let $X_1, \dots, X_{12}$ be i.i.d. exponential with unknown rate $\theta$ and $\sum x_i = 30$. Find $L(\theta)$.

**Answer:** \theta^{12}e^{-30\theta}

**Solution:**
**Step:** The exponential pdf is $\theta e^{-\theta x}$, so the likelihood of the sample is $L(\theta) = \theta^{n}e^{-S\theta}$ with $S = \sum x_i$: the $\theta$'s multiply and the exponents of $e$ add.
**Step:** The sample size is $n = 12$ and the sum is $S = 30$.
**Step:** Therefore $L(\theta) = \theta^{12}e^{-30\theta}$.

---

:: id=likelihood-continuous-12 kp=likelihood-continuous d=2 section=likelihood-continuous-sec2
? Let $X_1, \dots, X_4$ be i.i.d. exponential with unknown rate $\theta$. The observed sample is $1.2, 3.5, 0.8, 2.5$. Find $L(\theta)$.

**Answer:** \theta^{4}e^{-8\theta}

**Solution:**
**Step:** For an exponential sample $L(\theta) = \theta^{n}e^{-S\theta}$. We get $n$ and $S$ from the data.
**Step:** There are $n = 4$ values, and their sum is $S = 1.2 + 3.5 + 0.8 + 2.5 = 8$.
**Step:** Hence $L(\theta) = \theta^{4}e^{-8\theta}$.

---

:: id=likelihood-continuous-13 kp=likelihood-continuous d=2 section=likelihood-continuous-sec2
? Let $X_1, \dots, X_5$ be i.i.d. exponential with unknown rate $\theta$. The observed sample is $0.5, 1.5, 2, 4, 1$. Find $L(\theta)$.

**Answer:** \theta^{5}e^{-9\theta}

**Solution:**
**Step:** The likelihood is $L(\theta) = \prod\theta e^{-\theta x_i} = \theta^{n}e^{-\theta\sum x_i}$. It depends on the data only through $n$ and the sum $S$.
**Step:** There are $n = 5$ values and $S = 0.5 + 1.5 + 2 + 4 + 1 = 9$.
**Step:** So $L(\theta) = \theta^{5}e^{-9\theta}$.

---

:: id=likelihood-continuous-14 kp=likelihood-continuous d=3 section=likelihood-continuous-sec2
? The waiting times, in minutes, of $6$ customers at a counter are $3.2, 1.1, 0.7, 4.5, 2.0, 1.5$. Model them as i.i.d. exponential with unknown rate $\theta$ (per minute). Find $L(\theta)$.

**Answer:** \theta^{6}e^{-13\theta}

**Solution:**
**Step:** A waiting time with a constant rate follows an exponential distribution, with density $\theta e^{-\theta x}$. The likelihood is therefore $L(\theta) = \theta^{n}e^{-S\theta}$.
**Step:** There are $n = 6$ customers.
**Step:** The total waiting time is $S = 3.2 + 1.1 + 0.7 + 4.5 + 2.0 + 1.5 = 13$.
**Step:** So $L(\theta) = \theta^{6}e^{-13\theta}$.
**Step:** Sanity check: the average wait is $13/6 \approx 2.2$ minutes, so the rate that best explains the sample should be about $1/2.2 \approx 0.46$ per minute. The likelihood we found is consistent with that scale.

---

:: id=likelihood-continuous-15 kp=likelihood-continuous d=3 section=likelihood-continuous-sec2
? Let $X_1, \dots, X_8$ be i.i.d. exponential with unknown rate $\theta$. The sample mean is $\bar{x} = 2.5$. Find $L(\theta)$.

**Answer:** \theta^{8}e^{-20\theta}

**Solution:**
**Step:** The exponential likelihood $L(\theta) = \theta^{n}e^{-S\theta}$ needs the sum $S$, but the mean is given. Since $\bar{x} = S/n$, we have $S = n\bar{x}$.
**Step:** With $n = 8$ and $\bar{x} = 2.5$, $S = 8 \cdot 2.5 = 20$.
**Step:** Substituting, $L(\theta) = \theta^{8}e^{-20\theta}$.
**Step:** Be careful not to put the mean in the exponent: the exponent holds the sum $20$, not the average $2.5$.

---

:: id=likelihood-continuous-16 kp=likelihood-continuous d=4 section=likelihood-continuous-sec2
? The lifetimes of $3$ components, in minutes, are $120, 90, 150$. Model them as i.i.d. exponential with unknown rate $\theta$ **per hour**. Find $L(\theta)$.

**Answer:** \theta^{3}e^{-6\theta}

**Solution:**
**Step:** The exponential likelihood is $L(\theta) = \theta^{n}e^{-S\theta}$, where the $x_i$ must be in the same time unit as the rate. The rate is per hour, so the lifetimes must be converted to hours first.
**Step:** In hours the lifetimes are $\dfrac{120}{60} = 2$, $\dfrac{90}{60} = 1.5$ and $\dfrac{150}{60} = 2.5$.
**Step:** Their sum is $S = 2 + 1.5 + 2.5 = 6$ hours, and $n = 3$.
**Step:** Hence $L(\theta) = \theta^{3}e^{-6\theta}$.
**Step:** Using the minutes directly would give $e^{-360\theta}$, which describes a rate per minute, a different parameter.

---

:: id=likelihood-continuous-17 kp=likelihood-continuous d=4 section=likelihood-continuous-sec2
? Two independent exponential samples share the same unknown rate $\theta$. Sample 1 has $4$ values with sum $7.2$. Sample 2 has $6$ values with sum $11.8$. Treat all values as one sample and find $L(\theta)$.

**Answer:** \theta^{10}e^{-19\theta}

**Solution:**
**Step:** All $10$ values are independent with the same density $\theta e^{-\theta x}$, so together they are one i.i.d. sample and $L(\theta) = \theta^{n}e^{-S\theta}$ with the total size and the total sum.
**Step:** The total size is $n = 4 + 6 = 10$.
**Step:** The total sum is $S = 7.2 + 11.8 = 19$.
**Step:** Therefore $L(\theta) = \theta^{10}e^{-19\theta}$.
**Step:** Check by multiplying the two separate likelihoods: $\theta^{4}e^{-7.2\theta}\cdot\theta^{6}e^{-11.8\theta} = \theta^{10}e^{-19\theta}$.

---

:: id=likelihood-continuous-18 kp=likelihood-continuous d=5 section=likelihood-continuous-sec2
? Let $X_1, \dots, X_4$ be i.i.d. with density
$$f(x;\theta) = 2\theta\,e^{-2\theta x}, \qquad x \ge 0,$$
where $\theta$ is unknown. For the observed sample, $\sum x_i = 5$. Find $L(\theta)$.

**Answer:** 16\theta^{4}e^{-10\theta}

**Solution:**
**Step:** This is an exponential density with rate $2\theta$. We do not reuse the formula blindly. Go back to $L(\theta) = \prod f(x_i;\theta)$ and multiply the parts.
**Step:** The constants: each factor has $2\theta$, so the product is $(2\theta)^{n} = 2^{n}\theta^{n}$. With $n = 4$ this is $2^{4}\theta^{4} = 16\theta^{4}$.
**Step:** The exponentials add their exponents: $\prod e^{-2\theta x_i} = e^{-2\theta\sum x_i}$. With $\sum x_i = 5$ this is $e^{-10\theta}$.
**Step:** Multiplying the parts, $L(\theta) = 16\theta^{4}e^{-10\theta}$.
**Step:** Check with the usual formula for rate $\lambda = 2\theta$: $\lambda^{n}e^{-\lambda S} = (2\theta)^{4}e^{-2\theta\cdot 5}$, which agrees.

---

:: id=likelihood-continuous-19 kp=likelihood-continuous d=2 section=likelihood-continuous-sec3
? Let $X_1, \dots, X_6$ be i.i.d. $N(\theta, 1)$, where $\theta$ is the unknown mean. For the observed sample, $\sum x_i = 3$ and $\sum x_i^2 = 7.2$. The likelihood is $L(\theta) = (2\pi)^{-3}e^{g(\theta)}$. Find $g(\theta)$.

**Answer:** -3.6+3\theta-3\theta^{2}

**Solution:**
**Step:** The $N(\theta,1)$ density is $\dfrac{1}{\sqrt{2\pi}}e^{-(x-\theta)^2/2}$. After multiplying over the sample and expanding the squares, the likelihood is $(2\pi)^{-n/2}e^{g(\theta)}$ with
$$g(\theta) = -\frac{C}{2} + S\theta - \frac{n}{2}\theta^{2}, \qquad S = \sum x_i,\quad C = \sum x_i^2.$$
**Step:** Here $n = 6$, $S = 3$ and $C = 7.2$.
**Step:** The three terms are $-\dfrac{7.2}{2} = -3.6$, then $3\theta$, then $-\dfrac{6}{2}\theta^2 = -3\theta^2$.
**Step:** So $g(\theta) = -3.6 + 3\theta - 3\theta^{2}$.

---

:: id=likelihood-continuous-20 kp=likelihood-continuous d=2 section=likelihood-continuous-sec3
? Let $X_1, \dots, X_{10}$ be i.i.d. $N(\theta, 1)$ with unknown mean $\theta$. For the observed sample, $\sum x_i = -4.2$ and $\sum x_i^2 = 9.4$. The likelihood is $L(\theta) = (2\pi)^{-5}e^{g(\theta)}$. Find $g(\theta)$.

**Answer:** -4.7-4.2\theta-5\theta^{2}

**Solution:**
**Step:** For $N(\theta,1)$ data, $g(\theta) = -\dfrac{C}{2} + S\theta - \dfrac{n}{2}\theta^{2}$ with $S = \sum x_i$ and $C = \sum x_i^2$. It comes from expanding $\sum(x_i-\theta)^2 = C - 2S\theta + n\theta^2$ and multiplying by $-\tfrac12$.
**Step:** Here $n = 10$, $S = -4.2$ and $C = 9.4$.
**Step:** The terms are $-\dfrac{9.4}{2} = -4.7$, then $S\theta = -4.2\theta$ (the sum is negative, so the sign stays negative), then $-\dfrac{10}{2}\theta^2 = -5\theta^2$.
**Step:** So $g(\theta) = -4.7 - 4.2\theta - 5\theta^{2}$.

---

:: id=likelihood-continuous-21 kp=likelihood-continuous d=3 section=likelihood-continuous-sec3
? Let $X_1, X_2, X_3$ be i.i.d. $N(\theta, 1)$ with observed sample $1, 2, 3$. The likelihood is $L(\theta) = (2\pi)^{-3/2}e^{g(\theta)}$. Find $g(\theta)$.

**Answer:** -7+6\theta-1.5\theta^{2}

**Solution:**
**Step:** For $N(\theta,1)$ data the exponent is $g(\theta) = -\dfrac{C}{2} + S\theta - \dfrac{n}{2}\theta^2$, so we compute $S = \sum x_i$ and $C = \sum x_i^2$ from the data.
**Step:** $S = 1 + 2 + 3 = 6$ and $C = 1^2 + 2^2 + 3^2 = 1 + 4 + 9 = 14$, with $n = 3$.
**Step:** The terms are $-\dfrac{14}{2} = -7$, then $6\theta$, then $-\dfrac{3}{2}\theta^2 = -1.5\theta^2$.
**Step:** So $g(\theta) = -7 + 6\theta - 1.5\theta^{2}$. Notice that $C$ is the sum of the *squares* (14), not the square of the sum (36).

---

:: id=likelihood-continuous-22 kp=likelihood-continuous d=3 section=likelihood-continuous-sec3
? Let $X_1, \dots, X_4$ be i.i.d. $N(\theta, 1)$ with observed sample $0.5, -1, 1.5, 0$. The likelihood is $L(\theta) = (2\pi)^{-2}e^{g(\theta)}$. Find $g(\theta)$.

**Answer:** -1.75+\theta-2\theta^{2}

**Solution:**
**Step:** The likelihood of $N(\theta,1)$ data has the exponent $g(\theta) = -\dfrac{C}{2} + S\theta - \dfrac{n}{2}\theta^2$, with $S = \sum x_i$ and $C = \sum x_i^2$.
**Step:** The sum is $S = 0.5 - 1 + 1.5 + 0 = 1$.
**Step:** The sum of squares is $C = 0.25 + 1 + 2.25 + 0 = 3.5$.
**Step:** With $n = 4$ the terms are $-\dfrac{3.5}{2} = -1.75$, then $1\cdot\theta$, then $-\dfrac{4}{2}\theta^2 = -2\theta^2$.
**Step:** So $g(\theta) = -1.75 + \theta - 2\theta^{2}$.

---

:: id=likelihood-continuous-23 kp=likelihood-continuous d=3 section=likelihood-continuous-sec3
? Let $X_1, \dots, X_5$ be i.i.d. $N(\theta, 1)$ with observed sample $2, -1, 0, 3, 1$. The likelihood is $L(\theta) = (2\pi)^{-5/2}e^{g(\theta)}$. Find $g(\theta)$.

**Answer:** -7.5+5\theta-2.5\theta^{2}

**Solution:**
**Step:** For $N(\theta,1)$ data, $g(\theta) = -\dfrac{C}{2} + S\theta - \dfrac{n}{2}\theta^{2}$, where $S = \sum x_i$ and $C = \sum x_i^2$.
**Step:** The sum is $S = 2 - 1 + 0 + 3 + 1 = 5$.
**Step:** The sum of squares is $C = 4 + 1 + 0 + 9 + 1 = 15$. Squaring makes the $-1$ positive.
**Step:** With $n = 5$: $-\dfrac{15}{2} = -7.5$ and $-\dfrac{5}{2} = -2.5$.
**Step:** Therefore $g(\theta) = -7.5 + 5\theta - 2.5\theta^{2}$.

---

:: id=likelihood-continuous-24 kp=likelihood-continuous d=4 section=likelihood-continuous-sec3
? Let $X_1, \dots, X_8$ be i.i.d. $N(\theta, 1)$. The sample mean is $\bar{x} = 0.5$ and $\sum x_i^2 = 9.2$. The likelihood is $L(\theta) = (2\pi)^{-4}e^{g(\theta)}$. Find $g(\theta)$.

**Answer:** -4.6+4\theta-4\theta^{2}

**Solution:**
**Step:** The exponent is $g(\theta) = -\dfrac{C}{2} + S\theta - \dfrac{n}{2}\theta^{2}$ with $S = \sum x_i$ and $C = \sum x_i^2$. Here the mean is given instead of $S$, and $\bar{x} = S/n$ so $S = n\bar{x}$.
**Step:** With $n = 8$, $S = 8 \cdot 0.5 = 4$.
**Step:** The sum of squares is given: $C = 9.2$.
**Step:** The terms are $-\dfrac{9.2}{2} = -4.6$, then $4\theta$, then $-\dfrac{8}{2}\theta^2 = -4\theta^2$.
**Step:** So $g(\theta) = -4.6 + 4\theta - 4\theta^{2}$.

---

:: id=likelihood-continuous-25 kp=likelihood-continuous d=5 section=likelihood-continuous-sec3
? Let $X_1, \dots, X_5$ be i.i.d. $N(\theta, 1)$ with observed sample $1.2, -0.4, 0.8, -2.0, 0.6$. The likelihood is $L(\theta) = (2\pi)^{-5/2}e^{g(\theta)}$. Find $g(\theta)$.

**Answer:** -3.3+0.2\theta-2.5\theta^{2}

**Solution:**
**Step:** The $N(\theta,1)$ likelihood is $(2\pi)^{-n/2}\exp\left(-\tfrac12\sum(x_i-\theta)^2\right)$. Expanding $\sum(x_i-\theta)^2 = C - 2S\theta + n\theta^2$ gives $g(\theta) = -\dfrac{C}{2} + S\theta - \dfrac{n}{2}\theta^2$.
**Step:** Compute the sum: $S = 1.2 - 0.4 + 0.8 - 2.0 + 0.6 = 0.2$.
**Step:** Compute the squares one at a time: $1.44$, $0.16$, $0.64$, $4.00$ and $0.36$. Their sum is $C = 6.6$.
**Step:** With $n = 5$: $-\dfrac{6.6}{2} = -3.3$ and $-\dfrac{5}{2} = -2.5$.
**Step:** Therefore $g(\theta) = -3.3 + 0.2\theta - 2.5\theta^{2}$.
**Step:** Sanity check: $g$ is a downward parabola with its peak at $\theta = S/n = 0.04$, which is the sample mean, as expected for a normal mean.
