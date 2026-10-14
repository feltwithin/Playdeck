:: id=equally-likely-outcomes-01 kp=equally-likely-outcomes d=1 section=equally-likely-outcomes-sec1
? A jar holds $5$ red, $8$ green and $7$ yellow counters. One counter is picked at random. What is the probability that it is green? Give a fraction.

**Answer:** \frac{2}{5}

**Solution:**
**Step:** The counters are the outcomes and each is equally likely to be picked, so $P(A) = \dfrac{n}{N}$ with $N$ the number of counters and $n$ the number of green ones.
**Step:** Add the groups for the total: $N = 5 + 8 + 7 = 20$. The favourable count is the green counters, $n = 8$.
**Step:** Divide and simplify: $P(\text{green}) = \dfrac{8}{20} = \dfrac{2}{5}$.

---

:: id=equally-likely-outcomes-02 kp=equally-likely-outcomes d=1 section=equally-likely-outcomes-sec1
? A workshop has $40$ visitors: $18$ engineers, $14$ students and $8$ managers. One visitor is chosen at random for a survey. What is the probability that the visitor is a student? Give a fraction.

**Answer:** \frac{7}{20}

**Solution:**
**Step:** Recall the equally-likely rule: if the sample space has $N$ equally likely outcomes and event $A$ contains $n$ of them, then
$$P(A) = \frac{n}{N}.$$
**Step:** Each visitor is equally likely to be chosen, so the probability is the number of favourable visitors over the number of visitors.
**Step:** The total is given as $N = 40$, and it matches the groups: $18 + 14 + 8 = 40$. The students number $n = 14$.
**Step:** $P(\text{student}) = \dfrac{14}{40} = \dfrac{7}{20}$, which is $0.35$.

---

:: id=equally-likely-outcomes-03 kp=equally-likely-outcomes d=1 section=equally-likely-outcomes-sec1
? Two fair spinners, each with sections numbered $1$ to $4$, are spun together. What is the probability that both show the same number? Give a fraction.

**Answer:** \frac{1}{4}

**Solution:**
**Step:** Recall the equally-likely rule: if the sample space has $N$ equally likely outcomes and event $A$ contains $n$ of them, then
$$P(A) = \frac{n}{N}.$$
The rule of product gives $N$ for a pair of independent choices: $N = N_1 \times N_2$.
**Step:** Each spinner has $4$ equally likely results, so the pair has $N = 4 \cdot 4 = 16$ equally likely outcomes, from $(1,1)$ to $(4,4)$.
**Step:** The pairs with the same number are $(1,1), (2,2), (3,3), (4,4)$, so $n = 4$.
**Step:** $P = \dfrac{4}{16} = \dfrac{1}{4}$.

---

:: id=equally-likely-outcomes-04 kp=equally-likely-outcomes d=1 section=equally-likely-outcomes-sec2
? A fair $8$-sided die, numbered $1$ to $8$, is rolled once. What is the probability of **not** rolling a $3$? Give a fraction.

**Answer:** \frac{7}{8}

**Solution:**
**Step:** Recall the equally-likely rule: if the sample space has $N$ equally likely outcomes and event $A$ contains $n$ of them, then
$$P(A) = \frac{n}{N}.$$
**Step:** The sample space is $\{1, 2, \dots, 8\}$ and each face is equally likely, so $N = 8$.
**Step:** "Not a $3$" means every face except the $3$. That leaves $n = 8 - 1 = 7$ faces: $1, 2, 4, 5, 6, 7, 8$.
**Step:** Divide the favourable count by the total, which gives $P = \dfrac{7}{8}$. Equivalently, $1 - \dfrac18$: all of the probability except the one face.

---

:: id=equally-likely-outcomes-05 kp=equally-likely-outcomes d=2 section=equally-likely-outcomes-sec3
? A drawer holds $12$ black pens, $9$ blue pens, $4$ red pens and $5$ green pens. One pen is picked at random. What is the probability that it is black or blue? Give a fraction.

**Answer:** \frac{7}{10}

