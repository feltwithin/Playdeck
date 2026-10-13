:: id=shrunken-sample-space-01 kp=shrunken-sample-space d=1 section=shrunken-sample-space-sec1
? Two fair six-sided dice are rolled. The table shows the sum of the two faces. Given that the sum is $6$, what is the probability that at least one die shows an even number? Give a decimal.

| + | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| 5 | 6 | 7 | 8 | 9 | 10 | 11 |
| 6 | 7 | 8 | 9 | 10 | 11 | 12 |

**Answer:** 0.4

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)},$$
where the condition $B$ is the new (shrunken) sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $A$.
**Step:** Start from the condition. The cells of the table that show a sum of $6$ are $(1,5), (2,4), (3,3), (4,2), (5,1)$. That is $5$ outcomes, and they are the new sample space.
**Step:** Among these, the outcomes with an even number on at least one die are $(2,4)$ and $(4,2)$. The outcomes $(1,5)$, $(3,3)$ and $(5,1)$ have two odd numbers.
**Step:** Divide the favourable count by the size of the new sample space: $\dfrac{2}{5} = 0.4$.

---

:: id=shrunken-sample-space-02 kp=shrunken-sample-space d=1 section=shrunken-sample-space-sec1
? Two fair six-sided dice are rolled. The table shows the sum of the two faces. Given that the sum is $10$, what is the probability that at least one die shows a $6$? Give a fraction.

| + | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| 5 | 6 | 7 | 8 | 9 | 10 | 11 |
| 6 | 7 | 8 | 9 | 10 | 11 | 12 |

**Answer:** \frac{2}{3}

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)},$$
where the condition $B$ is the new (shrunken) sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $A$.
**Step:** Start from the condition. The cells that show a sum of $10$ are $(4,6)$, $(5,5)$ and $(6,4)$. That is $3$ outcomes, the new sample space.
**Step:** Among these, the outcomes with a $6$ on at least one die are $(4,6)$ and $(6,4)$, which is $2$ outcomes.
**Step:** Divide: $\dfrac{2}{3}$. Do not divide by $36$, because the condition has already removed every other outcome.

---

:: id=shrunken-sample-space-03 kp=shrunken-sample-space d=2 section=shrunken-sample-space-sec1
? Two fair six-sided dice are rolled. The table shows the smaller of the two faces. Given that the smaller face is $3$, what is the probability that at least one die shows a $5$? Give a fraction.

| min | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| 1 | 1 | 1 | 1 | 1 | 1 | 1 |
| 2 | 1 | 2 | 2 | 2 | 2 | 2 |
| 3 | 1 | 2 | 3 | 3 | 3 | 3 |
| 4 | 1 | 2 | 3 | 4 | 4 | 4 |
| 5 | 1 | 2 | 3 | 4 | 5 | 5 |
| 6 | 1 | 2 | 3 | 4 | 5 | 6 |

**Answer:** \frac{2}{7}

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)},$$
where the condition $B$ is the new (shrunken) sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $A$.
**Step:** Start from the condition. The cells that show a $3$ are $(3,3), (3,4), (3,5), (3,6), (4,3), (5,3), (6,3)$. That is $7$ outcomes, the new sample space.
**Step:** Among these, the outcomes with a $5$ on at least one die are $(3,5)$ and $(5,3)$, which is $2$ outcomes.
**Step:** Divide the favourable count by the size of the new sample space: $\dfrac{2}{7}$.

---

:: id=shrunken-sample-space-04 kp=shrunken-sample-space d=2 section=shrunken-sample-space-sec1
? Two fair six-sided dice are rolled. The table shows the larger of the two faces. Given that the larger face is $5$, what is the probability that the sum of the two faces is $8$? Give a fraction.

| max | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| 1 | 1 | 2 | 3 | 4 | 5 | 6 |
| 2 | 2 | 2 | 3 | 4 | 5 | 6 |
| 3 | 3 | 3 | 3 | 4 | 5 | 6 |
| 4 | 4 | 4 | 4 | 4 | 5 | 6 |
| 5 | 5 | 5 | 5 | 5 | 5 | 6 |
| 6 | 6 | 6 | 6 | 6 | 6 | 6 |

**Answer:** \frac{2}{9}

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)},$$
where the condition $B$ is the new (shrunken) sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $A$.
**Step:** Start from the condition. The cells that show a $5$ are $(5,1), (5,2), (5,3), (5,4), (5,5), (1,5), (2,5), (3,5), (4,5)$. That is $9$ outcomes, the new sample space.
**Step:** Among these, a sum of $8$ comes from $(5,3)$ and $(3,5)$, which is $2$ outcomes.
**Step:** Divide the favourable count by the size of the new sample space: $\dfrac{2}{9}$.

---

