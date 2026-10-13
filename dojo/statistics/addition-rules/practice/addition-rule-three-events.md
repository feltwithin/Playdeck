:: id=addition-rule-three-events-01 kp=addition-rule-three-events d=1 section=addition-rule-three-events-sec1
? How many integers from $1$ to $60$ are divisible by $3$ or by $5$?

**Answer:** 28

**Solution:**
**Step:** Let $A$ be the multiples of $3$ and $B$ the multiples of $5$. We want $|A \cup B| = |A| + |B| - |A \cap B|$.
**Step:** The multiples of $3$ number $\lfloor 60/3 \rfloor = 20$, and the multiples of $5$ number $\lfloor 60/5 \rfloor = 12$. A number divisible by both is divisible by $15$, so the overlap is $\lfloor 60/15 \rfloor = 4$.
**Step:** Combine: $20 + 12 - 4 = 28$ integers.

---

:: id=addition-rule-three-events-02 kp=addition-rule-three-events d=1 section=addition-rule-three-events-sec1
? How many integers from $1$ to $50$ are divisible by $2$ or by $5$?

**Answer:** 30

**Solution:**
**Step:** Let $A$ be the even numbers and $B$ the multiples of $5$. The count of the union is $|A| + |B| - |A \cap B|$.
**Step:** There are $\lfloor 50/2 \rfloor = 25$ even numbers and $\lfloor 50/5 \rfloor = 10$ multiples of $5$. The numbers in both are the multiples of $10$, so the overlap is $\lfloor 50/10 \rfloor = 5$.
**Step:** Combine: $25 + 10 - 5 = 30$ integers.

---

:: id=addition-rule-three-events-03 kp=addition-rule-three-events d=2 section=addition-rule-three-events-sec1
? How many integers from $1$ to $80$ are divisible by $4$ or by $6$?

**Answer:** 27

**Solution:**
**Step:** Recall the two-set counting rule, and how to count multiples up to $N$:
$$|A \cup B| = |A| + |B| - |A \cap B|, \qquad \#\{\text{multiples of } k \text{ up to } N\} = \left\lfloor \frac{N}{k} \right\rfloor.$$
A number divisible by both $k$ and $m$ is divisible by their least common multiple.
**Step:** Let $A$ be the multiples of $4$ and $B$ the multiples of $6$. The multiples of $4$ number $\lfloor 80/4 \rfloor = 20$ and the multiples of $6$ number $\lfloor 80/6 \rfloor = 13$.
**Step:** A number divisible by both $4$ and $6$ is divisible by their least common multiple. They share a factor $2$, so the least common multiple is $12$, not $24$. The overlap is $\lfloor 80/12 \rfloor = 6$.
**Step:** Combine: $20 + 13 - 6 = 27$ integers.

---

:: id=addition-rule-three-events-04 kp=addition-rule-three-events d=2 section=addition-rule-three-events-sec1
? How many integers from $1$ to $120$ are divisible by $6$ or by $10$?

**Answer:** 28

**Solution:**
**Step:** Recall the two-set counting rule, and how to count multiples up to $N$:
$$|A \cup B| = |A| + |B| - |A \cap B|, \qquad \#\{\text{multiples of } k \text{ up to } N\} = \left\lfloor \frac{N}{k} \right\rfloor.$$
A number divisible by both $k$ and $m$ is divisible by their least common multiple.
**Step:** Let $A$ be the multiples of $6$ and $B$ the multiples of $10$. There are $\lfloor 120/6 \rfloor = 20$ of the first and $\lfloor 120/10 \rfloor = 12$ of the second.
**Step:** The least common multiple of $6$ and $10$ is $30$, because the two numbers share a factor $2$. The overlap is the multiples of $30$, which number $\lfloor 120/30 \rfloor = 4$.
**Step:** Combine: $20 + 12 - 4 = 28$ integers.

---

:: id=addition-rule-three-events-05 kp=addition-rule-three-events d=2 section=addition-rule-three-events-sec1
? How many integers from $1$ to $200$ are divisible by $3$ or by $7$?

**Answer:** 85

**Solution:**
**Step:** Recall the two-set counting rule, and how to count multiples up to $N$:
$$|A \cup B| = |A| + |B| - |A \cap B|, \qquad \#\{\text{multiples of } k \text{ up to } N\} = \left\lfloor \frac{N}{k} \right\rfloor.$$
A number divisible by both $k$ and $m$ is divisible by their least common multiple.
**Step:** The multiples of $3$ number $\lfloor 200/3 \rfloor = 66$ and the multiples of $7$ number $\lfloor 200/7 \rfloor = 28$.
**Step:** The numbers $3$ and $7$ share no factor, so a number divisible by both is divisible by $21$. The overlap is $\lfloor 200/21 \rfloor = 9$.
**Step:** Apply inclusion-exclusion: $66 + 28 - 9 = 85$ integers.

