:: id=iid-normals-01 kp=iid-normals d=1 section=iid-normals-sec1
? $X_1, X_2, \dots, X_{12}$ are i.i.d. with $X_i \sim N(3,\ 2^2)$. Let $Y = X_1 + X_2 + \dots + X_{12}$. Find the mean and the variance of $Y$.

**Input:** mean:
**Answer:** 36
**Input:** variance:
**Answer:** 48

**Solution:**
**Step:** For i.i.d. $X_i \sim N(\mu, \sigma^2)$, the sum $Y = X_1 + \dots + X_n$ is normal with $E[Y] = n\mu$ and $\mathrm{Var}[Y] = n\sigma^2$. Here $n = 12$, $\mu = 3$ and $\sigma = 2$.

**Step:** The mean is $n\mu = 12 \times 3 = 36$.

**Step:** The variance uses the *variance* of one variable, $\sigma^2 = 2^2 = 4$, so $n\sigma^2 = 12 \times 4 = 48$. Hence $Y \sim N(36,\ 48)$.

---

:: id=iid-normals-02 kp=iid-normals d=1 section=iid-normals-sec1
? $X_1, X_2, \dots, X_{25}$ are i.i.d. with $X_i \sim N(-2,\ 3^2)$. Let $Y = X_1 + X_2 + \dots + X_{25}$. Find the mean and the variance of $Y$.

**Input:** mean:
**Answer:** -50
**Input:** variance:
**Answer:** 225

**Solution:**
**Step:** The sum of $n$ i.i.d. $N(\mu, \sigma^2)$ variables is $N(n\mu,\ n\sigma^2)$. Here $n = 25$, $\mu = -2$ and $\sigma = 3$.

**Step:** The mean is $n\mu = 25 \times (-2) = -50$. A negative mean is just a number to multiply, and it stays negative.

**Step:** The variance is $n\sigma^2 = 25 \times 3^2 = 25 \times 9 = 225$. A variance is never negative, whatever the mean is. So $Y \sim N(-50,\ 225)$.

---

:: id=iid-normals-03 kp=iid-normals d=1 section=iid-normals-sec1
? $X_1, X_2, \dots, X_{10}$ are i.i.d. with $X_i \sim N(5,\ 7)$, where the second number is the variance. Let $Y = X_1 + X_2 + \dots + X_{10}$. Find the mean and the variance of $Y$.

**Input:** mean:
**Answer:** 50
**Input:** variance:
**Answer:** 70

**Solution:**
**Step:** The sum of $n$ i.i.d. $N(\mu, \sigma^2)$ variables is $N(n\mu,\ n\sigma^2)$. Here $n = 10$ and $\mu = 5$.

**Step:** This time the second parameter is already the variance, $\sigma^2 = 7$, so there is nothing to square.

**Step:** The mean is $10 \times 5 = 50$ and the variance is $10 \times 7 = 70$, so $Y \sim N(50,\ 70)$.

---

:: id=iid-normals-04 kp=iid-normals d=2 section=iid-normals-sec1
? A student has $8$ independent tasks to finish. The time for each task, in minutes, is $N(15,\ 4^2)$. Let $Y$ be the total time for all $8$ tasks. Find the mean and the variance of $Y$.

**Input:** mean:
**Answer:** 120
**Input:** variance:
**Answer:** 128

**Solution:**
**Step:** The task times are i.i.d. normal, so the total is $Y \sim N(n\mu,\ n\sigma^2)$. Reading the problem: $n = 8$, $\mu = 15$ minutes and $\sigma = 4$ minutes.

**Step:** The mean total time is $8 \times 15 = 120$ minutes.

**Step:** The variance of one task time is $4^2 = 16$, so the variance of the total is $8 \times 16 = 128$ (in minutes squared). The total time is $Y \sim N(120,\ 128)$.

---

:: id=iid-normals-05 kp=iid-normals d=2 section=iid-normals-sec1
? $X_1, X_2, \dots, X_{36}$ are i.i.d. with $X_i \sim N(9,\ 4)$, where the second number is the variance. Let $Y = X_1 + X_2 + \dots + X_{36}$. Find the standard deviation of $Y$.

**Answer:** 12

**Solution:**
**Step:** For i.i.d. $N(\mu, \sigma^2)$ variables, $\mathrm{Var}[Y] = n\sigma^2$, and the standard deviation is the square root of the variance, $\sigma\sqrt n$. Here $n = 36$ and $\sigma^2 = 4$.

