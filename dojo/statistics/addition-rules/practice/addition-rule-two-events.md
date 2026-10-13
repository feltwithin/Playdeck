:: id=addition-rule-two-events-01 kp=addition-rule-two-events d=1 section=addition-rule-two-events-sec1
? On a production line, let $S$ be the event that a board has a solder fault and $K$ the event that it has a connector fault. Given $P(S) = 0.32$, $P(K) = 0.41$ and $P(S \cap K) = 0.15$, find the probability that a board has a solder fault **or** a connector fault.

**Answer:** 0.58

**Solution:**
**Step:** "Solder fault or connector fault" is the union $S \cup K$, so we need the addition rule: $P(S \cup K) = P(S) + P(K) - P(S \cap K)$.
**Step:** Boards with both faults are counted once in $P(S)$ and again in $P(K)$, so the overlap has to be taken away once. Substitute the three values: $0.32 + 0.41 - 0.15$.
**Step:** Add first, $0.32 + 0.41 = 0.73$, then subtract the overlap: $0.73 - 0.15 = 0.58$. The union is bigger than each single probability and below $1$, as it should be.

---

:: id=addition-rule-two-events-02 kp=addition-rule-two-events d=1 section=addition-rule-two-events-sec1
? Events $A$ and $B$ have $P(A) = 0.27$, $P(B) = 0.36$ and $P(A \cap B) = 0.09$. Find $P(A \cup B)$.

**Answer:** 0.54

**Solution:**
**Step:** We want the probability of "$A$ or $B$", so the addition rule applies: $P(A \cup B) = P(A) + P(B) - P(A \cap B)$.
**Step:** Add the single probabilities, $0.27 + 0.36 = 0.63$. This total counts the outcomes in both events twice.
**Step:** Remove the double count: $0.63 - 0.09 = 0.54$.

---

:: id=addition-rule-two-events-03 kp=addition-rule-two-events d=2 section=addition-rule-two-events-sec1
? Events $A$ and $B$ have $P(A) = \dfrac25$, $P(B) = \dfrac14$ and $P(A \cap B) = \dfrac1{10}$. Find $P(A \cup B)$. Give a fraction.

**Answer:** \frac{11}{20}

**Solution:**
**Step:** Use the addition rule, $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. The three fractions have different denominators, so first choose a common one: $20$ works for $5$, $4$ and $10$.
**Step:** Rewrite each fraction over $20$: $\dfrac25 = \dfrac{8}{20}$, $\dfrac14 = \dfrac{5}{20}$ and $\dfrac1{10} = \dfrac{2}{20}$.
**Step:** Combine the numerators: $8 + 5 - 2 = 11$, so $P(A \cup B) = \dfrac{11}{20}$. This fraction is already in lowest terms.

---

:: id=addition-rule-two-events-04 kp=addition-rule-two-events d=2 section=addition-rule-two-events-sec1
? Events $A$ and $B$ have $P(A) = \dfrac38$, $P(B) = \dfrac12$ and $P(A \cap B) = \dfrac18$. Find $P(A \cup B)$. Give a fraction.

**Answer:** \frac{3}{4}

**Solution:**
**Step:** The addition rule says $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. The common denominator for $8$, $2$ and $8$ is $8$.
**Step:** Write $\dfrac12$ as $\dfrac48$, so the sum is $\dfrac38 + \dfrac48 - \dfrac18$.
**Step:** Combine the numerators: $3 + 4 - 1 = 6$, which gives $\dfrac68$. Reduce it by dividing top and bottom by $2$: $\dfrac34$.

---

:: id=addition-rule-two-events-05 kp=addition-rule-two-events d=1 section=addition-rule-two-events-sec2
? Events $A$ and $B$ have $P(A) = 0.55$, $P(B) = 0.35$ and $P(A \cup B) = 0.7$. Find $P(A \cap B)$.

**Answer:** 0.2

**Solution:**
**Step:** Start from the addition rule and put in the known values: $0.7 = 0.55 + 0.35 - P(A \cap B)$. The overlap is the only unknown.
**Step:** Add the two single probabilities: $0.55 + 0.35 = 0.9$. This is $0.2$ more than the union $0.7$, and that extra amount is exactly the double-counted overlap.
**Step:** Solve: $P(A \cap B) = 0.9 - 0.7 = 0.2$. Putting it back, $0.55 + 0.35 - 0.2 = 0.7$ matches the given union.

---

:: id=addition-rule-two-events-06 kp=addition-rule-two-events d=1 section=addition-rule-two-events-sec2
? In a batch of cables, $62\%$ have a jacket flaw, $48\%$ have a contact flaw, and $85\%$ have at least one of the two flaws. What is the probability that a cable chosen at random has both flaws? Give a decimal.

**Answer:** 0.25

