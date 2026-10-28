:: id=relative-efficiency-01 kp=relative-efficiency d=1 section=relative-efficiency-sec1
? Two unbiased estimators of $\theta$ have $V(\hat\Theta_1) = 6$ and $V(\hat\Theta_2) = 15$. Find $\mathrm{RE}(\hat\Theta_1, \hat\Theta_2)$.

**Answer:** 0.4

**Solution:**
**Step:** Relative efficiency compares two estimators by their MSEs: $\mathrm{RE}(\hat\Theta_1, \hat\Theta_2) = \mathrm{MSE}(\hat\Theta_1)/\mathrm{MSE}(\hat\Theta_2)$. The estimator named first goes on top.

**Step:** Both estimators are unbiased, so each MSE equals its variance and $\mathrm{RE} = V(\hat\Theta_1)/V(\hat\Theta_2)$.

**Step:** $\mathrm{RE} = 6/15 = 0.4$. Since $0.4 < 1$, $\hat\Theta_1$ is the more efficient estimator.

---

:: id=relative-efficiency-02 kp=relative-efficiency d=1 section=relative-efficiency-sec1
? Two unbiased estimators of $\theta$ satisfy $\mathrm{RE}(\hat\Theta_A, \hat\Theta_B) = 0.35$. Which statement is correct?

1. $\hat\Theta_B$ is more efficient, because $0.35$ is less than $1$.
2. $\hat\Theta_A$ is more efficient, because its variance is $35\%$ larger than that of $\hat\Theta_B$.
3. $\hat\Theta_A$ is more efficient: its variance is $0.35$ times that of $\hat\Theta_B$.
4. They are equally efficient, because both are unbiased.
5. We cannot say which is better without knowing the sample size.

**Correct:** 3

**Solution:**
**Step:** The ratio is $\mathrm{RE}(\hat\Theta_A, \hat\Theta_B) = \mathrm{MSE}_A/\mathrm{MSE}_B$, and for unbiased estimators this is $V_A/V_B$. A value below $1$ means the numerator estimator has the smaller MSE.

**Step:** So $V_A = 0.35\,V_B$: the variance of $\hat\Theta_A$ is only $35\%$ of the variance of $\hat\Theta_B$, and $\hat\Theta_A$ is the more efficient estimator.

**Step:** Option 1 forgets that $\hat\Theta_A$ is on top. Option 2 reads "$0.35$ times" as "$35\%$ larger". Option 4 treats unbiasedness as the whole story, and option 5 is false because the ratio already settles the comparison.

---

:: id=relative-efficiency-03 kp=relative-efficiency d=2 section=relative-efficiency-sec1
? A sample $X_1, \dots, X_4$ comes from a population with variance $\sigma^2$. The estimator $\hat\Theta = \dfrac{X_1 + 2X_2 + X_3}{4}$ is unbiased for $\mu$. Find $\mathrm{RE}(\overline{X}, \hat\Theta)$ to three decimal places.

**Answer:** 0.667
**Tolerance:** 0.001

**Solution:**
**Step:** Both estimators are unbiased, so $\mathrm{RE} = V(\overline{X})/V(\hat\Theta)$. The observations are independent, so a constant $c$ in front of $X_i$ contributes $c^2\sigma^2$ to the variance.

**Step:** $V(\overline{X}) = \sigma^2/4 = 0.25\sigma^2$.

**Step:** $V(\hat\Theta) = \dfrac{1^2 + 2^2 + 1^2}{16}\sigma^2 = \dfrac{6}{16}\sigma^2 = 0.375\sigma^2$.

**Step:** $\mathrm{RE} = 0.25/0.375 = 2/3 \approx 0.667$. The sample mean is the more efficient estimator because it uses all four observations equally.

---

:: id=relative-efficiency-04 kp=relative-efficiency d=2 section=relative-efficiency-sec1
? A sample $X_1, \dots, X_6$ has variance $\sigma^2$. Find $\mathrm{RE}(\hat\Theta, \overline{X})$ for the unbiased estimator $\hat\Theta = \dfrac{X_1 + X_2}{2}$. Note the order: $\hat\Theta$ is the first estimator.

**Answer:** 3