:: id=shrunken-sample-space-05 kp=shrunken-sample-space d=2 section=shrunken-sample-space-sec1
? Two fair tetrahedral dice (faces $1$ to $4$) are rolled. The table shows the product of the two faces. Given that the product is even, what is the probability that at least one die shows a $4$? Give a fraction.

| × | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| 1 | 1 | 2 | 3 | 4 |
| 2 | 2 | 4 | 6 | 8 |
| 3 | 3 | 6 | 9 | 12 |
| 4 | 4 | 8 | 12 | 16 |

**Answer:** \frac{7}{12}

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)},$$
where the condition $B$ is the new (shrunken) sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $A$.
**Step:** Start from the condition. The table has $16$ cells, and the odd products are $(1,1), (1,3), (3,1), (3,3)$, which is $4$ cells. So the even products are the other $12$ outcomes, the new sample space.
**Step:** Among these, the outcomes with a $4$ on at least one die are $(4,1), (4,2), (4,3), (4,4), (1,4), (2,4), (3,4)$, which is $7$ outcomes. Each of them has an even product, so all $7$ lie in the new sample space.
**Step:** Divide the favourable count by the size of the new sample space: $\dfrac{7}{12}$.

---

:: id=shrunken-sample-space-06 kp=shrunken-sample-space d=2 section=shrunken-sample-space-sec1
? Two fair tetrahedral dice (faces $1$ to $4$) are rolled. The table shows the sum of the two faces. Given that the sum is at least $6$, what is the probability that at least one die shows a $4$? Give a fraction.

| + | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| 1 | 2 | 3 | 4 | 5 |
| 2 | 3 | 4 | 5 | 6 |
| 3 | 4 | 5 | 6 | 7 |
| 4 | 5 | 6 | 7 | 8 |

**Answer:** \frac{5}{6}

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)},$$
where the condition $B$ is the new (shrunken) sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $A$.
**Step:** Start from the condition. The cells with a sum of at least $6$ are $(2,4), (3,3), (4,2), (3,4), (4,3), (4,4)$. That is $6$ outcomes, the new sample space.
**Step:** Among these, the outcomes with a $4$ on at least one die are $(2,4), (4,2), (3,4), (4,3), (4,4)$. Only $(3,3)$ has no $4$, so that is $5$ outcomes.
**Step:** Divide the favourable count by the size of the new sample space: $\dfrac{5}{6}$.

---

:: id=shrunken-sample-space-07 kp=shrunken-sample-space d=2 section=shrunken-sample-space-sec1
? Two fair tetrahedral dice (faces $1$ to $4$) are rolled. The table shows the product of the two faces. Given that the product is at least $6$, what is the probability that the sum of the faces is even? Give a fraction.

| × | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| 1 | 1 | 2 | 3 | 4 |
| 2 | 2 | 4 | 6 | 8 |
| 3 | 3 | 6 | 9 | 12 |
| 4 | 4 | 8 | 12 | 16 |

**Answer:** \frac{1}{2}

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)},$$
where the condition $B$ is the new (shrunken) sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $A$.
**Step:** Start from the condition. The cells with a product of at least $6$ are $(2,3), (3,2), (2,4), (4,2), (3,3), (3,4), (4,3), (4,4)$. That is $8$ outcomes, the new sample space.
**Step:** The sum of two faces is even when the faces are both odd or both even. Among the $8$ outcomes, that happens for $(2,4), (4,2), (3,3)$ and $(4,4)$, which is $4$ outcomes.
**Step:** Divide: $\dfrac{4}{8} = \dfrac{1}{2}$.

---

:: id=shrunken-sample-space-08 kp=shrunken-sample-space d=3 section=shrunken-sample-space-sec1
? Two fair six-sided dice are rolled. The table shows the product of the two faces. Given that the product is at least $12$, what is the probability that at least one die shows an even number? Give a fraction.

| × | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| 1 | 1 | 2 | 3 | 4 | 5 | 6 |
| 2 | 2 | 4 | 6 | 8 | 10 | 12 |
| 3 | 3 | 6 | 9 | 12 | 15 | 18 |
| 4 | 4 | 8 | 12 | 16 | 20 | 24 |
| 5 | 5 | 10 | 15 | 20 | 25 | 30 |
| 6 | 6 | 12 | 18 | 24 | 30 | 36 |

**Answer:** \frac{14}{17}

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)},$$
where the condition $B$ is the new (shrunken) sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $A$.
**Step:** Start from the condition and count the cells with a product of at least $12$ row by row. The row for $2$ has one cell ($12$), the row for $3$ has three ($12, 15, 18$), the row for $4$ has four, the row for $5$ has four and the row for $6$ has five. The row for $1$ has none.
**Step:** The new sample space has $1 + 3 + 4 + 4 + 5 = 17$ outcomes.
**Step:** It is easier to count the outcomes with **no** even number, which means both dice are odd. Among the $17$, those are $(3,5)$, $(5,3)$ and $(5,5)$, with products $15, 15, 25$. That is $3$ outcomes.
**Step:** So $17 - 3 = 14$ outcomes have an even number on at least one die, and the probability is $\dfrac{14}{17}$.

