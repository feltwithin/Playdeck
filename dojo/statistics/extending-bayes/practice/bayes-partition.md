:: id=bayes-partition-01 kp=bayes-partition d=1 section=bayes-partition-sec1
? Events $A_1, A_2, A_3$ form a partition. The probabilities are

$P(A_1) = 0.5$ and $P(B \mid A_1) = 0.2$,

$P(A_2) = 0.3$ and $P(B \mid A_2) = 0.4$,

$P(A_3) = 0.2$ and $P(B \mid A_3) = 0.1$.

Find $P(A_1 \mid B)$ as an exact fraction.

**Answer:** \frac{5}{12}

**Solution:**
**Step:** Recall Bayes' theorem for a partition $A_1, \dots, A_k$ (events that cannot overlap and together cover every outcome):
$$P(A_j \mid B) = \frac{P(B \mid A_j)\,P(A_j)}{\sum_{i=1}^{k} P(B \mid A_i)\,P(A_i)}.$$
**Step:** The three events cover everything without overlap, so Bayes' theorem uses the sum over all three cases in the denominator.
**Step:** Multiply each prior by its likelihood: $0.5 \times 0.2 = 0.10$, $0.3 \times 0.4 = 0.12$ and $0.2 \times 0.1 = 0.02$.
**Step:** Add the products to get $P(B) = 0.10 + 0.12 + 0.02 = 0.24$.
**Step:** The posterior is the share of case 1:

$$P(A_1 \mid B) = \frac{0.10}{0.24} = \frac{5}{12}.$$

---

:: id=bayes-partition-02 kp=bayes-partition d=1 section=bayes-partition-sec1
? Events $A_1, A_2, A_3$ form a partition. The probabilities are

$P(A_1) = 0.2$ and $P(B \mid A_1) = 0.5$,

$P(A_2) = 0.3$ and $P(B \mid A_2) = 0.4$,

$P(A_3) = 0.5$ and $P(B \mid A_3) = 0.2$.

Find $P(A_2 \mid B)$.

**Answer:** 0.375

**Solution:**
**Step:** Recall Bayes' theorem for a partition $A_1, \dots, A_k$ (events that cannot overlap and together cover every outcome):
$$P(A_j \mid B) = \frac{P(B \mid A_j)\,P(A_j)}{\sum_{i=1}^{k} P(B \mid A_i)\,P(A_i)}.$$
**Step:** The question asks for one case of a partition given the evidence $B$, so we use the partition form of Bayes' theorem.
**Step:** The three products are $0.2 \times 0.5 = 0.10$, $0.3 \times 0.4 = 0.12$ and $0.5 \times 0.2 = 0.10$.
**Step:** They add to $P(B) = 0.32$.
**Step:** Case 2 has the product $0.12$, so $P(A_2 \mid B) = \dfrac{0.12}{0.32} = 0.375$.

---

:: id=bayes-partition-03 kp=bayes-partition d=1 section=bayes-partition-sec1
? Events $A_1, A_2, A_3$ form a partition. The probabilities are

$P(A_1) = 0.5$ and $P(B \mid A_1) = 0.3$,

$P(A_2) = 0.3$ and $P(B \mid A_2) = 0.6$,

$P(A_3) = 0.2$ and $P(B \mid A_3) = 0.9$.

Find $P(A_3 \mid B)$. Give your answer to 4 decimal places.

**Answer:** 0.3529
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall Bayes' theorem for a partition $A_1, \dots, A_k$ (events that cannot overlap and together cover every outcome):
$$P(A_j \mid B) = \frac{P(B \mid A_j)\,P(A_j)}{\sum_{i=1}^{k} P(B \mid A_i)\,P(A_i)}.$$
**Step:** We want the posterior of case 3, so the numerator is case 3's prior times its likelihood.
**Step:** The products are $0.5 \times 0.3 = 0.15$, $0.3 \times 0.6 = 0.18$ and $0.2 \times 0.9 = 0.18$, and they add to $0.51$.
**Step:** $P(A_3 \mid B) = \dfrac{0.18}{0.51} = \dfrac{6}{17} \approx 0.3529$.

---

:: id=bayes-partition-04 kp=bayes-partition d=2 section=bayes-partition-sec1
? Events $A_1, A_2, A_3$ form a partition, and we know

$P(B \mid A_1) = 0.2$,

$P(A_2) = 0.3$ and $P(B \mid A_2) = 0.5$,

$P(A_3) = 0.5$ and $P(B \mid A_3) = 0.4$.

Find $P(A_1 \mid B)$. Give your answer to 4 decimal places.

**Answer:** 0.1026
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that the priors of a partition add to $1$, and Bayes' theorem for a partition:
$$\sum_i P(A_i) = 1, \qquad P(A_j \mid B) = \frac{P(B \mid A_j)\,P(A_j)}{\sum_i P(B \mid A_i)\,P(A_i)}.$$
**Step:** The prior of $A_1$ is missing. The events form a partition, so their probabilities add to $1$: $P(A_1) = 1 - 0.3 - 0.5 = 0.2$.
**Step:** Multiply each prior by its likelihood: $0.2 \times 0.2 = 0.04$, $0.3 \times 0.5 = 0.15$ and $0.5 \times 0.4 = 0.20$.
**Step:** The total is $P(B) = 0.04 + 0.15 + 0.20 = 0.39$.
**Step:** $P(A_1 \mid B) = \dfrac{0.04}{0.39} \approx 0.1026$.

---

:: id=bayes-partition-05 kp=bayes-partition d=2 section=bayes-partition-sec1
? Events $A_1, A_2, A_3$ form a partition, and we know

$P(A_1) = 0.4$ and $P(B \mid A_1) = 0.3$,

$P(A_2) = 0.35$ and $P(B \mid A_2) = 0.6$,

$P(B \mid A_3) = 0.1$.

Find $P(A_2 \mid B)$. Give your answer to 4 decimal places.

**Answer:** 0.5915
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that the priors of a partition add to $1$, and Bayes' theorem for a partition:
$$\sum_i P(A_i) = 1, \qquad P(A_j \mid B) = \frac{P(B \mid A_j)\,P(A_j)}{\sum_i P(B \mid A_i)\,P(A_i)}.$$
**Step:** Case 3's prior is missing. Since the three priors add to $1$, $P(A_3) = 1 - 0.4 - 0.35 = 0.25$.
**Step:** The products are $0.4 \times 0.3 = 0.12$, $0.35 \times 0.6 = 0.21$ and $0.25 \times 0.1 = 0.025$.
**Step:** They add to $P(B) = 0.355$, the probability of the evidence from all three cases together.
**Step:** The posterior is case 2's share of that total: $P(A_2 \mid B) = \dfrac{0.21}{0.355} \approx 0.5915$.

