:: id=total-probability-partition-01 kp=total-probability-partition d=1 section=total-probability-partition-sec2
? A lab keeps chips in three bins holding $20$, $24$ and $16$ chips. Of these, $3$, $4$ and $5$ chips are faulty respectively. One of the chips is chosen at random. What is the probability that it is faulty? Give a fraction.

**Answer:** \frac{1}{5}

**Solution:**
**Step:** Recall the law of total probability. If $B_1, B_2, \dots, B_k$ form a partition (they cannot overlap and together cover every outcome), then
$$P(A) = \sum_{i=1}^{k} P(A \mid B_i)\,P(B_i),$$
and the weights $P(B_i)$ add to $1$.
**Step:** Each chip is in exactly one bin, so the bins form a partition and the faulty chips split into three cases: $P(F) = P(F \cap B_1) + P(F \cap B_2) + P(F \cap B_3)$.
**Step:** There are $20 + 24 + 16 = 60$ chips in all. The three terms are $\dfrac{3}{60}$, $\dfrac{4}{60}$ and $\dfrac{5}{60}$.
**Step:** Add: $\dfrac{3 + 4 + 5}{60} = \dfrac{12}{60} = \dfrac15$.

---

:: id=total-probability-partition-02 kp=total-probability-partition d=1 section=total-probability-partition-sec2
? A greenhouse has three beds with $15$, $25$ and $20$ plants. In the beds, $6$, $5$ and $4$ plants are in flower respectively. A plant is chosen at random. What is the probability that it is in flower? Give a fraction.

**Answer:** \frac{1}{4}

**Solution:**
**Step:** Recall the law of total probability. If $B_1, B_2, \dots, B_k$ form a partition (they cannot overlap and together cover every outcome), then
$$P(A) = \sum_{i=1}^{k} P(A \mid B_i)\,P(B_i),$$
and the weights $P(B_i)$ add to $1$.
**Step:** The three beds do not overlap and hold every plant, so they form a partition. The law of total probability adds the three cases.
**Step:** The total number of plants is $15 + 25 + 20 = 60$, so the terms are $\dfrac{6}{60}$, $\dfrac{5}{60}$ and $\dfrac{4}{60}$.
**Step:** $P(\text{flower}) = \dfrac{6 + 5 + 4}{60} = \dfrac{15}{60} = \dfrac14$.

---

:: id=total-probability-partition-03 kp=total-probability-partition d=1 section=total-probability-partition-sec2
? Three shifts made $30$, $45$ and $25$ boards. In the shifts, $3$, $6$ and $5$ boards failed testing respectively. One of the boards is chosen at random. What is the probability that it failed? Give a decimal.

**Answer:** 0.14

**Solution:**
**Step:** Recall the law of total probability. If $B_1, B_2, \dots, B_k$ form a partition (they cannot overlap and together cover every outcome), then
$$P(A) = \sum_{i=1}^{k} P(A \mid B_i)\,P(B_i),$$
and the weights $P(B_i)$ add to $1$.
**Step:** Each board came from exactly one shift, so the shifts form a partition and the failed boards split into three cases.
**Step:** The total is $30 + 45 + 25 = 100$ boards. The cases give $\dfrac{3}{100}$, $\dfrac{6}{100}$ and $\dfrac{5}{100}$.
**Step:** Add: $P(\text{failed}) = \dfrac{14}{100} = 0.14$.

---

:: id=total-probability-partition-04 kp=total-probability-partition d=1 section=total-probability-partition-sec2
? Events $B_1$, $B_2$ and $B_3$ form a partition of the sample space. An event $A$ has $P(A \cap B_1) = 0.12$, $P(A \cap B_2) = 0.07$ and $P(A \cap B_3) = 0.09$. Find $P(A)$.

**Answer:** 0.28

**Solution:**
**Step:** Recall the law of total probability. If $B_1, B_2, \dots, B_k$ form a partition (they cannot overlap and together cover every outcome), then
$$P(A) = \sum_{i=1}^{k} P(A \cap B_i) = \sum_{i=1}^{k} P(A \mid B_i)\,P(B_i).$$
**Step:** Because $B_1$, $B_2$ and $B_3$ do not overlap and cover everything, the event $A$ is cut into three pieces, one in each case.
**Step:** The law says $P(A) = P(A \cap B_1) + P(A \cap B_2) + P(A \cap B_3)$.
**Step:** Substitute: $0.12 + 0.07 + 0.09 = 0.28$.

---

:: id=total-probability-partition-05 kp=total-probability-partition d=2 section=total-probability-partition-sec1
? A depot holds $200$ parcels in three zones $A$, $B$ and $C$. In all, $70$ parcels are fragile. Zone $A$ has $25$ fragile parcels and zone $B$ has $30$. What is the probability that a randomly chosen parcel is fragile **and** in zone $C$? Give a fraction.

**Answer:** \frac{3}{40}