---

:: id=shrunken-sample-space-09 kp=shrunken-sample-space d=3 section=shrunken-sample-space-sec1
? Two fair six-sided dice are rolled. The table shows the sum of the two faces. Given that the sum is at least $9$, what is the probability that the product of the two faces is at least $20$? Give a fraction.

| + | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| 2 | 3 | 4 | 5 | 6 | 7 | 8 |
| 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| 4 | 5 | 6 | 7 | 8 | 9 | 10 |
| 5 | 6 | 7 | 8 | 9 | 10 | 11 |
| 6 | 7 | 8 | 9 | 10 | 11 | 12 |

**Answer:** \frac{4}{5}

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)},$$
where the condition $B$ is the new (shrunken) sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $A$.
**Step:** Start from the condition. The cells with a sum of at least $9$ are $(3,6), (6,3), (4,5), (5,4)$ with sum $9$, then $(4,6), (6,4), (5,5)$ with sum $10$, then $(5,6), (6,5)$ with sum $11$, and $(6,6)$ with sum $12$. That is $10$ outcomes.
**Step:** The table gives sums, but the question is about products, so compute the product of each of the $10$ outcomes: $18, 18, 20, 20, 24, 24, 25, 30, 30, 36$.
**Step:** Eight of these are at least $20$. Only $(3,6)$ and $(6,3)$, with product $18$, are not.
**Step:** Divide: $\dfrac{8}{10} = \dfrac{4}{5}$.

---

:: id=shrunken-sample-space-10 kp=shrunken-sample-space d=3 section=shrunken-sample-space-sec1
? Two fair tetrahedral dice (faces $1$ to $4$) are rolled. The table shows the larger of the two faces. Given that the larger face is $3$, what is the probability that the sum of the two faces is even? Give a fraction.

| max | 1 | 2 | 3 | 4 |
|---|---|---|---|---|
| 1 | 1 | 2 | 3 | 4 |
| 2 | 2 | 2 | 3 | 4 |
| 3 | 3 | 3 | 3 | 4 |
| 4 | 4 | 4 | 4 | 4 |

**Answer:** \frac{3}{5}

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)},$$
where the condition $B$ is the new (shrunken) sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $A$.
**Step:** Start from the condition. The cells that show a $3$ are $(3,1), (3,2), (3,3), (1,3), (2,3)$. That is $5$ outcomes, the new sample space.
**Step:** The sums of these outcomes are $4, 5, 6, 4, 5$.
**Step:** The even sums come from $(3,1)$, $(3,3)$ and $(1,3)$, which is $3$ outcomes.
**Step:** Divide the favourable count by the size of the new sample space: $\dfrac{3}{5}$.

---

:: id=shrunken-sample-space-11 kp=shrunken-sample-space d=2 section=shrunken-sample-space-sec2
? Two fair tetrahedral dice (faces $1$ to $4$) are rolled. Given that the sum of the two faces is at most $5$, what is the probability that the product of the faces is $4$? Give a fraction.

**Answer:** \frac{3}{10}

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)},$$
where the condition $B$ is the new (shrunken) sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $A$.
**Step:** Start from the condition and list the outcomes with a sum of at most $5$. Sum $2$: $(1,1)$. Sum $3$: $(1,2), (2,1)$. Sum $4$: $(1,3), (2,2), (3,1)$. Sum $5$: $(1,4), (2,3), (3,2), (4,1)$. That is $10$ outcomes.
**Step:** Among these, the product is $4$ for $(1,4)$, $(2,2)$ and $(4,1)$, which is $3$ outcomes.
**Step:** Divide the favourable count by the size of the new sample space: $\dfrac{3}{10}$.

---

:: id=shrunken-sample-space-12 kp=shrunken-sample-space d=2 section=shrunken-sample-space-sec2
? Two fair tetrahedral dice (faces $1$ to $4$) are rolled. Given that the smaller of the two faces is $2$, what is the probability that the sum of the faces is at least $5$? Give a fraction.

**Answer:** \frac{4}{5}

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)},$$
where the condition $B$ is the new (shrunken) sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $A$.
**Step:** The smaller face is $2$ when one die shows $2$ and the other shows $2$ or more. The outcomes are $(2,2), (2,3), (2,4), (3,2), (4,2)$. That is $5$ outcomes, the new sample space.
**Step:** Their sums are $4, 5, 6, 5, 6$.
**Step:** The sum is at least $5$ for every outcome except $(2,2)$, which is $4$ outcomes.
**Step:** Divide the favourable count by the size of the new sample space: $\dfrac{4}{5}$.

