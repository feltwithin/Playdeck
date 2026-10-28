:: id=gamma-distribution-01 kp=gamma-distribution d=1 section=gamma-distribution-sec1
? Let $X \sim \Gamma(2, 5)$. Write $P(X < 3) = c\displaystyle\int_0^3 x^k e^{-mx}\,dx$ and find $c$.

**Answer:** 25

**Solution:**
**Step:** The density of $X \sim \Gamma(\alpha, \lambda)$ is $f(x) = \dfrac{\lambda^\alpha}{\Gamma(\alpha)}x^{\alpha-1}e^{-\lambda x}$ for $x > 0$. The constant in front of the integral is $c = \dfrac{\lambda^\alpha}{\Gamma(\alpha)}$.
**Step:** Here $\alpha = 2$ and $\lambda = 5$, so $\lambda^\alpha = 25$. Also $\Gamma(2) = 1! = 1$.
**Step:** So $c = \dfrac{25}{1} = 25$, and $P(X<3) = 25\displaystyle\int_0^3 x\,e^{-5x}\,dx$.

---

:: id=gamma-distribution-02 kp=gamma-distribution d=1 section=gamma-distribution-sec1
? Let $X \sim \Gamma(3, 1)$. Write $P(X < 4) = c\displaystyle\int_0^4 x^k e^{-mx}\,dx$ and find $c$. Give an exact fraction.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** For a gamma variable the constant is $c = \dfrac{\lambda^\alpha}{\Gamma(\alpha)}$, the rate to the power $\alpha$ divided by $\Gamma(\alpha)$.
**Step:** With $\alpha = 3$ and $\lambda = 1$, $\lambda^\alpha = 1$ and $\Gamma(3) = 2! = 2$.
**Step:** So $c = \tfrac12$. The integrand is $x^2e^{-x}$, and $\tfrac12\int_0^4 x^2e^{-x}\,dx$ is the probability.

---

:: id=gamma-distribution-03 kp=gamma-distribution d=2 section=gamma-distribution-sec1
? Let $X \sim \Gamma(3, 6)$. Write $P(X < 1) = c\displaystyle\int_0^1 x^k e^{-mx}\,dx$ and find $c$.

**Answer:** 108

**Solution:**
**Step:** The gamma density has constant $c = \dfrac{\lambda^\alpha}{\Gamma(\alpha)}$, where $\alpha$ is the shape and $\lambda$ the rate.
**Step:** Read $\alpha = 3$ and $\lambda = 6$. Then $\lambda^\alpha = 6^3 = 216$ and $\Gamma(3) = 2! = 2$.
**Step:** So $c = \dfrac{216}{2} = 108$. The integrand is $x^2e^{-6x}$, since the power of $x$ is $\alpha - 1 = 2$.

---

:: id=gamma-distribution-04 kp=gamma-distribution d=2 section=gamma-distribution-sec1
? Let $X \sim \Gamma(5, 3)$. Write $P(X < 2) = c\displaystyle\int_0^2 x^k e^{-mx}\,dx$ and find $c$. Give an exact fraction.

**Answer:** \frac{81}{8}

**Solution:**
**Step:** The constant in front of the integral is $c = \dfrac{\lambda^\alpha}{\Gamma(\alpha)}$, from the gamma density.
**Step:** With $\alpha = 5$ and $\lambda = 3$: $\lambda^\alpha = 3^5 = 243$ and $\Gamma(5) = 4! = 24$.
**Step:** $c = \dfrac{243}{24}$. Divide the top and bottom by $3$: $c = \dfrac{81}{8}$.

---

:: id=gamma-distribution-05 kp=gamma-distribution d=3 section=gamma-distribution-sec1
? Let $X \sim \Gamma\left(\tfrac52, 2\right)$. Write $P(X < 3) = c\displaystyle\int_0^3 x^k e^{-mx}\,dx$ and find $c$. Round to 4 decimal places.

**Answer:** 4.2554
**Tolerance:** 0.0005