**Solution:**
**Step:** Recall the equally-likely rule: if the sample space has $N$ equally likely outcomes and event $A$ contains $n$ of them, then
$$P(A) = \frac{n}{N}.$$
**Step:** Each pen is equally likely to be picked, so we need the number of pens in the event over the number of pens in the drawer.
**Step:** The total is $N = 12 + 9 + 4 + 5 = 30$ pens.
**Step:** A pen has one colour, so the black and blue groups share no pen and we can add them: $n = 12 + 9 = 21$.
**Step:** $P(\text{black or blue}) = \dfrac{21}{30} = \dfrac{7}{10}$.

---

:: id=equally-likely-outcomes-06 kp=equally-likely-outcomes d=2 section=equally-likely-outcomes-sec3
? A fair $24$-sided die is numbered $1$ to $24$ and rolled once. What is the probability that the number is divisible by $5$ or by $8$? Give a fraction.

**Answer:** \frac{7}{24}

**Solution:**
**Step:** Recall the equally-likely rule: if the sample space has $N$ equally likely outcomes and event $A$ contains $n$ of them, then
$$P(A) = \frac{n}{N},$$
and for a union of two events, count each outcome once: $n(A \cup B) = n(A) + n(B) - n(A \cap B)$.
**Step:** There are $N = 24$ equally likely faces. We list the faces in each condition and check whether any face appears in both lists.
**Step:** Divisible by $5$: $\{5, 10, 15, 20\}$, which is $4$ faces. Divisible by $8$: $\{8, 16, 24\}$, which is $3$ faces. No face is in both lists.
**Step:** The lists do not overlap, so $n = 4 + 3 = 7$, and $P = \dfrac{7}{24}$.

---

:: id=equally-likely-outcomes-07 kp=equally-likely-outcomes d=2 section=equally-likely-outcomes-sec1
? For which of these experiments are the recorded results equally likely?

I. A fair die is rolled and the number shown is recorded.

II. Two fair coins are tossed and the number of heads ($0$, $1$ or $2$) is recorded.

III. A part is tested and recorded as pass or fail, when $95\%$ of the parts pass.

1. I only
2. II only
3. I and II only
4. I and III only
5. II and III only

**Correct:** 1

**Solution:**
**Step:** Recall the equally-likely rule: if the sample space has $N$ equally likely outcomes and event $A$ contains $n$ of them, then
$$P(A) = \frac{n}{N}.$$
**Step:** Results are equally likely when no one of them is favoured over another, so the formula $P(A) = n/N$ may be used.
**Step:** I: a fair die gives each of the faces $1$ to $6$ the same chance. Equally likely.
**Step:** II: the results $0, 1, 2$ are not equally likely. One head can happen as $HT$ or $TH$ but zero heads only as $TT$, so $P(1) = \tfrac12$ while $P(0) = \tfrac14$. Not equally likely.
**Step:** III: passing has chance $95\%$ and failing only $5\%$. Not equally likely. Only I qualifies, option 1.

---

:: id=equally-likely-outcomes-14 kp=equally-likely-outcomes d=2 section=equally-likely-outcomes-sec1
? Two fair dice are rolled. Each point on the grid is an outcome (first die, second die), and all $36$ outcomes are equally likely. The outcomes where the sum is $8$ are marked except for two. Add the two missing points.

**Plot:** x 1 to 6 step 1 "First die"; y 1 to 6 step 1 "Second die"; given (2,6) (3,5) (4,4)
**Answer:** (5,3) (6,2)

**Solution:**
**Step:** Recall the equally-likely rule: if the sample space has $N$ equally likely outcomes and event $A$ contains $n$ of them, then
$$P(A) = \frac{n}{N}.$$
**Step:** The event is "the sum is $8$". A point $(x, y)$ is in it when $x + y = 8$, so we need every pair of faces adding to $8$.
**Step:** Go through the first die. If $x = 2$ then $y = 6$. If $x = 3$ then $y = 5$. If $x = 4$ then $y = 4$. If $x = 5$ then $y = 3$. If $x = 6$ then $y = 2$. The first three are already marked.
**Step:** Add $(5, 3)$ and $(6, 2)$. The finished event has $5$ points in a diagonal, so $P(\text{sum is } 8) = \dfrac{5}{36}$.

---