**Solution:**
**Step:** Recall the law of total probability. If $A, B, C$ form a partition (they cannot overlap and together cover every outcome), then for an event $F$
$$P(F) = P(F \cap A) + P(F \cap B) + P(F \cap C),$$
and each overlap is a rate times a weight, $P(F \cap A) = P(F \mid A)\,P(A)$.
**Step:** Let $F$ be "fragile". The zones form a partition, so $P(F) = P(F \cap A) + P(F \cap B) + P(F \cap C)$, and the unknown is the last term.
**Step:** Every probability is a count over the $200$ parcels: $\dfrac{70}{200} = \dfrac{25}{200} + \dfrac{30}{200} + P(F \cap C)$.
**Step:** Subtract: $P(F \cap C) = \dfrac{70 - 25 - 30}{200} = \dfrac{15}{200} = \dfrac{3}{40}$.

---

:: id=total-probability-partition-06 kp=total-probability-partition d=2 section=total-probability-partition-sec1
? A farm has $100$ animals across three paddocks $A$, $B$ and $C$. In all, $40\%$ of the animals are sheep. Paddock $A$ has $17$ sheep and paddock $B$ has $15$. What is the probability that a randomly chosen animal is a sheep **in paddock $C$**? Give a decimal.

**Answer:** 0.08

**Solution:**
**Step:** Recall the law of total probability. If $A, B, C$ form a partition (they cannot overlap and together cover every outcome), then for an event $S$
$$P(S) = P(S \cap A) + P(S \cap B) + P(S \cap C),$$
and each overlap is a rate times a weight, $P(S \cap A) = P(S \mid A)\,P(A)$.
**Step:** The paddocks form a partition, so $P(S) = P(S \cap A) + P(S \cap B) + P(S \cap C)$. We are told $P(S) = 0.4$, so there are $40$ sheep in all.
**Step:** The pieces are counts over $100$ animals: $0.4 = 0.17 + 0.15 + P(S \cap C)$.
**Step:** So $P(S \cap C) = 0.4 - 0.17 - 0.15 = 0.08$. That is $8$ sheep in paddock $C$, and $17 + 15 + 8 = 40$.

---

:: id=total-probability-partition-07 kp=total-probability-partition d=2 section=total-probability-partition-sec1
? A company has $60$ employees in departments $A$, $B$ and $C$. Of the employees, $27$ are women. Department $A$ has $9$ women and department $C$ has $11$. What is the probability that a randomly chosen employee is a woman **in department $B$**? Give a fraction.

**Answer:** \frac{7}{60}

**Solution:**
**Step:** Recall the law of total probability. If $A, B, C$ form a partition (they cannot overlap and together cover every outcome), then for an event $W$
$$P(W) = P(W \cap A) + P(W \cap B) + P(W \cap C),$$
and each overlap is a rate times a weight, $P(W \cap A) = P(W \mid A)\,P(A)$.
**Step:** Every employee is in exactly one department, so the law gives $P(W) = P(W \cap A) + P(W \cap B) + P(W \cap C)$.
**Step:** Substitute counts over $60$: $\dfrac{27}{60} = \dfrac{9}{60} + P(W \cap B) + \dfrac{11}{60}$.
**Step:** Then $P(W \cap B) = \dfrac{27 - 9 - 11}{60} = \dfrac{7}{60}$.

---

:: id=total-probability-partition-08 kp=total-probability-partition d=2 section=total-probability-partition-sec2
? Three factories make the same part. Factory $X$ makes $25\%$ of the parts and $4\%$ are defective. Factory $Y$ makes $45\%$ and $2\%$ are defective. Factory $Z$ makes $30\%$ and $6\%$ are defective. What is the probability that a randomly chosen part is defective?

**Answer:** 0.037

**Solution:**
**Step:** Recall the law of total probability. If $X, Y, Z$ form a partition (they cannot overlap and together cover every outcome), then
$$P(D) = P(D \mid X)\,P(X) + P(D \mid Y)\,P(Y) + P(D \mid Z)\,P(Z).$$
**Step:** The factories form a partition, so $P(D) = P(D \mid X)P(X) + P(D \mid Y)P(Y) + P(D \mid Z)P(Z)$. The shares are the weights, and they add to $0.25 + 0.45 + 0.30 = 1$.
**Step:** The defect rates are the conditional probabilities $0.04$, $0.02$ and $0.06$.
**Step:** Multiply each pair: $0.04 \times 0.25 = 0.01$, $0.02 \times 0.45 = 0.009$ and $0.06 \times 0.30 = 0.018$.
**Step:** Add: $P(D) = 0.037$. It lies between the lowest and highest rates, $0.02$ and $0.06$.

---

:: id=total-probability-partition-09 kp=total-probability-partition d=2 section=total-probability-partition-sec2
? Machines $1$, $2$ and $3$ make $40\%$, $40\%$ and $20\%$ of a plant's output. Their scrap rates are $5\%$, $3\%$ and $10\%$. What is the probability that a randomly chosen item is scrap?

**Answer:** 0.052

**Solution:**
**Step:** Recall the law of total probability. If $B_1, B_2, B_3$ form a partition (they cannot overlap and together cover every outcome), then
$$P(A) = \sum_{i=1}^{3} P(A \mid B_i)\,P(B_i),$$
and the weights $P(B_i)$ add to $1$.
**Step:** The machines are the cases, with weights $0.4$, $0.4$ and $0.2$ that add to $1$. The scrap rates are the conditional probabilities.
**Step:** The law gives $P(S) = 0.05 \times 0.4 + 0.03 \times 0.4 + 0.10 \times 0.2$.
**Step:** The terms are $0.02$, $0.012$ and $0.02$, so $P(S) = 0.052$.