---

:: id=shrunken-sample-space-13 kp=shrunken-sample-space d=3 section=shrunken-sample-space-sec2
? Two fair six-sided dice are rolled. Given that the larger of the two numbers is less than $5$, what is the probability that at least one die shows an even number? Give a fraction.

**Answer:** \frac{3}{4}

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)},$$
where the condition $B$ is the new (shrunken) sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $A$.
**Step:** "The larger number is less than $5$" means both dice show $4$ or less. Each die has $4$ choices, so the new sample space has $4 \times 4 = 16$ outcomes.
**Step:** Count the opposite event, no even number, which means both dice are odd. The odd numbers up to $4$ are $1$ and $3$, so there are $2 \times 2 = 4$ such outcomes.
**Step:** The outcomes with at least one even number are $16 - 4 = 12$.
**Step:** Divide: $\dfrac{12}{16} = \dfrac{3}{4}$.

---

:: id=shrunken-sample-space-14 kp=shrunken-sample-space d=3 section=shrunken-sample-space-sec2
? Two fair six-sided dice are rolled. Given that the smaller of the two numbers is $2$, what is the probability that the sum is even? Give a fraction.

**Answer:** \frac{5}{9}

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)},$$
where the condition $B$ is the new (shrunken) sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $A$.
**Step:** The smaller number is $2$ when one die shows $2$ and the other shows $2$ or more. The outcomes are $(2,2), (2,3), (2,4), (2,5), (2,6), (3,2), (4,2), (5,2), (6,2)$. That is $9$ outcomes, the new sample space.
**Step:** The sum is even when the other die is also even. So the favourable outcomes are $(2,2), (2,4), (2,6), (4,2), (6,2)$, which is $5$ outcomes.
**Step:** Divide the favourable count by the size of the new sample space: $\dfrac{5}{9}$.
**Step:** The outcome $(2,2)$ appears once in the list and is counted once, even though both dice show a $2$.

---

:: id=shrunken-sample-space-15 kp=shrunken-sample-space d=3 section=shrunken-sample-space-sec2
? Two fair six-sided dice are rolled. Given that the sum is at least $7$, what is the probability that at least one die shows a $6$? Give a fraction.

**Answer:** \frac{11}{21}

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)},$$
where the condition $B$ is the new (shrunken) sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $A$.
**Step:** Count the outcomes of the condition by sum. A sum of $7$ has $6$ outcomes, $8$ has $5$, $9$ has $4$, $10$ has $3$, $11$ has $2$ and $12$ has $1$. The new sample space has $6 + 5 + 4 + 3 + 2 + 1 = 21$ outcomes.
**Step:** Now count the outcomes that include a $6$. The pairs $(1,6), (2,6), (3,6), (4,6), (5,6)$ and their reverses give $10$ outcomes, and $(6,6)$ is the $11$th. Every one of them has a sum of at least $7$.
**Step:** Divide the favourable count by the size of the new sample space: $\dfrac{11}{21}$.
**Step:** The answer is a little over one half, which is plausible: a $6$ on one die pushes the sum up, so most outcomes with a large sum contain a $6$.

---

:: id=shrunken-sample-space-16 kp=shrunken-sample-space d=3 section=shrunken-sample-space-sec2
? Two fair six-sided dice are rolled. Given that the two numbers are different, what is the probability that the sum is $7$? Give a fraction.

**Answer:** \frac{1}{5}

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes, and the complement rule for counts:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)}, \qquad n(B') = n(S) - n(B).$$
**Step:** There are $36$ outcomes in all, and $6$ of them are doubles such as $(3,3)$. So the new sample space has $36 - 6 = 30$ outcomes.
**Step:** The outcomes with a sum of $7$ are $(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)$, which is $6$ outcomes. None of them is a double, so all $6$ lie in the new sample space.
**Step:** Divide: $\dfrac{6}{30} = \dfrac{1}{5}$.
**Step:** For comparison, without the condition the chance of a sum of $7$ is $\dfrac{6}{36} = \dfrac16$. Removing the $6$ doubles from the denominator raises it to $\dfrac15$.

---

:: id=shrunken-sample-space-17 kp=shrunken-sample-space d=3 section=shrunken-sample-space-sec2
? Two fair six-sided dice are rolled. Given that the sum is at most $5$, what is the probability that at least one die shows a $1$? Give a fraction.

**Answer:** \frac{7}{10}

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)},$$
where the condition $B$ is the new (shrunken) sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $A$.
**Step:** List the outcomes of the condition by sum. Sum $2$: $(1,1)$. Sum $3$: $(1,2), (2,1)$. Sum $4$: $(1,3), (2,2), (3,1)$. Sum $5$: $(1,4), (2,3), (3,2), (4,1)$. That is $10$ outcomes.
**Step:** Among these, the outcomes with a $1$ on at least one die are $(1,1), (1,2), (2,1), (1,3), (3,1), (1,4), (4,1)$, which is $7$ outcomes.
**Step:** Divide: $\dfrac{7}{10}$. The outcomes $(2,2), (2,3), (3,2)$ have no $1$.
**Step:** Check with the opposite event: the $3$ outcomes with no $1$ have probability $\dfrac{3}{10}$, and $\dfrac{7}{10} + \dfrac{3}{10} = 1$.

