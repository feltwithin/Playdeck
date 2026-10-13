:: id=discrete-uniform-mean-variance-01 kp=discrete-uniform-mean-variance d=1 section=discrete-uniform-mean-variance-sec1
? A fair die has faces labelled $1$ to $20$. What is the expected value of a roll?

**Answer:** 10.5

**Solution:**
**Step:** Recall the mean and variance of a discrete uniform variable on the consecutive integers $a, a+1, \dots, b$, with $n = b - a + 1$ values:
$$E(X) = \frac{a + b}{2}, \qquad \operatorname{Var}(X) = \frac{n^2 - 1}{12}, \qquad \sigma = \sqrt{\operatorname{Var}(X)}.$$
**Step:** The roll is uniform over the consecutive integers from $a = 1$ to $b = 20$, so $X \sim U\{1, 2, \dots, 20\}$.
**Step:** For a uniform variable over $a, a+1, \dots, b$ the mean is the midpoint: $E[X] = \dfrac{a + b}{2}$.
**Step:** $E[X] = \dfrac{1 + 20}{2} = 10.5$. It is not a face of the die, which is fine for a mean.

---

:: id=discrete-uniform-mean-variance-02 kp=discrete-uniform-mean-variance d=1 section=discrete-uniform-mean-variance-sec1
? A test fixture has slots numbered $6$ to $30$, and one is chosen at random. What is the expected slot number?

**Answer:** 18

**Solution:**
**Step:** Recall the mean and variance of a discrete uniform variable on the consecutive integers $a, a+1, \dots, b$, with $n = b - a + 1$ values:
$$E(X) = \frac{a + b}{2}, \qquad \operatorname{Var}(X) = \frac{n^2 - 1}{12}, \qquad \sigma = \sqrt{\operatorname{Var}(X)}.$$
**Step:** Every slot is equally likely, and the numbers are consecutive, so $X \sim U\{6, 7, \dots, 30\}$ with $a = 6$ and $b = 30$.
**Step:** The mean of a uniform variable is the midpoint of its end points, $\dfrac{a + b}{2}$.
**Step:** $E[X] = \dfrac{6 + 30}{2} = \dfrac{36}{2} = 18$.

---

:: id=discrete-uniform-mean-variance-03 kp=discrete-uniform-mean-variance d=1 section=discrete-uniform-mean-variance-sec1
? A digit is drawn at random from $0, 1, 2, \dots, 9$, each digit equally likely. What is the expected digit?

**Answer:** 4.5

**Solution:**
**Step:** Recall the mean and variance of a discrete uniform variable on the consecutive integers $a, a+1, \dots, b$, with $n = b - a + 1$ values:
$$E(X) = \frac{a + b}{2}, \qquad \operatorname{Var}(X) = \frac{n^2 - 1}{12}, \qquad \sigma = \sqrt{\operatorname{Var}(X)}.$$
**Step:** The digits are equally likely and consecutive, so $X \sim U\{0, 1, \dots, 9\}$, with $a = 0$ and $b = 9$.
**Step:** The mean formula $E[X] = \dfrac{a + b}{2}$ applies as it is. A value of $0$ at the start is no problem.
**Step:** $E[X] = \dfrac{0 + 9}{2} = 4.5$.

---

:: id=discrete-uniform-mean-variance-04 kp=discrete-uniform-mean-variance d=1 section=discrete-uniform-mean-variance-sec1
? A fair $8$-sided die has faces labelled $2$ to $9$. What is the expected value of a roll?

**Answer:** 5.5

**Solution:**
**Step:** Recall the mean and variance of a discrete uniform variable on the consecutive integers $a, a+1, \dots, b$, with $n = b - a + 1$ values:
$$E(X) = \frac{a + b}{2}, \qquad \operatorname{Var}(X) = \frac{n^2 - 1}{12}, \qquad \sigma = \sqrt{\operatorname{Var}(X)}.$$
**Step:** The faces are the consecutive integers from $2$ to $9$, so $X \sim U\{2, 3, \dots, 9\}$.
**Step:** The expected value is the midpoint of the smallest and largest face: $\dfrac{a + b}{2}$, here with $a = 2$ and $b = 9$.
**Step:** $E[X] = \dfrac{2 + 9}{2} = 5.5$, which sits halfway between the faces $5$ and $6$.

---

:: id=discrete-uniform-mean-variance-05 kp=discrete-uniform-mean-variance d=1 section=discrete-uniform-mean-variance-sec1
? A fair die has faces labelled $7$ through $18$. What is the expected value of a roll?

