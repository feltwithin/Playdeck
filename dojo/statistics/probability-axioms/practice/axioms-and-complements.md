:: id=axioms-and-complements-01 kp=axioms-and-complements d=1 section=axioms-and-complements-sec2
? Two fair coins are tossed. Let $A$ be the event "we get exactly one head". Which description of $A'$ and value of $P(A')$ is correct?

1. $A'$ is "two heads", $P(A') = 0.25$
2. $A'$ is "two tails", $P(A') = 0.25$
3. $A'$ is "the coins show the same result", $P(A') = 0.5$
4. $A'$ is "at least one tail", $P(A') = 0.75$
5. $A'$ is "exactly one tail", $P(A') = 0.5$

**Correct:** 3

**Solution:**
**Step:** Recall the equally-likely rule: if the sample space has $N$ equally likely outcomes and event $A$ contains $n$ of them, then
$$P(A) = \frac{n}{N}.$$
**Step:** The sample space is $\{HH, HT, TH, TT\}$ and $A = \{HT, TH\}$, so $P(A) = \dfrac24 = 0.5$.
**Step:** $A'$ is every other outcome, $\{HH, TT\}$. In words, both coins land the same way (two heads or two tails).
**Step:** By the complement rule, $P(A') = 1 - 0.5 = 0.5$. Option 3 matches. Option 5 describes the same event as $A$ ("exactly one tail" means exactly one head), so it cannot be the opposite.

---

:: id=axioms-and-complements-02 kp=axioms-and-complements d=1 section=axioms-and-complements-sec2
? A fair die is rolled. Let $A$ be the event "the result is a multiple of $3$", and $P(A) = \dfrac13$. Which description of $A'$ and value of $P(A')$ is correct?

1. $A'$ is "a multiple of $3$", $P(A') = \dfrac23$
2. $A'$ is "not a multiple of $3$", $P(A') = \dfrac13$
3. $A'$ is "not a multiple of $3$", $P(A') = \dfrac23$
4. None of the other answers is correct.
5. $A'$ is "the result is $1$ or $2$", $P(A') = \dfrac13$

**Correct:** 3