**Solution:**
**Step:** The constant is $c = \dfrac{\lambda^\alpha}{\Gamma(\alpha)}$. Now $\alpha = \tfrac52$ is not a whole number, so $\Gamma(\alpha)$ comes from the half-integer rule.
**Step:** $\Gamma\left(\tfrac52\right) = \tfrac32\cdot\tfrac12\sqrt\pi = \tfrac34\sqrt\pi \approx 1.3293$.
**Step:** The numerator is $\lambda^\alpha = 2^{5/2} = 4\sqrt2 \approx 5.6569$.
**Step:** $c \approx \dfrac{5.6569}{1.3293} \approx 4.2554$. Check: the integrand is $x^{3/2}e^{-2x}$, and the constant is of moderate size, as expected for a rate of $2$.

---

:: id=gamma-distribution-06 kp=gamma-distribution d=3 section=gamma-distribution-sec1
? Let $X \sim \Gamma\left(\tfrac72, 1\right)$. Write $P(X > 2) = c\displaystyle\int_2^\infty x^k e^{-mx}\,dx$ and find $c$. Round to 4 decimal places.

**Answer:** 0.3009
**Tolerance:** 0.0005

**Solution:**
**Step:** The gamma density has constant $c = \dfrac{\lambda^\alpha}{\Gamma(\alpha)}$. The event $X > 2$ only changes the limits of the integral, not the constant.
**Step:** With $\lambda = 1$, $\lambda^\alpha = 1$, so $c = \dfrac{1}{\Gamma(7/2)}$.
**Step:** From the half-integer rule, $\Gamma\left(\tfrac72\right) = \tfrac{15}{8}\sqrt\pi \approx 3.3234$.
**Step:** $c = \dfrac{1}{3.3234} \approx 0.3009$. Check: this is a probability density's normalising constant, and the integral $\int_0^\infty x^{5/2}e^{-x}\,dx$ is $3.3234$, so $c$ must be its reciprocal.

---

:: id=gamma-distribution-07 kp=gamma-distribution d=3 section=gamma-distribution-sec1
? Let $X \sim \Gamma\left(\tfrac32, 2\right)$. Write $P(X > 1) = c\displaystyle\int_1^\infty x^k e^{-mx}\,dx$ and find $c$. Round to 4 decimal places.

**Answer:** 3.1915
**Tolerance:** 0.0005

**Solution:**
**Step:** The constant is $c = \dfrac{\lambda^\alpha}{\Gamma(\alpha)}$ with $\alpha = \tfrac32$ and $\lambda = 2$.
**Step:** $\lambda^\alpha = 2^{3/2} = 2\sqrt2 \approx 2.8284$, and $\Gamma\left(\tfrac32\right) = \tfrac12\sqrt\pi \approx 0.8862$.
**Step:** $c \approx \dfrac{2.8284}{0.8862} \approx 3.1915$. Exactly, $c = \dfrac{4\sqrt2}{\sqrt\pi}$.
**Step:** Check: the integrand is $x^{1/2}e^{-2x}$ on $[1,\infty)$, a small integral, so a constant above $3$ is plausible.

---

:: id=gamma-distribution-08 kp=gamma-distribution d=3 section=gamma-distribution-sec1
? A random variable has density $f(x) = \dfrac{1}{96}\,x^3e^{-x/2}$ for $x > 0$, which is a gamma density. Find its rate $\lambda$. Give an exact fraction.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** A gamma density has the form $\dfrac{\lambda^\alpha}{\Gamma(\alpha)}x^{\alpha-1}e^{-\lambda x}$. The rate $\lambda$ is the number multiplying $-x$ in the exponent, and $\alpha - 1$ is the power of $x$.
**Step:** The exponent is $-\tfrac{x}{2} = -\tfrac12\,x$, so $\lambda = \tfrac12$. The power of $x$ is $3$, so $\alpha = 4$.
**Step:** Check the constant: $\dfrac{(1/2)^4}{\Gamma(4)} = \dfrac{1/16}{6} = \dfrac1{96}$, which matches the given constant.
**Step:** So $\lambda = \tfrac12$. The shape and rate are both confirmed by the constant, which is the best way to avoid mixing them up.

---

