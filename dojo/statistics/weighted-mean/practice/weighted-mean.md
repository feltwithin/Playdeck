:: id=weighted-mean-01 kp=weighted-mean d=1 section=weighted-mean-sec1
? The number of defects found on each of $20$ boards is tallied below:

| defects, $x_i$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| boards, $f_i$ | 6 | 9 | 3 | 2 |

Find the mean number of defects per board.

**Answer:** 1.05

**Solution:**
**Step:** Recall the mean of a frequency table:
$$\bar{x} = \frac{\sum f_i x_i}{\sum f_i},$$
where $x_i$ are the values, $f_i$ their frequencies, and $\sum f_i = n$ is the total count.
**Step:** The table says how often each value occurs, so the total number of defects is $\sum f_i x_i$, not $\sum x_i$. Multiply each value by its frequency: $0 \cdot 6 = 0$, $1 \cdot 9 = 9$, $2 \cdot 3 = 6$, $3 \cdot 2 = 6$.
**Step:** The products add to $0 + 9 + 6 + 6 = 21$ defects. The frequencies add to $6 + 9 + 3 + 2 = 20$ boards.
**Step:** Divide the total by the count: $\bar{x} = \dfrac{21}{20} = 1.05$ defects per board.

---

:: id=weighted-mean-02 kp=weighted-mean d=1 section=weighted-mean-sec1
? The cable lengths cut in a day, in centimetres, are tallied below:

| length, $x_i$ | 10 | 20 | 30 |
|---|---|---|---|
| number of cables, $f_i$ | 2 | 5 | 3 |

Find the mean length.

**Answer:** 21

**Solution:**
**Step:** Recall the mean of a frequency table:
$$\bar{x} = \frac{\sum f_i x_i}{\sum f_i},$$
where $x_i$ are the values, $f_i$ their frequencies, and $\sum f_i = n$ is the total count.
**Step:** Weight each length by how many cables have it: $10 \cdot 2 = 20$, $20 \cdot 5 = 100$, $30 \cdot 3 = 90$.
**Step:** The total length is $20 + 100 + 90 = 210$ cm, and the number of cables is $2 + 5 + 3 = 10$.
**Step:** $\bar{x} = \dfrac{210}{10} = 21$ cm. This lies between $10$ and $30$ and slightly above the middle value of $20$, as expected from the frequencies.

---

:: id=weighted-mean-03 kp=weighted-mean d=2 section=weighted-mean-sec1
? A link test counts the bit errors in each of $30$ packets:

| bit errors, $x_i$ | 0 | 1 | 2 | 3 |
|---|---|---|---|---|
| packets, $f_i$ | 14 | 9 | 5 | 2 |

Find the mean number of bit errors per packet, to two decimal places.

**Answer:** 0.83
**Tolerance:** 0.005

**Solution:**
**Step:** Recall the mean of a frequency table:
$$\bar{x} = \frac{\sum f_i x_i}{\sum f_i},$$
where $x_i$ are the values, $f_i$ their frequencies, and $\sum f_i = n$ is the total count.
**Step:** Multiply each value by its frequency: $0 \cdot 14 = 0$, $1 \cdot 9 = 9$, $2 \cdot 5 = 10$, $3 \cdot 2 = 6$.
**Step:** The total number of bit errors is $0 + 9 + 10 + 6 = 25$ across $14 + 9 + 5 + 2 = 30$ packets.
**Step:** $\bar{x} = \dfrac{25}{30} = 0.8333\ldots \approx 0.83$. Most packets have $0$ or $1$ errors, so a mean below $1$ is reasonable.

---

:: id=weighted-mean-04 kp=weighted-mean d=2 section=weighted-mean-sec1
? The number of solder voids found in each of $30$ joints is tallied below:

| voids, $x_i$ | 1 | 2 | 3 | 5 |
|---|---|---|---|---|
| joints, $f_i$ | 8 | 12 | 6 | 4 |

Find the mean number of voids per joint, to two decimal places.

**Answer:** 2.33
**Tolerance:** 0.005

**Solution:**
**Step:** Recall the mean of a frequency table:
$$\bar{x} = \frac{\sum f_i x_i}{\sum f_i},$$
where $x_i$ are the values, $f_i$ their frequencies, and $\sum f_i = n$ is the total count.
**Step:** The values in the table are not equally spaced ($4$ is missing), but that doesn't matter: each value is simply weighted by its frequency. The products are $1 \cdot 8 = 8$, $2 \cdot 12 = 24$, $3 \cdot 6 = 18$, $5 \cdot 4 = 20$.
**Step:** They add to $70$ voids. The frequencies add to $8 + 12 + 6 + 4 = 30$ joints.
**Step:** $\bar{x} = \dfrac{70}{30} = 2.333\ldots \approx 2.33$ voids per joint.