:: id=axioms-and-complements-07 kp=equally-likely-outcomes d=1 section=equally-likely-outcomes-sec5
? A controller is always in exactly one of four modes. The probabilities of three are $P(\text{idle}) = 0.45$, $P(\text{run}) = 0.30$ and $P(\text{test}) = 0.15$. Find $P(\text{error})$.

**Answer:** 0.1

**Solution:**
**Step:** Recall the second axiom: the whole sample space $S$ is certain, so
$$P(S) = 1,$$
and when the outcomes are mutually exclusive and make up $S$, their probabilities add to $1$.
**Step:** The four modes make up the whole sample space, so their probabilities add to $1$ (the second axiom).
**Step:** The three known probabilities add to $0.45 + 0.30 + 0.15 = 0.90$, so the missing mode takes whatever is left.
**Step:** The remainder is $P(\text{error}) = 1 - 0.90 = 0.10$.

---

:: id=axioms-and-complements-10 kp=equally-likely-outcomes d=2 section=equally-likely-outcomes-sec5
? Which of these numbers can **not** be the probability of an event?

1. $0.04$
2. $1$
3. $\dfrac{4}{3}$
4. $0$
5. $\dfrac{5}{100}$

**Correct:** 3

**Solution:**
**Step:** Recall the first axiom: for any event $A$,
$$0 \le P(A) \le 1.$$
**Step:** The first axiom says every probability lies between $0$ and $1$ inclusive. Zero means the event is impossible and one means it is certain.
**Step:** Check each option. $0.04$, $\dfrac{5}{100} = 0.05$, $0$ and $1$ are all in the interval $[0, 1]$.
**Step:** $\dfrac43 \approx 1.33$ is larger than $1$. No event can happen more than certainly, so option 3 is not a probability.

---

:: id=axioms-and-complements-11 kp=equally-likely-outcomes d=2 section=equally-likely-outcomes-sec5
? A sensor reading falls in one of four ranges $a$, $b$, $c$, $d$. Which assignment of probabilities $(P(a), P(b), P(c), P(d))$ is valid?

1. $(0.3,\ 0.3,\ 0.3,\ 0.3)$
2. $(0.5,\ 0.2,\ 0.2,\ 0.1)$
3. $(0.4,\ 0.4,\ 0.4,\ -0.2)$
4. $(0.25,\ 0.25,\ 0.25,\ 0.15)$
5. $(0.6,\ 0.3,\ 0.2,\ 0.1)$

**Correct:** 2

**Solution:**
**Step:** Recall the axioms. For outcomes that make up a sample space $S$, a valid assignment satisfies
$$0 \le P(\text{outcome}) \le 1 \quad\text{for each outcome}, \qquad P(S) = 1.$$
**Step:** A valid assignment needs two things: every value between $0$ and $1$, and a total of exactly $1$.
**Step:** Option 3 adds to $1$, but $-0.2$ is not a probability. Options 1 and 5 add to $1.2$, which is too much. Option 4 adds to $0.9$, which leaves $0.1$ unassigned.
**Step:** Option 2: $0.5 + 0.2 + 0.2 + 0.1 = 1.0$ and each value is in $[0, 1]$. It is the valid one.

---

:: id=probability-axioms-12 kp=equally-likely-outcomes d=1 section=equally-likely-outcomes-sec1
? A parcel depot sorted $60$ parcels by size: small $24$, medium $27$, large $9$. One parcel is chosen at random. What is the probability that it is medium? Give a fraction.

**Answer:** \frac{9}{20}

**Solution:**
**Step:** The parcels are the outcomes and each is equally likely to be chosen, so the equally-likely rule applies: $P(A) = \dfrac{n}{N}$.
**Step:** The total is given as $N = 60$, and the groups confirm it: $24 + 27 + 9 = 60$.
**Step:** The favourable outcomes are the medium parcels, so $n = 27$.
**Step:** Divide and simplify: $P(\text{medium}) = \dfrac{27}{60} = \dfrac{9}{20}$, which is $0.45$.

---

:: id=probability-axioms-13 kp=equally-likely-outcomes d=1 section=equally-likely-outcomes-sec1
? A bag holds tiles numbered $1$ to $15$, one tile for each number. One tile is drawn at random. What is the probability that its number is a multiple of $4$? Give a fraction.

**Answer:** \frac{1}{5}

