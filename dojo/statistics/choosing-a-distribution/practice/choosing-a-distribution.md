:: id=choosing-a-distribution-01 kp=choosing-a-distribution d=1 section=choosing-a-distribution-sec1
? A part never ages: given that it has run for any length of time, its chance of failing in the next hour is the same as for a new part. Which model suits the time until its first failure?

1. Exponential
2. Normal
3. Beta
4. Lognormal
5. Uniform

**Correct:** 1

**Solution:**
**Step:** A chance of failing that does not depend on age is the memoryless property, and the exponential distribution is the continuous model with that property: $P(X > s + t \mid X > s) = P(X > t)$.
**Step:** The normal model allows negative times and is symmetric, which a waiting time is not. The beta model lives on $(0, 1)$, and the uniform model has a bounded range and no memorylessness.
**Step:** The lognormal model has a failure risk that rises and then falls with age, so it does not fit a part that never ages. The exponential is the right choice.

---

:: id=choosing-a-distribution-02 kp=choosing-a-distribution d=1 section=choosing-a-distribution-sec1
? The fraction of a batch of chips that is defective always lies between $0$ and $1$. Which model suits that fraction?

1. Normal
2. Exponential
3. Beta
4. Weibull
5. Gamma

**Correct:** 3

**Solution:**
**Step:** The values are confined to $(0, 1)$, so the model must have its density on that interval. The beta distribution is defined only on $(0, 1)$.
**Step:** The normal model puts some probability on values below $0$ and above $1$. The exponential, Weibull and gamma models take any positive value, so they can give a fraction above $1$.
**Step:** So the beta distribution is the right choice, and its parameters $\alpha$ and $\beta$ set where the fraction tends to lie.

---

:: id=choosing-a-distribution-03 kp=choosing-a-distribution d=2 section=choosing-a-distribution-sec1
? Customers arrive at a service desk at random, at a steady average rate. Let $T$ be the time until the 3rd customer arrives. Which model suits $T$?

1. Exponential
2. Gamma with shape $3$
3. Normal
4. Uniform
5. Beta with $\alpha = 3$

**Correct:** 2

**Solution:**
**Step:** The wait for the first arrival of such a stream is exponential. The wait for the 3rd arrival is the sum of three independent such waits, which is a gamma (Erlang) distribution with shape $r = 3$.
**Step:** The plain exponential is the wait for the first customer only. The normal and uniform models do not describe a sum of waiting times that cannot be negative.
**Step:** The beta model has values in $(0, 1)$, but a time can be longer than $1$. So gamma with shape $3$ is correct.

---

:: id=choosing-a-distribution-04 kp=choosing-a-distribution d=2 section=choosing-a-distribution-sec1
? A pump seal wears out: the longer it has run, the more likely it is to fail in the next hour. Which model suits its lifetime?

1. Exponential
2. Weibull with $\beta < 1$
3. Weibull with $\beta > 1$
4. Normal with a negative mean
5. Uniform

**Correct:** 3

**Solution:**
**Step:** A failure risk that grows with age is wear-out. In the Weibull family, shape $\beta > 1$ gives a rising risk, $\beta = 1$ a constant risk (the exponential) and $\beta < 1$ a falling risk.
**Step:** The exponential has constant risk, so it fails to show wear-out. Weibull with $\beta < 1$ has the opposite pattern: early failures, then fewer, as for parts with manufacturing defects.
**Step:** A normal with a negative mean would put most of its mass at impossible negative lifetimes, and a uniform model has no ageing pattern. So Weibull with $\beta > 1$ is correct.

---

:: id=choosing-a-distribution-05 kp=choosing-a-distribution d=2 section=choosing-a-distribution-sec1
? The diameter of dust particles is positive and strongly right-skewed. It results from many small multiplicative effects, and the logarithm of the diameter looks normal. Which model suits it?

1. Normal
2. Exponential
3. Beta
4. Lognormal
5. Uniform

**Correct:** 4