**Solution:**
**Step:** For unbiased estimators $\mathrm{RE}(\hat\Theta_1, \hat\Theta_2) = V(\hat\Theta_1)/V(\hat\Theta_2)$, so here the variance of $\hat\Theta$ goes on **top**.

**Step:** $V(\hat\Theta) = \dfrac{1 + 1}{4}\sigma^2 = \dfrac{\sigma^2}{2}$ and $V(\overline{X}) = \dfrac{\sigma^2}{6}$.

**Step:** $\mathrm{RE}(\hat\Theta, \overline{X}) = \dfrac{\sigma^2/2}{\sigma^2/6} = 3$. A value above $1$ says the second estimator, $\overline{X}$, is the more efficient one. Had we asked for $\mathrm{RE}(\overline{X}, \hat\Theta)$ the answer would be $1/3$.

---

:: id=relative-efficiency-05 kp=relative-efficiency d=3 section=relative-efficiency-sec1
? A sample $X_1, \dots, X_5$ has variance $\sigma^2$. The estimator $\hat\Theta_2 = \dfrac{3X_1 - X_2 + X_4}{3}$ is unbiased for $\mu$ (its coefficients add to $1$). Compare it with $\hat\Theta_1 = \overline{X}$.

**Input:** $V(\hat\Theta_2)$ in units of $\sigma^2$, to four decimal places:
**Answer:** 1.2222
**Input:** $\mathrm{RE}(\hat\Theta_1, \hat\Theta_2)$ to three decimal places:
**Answer:** 0.164
**Tolerance:** 0.001

**Solution:**
**Step:** For independent observations a term $cX_i$ adds $c^2\sigma^2$ to the variance, so we square each coefficient and add. A negative coefficient still contributes a positive amount, because it is squared.

**Step:** $V(\hat\Theta_2) = \dfrac{3^2 + (-1)^2 + 1^2}{3^2}\sigma^2 = \dfrac{11}{9}\sigma^2 \approx 1.2222\sigma^2$.

**Step:** $V(\hat\Theta_1) = \sigma^2/5 = 0.2\sigma^2$, and both estimators are unbiased, so $\mathrm{RE} = V(\hat\Theta_1)/V(\hat\Theta_2)$.

**Step:** $\mathrm{RE} = \dfrac{0.2}{11/9} = \dfrac{9}{55} \approx 0.164$. The sample mean is far more efficient: $\hat\Theta_2$ puts a large weight on one observation and so is very jumpy.

---

:: id=relative-efficiency-06 kp=relative-efficiency d=3 section=relative-efficiency-sec1
? A population has $\sigma = 3$, and a sample has $n = 9$. Find $\mathrm{RE}(\overline{X}, \hat\Theta)$ to three decimal places, where $\hat\Theta = \dfrac{X_1 + X_2}{2}$ is also unbiased for $\mu$.

**Answer:** 0.222
**Tolerance:** 0.001

**Solution:**
**Step:** Both estimators are unbiased, so $\mathrm{RE}(\overline{X}, \hat\Theta) = V(\overline{X})/V(\hat\Theta)$. Here $\sigma^2 = 9$.

**Step:** $V(\overline{X}) = \sigma^2/n = 9/9 = 1$.

**Step:** $V(\hat\Theta) = \dfrac{1 + 1}{4}\sigma^2 = \dfrac{9}{2} = 4.5$.

**Step:** $\mathrm{RE} = 1/4.5 = 2/9 \approx 0.222$. As a check, the answer is below $1$, as it should be: $\overline{X}$ uses nine observations, $\hat\Theta$ only two, so $\overline{X}$ should have the smaller variance.

---

:: id=relative-efficiency-07 kp=relative-efficiency d=3 section=relative-efficiency-sec1
? Two unbiased estimators of $\theta$ satisfy $\mathrm{RE}(\hat\Theta_A, \hat\Theta_B) = 0.5$. Which statements are true?

I. $V(\hat\Theta_A)$ is half of $V(\hat\Theta_B)$.

II. $\mathrm{RE}(\hat\Theta_B, \hat\Theta_A) = 2$.

III. $\hat\Theta_B$ is the more efficient estimator.

1. I only
2. II only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** For unbiased estimators $\mathrm{RE}(\hat\Theta_A, \hat\Theta_B) = V(\hat\Theta_A)/V(\hat\Theta_B)$. A value below $1$ means $\hat\Theta_A$ has the smaller variance.