---

:: id=total-probability-partition-10 kp=total-probability-partition d=2 section=total-probability-partition-sec2
? Three baskets $A$, $B$ and $C$ contain apples. The chance of picking a rotten apple from basket $A$ is $\dfrac14$, from basket $B$ is $\dfrac16$ and from basket $C$ is $\dfrac1{12}$. A basket is chosen at random, then an apple is picked from it at random. What is the probability that the apple is rotten? Give a fraction.

**Answer:** \frac{1}{6}

**Solution:**
**Step:** Recall the law of total probability. If $B_1, B_2, B_3$ form a partition (they cannot overlap and together cover every outcome), then
$$P(A) = \sum_{i=1}^{3} P(A \mid B_i)\,P(B_i),$$
and the weights $P(B_i)$ add to $1$.
**Step:** The basket is chosen at random from three, so each basket has weight $\dfrac13$. The rotten rates are the conditional probabilities.
**Step:** The law gives $P(R) = \dfrac13\left(\dfrac14 + \dfrac16 + \dfrac1{12}\right)$.
**Step:** With a common denominator of $12$ the bracket is $\dfrac{3 + 2 + 1}{12} = \dfrac12$, so $P(R) = \dfrac13 \cdot \dfrac12 = \dfrac16$.

---

:: id=total-probability-partition-11 kp=total-probability-partition d=2 section=total-probability-partition-sec2
? Machine $1$ makes $50\%$ of a plant's parts and $3\%$ of them are defective. Machine $2$ makes $30\%$ and $5\%$ of them are defective. Machine $3$ makes the remaining parts and $10\%$ of them are defective. What is the probability that a randomly chosen part is defective?

**Answer:** 0.05

**Solution:**
**Step:** Recall that the weights of a partition add to $1$, and the law of total probability:
$$\sum_i P(B_i) = 1, \qquad P(A) = \sum_i P(A \mid B_i)\,P(B_i).$$
**Step:** Machine $3$ makes whatever is left, so its weight is $1 - 0.5 - 0.3 = 0.2$. The weights of a partition always add to $1$.
**Step:** The law gives $P(D) = 0.03 \times 0.5 + 0.05 \times 0.3 + 0.10 \times 0.2$.
**Step:** The terms are $0.015$, $0.015$ and $0.02$, so $P(D) = 0.05$.

---

:: id=total-probability-partition-12 kp=total-probability-partition d=2 section=total-probability-partition-sec2
? A courier chooses one of three routes at random. The probability of a late delivery is $0.1$ on route $1$, $0.2$ on route $2$ and $0.3$ on route $3$. What is the probability that a delivery is late?

**Answer:** 0.2

**Solution:**
**Step:** Recall the law of total probability. If $B_1, B_2, B_3$ form a partition (they cannot overlap and together cover every outcome), then
$$P(A) = \sum_{i=1}^{3} P(A \mid B_i)\,P(B_i),$$
and the weights $P(B_i)$ add to $1$.
**Step:** The route is the case, and each route has weight $\dfrac13$ because it is chosen at random from three.
**Step:** The law gives $P(L) = \dfrac13(0.1) + \dfrac13(0.2) + \dfrac13(0.3) = \dfrac13(0.6)$.
**Step:** $P(L) = 0.2$. With equal weights the answer is the plain average of the three rates.

---

:: id=total-probability-partition-13 kp=total-probability-partition d=2 section=total-probability-partition-sec2
? A school has three classes making up $25\%$, $35\%$ and $40\%$ of the students. On a given day, $8\%$ of the first class, $4\%$ of the second class and $2\%$ of the third class are absent. What is the probability that a randomly chosen student is absent?

**Answer:** 0.042

**Solution:**
**Step:** Recall the law of total probability. If $B_1, B_2, B_3$ form a partition (they cannot overlap and together cover every outcome), then
$$P(A) = \sum_{i=1}^{3} P(A \mid B_i)\,P(B_i),$$
and the weights $P(B_i)$ add to $1$.
**Step:** The classes form a partition, with weights $0.25$, $0.35$ and $0.40$. The absence rates are the conditional probabilities $0.08$, $0.04$ and $0.02$.
**Step:** The law gives $P(\text{absent}) = 0.08 \times 0.25 + 0.04 \times 0.35 + 0.02 \times 0.40$.
**Step:** The terms are $0.02$, $0.014$ and $0.008$, so the total is $0.042$.

---

:: id=total-probability-partition-14 kp=total-probability-partition d=2 section=total-probability-partition-sec2
? Half of a company's orders are standard, one third are express and one sixth are international. The fractions that arrive late are $\dfrac1{10}$ for standard, $\dfrac15$ for express and $\dfrac14$ for international. What is the probability that a randomly chosen order arrives late? Give a fraction.

**Answer:** \frac{19}{120}