---

:: id=addition-rule-three-events-06 kp=addition-rule-three-events d=2 section=addition-rule-three-events-sec1
? How many integers from $1$ to $150$ are divisible by $5$ or by $12$?

**Answer:** 40

**Solution:**
**Step:** Recall the two-set counting rule, and how to count multiples up to $N$:
$$|A \cup B| = |A| + |B| - |A \cap B|, \qquad \#\{\text{multiples of } k \text{ up to } N\} = \left\lfloor \frac{N}{k} \right\rfloor.$$
A number divisible by both $k$ and $m$ is divisible by their least common multiple.
**Step:** The multiples of $5$ number $\lfloor 150/5 \rfloor = 30$ and the multiples of $12$ number $\lfloor 150/12 \rfloor = 12$.
**Step:** The numbers $5$ and $12$ share no factor, so their least common multiple is $60$. The overlap is $\lfloor 150/60 \rfloor = 2$, namely $60$ and $120$.
**Step:** Apply inclusion-exclusion: $30 + 12 - 2 = 40$ integers.

---

:: id=addition-rule-three-events-07 kp=addition-rule-three-events d=2 section=addition-rule-three-events-sec3
? Events $A$, $B$, $C$ have $P(A) = 0.3$, $P(B) = 0.2$, $P(C) = 0.1$, $P(A \cap B) = 0.05$, $P(A \cap C) = 0.04$, $P(B \cap C) = 0.02$ and $P(A \cap B \cap C) = 0.01$. Find $P(A \cup B \cup C)$.

**Answer:** 0.5

**Solution:**
**Step:** Recall the addition rule for three events:
$$P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(A \cap B) - P(A \cap C) - P(B \cap C) + P(A \cap B \cap C).$$
**Step:** The three-event rule adds the singles, subtracts the pairs and adds back the triple. The singles add to $0.3 + 0.2 + 0.1 = 0.6$.
**Step:** The pairwise overlaps add to $0.05 + 0.04 + 0.02 = 0.11$.
**Step:** Apply the rule: $0.6 - 0.11 + 0.01 = 0.5$.

---

:: id=addition-rule-three-events-08 kp=addition-rule-three-events d=2 section=addition-rule-three-events-sec3
? Events $A$, $B$, $C$ have $P(A) = 0.4$, $P(B) = 0.3$, $P(C) = 0.2$, $P(A \cap B) = 0.1$, $P(A \cap C) = 0.08$, $P(B \cap C) = 0.05$ and $P(A \cap B \cap C) = 0.02$. Fill in the three-event rule.

**Template:** $P(A \cup B \cup C) = 0.4 + 0.3 + 0.2 - \blank{0.1} - \blank{0.08} - \blank{0.05} + \blank{0.02} = \blank{0.69}$

**Solution:**
**Step:** Recall the addition rule for three events:
$$P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(A \cap B) - P(A \cap C) - P(B \cap C) + P(A \cap B \cap C).$$
**Step:** The three single probabilities are added first: $0.4 + 0.3 + 0.2 = 0.9$.
**Step:** The three pairwise overlaps are subtracted, because each pair was counted twice. The pairs are $P(A \cap B) = 0.1$, $P(A \cap C) = 0.08$ and $P(B \cap C) = 0.05$.
**Step:** The triple overlap is added back once, because outcomes in all three events were subtracted too often: $P(A \cap B \cap C) = 0.02$.
**Step:** Evaluate: $0.9 - 0.23 + 0.02 = 0.69$.

---

:: id=addition-rule-three-events-09 kp=addition-rule-three-events d=1 section=addition-rule-three-events-sec3
? Which expression gives $P(A \cup B \cup C)$ for any three events?

1. $P(A) + P(B) + P(C)$
2. $P(A) + P(B) + P(C) - P(A \cap B) - P(A \cap C) - P(B \cap C)$
3. $P(A) + P(B) + P(C) - P(A \cap B) - P(A \cap C) - P(B \cap C) + P(A \cap B \cap C)$
4. $P(A) + P(B) + P(C) + P(A \cap B \cap C)$
5. $P(A) + P(B) + P(C) - P(A \cap B \cap C)$

**Correct:** 3

**Solution:**
**Step:** Recall the addition rule for three events:
$$P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(A \cap B) - P(A \cap C) - P(B \cap C) + P(A \cap B \cap C).$$
**Step:** Adding the three single probabilities counts an outcome in two events twice, and an outcome in all three events three times.
**Step:** Subtracting the three pairwise overlaps fixes the double counts. An outcome in all three events is subtracted three times, so after this step it has been counted $3 - 3 = 0$ times.
**Step:** To count those outcomes exactly once, we add $P(A \cap B \cap C)$ back. The signs go plus, minus, plus, which is option 3. Option 2 stops one step too early.