**Step:** Statement I: $V_A/V_B = 0.5$ means $V_A = 0.5\,V_B$, so $V_A$ is half of $V_B$. True.

**Step:** Statement II: swapping the two estimators inverts the ratio, so $\mathrm{RE}(\hat\Theta_B, \hat\Theta_A) = 1/0.5 = 2$. True.

**Step:** Statement III: a smaller variance is better, and $\hat\Theta_A$ has it, so $\hat\Theta_A$ is the more efficient estimator. False.

**Step:** Only I and II are true, which is option 3.

---

:: id=relative-efficiency-08 kp=relative-efficiency d=2 section=relative-efficiency-sec2
? A population is normal $N(\mu, \sigma^2)$. Which of the following is the MVUE of $\mu$, the unbiased estimator with the smallest variance of all?

1. The first observation $X_1$.
2. The sample median.
3. The midrange $\dfrac{X_{\min} + X_{\max}}{2}$.
4. The sample mean $\overline{X}$.
5. No such estimator exists.

**Correct:** 4

**Solution:**
**Step:** The MVUE is, by definition, the unbiased estimator whose variance is smaller than that of every other unbiased estimator. For the mean of a normal population that estimator is the sample mean $\overline{X}$, with variance $\sigma^2/n$.

**Step:** The other choices are unbiased too (the population is symmetric), but each is less efficient. $X_1$ has variance $\sigma^2$, which is $n$ times larger. The median has variance about $\pi\sigma^2/(2n)$, which is $1.57$ times larger. The midrange uses only the two most extreme values.

**Step:** Option 5 is false: for normal data $\overline{X}$ achieves the minimum, which is why it is the standard choice.

---

:: id=relative-efficiency-09 kp=relative-efficiency d=3 section=relative-efficiency-sec1
? Two unbiased estimators satisfy $\mathrm{RE}(\hat\Theta_1, \hat\Theta_2) = 0.25$ and $V(\hat\Theta_2) = 12$. Find $V(\hat\Theta_1)$.

**Answer:** 3

**Solution:**
**Step:** For two unbiased estimators $\mathrm{RE}(\hat\Theta_1, \hat\Theta_2) = V(\hat\Theta_1)/V(\hat\Theta_2)$. We know the ratio and the denominator, so we solve for the numerator.

**Step:** Multiply both sides by $V(\hat\Theta_2)$: $V(\hat\Theta_1) = \mathrm{RE} \times V(\hat\Theta_2)$.

**Step:** Substitute the given values: $V(\hat\Theta_1) = 0.25 \times 12$.

**Step:** That gives $V(\hat\Theta_1) = 3$. Check: $3/12 = 0.25$, and $\hat\Theta_1$ has the smaller variance, as an RE below $1$ says.

---

:: id=relative-efficiency-10 kp=relative-efficiency d=1 section=relative-efficiency-sec2
? A normal sample has $n = 8$ values. Find $\mathrm{RE}(\overline{X}, X_1)$, comparing the sample mean with a single observation.

**Answer:** 0.125

**Solution:**
**Step:** Both $\overline{X}$ and $X_1$ are unbiased for $\mu$, so the relative efficiency is the ratio of variances: $V(\overline{X}) = \sigma^2/n$ and $V(X_1) = \sigma^2$.

**Step:** $\mathrm{RE}(\overline{X}, X_1) = \dfrac{\sigma^2/n}{\sigma^2} = \dfrac{1}{n}$. The $\sigma^2$ cancels.

**Step:** With $n = 8$ the value is $1/8 = 0.125$. The mean has an eighth of the variance of one observation.

---

:: id=relative-efficiency-11 kp=relative-efficiency d=2 section=relative-efficiency-sec2
? A normal population has $\sigma = 6$ and a sample has $n = 16$. Find the approximate variance of the sample median to three decimal places.

**Answer:** 3.534
**Tolerance:** 0.001

**Solution:**
**Step:** For normal data the sample median has variance $V(\tilde X) \approx \dfrac{\pi\sigma^2}{2n}$, a large-sample approximation. Here $\sigma^2 = 36$ and $n = 16$.