**Step:** The variance of the sum is $36 \times 4 = 144$.

**Step:** The standard deviation is $\sqrt{144} = 12$. Check with the other form: $\sigma\sqrt n = 2 \times 6 = 12$. Multiplying $\sigma$ by $n$ would wrongly give $72$.

---

:: id=iid-normals-06 kp=iid-normals d=2 section=iid-normals-sec1
? Thirty independent readings are taken, each $N(0.4,\ 0.05^2)$. Let $Y$ be the sum of the $30$ readings. Find the mean and the variance of $Y$.

**Input:** mean:
**Answer:** 12
**Input:** variance:
**Answer:** 0.075

**Solution:**
**Step:** The readings are i.i.d. normal, so $Y \sim N(n\mu,\ n\sigma^2)$ with $n = 30$, $\mu = 0.4$ and $\sigma = 0.05$.

**Step:** The mean is $30 \times 0.4 = 12$.

**Step:** The variance of one reading is $0.05^2 = 0.0025$, so the variance of the sum is $30 \times 0.0025 = 0.075$.

---

:: id=iid-normals-07 kp=iid-normals d=2 section=iid-normals-sec2
? $X_1, X_2, X_3, X_4$ are i.i.d. with $X_i \sim N(7,\ 3^2)$, and $Y = X_1 + X_2 + X_3 + X_4$. Find $P(Y \le 37)$. Use $\Phi(1.5) = 0.9332$.

**Answer:** 0.9332
**Tolerance:** 0.001

**Solution:**
**Step:** For a total of i.i.d. normals, $Y \sim N(n\mu,\ n\sigma^2)$, and a probability comes from $z = (y - E[Y])/\mathrm{sd}(Y)$ and then $\Phi(z)$. We must use the mean and standard deviation of $Y$, not of one $X_i$.

**Step:** With $n = 4$, $\mu = 7$ and $\sigma^2 = 9$: $Y \sim N(28,\ 36)$, so $\mathrm{sd}(Y) = 6$.

**Step:** Standardize the limit: $z = (37 - 28)/6 = 1.5$.

**Step:** The event is a lower tail, so $P(Y \le 37) = \Phi(1.5) = 0.9332$.

---

:: id=iid-normals-08 kp=iid-normals d=2 section=iid-normals-sec2
? $X_1, \dots, X_9$ are i.i.d. with $X_i \sim N(2,\ 2^2)$, and $Y = X_1 + \dots + X_9$. Find $P(Y > 21)$. Use $\Phi(0.5) = 0.6915$.

**Answer:** 0.3085
**Tolerance:** 0.001

**Solution:**
**Step:** We need the distribution of the total first, then standardize. For i.i.d. normals the total is $N(n\mu,\ n\sigma^2)$. For an upper tail we use $P(Y > c) = 1 - \Phi(z_c)$.

**Step:** With $n = 9$, $\mu = 2$ and $\sigma^2 = 4$: $Y \sim N(18,\ 36)$, so $\mathrm{sd}(Y) = 6$.

**Step:** Standardize: $z = (21 - 18)/6 = 0.5$.

**Step:** The event is an upper tail, so $P(Y > 21) = 1 - \Phi(0.5) = 1 - 0.6915 = 0.3085$. This is below $0.5$, as it must be for a limit above the mean.

---

:: id=iid-normals-09 kp=iid-normals d=3 section=iid-normals-sec2
? $X_1, \dots, X_{25}$ are i.i.d. with $X_i \sim N(4,\ 2^2)$, and $Y = X_1 + \dots + X_{25}$. Find $P(95 \le Y \le 120)$. Use $\Phi(2) = 0.9772$ and $\Phi(0.5) = 0.6915$.

**Answer:** 0.6687
**Tolerance:** 0.001

**Solution:**
**Step:** The total of i.i.d. $N(\mu, \sigma^2)$ variables is $N(n\mu,\ n\sigma^2)$. For a range we use $P(a \le Y \le b) = \Phi(z_b) - \Phi(z_a)$, with each $z$ computed from the mean and standard deviation of $Y$.

**Step:** With $n = 25$, $\mu = 4$ and $\sigma^2 = 4$: $Y \sim N(100,\ 100)$, so $\mathrm{sd}(Y) = 10$.