---

:: id=bayes-partition-06 kp=bayes-partition d=2 section=bayes-partition-sec1
? Events $A_1, A_2, A_3$ form a partition, and we know

$P(A_1) = 0.5$ and $P(B \mid A_1) = 0.2$,

$P(B \mid A_2) = 0.8$,

$P(A_3) = 0.3$ and $P(B \mid A_3) = 0.6$.

Find $P(A_3 \mid B)$. Give your answer to 4 decimal places.

**Answer:** 0.4091
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall that the priors of a partition add to $1$, and Bayes' theorem for a partition:
$$\sum_i P(A_i) = 1, \qquad P(A_j \mid B) = \frac{P(B \mid A_j)\,P(A_j)}{\sum_i P(B \mid A_i)\,P(A_i)}.$$
**Step:** The prior of case 2 is not given. A partition's probabilities add to $1$, so $P(A_2) = 1 - 0.5 - 0.3 = 0.2$.
**Step:** The products are $0.5 \times 0.2 = 0.10$, $0.2 \times 0.8 = 0.16$ and $0.3 \times 0.6 = 0.18$, and they add to $0.44$.
**Step:** $P(A_3 \mid B) = \dfrac{0.18}{0.44} = \dfrac{9}{22} \approx 0.4091$.

---

:: id=bayes-partition-07 kp=bayes-partition d=1 section=bayes-partition-sec1
? A die is rolled once. Which of the following is a partition of the outcomes $\{1, 2, 3, 4, 5, 6\}$?

1. $\{1, 2\}$, $\{3, 4\}$, $\{5, 6\}$
2. $\{1, 2, 3\}$, $\{3, 4\}$, $\{5, 6\}$
3. $\{1, 2\}$, $\{3, 4\}$, $\{5\}$
4. $\{1, 2, 3\}$, $\{4, 5, 6\}$, $\{6\}$
5. $\{1, 2\}$, $\{2, 3\}$, $\{4, 5, 6\}$

**Correct:** 1

**Solution:**
**Step:** Recall the definition. Events $A_1, \dots, A_k$ form a **partition** when they are mutually exclusive ($A_i \cap A_j = \emptyset$ for $i \ne j$) and together cover everything, so
$$P(A_1) + P(A_2) + \cdots + P(A_k) = 1.$$
**Step:** A partition needs two things: the events must not overlap, and together they must cover every outcome.
**Step:** Option 1 covers $1$ to $6$ exactly once each, so it works.
**Step:** The others fail. Option 2 has $3$ in two events. Option 3 never includes $6$. Option 4 has $6$ in two events. Option 5 has $2$ in two events.

---

:: id=bayes-partition-08 kp=bayes-partition d=2 section=bayes-partition-sec1
? Three shifts make $50\%$, $30\%$ and $20\%$ of the parts. Their defect rates are $2\%$, $3\%$ and $5\%$. A defective part is chosen at random. What is the probability it came from shift 2? Give an exact fraction.

**Answer:** \frac{9}{29}

**Solution:**
**Step:** Recall Bayes' theorem for a partition $S_1, \dots, S_k$ (events that cannot overlap and together cover every outcome):
$$P(S_j \mid D) = \frac{P(D \mid S_j)\,P(S_j)}{\sum_{i=1}^{k} P(D \mid S_i)\,P(S_i)}.$$
**Step:** The shifts are a partition: every part comes from exactly one. Let $S_k$ be "shift $k$" and $D$ be "defective". We want $P(S_2 \mid D)$.
**Step:** The paths into "defective" are $0.02 \times 0.5 = 0.010$, $0.03 \times 0.3 = 0.009$ and $0.05 \times 0.2 = 0.010$.
**Step:** They add to $P(D) = 0.029$.
**Step:** $P(S_2 \mid D) = \dfrac{0.009}{0.029} = \dfrac{9}{29}$. Shift 2 has the middle defect rate, and its share of the defects, about $31\%$, is just above its $30\%$ share of the output.

---

:: id=bayes-partition-09 kp=bayes-partition d=2 section=bayes-partition-sec1
? Three suppliers deliver $40\%$, $35\%$ and $25\%$ of the batches. The late rates are $10\%$, $20\%$ and $30\%$. Separately, $30\%$ of all batches are rush orders, and $50\%$ of rush batches arrive late. A late batch is chosen at random. What is the probability it is a rush order? Give your answer to 4 decimal places.

**Answer:** 0.8108
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall Bayes' theorem for a partition of order types $R_1, \dots, R_k$:
$$P(R_j \mid L) = \frac{P(L \mid R_j)\,P(R_j)}{\sum_{i=1}^{k} P(L \mid R_i)\,P(R_i)}.$$
**Step:** Let $L$ be "late" and $R$ be "rush". We want $P(R \mid L)$. The rush information gives the numerator, $P(L \mid R)P(R) = 0.5 \times 0.3 = 0.15$.
**Step:** The denominator is the total chance of being late, which comes from the three suppliers, the partition: $0.1 \times 0.4 + 0.2 \times 0.35 + 0.3 \times 0.25 = 0.04 + 0.07 + 0.075 = 0.185$.
**Step:** $P(R \mid L) = \dfrac{0.15}{0.185} \approx 0.8108$.
**Step:** Check: the numerator $0.15$ is a piece of the total $0.185$, so the answer must be below $1$.

---

:: id=bayes-partition-10 kp=bayes-partition d=2 section=bayes-partition-sec2
? Three wafer lots make $20\%$, $50\%$ and $30\%$ of the wafers. The pass rates are $90\%$, $80\%$ and $70\%$. Separately, $25\%$ of all wafers go through the new etcher, and $95\%$ of those wafers pass. A wafer that passed is chosen at random. What is the probability it went through the new etcher? Give your answer to 4 decimal places.