---

:: id=weighted-mean-05 kp=weighted-mean d=2 section=weighted-mean-sec2
? A reliability index combines three test scores using weights. The scores are $80$, $90$ and $70$, and their weights are $50\%$, $30\%$ and $20\%$ respectively. Find the weighted mean score.

**Answer:** 81

**Solution:**
**Step:** The weights tell us how much each score counts, so use $\bar{x} = \dfrac{\sum w_i x_i}{\sum w_i}$. Here the weights add to $50 + 30 + 20 = 100$, which makes the denominator easy.
**Step:** The weighted scores are $50 \cdot 80 = 4000$, $30 \cdot 90 = 2700$ and $20 \cdot 70 = 1400$, adding to $8100$.
**Step:** $\bar{x} = \dfrac{8100}{100} = 81$. The plain average of the three scores would be $80$; the result is higher because the highest-weighted test also had a good score.

---

:: id=weighted-mean-06 kp=weighted-mean d=2 section=weighted-mean-sec2
? A lot of $40$ units has a mean of $12.5$, and a second lot of $60$ units has a mean of $11.0$. Find the mean of all $100$ units.

**Answer:** 11.6

**Solution:**
**Step:** Recall that a mean is a total divided by a count, so total $=$ mean $\times$ count. For groups of sizes $n_1, n_2, \dots$ with means $\bar{x}_1, \bar{x}_2, \dots$, the combined mean is
$$\bar{x} = \frac{n_1 \bar{x}_1 + n_2 \bar{x}_2 + \cdots}{n_1 + n_2 + \cdots}.$$
**Step:** A mean times its count gives that lot's total. The first lot's total is $40 \times 12.5 = 500$ and the second's is $60 \times 11.0 = 660$.
**Step:** Add the totals and divide by the combined count: $\dfrac{500 + 660}{40 + 60} = \dfrac{1160}{100} = 11.6$.
**Step:** The combined mean is closer to $11.0$ than to $12.5$ because the second lot is larger. The unweighted average of the two means, $11.75$, would be wrong.

---

:: id=weighted-mean-07 kp=weighted-mean d=3 section=weighted-mean-sec2
? A buyer orders $120$ units at $\$4.50$ each, $200$ units at $\$5.25$ each and $80$ units at $\$6.00$ each. Find the mean price paid per unit.

**Answer:** 5.175
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall the weighted mean:
$$\bar{x} = \frac{\sum w_i x_i}{\sum w_i},$$
where $x_i$ are the values and $w_i$ is the weight of each (how much it counts).
**Step:** The mean price per unit is the total cost divided by the number of units, so weight each price by the quantity bought at that price.
**Step:** The costs are $120 \times 4.50 = 540$, $200 \times 5.25 = 1050$ and $80 \times 6.00 = 480$ dollars, which add to $2070$.
**Step:** The number of units is $120 + 200 + 80 = 400$.
**Step:** $\bar{x} = \dfrac{2070}{400} = 5.175$ dollars per unit. As a sanity check, the mean lies between the cheapest price ($4.50$) and the dearest ($6.00$), and just under $5.25$, the price of the biggest share of the order.

---

:: id=weighted-mean-08 kp=weighted-mean d=3 section=weighted-mean-sec1
? The number of fan failures in each of $60$ months of service is tallied below:

| failures, $x_i$ | 0 | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|---|
| months, $f_i$ | 12 | 18 | 15 | 9 | 4 | 2 |

Find the mean number of failures per month, to two decimal places.

**Answer:** 1.68
**Tolerance:** 0.005

**Solution:**
**Step:** Recall the mean of a frequency table:
$$\bar{x} = \frac{\sum f_i x_i}{\sum f_i},$$
where $x_i$ are the values, $f_i$ their frequencies, and $\sum f_i = n$ is the total count.
**Step:** Check the count first: $12 + 18 + 15 + 9 + 4 + 2 = 60$ months, which matches the statement.
**Step:** Multiply each value by its frequency: $0$, $18$, $30$, $27$, $16$ and $10$.
**Step:** The products add to $101$ failures.
**Step:** $\bar{x} = \dfrac{101}{60} = 1.6833\ldots \approx 1.68$ failures per month. This lies between $1$ and $2$, where the biggest frequencies are.

---