**Solution:**
**Step:** Recall the law of total probability. If $B_1, B_2, B_3$ form a partition (they cannot overlap and together cover every outcome), then
$$P(A) = \sum_{i=1}^{3} P(A \mid B_i)\,P(B_i),$$
and the weights $P(B_i)$ add to $1$.
**Step:** The three kinds of order are a partition with weights $\dfrac12$, $\dfrac13$ and $\dfrac16$, which add to $1$. The late rates are the conditional probabilities.
**Step:** The law gives $P(L) = \dfrac1{10} \cdot \dfrac12 + \dfrac15 \cdot \dfrac13 + \dfrac14 \cdot \dfrac16 = \dfrac1{20} + \dfrac1{15} + \dfrac1{24}$.
**Step:** With a common denominator of $120$: $\dfrac{6}{120} + \dfrac{8}{120} + \dfrac{5}{120} = \dfrac{19}{120}$.

---

:: id=total-probability-partition-15 kp=total-probability-partition d=2 section=total-probability-partition-sec2
? Sensors of type $A$, $B$ and $C$ make up $20\%$, $50\%$ and $30\%$ of a fleet. In a year, $5\%$ of type $A$, $2\%$ of type $B$ and $10\%$ of type $C$ sensors need repair. What is the probability that a randomly chosen sensor needs repair?

**Answer:** 0.05

**Solution:**
**Step:** Recall the law of total probability. If $B_1, B_2, B_3$ form a partition (they cannot overlap and together cover every outcome), then
$$P(A) = \sum_{i=1}^{3} P(A \mid B_i)\,P(B_i),$$
and the weights $P(B_i)$ add to $1$.
**Step:** The three types are a partition with weights $0.2$, $0.5$ and $0.3$. The repair rates are the conditional probabilities.
**Step:** The law gives $P(R) = 0.05 \times 0.2 + 0.02 \times 0.5 + 0.10 \times 0.3$.
**Step:** The terms are $0.01$, $0.01$ and $0.03$, so $P(R) = 0.05$.

---

:: id=total-probability-partition-16 kp=total-probability-partition d=3 section=total-probability-partition-sec3
? A trainer splits a class into groups $A$, $B$ and $C$ with $30\%$, $40\%$ and $30\%$ of the students. In group $A$, $10\%$ get the top grade, and in group $B$, $20\%$ do. Overall, $20\%$ of the class get the top grade. What is the probability that a student chosen from group $C$ gets the top grade?

**Answer:** 0.3

**Solution:**
**Step:** Recall the law of total probability. If $A, B, C$ form a partition (they cannot overlap and together cover every outcome), then
$$P(T) = P(T \mid A)\,P(A) + P(T \mid B)\,P(B) + P(T \mid C)\,P(C).$$
**Step:** Let $T$ be "top grade". We want $P(T \mid C)$. Write the law over the partition and leave the last rate as the unknown $x$: $P(T) = P(T \mid A)P(A) + P(T \mid B)P(B) + x\,P(C)$.
**Step:** Substitute: $0.2 = 0.1 \times 0.3 + 0.2 \times 0.4 + x \times 0.3$. The known terms are $0.03$ and $0.08$.
**Step:** So $0.2 = 0.11 + 0.3x$, which gives $0.3x = 0.09$.
**Step:** Divide by $0.3$: $x = 0.3$. Check: $0.11 + 0.3 \times 0.3 = 0.2$.

---

:: id=total-probability-partition-17 kp=total-probability-partition d=3 section=total-probability-partition-sec3
? At a depot, $50\%$ of the customers buy regular fuel, $30\%$ buy midgrade and $20\%$ buy premium. Sixty percent of the regular customers and $50\%$ of the midgrade customers pay by card. Overall, $55\%$ of customers pay by card. What percentage of the premium customers pay by card?

**Answer:** 50

**Solution:**
**Step:** Recall the law of total probability. If $B_1, B_2, B_3$ form a partition (they cannot overlap and together cover every outcome), then
$$P(A) = \sum_{i=1}^{3} P(A \mid B_i)\,P(B_i),$$
and the weights $P(B_i)$ add to $1$.
**Step:** Let $C$ be "pays by card". The law over the three fuel types is $P(C) = 0.6 \times 0.5 + 0.5 \times 0.3 + x \times 0.2$, where $x$ is the premium rate.
**Step:** The known terms are $0.3$ and $0.15$, which add to $0.45$. So $0.55 = 0.45 + 0.2x$.
**Step:** Then $0.2x = 0.1$, so $x = 0.5$, which is $50\%$.
**Step:** Check: $0.3 + 0.15 + 0.5 \times 0.2 = 0.55$.

---

:: id=total-probability-partition-18 kp=total-probability-partition d=3 section=total-probability-partition-sec3
? Orders go to team $A$ with probability $\dfrac12$, to team $B$ with probability $\dfrac14$ and to team $C$ with probability $\dfrac14$. One tenth of the orders handled by $A$ and one fifth of those handled by $B$ are returned. Overall, one eighth of all orders are returned. What fraction of the orders handled by $C$ are returned? Give a fraction.

**Answer:** \frac{1}{10}