**Answer:** 0.3006
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall Bayes' theorem for a partition $E_1, \dots, E_k$ (events that cannot overlap and together cover every outcome):
$$P(E_j \mid P) = \frac{P(P \mid E_j)\,P(E_j)}{\sum_{i=1}^{k} P(P \mid E_i)\,P(E_i)}.$$
**Step:** Let $P$ be "passes" and $E$ be "new etcher". We want $P(E \mid P)$. The numerator is $P(P \mid E)P(E) = 0.95 \times 0.25 = 0.2375$.
**Step:** The denominator is the total pass probability from the three lots: $0.9 \times 0.2 + 0.8 \times 0.5 + 0.7 \times 0.3 = 0.18 + 0.40 + 0.21 = 0.79$.
**Step:** $P(E \mid P) = \dfrac{0.2375}{0.79} \approx 0.3006$.

---

:: id=bayes-partition-11 kp=bayes-partition d=2 section=bayes-partition-sec2
? Three server farms handle $50\%$, $30\%$ and $20\%$ of the requests. Their error rates are $1\%$, $2\%$ and $4\%$. Separately, $40\%$ of all requests come from mobile devices, and $3\%$ of mobile requests give an error. An error request is chosen at random. What is the probability it came from a mobile device? Give your answer to 4 decimal places.

**Answer:** 0.6316
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall Bayes' theorem for a partition $M_1, \dots, M_k$ (events that cannot overlap and together cover every outcome):
$$P(M_j \mid E) = \frac{P(E \mid M_j)\,P(M_j)}{\sum_{i=1}^{k} P(E \mid M_i)\,P(M_i)}.$$
**Step:** Let $E$ be "error" and $M$ be "mobile". We want $P(M \mid E)$. The mobile data give the numerator: $P(E \mid M)P(M) = 0.03 \times 0.4 = 0.012$.
**Step:** The farms are a partition, so $P(E) = 0.01 \times 0.5 + 0.02 \times 0.3 + 0.04 \times 0.2 = 0.005 + 0.006 + 0.008 = 0.019$.
**Step:** $P(M \mid E) = \dfrac{0.012}{0.019} = \dfrac{12}{19} \approx 0.6316$.
**Step:** The mobile error rate ($3\%$) is above the overall rate ($1.9\%$), so mobile requests supply more than their $40\%$ share of the errors.

---

:: id=bayes-partition-12 kp=bayes-partition d=3 section=bayes-partition-sec1
? Four events $A_1, A_2, A_3, A_4$ form a partition with

$P(A_1) = 0.1$ and $P(B \mid A_1) = 0.5$,

$P(A_2) = 0.2$ and $P(B \mid A_2) = 0.4$,

$P(A_3) = 0.3$ and $P(B \mid A_3) = 0.3$,

$P(A_4) = 0.4$ and $P(B \mid A_4) = 0.2$.

Find $P(A_3 \mid B)$.

**Answer:** 0.3

**Solution:**
**Step:** Recall Bayes' theorem for a partition $A_1, \dots, A_k$ (events that cannot overlap and together cover every outcome):
$$P(A_j \mid B) = \frac{P(B \mid A_j)\,P(A_j)}{\sum_{i=1}^{k} P(B \mid A_i)\,P(A_i)}.$$
**Step:** The partition has four cases instead of three, but nothing else changes: the denominator is the sum of all four products.
**Step:** The products are $0.1 \times 0.5 = 0.05$, $0.2 \times 0.4 = 0.08$, $0.3 \times 0.3 = 0.09$ and $0.4 \times 0.2 = 0.08$.
**Step:** Their sum is $P(B) = 0.05 + 0.08 + 0.09 + 0.08 = 0.30$.
**Step:** $P(A_3 \mid B) = \dfrac{0.09}{0.30} = 0.3$.
**Step:** Check: the four posteriors are $\tfrac{0.05}{0.3}, \tfrac{0.08}{0.3}, \tfrac{0.09}{0.3}, \tfrac{0.08}{0.3}$, and the numerators $0.05 + 0.08 + 0.09 + 0.08 = 0.30$ add to the denominator, so the posteriors add to $1$.

---

:: id=bayes-partition-13 kp=bayes-partition d=2 section=bayes-partition-sec1
? Four events $A_1, A_2, A_3, A_4$ form a partition and are equally likely. The likelihoods are $P(B \mid A_1) = 0.1$, $P(B \mid A_2) = 0.2$, $P(B \mid A_3) = 0.3$ and $P(B \mid A_4) = 0.4$. Find $P(A_4 \mid B)$.

**Answer:** 0.4

**Solution:**
**Step:** Recall Bayes' theorem for a partition $A_1, \dots, A_k$ (events that cannot overlap and together cover every outcome):
$$P(A_j \mid B) = \frac{P(B \mid A_j)\,P(A_j)}{\sum_{i=1}^{k} P(B \mid A_i)\,P(A_i)}.$$
**Step:** Four equally likely cases each have prior $\tfrac14$. The denominator is $\tfrac14(0.1 + 0.2 + 0.3 + 0.4) = \tfrac14 \cdot 1 = 0.25$.
**Step:** The numerator for case 4 is $\tfrac14 \times 0.4 = 0.1$.
**Step:** $P(A_4 \mid B) = \dfrac{0.1}{0.25} = 0.4$.
**Step:** When the priors are equal they cancel, so each posterior is just that case's likelihood divided by the sum of all the likelihoods: $\tfrac{0.4}{1.0}$.

---

:: id=bayes-partition-14 kp=bayes-partition d=2 section=bayes-partition-sec1
? Three plants make $50\%$, $30\%$ and $20\%$ of the parts, with defect rates $20\%$, $40\%$ and $10\%$ for one particular fault. Fill in the setup for the probability that a part with the fault came from plant 2. Write each term as (likelihood) $\cdot$ (prior).

**Template:** $P(A_2 \mid B) = \dfrac{\blank{0.4} \cdot \blank{0.3}}{\blank{0.2} \cdot \blank{0.5} + \blank{0.4} \cdot \blank{0.3} + \blank{0.1} \cdot \blank{0.2}}$

**Solution:**
**Step:** Recall Bayes' theorem for a partition $A_1, \dots, A_k$:
$$P(A_j \mid B) = \frac{P(B \mid A_j)\,P(A_j)}{\sum_{i=1}^{k} P(B \mid A_i)\,P(A_i)}.$$
**Step:** Bayes' theorem over a partition has the same shape every time: the numerator is the product for the case we want, and the denominator is the sum of the products for all cases.
**Step:** Each term is the likelihood times the prior. For plant 1 it is $0.2 \cdot 0.5$, for plant 2 it is $0.4 \cdot 0.3$, and for plant 3 it is $0.1 \cdot 0.2$. The numerator is plant 2's term.
**Step:** The values are $0.10$, $0.12$ and $0.02$, so the denominator is $0.24$ and $P(A_2 \mid B) = \dfrac{0.12}{0.24} = 0.5$.