**Answer:** 12.5

**Solution:**
**Step:** Recall the mean and variance of a discrete uniform variable on the consecutive integers $a, a+1, \dots, b$, with $n = b - a + 1$ values:
$$E(X) = \frac{a + b}{2}, \qquad \operatorname{Var}(X) = \frac{n^2 - 1}{12}, \qquad \sigma = \sqrt{\operatorname{Var}(X)}.$$
**Step:** There is one face for each integer from $7$ to $18$, and the die is fair, so $X \sim U\{7, 8, \dots, 18\}$.
**Step:** The mean is $E[X] = \dfrac{a + b}{2}$ with $a = 7$ and $b = 18$.
**Step:** $E[X] = \dfrac{7 + 18}{2} = \dfrac{25}{2} = 12.5$.

---

:: id=discrete-uniform-mean-variance-06 kp=discrete-uniform-mean-variance d=2 section=discrete-uniform-mean-variance-sec1
? An offset is equally likely to be any integer from $-6$ to $6$. What is its expected value?

**Answer:** 0

**Solution:**
**Step:** Recall the mean and variance of a discrete uniform variable on the consecutive integers $a, a+1, \dots, b$, with $n = b - a + 1$ values:
$$E(X) = \frac{a + b}{2}, \qquad \operatorname{Var}(X) = \frac{n^2 - 1}{12}, \qquad \sigma = \sqrt{\operatorname{Var}(X)}.$$
**Step:** The offset is uniform over the integers from $a = -6$ to $b = 6$.
**Step:** Substitute into $E[X] = \dfrac{a + b}{2}$. The negative end point goes in with its sign.
**Step:** $E[X] = \dfrac{-6 + 6}{2} = 0$. The set is symmetric about $0$, so a mean of $0$ is what we expect.

---

:: id=discrete-uniform-mean-variance-07 kp=discrete-uniform-mean-variance d=2 section=discrete-uniform-mean-variance-sec1
? A temperature reading offset is equally likely to be any integer from $-10$ to $3$. What is its expected value?

**Answer:** -3.5

**Solution:**
**Step:** Recall the mean and variance of a discrete uniform variable on the consecutive integers $a, a+1, \dots, b$, with $n = b - a + 1$ values:
$$E(X) = \frac{a + b}{2}, \qquad \operatorname{Var}(X) = \frac{n^2 - 1}{12}, \qquad \sigma = \sqrt{\operatorname{Var}(X)}.$$
**Step:** $X \sim U\{-10, -9, \dots, 3\}$, with $a = -10$ and $b = 3$.
**Step:** The mean is the midpoint of the end points: $E[X] = \dfrac{-10 + 3}{2}$.
**Step:** $-10 + 3 = -7$, so $E[X] = \dfrac{-7}{2} = -3.5$. The midpoint is negative because the set reaches further below $0$ than above.

---

:: id=discrete-uniform-mean-variance-08 kp=discrete-uniform-mean-variance d=2 section=discrete-uniform-mean-variance-sec1
? A video game spawns a whole number of obstacles that is equally likely to be any value from $100$ to $155$, inclusive. What is the expected number of obstacles?

**Answer:** 127.5

**Solution:**
**Step:** Recall the mean and variance of a discrete uniform variable on the consecutive integers $a, a+1, \dots, b$, with $n = b - a + 1$ values:
$$E(X) = \frac{a + b}{2}, \qquad \operatorname{Var}(X) = \frac{n^2 - 1}{12}, \qquad \sigma = \sqrt{\operatorname{Var}(X)}.$$
**Step:** Every whole number in the range is equally likely, so $X \sim U\{100, 101, \dots, 155\}$.
**Step:** Use $E[X] = \dfrac{a + b}{2}$ with $a = 100$ and $b = 155$.
**Step:** $E[X] = \dfrac{255}{2} = 127.5$. The mean sits in the middle of the range, between $127$ and $128$.

---

:: id=discrete-uniform-mean-variance-09 kp=discrete-uniform-mean-variance d=2 section=discrete-uniform-mean-variance-sec1
? A wafer is chosen at random from a lot numbered $21$ to $80$. What is the expected wafer number?

**Answer:** 50.5