---

:: id=addition-rule-three-events-10 kp=addition-rule-three-events d=2 section=addition-rule-three-events-sec2
? All arrangements of the four letters $P, O, R, T$ (each used once) are listed. How many have an $O$ or an $R$ in the first or the last position?

**Answer:** 20

**Solution:**
**Step:** Let $A$ be "the $O$ is first or last" and $B$ be "the $R$ is first or last". We want $|A \cup B| = |A| + |B| - |A \cap B|$.
**Step:** The $O$ has $2$ possible places, and the other three letters fill the remaining places in $3! = 6$ ways, so $|A| = 12$. By the same reasoning $|B| = 12$.
**Step:** For $A \cap B$, the letters $O$ and $R$ take the two end places in $2$ orders, and $P$ and $T$ fill the middle in $2! = 2$ ways, so $|A \cap B| = 4$.
**Step:** Combine: $12 + 12 - 4 = 20$ arrangements.

---

:: id=addition-rule-three-events-11 kp=addition-rule-three-events d=3 section=addition-rule-three-events-sec2
? All arrangements of the digits $1, 2, 3, 4, 5$ (each used once) are listed as five-digit numbers. How many have a $1$ or a $2$ as the first or the last digit?

**Answer:** 84

**Solution:**
**Step:** Let $A$ be "the $1$ is first or last" and $B$ be "the $2$ is first or last". The count of the union is $|A| + |B| - |A \cap B|$.
**Step:** The $1$ has $2$ possible places, and the other four digits fill the rest in $4! = 24$ ways, so $|A| = 48$. By the same reasoning, $|B| = 48$.
**Step:** For $A \cap B$, the digits $1$ and $2$ take the two end places in $2$ orders, and the other three digits fill the middle in $3! = 6$ ways, so $|A \cap B| = 12$.
**Step:** Combine: $48 + 48 - 12 = 84$ numbers.

---

:: id=addition-rule-three-events-12 kp=addition-rule-three-events d=3 section=addition-rule-three-events-sec2
? All arrangements of the seven letters of the word $\text{COMPUTE}$ (all seven letters are different) are listed. How many have a $\text{C}$ or an $\text{E}$ as the first or the last letter?

**Answer:** 2640

**Solution:**
**Step:** Let $A$ be "the $\text{C}$ is first or last" and $B$ be "the $\text{E}$ is first or last". We use $|A \cup B| = |A| + |B| - |A \cap B|$.
**Step:** The $\text{C}$ has $2$ possible places, and the other six letters fill the remaining places in $6! = 720$ ways. So $|A| = 2 \times 720 = 1440$, and by the same reasoning $|B| = 1440$.
**Step:** For $A \cap B$, the letters $\text{C}$ and $\text{E}$ take the two end places in $2$ orders, and the other five letters fill the middle in $5! = 120$ ways. So $|A \cap B| = 240$.
**Step:** Combine: $1440 + 1440 - 240 = 2640$ arrangements.

---

:: id=addition-rule-three-events-13 kp=addition-rule-three-events d=3 section=addition-rule-three-events-sec2
? All arrangements of the digits $1, 2, 3, 4, 5, 6$ (each used once) are listed as six-digit numbers. How many start with $1$ or end with $6$?

**Answer:** 216

**Solution:**
**Step:** Let $A$ be "starts with $1$" and $B$ be "ends with $6$". The count of the union is $|A| + |B| - |A \cap B|$.
**Step:** With the first digit fixed as $1$, the other five digits fill the rest in $5! = 120$ ways, so $|A| = 120$. By the same reasoning, with the last digit fixed as $6$, $|B| = 120$.
**Step:** For $A \cap B$, both ends are fixed, and the other four digits fill the middle in $4! = 24$ ways, so $|A \cap B| = 24$.
**Step:** Combine: $120 + 120 - 24 = 216$ numbers.

---

:: id=addition-rule-three-events-14 kp=addition-rule-three-events d=3 section=addition-rule-three-events-sec3
? Events $A$, $B$, $C$ have $P(A) = 0.45$, $P(B) = 0.4$, $P(C) = 0.35$, $P(A \cap B) = 0.15$, $P(A \cap C) = 0.12$, $P(B \cap C) = 0.1$ and $P(A \cup B \cup C) = 0.9$. Find $P(A \cap B \cap C)$.

**Answer:** 0.07