---

:: id=bayes-partition-15 kp=bayes-partition d=3 section=bayes-partition-sec1
? Events $A_1, A_2, A_3$ form a partition with priors $0.4$, $0.4$ and $0.2$, and likelihoods $P(B \mid A_1) = 0.5$, $P(B \mid A_2) = 0.25$, $P(B \mid A_3) = 0.5$. Fill in all three posteriors.

**Template:** $P(A_1 \mid B) = \blank{0.5}, \quad P(A_2 \mid B) = \blank{0.25}, \quad P(A_3 \mid B) = \blank{0.25}$

**Solution:**
**Step:** Recall Bayes' theorem for a partition $A_1, \dots, A_k$ (events that cannot overlap and together cover every outcome):
$$P(A_j \mid B) = \frac{P(B \mid A_j)\,P(A_j)}{\sum_{i=1}^{k} P(B \mid A_i)\,P(A_i)}.$$
**Step:** Multiply each prior by its likelihood: $0.4 \times 0.5 = 0.20$, $0.4 \times 0.25 = 0.10$ and $0.2 \times 0.5 = 0.10$.
**Step:** The sum is $P(B) = 0.20 + 0.10 + 0.10 = 0.40$.
**Step:** Each posterior is its product divided by $0.40$: $\dfrac{0.20}{0.40} = 0.5$, $\dfrac{0.10}{0.40} = 0.25$ and $\dfrac{0.10}{0.40} = 0.25$.
**Step:** Check: the posteriors add to $0.5 + 0.25 + 0.25 = 1$, as they must for a partition.

---

:: id=bayes-partition-16 kp=bayes-partition d=2 section=bayes-partition-sec1
? Three plants make $60\%$, $30\%$ and $10\%$ of the parts, with defect rates $1\%$, $4\%$ and $10\%$. The tree shows one part. Fill in the missing branch and the path probabilities.

**Tree:** \text{Part}
- 0.6 => \text{plant 1}
  - 0.01 => \blank{0.006}
  - 0.99 => 0.594
- 0.3 => \text{plant 2}
  - 0.04 => \blank{0.012}
  - 0.96 => 0.288
- \blank{0.1} => \text{plant 3}
  - 0.1 => \blank{0.01}
  - 0.9 => 0.09

**Solution:**
**Step:** Recall that the branches leaving one node of a tree form a partition and add to $1$, and Bayes' theorem for a partition:
$$\sum_i P(T_i) = 1, \qquad P(T_j \mid B) = \frac{P(B \mid T_j)\,P(T_j)}{\sum_i P(B \mid T_i)\,P(T_i)}.$$
**Step:** The three first branches are a partition, so they add to $1$. Plant 3 makes the rest: $1 - 0.6 - 0.3 = 0.1$.
**Step:** Each path probability is the product of its branches. Plant 1 and defective: $0.6 \times 0.01 = 0.006$. Plant 2 and defective: $0.3 \times 0.04 = 0.012$. Plant 3 and defective: $0.1 \times 0.1 = 0.01$.
**Step:** The three defective paths add to $P(D) = 0.006 + 0.012 + 0.01 = 0.028$.
**Step:** The posterior for plant 2 is its path over that total: $\dfrac{0.012}{0.028} = \dfrac37$.

---

:: id=bayes-partition-17 kp=bayes-partition d=3 section=bayes-partition-sec3
? Parts come from three tools. Tool 1 makes $40\%$ of the parts and $10\%$ of them are oversize. Tool 2 makes $35\%$ and $20\%$ of them are oversize. Tool 3 makes the rest, with an unknown oversize rate. Separately, $20\%$ of all parts are sampled for inspection, $30\%$ of sampled parts are oversize, and $25\%$ of oversize parts are sampled. What is the oversize rate of tool 3?

**Answer:** 0.52

**Solution:**
**Step:** Recall Bayes' theorem, and the definition of conditional probability that it comes from:
$$P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)}, \qquad P(B \mid A) = \frac{P(A \cap B)}{P(A)}.$$
**Step:** Let $V$ be "oversize" and $R$ be "sampled". We want $P(V \mid T_3)$. The sampling data tell us $P(V)$ through Bayes' theorem: $P(R \mid V) = \dfrac{P(V \mid R)P(R)}{P(V)}$.
**Step:** Solving for $P(V)$:

$$P(V) = \frac{P(V \mid R)P(R)}{P(R \mid V)} = \frac{0.3 \times 0.2}{0.25} = 0.24.$$

**Step:** The tools are a partition with $P(T_3) = 1 - 0.4 - 0.35 = 0.25$. So $P(V) = 0.1(0.4) + 0.2(0.35) + P(V \mid T_3)(0.25) = 0.11 + 0.25\,P(V \mid T_3)$.
**Step:** Set the two expressions for $P(V)$ equal: $0.11 + 0.25\,P(V \mid T_3) = 0.24$, so $P(V \mid T_3) = \dfrac{0.13}{0.25} = 0.52$.
**Step:** Check: $0.04 + 0.07 + 0.52 \times 0.25 = 0.11 + 0.13 = 0.24$, which matches $P(V)$.

---

:: id=bayes-partition-18 kp=bayes-partition d=3 section=bayes-partition-sec3
? Three plants make $30\%$, $50\%$ and $20\%$ of the parts. Plant 1 has a $2\%$ defect rate and plant 2 has $3\%$. Plant 3's rate is unknown. Separately, $10\%$ of all parts are express orders, $6\%$ of express orders are defective, and $20\%$ of defective parts are express orders. What is the defect rate of plant 3?

**Answer:** 0.045