:: id=gamma-distribution-09 kp=gamma-distribution d=4 section=gamma-distribution-sec1
? Let $X \sim \Gamma(\alpha, 2)$ for a whole number $\alpha$, and $P(X < 1) = \dfrac83\displaystyle\int_0^1 x^k e^{-2x}\,dx$. Find $\alpha$.

**Answer:** 4

**Solution:**
**Step:** The constant in front of the integral is $\dfrac{\lambda^\alpha}{\Gamma(\alpha)}$, which with $\lambda = 2$ and whole $\alpha$ is $\dfrac{2^\alpha}{(\alpha-1)!}$. We need the whole number $\alpha$ that makes it equal $\tfrac83$.
**Step:** Try small values. $\alpha = 3$ gives $\tfrac{8}{2} = 4$. $\alpha = 4$ gives $\tfrac{16}{6} = \tfrac83$. $\alpha = 5$ gives $\tfrac{32}{24} = \tfrac43$.
**Step:** Only $\alpha = 4$ matches, so $\alpha = 4$. The power of $x$ is then $k = 3$.
**Step:** Check: the factorial grows faster than $2^\alpha$ for larger $\alpha$, so the constant falls after $\alpha = 3$, and there is only one match.

---

:: id=gamma-distribution-10 kp=gamma-distribution d=1 section=gamma-distribution-sec2
? Given $X \sim \Gamma(9, 3)$, find $E[X]$.

**Answer:** 3

**Solution:**
**Step:** For $X \sim \Gamma(\alpha, \lambda)$ the mean is $E[X] = \dfrac\alpha\lambda$, the shape divided by the rate.
**Step:** Here $\alpha = 9$ and $\lambda = 3$, so $E[X] = \dfrac93 = 3$.
**Step:** Check: one event takes $\tfrac13$ on average, so nine events take $9\times\tfrac13 = 3$.

---

:: id=gamma-distribution-11 kp=gamma-distribution d=1 section=gamma-distribution-sec2
? Given $X \sim \Gamma(8, 2)$, find $\operatorname{Var}[X]$.

**Answer:** 2

**Solution:**
**Step:** The variance of $X \sim \Gamma(\alpha, \lambda)$ is $\operatorname{Var}[X] = \dfrac{\alpha}{\lambda^2}$. Note that the rate is squared.
**Step:** With $\alpha = 8$ and $\lambda = 2$, $\operatorname{Var}[X] = \dfrac{8}{2^2} = \dfrac84 = 2$.
**Step:** Check: with $\alpha = 1$ the formula would give the exponential variance $\tfrac1{\lambda^2}$, and eight such independent waits add their variances, $8\times\tfrac14 = 2$.

---

:: id=gamma-distribution-12 kp=gamma-distribution d=2 section=gamma-distribution-sec2
? Given $X \sim \Gamma\left(3, \tfrac14\right)$, find $\operatorname{Var}[X]$.

**Answer:** 48

**Solution:**
**Step:** The variance of a gamma variable is $\dfrac{\alpha}{\lambda^2}$.
**Step:** Here $\alpha = 3$ and $\lambda = \tfrac14$, so $\lambda^2 = \tfrac1{16}$.
**Step:** Dividing by a fraction multiplies by its reciprocal: $\operatorname{Var}[X] = 3\div\tfrac1{16} = 3\times16 = 48$.
**Step:** Check: the mean is $\tfrac{3}{1/4} = 12$, so a variance of $48$ (standard deviation about $6.9$) is plausible for a wait of that size.

---

:: id=gamma-distribution-13 kp=gamma-distribution d=2 section=gamma-distribution-sec2
? Given $X \sim \Gamma(8, 2)$, find the standard deviation $\operatorname{SD}[X]$. Give an exact value.

**Answer:** \sqrt{2}

**Solution:**
**Step:** The standard deviation is the square root of the variance, and the variance of $\Gamma(\alpha, \lambda)$ is $\dfrac\alpha{\lambda^2}$.
**Step:** $\operatorname{Var}[X] = \dfrac{8}{2^2} = 2$.
**Step:** So $\operatorname{SD}[X] = \sqrt{2} \approx 1.414$. Check: this is smaller than the mean $\tfrac82 = 4$, as expected when the shape is large.