:: id=weighted-mean-09 kp=weighted-mean d=3 section=weighted-mean-sec2
? Three production lines have $15$, $25$ and $10$ parts in a sample, with mean masses of $8.2$ g, $7.4$ g and $9.0$ g respectively. Find the mean mass of all $50$ parts.

**Answer:** 7.96

**Solution:**
**Step:** Recall that a mean is a total divided by a count, so total $=$ mean $\times$ count. For groups of sizes $n_1, n_2, \dots$ with means $\bar{x}_1, \bar{x}_2, \dots$, the combined mean is
$$\bar{x} = \frac{n_1 \bar{x}_1 + n_2 \bar{x}_2 + \cdots}{n_1 + n_2 + \cdots}.$$
**Step:** To combine groups with different sizes, turn each mean back into a total. The totals are $15 \times 8.2 = 123$, $25 \times 7.4 = 185$ and $10 \times 9.0 = 90$ grams.
**Step:** The grand total is $123 + 185 + 90 = 398$ g, over $15 + 25 + 10 = 50$ parts.
**Step:** $\bar{x} = \dfrac{398}{50} = 7.96$ g.
**Step:** Compare with the unweighted average of the three means, $\dfrac{8.2 + 7.4 + 9.0}{3} = 8.2$. It is higher because it ignores that the $7.4$ g line has the most parts.

---

:: id=weighted-mean-10 kp=weighted-mean d=3 section=weighted-mean-sec2
? A design score is calculated from three criteria with scores $6.0$, $7.5$ and $8.0$, carrying weights $2$, $3$ and $5$. Find the weighted mean score.

**Answer:** 7.45

**Solution:**
**Step:** The weights here don't add to $100$, so we must divide by their actual sum: $\bar{x} = \dfrac{\sum w_i x_i}{\sum w_i}$ with $\sum w_i = 2 + 3 + 5 = 10$.
**Step:** The weighted scores are $2 \cdot 6.0 = 12$, $3 \cdot 7.5 = 22.5$ and $5 \cdot 8.0 = 40$.
**Step:** Add the weighted scores: $12 + 22.5 + 40 = 74.5$.
**Step:** $\bar{x} = \dfrac{74.5}{10} = 7.45$. It sits close to $8.0$ because the criterion scored $8.0$ has half of the total weight.

---

:: id=weighted-mean-11 kp=weighted-mean d=4 section=weighted-mean-sec3
? The table has one frequency missing, called $k$. The mean is $4.8$. Find $k$.

| $x_i$ | 2 | 4 | 6 | 8 |
|---|---|---|---|---|
| $f_i$ | 4 | $k$ | 6 | 2 |

**Answer:** 3

**Solution:**
**Step:** Recall the mean of a frequency table:
$$\bar{x} = \frac{\sum f_i x_i}{\sum f_i},$$
where $x_i$ are the values, $f_i$ their frequencies, and $\sum f_i = n$ is the total count.
**Step:** Write the mean in terms of $k$. The count is $n = 4 + k + 6 + 2 = 12 + k$, and the total is $2 \cdot 4 + 4k + 6 \cdot 6 + 8 \cdot 2 = 8 + 4k + 36 + 16 = 60 + 4k$.
**Step:** So $\bar{x} = \dfrac{60 + 4k}{12 + k}$, and we set this equal to $4.8$.
**Step:** Multiply both sides by the denominator: $60 + 4k = 4.8(12 + k) = 57.6 + 4.8k$.
**Step:** Collect the $k$ terms on one side: $60 - 57.6 = 4.8k - 4k$, so $2.4 = 0.8k$ and $k = 3$.
**Step:** Check: with $k = 3$ the count is $15$ and the total is $72$, and $\dfrac{72}{15} = 4.8$. ✓

---

:: id=weighted-mean-12 kp=weighted-mean d=4 section=weighted-mean-sec1
? The thickness errors of $30$ coated wafers, in micrometres, are tallied below:

| error, $x_i$ | 0.5 | 0.8 | 1.0 | 1.2 | 1.5 | 2.0 |
|---|---|---|---|---|---|---|
| wafers, $f_i$ | 4 | 7 | 10 | 6 | 2 | 1 |

Find the mean error, to two decimal places.

**Answer:** 0.99
**Tolerance:** 0.005