**Solution:**
**Step:** Recall Bayes' theorem, and the law of total probability for the denominator:
$$P(E \mid F) = \frac{P(F \mid E)\,P(E)}{P(F)}, \qquad P(F) = \sum_i P(F \mid E_i)\,P(E_i).$$
**Step:** Let $F$ be "defective" and $E$ be "express". The express data give $P(F)$ through Bayes' theorem for $P(E \mid F)$.
**Step:** Rearranged, $P(F) = \dfrac{P(F \mid E)P(E)}{P(E \mid F)} = \dfrac{0.06 \times 0.1}{0.2} = 0.03$.
**Step:** By the partition, $P(F) = 0.02(0.3) + 0.03(0.5) + x(0.2) = 0.021 + 0.2x$.
**Step:** Setting $0.021 + 0.2x = 0.03$ gives $x = \dfrac{0.009}{0.2} = 0.045$.
**Step:** Check: the weighted average $0.006 + 0.015 + 0.009 = 0.03$ matches $P(F)$, and $0.045$ is a sensible defect rate.

---

:: id=bayes-partition-19 kp=bayes-partition d=4 section=bayes-partition-sec3
? Events $A_1, A_2, A_3$ form a partition with $P(A_1) = 0.5$, $P(A_2) = 0.3$ and $P(A_3) = 0.2$. We know $P(B \mid A_1) = 0.2$, $P(B \mid A_2) = 0.4$ and $P(A_3 \mid B) = 0.25$. Find $P(B \mid A_3)$ as an exact fraction.

**Answer:** \frac{11}{30}

**Solution:**
**Step:** Recall Bayes' theorem for a partition $A_1, \dots, A_k$ (events that cannot overlap and together cover every outcome):
$$P(A_j \mid B) = \frac{P(B \mid A_j)\,P(A_j)}{\sum_{i=1}^{k} P(B \mid A_i)\,P(A_i)}.$$
**Step:** Let $x = P(B \mid A_3)$. The posterior formula for case 3 reads

$$0.25 = \frac{0.2\,x}{0.5(0.2) + 0.3(0.4) + 0.2\,x} = \frac{0.2x}{0.22 + 0.2x}.$$

**Step:** Clear the fraction by multiplying both sides by the denominator: $0.25(0.22 + 0.2x) = 0.2x$.
**Step:** Expand the left side: $0.055 + 0.05x = 0.2x$.
**Step:** Collect the $x$ terms: $0.055 = 0.15x$, so $x = \dfrac{0.055}{0.15} = \dfrac{11}{30}$.
**Step:** Check with $x = \tfrac{11}{30}$: the case-3 product is $0.2 \times \tfrac{11}{30} \approx 0.0733$, the total is $0.22 + 0.0733 = 0.2933$, and the ratio is $0.25$.

---

:: id=bayes-partition-20 kp=bayes-partition d=2 section=bayes-partition-sec1
? Three plants make $60\%$, $30\%$ and $10\%$ of the parts, with defect rates $1\%$, $4\%$ and $9\%$. A defective part is found. Which plant is the most likely source, and with what probability?

1. Plant 1, with probability $\dfrac29$
2. Plant 2, with probability $\dfrac49$
3. Plant 2, with probability $\dfrac13$
4. Plant 3, with probability $\dfrac13$
5. Plant 3, with probability $\dfrac19$

**Correct:** 2

**Solution:**
**Step:** Recall Bayes' theorem for a partition $A_1, \dots, A_k$ (events that cannot overlap and together cover every outcome):
$$P(A_j \mid B) = \frac{P(B \mid A_j)\,P(A_j)}{\sum_{i=1}^{k} P(B \mid A_i)\,P(A_i)}.$$
**Step:** The products of prior and defect rate are $0.6 \times 0.01 = 0.006$, $0.3 \times 0.04 = 0.012$ and $0.1 \times 0.09 = 0.009$.
**Step:** They add to $0.027$, so the posteriors are $\tfrac{0.006}{0.027} = \tfrac29$, $\tfrac{0.012}{0.027} = \tfrac49$ and $\tfrac{0.009}{0.027} = \tfrac13$.
**Step:** The largest is plant 2, with probability $\tfrac49$. That is option 2.
**Step:** Notice that plant 3 has the highest defect rate, but it makes only $10\%$ of the parts. The most likely source depends on prior times likelihood, not on the likelihood alone.

---

:: id=bayes-partition-21 kp=bayes-partition d=3 section=bayes-partition-sec1
? Events $A_1, A_2, A_3$ form a partition and $B$ is another event with $P(B) > 0$. Which statements are true?

I. $P(A_1 \mid B) + P(A_2 \mid B) + P(A_3 \mid B) = 1$.

II. If $P(A_2) = 0$, then $P(A_2 \mid B) = 0$.

III. The case with the largest likelihood $P(B \mid A_k)$ always has the largest posterior $P(A_k \mid B)$.

1. I only
2. II only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall Bayes' theorem for a partition $A_1, \dots, A_k$, and that its denominator is the law of total probability:
$$P(A_j \mid B) = \frac{P(B \mid A_j)\,P(A_j)}{P(B)}, \qquad P(B) = \sum_i P(B \mid A_i)\,P(A_i).$$
**Step:** Statement I. Every posterior has the same denominator $P(B)$, and the numerators add up to $P(B)$ by the law of total probability. So the posteriors add to $1$. True.
**Step:** Statement II. If the prior is $0$ the numerator $P(B \mid A_2)P(A_2)$ is $0$, so the posterior is $0$. True.
**Step:** Statement III. The posterior depends on prior *times* likelihood. A case with a large likelihood but a tiny prior can lose. For example, priors $0.9$ and $0.1$ with likelihoods $0.5$ and $0.6$ give products $0.45$ and $0.06$. False.
**Step:** I and II are true and III is false: option 3.

---

:: id=bayes-partition-22 kp=bayes-partition d=3 section=bayes-partition-sec1
? Three labs test $20\%$, $30\%$ and $50\%$ of the samples. The contamination rates they find are $10\%$, $5\%$ and $2\%$. A contaminated sample is chosen at random. What is the probability, to the nearest percent, that it was tested by lab 1? Give the percentage without the % sign.

**Answer:** 44

**Solution:**
**Step:** Recall Bayes' theorem for a partition $K_1, \dots, K_k$ (events that cannot overlap and together cover every outcome):
$$P(K_j \mid C) = \frac{P(C \mid K_j)\,P(K_j)}{\sum_{i=1}^{k} P(C \mid K_i)\,P(K_i)}.$$
**Step:** Let $K_i$ be "tested by lab $i$" and $C$ be "contaminated". The labs are a partition, and we want $P(K_1 \mid C)$.
**Step:** The products are $0.10 \times 0.20 = 0.020$, $0.05 \times 0.30 = 0.015$ and $0.02 \times 0.50 = 0.010$.
**Step:** They add to $P(C) = 0.045$.
**Step:** $P(K_1 \mid C) = \dfrac{0.020}{0.045} \approx 0.444$, or $44\%$ to the nearest percent.
**Step:** Lab 1 tests only $20\%$ of the samples but finds the most contamination per sample, so it accounts for $44\%$ of the contaminated ones.