**Step:** Standardize both ends: $z_{95} = (95 - 100)/10 = -0.5$ and $z_{120} = (120 - 100)/10 = 2$.

**Step:** The probability is $\Phi(2) - \Phi(-0.5)$. Using symmetry, $\Phi(-0.5) = 1 - 0.6915 = 0.3085$.

**Step:** Subtract: $0.9772 - 0.3085 = 0.6687$. The range sits mostly above the mean $100$, which fits a probability a little above a half.

---

:: id=iid-normals-10 kp=iid-normals d=3 section=iid-normals-sec2
? $X_1, \dots, X_6$ are i.i.d. with $X_i \sim N(1,\ 2^2)$, and $Y = X_1 + \dots + X_6$. Find $P(4 \le Y \le 8)$. Round the $z$-values to two decimal places and use $\Phi(0.41) = 0.6591$.

**Answer:** 0.3182
**Tolerance:** 0.001

**Solution:**
**Step:** The total is $N(n\mu,\ n\sigma^2)$ and a range probability is $\Phi(z_b) - \Phi(z_a)$. Start with the parameters of $Y$.

**Step:** With $n = 6$, $\mu = 1$ and $\sigma^2 = 4$: $Y \sim N(6,\ 24)$, so $\mathrm{sd}(Y) = \sqrt{24} \approx 4.899$.

**Step:** The limits are $2$ below and $2$ above the mean $6$, so $z = \pm 2/4.899 \approx \pm 0.41$.

**Step:** For limits symmetric about the mean, $P(-0.41 \le Z \le 0.41) = \Phi(0.41) - \Phi(-0.41) = 2\Phi(0.41) - 1$.

**Step:** $2 \times 0.6591 - 1 = 0.3182$. Check: a range of about $0.4$ standard deviations either side of the mean holds roughly a third of the probability.

---

:: id=iid-normals-11 kp=iid-normals d=3 section=iid-normals-sec2
? $X_1, \dots, X_{16}$ are i.i.d. with $X_i \sim N(0,\ 5^2)$, and $Y = X_1 + \dots + X_{16}$. Find $P(|Y| > 30)$. Use $\Phi(1.5) = 0.9332$.

**Answer:** 0.1336
**Tolerance:** 0.001

**Solution:**
**Step:** The event $|Y| > 30$ means $Y > 30$ or $Y < -30$, so it has two tails: $P(|Y| > 30) = P(Y > 30) + P(Y < -30)$.

**Step:** The total is $N(n\mu,\ n\sigma^2)$. Here $n = 16$, $\mu = 0$ and $\sigma^2 = 25$, so $Y \sim N(0,\ 400)$ and $\mathrm{sd}(Y) = 20$.

**Step:** The limits standardize to $z = \pm 30/20 = \pm 1.5$. So the probability is $P(Z > 1.5) + P(Z < -1.5)$.

**Step:** By symmetry the two tails are equal, each $1 - \Phi(1.5) = 1 - 0.9332 = 0.0668$.

**Step:** The total is $2 \times 0.0668 = 0.1336$. Forgetting one of the tails would give half of this.

---

:: id=iid-normals-12 kp=iid-normals d=2 section=iid-normals-sec2
? $X_1, \dots, X_9$ are i.i.d. with $X_i \sim N(-1,\ 1)$, where the second number is the variance. Let $Y = X_1 + \dots + X_9$. Find $P(Y < -7.5)$. Use $\Phi(0.5) = 0.6915$.

**Answer:** 0.6915
**Tolerance:** 0.001

**Solution:**
**Step:** First the distribution of the total. For i.i.d. normals, $Y \sim N(n\mu,\ n\sigma^2)$. Then $P(Y < c) = \Phi\big((c - E[Y])/\mathrm{sd}(Y)\big)$.

**Step:** With $n = 9$, $\mu = -1$ and $\sigma^2 = 1$: $Y \sim N(-9,\ 9)$, so $\mathrm{sd}(Y) = 3$.

**Step:** Standardize the limit: $z = (-7.5 - (-9))/3 = 1.5/3 = 0.5$. Be careful with the double negative: subtracting $-9$ adds $9$.

**Step:** The event is a lower tail, so $P(Y < -7.5) = \Phi(0.5) = 0.6915$. The limit is above the mean $-9$, so the probability should exceed one half, and it does.

---