**Solution:**
**Step:** Recall the addition rule for two events:
$$P(A \cup B) = P(A) + P(B) - P(A \cap B),$$
where the subtraction removes the overlap that was counted twice.
**Step:** Let $J$ be "jacket flaw" and $C$ be "contact flaw". Then $P(J) = 0.62$, $P(C) = 0.48$ and "at least one flaw" is $P(J \cup C) = 0.85$. We want $P(J \cap C)$.
**Step:** Rearrange the addition rule to solve for the overlap: $P(J \cap C) = P(J) + P(C) - P(J \cup C)$.
**Step:** Substitute: $0.62 + 0.48 - 0.85 = 1.10 - 0.85 = 0.25$.

---

:: id=addition-rule-two-events-07 kp=addition-rule-two-events d=1 section=addition-rule-two-events-sec2
? Events $A$ and $B$ have $P(A) = 0.3$, $P(A \cup B) = 0.65$ and $P(A \cap B) = 0.15$. Find $P(B)$.

**Answer:** 0.5

**Solution:**
**Step:** The unknown is $P(B)$. Write the addition rule with the known values in place: $0.65 = 0.3 + P(B) - 0.15$.
**Step:** Move the known numbers to the other side. Adding $0.15$ to the union and subtracting $P(A) = 0.3$ gives $P(B) = 0.65 + 0.15 - 0.3$.
**Step:** Compute: $0.65 + 0.15 = 0.8$, and $0.8 - 0.3 = 0.5$. Substituting back, $0.3 + 0.5 - 0.15 = 0.65$.

---

:: id=addition-rule-two-events-08 kp=addition-rule-two-events d=2 section=addition-rule-two-events-sec2
? Of the wafers in a lot, the probability that a wafer is scratched, or has a void, or both is $0.8$. The probability that it has a void is $0.4$, and the probability that it has both a scratch and a void is $0.1$. What is the probability that a wafer is scratched?

**Answer:** 0.5

**Solution:**
**Step:** Recall the addition rule for two events:
$$P(A \cup B) = P(A) + P(B) - P(A \cap B),$$
where the subtraction removes the overlap that was counted twice.
**Step:** Let $S$ be "scratched" and $V$ be "has a void". "Scratched, or has a void, or both" is the union, so $P(S \cup V) = 0.8$, with $P(V) = 0.4$ and $P(S \cap V) = 0.1$.
**Step:** Write the addition rule with $P(S)$ unknown: $0.8 = P(S) + 0.4 - 0.1$.
**Step:** Solve for the unknown: $P(S) = 0.8 + 0.1 - 0.4 = 0.5$. Half of the wafers are scratched.

---

:: id=addition-rule-two-events-09 kp=addition-rule-two-events d=2 section=addition-rule-two-events-sec3
? A fair $8$-sided die is numbered $1$ to $8$. What is the probability of rolling a prime number or an odd number? Give a fraction.

**Answer:** \frac{5}{8}

**Solution:**
**Step:** Recall the addition rule for two events:
$$P(A \cup B) = P(A) + P(B) - P(A \cap B),$$
where the subtraction removes the overlap that was counted twice.
**Step:** Let $R$ be "prime" and $D$ be "odd". All $8$ faces are equally likely, so each probability is a count over $8$. The primes are $2, 3, 5, 7$, so $P(R) = \dfrac48$. The odd faces are $1, 3, 5, 7$, so $P(D) = \dfrac48$.
**Step:** The faces that are both prime and odd are $3, 5, 7$, so $P(R \cap D) = \dfrac38$. The faces $3, 5, 7$ are the double-counted ones.
**Step:** Apply the addition rule: $\dfrac48 + \dfrac48 - \dfrac38 = \dfrac58$. Listing the favourable faces, $1, 2, 3, 5, 7$, gives $5$ faces out of $8$ as well.

---

:: id=addition-rule-two-events-10 kp=addition-rule-two-events d=2 section=addition-rule-two-events-sec5
? A team has $14$ engineers and $6$ technicians. Of these, $5$ engineers and $2$ technicians hold a safety certificate. One team member is chosen at random. What is the probability that they are an engineer or hold a safety certificate? Give a fraction.

**Answer:** \frac{4}{5}

**Solution:**
**Step:** Recall the addition rule for two events:
$$P(A \cup B) = P(A) + P(B) - P(A \cap B),$$
where the subtraction removes the overlap that was counted twice.
**Step:** There are $14 + 6 = 20$ people, all equally likely to be chosen. Let $E$ be "engineer" and $C$ be "certified". Then $P(E) = \dfrac{14}{20}$, and $P(C) = \dfrac{5 + 2}{20} = \dfrac{7}{20}$.
**Step:** The people who are both an engineer and certified are the $5$ certified engineers, so $P(E \cap C) = \dfrac{5}{20}$.
**Step:** Apply the addition rule: $\dfrac{14}{20} + \dfrac{7}{20} - \dfrac{5}{20} = \dfrac{16}{20} = \dfrac45$.