**Solution:**
**Step:** Recall the addition rule for three events:
$$P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(A \cap B) - P(A \cap C) - P(B \cap C) + P(A \cap B \cap C).$$
**Step:** Write the three-event rule with the triple overlap unknown: $0.9 = (0.45 + 0.4 + 0.35) - (0.15 + 0.12 + 0.1) + P(A \cap B \cap C)$.
**Step:** The singles add to $1.2$ and the pairs add to $0.37$, so $0.9 = 1.2 - 0.37 + P(A \cap B \cap C)$.
**Step:** Simplify: $1.2 - 0.37 = 0.83$, so $0.9 = 0.83 + P(A \cap B \cap C)$.
**Step:** Solve: $P(A \cap B \cap C) = 0.9 - 0.83 = 0.07$. This is smaller than each pairwise overlap, as it must be.

---

:: id=addition-rule-three-events-15 kp=addition-rule-three-events d=3 section=addition-rule-three-events-sec4
? How many integers from $1$ to $30$ are divisible by $2$, by $3$ or by $5$?

**Answer:** 22

**Solution:**
**Step:** Recall the three-set counting rule, and how to count multiples up to $N$:
$$|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |A \cap C| - |B \cap C| + |A \cap B \cap C|, \qquad \left\lfloor \frac{N}{k} \right\rfloor.$$
A number divisible by several of the values is divisible by their least common multiple.
**Step:** Let $A$, $B$, $C$ be the multiples of $2$, $3$ and $5$. The singles are $\lfloor 30/2 \rfloor = 15$, $\lfloor 30/3 \rfloor = 10$ and $\lfloor 30/5 \rfloor = 6$, which add to $31$.
**Step:** The pairs are multiples of $6$, $10$ and $15$, so $\lfloor 30/6 \rfloor = 5$, $\lfloor 30/10 \rfloor = 3$ and $\lfloor 30/15 \rfloor = 2$, which add to $10$.
**Step:** The triple is the multiples of $30$, so $|A \cap B \cap C| = \lfloor 30/30 \rfloor = 1$.
**Step:** Combine: $31 - 10 + 1 = 22$ integers.

---

:: id=addition-rule-three-events-16 kp=addition-rule-three-events d=3 section=addition-rule-three-events-sec4
? How many integers from $1$ to $70$ are divisible by $2$, by $3$ or by $7$?

**Answer:** 50

**Solution:**
**Step:** Recall the three-set counting rule, and how to count multiples up to $N$:
$$|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |A \cap C| - |B \cap C| + |A \cap B \cap C|, \qquad \left\lfloor \frac{N}{k} \right\rfloor.$$
A number divisible by several of the values is divisible by their least common multiple.
**Step:** The singles are $\lfloor 70/2 \rfloor = 35$, $\lfloor 70/3 \rfloor = 23$ and $\lfloor 70/7 \rfloor = 10$, which add to $68$.
**Step:** The pairs are multiples of $6$, $14$ and $21$, so $\lfloor 70/6 \rfloor = 11$, $\lfloor 70/14 \rfloor = 5$ and $\lfloor 70/21 \rfloor = 3$, which add to $19$.
**Step:** The triple is the multiples of $42$, so $|A \cap B \cap C| = \lfloor 70/42 \rfloor = 1$.
**Step:** Combine: $68 - 19 + 1 = 50$ integers.

---

:: id=addition-rule-three-events-17 kp=addition-rule-three-events d=3 section=addition-rule-three-events-sec4
? How many integers from $1$ to $100$ are divisible by $3$, by $4$ or by $5$?

**Answer:** 60

**Solution:**
**Step:** Recall the three-set counting rule, and how to count multiples up to $N$:
$$|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |A \cap C| - |B \cap C| + |A \cap B \cap C|, \qquad \left\lfloor \frac{N}{k} \right\rfloor.$$
A number divisible by several of the values is divisible by their least common multiple.
**Step:** The singles are $\lfloor 100/3 \rfloor = 33$, $\lfloor 100/4 \rfloor = 25$ and $\lfloor 100/5 \rfloor = 20$, which add to $78$.
**Step:** The pairs use least common multiples: $12$ for $3$ and $4$, $15$ for $3$ and $5$, and $20$ for $4$ and $5$. That gives $\lfloor 100/12 \rfloor = 8$, $\lfloor 100/15 \rfloor = 6$ and $\lfloor 100/20 \rfloor = 5$, which add to $19$.
**Step:** The triple uses the least common multiple $60$, so $|A \cap B \cap C| = \lfloor 100/60 \rfloor = 1$.
**Step:** Combine: $78 - 19 + 1 = 60$ integers.

---

:: id=addition-rule-three-events-18 kp=addition-rule-three-events d=3 section=addition-rule-three-events-sec3
? A sensor is tested for heat $(A)$, vibration $(B)$ and humidity $(C)$ failures. Given $P(A) = 0.2$, $P(B) = 0.15$, $P(C) = 0.1$, $P(A \cap B) = 0.03$, $P(A \cap C) = 0.02$, $P(B \cap C) = 0.01$ and $P(A \cap B \cap C) = 0.005$, find the probability that a sensor fails at least one test.