**Solution:**
**Step:** Recall the mean and variance of a discrete uniform variable on the consecutive integers $a, a+1, \dots, b$, with $n = b - a + 1$ values:
$$E(X) = \frac{a + b}{2}, \qquad \operatorname{Var}(X) = \frac{n^2 - 1}{12}, \qquad \sigma = \sqrt{\operatorname{Var}(X)}.$$
**Step:** The wafers are equally likely and numbered consecutively, so $X \sim U\{21, 22, \dots, 80\}$.
**Step:** The mean needs only the two end points: $E[X] = \dfrac{21 + 80}{2}$.
**Step:** $E[X] = \dfrac{101}{2} = 50.5$. We never needed to count the wafers for the mean, only for the variance.

---

:: id=discrete-uniform-mean-variance-10 kp=discrete-uniform-mean-variance d=2 section=discrete-uniform-mean-variance-sec1
? The daily low temperature, rounded to the nearest degree, is equally likely to be any integer from $-12$ to $8$, inclusive. What is the expected temperature?

**Answer:** -2

**Solution:**
**Step:** Recall the mean and variance of a discrete uniform variable on the consecutive integers $a, a+1, \dots, b$, with $n = b - a + 1$ values:
$$E(X) = \frac{a + b}{2}, \qquad \operatorname{Var}(X) = \frac{n^2 - 1}{12}, \qquad \sigma = \sqrt{\operatorname{Var}(X)}.$$
**Step:** The temperature is uniform over the integers from $a = -12$ to $b = 8$.
**Step:** $E[X] = \dfrac{a + b}{2} = \dfrac{-12 + 8}{2}$.
**Step:** $-12 + 8 = -4$, so $E[X] = -2$. It is below zero, as expected from a range that reaches further down.

---

:: id=discrete-uniform-mean-variance-11 kp=discrete-uniform-mean-variance d=3 section=discrete-uniform-mean-variance-sec1
? A signed register value is equally likely to be any integer from $-75$ to $24$. What is its expected value?

**Answer:** -25.5

**Solution:**
**Step:** Recall the mean and variance of a discrete uniform variable on the consecutive integers $a, a+1, \dots, b$, with $n = b - a + 1$ values:
$$E(X) = \frac{a + b}{2}, \qquad \operatorname{Var}(X) = \frac{n^2 - 1}{12}, \qquad \sigma = \sqrt{\operatorname{Var}(X)}.$$
**Step:** $X \sim U\{-75, -74, \dots, 24\}$, so $a = -75$ and $b = 24$.
**Step:** Add the end points first: $-75 + 24 = -51$.
**Step:** Halve it: $E[X] = \dfrac{-51}{2} = -25.5$.
**Step:** As a sanity check, the centre of a range from $-75$ to $24$ must lie between them and nearer to $-75$, since the range is mostly negative. $-25.5$ does.

---

:: id=discrete-uniform-mean-variance-12 kp=discrete-uniform-mean-variance d=3 section=discrete-uniform-mean-variance-sec1
? A $12$-bit ADC code is equally likely to be any integer from $0$ to $4095$. What is the expected code?

**Answer:** 2047.5

**Solution:**
**Step:** Recall the mean and variance of a discrete uniform variable on the consecutive integers $a, a+1, \dots, b$, with $n = b - a + 1$ values:
$$E(X) = \frac{a + b}{2}, \qquad \operatorname{Var}(X) = \frac{n^2 - 1}{12}, \qquad \sigma = \sqrt{\operatorname{Var}(X)}.$$
**Step:** The code is uniform over $0, 1, \dots, 4095$, so $a = 0$ and $b = 4095$. Note that there are $4096 = 2^{12}$ codes.
**Step:** $E[X] = \dfrac{a + b}{2} = \dfrac{0 + 4095}{2}$.
**Step:** $E[X] = 2047.5$, halfway between the codes $2047$ and $2048$.
**Step:** Check: for a $b$-bit code the mean is always $\dfrac{2^b - 1}{2}$, which for $b = 12$ gives the same $2047.5$.

---

:: id=discrete-uniform-mean-variance-13 kp=discrete-uniform-mean-variance d=3 section=discrete-uniform-mean-variance-sec1
? An integer is chosen so that every value from $-1000$ to $2500$ is equally likely. What is its expected value?

**Answer:** 750