---

:: id=addition-rule-two-events-11 kp=addition-rule-two-events d=2 section=addition-rule-two-events-sec3
? A fair $24$-sided die is numbered $1$ to $24$. What is the probability of rolling a multiple of $5$ or an even number? Give a fraction.

**Answer:** \frac{7}{12}

**Solution:**
**Step:** Recall the addition rule for two events:
$$P(A \cup B) = P(A) + P(B) - P(A \cap B),$$
where the subtraction removes the overlap that was counted twice.
**Step:** Let $F$ be "multiple of $5$" and $E$ be "even". The multiples of $5$ are $5, 10, 15, 20$, which is $4$ faces. The even numbers are $12$ faces.
**Step:** The numbers that are both a multiple of $5$ and even are $10$ and $20$, which is $2$ faces. These faces appear in both lists, so they are the overlap.
**Step:** Apply the addition rule to the counts over $24$: $\dfrac{4}{24} + \dfrac{12}{24} - \dfrac{2}{24} = \dfrac{14}{24} = \dfrac{7}{12}$.

---

:: id=addition-rule-two-events-12 kp=addition-rule-two-events d=1 section=addition-rule-two-events-sec1
? Which expression gives $P(A \cup B)$ for any two events $A$ and $B$?

1. $P(A) + P(B)$
2. $P(A) + P(B) - P(A \cap B)$
3. $P(A) \cdot P(B)$
4. $P(A) + P(B) + P(A \cap B)$
5. $P(A) - P(B)$

**Correct:** 2

**Solution:**
**Step:** Recall the addition rule for two events:
$$P(A \cup B) = P(A) + P(B) - P(A \cap B),$$
where the subtraction removes the overlap that was counted twice.
**Step:** An outcome in $A \cup B$ is in $A$, in $B$, or in both. Adding $P(A)$ and $P(B)$ counts the outcomes in both **twice**.
**Step:** To count each such outcome once, take the overlap away one time: $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. That is option 2.
**Step:** Option 1 is right only when the overlap is empty. Option 4 would count the overlap three times, and options 3 and 5 are not unions at all.

---

:: id=addition-rule-two-events-13 kp=addition-rule-two-events d=1 section=addition-rule-two-events-sec1
? Events $A$ and $B$ have $P(A) = 0.4$, $P(B) = 0.35$ and $P(A \cap B) = 0.15$. Fill in the addition rule.

**Template:** $P(A \cup B) = \blank{0.4} + \blank{0.35} - \blank{0.15} = \blank{0.6}$

**Solution:**
**Step:** Recall the addition rule for two events:
$$P(A \cup B) = P(A) + P(B) - P(A \cap B),$$
where the subtraction removes the overlap that was counted twice.
**Step:** The addition rule starts with the two single probabilities added together: $P(A) = 0.4$ and $P(B) = 0.35$.
**Step:** Then the probability of the overlap is subtracted once, because the overlap was counted in both single probabilities: $P(A \cap B) = 0.15$.
**Step:** Evaluate: $0.4 + 0.35 - 0.15 = 0.75 - 0.15 = 0.6$.

---

:: id=addition-rule-two-events-14 kp=addition-rule-two-events d=2 section=addition-rule-two-events-sec4
? A card is drawn at random from a standard $52$-card deck. What is the probability of drawing a red card or a face card (a jack, queen or king)? Give a fraction.

**Answer:** \frac{8}{13}

**Solution:**
**Step:** Recall the addition rule for two events:
$$P(A \cup B) = P(A) + P(B) - P(A \cap B),$$
where the subtraction removes the overlap that was counted twice.
**Step:** There are $26$ red cards, so $P(\text{red}) = \dfrac{26}{52}$. Each suit has $3$ face cards and there are $4$ suits, so there are $12$ face cards and $P(\text{face}) = \dfrac{12}{52}$.
**Step:** The cards that are both red and face cards are the jack, queen and king of hearts and of diamonds, which is $6$ cards. So $P(\text{red} \cap \text{face}) = \dfrac{6}{52}$.
**Step:** Apply the addition rule: $\dfrac{26}{52} + \dfrac{12}{52} - \dfrac{6}{52} = \dfrac{32}{52} = \dfrac{8}{13}$.

---

:: id=addition-rule-two-events-15 kp=addition-rule-two-events d=3 section=addition-rule-two-events-sec4
? A card is drawn at random from a standard $52$-card deck. What is the probability of drawing a card numbered $3$ to $9$ (inclusive) or a black card? Give a fraction.

*Hint: aces and face cards are not numbered. Each suit has one card of each number from $2$ to $10$.*

**Answer:** \frac{10}{13}