**Solution:**
**Step:** A variable whose logarithm is normal is, by definition, lognormal. Many multiplicative effects add up on the log scale, and sums of many small effects are close to normal.
**Step:** The normal model is symmetric and allows negative values, which a diameter cannot have. The exponential model has a mode at $0$, unlike a typical particle size.
**Step:** The beta model is confined to $(0, 1)$, and the uniform model needs equally likely values. So lognormal is correct.

---

:: id=choosing-a-distribution-06 kp=choosing-a-distribution d=2 section=choosing-a-distribution-sec1
? A technician arrives at a random moment, equally likely at any time, within a $10$-minute window. Which model suits the arrival time measured from the start of the window?

1. Exponential
2. Normal
3. Beta
4. Uniform on $(0, 10)$
5. Lognormal

**Correct:** 4

**Solution:**
**Step:** Every moment in the window is equally likely, and the time is bounded between $0$ and $10$. That is the description of the continuous uniform distribution on $(0, 10)$.
**Step:** The exponential model is largest at $0$ and has no upper bound, so it does not give equal likelihood. The normal model is bell-shaped, which favours the middle.
**Step:** A beta model on $(0, 1)$ would need a rescaling, and a beta with equal likelihood is the uniform case anyway. The lognormal model is skewed. So uniform on $(0, 10)$ is correct.

---

:: id=choosing-a-distribution-07 kp=choosing-a-distribution d=3 section=choosing-a-distribution-sec1
? The diameter of machined shafts varies around a target of $25.0$ mm because of many small independent errors that add up, and the errors are equally likely to be positive or negative. Which model suits the diameter?

1. Exponential
2. Gamma
3. Lognormal
4. Normal
5. Weibull with $\beta = 1$

**Correct:** 4

**Solution:**
**Step:** Many small independent additive errors give a bell shape that is symmetric about the target, which is the normal model, with the mean at $25.0$ mm.
**Step:** The exponential model, which is Weibull with $\beta = 1$, is skewed to the right and has its highest density at $0$. The gamma model is skewed too, as it is a sum of exponential waits.
**Step:** The lognormal model suits multiplicative effects, which would make the diameter skewed to the right, while here the errors are symmetric. So the normal model is correct.
**Step:** One caution: a diameter is positive, but with a small spread compared to $25$ the normal model puts almost no probability below $0$.

---

:: id=choosing-a-distribution-08 kp=choosing-a-distribution d=3 section=choosing-a-distribution-sec1
? Consider these statements about the continuous models.

I. A Weibull distribution with $\beta = 1$ is an exponential distribution.
II. A gamma distribution with shape $1$ is an exponential distribution.
III. A lognormal variable can take negative values.

Which statements are true?

1. I only
2. II only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Statement I is true. With $\beta = 1$ the Weibull density is $\frac1\delta e^{-x/\delta}$, the exponential density with rate $1/\delta$.
**Step:** Statement II is true. The gamma density with shape $1$ is $\lambda e^{-\lambda x}$, since $\Gamma(1) = 1$, and that is the exponential density.
**Step:** Statement III is false. A lognormal variable is $e^{W}$, and $e^{w}$ is positive for every $w$, so the variable is always positive.
**Step:** So only I and II are true. This is a useful check when choosing a model: the exponential is the special case of both the Weibull and the gamma families.

---

:: id=choosing-a-distribution-09 kp=choosing-a-distribution d=1 section=choosing-a-distribution-sec2
? The lifetime $X$ in hours of a lamp is exponential with a mean of $50$ hours. Find $P(X > 100)$. Round to 4 decimal places.

**Answer:** 0.1353
**Tolerance:** 0.0005

**Solution:**
**Step:** For an exponential variable the rate is $\lambda = 1/\text{mean} = 1/50 = 0.02$ per hour, and the survival probability is $P(X > x) = e^{-\lambda x}$.
**Step:** $P(X > 100) = e^{-0.02\times100} = e^{-2}$.
**Step:** $e^{-2} \approx 0.1353$. Check: $100$ hours is twice the mean, and the survival probability at twice the mean is $e^{-2}$ for every exponential.

---

:: id=choosing-a-distribution-10 kp=choosing-a-distribution d=2 section=choosing-a-distribution-sec2
? A packet's delay $X$ in milliseconds is uniform on $(0, 20)$. Find $P(5 < X < 8)$. Round to 4 decimal places.