**Solution:**
**Step:** Recall the mean and variance of a discrete uniform variable on the consecutive integers $a, a+1, \dots, b$, with $n = b - a + 1$ values:
$$E(X) = \frac{a + b}{2}, \qquad \operatorname{Var}(X) = \frac{n^2 - 1}{12}, \qquad \sigma = \sqrt{\operatorname{Var}(X)}.$$
**Step:** The integer is uniform over $a = -1000$ to $b = 2500$. We do not need to count the $3501$ values to find a mean.
**Step:** $E[X] = \dfrac{a + b}{2} = \dfrac{-1000 + 2500}{2}$.
**Step:** $-1000 + 2500 = 1500$, so $E[X] = 750$.
**Step:** The midpoint of $-1000$ and $2500$ is $750$, which is $1750$ above the bottom and $1750$ below the top, so the result is centred.

---

:: id=discrete-uniform-mean-variance-14 kp=discrete-uniform-mean-variance d=1 section=discrete-uniform-mean-variance-sec2
? A fair die has faces labelled $1$ to $4$. What is the variance of a roll?

**Answer:** \frac{5}{4}

**Solution:**
**Step:** Recall the variance of a discrete uniform variable on the consecutive integers $a, a+1, \dots, b$, with $n = b - a + 1$ values:
$$\operatorname{Var}(X) = \frac{n^2 - 1}{12}, \qquad \sigma = \sqrt{\operatorname{Var}(X)}.$$
**Step:** The faces $1, 2, 3, 4$ are consecutive and equally likely. The variance formula needs the number of values, $n = 4 - 1 + 1 = 4$.
**Step:** For a uniform variable over $n$ consecutive integers, $\operatorname{Var}[X] = \dfrac{n^2 - 1}{12}$.
**Step:** $\operatorname{Var}[X] = \dfrac{4^2 - 1}{12} = \dfrac{15}{12} = \dfrac{5}{4}$.

---

:: id=discrete-uniform-mean-variance-15 kp=discrete-uniform-mean-variance d=2 section=discrete-uniform-mean-variance-sec2
? A fair $10$-sided die has faces labelled $1$ to $10$. What is the variance of a roll?

**Answer:** \frac{33}{4}

**Solution:**
**Step:** Recall the variance of a discrete uniform variable on the consecutive integers $a, a+1, \dots, b$, with $n = b - a + 1$ values:
$$\operatorname{Var}(X) = \frac{n^2 - 1}{12}, \qquad \sigma = \sqrt{\operatorname{Var}(X)}.$$
**Step:** The faces are $1, 2, \dots, 10$, so the number of values is $n = 10 - 1 + 1 = 10$.
**Step:** The variance of a uniform variable on $n$ consecutive integers is $\dfrac{n^2 - 1}{12}$.
**Step:** $\operatorname{Var}[X] = \dfrac{10^2 - 1}{12} = \dfrac{99}{12} = \dfrac{33}{4} = 8.25$.

---

:: id=discrete-uniform-mean-variance-16 kp=discrete-uniform-mean-variance d=2 section=discrete-uniform-mean-variance-sec2
? A test fixture has slots numbered $5$ to $16$, and one is chosen at random. What is the variance of the slot number?

**Answer:** \frac{143}{12}

**Solution:**
**Step:** Recall the variance of a discrete uniform variable on the consecutive integers $a, a+1, \dots, b$, with $n = b - a + 1$ values:
$$\operatorname{Var}(X) = \frac{n^2 - 1}{12}, \qquad \sigma = \sqrt{\operatorname{Var}(X)}.$$
**Step:** The slot number is uniform over $5, 6, \dots, 16$. The variance depends on how many values there are, not on where they start.
**Step:** $n = 16 - 5 + 1 = 12$. Do not use $16 - 5 = 11$, since both end points are included.
**Step:** $\operatorname{Var}[X] = \dfrac{n^2 - 1}{12} = \dfrac{12^2 - 1}{12} = \dfrac{143}{12}$, about $11.92$.

---

:: id=discrete-uniform-mean-variance-17 kp=discrete-uniform-mean-variance d=2 section=discrete-uniform-mean-variance-sec2
? A digit-like value is equally likely to be any integer from $0$ to $8$. What is its variance?

**Answer:** \frac{20}{3}

**Solution:**
**Step:** Recall the variance of a discrete uniform variable on the consecutive integers $a, a+1, \dots, b$, with $n = b - a + 1$ values:
$$\operatorname{Var}(X) = \frac{n^2 - 1}{12}, \qquad \sigma = \sqrt{\operatorname{Var}(X)}.$$
**Step:** The values $0, 1, \dots, 8$ are consecutive, so $n = 8 - 0 + 1 = 9$. The $0$ counts as a value.
**Step:** $\operatorname{Var}[X] = \dfrac{n^2 - 1}{12} = \dfrac{81 - 1}{12} = \dfrac{80}{12}$.
**Step:** Reduce the fraction by $4$: $\dfrac{80}{12} = \dfrac{20}{3} \approx 6.67$.