:: id=iid-normals-13 kp=iid-normals d=2 section=iid-normals-sec3
? A filling line puts $16$ bottles in a case, and the volume of each bottle, in ml, is $N(500,\ 4^2)$, independently. Find the probability that the total volume in a case is more than $8024$ ml. Use $\Phi(1.5) = 0.9332$.

**Answer:** 0.0668
**Tolerance:** 0.001

**Solution:**
**Step:** Let $Y$ be the total volume. The bottles are i.i.d. normal, so $Y \sim N(n\mu,\ n\sigma^2)$, and an upper tail is $P(Y > c) = 1 - \Phi(z_c)$.

**Step:** With $n = 16$, $\mu = 500$ and $\sigma^2 = 16$: $Y \sim N(8000,\ 256)$, so $\mathrm{sd}(Y) = 16$.

**Step:** Standardize the limit: $z = (8024 - 8000)/16 = 1.5$.

**Step:** $P(Y > 8024) = 1 - \Phi(1.5) = 1 - 0.9332 = 0.0668$. A case beats its mean by $24$ ml only about $7\%$ of the time.

---

:: id=iid-normals-14 kp=iid-normals d=3 section=iid-normals-sec3
? A math test has $9$ exercises. The time a student takes on one exercise, in minutes, is $N(6,\ 2^2)$, and the times are independent. Find the probability that a student takes between $48$ and $60$ minutes for the whole test. Use $\Phi(1) = 0.8413$.

**Answer:** 0.6826
**Tolerance:** 0.001

**Solution:**
**Step:** Let $T$ be the total time. The exercise times are i.i.d. normal, so $T \sim N(n\mu,\ n\sigma^2)$, and a range is $P(a < T < b) = \Phi(z_b) - \Phi(z_a)$.

**Step:** With $n = 9$, $\mu = 6$ and $\sigma^2 = 4$: $T \sim N(54,\ 36)$, so $\mathrm{sd}(T) = 6$.

**Step:** The limits standardize to $z_{48} = (48 - 54)/6 = -1$ and $z_{60} = (60 - 54)/6 = 1$.

**Step:** $P(48 < T < 60) = \Phi(1) - \Phi(-1) = 2\Phi(1) - 1$, using $\Phi(-1) = 1 - \Phi(1)$.

**Step:** $2 \times 0.8413 - 1 = 0.6826$. This is the familiar rule that about $68\%$ of a normal lies within one standard deviation of its mean.

---

:: id=iid-normals-15 kp=iid-normals d=3 section=iid-normals-sec3
? A tray holds $9$ eggs and the tray itself. The weight of each egg, in g, is $N(60,\ 4^2)$ and the weight of the tray is $N(30,\ 5^2)$, all independent. Find the probability that the tray with its eggs weighs less than $583$ g. Use $\Phi(1) = 0.8413$.

**Answer:** 0.8413
**Tolerance:** 0.001

**Solution:**
**Step:** The nine eggs are i.i.d., and the tray is one more independent normal. The total $T$ has mean equal to the sum of all the means and variance equal to the sum of all the variances.

**Step:** The eggs together are $N(9 \times 60,\ 9 \times 16) = N(540,\ 144)$. The tray is $N(30,\ 25)$.

**Step:** Adding: $E[T] = 540 + 30 = 570$ and $\mathrm{Var}[T] = 144 + 25 = 169$, so $\mathrm{sd}(T) = 13$.

**Step:** Standardize: $z = (583 - 570)/13 = 1$, so $P(T < 583) = \Phi(1) = 0.8413$.

**Step:** The tray's variance of $25$ matters: leaving it out would give $\mathrm{sd} = 12$ and $z \approx 1.08$, a different answer.

---

:: id=iid-normals-16 kp=iid-normals d=3 section=iid-normals-sec3
? A carton holds $25$ notebooks and a box. Each notebook weighs $N(300,\ 6^2)$ g and the box weighs $N(200,\ 16^2)$ g, all independent. Let $Y$ be the total weight. Find $P(7700 < Y < 7768)$. Use $\Phi(2) = 0.9772$.

**Answer:** 0.4772
**Tolerance:** 0.001

**Solution:**
**Step:** Split the total into the i.i.d. group and the extra piece. The means add and the variances add, so we build $N(E[Y], \mathrm{Var}[Y])$ from both.

**Step:** The notebooks give $N(25 \times 300,\ 25 \times 36) = N(7500,\ 900)$. The box is $N(200,\ 256)$.