---

:: id=bayes-partition-23 kp=bayes-partition d=2 section=bayes-partition-sec2
? Three vendors supply $30\%$, $30\%$ and $40\%$ of the chips. Their failure rates are $2\%$, $4\%$ and $6\%$. Separately, $20\%$ of all chips are military grade, and $10\%$ of military chips fail. A failed chip is chosen at random. What is the probability it is military grade? Give your answer to 4 decimal places.

**Answer:** 0.4762
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall Bayes' theorem for a partition $M_1, \dots, M_k$ (events that cannot overlap and together cover every outcome):
$$P(M_j \mid X) = \frac{P(X \mid M_j)\,P(M_j)}{\sum_{i=1}^{k} P(X \mid M_i)\,P(M_i)}.$$
**Step:** Let $X$ be "fails" and $M$ be "military". The numerator comes from the military data: $P(X \mid M)P(M) = 0.1 \times 0.2 = 0.02$.
**Step:** The denominator uses the vendors as the partition: $0.02 \times 0.3 + 0.04 \times 0.3 + 0.06 \times 0.4 = 0.006 + 0.012 + 0.024 = 0.042$.
**Step:** $P(M \mid X) = \dfrac{0.02}{0.042} = \dfrac{10}{21} \approx 0.4762$.

---

:: id=bayes-partition-24 kp=bayes-partition d=3 section=bayes-partition-sec2
? Three suppliers deliver $40\%$, $40\%$ and $20\%$ of the batches, with late rates $5\%$, $10\%$ and $20\%$. Separately, $25\%$ of batches are rush orders, and $30\%$ of rush batches arrive late. A late batch is chosen at random. What is the probability it is **not** a rush order?

**Answer:** 0.25