---

:: id=discrete-uniform-mean-variance-18 kp=discrete-uniform-mean-variance d=2 section=discrete-uniform-mean-variance-sec2
? An offset is equally likely to be any integer from $-2$ to $2$. What is its variance?

**Answer:** 2

**Solution:**
**Step:** Recall the variance of a discrete uniform variable on the consecutive integers $a, a+1, \dots, b$, with $n = b - a + 1$ values:
$$\operatorname{Var}(X) = \frac{n^2 - 1}{12}, \qquad \sigma = \sqrt{\operatorname{Var}(X)}.$$
**Step:** The values are $-2, -1, 0, 1, 2$, which is $n = 2 - (-2) + 1 = 5$ values.
**Step:** $\operatorname{Var}[X] = \dfrac{n^2 - 1}{12} = \dfrac{25 - 1}{12} = \dfrac{24}{12}$.
**Step:** $\operatorname{Var}[X] = 2$. A direct check: the mean is $0$, and $E[X^2] = \dfrac{4 + 1 + 0 + 1 + 4}{5} = 2$, so the variance is $2 - 0 = 2$. ✓

---

:: id=discrete-uniform-mean-variance-19 kp=discrete-uniform-mean-variance d=3 section=discrete-uniform-mean-variance-sec2
? A fair die has faces labelled $20$ to $39$. What is the variance of a roll? Give a decimal.

**Answer:** 33.25

**Solution:**
**Step:** Recall the variance of a discrete uniform variable on the consecutive integers $a, a+1, \dots, b$, with $n = b - a + 1$ values:
$$\operatorname{Var}(X) = \frac{n^2 - 1}{12}, \qquad \sigma = \sqrt{\operatorname{Var}(X)}.$$
**Step:** The faces are consecutive integers, so $X$ is uniform with $n = 39 - 20 + 1 = 20$ faces.
**Step:** The large labels do not matter, because shifting every value by a constant does not change the variance. So this is the same as $U\{1, \dots, 20\}$.
**Step:** $\operatorname{Var}[X] = \dfrac{20^2 - 1}{12} = \dfrac{399}{12}$.
**Step:** $\dfrac{399}{12} = 33.25$. A check: $\sqrt{33.25} \approx 5.77$, which is about a quarter of the width $20$, as expected for a uniform spread.

---

:: id=discrete-uniform-mean-variance-20 kp=discrete-uniform-mean-variance d=3 section=discrete-uniform-mean-variance-sec2
? A value is equally likely to be any integer from $-15$ to $14$. Find its variance.

**Answer:** \frac{899}{12}

**Solution:**
**Step:** Recall the variance of a discrete uniform variable on the consecutive integers $a, a+1, \dots, b$, with $n = b - a + 1$ values:
$$\operatorname{Var}(X) = \frac{n^2 - 1}{12}, \qquad \sigma = \sqrt{\operatorname{Var}(X)}.$$
**Step:** The set runs from $-15$ to $14$. The number of values is $n = 14 - (-15) + 1 = 30$, counting $0$ as one of them.
**Step:** The variance formula depends only on $n$: $\operatorname{Var}[X] = \dfrac{n^2 - 1}{12}$.
**Step:** $\operatorname{Var}[X] = \dfrac{30^2 - 1}{12} = \dfrac{899}{12}$.
**Step:** As a decimal this is about $74.92$. The fraction $\dfrac{899}{12}$ is already in lowest terms, since $899 = 29 \cdot 31$.

---

:: id=discrete-uniform-mean-variance-21 kp=discrete-uniform-mean-variance d=3 section=discrete-uniform-mean-variance-sec2
? A value is chosen so that each integer from $1$ to $100$ is equally likely. Find its variance. Give a decimal.

**Answer:** 833.25