---

:: id=gamma-distribution-14 kp=gamma-distribution d=2 section=gamma-distribution-sec2
? Buses arrive at a stop at an average rate of $4$ per hour, independently. Let $X$ be the time in hours until the $10$th bus arrives. Find the expected time until the $10$th bus, in **minutes**.

**Answer:** 150

**Solution:**
**Step:** The wait for the $10$th event of a steady stream is gamma with $\alpha = 10$. The rate is $4$ per hour and $X$ is in hours, so $X \sim \Gamma(10, 4)$.
**Step:** The mean is $E[X] = \dfrac\alpha\lambda = \dfrac{10}{4} = 2.5$ hours.
**Step:** Convert hours to minutes at the end: $2.5\times60 = 150$ minutes.
**Step:** Check: one bus takes $15$ minutes on average, and ten buses take $10\times15 = 150$ minutes.

---

:: id=gamma-distribution-15 kp=gamma-distribution d=3 section=gamma-distribution-sec2
? A machine fails at an average rate of $0.5$ failures per month, independently. Let $X$ be the time in months until its $3$rd failure. Find $\operatorname{Var}[X]$.

**Answer:** 12

**Solution:**
**Step:** The wait for the $3$rd event is gamma with shape $\alpha = 3$. The rate is $\lambda = 0.5$ per month, so $X \sim \Gamma(3, 0.5)$ with $X$ in months.
**Step:** The variance formula is $\operatorname{Var}[X] = \dfrac\alpha{\lambda^2}$.
**Step:** Substitute: $\operatorname{Var}[X] = \dfrac{3}{0.5^2} = \dfrac{3}{0.25} = 12$, in months squared.
**Step:** Check: the mean is $\tfrac3{0.5} = 6$ months and the standard deviation is $\sqrt{12} \approx 3.46$ months, which is a spread of the same order as the mean.

---

:: id=gamma-distribution-16 kp=gamma-distribution d=3 section=gamma-distribution-sec2
? A gamma random variable has shape $\alpha = 3$ and mean $E[X] = 6$. Find its rate $\lambda$. Give an exact fraction.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** The mean of $\Gamma(\alpha, \lambda)$ is $E[X] = \dfrac\alpha\lambda$. Here we know $E[X]$ and $\alpha$ and must find $\lambda$, so we rearrange the formula.
**Step:** From $\dfrac\alpha\lambda = 6$ we get $\lambda = \dfrac\alpha6$. With $\alpha = 3$, $\lambda = \dfrac36 = \dfrac12$.
**Step:** Check: $\Gamma\left(3, \tfrac12\right)$ has mean $\dfrac{3}{1/2} = 6$.
**Step:** The trap is to compute $\alpha\cdot E[X] = 18$. The rate is small when the mean wait is long.

---

:: id=gamma-distribution-17 kp=gamma-distribution d=4 section=gamma-distribution-sec2
? The service times of $8$ customers are independent and each is exponential with rate $\dfrac1{15}$ per second. Their total time $X$ is gamma-distributed. Find $\operatorname{Var}[X]$, in seconds squared.

**Answer:** 1800

**Solution:**
**Step:** A sum of $\alpha$ independent $\text{Exp}(\lambda)$ waits is $\Gamma(\alpha, \lambda)$. So the total of $8$ exponential times with rate $\tfrac1{15}$ is $X \sim \Gamma\left(8, \tfrac1{15}\right)$.
**Step:** The variance is $\dfrac\alpha{\lambda^2}$. Here $\lambda^2 = \tfrac1{225}$.
**Step:** $\operatorname{Var}[X] = 8\times225 = 1800$ seconds squared.
**Step:** Check by adding variances: one exponential has variance $\tfrac1{\lambda^2} = 225$, and eight independent ones add to $8\times225 = 1800$.

---