---

:: id=shrunken-sample-space-18 kp=shrunken-sample-space d=3 section=shrunken-sample-space-sec2
? Two fair six-sided dice are rolled. Given that the two numbers differ by exactly $1$, what is the probability that the sum is greater than $7$? Give a fraction.

**Answer:** \frac{2}{5}

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)},$$
where the condition $B$ is the new (shrunken) sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $A$.
**Step:** List the outcomes whose numbers differ by $1$: $(1,2), (2,3), (3,4), (4,5), (5,6)$ and the five reverses. That is $10$ outcomes, the new sample space.
**Step:** The sums of the first five are $3, 5, 7, 9, 11$, and the reverses have the same sums.
**Step:** The sum is greater than $7$ for $(4,5), (5,4), (5,6), (6,5)$, which is $4$ outcomes. A sum of exactly $7$ does not count.
**Step:** Divide: $\dfrac{4}{10} = \dfrac{2}{5}$.

---

:: id=shrunken-sample-space-19 kp=shrunken-sample-space d=3 section=shrunken-sample-space-sec2
? Two fair six-sided dice are rolled. Given that the sum is even, what is the probability that the sum is at least $8$? Give a fraction.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)},$$
where the condition $B$ is the new (shrunken) sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $A$.
**Step:** Count the outcomes of the condition. The even sums are $2$ (with $1$ outcome), $4$ ($3$), $6$ ($5$), $8$ ($5$), $10$ ($3$) and $12$ ($1$). That is $1 + 3 + 5 + 5 + 3 + 1 = 18$ outcomes.
**Step:** The even sums that are at least $8$ are $8, 10$ and $12$, with $5 + 3 + 1 = 9$ outcomes.
**Step:** Divide: $\dfrac{9}{18} = \dfrac{1}{2}$.
**Step:** Check by symmetry: the even sums $2, 4, 6, 8, 10, 12$ have counts $1, 3, 5, 5, 3, 1$, which are symmetric around $7$. So exactly half of them are above $7$.

---

:: id=shrunken-sample-space-20 kp=shrunken-sample-space d=4 section=shrunken-sample-space-sec2
? Two fair six-sided dice are rolled. Given that the larger of the two numbers is $6$, what is the probability that the smaller number is at least $3$? Give a fraction.

**Answer:** \frac{7}{11}

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)},$$
where the condition $B$ is the new (shrunken) sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $A$.
**Step:** The larger number is $6$ when at least one die shows $6$. The outcomes are $(6,1), \dots, (6,5)$, their reverses $(1,6), \dots, (5,6)$, and $(6,6)$. That is $5 + 5 + 1 = 11$ outcomes, the new sample space.
**Step:** The smaller number is at least $3$ when the other die shows $3$ or more. That gives $(6,3), (6,4), (6,5)$, the reverses $(3,6), (4,6), (5,6)$, and $(6,6)$, which is $7$ outcomes.
**Step:** Divide the favourable count by the size of the new sample space: $\dfrac{7}{11}$.
**Step:** The double $(6,6)$ is in both groups once, so it is counted once in the numerator and once in the denominator.

---

:: id=shrunken-sample-space-21 kp=shrunken-sample-space d=4 section=shrunken-sample-space-sec2
? Two fair six-sided dice are rolled. Given that the sum is $8$, what is the probability that the product of the two numbers is at least $15$? Give a fraction.

**Answer:** \frac{3}{5}

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)},$$
where the condition $B$ is the new (shrunken) sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $A$.
**Step:** The outcomes with a sum of $8$ are $(2,6), (3,5), (4,4), (5,3), (6,2)$. That is $5$ outcomes, the new sample space.
**Step:** Compute the product of each outcome: $12, 15, 16, 15, 12$.
**Step:** The products at least $15$ come from $(3,5)$, $(4,4)$ and $(5,3)$, which is $3$ outcomes.
**Step:** Divide the favourable count by the size of the new sample space: $\dfrac{3}{5}$.

---