**Step:** Substitute: $V(\tilde X) = \dfrac{\pi \cdot 36}{2 \cdot 16} = \dfrac{36\pi}{32} = 1.125\pi$.

**Step:** $1.125\pi \approx 3.534$. For comparison $V(\overline{X}) = 36/16 = 2.25$, so the median is the noisier estimator.

---

:: id=relative-efficiency-12 kp=relative-efficiency d=2 section=relative-efficiency-sec2
? A normal population has an unknown $\sigma$ and a sample has $n = 40$. Find $\mathrm{RE}(\overline{X}, \tilde X)$, the sample mean against the sample median, to three decimal places.

**Answer:** 0.637
**Tolerance:** 0.001

**Solution:**
**Step:** Both are unbiased for the centre of a normal population, so we compare variances: $V(\overline{X}) = \sigma^2/n$ and $V(\tilde X) \approx \pi\sigma^2/(2n)$.

**Step:** $\mathrm{RE}(\overline{X}, \tilde X) = \dfrac{\sigma^2/n}{\pi\sigma^2/(2n)} = \dfrac{2}{\pi}$. Both $\sigma^2$ and $n$ cancel, which is why the problem did not need to give $\sigma$.

**Step:** $2/\pi \approx 0.637$. The mean is more efficient, and this holds for every $n$.

---

:: id=relative-efficiency-13 kp=relative-efficiency d=3 section=relative-efficiency-sec2
? A normal population has $\sigma = 5$ and a sample has $n = 20$.

**Input:** The approximate variance of the sample median, to three decimal places:
**Answer:** 1.963
**Input:** $\mathrm{RE}(\overline{X}, \tilde X)$ to three decimal places:
**Answer:** 0.637
**Tolerance:** 0.001

**Solution:**
**Step:** For normal data $V(\overline{X}) = \sigma^2/n$ and $V(\tilde X) \approx \pi\sigma^2/(2n)$. With $\sigma^2 = 25$ and $n = 20$, $V(\overline{X}) = 25/20 = 1.25$.

**Step:** $V(\tilde X) = \dfrac{\pi \cdot 25}{40} = 0.625\pi \approx 1.963$.

**Step:** Both estimators are unbiased, so the relative efficiency is the ratio of the two variances.

**Step:** $\mathrm{RE}(\overline{X}, \tilde X) = 1.25/1.963 \approx 0.637$, which matches the constant $2/\pi$ from the formulas. The ratio does not change with $\sigma$ or $n$.

---

:: id=relative-efficiency-14 kp=relative-efficiency d=3 section=relative-efficiency-sec2
? A sample of $n = 25$ values comes from a normal population. Which statement about the sample mean $\overline{X}$ and the sample median $\tilde X$ as estimators of $\mu$ is correct?

1. Both are unbiased, and $V(\tilde X)$ is about $1.57$ times $V(\overline{X})$, so $\overline{X}$ is preferred.
2. Both are unbiased, and $V(\overline{X})$ is about $1.57$ times $V(\tilde X)$, so $\tilde X$ is preferred.
3. The median is biased for normal data, so it should not be used.
4. They have the same variance, because both estimate the centre of the same distribution.
5. The median is better, because it ignores extreme values.

**Correct:** 1

**Solution:**
**Step:** For a normal population $V(\overline{X}) = \sigma^2/n$ and $V(\tilde X) \approx \pi\sigma^2/(2n)$. Both are unbiased because the normal distribution is symmetric about $\mu$.

**Step:** Dividing, $V(\tilde X)/V(\overline{X}) = \pi/2 \approx 1.57$, so the median is the noisier estimator, and the mean, which is the MVUE here, is preferred.

**Step:** Option 2 inverts the ratio, and option 3 is false because the median is unbiased here.

**Step:** Option 4 ignores that variance depends on how the data are used. Option 5 is true only for heavy-tailed data, not for normal data.

---

:: id=relative-efficiency-15 kp=relative-efficiency d=4 section=relative-efficiency-sec2
? A manager sees $\mathrm{RE}(\overline{X}, \tilde X) = 2/\pi \approx 0.637$ in a textbook and concludes: "so the sample mean beats the median for every kind of data." What is wrong with this conclusion?