**Solution:**
**Step:** Recall the law of total probability. If $B_1, B_2, B_3$ form a partition (they cannot overlap and together cover every outcome), then
$$P(A) = \sum_{i=1}^{3} P(A \mid B_i)\,P(B_i),$$
and the weights $P(B_i)$ add to $1$.
**Step:** Let $R$ be "returned". The law gives $\dfrac18 = \dfrac1{10} \cdot \dfrac12 + \dfrac15 \cdot \dfrac14 + x \cdot \dfrac14$, where $x = P(R \mid C)$.
**Step:** The known terms are $\dfrac{1}{20}$ and $\dfrac{1}{20}$, which add to $\dfrac1{10}$.
**Step:** Then $\dfrac14 x = \dfrac18 - \dfrac1{10} = \dfrac{5}{40} - \dfrac{4}{40} = \dfrac1{40}$.
**Step:** Multiply by $4$: $x = \dfrac{4}{40} = \dfrac1{10}$.

---

:: id=total-probability-partition-19 kp=total-probability-partition d=3 section=total-probability-partition-sec3
? Three baskets $A$, $B$ and $C$ contain apples. One third of the apples in $A$ and one sixth of those in $B$ are red. A basket is chosen at random, then an apple is chosen from it at random. The probability that the apple is red is $\dfrac14$. What proportion of the apples in basket $C$ are red? Give a fraction.

**Answer:** \frac{1}{4}

**Solution:**
**Step:** Recall the law of total probability. If $B_1, B_2, B_3$ form a partition (they cannot overlap and together cover every outcome), then
$$P(A) = \sum_{i=1}^{3} P(A \mid B_i)\,P(B_i),$$
and the weights $P(B_i)$ add to $1$.
**Step:** The basket is chosen at random from three, so each weight is $\dfrac13$. Let $R$ be "red" and $x = P(R \mid C)$.
**Step:** The law gives $\dfrac14 = \dfrac13\left(\dfrac13 + \dfrac16 + x\right)$. Multiply both sides by $3$ to clear the $\dfrac13$: $\dfrac34 = \dfrac13 + \dfrac16 + x$.
**Step:** The known rates add to $\dfrac13 + \dfrac16 = \dfrac12$, so $x = \dfrac34 - \dfrac12 = \dfrac14$.
**Step:** Check: the average of $\dfrac13$, $\dfrac16$ and $\dfrac14$ is $\dfrac13\cdot\dfrac{4 + 2 + 3}{12} = \dfrac14$.

---

:: id=total-probability-partition-20 kp=total-probability-partition d=3 section=total-probability-partition-sec2
? A part is chosen at random from a plant's output. Which of the following collections of events form a partition of the sample space?

I. "made by plant $1$", "made by plant $2$", "made by plant $3$" (each part is made by exactly one of the three plants)

II. "defective", "made by plant $1$", "made by plant $2$"

III. "lighter than $50$ g", "between $50$ g and $60$ g", "heavier than $60$ g" (a part weighing exactly $50$ g or $60$ g counts as between)

1. I only
2. III only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall the definition. Events $B_1, B_2, \dots, B_k$ form a **partition** when (1) they are mutually exclusive, $B_i \cap B_j = \emptyset$ for $i \ne j$, and (2) together they cover everything, so
$$P(B_1) + P(B_2) + \cdots + P(B_k) = 1.$$
**Step:** A partition needs two things: the events cannot overlap, and together they must cover every outcome.
**Step:** Collection I: each part is made by exactly one plant, so the events do not overlap and every part is in one of them. It is a partition.
**Step:** Collection II: a part can be defective **and** made by plant $1$, so the events overlap. Also a good part from plant $3$ is in none of them. It is not a partition.
**Step:** Collection III: any weight falls in exactly one of the three ranges, with the boundary cases assigned to the middle one. It is a partition.
**Step:** Collections I and III form partitions, which is option $3$.

---

:: id=total-probability-partition-21 kp=total-probability-partition d=3 section=total-probability-partition-sec2
? Events $B_1$, $B_2$ and $B_3$ form a partition with $P(B_1) = 0.5$ and $P(B_2) = 0.3$. An event $A$ has $P(A \mid B_1) = 0.2$, $P(A \mid B_2) = 0.4$ and $P(A \mid B_3) = 0.6$. Which statements are true?

I. $P(B_3) = 0.2$

II. $P(A) = 0.34$

III. $P(A) = 0.4$

1. I only
2. III only
3. II only
4. I and II only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** Recall that the weights of a partition add to $1$, and the law of total probability:
$$\sum_i P(B_i) = 1, \qquad P(A) = \sum_i P(A \mid B_i)\,P(B_i).$$
**Step:** Statement I: the weights of a partition add to $1$, so $P(B_3) = 1 - 0.5 - 0.3 = 0.2$. True.
**Step:** Statement II: the law gives $P(A) = 0.2 \times 0.5 + 0.4 \times 0.3 + 0.6 \times 0.2 = 0.1 + 0.12 + 0.12 = 0.34$. True.
**Step:** Statement III, $P(A) = 0.4$, is the plain average of the three rates $\frac{0.2 + 0.4 + 0.6}{3}$. That would be right only if all three cases were equally likely, but here $B_1$ has the biggest weight, which pulls the answer toward $0.2$. False.
**Step:** I and II are true, which is option $4$.

