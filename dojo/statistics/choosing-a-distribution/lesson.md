---
topic: choosing-a-distribution
title: Choosing a continuous model
order: 320
kps:
  - key: choosing-a-distribution
    title: "Choosing a continuous model: match the situation to uniform, normal, exponential, gamma, Weibull, lognormal or beta, then set its parameters and compute a probability or a warranty length"
    prerequisites: [continuous-uniform/continuous-uniform, normal-distribution/standardizing, exponential-distribution/exponential-probabilities, exponential-distribution/exponential-memoryless, gamma-distribution/gamma-distribution, erlang-probabilities/erlang-probabilities, weibull/weibull, lognormal/lognormal, beta/beta]
---

# Lesson: full
:: id=choosing-a-distribution-lesson minutes=20 title="Choosing a continuous model"

## Read the situation, then pick the family
:: role=tutorial kp=choosing-a-distribution

You now know seven continuous models. In practice nobody tells you which one to use: you read the description of the quantity and choose. Ask these questions, in order.

- **What values can it take?** A proportion in $(0, 1)$ points to the **beta** distribution. Any real value, symmetric around a centre, points to the **normal**. Only positive values point to the families below.
- **Is every value in a range equally likely?** Then it is **uniform** on that range.
- **Is it a waiting time for events that arrive at random?** The wait for the **first** event, or a lifetime that does not age, is **exponential**. The wait for the **$r$th** event is **gamma** (Erlang for whole $r$).
- **Does the failure risk change with age?** A lifetime that wears out (risk rising) or fails early (risk falling) is **Weibull**; its shape $\beta$ decides which. With $\beta = 1$ it is exponential.
- **Is it a positive, right-skewed size made by many multiplicative effects?** Then its logarithm is normal, and it is **lognormal**.

Two links between the families help you check a choice: Weibull with $\beta = 1$ and gamma with shape $1$ are both exponential, and beta with $\alpha = \beta = 1$ is uniform on $(0, 1)$.

---

## Example: choosing the family
:: role=example kp=choosing-a-distribution id=choosing-a-distribution-sec1

For each quantity, choose the best model. (a) The fraction of a production lot that passes inspection. (b) The time until a sensor that never ages first fails. (c) The time until the 4th call reaches a help desk, when calls arrive at random.

**Step 1: (a) look at the values.** A fraction lives in $(0, 1)$, and the normal, exponential and lognormal models do not stay in that range. A model for a proportion is the **beta** distribution.

**Step 2: (b) look at the ageing.** A sensor that never ages has the same chance of failing in the next hour whether it is new or old. That is the memoryless property, so the time to first failure is **exponential**.

**Step 3: (c) look at what is counted.** The time until the 4th event of a random stream is the sum of four waits, so it is **gamma** with shape $4$, an Erlang distribution.

**Step 4: check.** Each answer matched one cue: bounded values, no ageing, the $r$th event. When two models seem possible, test the cues again: for (b), a Weibull with $\beta = 1$ would give the same answer, since that is the exponential.

---

:: role=check kp=choosing-a-distribution id=choosing-a-distribution-lesson-check-1a
? The share of a day that a router is idle, which always lies between $0$ and $1$, is best modeled by which distribution?

1. Exponential
2. Beta
3. Normal
4. Gamma
5. Lognormal

**Correct:** 2

**Solution:**
**Step:** The values lie in $(0, 1)$, so the model must live on that interval. Only the beta distribution does. The exponential, gamma and lognormal models take any positive value, and the normal takes any real value.
**Step:** So the beta distribution is the right choice. Its two shape parameters let it fit proportions that bunch near $0$, near $1$ or in the middle.

---

:: role=check kp=choosing-a-distribution id=choosing-a-distribution-lesson-check-1b
? A bearing gets more likely to fail as it wears, so the risk of failing in the next hour rises with its age. Which model suits its lifetime best?

1. Exponential
2. Uniform
3. Beta
4. Weibull with $\beta > 1$
5. Normal

**Correct:** 4

**Solution:**
**Step:** A failure risk that rises with age is wear-out, which the exponential model cannot show because its risk is constant. The Weibull shape $\beta$ controls the change: risk rises for $\beta > 1$, is constant for $\beta = 1$ and falls for $\beta < 1$.
**Step:** The uniform and beta models are on bounded ranges, and the normal model allows negative lifetimes, so the Weibull with $\beta > 1$ is the right choice.

---

## Set the parameters, then compute
:: role=tutorial kp=choosing-a-distribution

Once the family is chosen, the problem gives the information that fixes its parameters, usually a mean, a median, or a stated parameter. Convert it, then use the formulas from each lesson.

- **Exponential:** the mean is $1/\lambda$, so $\lambda = 1/\text{mean}$. Then $P(X > x) = e^{-\lambda x}$, and by the memoryless property $P(X > s + t \mid X > s) = e^{-\lambda t}$.
- **Uniform on $(a, b)$:** the probability of an interval is its length divided by $b - a$.
- **Normal:** standardize with $z = (x - \mu)/\sigma$.
- **Gamma with whole shape $r$ and rate $\lambda$:** $P(T > x)$ is the probability that a Poisson count with mean $\lambda x$ is at most $r - 1$. The mean is $r/\lambda$.
- **Weibull:** $P(X > x) = e^{-(x/\delta)^\beta}$ and the mean is $\delta\,\Gamma(1 + 1/\beta)$.
- **Lognormal:** $P(X \le x) = \Phi\!\left(\frac{\ln x - \theta}{\omega}\right)$.
- **Beta with $\beta = 1$:** $P(X \le x) = x^{\alpha}$.

---

## Example: parameters from the mean
:: role=example kp=choosing-a-distribution id=choosing-a-distribution-sec2