**Solution:**
**Step:** Recall the mean of a frequency table:
$$\bar{x} = \frac{\sum f_i x_i}{\sum f_i},$$
where $x_i$ are the values, $f_i$ their frequencies, and $\sum f_i = n$ is the total count.
**Step:** Confirm the frequencies add to $4 + 7 + 10 + 6 + 2 + 1 = 30$ wafers.
**Step:** Multiply each value by its frequency: $0.5 \cdot 4 = 2.0$, $0.8 \cdot 7 = 5.6$, $1.0 \cdot 10 = 10.0$, $1.2 \cdot 6 = 7.2$, $1.5 \cdot 2 = 3.0$, $2.0 \cdot 1 = 2.0$.
**Step:** The products add to $2.0 + 5.6 + 10.0 + 7.2 + 3.0 + 2.0 = 29.8$.
**Step:** $\bar{x} = \dfrac{29.8}{30} = 0.9933\ldots \approx 0.99$ $\mu$m. It is close to $1.0$, the most common value, which is plausible.

---

:: id=weighted-mean-13 kp=weighted-mean d=4 section=weighted-mean-sec2
? A lot of $30$ units has a mean of $20$. A second lot has a mean of $26$ but an unknown number of units, $n$. The mean of the two lots combined is $24$. Find $n$.

**Answer:** 60

**Solution:**
**Step:** Recall that a mean is a total divided by a count, so total $=$ mean $\times$ count. For groups of sizes $n_1, n_2$ with means $\bar{x}_1, \bar{x}_2$, the combined mean is
$$\bar{x} = \frac{n_1 \bar{x}_1 + n_2 \bar{x}_2}{n_1 + n_2}.$$
**Step:** Express the combined mean using totals. The first lot's total is $30 \times 20 = 600$ and the second's is $26n$. The combined count is $30 + n$.
**Step:** So $\dfrac{600 + 26n}{30 + n} = 24$.
**Step:** Multiply by the denominator: $600 + 26n = 24(30 + n) = 720 + 24n$.
**Step:** Collect the $n$ terms: $2n = 120$, so $n = 60$.
**Step:** Check: the second lot is twice the size of the first, so the combined mean should lie twice as close to $26$ as to $20$, i.e. at $20 + \tfrac23 \cdot 6 = 24$. ✓

---

:: id=weighted-mean-14 kp=weighted-mean d=5 section=weighted-mean-sec2
? A final score is a weighted mean of two parts. Part one scored $70$ and has weight $w$. Part two scored $90$ and has weight $1 - w$. The final score is $78$. Find $w$.

**Answer:** 0.6

**Solution:**
**Step:** Recall the weighted mean:
$$\bar{x} = \frac{\sum w_i x_i}{\sum w_i},$$
where $x_i$ are the values and $w_i$ is the weight of each (how much it counts).
**Step:** The weights $w$ and $1 - w$ add to $1$, so the weighted mean is just $70w + 90(1 - w)$, with no denominator needed.
**Step:** Set it equal to the final score: $70w + 90(1 - w) = 78$.
**Step:** Expand: $70w + 90 - 90w = 78$, which simplifies to $90 - 20w = 78$.
**Step:** Solve: $20w = 12$, so $w = 0.6$.
**Step:** Check: $70(0.6) + 90(0.4) = 42 + 36 = 78$. ✓ The final score of $78$ is closer to $70$ than to $90$, so the lower-scoring part should carry the larger weight, and $0.6 > 0.4$ agrees.

---

:: id=weighted-mean-15 kp=weighted-mean d=2 section=weighted-mean-sec1
? A distribution of component ratings has these relative frequencies:

| rating, $x_i$ | 1 | 2 | 3 |
|---|---|---|---|
| relative frequency | 0.2 | 0.5 | 0.3 |

Find the mean rating.

**Answer:** 2.1

**Solution:**
**Step:** Recall the mean of a frequency table:
$$\bar{x} = \frac{\sum f_i x_i}{\sum f_i},$$
where $x_i$ are the values and $f_i$ their frequencies. Dividing each $f_i$ by $n$ gives the relative frequencies.
**Step:** Relative frequencies are frequencies divided by $n$, so they act as weights that already add to $1$: $0.2 + 0.5 + 0.3 = 1$. That means the denominator is $1$ and the mean is just $\sum f_i x_i$.
**Step:** Compute the products: $0.2 \cdot 1 = 0.2$, $0.5 \cdot 2 = 1.0$, $0.3 \cdot 3 = 0.9$.
**Step:** Add them: $\bar{x} = 0.2 + 1.0 + 0.9 = 2.1$.

---

:: id=weighted-mean-16 kp=weighted-mean d=1 section=weighted-mean-sec2
? A quiz score of $70$ carries weight $1$ and an exam score of $90$ carries weight $3$. Find the weighted mean.

**Answer:** 85