1. Nothing: an RE below $1$ proves the mean is better for all populations.
2. The value $0.637$ is only the large-sample limit, so it does not apply to any real data set.
3. The value $2/\pi$ was derived for normal data. Efficiency is relative to a stated population model, and for heavy-tailed data the median can have the smaller variance.
4. The ratio was inverted: $\mathrm{RE} < 1$ actually means the median is better.
5. The mean is biased for skewed data, so its variance does not matter.

**Correct:** 3

**Solution:**
**Step:** The variance formulas $\sigma^2/n$ and $\pi\sigma^2/(2n)$ both assume a **normal** population. The ratio $2/\pi$ is therefore a statement about normal data, not about all data.

**Step:** The mean is influenced by every value, so a population that produces extreme outliers often gives a very variable $\overline{X}$, while the median ignores them. For such heavy-tailed populations the median can win. That is why a relative efficiency always names its population model.

**Step:** Option 1 over-generalises, and option 2 misreads an approximation as unusable.

**Step:** Option 4 is wrong because $\mathrm{RE}(\overline{X}, \tilde X) < 1$ does mean the mean is better, for normal data. Option 5 mixes up bias and variance.

---

:: id=relative-efficiency-16 kp=relative-efficiency d=2 section=relative-efficiency-sec3
? Two unbiased estimators have $\mathrm{RE}(\hat\Theta_1, \hat\Theta_2) = 0.5$, and both variances shrink like $c/n$. How many times as many observations does $\hat\Theta_2$ need to match the precision of $\hat\Theta_1$?

**Answer:** 2

**Solution:**
**Step:** With variances $c_1/n_1$ and $c_2/n_2$, equal precision means $c_1/n_1 = c_2/n_2$, so $n_2/n_1 = c_2/c_1 = 1/\mathrm{RE}(\hat\Theta_1, \hat\Theta_2)$.

**Step:** $1/0.5 = 2$. The less efficient estimator $\hat\Theta_2$ needs twice as many observations as $\hat\Theta_1$.

**Step:** Sense check: $\mathrm{RE} < 1$ says $\hat\Theta_1$ has the smaller variance, so the other estimator must make up the difference with more data.

---

:: id=relative-efficiency-17 kp=relative-efficiency d=3 section=relative-efficiency-sec3
? A normal sample of $n = 30$ values is summarised by $\overline{X}$. How many observations would be needed if we used the sample median instead, to get the same variance? Round up to a whole number.

**Answer:** 48

**Solution:**
**Step:** For normal data $\mathrm{RE}(\overline{X}, \tilde X) = 2/\pi$, so the median needs $1/\mathrm{RE} = \pi/2 \approx 1.5708$ times as many observations as the mean.

**Step:** $30 \times 1.5708 = 47.12$.

**Step:** A sample size must be a whole number, and $47$ observations would give a slightly larger variance than the target. So we round **up** to $48$.

**Step:** The median costs about $18$ extra observations for the same precision.

---

:: id=relative-efficiency-18 kp=relative-efficiency d=2 section=relative-efficiency-sec3
? Two unbiased estimators have $\mathrm{RE}(\hat\Theta_1, \hat\Theta_2) = 0.8$, and both variances shrink like $c/n$. How many times as many observations does $\hat\Theta_2$ need to match $\hat\Theta_1$?

**Answer:** 1.25

**Solution:**
**Step:** The sample-size factor is the reciprocal of the relative efficiency: $n_2/n_1 = 1/\mathrm{RE}(\hat\Theta_1, \hat\Theta_2)$.

**Step:** Compute the reciprocal: $1/0.8 = 1.25$.

**Step:** So $\hat\Theta_2$ needs $25\%$ more observations. A relative efficiency close to $1$ means the two estimators are nearly equally good, and the factor is close to $1$ as well.

---

:: id=relative-efficiency-19 kp=relative-efficiency d=4 section=relative-efficiency-sec3
? Two unbiased estimators have variances $c_1/n$ and $c_2/n$ with $\mathrm{RE}(\hat\Theta_1, \hat\Theta_2) = 0.64$. Using $\hat\Theta_1$ with $n = 40$ gives a certain precision. How many observations does $\hat\Theta_2$ need for the same precision? Round up to a whole number.

**Answer:** 63