:: id=gamma-distribution-18 kp=gamma-distribution d=4 section=gamma-distribution-sec2
? A gamma random variable has mean $E[X] = 10$ and variance $\operatorname{Var}[X] = 20$. Find its rate $\lambda$. Give an exact fraction.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** The two formulas are $E[X] = \dfrac\alpha\lambda$ and $\operatorname{Var}[X] = \dfrac\alpha{\lambda^2}$. They share $\alpha$ and $\lambda$, and we need to eliminate $\alpha$.
**Step:** Divide the mean by the variance. The $\alpha$ cancels: $\dfrac{E[X]}{\operatorname{Var}[X]} = \dfrac{\alpha/\lambda}{\alpha/\lambda^2} = \lambda$.
**Step:** So $\lambda = \dfrac{10}{20} = \dfrac12$.
**Step:** Check: then $\alpha = E[X]\cdot\lambda = 10\cdot\tfrac12 = 5$, and $\Gamma\left(5, \tfrac12\right)$ has variance $\tfrac{5}{1/4} = 20$. It matches.

---

:: id=gamma-distribution-19 kp=gamma-distribution d=4 section=gamma-distribution-sec2
? A gamma random variable has mean $E[X] = 12$ and standard deviation $\operatorname{SD}[X] = 6$. Find its shape $\alpha$.

**Answer:** 4

**Solution:**
**Step:** From the formulas $E[X] = \dfrac\alpha\lambda$ and $\operatorname{Var}[X] = \dfrac\alpha{\lambda^2}$, the ratio $\dfrac{E[X]^2}{\operatorname{Var}[X]} = \dfrac{\alpha^2/\lambda^2}{\alpha/\lambda^2} = \alpha$. So the shape is the squared mean over the variance.
**Step:** The question gives the standard deviation, so first square it: $\operatorname{Var}[X] = 6^2 = 36$.
**Step:** $\alpha = \dfrac{12^2}{36} = \dfrac{144}{36} = 4$.
**Step:** Check: then $\lambda = \dfrac{\alpha}{E[X]} = \tfrac13$, and the variance is $\dfrac{4}{1/9} = 36$, which matches the given standard deviation.

---

:: id=gamma-distribution-20 kp=gamma-distribution d=2 section=gamma-distribution-sec3
? A web server receives $4$ requests per second on average, independently. Find the probability that the $3$rd request arrives within the first half second. Round to 4 decimal places. You may use $\displaystyle\int_0^{0.5}x^2e^{-4x}\,dx \approx 0.010\,104$.

**Answer:** 0.3233
**Tolerance:** 0.0005

**Solution:**
**Step:** The wait for the $3$rd event of a steady stream is gamma with $\alpha = 3$. With $4$ requests per second and $X$ in seconds, $\lambda = 4$, so $X \sim \Gamma(3, 4)$. We want $P(X < 0.5)$.
**Step:** The density is $\dfrac{4^3}{\Gamma(3)}x^2e^{-4x}$. The constant is $\dfrac{64}{2} = 32$.
**Step:** So $P(X < 0.5) = 32\displaystyle\int_0^{0.5}x^2e^{-4x}\,dx \approx 32\times0.010\,104 = 0.3233$.
**Step:** Check: the mean wait for $3$ requests is $\tfrac34$ second, so a probability around one third for $0.5$ seconds is sensible.

---

:: id=gamma-distribution-21 kp=gamma-distribution d=2 section=gamma-distribution-sec3
? Support tickets arrive at $3$ per hour on average, independently. Find the probability that the $2$nd ticket arrives within the first hour. Round to 4 decimal places. You may use $\displaystyle\int_0^{1}x\,e^{-3x}\,dx \approx 0.088\,984$.

**Answer:** 0.8009
**Tolerance:** 0.0005

**Solution:**
**Step:** The wait for the $2$nd ticket is gamma with $\alpha = 2$. The rate is $3$ per hour and the time is in hours, so $X \sim \Gamma(2, 3)$ and we want $P(X < 1)$.
**Step:** The constant is $\dfrac{3^2}{\Gamma(2)} = \dfrac91 = 9$, so the density is $9\,x\,e^{-3x}$.
**Step:** $P(X < 1) = 9\displaystyle\int_0^1 xe^{-3x}\,dx \approx 9\times0.088\,984 = 0.8009$.
**Step:** Check: the mean wait for $2$ tickets is $\tfrac23$ hour, well inside the hour, so a high probability is expected.