**Solution:**
**Step:** Recall the weighted mean:
$$\bar{x} = \frac{\sum w_i x_i}{\sum w_i},$$
where $x_i$ are the values and $w_i$ is the weight of each (how much it counts).
**Step:** Weight each score by its weight and divide by the total weight: $\bar{x} = \dfrac{1 \cdot 70 + 3 \cdot 90}{1 + 3}$.
**Step:** The numerator is $70 + 270 = 340$ and the denominator is $4$.
**Step:** $\bar{x} = \dfrac{340}{4} = 85$. The result is closer to $90$ than to $70$ because the exam counts three times as much.

---

:: id=weighted-mean-17 kp=weighted-mean d=2 section=weighted-mean-sec2
? A first batch of $30$ resistors has a mean resistance of $15$ ohms, and a second batch of $10$ resistors has a mean of $19$ ohms. Find the mean resistance of all $40$ resistors.

**Answer:** 16

**Solution:**
**Step:** The batches have different sizes, so we cannot just average $15$ and $19$. The combined mean is a weighted mean, with each batch mean weighted by its size: $\bar{x} = \dfrac{n_1\bar{x}_1 + n_2\bar{x}_2}{n_1 + n_2}$.
**Step:** Each product is the total resistance of that batch: $30 \times 15 = 450$ ohms and $10 \times 19 = 190$ ohms. Together that is $640$ ohms.
**Step:** Divide by all $40$ resistors: $\bar{x} = \dfrac{640}{40} = 16$ ohms. It sits closer to $15$, because three times as many resistors have that mean.

---

:: id=weighted-mean-18 kp=weighted-mean d=2 section=weighted-mean-sec1
? The number of retries needed by each of $20$ network requests is tallied below:

| retries, $x_i$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| requests, $f_i$ | 3 | 7 | 6 | 4 |

Find the mean number of retries per request.

**Answer:** 2.55

**Solution:**
**Step:** For a frequency table, $\bar{x} = \dfrac{\sum f_i x_i}{\sum f_i}$: each value counts as many times as its frequency says.
**Step:** Multiply each value by its frequency: $1 \cdot 3 = 3$, $2 \cdot 7 = 14$, $3 \cdot 6 = 18$ and $4 \cdot 4 = 16$. These add to $51$ retries in total.
**Step:** The frequencies add to $3 + 7 + 6 + 4 = 20$ requests, which matches the $20$ in the question.
**Step:** $\bar{x} = \dfrac{51}{20} = 2.55$ retries per request. A common slip is to average the four values $1, 2, 3, 4$ and get $2.5$, which ignores how often each occurs.

---

:: id=weighted-mean-19 kp=weighted-mean d=3 section=weighted-mean-sec3
? The table has one frequency missing, called $k$. The mean is $2.4$. Find $k$.

| value, $x_i$ | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| frequency, $f_i$ | 4 | $k$ | 6 | 2 |

**Answer:** 3

**Solution:**
**Step:** Write the mean of the table in terms of $k$: $\bar{x} = \dfrac{\sum f_i x_i}{\sum f_i}$, then set it equal to $2.4$ and solve.
**Step:** The total is $\sum f_i x_i = 1(4) + 2k + 3(6) + 4(2) = 4 + 2k + 18 + 8 = 30 + 2k$. The count is $\sum f_i = 4 + k + 6 + 2 = 12 + k$.
**Step:** So $\dfrac{30 + 2k}{12 + k} = 2.4$. Multiply both sides by $12 + k$: $30 + 2k = 28.8 + 2.4k$.
**Step:** Collect terms: $30 - 28.8 = 2.4k - 2k$, so $1.2 = 0.4k$ and $k = 3$. Check: $\dfrac{30 + 6}{15} = \dfrac{36}{15} = 2.4$.

---

:: id=weighted-mean-20 kp=weighted-mean d=4 section=weighted-mean-sec2
? Three teams take the same test. Team A has $20$ members with a mean score of $50$, team B has $30$ members with a mean of $60$, and team C has $50$ members. The mean score of all $100$ members is $62$. Find the mean score of team C.

**Answer:** 68

**Solution:**
**Step:** The overall mean is the weighted mean of the team means: $\bar{x} = \dfrac{20(50) + 30(60) + 50m}{100}$, where $m$ is the unknown mean of team C.
**Step:** Work with totals instead of means. All $100$ members scored $100 \times 62 = 6200$ points in total.
**Step:** Teams A and B scored $20 \times 50 = 1000$ and $30 \times 60 = 1800$ points, so together $2800$ points.
**Step:** Team C must have scored the rest: $6200 - 2800 = 3400$ points across its $50$ members.
**Step:** So $m = \dfrac{3400}{50} = 68$. Check: C's mean is above $62$, as it must be to pull the overall mean above A's and B's means.