**Solution:**
**Step:** Equal variances need $c_1/40 = c_2/n_2$, so $n_2 = 40\,c_2/c_1 = 40/\mathrm{RE}$.

**Step:** Substitute the numbers: $n_2 = 40/0.64 = 62.5$.

**Step:** We cannot use half an observation, and $62$ would leave $\hat\Theta_2$ slightly less precise than $\hat\Theta_1$, so we round up to $63$.

**Step:** Check: $63 > 40$ is sensible, because $\hat\Theta_2$ is the less efficient estimator ($\mathrm{RE} < 1$).

---

:: id=relative-efficiency-20 kp=relative-efficiency d=4 section=relative-efficiency-sec3
? Two unbiased estimators have variances $V(\hat\Theta_1) = 6/n$ and $V(\hat\Theta_2) = 9/n$. With $\hat\Theta_1$ and $n = 48$, how large must $n$ be for $\hat\Theta_2$ to reach the same variance?

**Answer:** 72

**Solution:**
**Step:** We can compute the relative efficiency from the constants: $\mathrm{RE}(\hat\Theta_1, \hat\Theta_2) = \dfrac{6/n}{9/n} = \dfrac{2}{3}$.

**Step:** The less efficient estimator $\hat\Theta_2$ needs $1/\mathrm{RE} = 3/2$ times as many observations.

**Step:** Multiply: $48 \times 3/2 = 72$.

**Step:** Check directly: $V(\hat\Theta_1) = 6/48 = 0.125$ and $V(\hat\Theta_2) = 9/72 = 0.125$, equal as required.

---

:: id=relative-efficiency-21 kp=relative-efficiency d=3 section=relative-efficiency-sec4
? A sample of $n = 6$ values comes from a normal population. Find $\mathrm{RE}(\hat\sigma_n^2, S^2)$ for the divide-by-$n$ estimator against the sample variance, to three decimal places.

**Answer:** 0.764
**Tolerance:** 0.001

**Solution:**
**Step:** $\hat\sigma_n^2$ is biased, so we compare through the MSE. For normal data (in units of $\sigma^4$) $\mathrm{MSE}(S^2) = \dfrac{2}{n-1}$ and $\mathrm{MSE}(\hat\sigma_n^2) = \dfrac{2n-1}{n^2}$.

**Step:** With $n = 6$: $\mathrm{MSE}(S^2) = 2/5 = 0.4$ and $\mathrm{MSE}(\hat\sigma_n^2) = 11/36 \approx 0.3056$.

**Step:** $\mathrm{RE}(\hat\sigma_n^2, S^2) = \dfrac{11/36}{2/5} = \dfrac{55}{72} \approx 0.764$.

**Step:** Since $0.764 < 1$, the biased estimator is more efficient here: its smaller variance outweighs its small bias.

---

:: id=relative-efficiency-22 kp=relative-efficiency d=4 section=relative-efficiency-sec4
? A sample of $n = 4$ values comes from a normal population. Find $\mathrm{RE}(\hat\sigma_{n+1}^2, S^2)$, the divide-by-$(n+1)$ estimator against $S^2$.

**Answer:** 0.6

**Solution:**
**Step:** For normal data, in units of $\sigma^4$, $\mathrm{MSE}(S^2) = \dfrac{2}{n-1}$ and $\mathrm{MSE}(\hat\sigma_{n+1}^2) = \dfrac{2}{n+1}$. The second already combines its variance and squared bias.

**Step:** With $n = 4$: $\mathrm{MSE}(S^2) = 2/3$ and $\mathrm{MSE}(\hat\sigma_{n+1}^2) = 2/5 = 0.4$.

**Step:** Divide the two MSEs: $\mathrm{RE} = \dfrac{2/5}{2/3} = \dfrac{3}{5} = 0.6$.

**Step:** In general this ratio is $\dfrac{n-1}{n+1}$, so it is smaller for small samples and tends to $1$ as $n$ grows, when the bias stops mattering.

---

:: id=relative-efficiency-23 kp=relative-efficiency d=4 section=relative-efficiency-sec4
? For a normal sample with $n = 10$, $\mathrm{RE}(\hat\sigma_n^2, S^2) \approx 0.855$, so the biased divide-by-$n$ estimator has the smaller MSE. Which is the best reason that $S^2$ is still the standard estimator of $\sigma^2$?