---

:: id=total-probability-partition-22 kp=total-probability-partition d=3 section=total-probability-partition-sec2
? Four events $B_1$, $B_2$, $B_3$ and $B_4$ form a partition with probabilities $0.1$, $0.2$, $0.3$ and $0.4$. An event $A$ has $P(A \mid B_i)$ equal to $0.5$, $0.4$, $0.3$ and $0.2$ respectively. Find $P(A)$.

**Answer:** 0.3

**Solution:**
**Step:** Recall the law of total probability for a partition $B_1, \dots, B_k$:
$$P(A) = \sum_{i=1}^{k} P(A \mid B_i)\,P(B_i).$$
**Step:** The law works for any number of cases in a partition. Here there are four terms. The weights add to $0.1 + 0.2 + 0.3 + 0.4 = 1$, as required.
**Step:** Multiply each rate by its weight: $0.5 \times 0.1 = 0.05$, $0.4 \times 0.2 = 0.08$, $0.3 \times 0.3 = 0.09$ and $0.2 \times 0.4 = 0.08$.
**Step:** Add: $0.05 + 0.08 + 0.09 + 0.08 = 0.3$.
**Step:** Check: $0.3$ lies between the smallest rate $0.2$ and the largest $0.5$.

---

:: id=total-probability-partition-23 kp=total-probability-partition d=3 section=total-probability-partition-sec2
? Three factories make the same part: $X$ makes $50\%$, $Y$ makes $30\%$ and $Z$ makes the rest. Defect rates are $2\%$, $4\%$ and $5\%$. The tree shows one part. Fill in the missing branch probability and the path probabilities.

**Tree:** \text{Part}
- 0.5 => \text{X}
  - 0.02 => \blank{0.01}
  - 0.98 => 0.49
- 0.3 => \text{Y}
  - 0.04 => \blank{0.012}
  - 0.96 => 0.288
- \blank{0.2} => \text{Z}
  - 0.05 => \blank{0.01}
  - 0.95 => 0.19

**Solution:**
**Step:** Recall that the branches leaving one node of a tree form a partition and add to $1$, and the law of total probability adds the paths to an outcome:
$$\sum_i P(B_i) = 1, \qquad P(A) = \sum_i P(B_i)\,P(A \mid B_i).$$
**Step:** The three first branches are a partition, so they add to $1$. Factory $Z$ makes the rest: $1 - 0.5 - 0.3 = 0.2$.
**Step:** The probability of a path is the product of its branches. Factory $X$ and defective: $0.5 \times 0.02 = 0.01$. Factory $Y$ and defective: $0.3 \times 0.04 = 0.012$.
**Step:** Factory $Z$ and defective: $0.2 \times 0.05 = 0.01$.
**Step:** The probability that a part is defective adds the three defective paths: $0.01 + 0.012 + 0.01 = 0.032$. This is the law of total probability read from the tree.

---

:: id=total-probability-partition-24 kp=total-probability-partition d=3 section=total-probability-partition-sec2
? Machines $1$, $2$ and $3$ make $20\%$, $30\%$ and $50\%$ of a plant's output. Their defect rates are $4\%$, $2\%$ and $1\%$. Fill in the law of total probability.

**Template:** $P(D) = \blank{0.04} \cdot 0.2 + \blank{0.02} \cdot \blank{0.3} + 0.01 \cdot \blank{0.5} = \blank{0.019}$

**Solution:**
**Step:** Recall the law of total probability for a partition $B_1, \dots, B_k$:
$$P(A) = \sum_{i=1}^{k} P(A \mid B_i)\,P(B_i).$$
**Step:** Each term is a defect rate times the weight of its machine. The first term is already started with weight $0.2$, so its rate is the defect rate of machine $1$, which is $0.04$.
**Step:** Machine $2$ has rate $0.02$ and weight $0.3$. Machine $3$ has weight $0.5$ (its rate $0.01$ is given).
**Step:** Evaluate: $0.04 \times 0.2 = 0.008$, $0.02 \times 0.3 = 0.006$ and $0.01 \times 0.5 = 0.005$, so $P(D) = 0.019$.
**Step:** Check: $0.019$ lies between the smallest rate $0.01$ and the largest rate $0.04$, as a weighted average must.

---

:: id=total-probability-partition-25 kp=total-probability-partition d=2 section=total-probability-partition-sec2
? A tester has three trays holding $50$ boards in total. Tray $1$ has $6$ faulty boards, tray $2$ has $7$ and tray $3$ has $5$. A board is chosen at random from all $50$. Fill in the probability that it is faulty.

**Template:** $P(F) = \dfrac{\blank{6}}{\blank{50}} + \dfrac{\blank{7}}{\blank{50}} + \dfrac{\blank{5}}{\blank{50}}$