**Step:** The total is $Y \sim N(7700,\ 900 + 256) = N(7700,\ 1156)$, and $\sqrt{1156} = 34$.

**Step:** The limits standardize to $z = (7700 - 7700)/34 = 0$ and $z = (7768 - 7700)/34 = 2$.

**Step:** $P(7700 < Y < 7768) = \Phi(2) - \Phi(0) = 0.9772 - 0.5 = 0.4772$. The lower limit is exactly the mean, so we are asking for the part of the distribution between the mean and two standard deviations above it.

---

:: id=iid-normals-17 kp=iid-normals d=4 section=iid-normals-sec2
? $X_1, \dots, X_9$ are i.i.d. with $X_i \sim N(5,\ 2^2)$, and $Y = X_1 + \dots + X_9$. Find the value $c$ such that $P(Y > c) = 0.0228$. Use $\Phi(2) = 0.9772$.

**Answer:** 57

**Solution:**
**Step:** This reverses the usual direction: the probability is given and we must find the limit. The plan is to find the $z$-value with that tail area, then convert back with $c = E[Y] + z\,\mathrm{sd}(Y)$.

**Step:** The total is $Y \sim N(9 \times 5,\ 9 \times 4) = N(45,\ 36)$, so $\mathrm{sd}(Y) = 6$.

**Step:** The upper tail is $P(Y > c) = 1 - \Phi(z_c) = 0.0228$, so $\Phi(z_c) = 0.9772$. The table value $\Phi(2) = 0.9772$ gives $z_c = 2$.

**Step:** Convert back: $c = 45 + 2 \times 6 = 57$.

**Step:** Check: $57$ is two standard deviations above the mean $45$, and about $2.28\%$ of a normal lies more than two standard deviations above its mean.

---

:: id=iid-normals-18 kp=iid-normals d=4 section=iid-normals-sec3
? A bundle has $4$ type-A parts and $9$ type-B parts, all independent. Each type-A part has length $N(10,\ 2^2)$ cm and each type-B part has length $N(6,\ 1^2)$ cm. Let $Y$ be the total length of the bundle. Find $P(Y < 84)$. Use $\Phi(2) = 0.9772$.

**Answer:** 0.0228
**Tolerance:** 0.001

**Solution:**
**Step:** The parts are not all identically distributed, so we cannot use one $n\mu$. We can still add: for independent normals the total has mean $\sum \mu_i$ and variance $\sum \sigma_i^2$. Handle each group with its own $n\mu$ and $n\sigma^2$.

**Step:** The type-A parts give $N(4 \times 10,\ 4 \times 4) = N(40,\ 16)$. The type-B parts give $N(9 \times 6,\ 9 \times 1) = N(54,\ 9)$.

**Step:** The total is $Y \sim N(40 + 54,\ 16 + 9) = N(94,\ 25)$, so $\mathrm{sd}(Y) = 5$.

**Step:** Standardize: $z = (84 - 94)/5 = -2$, so $P(Y < 84) = \Phi(-2) = 1 - \Phi(2) = 1 - 0.9772 = 0.0228$.

**Step:** The limit is two standard deviations below the mean, so a small tail probability is what we expect.

---

:: id=iid-normals-19 kp=iid-normals d=4 section=iid-normals-sec1
? $X_1, \dots, X_n$ are i.i.d. with $X_i \sim N(\mu, \sigma^2)$, and $Y = X_1 + \dots + X_n$ with $n \ge 2$. Which of the following statements are true?

I. $Y$ is normally distributed.

II. The standard deviation of $Y$ is $n\sigma$.

III. The variance of $Y$ is $n\sigma^2$.

1. I only
2. II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Statement I. A sum of independent normal variables is itself normal, so $Y$ is normal. I is true.

**Step:** Statement II. Variances of independent variables add, so $\mathrm{Var}[Y] = n\sigma^2$ and the standard deviation is $\sqrt{n\sigma^2} = \sigma\sqrt n$. This is smaller than $n\sigma$ for $n \ge 2$, so II is false. (It would be true only if the $X_i$ were perfectly dependent copies of each other.)

**Step:** Statement III. This is exactly the variance rule above, $\mathrm{Var}[Y] = \sigma^2 + \dots + \sigma^2 = n\sigma^2$. III is true.

**Step:** Only I and III are true, which is option 3.

---