**Solution:**
**Step:** Recall the variance of a discrete uniform variable on the consecutive integers $a, a+1, \dots, b$, with $n = b - a + 1$ values:
$$\operatorname{Var}(X) = \frac{n^2 - 1}{12}, \qquad \sigma = \sqrt{\operatorname{Var}(X)}.$$
**Step:** The values $1, 2, \dots, 100$ give $n = 100$.
**Step:** $\operatorname{Var}[X] = \dfrac{n^2 - 1}{12} = \dfrac{10000 - 1}{12}$.
**Step:** $\dfrac{9999}{12} = 833.25$.
**Step:** Sanity check: the spread of a uniform variable is roughly the width divided by $\sqrt{12} \approx 3.46$, so the standard deviation is about $29$, and $29^2 \approx 841$, close to $833.25$.

---

:: id=discrete-uniform-mean-variance-22 kp=discrete-uniform-mean-variance d=4 section=discrete-uniform-mean-variance-sec2
? A signed $7$-bit value is equally likely to be any integer from $-31$ to $32$. Find its variance. Give a decimal.

**Answer:** 341.25

**Solution:**
**Step:** Recall the variance of a discrete uniform variable on the consecutive integers $a, a+1, \dots, b$, with $n = b - a + 1$ values:
$$\operatorname{Var}(X) = \frac{n^2 - 1}{12}, \qquad \sigma = \sqrt{\operatorname{Var}(X)}.$$
**Step:** Count the values: $n = 32 - (-31) + 1 = 64$.
**Step:** The mean is not needed. The variance formula uses only $n$: $\operatorname{Var}[X] = \dfrac{n^2 - 1}{12}$.
**Step:** $n^2 = 4096$, so $\operatorname{Var}[X] = \dfrac{4095}{12}$.
**Step:** $\dfrac{4095}{12} = 341.25$. Check: it is close to $\dfrac{n^2}{12} = 341.33$, as it should be for a large $n$.

---

:: id=discrete-uniform-mean-variance-23 kp=discrete-uniform-mean-variance d=4 section=discrete-uniform-mean-variance-sec2
? A counter is equally likely to hold any integer from $1000$ to $1255$. Find its variance. Give a decimal.

**Answer:** 5461.25

**Solution:**
**Step:** Recall the variance of a discrete uniform variable on the consecutive integers $a, a+1, \dots, b$, with $n = b - a + 1$ values:
$$\operatorname{Var}(X) = \frac{n^2 - 1}{12}, \qquad \sigma = \sqrt{\operatorname{Var}(X)}.$$
**Step:** The labels are large, but the spread depends only on how many values there are: $n = 1255 - 1000 + 1 = 256$.
**Step:** $\operatorname{Var}[X] = \dfrac{256^2 - 1}{12}$. Here $256^2 = 65536$.
**Step:** $\dfrac{65535}{12} = 5461.25$.
**Step:** Check: moving the same $256$ values to $0, \dots, 255$ would not change the variance, since shifting by a constant does not change the spread.

---

:: id=discrete-uniform-mean-variance-24 kp=discrete-uniform-mean-variance d=2 section=discrete-uniform-mean-variance-sec2
? A fair die has faces labelled $1$ to $6$. What is the standard deviation of a roll? Round to $2$ decimal places.

**Answer:** 1.71
**Tolerance:** 0.005

**Solution:**
**Step:** Recall the standard deviation and variance of a discrete uniform variable on the consecutive integers $a, a+1, \dots, b$, with $n = b - a + 1$ values:
$$\sigma = \sqrt{\operatorname{Var}(X)}, \qquad \operatorname{Var}(X) = \frac{n^2 - 1}{12}.$$
**Step:** The standard deviation is the square root of the variance, so we find the variance first. The die has $n = 6$ faces.
**Step:** $\operatorname{Var}[X] = \dfrac{6^2 - 1}{12} = \dfrac{35}{12} \approx 2.9167$.
**Step:** Now take the square root, rounding only at the end: $\sigma = \sqrt{2.9167} \approx 1.7078$.
**Step:** Rounded to $2$ decimal places, $\sigma \approx 1.71$.

---

:: id=discrete-uniform-mean-variance-25 kp=discrete-uniform-mean-variance d=2 section=discrete-uniform-mean-variance-sec2
? A fixture slot is equally likely to be any integer from $0$ to $10$. What is the standard deviation of the slot number? Round to $2$ decimal places.

**Answer:** 3.16
**Tolerance:** 0.005