**Answer:** 0.15
**Tolerance:** 0.0005

**Solution:**
**Step:** For a uniform variable on $(a, b)$ the probability of an interval is its length divided by the total length $b - a$. Here the total length is $20 - 0 = 20$.
**Step:** The interval from $5$ to $8$ has length $8 - 5 = 3$.
**Step:** $P(5 < X < 8) = 3/20 = 0.15$. Check: the interval covers $15\%$ of the range, so the probability is $0.15$.

---

:: id=choosing-a-distribution-11 kp=choosing-a-distribution d=2 section=choosing-a-distribution-sec2
? The strength $X$ in MPa of a cable is normal with mean $100$ and standard deviation $15$. Find $P(X > 115)$, using $\Phi(1) = 0.8413$. Round to 4 decimal places.

**Answer:** 0.1587
**Tolerance:** 0.001

**Solution:**
**Step:** For a normal variable standardize with $z = (x - \mu)/\sigma$. Here $z = (115 - 100)/15 = 1$.
**Step:** The upper tail is $P(X > 115) = 1 - \Phi(1)$.
**Step:** $1 - 0.8413 = 0.1587$. Check: $115$ is one standard deviation above the mean, and about $16\%$ of a normal distribution lies there.

---

:: id=choosing-a-distribution-12 kp=choosing-a-distribution d=2 section=choosing-a-distribution-sec2
? The lifetime $X$ in hours of a bearing is Weibull with $\beta = 2$ and $\delta = 1000$. Find the probability that it fails within $500$ hours. Round to 4 decimal places.

**Answer:** 0.2212
**Tolerance:** 0.0005

**Solution:**
**Step:** For a Weibull lifetime $P(X \le x) = 1 - e^{-(x/\delta)^\beta}$, where $\delta$ is the scale and $\beta$ the shape. Failing within $500$ hours is $X \le 500$.
**Step:** The ratio is $x/\delta = 500/1000 = 0.5$, and $0.5^2 = 0.25$.
**Step:** $P(X \le 500) = 1 - e^{-0.25} \approx 1 - 0.7788 = 0.2212$.

---

:: id=choosing-a-distribution-13 kp=choosing-a-distribution d=3 section=choosing-a-distribution-sec2
? Calls reach a help desk at random at a rate of $0.5$ per minute. Let $T$ be the time in minutes until the 3rd call. Find $E[T]$.

**Answer:** 6

**Solution:**
**Step:** The wait for the 3rd event of a random stream with rate $\lambda$ is gamma with shape $r = 3$ and rate $\lambda = 0.5$.
**Step:** The mean of a gamma variable is $E[T] = r/\lambda$.
**Step:** $E[T] = 3/0.5 = 6$ minutes.
**Step:** Check: each call takes $1/\lambda = 2$ minutes on average, and three of them take $3\times2 = 6$ minutes.

---

:: id=choosing-a-distribution-14 kp=choosing-a-distribution d=3 section=choosing-a-distribution-sec2
? The fraction $X$ of a coating that has cured has a beta distribution with $\alpha = 2$ and $\beta = 1$. Find $P(X \le 0.5)$. Round to 4 decimal places.

**Answer:** 0.25

**Solution:**
**Step:** For a beta distribution with $\beta = 1$ the constant is $\Gamma(\alpha + 1)/(\Gamma(\alpha)\Gamma(1)) = \alpha$, so $f(x) = \alpha x^{\alpha - 1}$, and the cdf is $P(X \le x) = x^{\alpha}$.
**Step:** Here $\alpha = 2$, so $f(x) = 2x$ and $P(X \le x) = x^2$.
**Step:** $P(X \le 0.5) = 0.5^2 = 0.25$.
**Step:** Check: the density rises toward $1$, so less than half the range's share, $0.5$, lies below $0.5$, and $0.25$ fits.

---