---

:: id=gamma-distribution-22 kp=gamma-distribution d=3 section=gamma-distribution-sec3
? A sensor records a pulse every $4$ minutes on average, independently. Find the probability that the $3$rd pulse occurs within the first $6$ minutes. Round to 4 decimal places. You may use $\displaystyle\int_0^{6}x^2e^{-x/4}\,dx \approx 24.4676$.

**Answer:** 0.1912
**Tolerance:** 0.0005

**Solution:**
**Step:** A pulse every $4$ minutes is a rate of $\lambda = \tfrac14$ per minute. The wait for the $3$rd pulse is gamma with $\alpha = 3$, so $X \sim \Gamma\left(3, \tfrac14\right)$ in minutes. We want $P(X < 6)$.
**Step:** The constant is $\dfrac{(1/4)^3}{\Gamma(3)} = \dfrac{1/64}{2} = \dfrac1{128}$, and the integrand is $x^2e^{-x/4}$.
**Step:** $P(X < 6) = \dfrac1{128}\displaystyle\int_0^6 x^2e^{-x/4}\,dx \approx \dfrac{24.4676}{128} = 0.19115$, which rounds to $0.1912$.
**Step:** Check: the mean wait is $3\times4 = 12$ minutes, and $6$ minutes is half of it, so a small probability is right. The rate is a *rate*, $\tfrac14$, not $4$: using $4$ would model four pulses per minute.

---

:: id=gamma-distribution-23 kp=gamma-distribution d=3 section=gamma-distribution-sec3
? A call center receives $5$ calls per hour on average, independently. Find the probability that the $3$rd call arrives **more than** $2$ hours after opening. Round to 4 decimal places. You may use $\displaystyle\int_2^{\infty}x^2e^{-5x}\,dx \approx 0.000\,044\,310$.

**Answer:** 0.0028
**Tolerance:** 0.00005

**Solution:**
**Step:** The wait for the $3$rd call is gamma with $\alpha = 3$. The rate is $5$ per hour, so $X \sim \Gamma(3, 5)$ in hours, and we want $P(X > 2)$, an integral from $2$ to $\infty$.
**Step:** The constant is $\dfrac{5^3}{\Gamma(3)} = \dfrac{125}{2} = 62.5$, and the density is $62.5\,x^2e^{-5x}$.
**Step:** $P(X > 2) = 62.5\displaystyle\int_2^\infty x^2e^{-5x}\,dx \approx 62.5\times0.000\,044\,310 = 0.002\,77$, which is $0.0028$ to four decimals.
**Step:** Check: the mean wait for $3$ calls is $\tfrac35$ of an hour, so waiting more than $2$ hours is very unlikely.

---

:: id=gamma-distribution-24 kp=gamma-distribution d=4 section=gamma-distribution-sec3
? A cafe serves one customer every $2$ minutes on average, independently. Find the probability that the $4$th customer arrives within the first $10$ minutes. Round to 4 decimal places. You may use $\displaystyle\int_0^{10}x^3e^{-x/2}\,dx \approx 70.5575$.

**Answer:** 0.7350
**Tolerance:** 0.0005

**Solution:**
**Step:** The gamma rate is the number of events per unit of time. One customer every $2$ minutes is $\lambda = \tfrac12$ per minute, and the wait for the $4$th customer has $\alpha = 4$. So $X \sim \Gamma\left(4, \tfrac12\right)$ in minutes.
**Step:** We want $P(X < 10)$. The constant is $\dfrac{(1/2)^4}{\Gamma(4)} = \dfrac{1/16}{6} = \dfrac1{96}$, and the integrand is $x^3e^{-x/2}$.
**Step:** $P(X < 10) = \dfrac1{96}\displaystyle\int_0^{10}x^3e^{-x/2}\,dx \approx \dfrac{70.5575}{96} \approx 0.7350$.
**Step:** Check: the mean wait for $4$ customers is $4\times2 = 8$ minutes, so $10$ minutes is a little above the mean, and a probability a bit above one half is right.