**Solution:**
**Step:** Recall the law of total probability. If $B_1, B_2, B_3$ form a partition (they cannot overlap and together cover every outcome), then
$$P(A) = \sum_{i=1}^{3} P(A \mid B_i)\,P(B_i),$$
and the weights $P(B_i)$ add to $1$.
**Step:** The trays form a partition, so the faulty boards split into three cases and the law adds their probabilities.
**Step:** Each case is a count of faulty boards in that tray over the total of $50$ boards: $\dfrac{6}{50}$, $\dfrac{7}{50}$ and $\dfrac{5}{50}$.
**Step:** The sum is $\dfrac{6 + 7 + 5}{50} = \dfrac{18}{50} = \dfrac{9}{25}$.

---

:: id=total-probability-partition-26 kp=total-probability-partition d=4 section=total-probability-partition-sec2
? A fair die is rolled to pick an urn: a $1$ picks urn $A$, a $2$ or $3$ picks urn $B$, and a $4$, $5$ or $6$ picks urn $C$. A ball is then drawn from that urn. The probability that the ball is red is $\dfrac12$ for urn $A$, $\dfrac14$ for urn $B$ and $\dfrac15$ for urn $C$. What is the probability that the ball is red? Give a fraction.

**Answer:** \frac{4}{15}

**Solution:**
**Step:** Recall the law of total probability. If $A, B, C$ form a partition (they cannot overlap and together cover every outcome), then
$$P(E) = P(E \mid A)\,P(A) + P(E \mid B)\,P(B) + P(E \mid C)\,P(C).$$
**Step:** The weights come from the die: $P(A) = \dfrac16$, $P(B) = \dfrac26 = \dfrac13$ and $P(C) = \dfrac36 = \dfrac12$. They add to $1$, so the urns form a partition.
**Step:** The law gives $P(R) = \dfrac12 \cdot \dfrac16 + \dfrac14 \cdot \dfrac13 + \dfrac15 \cdot \dfrac12 = \dfrac1{12} + \dfrac1{12} + \dfrac1{10}$.
**Step:** With a common denominator of $60$: $\dfrac{5}{60} + \dfrac{5}{60} + \dfrac{6}{60} = \dfrac{16}{60}$.
**Step:** Simplify: $\dfrac{16}{60} = \dfrac{4}{15}$. Check: it lies between the rates $\frac15$ and $\frac12$.

---

:: id=total-probability-partition-27 kp=total-probability-partition d=4 section=total-probability-partition-sec2
? Two cards are dealt from a standard $52$-card deck, one after the other, without replacement. What is the probability that the second card is a heart? Give a fraction.

**Answer:** \frac{1}{4}

**Solution:**
**Step:** Recall the law of total probability. If $B_1, B_2, B_3$ form a partition (they cannot overlap and together cover every outcome), then
$$P(A) = \sum_{i=1}^{3} P(A \mid B_i)\,P(B_i),$$
and the weights $P(B_i)$ add to $1$.
**Step:** We do not know the first card, so split by what it was. Three cases cover every deal: the first card is a heart, a black card, or a diamond. They do not overlap and cover all $52$ cards, so they form a partition.
**Step:** The weights are $P(H_1) = \dfrac{13}{52}$, $P(\text{black}) = \dfrac{26}{52}$ and $P(\text{diamond}) = \dfrac{13}{52}$. After a heart is removed, $12$ hearts remain among $51$ cards. After a black card or a diamond is removed, all $13$ hearts remain among $51$ cards.
**Step:** The law gives $P(H_2) = \dfrac{12}{51} \cdot \dfrac{13}{52} + \dfrac{13}{51} \cdot \dfrac{26}{52} + \dfrac{13}{51} \cdot \dfrac{13}{52} = \dfrac{156 + 338 + 169}{2652}$.
**Step:** The numerator is $663$, so $P(H_2) = \dfrac{663}{2652} = \dfrac14$.
**Step:** This equals the chance that the first card is a heart. Without looking at the first card, the second card is just as likely to be a heart as the first.

---

:: id=total-probability-partition-28 kp=total-probability-partition d=4 section=total-probability-partition-sec3
? Plant $A$ makes $30\%$ of the parts and plant $B$ makes $45\%$. Plant $C$ makes the rest. Two percent of plant $A$'s parts and $4\%$ of plant $B$'s parts are defective. Overall, $4.9\%$ of all parts are defective. What is the probability that a part from plant $C$ is defective?

**Answer:** 0.1

**Solution:**
**Step:** Recall that the weights of a partition add to $1$, and the law of total probability:
$$\sum_i P(B_i) = 1, \qquad P(A) = \sum_i P(A \mid B_i)\,P(B_i).$$
**Step:** First find the missing weight. The weights of a partition add to $1$, so $P(C) = 1 - 0.3 - 0.45 = 0.25$.
**Step:** The law with the unknown $x = P(D \mid C)$ is $0.049 = 0.02 \times 0.3 + 0.04 \times 0.45 + x \times 0.25$.
**Step:** The known terms are $0.006$ and $0.018$, which add to $0.024$. So $0.25x = 0.049 - 0.024 = 0.025$.
**Step:** Divide by $0.25$: $x = 0.1$.
**Step:** Check: $0.024 + 0.1 \times 0.25 = 0.049$, and $0.049$ lies between $0.02$ and $0.1$.

---