**Solution:**
**Step:** Recall the addition rule for two events:
$$P(A \cup B) = P(A) + P(B) - P(A \cap B),$$
where the subtraction removes the overlap that was counted twice.
**Step:** The numbers $3, 4, 5, 6, 7, 8, 9$ are $7$ values, and each value appears in $4$ suits, so there are $28$ numbered cards in the range. $P(\text{numbered}) = \dfrac{28}{52}$.
**Step:** Half of the deck is black, so $P(\text{black}) = \dfrac{26}{52}$.
**Step:** The cards that are both are the numbers $3$ to $9$ in spades and in clubs, which is $7 \times 2 = 14$ cards, so $P(\text{both}) = \dfrac{14}{52}$.
**Step:** Apply the addition rule: $\dfrac{28}{52} + \dfrac{26}{52} - \dfrac{14}{52} = \dfrac{40}{52} = \dfrac{10}{13}$.

---

:: id=addition-rule-two-events-16 kp=addition-rule-two-events d=3 section=addition-rule-two-events-sec4
? A card is drawn at random from a standard $52$-card deck. What is the probability of drawing an odd-numbered card ($3, 5, 7$ or $9$) or a heart? Give a fraction.

**Answer:** \frac{25}{52}

**Solution:**
**Step:** Recall the addition rule for two events:
$$P(A \cup B) = P(A) + P(B) - P(A \cap B),$$
where the subtraction removes the overlap that was counted twice.
**Step:** The odd-numbered cards are the values $3, 5, 7, 9$ in $4$ suits, which is $16$ cards. The hearts are $13$ cards. So the single probabilities are $\dfrac{16}{52}$ and $\dfrac{13}{52}$.
**Step:** The overlap is the odd-numbered hearts, the $3, 5, 7, 9$ of hearts, which is $4$ cards.
**Step:** Add the two events: $16 + 13 = 29$ cards, but the $4$ odd hearts were counted twice. The union has $29 - 4 = 25$ cards.
**Step:** The probability is $\dfrac{25}{52}$.

---

:: id=addition-rule-two-events-17 kp=addition-rule-two-events d=2 section=addition-rule-two-events-sec5
? A spinner has $10$ equal sections labelled $\text{A}$ to $\text{J}$. What is the probability that it stops on a vowel or on a letter that comes before $\text{F}$ in the alphabet? Give a decimal.

**Answer:** 0.6

**Solution:**
**Step:** Recall the addition rule for two events:
$$P(A \cup B) = P(A) + P(B) - P(A \cap B),$$
where the subtraction removes the overlap that was counted twice.
**Step:** List the outcomes of each event. The vowels are $\text{A}, \text{E}, \text{I}$, which is $3$ sections. The letters before $\text{F}$ are $\text{A}, \text{B}, \text{C}, \text{D}, \text{E}$, which is $5$ sections.
**Step:** The letters $\text{A}$ and $\text{E}$ are on both lists, so they must be counted only once. Start with the $5$ letters before $\text{F}$ and add only the vowel that is new, which is $\text{I}$.
**Step:** That gives $5 + 1 = 6$ favourable sections out of $10$, so $P = \dfrac{6}{10} = 0.6$. The addition rule gives the same: $3 + 5 - 2 = 6$.

---

:: id=addition-rule-two-events-18 kp=addition-rule-two-events d=2 section=addition-rule-two-events-sec5
? A box holds $20$ cards numbered $1$ to $20$. One card is drawn at random. What is the probability that its number is a multiple of $4$ or less than $7$? Give a fraction.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** Recall the addition rule for two events:
$$P(A \cup B) = P(A) + P(B) - P(A \cap B),$$
where the subtraction removes the overlap that was counted twice.
**Step:** The multiples of $4$ are $4, 8, 12, 16, 20$, which is $5$ cards. The numbers less than $7$ are $1, 2, 3, 4, 5, 6$, which is $6$ cards.
**Step:** The card $4$ is on both lists, so it is the only overlap. Count it once: $5 + 6 - 1 = 10$ favourable cards.
**Step:** All $20$ cards are equally likely, so $P = \dfrac{10}{20} = \dfrac12$.

---

:: id=addition-rule-two-events-19 kp=addition-rule-two-events d=3 section=addition-rule-two-events-sec2
? In a sample of VS-100 units, $40\%$ show output drift in the first test, $30\%$ show drift in the second test, and $55\%$ show drift in at least one of the two tests. What is the probability that a unit shows drift in **both** tests? Give a decimal.

**Answer:** 0.15

**Solution:**
**Step:** Recall the addition rule for two events:
$$P(A \cup B) = P(A) + P(B) - P(A \cap B),$$
where the subtraction removes the overlap that was counted twice.
**Step:** Let $A$ be "drift in the first test" and $B$ be "drift in the second test". Then $P(A) = 0.4$, $P(B) = 0.3$ and "at least one" is the union, so $P(A \cup B) = 0.55$.
**Step:** The two single probabilities add to $0.4 + 0.3 = 0.7$. That is more than the union $0.55$, so some units were counted twice.
**Step:** The excess is the overlap, which the addition rule gives directly: $P(A \cap B) = P(A) + P(B) - P(A \cup B)$.
**Step:** Substitute: $0.4 + 0.3 - 0.55 = 0.15$. So $15\%$ of units show drift in both tests.