**Solution:**
**Step:** Recall the standard deviation and variance of a discrete uniform variable on the consecutive integers $a, a+1, \dots, b$, with $n = b - a + 1$ values:
$$\sigma = \sqrt{\operatorname{Var}(X)}, \qquad \operatorname{Var}(X) = \frac{n^2 - 1}{12}.$$
**Step:** The values $0, 1, \dots, 10$ give $n = 10 - 0 + 1 = 11$.
**Step:** The standard deviation is the square root of the variance, so we find the variance first using $\operatorname{Var}[X] = \dfrac{n^2 - 1}{12}$.
**Step:** $\operatorname{Var}[X] = \dfrac{11^2 - 1}{12} = \dfrac{120}{12} = 10$, a whole number here.
**Step:** The standard deviation is $\sigma = \sqrt{10} \approx 3.1623$, and we round only at this last step.
**Step:** Rounded to $2$ decimal places, $\sigma \approx 3.16$.

---

:: id=discrete-uniform-mean-variance-26 kp=discrete-uniform-mean-variance d=3 section=discrete-uniform-mean-variance-sec2
? In winter, the daily maximum temperature, rounded to the nearest degree, is equally likely to be any integer from $-6^\circ$C to $12^\circ$C. What is the standard deviation? Round to $2$ decimal places.

**Answer:** 5.48
**Tolerance:** 0.005

**Solution:**
**Step:** Recall the standard deviation and variance of a discrete uniform variable on the consecutive integers $a, a+1, \dots, b$, with $n = b - a + 1$ values:
$$\sigma = \sqrt{\operatorname{Var}(X)}, \qquad \operatorname{Var}(X) = \frac{n^2 - 1}{12}.$$
**Step:** The temperatures are uniform over the integers from $-6$ to $12$, so $n = 12 - (-6) + 1 = 19$.
**Step:** $\operatorname{Var}[X] = \dfrac{19^2 - 1}{12} = \dfrac{360}{12} = 30$.
**Step:** Take the square root, rounding only at the end: $\sigma = \sqrt{30} \approx 5.4772$.
**Step:** Rounded, $\sigma \approx 5.48\,^\circ$C. It is a little under $19/3.46 \approx 5.5$, as expected.

---

:: id=discrete-uniform-mean-variance-27 kp=discrete-uniform-mean-variance d=3 section=discrete-uniform-mean-variance-sec2
? A fair die has faces labelled $1$ to $20$. What is the standard deviation of a roll? Round to $2$ decimal places.

**Answer:** 5.77
**Tolerance:** 0.005

**Solution:**
**Step:** Recall the variance of a discrete uniform variable on the consecutive integers $a, a+1, \dots, b$, with $n = b - a + 1$ values:
$$\operatorname{Var}(X) = \frac{n^2 - 1}{12}.$$
**Step:** There are $n = 20$ faces, so the variance is $\dfrac{n^2 - 1}{12}$.
**Step:** $\operatorname{Var}[X] = \dfrac{400 - 1}{12} = \dfrac{399}{12} = 33.25$.
**Step:** The standard deviation is $\sqrt{33.25} \approx 5.7663$.
**Step:** Rounded to $2$ decimal places, $\sigma \approx 5.77$. Do the rounding last, since rounding the variance first can move the second decimal.

---

:: id=discrete-uniform-mean-variance-28 kp=discrete-uniform-mean-variance d=4 section=discrete-uniform-mean-variance-sec2
? An $8$-bit ADC code is equally likely to be any integer from $0$ to $255$. What is the standard deviation of the code? Round to $2$ decimal places.

**Answer:** 73.9
**Tolerance:** 0.005

**Solution:**
**Step:** Recall the mean and variance of a discrete uniform variable on the consecutive integers $a, a+1, \dots, b$, with $n = b - a + 1$ values:
$$E(X) = \frac{a + b}{2}, \qquad \operatorname{Var}(X) = \frac{n^2 - 1}{12}.$$
**Step:** There are $n = 255 - 0 + 1 = 256$ codes.
**Step:** $\operatorname{Var}[X] = \dfrac{256^2 - 1}{12} = \dfrac{65535}{12} = 5461.25$.
**Step:** $\sigma = \sqrt{5461.25} \approx 73.9003$.
**Step:** Rounded to $2$ decimal places, $\sigma \approx 73.90$. A sanity check is that the width $256$ divided by $\sqrt{12} \approx 3.46$ is about $73.9$.

---

:: id=discrete-uniform-mean-variance-29 kp=discrete-uniform-mean-variance d=4 section=discrete-uniform-mean-variance-sec2
? A signed value is equally likely to be any integer from $-100$ to $100$. What is its standard deviation? Round to $2$ decimal places.

**Answer:** 58.02
**Tolerance:** 0.005

