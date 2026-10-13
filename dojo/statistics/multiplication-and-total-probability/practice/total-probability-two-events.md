:: id=total-probability-two-events-01 kp=total-probability-two-events d=1 section=total-probability-two-events-sec1
? Shipment $X$ has $18$ chips, of which $3$ are faulty. Shipment $Y$ has $12$ chips, of which $2$ are faulty. The chips are mixed and one is chosen at random. What is the probability that it is faulty? Give a fraction.

**Answer:** \frac{1}{6}

**Solution:**
**Step:** Recall the law of total probability for two cases $B$ and $B'$ that cannot overlap and cover everything:
$$P(A) = P(A \cap B) + P(A \cap B') = P(A \mid B)\,P(B) + P(A \mid B')\,P(B').$$
**Step:** A faulty chip comes from shipment $X$ or from shipment $Y$, and it cannot come from both. So the law of total probability applies: $P(F) = P(F \cap X) + P(F \cap X')$.
**Step:** After mixing there are $18 + 12 = 30$ chips. The faulty chips from $X$ give $\dfrac{3}{30}$ and the faulty chips from $Y$ give $\dfrac{2}{30}$.
**Step:** Add: $\dfrac{3}{30} + \dfrac{2}{30} = \dfrac{5}{30} = \dfrac16$.

---

:: id=total-probability-two-events-02 kp=total-probability-two-events d=1 section=total-probability-two-events-sec1
? Box $A$ has $20$ marbles, of which $6$ are red. Box $B$ has $30$ marbles, of which $9$ are red. The marbles are mixed and one is chosen at random. What is the probability that it is red? Give a decimal.

**Answer:** 0.3

**Solution:**
**Step:** Recall the law of total probability for two cases $B$ and $B'$ that cannot overlap and cover everything:
$$P(A) = P(A \cap B) + P(A \cap B') = P(A \mid B)\,P(B) + P(A \mid B')\,P(B').$$
**Step:** A red marble came from box $A$ or from box $B$. The two cases do not overlap, so we add their probabilities: $P(R) = P(R \cap A) + P(R \cap B)$.
**Step:** After mixing there are $20 + 30 = 50$ marbles. Red from box $A$ gives $\dfrac{6}{50}$ and red from box $B$ gives $\dfrac{9}{50}$.
**Step:** $\dfrac{6}{50} + \dfrac{9}{50} = \dfrac{15}{50} = 0.3$.

---

:: id=total-probability-two-events-03 kp=total-probability-two-events d=1 section=total-probability-two-events-sec1
? A plant ran a morning shift that made $22$ boards, of which $4$ had a fault, and a night shift that made $18$ boards, of which $5$ had a fault. One of the $40$ boards is chosen at random. What is the probability that it has a fault? Give a fraction.

**Answer:** \frac{9}{40}

**Solution:**
**Step:** Recall the law of total probability for two cases $B$ and $B'$ that cannot overlap and cover everything:
$$P(A) = P(A \cap B) + P(A \cap B') = P(A \mid B)\,P(B) + P(A \mid B')\,P(B').$$
**Step:** Every faulty board came from one shift only, so the faulty boards split into two cases and $P(\text{fault}) = P(\text{fault} \cap \text{morning}) + P(\text{fault} \cap \text{night})$.
**Step:** Each term is a count over all $40$ boards: $\dfrac{4}{40}$ for the morning shift and $\dfrac{5}{40}$ for the night shift.
**Step:** Add: $\dfrac{4}{40} + \dfrac{5}{40} = \dfrac{9}{40}$.

---

:: id=total-probability-two-events-04 kp=total-probability-two-events d=1 section=total-probability-two-events-sec1
? Events $A$ and $B$ have $P(A \cap B) = 0.12$ and $P(A \cap B') = 0.31$. Find $P(A)$.

**Answer:** 0.43

**Solution:**
**Step:** Recall the law of total probability for two cases $B$ and $B'$, in its overlap form:
$$P(A) = P(A \cap B) + P(A \cap B').$$
**Step:** The event $A$ splits into the part inside $B$ and the part outside $B$. These parts do not overlap, so they add up to $A$.
**Step:** The law of total probability says $P(A) = P(A \cap B) + P(A \cap B')$.
**Step:** Substitute: $P(A) = 0.12 + 0.31 = 0.43$.

---

:: id=total-probability-two-events-05 kp=total-probability-two-events d=1 section=total-probability-two-events-sec1
? Events $A$ and $B$ have $P(A \cap B) = \dfrac16$ and $P(A \cap B') = \dfrac14$. Find $P(A)$. Give a fraction.

**Answer:** \frac{5}{12}

**Solution:**
**Step:** The event $A$ is the part of $A$ inside $B$ plus the part of $A$ outside $B$, so $P(A) = P(A \cap B) + P(A \cap B')$.
**Step:** Substitute and use a common denominator of $12$: $\dfrac16 + \dfrac14 = \dfrac{2}{12} + \dfrac{3}{12}$.
**Step:** The sum is $\dfrac{5}{12}$.

---

:: id=total-probability-two-events-06 kp=total-probability-two-events d=2 section=total-probability-two-events-sec1
? Events $A$ and $B$ have $P(A) = 0.7$ and $P(A \cap B) = 0.45$. Find $P(A \cap B')$.

**Answer:** 0.25

**Solution:**
**Step:** Start from the law of total probability: $P(A) = P(A \cap B) + P(A \cap B')$. This time one of the two pieces is the unknown.
**Step:** Substitute what we know: $0.7 = 0.45 + P(A \cap B')$.
**Step:** Subtract $0.45$ from both sides: $P(A \cap B') = 0.7 - 0.45 = 0.25$. The pieces $0.45$ and $0.25$ add back to $0.7$.

---

:: id=total-probability-two-events-07 kp=total-probability-two-events d=2 section=total-probability-two-events-sec1
? The table shows how many units each line made and how many were defective. One of the $200$ units is chosen at random. What is the probability that it is defective? Give a decimal.

| | units made | defective |
|---|---|---|
| line 1 | 120 | 18 |
| line 2 | 80 | 4 |

**Answer:** 0.11

**Solution:**
**Step:** Recall the law of total probability for two cases $B$ and $B'$ that cannot overlap and cover everything:
$$P(A) = P(A \cap B) + P(A \cap B') = P(A \mid B)\,P(B) + P(A \mid B')\,P(B').$$
**Step:** A defective unit came from line $1$ or from line $2$, so the cases are "defective and line $1$" and "defective and line $2$". Their probabilities add.
**Step:** Each is a count over the $200$ units: $P(D \cap L_1) = \dfrac{18}{200}$ and $P(D \cap L_2) = \dfrac{4}{200}$.
**Step:** $P(D) = \dfrac{18 + 4}{200} = \dfrac{22}{200} = 0.11$.

---

:: id=total-probability-two-events-08 kp=total-probability-two-events d=2 section=total-probability-two-events-sec2
? One third of the boards come from line $1$ and two thirds from line $2$. One sixth of line $1$'s boards are defective, and one quarter of line $2$'s boards are defective. What is the probability that a randomly chosen board is defective? Give a fraction.

**Answer:** \frac{2}{9}

**Solution:**
**Step:** Let $D$ be "defective" and $L$ be "from line $1$". The law in terms of conditional probabilities is $P(D) = P(D \mid L)P(L) + P(D \mid L')P(L')$.
**Step:** The shares of production are the weights, $P(L) = \dfrac13$ and $P(L') = \dfrac23$. The defect rates are conditional: $P(D \mid L) = \dfrac16$ and $P(D \mid L') = \dfrac14$.
**Step:** Substitute: $P(D) = \dfrac16 \cdot \dfrac13 + \dfrac14 \cdot \dfrac23 = \dfrac{1}{18} + \dfrac{1}{6}$.
**Step:** With a common denominator of $18$: $\dfrac1{18} + \dfrac3{18} = \dfrac{4}{18} = \dfrac29$. It lies between $\frac16$ and $\frac14$, as an average should.

---

:: id=total-probability-two-events-09 kp=total-probability-two-events d=2 section=total-probability-two-events-sec2
? Forty percent of a lab's readings come from sensor type $S_1$ and the rest from type $S_2$. Three percent of $S_1$ readings are faulty and $5\%$ of $S_2$ readings are faulty. What is the probability that a randomly chosen reading is faulty?

**Answer:** 0.042

**Solution:**
**Step:** Recall the law of total probability for two cases $B$ and $B'$ that cannot overlap and cover everything:
$$P(A) = P(A \mid B)\,P(B) + P(A \mid B')\,P(B'),$$
where the weights $P(B)$ and $P(B')$ add to $1$.
**Step:** The two sensor types are the two cases. Their weights are $P(S_1) = 0.4$ and $P(S_2) = 1 - 0.4 = 0.6$, and the fault rates are the conditional probabilities $0.03$ and $0.05$.
**Step:** The law gives $P(F) = P(F \mid S_1)P(S_1) + P(F \mid S_2)P(S_2) = 0.03 \times 0.4 + 0.05 \times 0.6$.
**Step:** The terms are $0.012$ and $0.03$, so $P(F) = 0.042$.

---

:: id=total-probability-two-events-10 kp=total-probability-two-events d=2 section=total-probability-two-events-sec2
? One tenth of the units in a population have a fault. A test is positive for nine tenths of the units that have the fault and for one fifth of the units that do not. What is the probability that a randomly chosen unit tests positive?

**Answer:** 0.27

**Solution:**
**Step:** Recall the law of total probability for two cases $B$ and $B'$ that cannot overlap and cover everything:
$$P(A) = P(A \mid B)\,P(B) + P(A \mid B')\,P(B'),$$
where the weights $P(B)$ and $P(B')$ add to $1$.
**Step:** Let $D$ be "has the fault". The cases are $D$ and $D'$ with weights $P(D) = \dfrac1{10}$ and $P(D') = \dfrac9{10}$.
**Step:** The positive rates inside the cases are $P(+ \mid D) = \dfrac{9}{10}$ and $P(+ \mid D') = \dfrac15$. The law gives $P(+) = \dfrac{9}{10} \cdot \dfrac{1}{10} + \dfrac15 \cdot \dfrac{9}{10}$.
**Step:** In decimals this is $0.09 + 0.18 = 0.27$. Most positives here come from units without the fault, because that group is so much larger.

---

:: id=total-probability-two-events-11 kp=total-probability-two-events d=2 section=total-probability-two-events-sec2
? Events $A$ and $B$ have $P(B) = 0.3$, $P(A \mid B) = 0.5$ and $P(A \mid B') = 0.2$. Find $P(A)$.

**Answer:** 0.29

**Solution:**
**Step:** The weights are $P(B) = 0.3$ and $P(B') = 1 - 0.3 = 0.7$. The law is $P(A) = P(A \mid B)P(B) + P(A \mid B')P(B')$.
**Step:** Substitute: $P(A) = 0.5 \times 0.3 + 0.2 \times 0.7 = 0.15 + 0.14$.
**Step:** $P(A) = 0.29$, which is between $0.2$ and $0.5$, as a weighted average must be.

---

:: id=total-probability-two-events-12 kp=total-probability-two-events d=2 section=total-probability-two-events-sec2
? Two fifths of a day's records were made at night and three fifths during the day. One tenth of the night records contain an error, and one twentieth of the day records contain an error. What is the probability that a randomly chosen record contains an error? Give a fraction.

**Answer:** \frac{7}{100}

**Solution:**
**Step:** Recall the law of total probability for two cases $B$ and $B'$ that cannot overlap and cover everything:
$$P(A) = P(A \mid B)\,P(B) + P(A \mid B')\,P(B'),$$
where the weights $P(B)$ and $P(B')$ add to $1$.
**Step:** The weights are $P(\text{night}) = \dfrac25$ and $P(\text{day}) = \dfrac35$. The error rates are the conditional probabilities $\dfrac1{10}$ for night and $\dfrac1{20}$ for day.
**Step:** The law gives $P(E) = \dfrac1{10} \cdot \dfrac25 + \dfrac1{20} \cdot \dfrac35$.
**Step:** Multiply: $\dfrac{2}{50} + \dfrac{3}{100} = \dfrac{4}{100} + \dfrac{3}{100} = \dfrac{7}{100}$.

---

:: id=total-probability-two-events-13 kp=total-probability-two-events d=2 section=total-probability-two-events-sec2
? A drone fleet is $70\%$ model $M_1$ and $30\%$ model $M_2$. In one season, $2\%$ of the $M_1$ drones fail and $6\%$ of the $M_2$ drones fail. What is the probability that a randomly chosen drone fails?

**Answer:** 0.032

**Solution:**
**Step:** Recall the law of total probability for two cases $B$ and $B'$ that cannot overlap and cover everything:
$$P(A) = P(A \mid B)\,P(B) + P(A \mid B')\,P(B'),$$
where the weights $P(B)$ and $P(B')$ add to $1$.
**Step:** The models are the two cases, with weights $0.7$ and $0.3$ and failure rates $0.02$ and $0.06$ inside each.
**Step:** The law gives $P(\text{fail}) = 0.02 \times 0.7 + 0.06 \times 0.3$.
**Step:** The terms are $0.014$ and $0.018$, so $P(\text{fail}) = 0.032$.

---

:: id=total-probability-two-events-14 kp=total-probability-two-events d=2 section=total-probability-two-events-sec2
? A quarter of the bolts in a warehouse come from supplier $P$, and $6\%$ of those are cracked. The rest come from other suppliers, and $2\%$ of those are cracked. What is the probability that a randomly chosen bolt is cracked?

**Answer:** 0.03

**Solution:**
**Step:** Recall the law of total probability for two cases $B$ and $B'$ that cannot overlap and cover everything:
$$P(A) = P(A \mid B)\,P(B) + P(A \mid B')\,P(B'),$$
where the weights $P(B)$ and $P(B')$ add to $1$.
**Step:** Let $P$ be "from supplier $P$". Then $P(P) = 0.25$ and $P(P') = 0.75$, with cracked rates $P(C \mid P) = 0.06$ and $P(C \mid P') = 0.02$.
**Step:** The law gives $P(C) = 0.06 \times 0.25 + 0.02 \times 0.75$.
**Step:** Evaluate each term: $0.015 + 0.015 = 0.03$.

---

:: id=total-probability-two-events-15 kp=total-probability-two-events d=2 section=total-probability-two-events-sec2
? A coin is chosen at random from two coins. The first is fair. The second lands heads with probability $0.8$. The chosen coin is tossed once. What is the probability that it lands heads?

**Answer:** 0.65

**Solution:**
**Step:** Recall the law of total probability for two cases $B$ and $B'$ that cannot overlap and cover everything:
$$P(A) = P(A \mid B)\,P(B) + P(A \mid B')\,P(B'),$$
where the weights $P(B)$ and $P(B')$ add to $1$.
**Step:** The coin is the case: each coin is chosen with probability $\dfrac12$. Given the coin, the chance of heads is $0.5$ for the first and $0.8$ for the second.
**Step:** The law gives $P(H) = 0.5 \times 0.5 + 0.8 \times 0.5$.
**Step:** $0.25 + 0.4 = 0.65$, the average of $0.5$ and $0.8$ since the two coins are equally likely.

---

:: id=total-probability-two-events-16 kp=total-probability-two-events d=3 section=total-probability-two-events-sec3
? Three quarters of a plant's parts come from line $1$, and one tenth of line $1$'s parts are defective. Overall, one eighth of all parts are defective. What fraction of line $2$'s parts are defective? Give a fraction.

**Answer:** \frac{1}{5}

**Solution:**
**Step:** Recall the law of total probability for two cases $L$ and $L'$ that cannot overlap and cover everything:
$$P(D) = P(D \mid L)\,P(L) + P(D \mid L')\,P(L'),$$
where the weights $P(L)$ and $P(L')$ add to $1$.
**Step:** Let $D$ be "defective". We want $P(D \mid L')$ where $L'$ is line $2$. The overall rate is given, so write the law with the unknown: $P(D) = P(D \mid L)P(L) + P(D \mid L')P(L')$.
**Step:** The weights are $P(L) = \dfrac34$ and $P(L') = \dfrac14$. Substitute: $\dfrac18 = \dfrac1{10} \cdot \dfrac34 + x \cdot \dfrac14$.
**Step:** The known term is $\dfrac{3}{40}$ and $\dfrac18 = \dfrac{5}{40}$, so $\dfrac14 x = \dfrac{5}{40} - \dfrac{3}{40} = \dfrac{2}{40} = \dfrac{1}{20}$.
**Step:** Multiply by $4$: $x = \dfrac{4}{20} = \dfrac15$. Check: $\dfrac3{40} + \dfrac14\cdot\dfrac15 = \dfrac3{40} + \dfrac2{40} = \dfrac18$.

---

:: id=total-probability-two-events-17 kp=total-probability-two-events d=3 section=total-probability-two-events-sec3
? Machine $A$ makes $55\%$ of the components and machine $B$ makes the rest. Four percent of machine $A$'s components are defective. Overall, $6.7\%$ of all components are defective. What percentage of machine $B$'s components are defective?

**Answer:** 10

**Solution:**
**Step:** Recall the law of total probability for two cases $A$ and $B$ that cannot overlap and cover everything:
$$P(D) = P(D \mid A)\,P(A) + P(D \mid B)\,P(B),$$
where the weights $P(A)$ and $P(B)$ add to $1$.
**Step:** We want $P(D \mid B)$. The overall rate is given, so use the law with one unknown: $0.067 = 0.04 \times 0.55 + x \times 0.45$. The weight of $B$ is $1 - 0.55 = 0.45$.
**Step:** The known term is $0.04 \times 0.55 = 0.022$. Subtract it from both sides: $0.45\,x = 0.067 - 0.022 = 0.045$.
**Step:** Divide by $0.45$: $x = 0.1$, which is $10\%$.
**Step:** Check: the overall $6.7\%$ must lie between $4\%$ and $10\%$, and it does. Also $0.022 + 0.1 \times 0.45 = 0.067$.

---

:: id=total-probability-two-events-18 kp=total-probability-two-events d=3 section=total-probability-two-events-sec3
? A trainer splits a class into group $A$ ($40\%$ of the class) and group $B$ ($60\%$). Of group $A$, $25\%$ pass with distinction. Overall, $31\%$ of the class pass with distinction. What is the probability that a student chosen from group $B$ passes with distinction?

**Answer:** 0.35

**Solution:**
**Step:** Recall the law of total probability for two cases $A$ and $B$ that cannot overlap and cover everything:
$$P(X) = P(X \mid A)\,P(A) + P(X \mid B)\,P(B),$$
where the weights $P(A)$ and $P(B)$ add to $1$.
**Step:** Let $X$ be "passes with distinction" and look for $P(X \mid B)$. The law reads $P(X) = P(X \mid A)P(A) + P(X \mid B)P(B)$.
**Step:** Substitute: $0.31 = 0.25 \times 0.4 + x \times 0.6$. The first term is $0.1$.
**Step:** Then $0.6\,x = 0.31 - 0.1 = 0.21$, so $x = 0.35$.
**Step:** Check: the overall rate $0.31$ must lie between the group rates $0.25$ and $0.35$, and it does. It sits closer to $0.35$ because group $B$ is the larger group.

---

:: id=total-probability-two-events-19 kp=total-probability-two-events d=3 section=total-probability-two-events-sec3
? Events $A$ and $B$ have $P(B) = \dfrac23$, $P(A \mid B) = \dfrac14$ and $P(A) = \dfrac13$. Find $P(A \mid B')$. Give a fraction.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** The law is $P(A) = P(A \mid B)P(B) + P(A \mid B')P(B')$, and the only unknown is $P(A \mid B')$. The weight $P(B') = 1 - \dfrac23 = \dfrac13$.
**Step:** Substitute: $\dfrac13 = \dfrac14 \cdot \dfrac23 + x \cdot \dfrac13$. The known term is $\dfrac16$.
**Step:** Then $\dfrac13 x = \dfrac13 - \dfrac16 = \dfrac16$, and multiplying by $3$ gives $x = \dfrac12$.
**Step:** Check: $\dfrac16 + \dfrac12\cdot\dfrac13 = \dfrac16 + \dfrac16 = \dfrac13$.

---

:: id=total-probability-two-events-20 kp=total-probability-two-events d=3 section=total-probability-two-events-sec2
? Events $A$ and $B$ are in the same random experiment. Which of the following equal $P(A)$?

I. $P(A \mid B)\,P(B) + P(A \mid B')\,P(B')$

II. $P(A \cap B) + P(A \cap B')$

III. $P(A \mid B) + P(A \mid B')$

1. I only
2. II only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall the law of total probability for two cases $B$ and $B'$, in both of its forms:
$$P(A) = P(A \cap B) + P(A \cap B') = P(A \mid B)\,P(B) + P(A \mid B')\,P(B').$$
**Step:** Statement II is the law of total probability in terms of overlaps: $A$ splits into the part in $B$ and the part in $B'$. So II is true.
**Step:** Statement I replaces each overlap using the multiplication rule, $P(A \cap B) = P(A \mid B)P(B)$ and the same for $B'$. It is II rewritten, so I is true.
**Step:** Statement III adds two conditional probabilities without the weights $P(B)$ and $P(B')$. For example, if $P(A \mid B) = P(A \mid B') = 0.6$, III gives $1.2$, which cannot be a probability. So III is false.
**Step:** I and II are true, which is option $3$.

---

:: id=total-probability-two-events-21 kp=total-probability-two-events d=3 section=total-probability-two-events-sec2
? Events $A$ and $B$ have $P(B) = 0.4$, $P(A \mid B) = 0.5$ and $P(A \mid B') = 0.3$. Which statements are true?

I. $P(A) = 0.8$

II. $P(A \cap B') = 0.18$

III. $P(A) = 0.38$

1. I only
2. I and II only
3. II only
4. II and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** Recall the law of total probability for two cases $B$ and $B'$, and the multiplication rule that builds each overlap:
$$P(A) = P(A \cap B) + P(A \cap B'), \qquad P(A \cap B) = P(A \mid B)\,P(B).$$
**Step:** The weights are $P(B) = 0.4$ and $P(B') = 0.6$. Each overlap is a rate times a weight: $P(A \cap B) = 0.5 \times 0.4 = 0.2$ and $P(A \cap B') = 0.3 \times 0.6 = 0.18$.
**Step:** Statement II says $P(A \cap B') = 0.18$. That matches, so II is true.
**Step:** The law adds the overlaps: $P(A) = 0.2 + 0.18 = 0.38$. So III is true.
**Step:** Statement I, $P(A) = 0.8$, comes from adding $0.5 + 0.3$ and ignoring the weights. It is false, and $0.8$ is larger than both rates, which a weighted average never is.
**Step:** II and III are true, which is option $4$.

---

:: id=total-probability-two-events-22 kp=total-probability-two-events d=4 section=total-probability-two-events-sec2
? Events $A$ and $B$ have $P(A \mid B) = 0.3$, $P(A \mid B') = 0.3$ and $P(B) = 0.35$. Find $P(A)$.

**Answer:** 0.3

**Solution:**
**Step:** Use the law: $P(A) = P(A \mid B)P(B) + P(A \mid B')P(B')$, with $P(B') = 1 - 0.35 = 0.65$.
**Step:** Substitute: $P(A) = 0.3 \times 0.35 + 0.3 \times 0.65$. Both rates equal $0.3$, so factor it out: $0.3 \times (0.35 + 0.65)$.
**Step:** The weights add to $1$, so $P(A) = 0.3 \times 1 = 0.3$.
**Step:** Interpretation: if $A$ is equally likely inside $B$ and outside $B$, the weights do not matter and $P(A)$ is that common value. Knowing $B$ tells us nothing about $A$.

---

:: id=total-probability-two-events-23 kp=total-probability-two-events d=3 section=total-probability-two-events-sec2
? Machine $A$ makes $60\%$ of the parts and machine $B$ makes $40\%$. Five percent of $A$'s parts and $10\%$ of $B$'s parts are defective. The tree shows one part. Fill in the missing branch probabilities and the path probabilities.

**Tree:** \text{Part}
- 0.6 => \text{A}
  - 0.05 => \blank{0.03}
  - \blank{0.95} => \blank{0.57}
- \blank{0.4} => \text{B}
  - 0.1 => \blank{0.04}
  - 0.9 => 0.36

**Solution:**
**Step:** Recall that the branches leaving one node of a probability tree add to $1$, and the law of total probability adds the paths to an outcome:
$$P(A) = P(B)\,P(A \mid B) + P(B')\,P(A \mid B').$$
**Step:** The two machines are the first split, so their branches add to $1$: the missing branch is $1 - 0.6 = 0.4$. Likewise, inside machine $A$ the not-defective branch is $1 - 0.05 = 0.95$.
**Step:** The probability of a path is the product of its branches, by the multiplication rule. Machine $A$ and defective: $0.6 \times 0.05 = 0.03$. Machine $A$ and good: $0.6 \times 0.95 = 0.57$.
**Step:** Machine $B$ and defective: $0.4 \times 0.1 = 0.04$. (Machine $B$ and good is $0.4 \times 0.9 = 0.36$, which is given.)
**Step:** The probability that a part is defective adds the defective paths: $0.03 + 0.04 = 0.07$. That is the law of total probability, read straight off the tree.

---

:: id=total-probability-two-events-24 kp=total-probability-two-events d=3 section=total-probability-two-events-sec2
? Thirty percent of the units come from machine $M$, and $2\%$ of those are defective. The other $70\%$ come from other machines, and $5\%$ of those are defective. Fill in the law of total probability.

**Template:** $P(D) = P(D \mid M)P(M) + P(D \mid M')P(M') = \blank{0.02} \cdot \blank{0.3} + \blank{0.05} \cdot \blank{0.7} = \blank{0.041}$

**Solution:**
**Step:** Recall the law of total probability for two cases:
$$P(A) = P(A \mid B)\,P(B) + P(A \mid B')\,P(B').$$
**Step:** In each term the first factor is the defect rate inside the case, and the second is the weight of the case. For machine $M$ the rate is $0.02$ and the weight is $0.3$.
**Step:** For the other machines the rate is $0.05$ and the weight is $0.7$. The weights $0.3 + 0.7$ add to $1$.
**Step:** Evaluate: $0.02 \times 0.3 = 0.006$ and $0.05 \times 0.7 = 0.035$, so $P(D) = 0.041$.
**Step:** Check: $0.041$ lies between the two defect rates $0.02$ and $0.05$, and nearer $0.05$ because the larger share of units comes from the other machines.

---

:: id=total-probability-two-events-25 kp=total-probability-two-events d=2 section=total-probability-two-events-sec1
? Box $A$ has $19$ marbles, of which $7$ are green. Box $B$ has $21$ marbles, of which $8$ are green. The marbles are mixed and one is chosen at random. Fill in the probability that it is green.

**Template:** $P(G) = \dfrac{\blank{7}}{\blank{40}} + \dfrac{\blank{8}}{\blank{40}}$

**Solution:**
**Step:** Recall the law of total probability for two cases, and the multiplication rule that builds each overlap:
$$P(G) = P(G \cap A) + P(G \cap B), \qquad P(G \cap A) = P(A)\,P(G \mid A).$$
**Step:** The green marble is either from box $A$ or from box $B$, so $P(G) = P(G \cap A) + P(G \cap B)$.
**Step:** Each term is a count over the total number of marbles in the mixture, $19 + 21 = 40$. The green marbles from box $A$ number $7$, and those from box $B$ number $8$.
**Step:** The sum is $\dfrac{7 + 8}{40} = \dfrac{15}{40} = \dfrac38$.

---

:: id=total-probability-two-events-26 kp=total-probability-two-events d=3 section=total-probability-two-events-sec2
? Forty percent of a logger's readings come from sensor $S$, and $5\%$ of those readings are errors. The other readings come from other sensors and $1\%$ of them are errors. Fill in the law of total probability.

**Template:** $P(E) = 0.05 \cdot 0.4 + \blank{0.01} \cdot \blank{0.6} = \blank{0.026}$

**Solution:**
**Step:** Recall the law of total probability for two cases:
$$P(A) = P(A \mid B)\,P(B) + P(A \mid B')\,P(B').$$
**Step:** The first term is given: the error rate $0.05$ for sensor $S$ times its weight $0.4$.
**Step:** The other sensors take the rest of the readings, so their weight is $1 - 0.4 = 0.6$, and their error rate is $0.01$.
**Step:** Evaluate: $0.05 \times 0.4 = 0.02$ and $0.01 \times 0.6 = 0.006$, so $P(E) = 0.026$.
**Step:** Check: $0.026$ lies between the two error rates $0.01$ and $0.05$.

---

:: id=total-probability-two-events-27 kp=total-probability-two-events d=4 section=total-probability-two-events-sec2
? Bag $1$ holds $3$ red and $2$ blue marbles. Bag $2$ holds $1$ red and $4$ blue marbles. One marble is taken at random from bag $1$ and put into bag $2$. Then one marble is taken at random from bag $2$. What is the probability that this marble is red? Give a fraction.

**Answer:** \frac{4}{15}

**Solution:**
**Step:** Recall the law of total probability for two cases $M$ and $M'$ that cannot overlap and cover everything:
$$P(A) = P(A \mid M)\,P(M) + P(A \mid M')\,P(M').$$
**Step:** The colour of the marble moved decides what bag $2$ holds, so use it as the case. Let $M$ be "the moved marble is red". Then $P(M) = \dfrac35$ and $P(M') = \dfrac25$.
**Step:** If the moved marble is red, bag $2$ now has $6$ marbles and $2$ are red, so $P(R \mid M) = \dfrac26$. If it is blue, bag $2$ has $6$ marbles and still $1$ red, so $P(R \mid M') = \dfrac16$.
**Step:** The law gives $P(R) = \dfrac26 \cdot \dfrac35 + \dfrac16 \cdot \dfrac25 = \dfrac{6}{30} + \dfrac{2}{30}$.
**Step:** $P(R) = \dfrac{8}{30} = \dfrac{4}{15}$. Check: it is between $\frac16$ and $\frac13$, the two possible chances.

---

:: id=total-probability-two-events-28 kp=total-probability-two-events d=4 section=total-probability-two-events-sec2
? A box holds $4$ red and $6$ blue marbles. Two are drawn one after the other without replacement. What is the probability that the second marble is red? Give a fraction.

**Answer:** \frac{2}{5}

**Solution:**
**Step:** Recall the law of total probability for two cases $R_1$ and $R_1'$ that cannot overlap and cover everything:
$$P(A) = P(A \mid R_1)\,P(R_1) + P(A \mid R_1')\,P(R_1').$$
**Step:** We do not know what the first draw was, so use it as the case. Let $R_1$ be "the first is red"; then $P(R_1) = \dfrac4{10}$ and $P(R_1') = \dfrac6{10}$.
**Step:** If the first was red, $9$ marbles remain with $3$ red, so $P(R_2 \mid R_1) = \dfrac39$. If the first was blue, $9$ remain with $4$ red, so $P(R_2 \mid R_1') = \dfrac49$.
**Step:** The law gives $P(R_2) = \dfrac39 \cdot \dfrac4{10} + \dfrac49 \cdot \dfrac6{10} = \dfrac{12}{90} + \dfrac{24}{90}$.
**Step:** $P(R_2) = \dfrac{36}{90} = \dfrac25$. This equals the chance that the first marble is red ($\frac4{10}$): with no information about the first draw, each position is equally likely to hold a red marble.

---

:: id=total-probability-two-events-29 kp=total-probability-two-events d=3 section=total-probability-two-events-sec2
? Two percent of a batch of units have a fault. A test is positive for $95\%$ of the faulty units and for $4\%$ of the units without the fault. What is the probability that a randomly chosen unit tests positive?

**Answer:** 0.0582

**Solution:**
**Step:** Recall the law of total probability for two cases $B$ and $B'$ that cannot overlap and cover everything:
$$P(A) = P(A \mid B)\,P(B) + P(A \mid B')\,P(B'),$$
where the weights $P(B)$ and $P(B')$ add to $1$.
**Step:** Let $D$ be "has the fault". The cases are $D$ and $D'$ with weights $P(D) = 0.02$ and $P(D') = 0.98$.
**Step:** The positive rates are $P(+ \mid D) = 0.95$ and $P(+ \mid D') = 0.04$, so $P(+) = 0.95 \times 0.02 + 0.04 \times 0.98$.
**Step:** The terms are $0.019$ and $0.0392$, so $P(+) = 0.0582$.
**Step:** Notice that most of the positives ($0.0392$ out of $0.0582$) are false alarms, because the faulty units are rare.

---

:: id=total-probability-two-events-30 kp=total-probability-two-events d=3 section=total-probability-two-events-sec2
? Thirty percent of a factory's units are reworked. Twelve percent of the reworked units fail inspection, and $4\%$ of the units that are not reworked fail inspection. What is the probability that a randomly chosen unit fails inspection?

**Answer:** 0.064

**Solution:**
**Step:** Recall the law of total probability for two cases $B$ and $B'$ that cannot overlap and cover everything:
$$P(A) = P(A \mid B)\,P(B) + P(A \mid B')\,P(B'),$$
where the weights $P(B)$ and $P(B')$ add to $1$.
**Step:** Let $W$ be "reworked". The cases are $W$ and $W'$ with weights $0.3$ and $0.7$, and the failure rates inside them are $0.12$ and $0.04$.
**Step:** The law gives $P(F) = 0.12 \times 0.3 + 0.04 \times 0.7$.
**Step:** The terms are $0.036$ and $0.028$, so $P(F) = 0.064$.
**Step:** Check: $0.064$ is between $0.04$ and $0.12$ and nearer $0.04$, since most units are not reworked.

---

:: id=total-probability-two-events-31 kp=total-probability-two-events d=5 section=total-probability-two-events-sec3
? Events $A$ and $B$ have $P(B) = 0.3$ and $P(A) = 0.5$, and $P(A \mid B)$ is twice $P(A \mid B')$. Find $P(A \mid B')$. Give a fraction.

**Answer:** \frac{5}{13}

**Solution:**
**Step:** Recall the law of total probability for two cases $B$ and $B'$ that cannot overlap and cover everything:
$$P(A) = P(A \mid B)\,P(B) + P(A \mid B')\,P(B'),$$
where the weights $P(B)$ and $P(B')$ add to $1$.
**Step:** Give the unknown a name: let $x = P(A \mid B')$. The condition says $P(A \mid B) = 2x$. The weights are $P(B) = 0.3$ and $P(B') = 0.7$.
**Step:** Write the law: $0.5 = 2x \times 0.3 + x \times 0.7$.
**Step:** Collect the $x$ terms: $0.6x + 0.7x = 1.3x$, so $1.3x = 0.5$.
**Step:** Solve: $x = \dfrac{0.5}{1.3} = \dfrac{5}{13}$.
**Step:** Check: $P(A \mid B) = \dfrac{10}{13}$, and $\dfrac{10}{13}\cdot 0.3 + \dfrac{5}{13} \cdot 0.7 = \dfrac{3 + 3.5}{13} = \dfrac{6.5}{13} = 0.5$.

---

:: id=total-probability-two-events-32 kp=total-probability-two-events d=4 section=total-probability-two-events-sec3
? Events $A$ and $B$ have $P(A \mid B) = 0.2$, $P(A \mid B') = 0.6$ and $P(A) = 0.4$. Find $P(B)$.

**Answer:** 0.5

**Solution:**
**Step:** Recall the law of total probability for two cases $B$ and $B'$ that cannot overlap and cover everything:
$$P(A) = P(A \mid B)\,P(B) + P(A \mid B')\,P(B'),$$
where the weights $P(B)$ and $P(B') = 1 - P(B)$ add to $1$.
**Step:** This time the unknown is a weight. Let $p = P(B)$, so $P(B') = 1 - p$. The law reads $P(A) = P(A \mid B)\,p + P(A \mid B')\,(1 - p)$.
**Step:** Substitute: $0.4 = 0.2p + 0.6(1 - p)$.
**Step:** Expand and collect: $0.4 = 0.6 - 0.4p$, so $0.4p = 0.2$.
**Step:** Solve: $p = 0.5$. Check: $0.4$ is exactly halfway between $0.2$ and $0.6$, which is what equal weights give.

---

:: id=total-probability-two-events-33 kp=total-probability-two-events d=3 section=total-probability-two-events-sec3
? Thirty percent of the students are in group $A$, and $10\%$ of them get the top grade. The rest are in group $B$. Overall, $20.5\%$ of the students get the top grade. What is the probability that a student chosen from group $B$ gets the top grade?

**Answer:** 0.25

**Solution:**
**Step:** Recall the law of total probability for two cases $A$ and $B$ that cannot overlap and cover everything:
$$P(T) = P(T \mid A)\,P(A) + P(T \mid B)\,P(B),$$
where the weights $P(A)$ and $P(B)$ add to $1$.
**Step:** Let $T$ be "top grade". We want $P(T \mid B)$ and the weights are $P(A) = 0.3$, $P(B) = 0.7$. The law with one unknown is $0.205 = 0.1 \times 0.3 + x \times 0.7$.
**Step:** The known term is $0.03$, so $0.7x = 0.205 - 0.03 = 0.175$.
**Step:** Divide by $0.7$: $x = 0.25$.
**Step:** Check: $0.03 + 0.25 \times 0.7 = 0.03 + 0.175 = 0.205$, and $0.205$ is between $0.1$ and $0.25$.

---

:: id=total-probability-two-events-34 kp=total-probability-two-events d=2 section=total-probability-two-events-sec2
? Sixty percent of the orders ship by air. Ten percent of the air orders arrive late, and $25\%$ of the orders that do not ship by air arrive late. What is the probability that a randomly chosen order arrives late?

**Answer:** 0.16

**Solution:**
**Step:** Recall the law of total probability for two cases $A$ and $A'$ that cannot overlap and cover everything:
$$P(L) = P(L \mid A)\,P(A) + P(L \mid A')\,P(A'),$$
where the weights $P(A)$ and $P(A')$ add to $1$.
**Step:** Let $A$ be "ships by air". The cases are $A$ and $A'$ with weights $0.6$ and $0.4$, and the late rates are $0.1$ and $0.25$.
**Step:** The law gives $P(L) = 0.1 \times 0.6 + 0.25 \times 0.4$.
**Step:** The terms are $0.06$ and $0.1$, so $P(L) = 0.16$.

---

:: id=total-probability-two-events-35 kp=total-probability-two-events d=2 section=total-probability-two-events-sec2
? One third of the servers are in rack $A$, and one ninth of those fail in a year. One sixth of the servers not in rack $A$ fail in a year. What is the probability that a randomly chosen server fails in a year? Give a fraction.

**Answer:** \frac{4}{27}

**Solution:**
**Step:** Recall the law of total probability for two cases $A$ and $A'$ that cannot overlap and cover everything:
$$P(F) = P(F \mid A)\,P(A) + P(F \mid A')\,P(A'),$$
where the weights $P(A)$ and $P(A')$ add to $1$.
**Step:** The racks are the cases: $P(A) = \dfrac13$ and $P(A') = \dfrac23$. The failure rates are $P(F \mid A) = \dfrac19$ and $P(F \mid A') = \dfrac16$.
**Step:** The law gives $P(F) = \dfrac19 \cdot \dfrac13 + \dfrac16 \cdot \dfrac23 = \dfrac{1}{27} + \dfrac{1}{9}$.
**Step:** With a common denominator of $27$: $\dfrac{1}{27} + \dfrac{3}{27} = \dfrac{4}{27}$.