**Solution:**
**Step:** Recall the complement: $A'$ is the event that $A$ does *not* happen, so it contains exactly the outcomes of the sample space $S$ that are not in $A$, and
$$P(A') = 1 - P(A).$$
**Step:** $A = \{3, 6\}$. The complement $A'$ is every face that is *not* in $A$: $\{1, 2, 4, 5\}$. In words, "the result is not a multiple of $3$".
**Step:** Four of the six faces are in $A'$, which is $\dfrac46 = \dfrac23$. The complement rule gives the same: $1 - \dfrac13 = \dfrac23$.
**Step:** That is option 3. Option 5 lists only $1$ and $2$, and leaves out $4$ and $5$.

---

:: id=axioms-and-complements-03 kp=axioms-and-complements d=1 section=axioms-and-complements-sec3
? Three cards are dealt from a deck. Let $A$ be the event "none of the three cards is a heart", and suppose $P(A) = 0.41$. What is the probability that at least one of the three cards is a heart?

**Answer:** 0.59

**Solution:**
**Step:** Recall the complement: $A'$ is the event that $A$ does *not* happen, and
$$P(A') = 1 - P(A).$$
**Step:** The opposite of "none of the three is a heart" is "at least one is a heart", so the event we want is the complement $A'$.
**Step:** An outcome is either in $A$ or in $A'$ and never both, so the complement rule says $P(A') = 1 - P(A)$.
**Step:** Substitute the given value: $P(A') = 1 - 0.41 = 0.59$.

---

:: id=axioms-and-complements-04 kp=axioms-and-complements d=1 section=axioms-and-complements-sec3
? A sample of $6$ units is inspected, and the probability that every unit passes is $0.37$. What is the probability that at least one unit fails?

**Answer:** 0.63

**Solution:**
**Step:** Recall the complement: $A'$ is the event that $A$ does *not* happen, and
$$P(A') = 1 - P(A).$$
**Step:** Let $A$ be "every unit passes". The opposite of that is "at least one unit fails", which is $A'$.
**Step:** The two events together cover every possibility and never overlap, so $P(A) + P(A') = 1$.
**Step:** Rearrange and substitute the given value: $P(A') = 1 - 0.37 = 0.63$.

---

:: id=axioms-and-complements-05 kp=axioms-and-complements d=2 section=axioms-and-complements-sec4
? A bag holds $4$ red and $4$ blue balls. A ball is drawn, put back, and a second ball is drawn. Let $A$ be the event "both balls are red". Which statements are true?

I. $P(A) = 0.5$

II. $A'$ is the event "at least one ball is blue"

III. $P(A') = 0.75$

1. I only
2. II and III only
3. II only
4. I and II only
5. I and III only

**Correct:** 2

**Solution:**
**Step:** Recall the equally-likely rule: if the sample space has $N$ equally likely outcomes and event $A$ contains $n$ of them, then
$$P(A) = \frac{n}{N}.$$
**Step:** Each draw is red with probability $\dfrac48 = \dfrac12$, and the ball is replaced, so both red has $\dfrac12 \cdot \dfrac12 = 0.25$ of the equally likely outcomes. So I is false.
**Step:** The opposite of "both red" is "not both red", which means at least one ball is blue. So II is true.
**Step:** By the complement rule, $P(A') = 1 - 0.25 = 0.75$, so III is true. Only II and III hold, option 2.

---

:: id=axioms-and-complements-06 kp=axioms-and-complements d=2 section=axioms-and-complements-sec4
? One card is drawn from a standard $52$-card deck. Let $A$ be the event "the card is a spade". Which statements are true?

I. $P(A) = 0.25$

II. $A'$ is the event "the card is red"

III. $P(A') = 0.75$

1. I and III only
2. II only
3. III only
4. I only
5. I and II only

**Correct:** 1

**Solution:**
**Step:** Recall the equally-likely rule: if the sample space has $N$ equally likely outcomes and event $A$ contains $n$ of them, then
$$P(A) = \frac{n}{N}.$$
**Step:** There are $13$ spades among $52$ cards, so $P(A) = \dfrac{13}{52} = 0.25$. So I is true.
**Step:** The complement of "a spade" is every card that is not a spade. That includes the clubs as well as the red cards, so "the card is red" misses $13$ cards. II is false.
**Step:** $P(A') = 1 - 0.25 = 0.75$, which agrees with $39$ cards out of $52$. III is true. I and III only, option 1.

---

:: id=axioms-and-complements-07 kp=axioms-and-complements d=1 section=axioms-and-complements-sec1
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

:: id=axioms-and-complements-08 kp=axioms-and-complements d=1 section=axioms-and-complements-sec3
? A fault occurs in a test run with probability $P(A) = \dfrac{3}{8}$. What is the probability that no fault occurs? Give a fraction.

**Answer:** \frac{5}{8}

**Solution:**
**Step:** Recall the complement: $A'$ is the event that $A$ does *not* happen, and
$$P(A') = 1 - P(A).$$
**Step:** "No fault occurs" is exactly the opposite of "a fault occurs", so it is the complement $A'$.
**Step:** The complement rule is $P(A') = 1 - P(A)$, because $A$ and $A'$ together fill the sample space.
**Step:** Write $1 = \dfrac88$ so the fractions share a denominator: $P(A') = \dfrac88 - \dfrac38 = \dfrac58$.

---

:: id=axioms-and-complements-09 kp=axioms-and-complements d=2 section=axioms-and-complements-sec2
? Let $A$ be the event that a unit fails the heat test and $B$ the event that it fails the vibration test. Shade the event that the unit **passes both** tests.

**Venn:** A, B
**Answer:** (A \cup B)'

**Solution:**
**Step:** Recall the set language of events. $A \cup B$ means at least one of $A$, $B$ happens, $A \cap B$ means both happen, and $A'$ means $A$ does not happen. "Neither" is the complement of "at least one":
$$(A \cup B)' = A' \cap B', \qquad P\big((A \cup B)'\big) = 1 - P(A \cup B).$$
**Step:** Passing both tests means failing neither. The unit is not in $A$ and not in $B$.
**Step:** "Fails at least one test" is $A \cup B$, so its opposite, "fails neither", is the complement $(A \cup B)'$. This is the complement rule used on a Venn diagram: everything outside the union.
**Step:** The shaded region is the part of the rectangle outside both circles. Neither circle is shaded, and neither is the overlap.

---

:: id=axioms-and-complements-10 kp=axioms-and-complements d=2 section=axioms-and-complements-sec1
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

:: id=axioms-and-complements-11 kp=axioms-and-complements d=2 section=axioms-and-complements-sec1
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

:: id=axioms-and-complements-12 kp=axioms-and-complements d=3 section=axioms-and-complements-sec3
? A box holds $12$ relays, of which $3$ are defective. Four relays are taken at random. What is the probability that at least one is defective? Give a fraction.

**Answer:** \frac{41}{55}

**Solution:**
**Step:** Recall the complement rule: $A'$ is the event that $A$ does *not* happen, and
$$P(A) = 1 - P(A').$$
**Step:** "At least one defective" would need several cases (one, two or three defective). Its complement is a single case, "none defective", so we count that and subtract from $1$.
**Step:** The whole sample space is every group of $4$ from $12$ relays: $N = \dbinom{12}{4} = 495$.
**Step:** None defective means all four come from the $9$ good relays: $n = \dbinom{9}{4} = 126$. So $P(A') = \dfrac{126}{495} = \dfrac{14}{55}$.
**Step:** $P(A) = 1 - \dfrac{14}{55} = \dfrac{41}{55}$.

---

:: id=axioms-and-complements-13 kp=axioms-and-complements d=3 section=axioms-and-complements-sec5
? Three people are chosen at random, and all three were born in June, which has $30$ days. Each birthday is equally likely to be any of the $30$ days. What is the probability that at least two of them share a birthday? Round to three decimal places.

**Answer:** 0.098
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall the complement rule: $A'$ is the event that $A$ does *not* happen, and
$$P(A) = 1 - P(A').$$
**Step:** Let $A$ be "at least two share a birthday". Its complement $A'$ is "all three birthdays differ", which is a single permutation count.
**Step:** With repeats allowed, each of the three people has $30$ options, so $N = 30^3 = 27\,000$.
**Step:** With all different dates, $n = P(30, 3) = 30 \cdot 29 \cdot 28 = 24\,360$, so $P(A') = \dfrac{24\,360}{27\,000} \approx 0.902$.
**Step:** $P(A) = 1 - 0.902 = 0.098$.

---

:: id=axioms-and-complements-14 kp=axioms-and-complements d=3 section=axioms-and-complements-sec5
? Five babies are born during one week. Assume each is equally likely to be born on any of the $7$ days, independently. What is the probability that at least two of them share a birth day? Round to three decimal places.

**Answer:** 0.85
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall the complement rule: $A'$ is the event that $A$ does *not* happen, and
$$P(A) = 1 - P(A').$$
**Step:** Let $A$ be "at least two share a day". It is easier to count the complement $A'$, "all five are on different days".
**Step:** Each baby independently has $7$ options, so $N = 7^5 = 16\,807$.
**Step:** For all different days, the order matters, so $n = P(7, 5) = 7 \cdot 6 \cdot 5 \cdot 4 \cdot 3 = 2520$ and $P(A') = \dfrac{2520}{16\,807} \approx 0.150$.
**Step:** $P(A) = 1 - 0.150 = 0.850$.

---

:: id=axioms-and-complements-15 kp=axioms-and-complements d=3 section=axioms-and-complements-sec2
? Let $A$, $B$ and $C$ be the events that a unit fails the heat, vibration and humidity tests. Shade the event that the unit does **not** fail all three tests.

**Venn:** A, B, C
**Answer:** (A \cap B \cap C)'

**Solution:**
**Step:** Recall the set language of events. $A \cup B$ means at least one of $A$, $B$ happens, and $A \cap B$ means both happen. For three events, $A \cap B \cap C$ means all three happen, and $A'$ means $A$ does not happen.
**Step:** "Fails all three tests" means failing heat **and** vibration **and** humidity, which is the intersection $A \cap B \cap C$, the small region in the middle where all three circles overlap.
**Step:** "Does not fail all three" is the opposite of that, so it is the complement $(A \cap B \cap C)'$.
**Step:** Every region of the diagram is shaded **except** the centre. A unit that fails only one or two tests, or none, is still in this event.
**Step:** By the complement rule, its probability is $1 - P(A \cap B \cap C)$, so a small chance of failing all three tests means a probability close to $1$.

---

:: id=axioms-and-complements-16 kp=axioms-and-complements d=4 section=axioms-and-complements-sec3
? A $4$-digit code uses the digits $0$ to $9$, and each digit is chosen at random with repeats allowed. What is the probability that the code contains at least one $7$? Round to three decimal places.

**Answer:** 0.344
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall the complement rule: $A'$ is the event that $A$ does *not* happen, and
$$P(A) = 1 - P(A').$$
**Step:** Let $A$ be "at least one digit is a $7$". Counting one $7$, two $7$s, and so on is long, so we use the complement $A'$, "no digit is a $7$".
**Step:** The total number of codes is $N = 10^4 = 10\,000$. In a code with no $7$, each slot has $9$ options, so $n = 9^4 = 6561$.
**Step:** Then $P(A') = \dfrac{6561}{10\,000} = 0.6561$.
**Step:** By the complement rule, $P(A) = 1 - 0.6561 = 0.3439 \approx 0.344$.

---

:: id=axioms-and-complements-17 kp=axioms-and-complements d=4 section=axioms-and-complements-sec3
? A lot has $20$ chips, of which $5$ are faulty. Six chips are taken at random. What is the probability that at least one is faulty? Round to three decimal places.

**Answer:** 0.871
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall the complement rule: $A'$ is the event that $A$ does *not* happen, and
$$P(A) = 1 - P(A').$$
**Step:** The event "at least one faulty" has the simple complement "none faulty", so we find that probability first.
**Step:** The sample space is every group of $6$ from $20$: $N = \dbinom{20}{6} = 38\,760$.
**Step:** None faulty means all six come from the $15$ good chips: $n = \dbinom{15}{6} = 5005$, so

$$P(A') = \frac{5005}{38\,760} \approx 0.129.$$
**Step:** $P(A) = 1 - 0.129 = 0.871$.

---

:: id=axioms-and-complements-18 kp=axioms-and-complements d=5 section=axioms-and-complements-sec5
? Five people are chosen at random, and each birthday is equally likely to be any of the $365$ days of a year. What is the probability that at least two of them share a birthday? Round to four decimal places.

**Answer:** 0.0271
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall the complement rule: $A'$ is the event that $A$ does *not* happen, and
$$P(A) = 1 - P(A').$$
**Step:** Let $A$ be "at least two share a birthday". The complement $A'$ is "all five birthdays are different", so we count that.
**Step:** The whole sample space has $N = 365^5$ equally likely assignments, since each person can have any of $365$ days.
**Step:** For all different birthdays, the first person has $365$ options, the second $364$, and so on down to $361$ for the fifth. That is a permutation: $n = 365 \cdot 364 \cdot 363 \cdot 362 \cdot 361$.
**Step:** Divide, cancelling a factor of $365$ from every term:

$$P(A') = \frac{365 \cdot 364 \cdot 363 \cdot 362 \cdot 361}{365^5} = 1 \cdot 0.99726 \cdot 0.99452 \cdot 0.99178 \cdot 0.98904 \approx 0.9729.$$
**Step:** $P(A) = 1 - 0.9729 = 0.0271$. Even with only $5$ people, the chance is nearly $3\%$.