:: id=choosing-a-distribution-15 kp=choosing-a-distribution d=3 section=choosing-a-distribution-sec2
? The size $X$ of a defect is lognormal with $\theta = 2$ and $\omega = 0.5$. Find $P(X > 12.18)$, using $\ln 12.18 \approx 2.5$ and $\Phi(1) = 0.8413$. Round to 4 decimal places.

**Answer:** 0.1587
**Tolerance:** 0.001

**Solution:**
**Step:** For a lognormal variable $P(X \le x) = \Phi\!\left(\frac{\ln x - \theta}{\omega}\right)$, where $\theta$ and $\omega$ are the mean and standard deviation of $\ln X$.
**Step:** With $\ln 12.18 \approx 2.5$, the standardized value is $z = \dfrac{2.5 - 2}{0.5} = 1$.
**Step:** The upper tail is $P(X > 12.18) = 1 - \Phi(1) = 1 - 0.8413 = 0.1587$.
**Step:** Check: the median is $e^{2} \approx 7.39$, and $12.18$ is above it, so a tail probability below $0.5$ is expected.

---

:: id=choosing-a-distribution-16 kp=choosing-a-distribution d=3 section=choosing-a-distribution-sec2
? The time between faults in a network is exponential with a mean of $50$ hours. Given that no fault has occurred for $40$ hours, find the probability that none occurs for another $20$ hours, that is $P(X > 60 \mid X > 40)$. Round to 4 decimal places.

**Answer:** 0.6703
**Tolerance:** 0.0005

**Solution:**
**Step:** An exponential variable is memoryless: $P(X > s + t \mid X > s) = P(X > t)$. Here $s = 40$ and $t = 20$, so the answer is $P(X > 20)$.
**Step:** The rate is $\lambda = 1/50 = 0.02$, so $P(X > 20) = e^{-0.02\times20} = e^{-0.4}$.
**Step:** $e^{-0.4} \approx 0.6703$.
**Step:** The $40$ hours already survived do not change anything. This is the same as the probability for a new part, which is what memoryless means.

---

:: id=choosing-a-distribution-17 kp=choosing-a-distribution d=3 section=choosing-a-distribution-sec2
? Faults arrive at a rate of $1$ per hour. Let $T$ be the time in hours until the 2nd fault. Find $P(T > 3)$. Round to 4 decimal places.

**Answer:** 0.1991
**Tolerance:** 0.0005

**Solution:**
**Step:** $T$ is gamma with shape $r = 2$ and rate $\lambda = 1$. The event $T > 3$ means that the 2nd fault has not yet occurred by hour $3$, so at most $1$ fault occurred in $[0, 3]$.
**Step:** The count in $[0, 3]$ is Poisson with mean $\mu = \lambda x = 1\times3 = 3$, so $P(T > 3) = P(N \le 1) = e^{-3} + 3e^{-3}$.
**Step:** $e^{-3}(1 + 3) = 4e^{-3}$, and $e^{-3} \approx 0.049787$.
**Step:** $P(T > 3) \approx 4\times0.049787 \approx 0.1991$.

---

:: id=choosing-a-distribution-18 kp=choosing-a-distribution d=3 section=choosing-a-distribution-sec3
? The lifetime $T$ in years of the VS-100 sensor is exponential with a mean of $5$ years. Find the fraction of sensors that fail within a $1$-year warranty. Round to 4 decimal places.

**Answer:** 0.1813
**Tolerance:** 0.0005

**Solution:**
**Step:** The rate is $\lambda = 1/\text{mean} = 1/5 = 0.2$ per year, and the cdf is $P(T \le w) = 1 - e^{-\lambda w}$.
**Step:** A failure within the warranty is $T \le 1$, so $P(T \le 1) = 1 - e^{-0.2}$.
**Step:** $e^{-0.2} \approx 0.8187$, so $P(T \le 1) \approx 1 - 0.8187 = 0.1813$.
**Step:** About $18\%$ of the sensors would fail under warranty, which is high for a one-year warranty. Check: a mean of $5$ years and a $1$-year window gives a fraction near $1/5$, and $0.18$ agrees.

---