1. $S^2$ has a smaller variance than $\hat\sigma_n^2$, so it is more efficient.
2. The efficiency gain is modest, the bias of $\hat\sigma_n^2$ vanishes as $n$ grows, and $S^2$ is the quantity used in later confidence intervals and tests.
3. The value $0.855$ is above $1$, so $S^2$ actually wins.
4. Bias is always worse than variance, so a biased estimator is never allowed.
5. $\hat\sigma_n^2$ cannot be computed from the data.

**Correct:** 2

**Solution:**
**Step:** A relative efficiency of $0.855$ means $\mathrm{MSE}(\hat\sigma_n^2)$ is $85.5\%$ of $\mathrm{MSE}(S^2)$, so the biased estimator really is a bit better in the MSE sense. We need a reason that is not "S² has the lower MSE".

**Step:** The efficiency gain itself is small, only about $14.5\%$ of the MSE.

**Step:** The bias $-\sigma^2/n$ vanishes as $n$ grows. And $S^2$ is unbiased and sits inside the standard confidence-interval and test procedures. Together these make $S^2$ the sensible default, even though it loses on MSE.

**Step:** Option 1 is false, since $S^2$ has the larger variance here as well as the larger MSE. Option 3 misreads $0.855$. Option 4 is a slogan, not a fact: the MSE shows variance can outweigh bias. Option 5 is absurd.

---

:: id=relative-efficiency-24 kp=relative-efficiency d=5 section=relative-efficiency-sec4
? A sample of $n = 8$ values comes from a normal population.

**Input:** $\mathrm{MSE}(\hat\sigma_{n+1}^2)$ in units of $\sigma^4$, to four decimal places:
**Answer:** 0.2222
**Input:** $\mathrm{RE}(\hat\sigma_{n+1}^2, S^2)$ to three decimal places:
**Answer:** 0.778
**Tolerance:** 0.001

**Solution:**
**Step:** For normal data the divide-by-$(n+1)$ estimator has variance $\dfrac{2(n-1)}{(n+1)^2}\sigma^4$ and bias $-\dfrac{2}{n+1}\sigma^2$, so its MSE is

$$\frac{2(n-1) + 4}{(n+1)^2}\sigma^4 = \frac{2}{n+1}\sigma^4.$$

**Step:** With $n = 8$ this is $2/9 \approx 0.2222$, in units of $\sigma^4$.

**Step:** The sample variance is the comparison estimator, so we need its MSE next.

**Step:** $S^2$ is unbiased with $\mathrm{MSE} = 2/(n-1) = 2/7 \approx 0.2857$ (in units of $\sigma^4$).

**Step:** $\mathrm{RE}(\hat\sigma_{n+1}^2, S^2) = \dfrac{2/9}{2/7} = \dfrac{7}{9} \approx 0.778$. The estimator with the **largest** bias of the three has the smallest MSE here, because the variance it saves outweighs its squared bias.

---

:: id=relative-efficiency-25 kp=relative-efficiency d=3 section=relative-efficiency-sec4
? A sample of $n = 25$ values has $\sigma^2 = 100$ and true mean $\mu = 10$. Find $\mathrm{RE}(0.8\overline{X}, \overline{X})$, the shrunken mean against the sample mean, to two decimal places.

**Answer:** 1.64
**Tolerance:** 0.005

**Solution:**
**Step:** $0.8\overline{X}$ is biased, so we compare MSEs. $\mathrm{RE}(0.8\overline{X}, \overline{X}) = \mathrm{MSE}(0.8\overline{X})/\mathrm{MSE}(\overline{X})$, with $\mathrm{MSE} = V + \mathrm{Bias}^2$.

**Step:** $\mathrm{MSE}(\overline{X}) = \sigma^2/n = 100/25 = 4$.

**Step:** For $0.8\overline{X}$ the variance is $0.64 \times 4 = 2.56$ and the bias is $(0.8 - 1)(10) = -2$, so $\mathrm{MSE} = 2.56 + 4 = 6.56$.

**Step:** $\mathrm{RE} = 6.56/4 = 1.64$. Since this is above $1$, the sample mean is the more efficient estimator at $\mu = 10$: the shrinkage added more squared bias than it saved in variance.