:: id=iid-normals-20 kp=iid-normals d=4 section=iid-normals-sec3
? $X_1 \sim N(10,\ 4)$, $X_2 \sim N(10,\ 4)$ and $X_3 \sim N(14,\ 4)$ are mutually independent, and $Y = X_1 + X_2 + X_3$. Which statement about $Y$ is correct?

1. $Y \sim N(30,\ 12)$, because the three variables are i.i.d.
2. $Y \sim N(34,\ 12)$: the variables are not identically distributed, so the $n\mu$ shortcut does not apply, but means add and variances add
3. $Y \sim N(34,\ 36)$, because the variance is multiplied by $3^2$
4. $Y$ is not normal, because the three variables are not identically distributed
5. $Y \sim N(34,\ 4)$, because the common variance stays $4$

**Correct:** 2

**Solution:**
**Step:** The shortcut $N(n\mu,\ n\sigma^2)$ needs *identically distributed* variables. Here $X_3$ has mean $14$ while the others have mean $10$, so the shortcut cannot be used, and option 1 is wrong.

**Step:** Independence is enough to add things up. For independent normals, the sum is normal with mean $\sum \mu_i = 10 + 10 + 14 = 34$ and variance $\sum \sigma_i^2 = 4 + 4 + 4 = 12$. So $Y \sim N(34,\ 12)$.

**Step:** Option 3 multiplies the variance by $3^2$, which is the rule for $3X$, not for a sum of three different variables.

**Step:** Option 4 confuses "identically distributed" with "normal": a sum of independent normals is normal either way. Option 5 forgets that variances add, so $12$ is correct and $4$ is not.

---

:: id=iid-normals-21 kp=iid-normals d=5 section=iid-normals-sec3
? A pallet holds $9$ crates and a base board, all independent. Each crate weighs $N(80,\ 4^2)$ kg and the base board weighs $N(60,\ 5^2)$ kg. Let $T$ be the total weight. Find the probability that $T$ differs from its mean by more than $26$ kg. Use $\Phi(2) = 0.9772$.

**Answer:** 0.0456
**Tolerance:** 0.001

**Solution:**
**Step:** "Differs from its mean by more than $26$" means $|T - E[T]| > 26$, a two-tailed event. First we need the mean and standard deviation of $T$.

**Step:** The crates give $N(9 \times 80,\ 9 \times 16) = N(720,\ 144)$. Adding the board $N(60,\ 25)$ gives $T \sim N(780,\ 169)$, so $\mathrm{sd}(T) = 13$.

**Step:** The event is $T > 806$ or $T < 754$. Standardizing, $z = \pm 26/13 = \pm 2$, so we need $P(Z > 2) + P(Z < -2)$.

**Step:** Each tail is $1 - \Phi(2) = 1 - 0.9772 = 0.0228$, and by symmetry the two are equal.

**Step:** The total is $2 \times 0.0228 = 0.0456$. This is the familiar fact that about $4.6\%$ of a normal lies more than two standard deviations from its mean.

---

:: id=iid-normals-22 kp=iid-normals d=5 section=iid-normals-sec2
? $X_1, \dots, X_{25}$ are i.i.d. with $X_i \sim N(\mu,\ 4^2)$, where $\mu$ is unknown. Let $Y = X_1 + \dots + X_{25}$. It is known that $P(Y > 1000) = 0.8413$. Find $\mu$. Use $\Phi(1) = 0.8413$.

**Answer:** 40.8

**Solution:**
**Step:** The total is $Y \sim N(25\mu,\ 25 \times 16) = N(25\mu,\ 400)$, so $\mathrm{sd}(Y) = 20$. The unknown mean $25\mu$ is what we must find.

**Step:** Standardize the limit: $P(Y > 1000) = 1 - \Phi\big((1000 - 25\mu)/20\big) = 0.8413$. So $\Phi\big((1000 - 25\mu)/20\big) = 1 - 0.8413 = 0.1587$.

**Step:** Since $\Phi(-1) = 1 - \Phi(1) = 0.1587$, the $z$-value is $-1$: $(1000 - 25\mu)/20 = -1$. A probability above one half for an upper tail means the limit $1000$ sits *below* the mean of $Y$.

**Step:** Solve: $1000 - 25\mu = -20$, so $25\mu = 1020$ and $\mu = 40.8$.

**Step:** Check: with $\mu = 40.8$ the mean of $Y$ is $1020$, which is one standard deviation ($20$) above $1000$, and $P(Y > 1000) = \Phi(1) = 0.8413$.