**Solution:**
**Step:** Recall the mean and variance of a discrete uniform variable on the consecutive integers $a, a+1, \dots, b$, with $n = b - a + 1$ values:
$$E(X) = \frac{a + b}{2}, \qquad \operatorname{Var}(X) = \frac{n^2 - 1}{12}.$$
**Step:** The values include $0$, so $n = 100 - (-100) + 1 = 201$, not $200$.
**Step:** $\operatorname{Var}[X] = \dfrac{201^2 - 1}{12} = \dfrac{40401 - 1}{12} = \dfrac{40400}{12} \approx 3366.67$.
**Step:** The standard deviation is the square root: $\sigma = \sqrt{3366.67} \approx 58.0230$.
**Step:** Rounded to $2$ decimal places, $\sigma \approx 58.02$. As a check, the width $200$ divided by $\sqrt{12} \approx 3.46$ is about $57.7$, close to this.

---

:: id=discrete-uniform-mean-variance-30 kp=discrete-uniform-mean-variance d=5 section=discrete-uniform-mean-variance-sec2
? A job priority is equally likely to be any integer from $1$ to $500$. What is the standard deviation of the priority? Round to $2$ decimal places.

**Answer:** 144.34
**Tolerance:** 0.005

**Solution:**
**Step:** Recall the standard deviation and variance of a discrete uniform variable on the consecutive integers $a, a+1, \dots, b$, with $n = b - a + 1$ values:
$$\sigma = \sqrt{\operatorname{Var}(X)}, \qquad \operatorname{Var}(X) = \frac{n^2 - 1}{12}.$$
**Step:** Read the problem: the priority is uniform over $1, 2, \dots, 500$, and we want $\sigma$, the square root of the variance.
**Step:** The number of values is $n = 500 - 1 + 1 = 500$.
**Step:** $\operatorname{Var}[X] = \dfrac{500^2 - 1}{12} = \dfrac{249999}{12} = 20833.25$.
**Step:** $\sigma = \sqrt{20833.25} \approx 144.337$.
**Step:** Rounded to $2$ decimal places, $\sigma \approx 144.34$. Check: $500 / \sqrt{12} \approx 144.34$, which agrees.

---

:: id=discrete-uniform-mean-variance-31 kp=discrete-uniform-mean-variance d=2 section=discrete-uniform-mean-variance-sec1
? Fill in the mean. For $X \sim U\{7, 8, \dots, 30\}$, complete the formula and the value.

**Template:** $E[X] = \dfrac{\blank{7} + \blank{30}}{2} = \blank{18.5}$

**Solution:**
**Step:** Recall the mean of a discrete uniform variable over the consecutive integers $a, a+1, \dots, b$, which is the midpoint of the smallest and largest values:
$$E(X) = \frac{a + b}{2}.$$
**Step:** Here the smallest value is $7$ and the largest is $30$.
**Step:** Put them in the numerator: $\dfrac{7 + 30}{2}$.
**Step:** $7 + 30 = 37$, so $E[X] = \dfrac{37}{2} = 18.5$.

---

:: id=discrete-uniform-mean-variance-32 kp=discrete-uniform-mean-variance d=3 section=discrete-uniform-mean-variance-sec2
? Fill in the variance. For $X \sim U\{15, 16, \dots, 26\}$, first find the number of values $n$, then complete the formula and the value.

**Template:** $n = \blank{12}$, $\quad \operatorname{Var}[X] = \dfrac{\blank{12}^2 - 1}{12} = \dfrac{\blank{143}}{12}$

**Solution:**
**Step:** Recall the variance of a discrete uniform variable on the consecutive integers $a, a+1, \dots, b$, with $n = b - a + 1$ values:
$$\operatorname{Var}(X) = \frac{n^2 - 1}{12}.$$
**Step:** The values $15$ to $26$ are consecutive, so the number of values is $n = 26 - 15 + 1 = 12$. Both end points are included, which is why we add $1$.
**Step:** The variance formula for $n$ consecutive integers is $\dfrac{n^2 - 1}{12}$, so with $n = 12$ the numerator uses $12^2 - 1$.
**Step:** $12^2 - 1 = 144 - 1 = 143$, so the numerator is $143$ and $\operatorname{Var}[X] = \dfrac{143}{12}$.
**Step:** The labels $15$ and $26$ only shifted the values, and a shift does not change the variance, so $U\{1, \dots, 12\}$ has the same variance.