:: id=choosing-a-distribution-19 kp=choosing-a-distribution d=3 section=choosing-a-distribution-sec3
? The VS-100 lifetime $T$ in years is instead modeled as Weibull with $\beta = 2$ and $\delta = 5$. Find the fraction that fail within a $1$-year warranty. Round to 4 decimal places.

**Answer:** 0.0392
**Tolerance:** 0.0005

**Solution:**
**Step:** For a Weibull lifetime $P(T \le w) = 1 - e^{-(w/\delta)^\beta}$ with scale $\delta = 5$ and shape $\beta = 2$.
**Step:** For $w = 1$: $w/\delta = 0.2$ and $0.2^2 = 0.04$.
**Step:** $P(T \le 1) = 1 - e^{-0.04} \approx 1 - 0.9608 = 0.0392$.
**Step:** The wear-out shape $\beta = 2$ makes early failures rare, so the fraction is much smaller than the $0.1813$ of the exponential model with a similar scale.

---

:: id=choosing-a-distribution-20 kp=choosing-a-distribution d=4 section=choosing-a-distribution-sec3
? The VS-100 lifetime $T$ in years is Weibull with $\beta = 2$ and $\delta = 5$. Find the warranty length $w$ in years so that exactly $2\%$ of sensors fail within it. Round to 3 decimal places.

**Answer:** 0.711
**Tolerance:** 0.005

**Solution:**
**Step:** We need $P(T \le w) = 0.02$. The Weibull cdf is $1 - e^{-(w/\delta)^\beta}$, so $1 - e^{-(w/5)^2} = 0.02$, which gives $e^{-(w/5)^2} = 0.98$.
**Step:** Take the natural log of both sides: $-(w/5)^2 = \ln 0.98 \approx -0.020203$, so $(w/5)^2 = 0.020203$.
**Step:** Take the square root: $w/5 = \sqrt{0.020203} \approx 0.14214$.
**Step:** Multiply by $5$: $w \approx 0.711$ years, about $8.5$ months.
**Step:** Check: with $w = 0.711$, $(0.711/5)^2 \approx 0.0202$ and $1 - e^{-0.0202} \approx 0.02$.

---

:: id=choosing-a-distribution-21 kp=choosing-a-distribution d=4 section=choosing-a-distribution-sec3
? The VS-100 lifetime $T$ in years is Weibull with $\beta = 2$ and $\delta = 5$. Given $\Gamma(1.5) \approx 0.8862$, find the mean lifetime. Round to 3 decimal places.

**Answer:** 4.431
**Tolerance:** 0.005

**Solution:**
**Step:** The Weibull mean is $E[T] = \delta\,\Gamma(1 + 1/\beta)$. With $\beta = 2$ the argument is $1 + 1/2 = 1.5$.
**Step:** The given value is $\Gamma(1.5) \approx 0.8862$, so $E[T] = 5\times0.8862$.
**Step:** Multiply: $E[T] = 4.431$ years, a little under the scale of $5$ years.
**Step:** Check: the mean is a little below the scale $\delta = 5$, as for a Weibull with $\beta = 2$.

---

:: id=choosing-a-distribution-22 kp=choosing-a-distribution d=4 section=choosing-a-distribution-sec3
? Two models for the VS-100 lifetime have the same mean of $4.431$ years. Model A is Weibull with $\beta = 2$ and $\delta = 5$, which gives $0.0392$ failing within a $1$-year warranty. Model B is exponential, with a $1$-year failure fraction of $1 - e^{-1/4.431}$. Which statement is correct?

1. Model B gives the smaller fraction, about $0.0392$ against $0.2020$.
2. The two models give the same fraction, because they have the same mean.
3. Model A gives the smaller fraction, since it has no early failures that the exponential has.
4. Model A gives the smaller fraction, since its variance is larger.
5. Model B gives the smaller fraction, since the exponential has a constant risk.

**Correct:** 3