**Answer:** 0.395

**Solution:**
**Step:** Recall the addition rule for three events:
$$P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(A \cap B) - P(A \cap C) - P(B \cap C) + P(A \cap B \cap C).$$
**Step:** "Fails at least one test" is the union $A \cup B \cup C$, so we use the three-event rule: add the singles, subtract the pairs, add back the triple.
**Step:** The singles add to $0.2 + 0.15 + 0.1 = 0.45$, and the three pairwise overlaps add to $0.03 + 0.02 + 0.01 = 0.06$.
**Step:** Subtract the pairs from the singles, because each pair was counted twice: $0.45 - 0.06 = 0.39$.
**Step:** Add back the triple overlap, because it was removed too often: $0.39 + 0.005 = 0.395$.

---

:: id=addition-rule-three-events-19 kp=addition-rule-three-events d=3 section=addition-rule-three-events-sec3
? Let $A$, $B$ and $C$ be the events that a unit fails the heat, vibration and humidity tests. Shade the event that a unit fails the heat and vibration tests but **passes** the humidity test.

**Venn:** A, B, C
**Answer:** A \cap B \cap C'

**Solution:**
**Step:** Recall how a pairwise overlap relates to the three-event regions. Circles $A$ and $B$ overlap in two regions: the part also in $C$, and the part outside $C$:
$$P(A \cap B) = P(A \cap B \cap C) + P(A \cap B \cap C').$$
**Step:** Failing both the heat and vibration tests means being in $A$ and in $B$, which is $A \cap B$. That is the overlap of the two circles, and it has two parts: one inside $C$ and one outside $C$.
**Step:** Passing the humidity test means being outside $C$, which is $C'$. So the event is $A \cap B \cap C'$.
**Step:** Look at the picture. The lens where $A$ and $B$ overlap is split by circle $C$ into two pieces: the part inside $C$ in the centre, and the part outside $C$.
**Step:** Shade only the part of the overlap of $A$ and $B$ that lies **outside** circle $C$. The centre of the diagram, where all three circles meet, is not shaded.

---

:: id=addition-rule-three-events-20 kp=addition-rule-three-events d=3 section=addition-rule-three-events-sec3
? A sensor is tested for three kinds of failure. Given $P(A) = 0.25$, $P(B) = 0.3$, $P(C) = 0.2$, $P(A \cap B) = 0.1$, $P(A \cap C) = 0.05$, $P(B \cap C) = 0.06$ and $P(A \cap B \cap C) = 0.02$, find the probability that a sensor has **none** of the three failures.

**Answer:** 0.44

**Solution:**
**Step:** Recall the complement rule, and the addition rule for three events:
$$P(\text{none}) = 1 - P(A \cup B \cup C), \qquad P(A \cup B \cup C) = \textstyle\sum P(\text{singles}) - \sum P(\text{pairs}) + P(\text{triple}).$$
**Step:** "None of the three" is the complement of "at least one", so we first need $P(A \cup B \cup C)$.
**Step:** The singles add to $0.25 + 0.3 + 0.2 = 0.75$ and the pairs add to $0.1 + 0.05 + 0.06 = 0.21$. By the three-event rule, $P(A \cup B \cup C) = 0.75 - 0.21 + 0.02 = 0.56$.
**Step:** Apply the complement rule: $P(\text{none}) = 1 - 0.56$.
**Step:** The probability is $0.44$.

---

:: id=addition-rule-three-events-21 kp=addition-rule-three-events d=4 section=addition-rule-three-events-sec3
? Let $A$, $B$ and $C$ be the events that a unit fails the heat, vibration and humidity tests. Shade the event that a unit fails **exactly one** of the three tests.

**Venn:** A, B, C
**Answer:** (A \cap B' \cap C') \cup (A' \cap B \cap C') \cup (A' \cap B' \cap C)

**Solution:**
**Step:** Recall how a three-circle Venn diagram splits into regions. The probability of failing *only* $A$ removes the pairs and adds back the triple:
$$P(A \text{ only}) = P(A) - P(A \cap B) - P(A \cap C) + P(A \cap B \cap C).$$
**Step:** Failing exactly one test splits into three cases that cannot overlap: only heat, only vibration, or only humidity.
**Step:** "Only heat" means in $A$ and outside both of the others, which is $A \cap B' \cap C'$. In the same way, "only vibration" is $A' \cap B \cap C'$ and "only humidity" is $A' \cap B' \cap C$.
**Step:** The event is the union of these three regions.
**Step:** Shade the three outer lobes of the diagram, the parts of each circle that lie outside the other two. The three overlapping lens regions, the centre, and the area outside all three circles stay unshaded.

---

:: id=addition-rule-three-events-22 kp=addition-rule-three-events d=4 section=addition-rule-three-events-sec2
? All arrangements of the digits $1, 2, 3, 4, 5, 6$ (each used once) are listed as six-digit numbers. How many start with an even digit or end with an even digit?

**Answer:** 576

**Solution:**
**Step:** Recall the two-set counting rule:
$$|A \cup B| = |A| + |B| - |A \cap B|.$$
**Step:** Let $A$ be "starts with an even digit" and $B$ be "ends with an even digit". The even digits are $2, 4, 6$. We use $|A \cup B| = |A| + |B| - |A \cap B|$.
**Step:** For $A$, there are $3$ choices for the first digit, and the other five digits fill the rest in $5! = 120$ ways, so $|A| = 360$. By the same reasoning, $|B| = 360$.
**Step:** For $A \cap B$, choose the first digit in $3$ ways and then the last digit in $2$ ways, since one even digit is used up. The four middle digits fill the middle in $4! = 24$ ways, so $|A \cap B| = 3 \times 2 \times 24 = 144$.
**Step:** Combine: $360 + 360 - 144 = 576$ numbers.

---

:: id=addition-rule-three-events-23 kp=addition-rule-three-events d=4 section=addition-rule-three-events-sec4
? How many integers from $1$ to $100$ are divisible by **none** of $2$, $3$ and $5$?

**Answer:** 26

**Solution:**
**Step:** Recall the complement rule, and the three-set counting rule:
$$|A'| = |S| - |A|, \qquad |A \cup B \cup C| = \textstyle\sum |\text{singles}| - \sum |\text{pairs}| + |\text{triple}|.$$
**Step:** The opposite event is "divisible by at least one of $2$, $3$, $5$", so first count that with the three-set rule.
**Step:** The singles are $50$, $33$ and $20$, which add to $103$. The pairs are multiples of $6$, $10$ and $15$: $16$, $10$ and $6$, which add to $32$. The triple is the multiples of $30$: $3$.
**Step:** The integers divisible by at least one are $103 - 32 + 3 = 74$.
**Step:** The remaining integers are divisible by none: $100 - 74 = 26$.

---

:: id=addition-rule-three-events-24 kp=addition-rule-three-events d=4 section=addition-rule-three-events-sec3
? Events $A$, $B$ and $C$ have $P(A) = 0.3$, $P(B) = 0.2$, $P(C) = 0.4$, $P(A \cap C) = 0.1$ and $P(B \cap C) = 0.05$. The events $A$ and $B$ are mutually exclusive. Find $P(A \cup B \cup C)$.

**Answer:** 0.75

**Solution:**
**Step:** Recall the addition rule for three events, and that a triple overlap sits inside every pairwise overlap:
$$P(A \cup B \cup C) = \textstyle\sum P(\text{singles}) - \sum P(\text{pairs}) + P(A \cap B \cap C), \qquad P(A \cap B \cap C) \le P(A \cap B).$$
**Step:** Because $A$ and $B$ are mutually exclusive, $P(A \cap B) = 0$. Then $A \cap B \cap C$ is a part of $A \cap B$, so it is empty as well and $P(A \cap B \cap C) = 0$.
**Step:** The singles add to $0.3 + 0.2 + 0.4 = 0.9$.
**Step:** The pairs add to $0 + 0.1 + 0.05 = 0.15$, and the triple is $0$.
**Step:** Apply the three-event rule: $0.9 - 0.15 + 0 = 0.75$.

---

:: id=addition-rule-three-events-25 kp=addition-rule-three-events d=4 section=addition-rule-three-events-sec1
? How many integers from $1$ to $500$ are divisible by $12$ or by $18$?

**Answer:** 55

**Solution:**
**Step:** Recall the two-set counting rule, and how to count multiples up to $N$:
$$|A \cup B| = |A| + |B| - |A \cap B|, \qquad \#\{\text{multiples of } k \text{ up to } N\} = \left\lfloor \frac{N}{k} \right\rfloor.$$
A number divisible by both $k$ and $m$ is divisible by their least common multiple.
**Step:** The multiples of $12$ number $\lfloor 500/12 \rfloor = 41$ and the multiples of $18$ number $\lfloor 500/18 \rfloor = 27$.
**Step:** To find the overlap we need the least common multiple of $12$ and $18$. Since $12 = 2^2 \cdot 3$ and $18 = 2 \cdot 3^2$, it is $2^2 \cdot 3^2 = 36$. It is not $12 \times 18 = 216$.
**Step:** The overlap is $\lfloor 500/36 \rfloor = 13$.
**Step:** Apply inclusion-exclusion: $41 + 27 - 13 = 55$ integers.

---

:: id=addition-rule-three-events-26 kp=addition-rule-three-events d=4 section=addition-rule-three-events-sec3
? Three events each have $P(A) = P(B) = P(C) = 0.4$, and every pairwise overlap is $0.15$. Given $P(A \cup B \cup C) = 0.8$, find $P(A \cap B \cap C)$.

**Answer:** 0.05

**Solution:**
**Step:** Recall the addition rule for three events:
$$P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(A \cap B) - P(A \cap C) - P(B \cap C) + P(A \cap B \cap C).$$
**Step:** The singles add to $3 \times 0.4 = 1.2$, and the three pairwise overlaps add to $3 \times 0.15 = 0.45$.
**Step:** Recall the addition rule for three events:
$$P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(A \cap B) - P(A \cap C) - P(B \cap C) + P(A \cap B \cap C).$$
**Step:** Write the three-event rule with the triple overlap unknown: $0.8 = 1.2 - 0.45 + P(A \cap B \cap C)$.
**Step:** Simplify: $1.2 - 0.45 = 0.75$, so $0.8 = 0.75 + P(A \cap B \cap C)$.
**Step:** Solve: $P(A \cap B \cap C) = 0.8 - 0.75 = 0.05$.

---

:: id=addition-rule-three-events-27 kp=addition-rule-three-events d=4 section=addition-rule-three-events-sec3
? Which statements are true for any events $A$, $B$ and $C$?

I. $P(A \cup B \cup C) \le P(A) + P(B) + P(C)$

II. $P(A \cap B \cap C) \le P(A \cap B)$

III. If $A$, $B$ and $C$ are mutually exclusive, then $P(A \cup B \cup C) = P(A) + P(B) + P(C)$.

1. I only
2. I and II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 5

**Solution:**
**Step:** Recall the addition rule for three events:
$$P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(A \cap B) - P(A \cap C) - P(B \cap C) + P(A \cap B \cap C).$$
**Step:** Statement I: after the singles are added, the three-event rule subtracts the pairs and adds back the triple. The pairs together always outweigh the triple, so the union is at most the sum of the singles. True.
**Step:** Statement II: the outcomes in all three events are a subset of the outcomes in $A$ and $B$, so $P(A \cap B \cap C) \le P(A \cap B)$. True.
**Step:** Statement III: mutually exclusive events have no overlaps, so every pair and the triple have probability $0$ and only the sum of the singles is left. True.
**Step:** All three statements are true, so the answer is option 5.

---

:: id=addition-rule-three-events-28 kp=addition-rule-three-events d=5 section=addition-rule-three-events-sec4
? How many integers from $1$ to $300$ are divisible by $4$, by $5$ or by $6$?

**Answer:** 140

**Solution:**
**Step:** Recall the three-set counting rule, and how to count multiples up to $N$:
$$|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |A \cap C| - |B \cap C| + |A \cap B \cap C|, \qquad \left\lfloor \frac{N}{k} \right\rfloor.$$
A number divisible by several of the values is divisible by their least common multiple.
**Step:** Let $A$, $B$, $C$ be the multiples of $4$, $5$ and $6$. The singles are $\lfloor 300/4 \rfloor = 75$, $\lfloor 300/5 \rfloor = 60$ and $\lfloor 300/6 \rfloor = 50$, which add to $185$.
**Step:** For the pairs we need least common multiples. The least common multiple of $4$ and $5$ is $20$, so $|A \cap B| = 15$. For $4$ and $6$ it is $12$ (not $24$), so $|A \cap C| = 25$. For $5$ and $6$ it is $30$, so $|B \cap C| = 10$. The pairs add to $50$.
**Step:** The triple uses the least common multiple of $4$, $5$ and $6$, which is $60$. So $|A \cap B \cap C| = \lfloor 300/60 \rfloor = 5$.
**Step:** Apply the three-set rule: $185 - 50 + 5 = 140$.
**Step:** As a sanity check, the answer is less than the sum of the singles ($185$) and more than the largest single ($75$).

---

:: id=addition-rule-three-events-29 kp=addition-rule-three-events d=5 section=addition-rule-three-events-sec3
? Events $A$, $B$ and $C$ each have probability $x$. Every pairwise overlap has probability $0.15$, the triple overlap has probability $0.05$, and $P(A \cup B \cup C) = 0.8$. Find $x$.

**Answer:** 0.4

**Solution:**
**Step:** Recall the addition rule for three events:
$$P(A \cup B \cup C) = P(A) + P(B) + P(C) - P(A \cap B) - P(A \cap C) - P(B \cap C) + P(A \cap B \cap C).$$
**Step:** The singles add to $3x$ and the three pairs add to $3 \times 0.15 = 0.45$. The triple overlap is $0.05$.
**Step:** Write the three-event rule: $0.8 = 3x - 0.45 + 0.05$.
**Step:** Combine the constants: $-0.45 + 0.05 = -0.4$, so $0.8 = 3x - 0.4$.
**Step:** Add $0.4$ to both sides: $3x = 1.2$, and divide by $3$: $x = 0.4$.
**Step:** Check: each event has probability $0.4$, which is bigger than the pairwise overlap $0.15$, and $1.2 - 0.45 + 0.05 = 0.8$ matches the union.

---

:: id=addition-rule-three-events-30 kp=addition-rule-three-events d=5 section=addition-rule-three-events-sec1
? A $3$-digit code is made by choosing each digit from $0$ to $9$ independently, with leading zeros allowed. How many of the $1000$ codes contain **at least one** $7$?

**Answer:** 271

**Solution:**
**Step:** Recall the three-set counting rule:
$$|A \cup B \cup C| = |A| + |B| + |C| - |A \cap B| - |A \cap C| - |B \cap C| + |A \cap B \cap C|.$$
**Step:** Let $A$, $B$, $C$ be "the first, second, third digit is $7$". We want $|A \cup B \cup C|$.
**Step:** Fix one digit as $7$ and choose the other two freely: $10 \times 10 = 100$ codes. So each single event has $100$ codes, and the singles add to $300$.
**Step:** Fix two digits as $7$ and choose the last freely: $10$ codes. Each of the three pairs has $10$ codes, so the pairs add to $30$. The triple is the single code $777$, so $|A \cap B \cap C| = 1$.
**Step:** Apply the three-set rule: $300 - 30 + 1 = 271$.
**Step:** Check with the complement. Codes with no $7$ have $9$ choices per digit, so $9^3 = 729$, and $1000 - 729 = 271$.

---

:: id=addition-rule-three-events-31 kp=addition-rule-three-events d=4 section=addition-rule-three-events-sec3
? Three sensors each fail with probability $0.2$. Every pair fails together with probability $0.05$, and all three fail together with probability $0.01$. What is the probability that **none** of the three sensors fails? Give a decimal.

**Answer:** 0.54

**Solution:**
**Step:** Recall the complement rule, and the addition rule for three events:
$$P(\text{none}) = 1 - P(A \cup B \cup C), \qquad P(A \cup B \cup C) = \textstyle\sum P(\text{singles}) - \sum P(\text{pairs}) + P(\text{triple}).$$
**Step:** Let $A$, $B$, $C$ be the events that each sensor fails. "None fails" is the complement of "at least one fails", so we need $P(A \cup B \cup C)$ first.
**Step:** The singles add to $3 \times 0.2 = 0.6$, and the three pairwise overlaps add to $3 \times 0.05 = 0.15$.
**Step:** Apply the three-event rule: $P(A \cup B \cup C) = 0.6 - 0.15 + 0.01 = 0.46$.
**Step:** Apply the complement rule: $P(\text{none}) = 1 - 0.46 = 0.54$.

---

:: id=addition-rule-three-events-32 kp=addition-rule-three-events d=2 section=addition-rule-three-events-sec1
? How many integers from $1$ to $90$ are divisible by $2$ or by $9$?

**Answer:** 50

**Solution:**
**Step:** Recall the two-set counting rule, and how to count multiples up to $N$:
$$|A \cup B| = |A| + |B| - |A \cap B|, \qquad \#\{\text{multiples of } k \text{ up to } N\} = \left\lfloor \frac{N}{k} \right\rfloor.$$
A number divisible by both $k$ and $m$ is divisible by their least common multiple.
**Step:** The even numbers number $\lfloor 90/2 \rfloor = 45$ and the multiples of $9$ number $\lfloor 90/9 \rfloor = 10$.
**Step:** A number divisible by both $2$ and $9$ is divisible by $18$, so the overlap is $\lfloor 90/18 \rfloor = 5$.
**Step:** Apply inclusion-exclusion: $45 + 10 - 5 = 50$ integers.

---

:: id=addition-rule-three-events-33 kp=addition-rule-three-events d=1 section=addition-rule-three-events-sec1
? How many integers from $1$ to $40$ are divisible by $3$ or by $4$?

**Answer:** 20

**Solution:**
**Step:** Recall the two-set counting rule, and how to count multiples up to $N$:
$$|A \cup B| = |A| + |B| - |A \cap B|, \qquad \#\{\text{multiples of } k \text{ up to } N\} = \left\lfloor \frac{N}{k} \right\rfloor.$$
A number divisible by both $k$ and $m$ is divisible by their least common multiple.
**Step:** Let $A$ be the multiples of $3$ and $B$ the multiples of $4$. The multiples of $3$ number $\lfloor 40/3 \rfloor = 13$, and the multiples of $4$ number $\lfloor 40/4 \rfloor = 10$.
**Step:** A number divisible by both $3$ and $4$ is divisible by $12$, so the overlap is $\lfloor 40/12 \rfloor = 3$.
**Step:** Combine: $13 + 10 - 3 = 20$ integers.