**Solution:**
**Step:** Recall Bayes' theorem for a partition, and the complement rule for a conditional probability:
$$P(R_j \mid L) = \frac{P(L \mid R_j)\,P(R_j)}{\sum_i P(L \mid R_i)\,P(R_i)}, \qquad P(R' \mid L) = 1 - P(R \mid L).$$
**Step:** Let $L$ be "late" and $R$ be "rush". The question asks about the complement, so we first find $P(R \mid L)$ and then subtract it from $1$.
**Step:** The denominator from the suppliers is $P(L) = 0.05(0.4) + 0.10(0.4) + 0.20(0.2) = 0.02 + 0.04 + 0.04 = 0.10$.
**Step:** The numerator is $P(L \mid R)P(R) = 0.3 \times 0.25 = 0.075$, so $P(R \mid L) = \dfrac{0.075}{0.10} = 0.75$.
**Step:** The complement is $P(R' \mid L) = 1 - 0.75 = 0.25$. A conditional probability still obeys the complement rule once the condition is fixed.

---

:: id=bayes-partition-25 kp=bayes-partition d=3 section=bayes-partition-sec1
? Events $A_1, A_2, A_3$ form a partition with $P(A_1) = 0.3$, $P(A_2) = 0.3$ and $P(A_3) = 0.4$. The likelihoods are $P(B \mid A_1) = 0.2$, $P(B \mid A_2) = 0.5$ and $P(B \mid A_3) = 0.1$. Find $P(A_1 \cup A_2 \mid B)$.

**Answer:** 0.84

**Solution:**
**Step:** Recall Bayes' theorem for a partition, and that for events that cannot overlap the posteriors of a union add:
$$P(A_j \mid B) = \frac{P(B \mid A_j)\,P(A_j)}{\sum_i P(B \mid A_i)\,P(A_i)}, \qquad P(A_1 \cup A_2 \mid B) = P(A_1 \mid B) + P(A_2 \mid B).$$
**Step:** The union of two cases is a new event. Because $A_1$ and $A_2$ do not overlap, its posterior is the sum of the two separate posteriors.
**Step:** The products are $0.3 \times 0.2 = 0.06$, $0.3 \times 0.5 = 0.15$ and $0.4 \times 0.1 = 0.04$, and they add to $P(B) = 0.25$.
**Step:** $P(A_1 \mid B) = \dfrac{0.06}{0.25} = 0.24$ and $P(A_2 \mid B) = \dfrac{0.15}{0.25} = 0.6$, so the union has posterior $0.24 + 0.6 = 0.84$.
**Step:** Check: this is the same as $1 - P(A_3 \mid B) = 1 - \dfrac{0.04}{0.25} = 1 - 0.16 = 0.84$.

---

:: id=bayes-partition-26 kp=bayes-partition d=3 section=bayes-partition-sec1
? Events $A_1, A_2, A_3$ form a partition with $P(A_1) = 0.15$, $P(A_2) = 0.25$ and $P(A_3) = 0.6$. The likelihoods are $P(B \mid A_1) = 0.8$, $P(B \mid A_2) = 0.4$ and $P(B \mid A_3) = 0.1$. Find $P(A_2 \mid B)$ to 3 decimal places.

**Answer:** 0.357
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall that the priors of a partition add to $1$, and Bayes' theorem for a partition:
$$\sum_i P(A_i) = 1, \qquad P(A_j \mid B) = \frac{P(B \mid A_j)\,P(A_j)}{\sum_i P(B \mid A_i)\,P(A_i)}.$$
**Step:** The priors add to $0.15 + 0.25 + 0.6 = 1$, so they do form a partition. We use the partition form of Bayes' theorem.
**Step:** The products are $0.15 \times 0.8 = 0.12$, $0.25 \times 0.4 = 0.10$ and $0.6 \times 0.1 = 0.06$.
**Step:** The total is $P(B) = 0.12 + 0.10 + 0.06 = 0.28$.
**Step:** $P(A_2 \mid B) = \dfrac{0.10}{0.28} \approx 0.357$.
**Step:** Case 3 is the most common ($60\%$) but the least likely to produce $B$, so after seeing $B$ it drops to $\tfrac{0.06}{0.28} \approx 21\%$.

---

:: id=bayes-partition-27 kp=bayes-partition d=2 section=bayes-partition-sec1
? Events $A_1, A_2, A_3$ form a partition. Which expression equals $P(A_2 \mid B)$?

1. $\dfrac{P(B \mid A_2)P(A_2)}{P(B \mid A_1) + P(B \mid A_2) + P(B \mid A_3)}$
2. $\dfrac{P(B \mid A_2)P(A_2)}{P(B \mid A_1)P(A_1) + P(B \mid A_2)P(A_2) + P(B \mid A_3)P(A_3)}$
3. $\dfrac{P(B \mid A_2)P(A_2)}{P(A_1) + P(A_2) + P(A_3)}$
4. $\dfrac{P(A_2)}{P(B \mid A_1)P(A_1) + P(B \mid A_2)P(A_2) + P(B \mid A_3)P(A_3)}$
5. $\dfrac{P(B \mid A_2)}{P(B \mid A_1)P(A_1) + P(B \mid A_2)P(A_2) + P(B \mid A_3)P(A_3)}$

**Correct:** 2

**Solution:**
**Step:** Recall Bayes' theorem for a partition $A_1, \dots, A_k$:
$$P(A_2 \mid B) = \frac{P(B \mid A_2)\,P(A_2)}{P(B)}, \qquad P(B) = \sum_{i=1}^{k} P(B \mid A_i)\,P(A_i).$$
**Step:** Bayes' theorem puts $P(B \mid A_2)P(A_2)$ on top, and the probability of the evidence $P(B)$ on the bottom.
**Step:** For a partition, the law of total probability gives $P(B) = \sum_i P(B \mid A_i)P(A_i)$, which has a *product* for each case. That is option 2.
**Step:** The others go wrong in the denominator or numerator. Options 1 and 3 add the likelihoods or priors without multiplying. Option 3's denominator is just $1$. Options 4 and 5 drop a factor from the numerator.

---

:: id=bayes-partition-28 kp=bayes-partition d=2 section=bayes-partition-sec1
? A machine fault has four possible causes with probabilities $0.4$, $0.3$, $0.2$ and $0.1$. A certain warning light comes on with probability $0.1$, $0.2$, $0.3$ and $0.5$ under causes 1 to 4. The light comes on. What is the probability the cause is cause 4? Give your answer to 4 decimal places.

**Answer:** 0.2381
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall Bayes' theorem for a partition $C_1, \dots, C_k$ (events that cannot overlap and together cover every outcome):
$$P(C_j \mid E) = \frac{P(E \mid C_j)\,P(C_j)}{\sum_{i=1}^{k} P(E \mid C_i)\,P(C_i)}.$$
**Step:** The four causes are a partition. For each, multiply the cause probability by the chance of the light: $0.4 \times 0.1 = 0.04$, $0.3 \times 0.2 = 0.06$, $0.2 \times 0.3 = 0.06$ and $0.1 \times 0.5 = 0.05$.
**Step:** The total is $P(\text{light}) = 0.04 + 0.06 + 0.06 + 0.05 = 0.21$.
**Step:** $P(\text{cause 4} \mid \text{light}) = \dfrac{0.05}{0.21} = \dfrac{5}{21} \approx 0.2381$.
**Step:** Cause 4 is the rarest, but it is the one most likely to light the warning, which more than doubles its probability from $0.1$.

---

:: id=bayes-partition-29 kp=bayes-partition d=4 section=bayes-partition-sec1
? Events $A_1, A_2, A_3$ form a partition, and their probabilities are in the ratio $1 : 2 : 2$. The likelihoods are $P(B \mid A_1) = 0.6$, $P(B \mid A_2) = 0.3$ and $P(B \mid A_3) = 0.2$. Find $P(A_3 \mid B)$.

**Answer:** 0.25

**Solution:**
**Step:** Recall that a ratio $a : b : c$ turns into priors by dividing each part by the total, and Bayes' theorem for a partition:
$$P(A_i) = \frac{a_i}{a + b + c}, \qquad P(A_j \mid B) = \frac{P(B \mid A_j)\,P(A_j)}{\sum_i P(B \mid A_i)\,P(A_i)}.$$
**Step:** The ratio $1 : 2 : 2$ adds to $5$ parts, so the probabilities are $\tfrac15 = 0.2$, $\tfrac25 = 0.4$ and $\tfrac25 = 0.4$. They add to $1$, as a partition requires.
**Step:** The products are $0.2 \times 0.6 = 0.12$, $0.4 \times 0.3 = 0.12$ and $0.4 \times 0.2 = 0.08$.
**Step:** The total is $P(B) = 0.12 + 0.12 + 0.08 = 0.32$.
**Step:** $P(A_3 \mid B) = \dfrac{0.08}{0.32} = 0.25$.
**Step:** Check: the other two posteriors are $\tfrac{0.12}{0.32} = 0.375$ each, and $0.375 + 0.375 + 0.25 = 1$.

---

:: id=bayes-partition-30 kp=bayes-partition d=2 section=bayes-partition-sec1
? A lot of $1000$ units comes from three plants. Plant A made $500$ units, of which $10$ are defective. Plant B made $300$ units, of which $12$ are defective. Plant C made $200$ units, of which $18$ are defective. A defective unit is chosen at random. What is the probability it came from plant C?

**Answer:** 0.45

**Solution:**
**Step:** Recall conditional probability for counts of equally likely outcomes, which is Bayes' theorem in counting form:
$$P(A_j \mid B) = \frac{n(A_j \cap B)}{n(B)}.$$
**Step:** With counts, the condition "defective" shrinks the sample space to the defective units. There are $10 + 12 + 18 = 40$ of them.
**Step:** Of these, $18$ came from plant C, so $P(C \mid D) = \dfrac{18}{40} = 0.45$.
**Step:** The same answer comes from Bayes' theorem: $\dfrac{0.09 \times 0.2}{0.02 \times 0.5 + 0.04 \times 0.3 + 0.09 \times 0.2} = \dfrac{0.018}{0.04} = 0.45$. Counts simply skip the division by $1000$ in every term.

---

:: id=bayes-partition-31 kp=bayes-partition d=5 section=bayes-partition-sec2
? A box is one of three types. Type 1 has a red-ball chance of $0.2$, type 2 has $0.5$, and type 3 has $0.9$. A box is chosen with probabilities $0.5$, $0.3$ and $0.2$ for types 1, 2 and 3. Two balls are drawn one at a time, **with replacement**, from the chosen box, and both are red. What is the probability the box is type 3? Give your answer to 4 decimal places.

**Answer:** 0.6304
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall Bayes' theorem for a partition $A_1, \dots, A_k$, and that draws with replacement are independent, so their probabilities multiply:
$$P(A_j \mid B) = \frac{P(B \mid A_j)\,P(A_j)}{\sum_i P(B \mid A_i)\,P(A_i)}, \qquad P(R_1 \cap R_2 \mid A_j) = P(R \mid A_j)^2.$$
**Step:** The box type is the partition, and the evidence is "two reds". With replacement, the two draws are independent given the box, so the likelihood of two reds is the square of one red's probability.
**Step:** The likelihoods are $0.2^2 = 0.04$, $0.5^2 = 0.25$ and $0.9^2 = 0.81$.
**Step:** The products with the priors are $0.5 \times 0.04 = 0.02$, $0.3 \times 0.25 = 0.075$ and $0.2 \times 0.81 = 0.162$.
**Step:** The total is $P(\text{RR}) = 0.02 + 0.075 + 0.162 = 0.257$.
**Step:** $P(\text{type 3} \mid \text{RR}) = \dfrac{0.162}{0.257} \approx 0.6304$.
**Step:** Check: type 3 was the least likely box at the start ($0.2$) but gives red most often. One red draw would give $\tfrac{0.18}{0.5 \cdot 0.2 + 0.3 \cdot 0.5 + 0.18} = \tfrac{0.18}{0.43} \approx 0.42$, and a second red pushes it higher still.

---

:: id=bayes-partition-32 kp=bayes-partition d=5 section=bayes-partition-sec3
? Three machines make $25\%$, $35\%$ and $40\%$ of the parts. Machine 1 has a $4\%$ reject rate and machine 3 has $5\%$. Machine 2's rate is unknown, but a rejected part came from machine 2 with probability $0.5$. Find machine 2's reject rate as an exact fraction.

**Answer:** \frac{3}{35}

**Solution:**
**Step:** Recall Bayes' theorem for a partition $M_1, \dots, M_k$ (events that cannot overlap and together cover every outcome):
$$P(M_j \mid B) = \frac{P(B \mid M_j)\,P(M_j)}{\sum_{i=1}^{k} P(B \mid M_i)\,P(M_i)}.$$
**Step:** Let $x$ be machine 2's reject rate. The partition products are $0.25 \times 0.04 = 0.01$, $0.35\,x$ and $0.4 \times 0.05 = 0.02$.
**Step:** The posterior for machine 2 is its product over the total, and we know it equals $0.5$:

$$0.5 = \frac{0.35x}{0.01 + 0.35x + 0.02} = \frac{0.35x}{0.03 + 0.35x}.$$

**Step:** Multiply both sides by the denominator: $0.5(0.03 + 0.35x) = 0.35x$, which is $0.015 + 0.175x = 0.35x$.
**Step:** Collect the $x$ terms: $0.015 = 0.175x$, so $x = \dfrac{0.015}{0.175} = \dfrac{3}{35} \approx 0.0857$.
**Step:** Check: the machine-2 product is $0.35 \times \tfrac{3}{35} = 0.03$, which equals the other two products combined ($0.01 + 0.02$). That makes machine 2's share exactly one half.

---

:: id=bayes-partition-33 kp=bayes-partition d=3 section=bayes-partition-sec1
? Events $A_1, A_2, A_3$ form a partition, and $B$ is another event with $P(B) > 0$. Which statements are true?

I. If $P(B \mid A_1) > P(B)$, then $P(A_1 \mid B) > P(A_1)$.

II. If $P(B \mid A_1) = P(B)$, then $P(A_1 \mid B) = P(A_1)$.

III. If $P(B \mid A_1) < P(B)$, then $P(A_1 \mid B) > P(A_1)$.

1. I only
2. I and II only
3. II only
4. I and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** Recall Bayes' theorem written as an update of the prior:
$$P(A_1 \mid B) = P(A_1) \cdot \frac{P(B \mid A_1)}{P(B)}.$$
**Step:** Write the theorem as posterior = prior $\times \dfrac{P(B \mid A_1)}{P(B)}$. The sign of the change depends on whether the factor $\dfrac{P(B \mid A_1)}{P(B)}$ is above or below $1$.
**Step:** Statement I. If $P(B \mid A_1) > P(B)$ the factor is above $1$, so the posterior is larger than the prior. True.
**Step:** Statement II. If the two are equal the factor is exactly $1$, so the posterior equals the prior. True (this is independence of $A_1$ and $B$).
**Step:** Statement III. If $P(B \mid A_1) < P(B)$ the factor is below $1$, so the posterior is *smaller* than the prior. False. The answer is I and II: option 2.

---

:: id=bayes-partition-34 kp=bayes-partition d=4 section=bayes-partition-sec3
? Parts come from three presses that make $40\%$, $40\%$ and $20\%$ of the output. Press 1 scraps $5\%$ and press 3 scraps $10\%$. Press 2's scrap rate is unknown. Separately, $20\%$ of all parts are flagged by an inspector, $10\%$ of flagged parts are scrapped, and $25\%$ of scrapped parts were flagged. Find press 2's scrap rate.

**Answer:** 0.1

**Solution:**
**Step:** Recall Bayes' theorem, which links the two conditional probabilities:
$$P(S \mid F) = \frac{P(F \mid S)\,P(S)}{P(F)} \quad\Longleftrightarrow\quad P(F \mid S) = \frac{P(S \mid F)\,P(F)}{P(S)}.$$
**Step:** Let $S$ be "scrapped" and $F$ be "flagged". The flag data give $P(S)$: since $P(F \mid S) = \dfrac{P(S \mid F)P(F)}{P(S)}$, we get $P(S) = \dfrac{0.1 \times 0.2}{0.25} = 0.08$.
**Step:** The presses are a partition, so $P(S) = 0.05(0.4) + x(0.4) + 0.10(0.2) = 0.02 + 0.4x + 0.02 = 0.04 + 0.4x$.
**Step:** Equate the two expressions: $0.04 + 0.4x = 0.08$.
**Step:** Solve: $0.4x = 0.04$, so $x = 0.1$.
**Step:** Check: the weighted average is $0.02 + 0.04 + 0.02 = 0.08$, which matches $P(S)$.