:: id=shrunken-sample-space-22 kp=shrunken-sample-space d=4 section=shrunken-sample-space-sec2
? Two fair eight-sided dice are rolled. Given that the sum of the two numbers is $9$, what is the probability that the first die shows an even number? Give a fraction.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)},$$
where the condition $B$ is the new (shrunken) sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $A$.
**Step:** A sum of $9$ comes from $(1,8), (2,7), (3,6), (4,5), (5,4), (6,3), (7,2), (8,1)$. That is $8$ outcomes, the new sample space.
**Step:** The first die shows an even number in $(2,7), (4,5), (6,3), (8,1)$, which is $4$ outcomes.
**Step:** Divide: $\dfrac{4}{8} = \dfrac{1}{2}$.
**Step:** This makes sense, because each outcome pairs an odd first number with an even second number or the other way round, so half of them have an even first number.

---

:: id=shrunken-sample-space-23 kp=shrunken-sample-space d=4 section=shrunken-sample-space-sec2
? Two fair eight-sided dice are rolled. Given that the product of the two numbers is at least $40$, what is the probability that at least one die shows an $8$? Give a fraction.

**Answer:** \frac{7}{10}

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)},$$
where the condition $B$ is the new (shrunken) sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $A$.
**Step:** List the outcomes with a product of at least $40$ by the first die. With $5$ the other die must be $8$. With $6$ the other die is $7$ or $8$. With $7$ the other die is $6$, $7$ or $8$. With $8$ the other die is $5$, $6$, $7$ or $8$. With $4$ or less no outcome works.
**Step:** The new sample space has $1 + 2 + 3 + 4 = 10$ outcomes.
**Step:** The outcomes with an $8$ on at least one die are $(5,8), (6,8), (7,8), (8,5), (8,6), (8,7), (8,8)$, which is $7$ outcomes.
**Step:** Divide the favourable count by the size of the new sample space: $\dfrac{7}{10}$.

---

:: id=shrunken-sample-space-24 kp=shrunken-sample-space d=4 section=shrunken-sample-space-sec2
? Two fair six-sided dice are rolled. Given that the product of the two numbers is $6$ or $12$, what is the probability that the sum is $7$? Give a fraction.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)},$$
where the condition $B$ is the new (shrunken) sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $A$.
**Step:** A product of $6$ comes from $(1,6), (6,1), (2,3), (3,2)$. A product of $12$ comes from $(2,6), (6,2), (3,4), (4,3)$. That is $8$ outcomes, the new sample space.
**Step:** The sum of each outcome is $7, 7, 5, 5$ for the product $6$ and $8, 8, 7, 7$ for the product $12$.
**Step:** The sum is $7$ for $(1,6), (6,1), (3,4), (4,3)$, which is $4$ outcomes.
**Step:** Divide: $\dfrac{4}{8} = \dfrac{1}{2}$.

---

:: id=shrunken-sample-space-25 kp=shrunken-sample-space d=2 section=shrunken-sample-space-sec2
? Three fair coins are tossed. Given that at least one coin shows heads, what is the probability that exactly two coins show heads? Give a fraction.

**Answer:** \frac{3}{7}

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)},$$
where the condition $B$ is the new (shrunken) sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $A$.
**Step:** List all $8$ equally likely outcomes: $HHH, HHT, HTH, THH, HTT, THT, TTH, TTT$.
**Step:** The condition "at least one head" removes only $TTT$, so the new sample space has $7$ outcomes.
**Step:** The outcomes with exactly two heads are $HHT$, $HTH$ and $THH$, which is $3$ outcomes.
**Step:** Divide the favourable count by the size of the new sample space: $\dfrac{3}{7}$.

---

:: id=shrunken-sample-space-26 kp=shrunken-sample-space d=2 section=shrunken-sample-space-sec2
? Three fair coins are tossed. Given that the first coin shows heads, what is the probability that at least two coins show heads? Give a fraction.

**Answer:** \frac{3}{4}

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)},$$
where the condition $B$ is the new (shrunken) sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $A$.
**Step:** The condition fixes the first coin as heads. The outcomes left are $HHH, HHT, HTH, HTT$, so the new sample space has $4$ outcomes.
**Step:** The outcomes with at least two heads are $HHH$, $HHT$ and $HTH$, which is $3$ outcomes. Only $HTT$ has a single head.
**Step:** Divide the favourable count by the size of the new sample space: $\dfrac{3}{4}$.

---

:: id=shrunken-sample-space-27 kp=shrunken-sample-space d=2 section=shrunken-sample-space-sec3
? A card is drawn at random from a standard $52$-card deck. Given that the card is red, what is the probability that it is a face card (jack, queen or king)? Give a fraction.

**Answer:** \frac{3}{13}

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)},$$
where the condition $B$ is the new (shrunken) sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $A$.
**Step:** The new sample space is the red cards, which is $26$ cards (hearts and diamonds).
**Step:** The red face cards are the jack, queen and king of hearts and of diamonds, which is $3 \times 2 = 6$ cards.
**Step:** Divide: $\dfrac{6}{26} = \dfrac{3}{13}$.