---

:: id=addition-rule-two-events-20 kp=addition-rule-two-events d=3 section=addition-rule-two-events-sec2
? Events $A$ and $B$ have $P(A) = \dfrac38$, $P(B) = \dfrac12$ and $P(A \cup B) = \dfrac34$. Find $P(A \cap B)$. Give a fraction.

**Answer:** \frac{1}{8}

**Solution:**
**Step:** Start from the addition rule and solve it for the overlap: $P(A \cap B) = P(A) + P(B) - P(A \cup B)$.
**Step:** Put all three values over the common denominator $8$: $\dfrac38$, $\dfrac12 = \dfrac48$ and $\dfrac34 = \dfrac68$.
**Step:** Substitute: $P(A \cap B) = \dfrac38 + \dfrac48 - \dfrac68$.
**Step:** The numerators give $3 + 4 - 6 = 1$, so $P(A \cap B) = \dfrac18$. This is smaller than both $P(A)$ and $P(B)$, as an overlap must be.

---

:: id=addition-rule-two-events-21 kp=addition-rule-two-events d=3 section=addition-rule-two-events-sec2
? Events $A$ and $B$ have $P(A) = \dfrac15$, $P(A \cup B) = \dfrac7{15}$ and $P(A \cap B) = \dfrac1{15}$. Find $P(B)$. Give a fraction.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** The unknown is $P(B)$. Rearrange the addition rule for it: $P(B) = P(A \cup B) + P(A \cap B) - P(A)$.
**Step:** Write $P(A) = \dfrac15$ as $\dfrac{3}{15}$ so that everything has the denominator $15$.
**Step:** Substitute: $P(B) = \dfrac{7}{15} + \dfrac{1}{15} - \dfrac{3}{15}$.
**Step:** Combine the numerators: $7 + 1 - 3 = 5$, so $P(B) = \dfrac{5}{15} = \dfrac13$.

---

:: id=addition-rule-two-events-22 kp=addition-rule-two-events d=2 section=addition-rule-two-events-sec5
? Of $50$ circuit boards, $18$ have a solder fault, $14$ have a firmware fault and $9$ have both. One board is chosen at random. What is the probability that it has a solder fault or a firmware fault? Give a fraction.

**Answer:** \frac{23}{50}

**Solution:**
**Step:** Recall the addition rule for two events:
$$P(A \cup B) = P(A) + P(B) - P(A \cap B),$$
where the subtraction removes the overlap that was counted twice.
**Step:** The $50$ boards are equally likely, so each probability is a count over $50$. Let $S$ be "solder fault" and $F$ be "firmware fault": $P(S) = \dfrac{18}{50}$, $P(F) = \dfrac{14}{50}$ and $P(S \cap F) = \dfrac{9}{50}$.
**Step:** The $9$ boards with both faults sit inside the $18$ and also inside the $14$, so they would be counted twice by a plain sum.
**Step:** Apply the addition rule: $\dfrac{18}{50} + \dfrac{14}{50} - \dfrac{9}{50} = \dfrac{23}{50}$.

---

:: id=addition-rule-two-events-23 kp=addition-rule-two-events d=3 section=addition-rule-two-events-sec3
? A fair $30$-sided die is numbered $1$ to $30$. What is the probability of rolling a number divisible by $4$ or divisible by $6$? Give a fraction.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** Recall the addition rule for two events:
$$P(A \cup B) = P(A) + P(B) - P(A \cap B),$$
where the subtraction removes the overlap that was counted twice.
**Step:** The multiples of $4$ up to $30$ are $4, 8, \dots, 28$, which is $7$ faces. The multiples of $6$ are $6, 12, 18, 24, 30$, which is $5$ faces.
**Step:** A number divisible by both $4$ and $6$ is divisible by their least common multiple, $12$. The faces $12$ and $24$ qualify, so the overlap is $2$ faces. The least common multiple is $12$ and not $24$, because $4$ and $6$ share a factor $2$.
**Step:** Apply the addition rule to the counts: $7 + 5 - 2 = 10$ favourable faces out of $30$.
**Step:** The probability is $\dfrac{10}{30} = \dfrac13$.

---

:: id=addition-rule-two-events-24 kp=addition-rule-two-events d=3 section=addition-rule-two-events-sec4
? A card is drawn at random from a standard $52$-card deck. What is the probability of drawing a black card or a card with a prime number ($2, 3, 5$ or $7$)? Give a fraction.

**Answer:** \frac{17}{26}