The time between faults in a network is exponential with a mean of $40$ hours. Find the probability that no fault occurs in the next $60$ hours, given that none has occurred in the last $30$ hours.

**Step 1: choose the model and name its parameter.** The problem states the model: exponential, with mean $40$ hours. The rate is $\lambda = 1/\text{mean} = 1/40 = 0.025$ per hour.

**Step 2: name the rule.** "None in the next $60$ hours, given none yet" is $P(X > 30 + 60 \mid X > 30)$. By the memoryless property this equals $P(X > 60)$. The $30$ hours already survived do not matter.

**Step 3: compute.** $P(X > 60) = e^{-\lambda\times60} = e^{-0.025\times60} = e^{-1.5}$.

**Step 4: evaluate.** $e^{-1.5} \approx 0.2231$.

**Step 5: check.** The mean is $40$ hours, so surviving more than $60$ hours is less likely than not, and a probability of about $0.22$ agrees.

---

:: role=check kp=choosing-a-distribution id=choosing-a-distribution-lesson-check-2a
? The lifetime $X$ in hours of a lamp is exponential with a mean of $50$ hours. Find $P(X > 100)$. Round to 4 decimal places.

**Answer:** 0.1353
**Tolerance:** 0.0005

**Solution:**
**Step:** For an exponential variable the rate is $\lambda = 1/\text{mean} = 1/50 = 0.02$, and the survival probability is $P(X > x) = e^{-\lambda x}$.
**Step:** $P(X > 100) = e^{-0.02\times100} = e^{-2} \approx 0.1353$.

---

:: role=check kp=choosing-a-distribution id=choosing-a-distribution-lesson-check-2b
? A delay $X$ in seconds is uniform on $(0, 20)$. Find $P(5 < X < 8)$. Round to 4 decimal places.

**Answer:** 0.15
**Tolerance:** 0.0005

**Solution:**
**Step:** For a uniform variable on $(a, b)$ the probability of an interval is its length divided by $b - a = 20$.
**Step:** The interval from $5$ to $8$ has length $3$, so $P(5 < X < 8) = 3/20 = 0.15$.

---

## Example: a warranty problem
:: role=example kp=choosing-a-distribution id=choosing-a-distribution-sec3

The lifetime $T$ in years of the VS-100 sensor is modeled as Weibull with shape $\beta = 2$ and scale $\delta = 5$. The company offers a $1$-year warranty. Find the fraction of sensors that fail within the warranty, and the warranty length that would cover at most $2\%$ failures.

**Step 1: name the formulas.** For a Weibull lifetime,
$$P(T > x) = e^{-(x/\delta)^\beta}, \qquad P(T \le x) = 1 - e^{-(x/\delta)^\beta}.$$

**Step 2: the failure fraction.** A failure within the warranty is $T \le 1$. We have $x/\delta = 1/5 = 0.2$ and $0.2^2 = 0.04$. So $P(T \le 1) = 1 - e^{-0.04} \approx 0.0392$, which is about $3.9\%$.

**Step 3: reverse the formula for the warranty length.** We want $w$ with $P(T \le w) = 0.02$, that is $e^{-(w/5)^2} = 0.98$. Take the natural log: $(w/5)^2 = -\ln 0.98 \approx 0.0202$.

**Step 4: solve.** $w/5 = \sqrt{0.0202} \approx 0.1421$, so $w \approx 5\times0.1421 = 0.711$ years, about $8.5$ months.

**Step 5: check.** A $1$-year warranty fails for $3.9\%$ of the sensors, which is above $2\%$, so the warranty for only $2\%$ failures must be shorter than $1$ year, and $0.711$ years is.

---

:: role=check kp=choosing-a-distribution id=choosing-a-distribution-lesson-check-3a
? The lifetime $T$ in years of a sensor is exponential with a mean of $5$ years. Find the fraction that fail within a $1$-year warranty. Round to 4 decimal places.

**Answer:** 0.1813
**Tolerance:** 0.0005

**Solution:**
**Step:** The rate is $\lambda = 1/5 = 0.2$ per year and $P(T \le w) = 1 - e^{-\lambda w}$.
**Step:** $P(T \le 1) = 1 - e^{-0.2} \approx 1 - 0.8187 = 0.1813$, about $18\%$.

---

:: role=check kp=choosing-a-distribution id=choosing-a-distribution-lesson-check-3b
? A sensor lifetime $T$ in years is Weibull with $\beta = 2$ and $\delta = 5$. Given $\Gamma(1.5) \approx 0.8862$, find its mean lifetime. Round to 3 decimal places.

**Answer:** 4.431
**Tolerance:** 0.005

**Solution:**
**Step:** The Weibull mean is $\delta\,\Gamma(1 + 1/\beta)$. Here $1 + 1/\beta = 1 + 0.5 = 1.5$.
**Step:** $E[T] = 5\times0.8862 = 4.431$ years.

---

# Lesson: recap
:: id=choosing-a-distribution-recap minutes=3 title="Recap: choosing a continuous model"

## Cues, then formulas
:: role=tutorial kp=choosing-a-distribution

Cues: values in $(0, 1)$, **beta**. Symmetric about a centre, **normal**. Equally likely over a range, **uniform**. Wait for the first event or no ageing, **exponential**. Wait for the $r$th event, **gamma**. Risk changing with age, **Weibull**. Positive and right-skewed from multiplicative effects, **lognormal**.

Then set the parameters from the given mean or median and use that family's formula. To find a warranty length, set the failure probability equal to the target and solve for the length.

Fresh example: a lifetime is exponential with mean $10$ years. The failure fraction in a $2$-year warranty is $1 - e^{-0.2} \approx 0.1813$.