**Solution:**
**Step:** Compute Model B: $1/4.431 \approx 0.2257$, so the failure fraction is $1 - e^{-0.2257} \approx 1 - 0.7980 = 0.2020$. Model A gives $0.0392$, so Model A is smaller.
**Step:** The mean alone does not fix the fraction, because the two models spread their failures differently. The exponential has a constant risk, so it has many early failures. The Weibull with $\beta = 2$ has a rising risk and very few failures when the part is new.
**Step:** So the correct reading is that Model A gives the smaller fraction because it has no early failures. A model chosen to match the mean can still misjudge a warranty badly, so the shape matters.
**Step:** The first statement swaps the models, the second ignores the shape, and the fourth and fifth give wrong reasons: Model B's constant risk is why its fraction is larger, not smaller.

---

:: id=choosing-a-distribution-23 kp=choosing-a-distribution d=4 section=choosing-a-distribution-sec3
? A different model describes the VS-100 as the time until the 2nd of two independent wear events, gamma with shape $2$ and rate $0.5$ per year. Find the fraction that fail within a $1$-year warranty. Round to 4 decimal places.

**Answer:** 0.0902
**Tolerance:** 0.0005

**Solution:**
**Step:** $T$ is gamma with shape $r = 2$ and rate $\lambda = 0.5$. The event $T > 1$ means fewer than $2$ events happened in $[0, 1]$, so $N \le 1$, where $N$ is Poisson with mean $\mu = \lambda\times1 = 0.5$.
**Step:** $P(T > 1) = P(N \le 1) = e^{-0.5}(1 + 0.5) = 1.5e^{-0.5}$.
**Step:** $e^{-0.5} \approx 0.60653$, so $P(T > 1) \approx 1.5\times0.60653 = 0.9098$.
**Step:** The failure fraction is the complement: $P(T \le 1) = 1 - 0.9098 = 0.0902$.
**Step:** Check: the mean is $r/\lambda = 4$ years, and a $1$-year window is a quarter of that, so a failure fraction of about $9\%$ is plausible.

---

:: id=choosing-a-distribution-24 kp=choosing-a-distribution d=4 section=choosing-a-distribution-sec3
? The VS-100 fatigue life $T$ in years is lognormal with $\theta = 1.5$ and $\omega = 0.5$. Find the fraction that fail within a $1$-year warranty, $P(T \le 1)$, using $\Phi(-3) = 0.0013$. Round to 4 decimal places.

**Answer:** 0.0013
**Tolerance:** 0.001

**Solution:**
**Step:** For a lognormal lifetime $P(T \le x) = \Phi\!\left(\frac{\ln x - \theta}{\omega}\right)$, with $\theta$ and $\omega$ the mean and standard deviation of $\ln T$.
**Step:** The value is $x = 1$, whose log is $\ln 1 = 0$. So $z = \dfrac{0 - 1.5}{0.5} = -3$.
**Step:** $P(T \le 1) = \Phi(-3) \approx 0.0013$, using the given value.
**Step:** So only about $0.13\%$ of the sensors fail within the warranty. Check: the median is $e^{1.5} \approx 4.5$ years, and a failure within $1$ year is three standard deviations of the log below the median, which is very rare.

---

:: id=choosing-a-distribution-25 kp=choosing-a-distribution d=5 section=choosing-a-distribution-sec3
? The VS-100 lifetime $T$ in years is exponential with a mean of $5$ years. The company sells $500$ sensors and wants the expected number of warranty failures to be at most $25$. Find the longest warranty length $w$ in years that meets this. Round to 4 decimal places.

**Answer:** 0.2565
**Tolerance:** 0.002

**Solution:**
**Step:** Each sensor fails within the warranty with the same probability $p = P(T \le w)$, so the expected number of failures among $500$ sensors is $500p$.
**Step:** Require $500p \le 25$, so the largest allowed probability is $p = 25/500 = 0.05$.
**Step:** The rate is $\lambda = 1/5 = 0.2$, so $P(T \le w) = 1 - e^{-0.2w} = 0.05$, which gives $e^{-0.2w} = 0.95$.
**Step:** Take the natural log: $-0.2w = \ln 0.95 \approx -0.051293$, so $w = 0.051293/0.2 \approx 0.2565$ years.
**Step:** Check: $0.2565$ years is about $3.1$ months, and $1 - e^{-0.2\times0.2565} \approx 0.05$. A longer warranty would push the expected failures above $25$.