**Solution:**
**Step:** Recall the addition rule for two events:
$$P(A \cup B) = P(A) + P(B) - P(A \cap B),$$
where the subtraction removes the overlap that was counted twice.
**Step:** There are $26$ black cards. The prime numbers $2, 3, 5, 7$ each appear in $4$ suits, so there are $16$ prime-numbered cards.
**Step:** The cards that are both are the primes in spades and clubs: $4$ values times $2$ black suits is $8$ cards.
**Step:** Apply the addition rule to the counts: $26 + 16 - 8 = 34$ favourable cards out of $52$.
**Step:** The probability is $\dfrac{34}{52} = \dfrac{17}{26}$.

---

:: id=addition-rule-two-events-25 kp=addition-rule-two-events d=3 section=addition-rule-two-events-sec5
? A group has $15$ men and $25$ women. Of the men, $6$ are left-handed, and of the women, $10$ are left-handed. One person is chosen at random. What is the probability that the person is a woman or left-handed? Give a fraction.

**Answer:** \frac{31}{40}

**Solution:**
**Step:** Recall the addition rule for two events:
$$P(A \cup B) = P(A) + P(B) - P(A \cap B),$$
where the subtraction removes the overlap that was counted twice.
**Step:** The group has $15 + 25 = 40$ people. Let $W$ be "woman" and $L$ be "left-handed". Then $P(W) = \dfrac{25}{40}$, and the left-handed people number $6 + 10 = 16$, so $P(L) = \dfrac{16}{40}$.
**Step:** The people who are both a woman and left-handed are the $10$ left-handed women, so $P(W \cap L) = \dfrac{10}{40}$.
**Step:** Apply the addition rule: $\dfrac{25}{40} + \dfrac{16}{40} - \dfrac{10}{40} = \dfrac{31}{40}$.
**Step:** As a check, the people who are neither a woman nor left-handed are the $9$ right-handed men, and $\dfrac{31}{40} + \dfrac{9}{40} = 1$.

---

:: id=addition-rule-two-events-26 kp=addition-rule-two-events d=3 section=addition-rule-two-events-sec1
? In a sample of VS-100 units, $34\%$ have a drift fault, $27\%$ have a noise fault, and $12\%$ have both. What is the probability that a unit has **neither** fault? Give a decimal.

**Answer:** 0.51