---

:: id=shrunken-sample-space-28 kp=shrunken-sample-space d=1 section=shrunken-sample-space-sec2
? Two fair six-sided dice are rolled, and you are told that the sum is $7$. To find the probability that the first die shows a $4$, which list of outcomes should you count in the denominator?

1. All $36$ outcomes of the two dice
2. The $6$ outcomes with a sum of $7$
3. The $6$ outcomes where the first die shows $4$
4. The $11$ outcomes where at least one die shows $4$
5. The $1$ outcome where the first die shows $4$ and the sum is $7$

**Correct:** 2

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)},$$
where the condition $B$ is the new (shrunken) sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $A$.
**Step:** Knowing that the sum is $7$ rules out every other outcome. The new sample space is the set of outcomes with a sum of $7$: $(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)$.
**Step:** The denominator is always the size of this shrunken sample space, which is $6$. That is option 2.
**Step:** The numerator is the part of it where the first die shows $4$, which is the single outcome $(4,3)$. The probability is $\dfrac{1}{6}$. Option 1 would ignore the information, and option 5 is the numerator, not the denominator.

---

:: id=shrunken-sample-space-29 kp=shrunken-sample-space d=2 section=shrunken-sample-space-sec2
? Two fair six-sided dice are rolled. Given that the sum is $9$, find the probability that the first die shows a $5$.

**Template:** $P = \dfrac{\blank{1}}{\blank{4}}$

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)},$$
where the condition $B$ is the new (shrunken) sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $A$.
**Step:** The outcomes with a sum of $9$ are $(3,6), (4,5), (5,4), (6,3)$. That is $4$ outcomes, so the denominator is $4$.
**Step:** The outcomes among them where the first die shows a $5$ are only $(5,4)$, so the numerator is $1$.
**Step:** The probability is $\dfrac{1}{4}$.

---

:: id=shrunken-sample-space-30 kp=shrunken-sample-space d=3 section=shrunken-sample-space-sec2
? Four fair coins are tossed. Given that at least two coins show heads, what is the probability that exactly three coins show heads? Give a fraction.

**Answer:** \frac{4}{11}

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes, and the count of outcomes with exactly $k$ heads in $n$ tosses:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)}, \qquad \binom{n}{k} = \frac{n!}{k!\,(n-k)!}.$$
**Step:** There are $2^4 = 16$ equally likely outcomes. The number of outcomes with exactly $k$ heads is $\dbinom{4}{k}$.
**Step:** The condition "at least two heads" keeps $\dbinom{4}{2} + \dbinom{4}{3} + \dbinom{4}{4} = 6 + 4 + 1 = 11$ outcomes, the new sample space.
**Step:** The outcomes with exactly three heads are $\dbinom{4}{3} = 4$.
**Step:** Divide the favourable count by the size of the new sample space: $\dfrac{4}{11}$.

---

:: id=shrunken-sample-space-31 kp=shrunken-sample-space d=3 section=shrunken-sample-space-sec3
? A card is drawn at random from a standard $52$-card deck. Given that the card is **not** a heart, what is the probability that it is a king? Give a fraction.

**Answer:** \frac{1}{13}

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)},$$
where the condition $B$ is the new (shrunken) sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $A$.
**Step:** The condition removes the $13$ hearts, so the new sample space has $52 - 13 = 39$ cards.
**Step:** The deck has $4$ kings, but one of them is the king of hearts, which is not in the new sample space. So $3$ kings remain.
**Step:** Divide the favourable count by the size of the new sample space: $\dfrac{3}{39}$.
**Step:** Simplify by dividing top and bottom by $3$: $\dfrac{1}{13}$.

---

:: id=shrunken-sample-space-32 kp=shrunken-sample-space d=4 section=shrunken-sample-space-sec2
? Three fair six-sided dice are rolled. Given that all three dice show even numbers, what is the probability that the sum is $12$? Give a fraction.

**Answer:** \frac{7}{27}

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes, and the rule of product for counting the new sample space:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)}, \qquad n(B) = m_1 \times m_2 \times \cdots.$$
**Step:** Each die shows $2$, $4$ or $6$, so the new sample space has $3 \times 3 \times 3 = 27$ equally likely outcomes.
**Step:** List the ways to reach a sum of $12$ with values from $2, 4, 6$. The values $2, 4, 6$ add to $12$, and the values $4, 4, 4$ add to $12$. No other choice of three values does.
**Step:** The values $2, 4, 6$ can be arranged on the three dice in $3! = 6$ orders, and $4, 4, 4$ in $1$ way. That is $7$ outcomes.
**Step:** Divide the favourable count by the size of the new sample space: $\dfrac{7}{27}$.

---