**Solution:**
**Step:** Each tile is equally likely to be drawn, so $P(A) = \dfrac{n}{N}$ with $N$ the number of tiles and $n$ the number in the event.
**Step:** The sample space is $\{1, 2, \dots, 15\}$, so $N = 15$.
**Step:** The multiples of $4$ up to $15$ are $4$, $8$ and $12$, so $n = 3$.
**Step:** $P = \dfrac{3}{15} = \dfrac{1}{5}$.

---

:: id=probability-axioms-14 kp=equally-likely-outcomes d=2 section=equally-likely-outcomes-sec2
? A fair $20$-sided die, numbered $1$ to $20$, is rolled once. What is the probability that the number is **not** a multiple of $5$? Give a fraction.

**Answer:** \frac{4}{5}

**Solution:**
**Step:** The faces are equally likely, so $P(A) = \dfrac{n}{N}$, and "not" means every outcome outside the stated event.
**Step:** The sample space has $N = 20$ faces. The multiples of $5$ are $5, 10, 15, 20$, which is $4$ faces.
**Step:** The faces that are not multiples of $5$ number $n = 20 - 4 = 16$.
**Step:** $P = \dfrac{16}{20} = \dfrac{4}{5}$.

---

:: id=probability-axioms-15 kp=equally-likely-outcomes d=2 section=equally-likely-outcomes-sec3
? A box holds $30$ cables: $11$ are red, $9$ are blue, $6$ are white and $4$ are black. One cable is picked at random. What is the probability that it is white or black? Give a fraction.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** Every cable is equally likely to be picked, so $P(A) = \dfrac{n}{N}$ with $N = 30$ cables in the box.
**Step:** A cable has only one colour, so the white and black groups share no cable and we may add their counts.
**Step:** The favourable count is $n = 6 + 4 = 10$.
**Step:** $P(\text{white or black}) = \dfrac{10}{30} = \dfrac{1}{3}$.

---

:: id=probability-axioms-16 kp=equally-likely-outcomes d=1 section=equally-likely-outcomes-sec4
? One card is drawn from a well-shuffled standard $52$-card deck. What is the probability that it is a heart? Give a fraction.

**Answer:** \frac{1}{4}

**Solution:**
**Step:** The deck is well shuffled, so each of the $52$ cards is equally likely and $P(A) = \dfrac{n}{N}$ with $N = 52$.
**Step:** The deck has $4$ suits of $13$ cards each, and hearts are one suit.
**Step:** So the favourable count is the size of one suit, $n = 13$ cards out of the $52$ in the deck.
**Step:** $P(\text{heart}) = \dfrac{13}{52} = \dfrac{1}{4}$.

---

:: id=probability-axioms-17 kp=equally-likely-outcomes d=2 section=equally-likely-outcomes-sec4
? One card is drawn from a standard $52$-card deck. What is the probability that it is a face card or an ace? Give a fraction.

**Answer:** \frac{4}{13}

**Solution:**
**Step:** The $52$ cards are equally likely, so $P(A) = \dfrac{n}{N}$ with $N = 52$.
**Step:** There are $3 \times 4 = 12$ face cards (jack, queen, king in each suit) and $4$ aces.
**Step:** No card is both a face card and an ace, so the groups do not overlap and $n = 12 + 4 = 16$.
**Step:** $P = \dfrac{16}{52} = \dfrac{4}{13}$.

---

:: id=probability-axioms-18 kp=equally-likely-outcomes d=2 section=equally-likely-outcomes-sec4
? Two fair six-sided dice are rolled together. What is the probability that the two numbers add to $7$? Give a fraction.

**Answer:** \frac{1}{6}

**Solution:**
**Step:** List outcomes as ordered pairs, so that each is equally likely. Each die has $6$ faces, so the product rule gives $N = 6 \times 6 = 36$ pairs.
**Step:** Write the pairs with total $7$: $(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)$.
**Step:** That is $n = 6$ favourable pairs. Note that $(1,6)$ and $(6,1)$ are different outcomes.
**Step:** $P = \dfrac{6}{36} = \dfrac{1}{6}$.

---

:: id=probability-axioms-19 kp=equally-likely-outcomes d=3 section=equally-likely-outcomes-sec3
? Two fair six-sided dice are rolled together. What is the probability that the larger number shown is at most $2$? Give a fraction.