**Solution:**
**Step:** Recall the addition rule for two events, and the complement rule for "neither":
$$P(A \cup B) = P(A) + P(B) - P(A \cap B), \qquad P(\text{neither}) = 1 - P(A \cup B).$$
**Step:** Let $D$ be "drift fault" and $N$ be "noise fault". We are given $P(D) = 0.34$, $P(N) = 0.27$ and $P(D \cap N) = 0.12$. "Neither" is the opposite of "at least one", so we first need $P(D \cup N)$.
**Step:** Apply the addition rule: $P(D \cup N) = 0.34 + 0.27 - 0.12 = 0.49$.
**Step:** "Neither fault" is the complement of the union, so the complement rule applies: $P((D \cup N)') = 1 - P(D \cup N)$.
**Step:** Substitute: $1 - 0.49 = 0.51$.

---

:: id=addition-rule-two-events-27 kp=addition-rule-two-events d=3 section=addition-rule-two-events-sec3
? A $3$-digit code is made by choosing each digit from $0$ to $9$ independently at random, with repeats allowed. What is the probability that the code starts with a $7$ or ends with a $7$?

**Answer:** 0.19

**Solution:**
**Step:** Recall the addition rule for two events:
$$P(A \cup B) = P(A) + P(B) - P(A \cap B),$$
where the subtraction removes the overlap that was counted twice.
**Step:** Let $S$ be "the first digit is $7$" and $T$ be "the last digit is $7$". There are $10^3 = 1000$ codes, all equally likely.
**Step:** Fix the first digit as $7$ and choose the other two freely: $10 \times 10 = 100$ codes, so $P(S) = \dfrac{100}{1000} = 0.1$. By the same count, $P(T) = 0.1$.
**Step:** The codes that start **and** end with $7$ have only the middle digit free, so there are $10$ of them and $P(S \cap T) = \dfrac{10}{1000} = 0.01$.
**Step:** Apply the addition rule: $0.1 + 0.1 - 0.01 = 0.19$.

---

:: id=addition-rule-two-events-28 kp=addition-rule-two-events d=4 section=addition-rule-two-events-sec5
? An integer is chosen at random from $1$ to $100$. What is the probability that it is divisible by $6$ or by $8$? Give a decimal.

**Answer:** 0.24

**Solution:**
**Step:** Recall the addition rule for two events:
$$P(A \cup B) = P(A) + P(B) - P(A \cap B),$$
where the subtraction removes the overlap that was counted twice.
**Step:** Let $A$ be "divisible by $6$" and $B$ be "divisible by $8$". The multiples of $6$ up to $100$ number $\lfloor 100/6 \rfloor = 16$, and the multiples of $8$ number $\lfloor 100/8 \rfloor = 12$.
**Step:** A number divisible by both $6$ and $8$ is divisible by their least common multiple. Since $6 = 2 \cdot 3$ and $8 = 2^3$, the least common multiple is $2^3 \cdot 3 = 24$, not $48$.
**Step:** The multiples of $24$ up to $100$ number $\lfloor 100/24 \rfloor = 4$, which are $24, 48, 72, 96$. That is the overlap.
**Step:** Apply the addition rule to the counts: $16 + 12 - 4 = 24$ favourable integers out of $100$, so $P = 0.24$.

---

:: id=addition-rule-two-events-29 kp=addition-rule-two-events d=4 section=addition-rule-two-events-sec2
? Events $A$ and $B$ satisfy $P(A) = 2P(B)$, $P(A \cap B) = 0.15$ and $P(A \cup B) = 0.9$. Find $P(A)$.

**Answer:** 0.7

**Solution:**
**Step:** Recall the addition rule for two events:
$$P(A \cup B) = P(A) + P(B) - P(A \cap B),$$
where the subtraction removes the overlap that was counted twice.
**Step:** Let $x = P(B)$. Then $P(A) = 2x$, and we know the overlap $0.15$ and the union $0.9$.
**Step:** Write the addition rule with these quantities: $0.9 = 2x + x - 0.15$.
**Step:** Collect the terms: $3x = 0.9 + 0.15 = 1.05$, so $x = 0.35$. This is $P(B)$.
**Step:** The question asks for $P(A) = 2x = 2 \times 0.35 = 0.7$. Check: $0.7 + 0.35 - 0.15 = 0.9$.

---

:: id=addition-rule-two-events-30 kp=addition-rule-two-events d=5 section=addition-rule-two-events-sec2
? Events $A$ and $B$ satisfy $P(A \cap B) = x$, $P(A) = 3x$, $P(B) = 5x$ and $P(A \cup B) = 0.7$. Find $x$.

**Answer:** 0.1

**Solution:**
**Step:** Recall the addition rule for two events:
$$P(A \cup B) = P(A) + P(B) - P(A \cap B),$$
where the subtraction removes the overlap that was counted twice.
**Step:** Every probability is written in terms of the overlap $x$, so the addition rule becomes an equation in $x$ alone.
**Step:** Write the rule: $P(A \cup B) = P(A) + P(B) - P(A \cap B)$, which becomes $0.7 = 3x + 5x - x$.
**Step:** Combine the like terms on the right: $3x + 5x - x = 7x$, so $0.7 = 7x$.
**Step:** Divide by $7$: $x = 0.1$. Then $P(A) = 0.3$, $P(B) = 0.5$ and $P(A \cap B) = 0.1$.
**Step:** Check that these values make sense: the overlap $0.1$ is below both $0.3$ and $0.5$, and $0.3 + 0.5 - 0.1 = 0.7$ matches the given union.

---

:: id=addition-rule-two-events-31 kp=addition-rule-two-events d=4 section=addition-rule-two-events-sec2
? Which of these sets of values **cannot** be the probabilities $P(A)$, $P(B)$ and $P(A \cap B)$ of two events $A$ and $B$?

1. $P(A) = 0.5$, $P(B) = 0.4$, $P(A \cap B) = 0.2$
2. $P(A) = 0.3$, $P(B) = 0.6$, $P(A \cap B) = 0.3$
3. $P(A) = 0.7$, $P(B) = 0.5$, $P(A \cap B) = 0.1$
4. $P(A) = 0.2$, $P(B) = 0.9$, $P(A \cap B) = 0.15$
5. $P(A) = 0.6$, $P(B) = 0.6$, $P(A \cap B) = 0.6$

**Correct:** 3

**Solution:**
**Step:** Recall the addition rule for two events, and the axiom that bounds every probability:
$$P(A \cup B) = P(A) + P(B) - P(A \cap B), \qquad 0 \le P(\cdot) \le 1.$$
**Step:** A valid set must satisfy two conditions. The overlap cannot exceed either single probability, and the union $P(A) + P(B) - P(A \cap B)$ must not exceed $1$.
**Step:** Test each option. Option 1 gives a union of $0.5 + 0.4 - 0.2 = 0.7$. Option 2 gives $0.3 + 0.6 - 0.3 = 0.6$, where $A$ sits inside $B$. Option 4 gives $0.2 + 0.9 - 0.15 = 0.95$. Option 5 gives $0.6$, where the two events are the same event. All four are fine.
**Step:** Option 3 gives a union of $0.7 + 0.5 - 0.1 = 1.1$, which is greater than $1$ and so is impossible. A union is a probability and must be at most $1$.
**Step:** So option 3 is the one set of values that cannot be the probabilities of two events.

---

:: id=addition-rule-two-events-32 kp=addition-rule-two-events d=4 section=addition-rule-two-events-sec2
? Events $A$ and $B$ have $P(A) = 0.5$, $P(B) = 0.4$ and $P(A \cup B) = 0.7$. What is the probability that **exactly one** of the two events happens?

**Answer:** 0.5

**Solution:**
**Step:** Recall the addition rule for two events, and the probability that exactly one of them happens:
$$P(A \cup B) = P(A) + P(B) - P(A \cap B), \qquad P(\text{exactly one}) = P(A) + P(B) - 2P(A \cap B).$$
**Step:** "Exactly one" means $A$ happens without $B$, or $B$ happens without $A$. It does not include the outcomes where both happen.
**Step:** First find the overlap with the addition rule: $P(A \cap B) = 0.5 + 0.4 - 0.7 = 0.2$.
**Step:** The outcomes where at least one event happens have probability $0.7$, and the outcomes where both happen have probability $0.2$, so "exactly one" is the difference.
**Step:** $0.7 - 0.2 = 0.5$. As a check, only $A$ is $0.5 - 0.2 = 0.3$, only $B$ is $0.4 - 0.2 = 0.2$, and $0.3 + 0.2 = 0.5$.

---

:: id=addition-rule-two-events-33 kp=addition-rule-two-events d=4 section=addition-rule-two-events-sec2
? Events $A$ and $B$ have $P(A) = 0.7$ and $P(B) = 0.6$. What is the **smallest** value that $P(A \cap B)$ can take?

**Answer:** 0.3

**Solution:**
**Step:** By the addition rule, $P(A \cap B) = P(A) + P(B) - P(A \cup B) = 1.3 - P(A \cup B)$. The overlap is smallest when the union is as large as possible.
**Step:** A union is a probability, so it can be at most $1$. Taking $P(A \cup B) = 1$ gives the smallest overlap.
**Step:** $P(A \cap B) = 1.3 - 1 = 0.3$.
**Step:** This makes sense: $A$ and $B$ together are too big to fit in the sample space without overlapping, and the excess $1.3 - 1 = 0.3$ has to be shared by both events.

---

:: id=addition-rule-two-events-34 kp=addition-rule-two-events d=4 section=addition-rule-two-events-sec1
? Which statements are true for any events $A$ and $B$?

I. $P(A \cup B) \ge P(A)$

II. $P(A \cup B) \le P(A) + P(B)$

III. $P(A \cap B) \ge P(A) + P(B) - 1$

1. I only
2. II only
3. I and II only
4. II and III only
5. I, II and III

**Correct:** 5

**Solution:**
**Step:** Recall the addition rule for two events:
$$P(A \cup B) = P(A) + P(B) - P(A \cap B),$$
together with the fact that the overlap $A \cap B$ lies inside both $A$ and $B$, so $P(A \cap B) \le \min\{P(A), P(B)\}$.
**Step:** Statement I: $A$ is inside $A \cup B$, so the union has at least as much probability as $A$. True.
**Step:** Statement II: by the addition rule, $P(A \cup B) = P(A) + P(B) - P(A \cap B)$, and the overlap $P(A \cap B)$ is never negative. So the union is at most $P(A) + P(B)$. True.
**Step:** Statement III: the union is at most $1$, so $P(A) + P(B) - P(A \cap B) \le 1$. Rearranging gives $P(A \cap B) \ge P(A) + P(B) - 1$. True.
**Step:** All three statements hold, so the answer is option 5.

---

:: id=addition-rule-two-events-35 kp=addition-rule-two-events d=5 section=addition-rule-two-events-sec2
? A bit stream is checked in two ways. Let $A$ be the event that the parity check fails and $B$ the event that the checksum fails. The probability that the parity check fails is $0.12$ more than the probability that the checksum fails, and $P(A \cap B) = 0.1$ and $P(A \cup B) = 0.8$. What is $P(B)$? Give a decimal.

**Answer:** 0.39

**Solution:**
**Step:** Recall the addition rule for two events:
$$P(A \cup B) = P(A) + P(B) - P(A \cap B),$$
where the subtraction removes the overlap that was counted twice.
**Step:** Let $x = P(B)$. The parity check fails $0.12$ more often than the checksum, so $P(A) = x + 0.12$.
**Step:** Write the addition rule with these quantities: $P(A \cup B) = P(A) + P(B) - P(A \cap B)$, so $0.8 = (x + 0.12) + x - 0.1$.
**Step:** Simplify the right-hand side: $2x + 0.02 = 0.8$.
**Step:** Subtract $0.02$: $2x = 0.78$, so $x = 0.39$. This is $P(B)$.
**Step:** Check: $P(A) = 0.39 + 0.12 = 0.51$, and $0.51 + 0.39 - 0.1 = 0.8$ matches the union. Both single probabilities are at least the overlap $0.1$, as they must be.