:: id=shrunken-sample-space-33 kp=shrunken-sample-space d=4 section=shrunken-sample-space-sec2
? Two fair six-sided dice are rolled. Given that at least one die shows a $6$ **and** the sum is at least $9$, what is the probability that the sum is at least $11$? Give a fraction.

**Answer:** \frac{3}{7}

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)},$$
where the condition $B$ is the new (shrunken) sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $A$.
**Step:** The condition has two parts, and an outcome must satisfy both. The outcomes with at least one $6$ and a sum of at least $9$ are $(3,6), (6,3), (4,6), (6,4), (5,6), (6,5), (6,6)$. That is $7$ outcomes.
**Step:** The sums of these outcomes are $9, 9, 10, 10, 11, 11, 12$.
**Step:** The sums that are at least $11$ come from $(5,6), (6,5), (6,6)$, which is $3$ outcomes.
**Step:** Divide the favourable count by the size of the new sample space: $\dfrac{3}{7}$.

---

:: id=shrunken-sample-space-34 kp=shrunken-sample-space d=5 section=shrunken-sample-space-sec2
? Two fair eight-sided dice are rolled. Given that the two numbers differ by at least $3$, what is the probability that the sum is even? Give a fraction.

**Answer:** \frac{2}{5}

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)},$$
where the condition $B$ is the new (shrunken) sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $A$.
**Step:** Count the outcomes of the condition by the smaller number. Write the pair as $(a, b)$ with $b - a \ge 3$. For $a = 1$ the larger number is $4$ to $8$ ($5$ choices), for $a = 2$ it is $5$ to $8$ ($4$), for $a = 3$ it is $6$ to $8$ ($3$), for $a = 4$ it is $7, 8$ ($2$), and for $a = 5$ it is $8$ ($1$). That is $5 + 4 + 3 + 2 + 1 = 15$ pairs.
**Step:** Each pair can be rolled in two orders, $(a, b)$ and $(b, a)$, and the numbers differ, so the new sample space has $2 \times 15 = 30$ outcomes.
**Step:** The sum is even when $a$ and $b$ are both odd or both even, which means their difference is even. So the difference must be $4$ or $6$. Differences of $4$: $(1,5), (2,6), (3,7), (4,8)$. Differences of $6$: $(1,7), (2,8)$. That is $6$ pairs.
**Step:** The even-sum outcomes number $2 \times 6 = 12$.
**Step:** Divide: $\dfrac{12}{30} = \dfrac{2}{5}$.

---

:: id=shrunken-sample-space-35 kp=shrunken-sample-space d=5 section=shrunken-sample-space-sec2
? Two fair six-sided dice are rolled. Given that the product of the two numbers is a perfect square, what is the probability that the two dice show the same number? Give a fraction.

**Answer:** \frac{3}{4}

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)},$$
where the condition $B$ is the new (shrunken) sample space and $n(A \cap B)$ counts the outcomes in it that also satisfy $A$.
**Step:** The perfect squares that a product of two numbers from $1$ to $6$ can equal are $1, 4, 9, 16, 25, 36$. Find every outcome for each one.
**Step:** The product $1$ comes from $(1,1)$, $4$ from $(1,4), (4,1), (2,2)$, $9$ from $(3,3)$, $16$ from $(4,4)$, $25$ from $(5,5)$, and $36$ from $(6,6)$. No other pair of numbers up to $6$ gives these products.
**Step:** The new sample space has $1 + 3 + 1 + 1 + 1 + 1 = 8$ outcomes.
**Step:** The doubles among them are $(1,1), (2,2), (3,3), (4,4), (5,5), (6,6)$, which is $6$ outcomes.
**Step:** Divide: $\dfrac{6}{8} = \dfrac{3}{4}$.

---

:: id=shrunken-sample-space-36 kp=shrunken-sample-space d=3 section=shrunken-sample-space-sec2
? Two fair six-sided dice are rolled. Given that the sum is **not** $7$, what is the probability that the two dice show the same number? Give a fraction.

**Answer:** \frac{1}{5}

**Solution:**
**Step:** Recall conditional probability for equally likely outcomes, and the complement rule for counts:
$$P(A \mid B) = \frac{n(A \cap B)}{n(B)}, \qquad n(B') = n(S) - n(B).$$
**Step:** There are $36$ outcomes in all, and $6$ of them have a sum of $7$. Removing those, the new sample space has $36 - 6 = 30$ outcomes.
**Step:** The doubles are $(1,1), (2,2), \dots, (6,6)$, which is $6$ outcomes. Each double has an even sum, so none of them was removed and all $6$ lie in the new sample space.
**Step:** Divide the favourable count by the size of the new sample space: $\dfrac{6}{30}$.
**Step:** Simplify: $\dfrac{6}{30} = \dfrac{1}{5}$.