:: id=total-probability-partition-29 kp=total-probability-partition d=5 section=total-probability-partition-sec3
? Events $B_1$, $B_2$ and $B_3$ form a partition with $P(B_1) = 0.5$, $P(B_2) = 0.3$ and $P(B_3) = 0.2$. An event $A$ has $P(A \mid B_1) = 0.1$, and $P(A \mid B_3)$ is twice $P(A \mid B_2)$. Given that $P(A) = 0.2$, find $P(A \mid B_2)$. Give a fraction.

**Answer:** \frac{3}{14}

**Solution:**
**Step:** Recall the law of total probability for a partition $B_1, B_2, B_3$:
$$P(A) = \sum_{i=1}^{3} P(A \mid B_i)\,P(B_i).$$
**Step:** Name the unknown: let $y = P(A \mid B_2)$. The condition says $P(A \mid B_3) = 2y$, so both unknown rates are written with one letter.
**Step:** The law over the partition gives $0.2 = 0.1 \times 0.5 + y \times 0.3 + 2y \times 0.2$.
**Step:** Simplify: $0.2 = 0.05 + 0.3y + 0.4y = 0.05 + 0.7y$.
**Step:** Subtract and divide: $0.7y = 0.15$, so $y = \dfrac{0.15}{0.7} = \dfrac{3}{14}$.
**Step:** Check: $P(A \mid B_3) = \dfrac{6}{14}$, and $0.05 + \dfrac{3}{14}(0.3) + \dfrac{6}{14}(0.2) = 0.05 + \dfrac{0.9 + 1.2}{14} = 0.05 + 0.15 = 0.2$.

---

:: id=total-probability-partition-30 kp=total-probability-partition d=3 section=total-probability-partition-sec3
? A teacher splits a class into groups $A$, $B$ and $C$ with $25\%$, $25\%$ and $50\%$ of the students. In group $A$, $30\%$ get the top grade, and in group $B$, $20\%$ do. Overall, $27.5\%$ of the class get the top grade. What is the probability that a student chosen from group $C$ gets the top grade?

**Answer:** 0.3

**Solution:**
**Step:** Recall the law of total probability for a partition $A, B, C$:
$$P(T) = P(T \mid A)\,P(A) + P(T \mid B)\,P(B) + P(T \mid C)\,P(C).$$
**Step:** Let $x = P(T \mid C)$. The law over the three groups reads $0.275 = 0.3 \times 0.25 + 0.2 \times 0.25 + x \times 0.5$.
**Step:** The known terms are $0.075$ and $0.05$, so they add to $0.125$.
**Step:** Then $0.5x = 0.275 - 0.125 = 0.15$, so $x = 0.3$.
**Step:** Check: $0.125 + 0.3 \times 0.5 = 0.275$, and the overall rate lies between $0.2$ and $0.3$.

---

:: id=total-probability-partition-31 kp=total-probability-partition d=3 section=total-probability-partition-sec3
? On a campus, $50\%$ of the vehicles are bikes, $40\%$ are scooters and $10\%$ are cars. Twenty percent of the bikes and $30\%$ of the scooters are electric. Overall, $25\%$ of the vehicles are electric. What percentage of the cars are electric?

**Answer:** 30

**Solution:**
**Step:** Recall the law of total probability for a partition $B_1, B_2, B_3$:
$$P(E) = \sum_{i=1}^{3} P(E \mid B_i)\,P(B_i).$$
**Step:** Let $E$ be "electric". Write the law with the car rate as the unknown $x$: $0.25 = 0.2 \times 0.5 + 0.3 \times 0.4 + x \times 0.1$.
**Step:** The known terms are $0.1$ and $0.12$, which add to $0.22$.
**Step:** So $0.1x = 0.25 - 0.22 = 0.03$, and $x = 0.3$, which is $30\%$.
**Step:** Check: $0.22 + 0.3 \times 0.1 = 0.25$.

---

:: id=total-probability-partition-32 kp=total-probability-partition d=2 section=total-probability-partition-sec2
? Three bags are equally likely to be chosen. Bag $1$ has $2$ red balls among $5$, bag $2$ has $1$ red ball among $2$, and bag $3$ has $3$ red balls among $10$. A bag is chosen, then a ball is drawn from it at random. What is the probability that the ball is red? Give a fraction.

**Answer:** \frac{2}{5}

**Solution:**
**Step:** Recall the law of total probability. If $B_1, B_2, B_3$ form a partition (they cannot overlap and together cover every outcome), then
$$P(A) = \sum_{i=1}^{3} P(A \mid B_i)\,P(B_i),$$
and the weights $P(B_i)$ add to $1$.
**Step:** Each bag has weight $\dfrac13$. The red rates inside the bags are $P(R \mid 1) = \dfrac25$, $P(R \mid 2) = \dfrac12$ and $P(R \mid 3) = \dfrac3{10}$.
**Step:** The law gives $P(R) = \dfrac13\left(\dfrac25 + \dfrac12 + \dfrac{3}{10}\right)$.
**Step:** With a common denominator of $10$ the bracket is $\dfrac{4 + 5 + 3}{10} = \dfrac{12}{10}$, so $P(R) = \dfrac13 \cdot \dfrac{12}{10} = \dfrac{12}{30} = \dfrac25$.