**Answer:** \frac{1}{9}

**Solution:**
**Step:** Use ordered pairs so that every outcome is equally likely. The product rule gives $N = 6 \times 6 = 36$.
**Step:** The larger number is at most $2$ exactly when both dice show $1$ or $2$, so each die has $2$ allowed faces.
**Step:** The favourable pairs are $(1,1), (1,2), (2,1), (2,2)$, so $n = 2 \times 2 = 4$.
**Step:** $P = \dfrac{4}{36} = \dfrac{1}{9}$.

---

:: id=probability-axioms-20 kp=equally-likely-outcomes d=4 section=equally-likely-outcomes-sec1
? Two fair six-sided dice are rolled together. What is the probability that the sum is a prime number? Give a fraction.

**Answer:** \frac{5}{12}

**Solution:**
**Step:** Ordered pairs are equally likely, so $P(A) = \dfrac{n}{N}$ with $N = 6 \times 6 = 36$.
**Step:** The possible sums run from $2$ to $12$, and the primes among them are $2, 3, 5, 7, 11$.
**Step:** Count the pairs for each prime sum: sum $2$ has $1$ pair, sum $3$ has $2$, sum $5$ has $4$, sum $7$ has $6$, sum $11$ has $2$.
**Step:** These sums are different, so no pair is counted twice: $n = 1 + 2 + 4 + 6 + 2 = 15$.
**Step:** $P = \dfrac{15}{36} = \dfrac{5}{12}$.

---

:: id=probability-axioms-21 kp=equally-likely-outcomes d=4 section=equally-likely-outcomes-sec4
? One card is drawn from a standard $52$-card deck. What is the probability that it is a heart or a face card? Give a fraction.

**Answer:** \frac{11}{26}

**Solution:**
**Step:** The $52$ cards are equally likely, so $P(A) = \dfrac{n}{N}$ with $N = 52$. This time the two groups overlap, so adding the counts would count some cards twice.
**Step:** There are $13$ hearts and $12$ face cards. The cards in both groups are the jack, queen and king of hearts, which is $3$ cards.
**Step:** Count each card once: $n = 13 + 12 - 3 = 22$.
**Step:** Check by listing: the $13$ hearts plus the $9$ face cards of the other suits gives $22$ cards.
**Step:** $P = \dfrac{22}{52} = \dfrac{11}{26}$.

---

:: id=probability-axioms-22 kp=equally-likely-outcomes d=3 section=equally-likely-outcomes-sec5
? A sensor reports one of four states. The probabilities are $P(\text{ok}) = 0.55$, $P(\text{warn}) = 0.30$ and $P(\text{fault}) = P(\text{offline})$. What is $P(\text{offline})$? Give a decimal.

**Answer:** 0.075
**Tolerance:** 0.0005

**Solution:**
**Step:** The outcomes are not equally likely, so we cannot count. Instead we use the axiom that the probabilities of all outcomes in $S$ add up to $1$.
**Step:** The two known probabilities add to $0.55 + 0.30 = 0.85$, so the last two states share $1 - 0.85 = 0.15$.
**Step:** The two remaining states have the same probability $p$, so $2p = 0.15$.
**Step:** $p = 0.075$, so $P(\text{offline}) = 0.075$.

---

:: id=probability-axioms-23 kp=equally-likely-outcomes d=4 section=equally-likely-outcomes-sec5
? A loaded die shows $6$ with probability $0.25$, and each of the other five faces is equally likely. What is the probability of rolling an even number? Give a decimal.

**Answer:** 0.55
**Tolerance:** 0.0005

**Solution:**
**Step:** The faces are not equally likely, so we use the axiom that all outcome probabilities add to $1$, and we add the probabilities of the outcomes inside the event.
**Step:** The faces $1$ to $5$ share the remaining probability: $1 - 0.25 = 0.75$.
**Step:** Each of those five faces is equally likely, so each has probability $\dfrac{0.75}{5} = 0.15$.
**Step:** The even faces are $2, 4, 6$, with probabilities $0.15$, $0.15$ and $0.25$.
**Step:** Add them: $0.15 + 0.15 + 0.25 = 0.55$.

---

