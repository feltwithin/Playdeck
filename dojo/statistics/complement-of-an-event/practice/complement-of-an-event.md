:: id=axioms-and-complements-01 kp=complement-rule d=1 section=complement-of-an-event-sec1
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

:: id=axioms-and-complements-02 kp=complement-rule d=1 section=complement-of-an-event-sec1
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

:: id=axioms-and-complements-03 kp=complement-rule d=1 section=complement-of-an-event-sec2
? Three cards are dealt from a deck. Let $A$ be the event "none of the three cards is a heart", and suppose $P(A) = 0.41$. What is the probability that at least one of the three cards is a heart?

**Answer:** 0.59

**Solution:**
**Step:** Recall the complement: $A'$ is the event that $A$ does *not* happen, and
$$P(A') = 1 - P(A).$$
**Step:** The opposite of "none of the three is a heart" is "at least one is a heart", so the event we want is the complement $A'$.
**Step:** An outcome is either in $A$ or in $A'$ and never both, so the complement rule says $P(A') = 1 - P(A)$.
**Step:** Substitute the given value: $P(A') = 1 - 0.41 = 0.59$.

---

:: id=axioms-and-complements-04 kp=complement-rule d=1 section=complement-of-an-event-sec2
? A sample of $6$ units is inspected, and the probability that every unit passes is $0.37$. What is the probability that at least one unit fails?

**Answer:** 0.63

**Solution:**
**Step:** Recall the complement: $A'$ is the event that $A$ does *not* happen, and
$$P(A') = 1 - P(A).$$
**Step:** Let $A$ be "every unit passes". The opposite of that is "at least one unit fails", which is $A'$.
**Step:** The two events together cover every possibility and never overlap, so $P(A) + P(A') = 1$.
**Step:** Rearrange and substitute the given value: $P(A') = 1 - 0.37 = 0.63$.

---

:: id=axioms-and-complements-05 kp=complement-rule d=2 section=complement-of-an-event-sec3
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

:: id=axioms-and-complements-06 kp=complement-rule d=2 section=complement-of-an-event-sec3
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

:: id=axioms-and-complements-08 kp=complement-rule d=1 section=complement-of-an-event-sec2
? A fault occurs in a test run with probability $P(A) = \dfrac{3}{8}$. What is the probability that no fault occurs? Give a fraction.

**Answer:** \frac{5}{8}

**Solution:**
**Step:** Recall the complement: $A'$ is the event that $A$ does *not* happen, and
$$P(A') = 1 - P(A).$$
**Step:** "No fault occurs" is exactly the opposite of "a fault occurs", so it is the complement $A'$.
**Step:** The complement rule is $P(A') = 1 - P(A)$, because $A$ and $A'$ together fill the sample space.
**Step:** Write $1 = \dfrac88$ so the fractions share a denominator: $P(A') = \dfrac88 - \dfrac38 = \dfrac58$.

---

:: id=axioms-and-complements-09 kp=complement-rule d=2 section=complement-of-an-event-sec1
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

:: id=axioms-and-complements-12 kp=complement-rule d=3 section=complement-of-an-event-sec2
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

:: id=axioms-and-complements-13 kp=complement-rule d=3 section=complement-of-an-event-sec4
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

:: id=axioms-and-complements-14 kp=complement-rule d=3 section=complement-of-an-event-sec4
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

:: id=axioms-and-complements-15 kp=complement-rule d=3 section=complement-of-an-event-sec1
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

:: id=axioms-and-complements-16 kp=complement-rule d=4 section=complement-of-an-event-sec2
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

:: id=axioms-and-complements-17 kp=complement-rule d=4 section=complement-of-an-event-sec2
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

:: id=axioms-and-complements-18 kp=complement-rule d=5 section=complement-of-an-event-sec4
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

---

:: id=complement-of-an-event-01 kp=complement-rule d=1 section=complement-of-an-event-sec2
? The probability that a part fails inspection is $0.07$. What is the probability that the part passes? Give a decimal.

**Answer:** 0.93
**Tolerance:** 0.0005

**Solution:**
**Step:** Passing is the opposite of failing, so the two events are complements: together they cover every outcome and do not overlap.
**Step:** The complement rule says $P(A') = 1 - P(A)$, because the probabilities of an event and its complement add to $1$.
**Step:** Substitute $P(\text{fail}) = 0.07$: $P(\text{pass}) = 1 - 0.07$.
**Step:** The subtraction gives $P(\text{pass}) = 0.93$, so a part passes about $93\%$ of the time.

---

:: id=complement-of-an-event-02 kp=complement-rule d=2 section=complement-of-an-event-sec1
? A die is rolled once. Let $A$ be the event "the number is at least $5$". Which event is $A'$?

1. The number is at most $5$
2. The number is less than $5$
3. The number is at most $4$ or exactly $6$
4. The number is greater than $5$
5. The number is exactly $4$

**Correct:** 2

**Solution:**
**Step:** The complement $A'$ holds every outcome of $S$ that is not in $A$, so we first list $A$.
**Step:** The sample space is $\{1, 2, 3, 4, 5, 6\}$ and $A = \{5, 6\}$.
**Step:** The outcomes left over are $A' = \{1, 2, 3, 4\}$, which is "the number is less than $5$".
**Step:** Option 1 wrongly keeps $5$ in $A'$ although $5$ is in $A$; the other options leave out some of $1$ to $4$ or add $6$. The answer is option 2.

---

:: id=complement-of-an-event-03 kp=complement-rule d=2 section=complement-of-an-event-sec2
? For an event $A$ it is known that $P(A) = 2 \times P(A')$. What is $P(A)$? Give a fraction.

**Answer:** \frac{2}{3}

**Solution:**
**Step:** The complement rule says $P(A) + P(A') = 1$, because an event and its complement together fill the sample space.
**Step:** Name the unknown by writing $x = P(A')$. The condition in the question then gives $P(A) = 2x$.
**Step:** Substitute into the rule: $2x + x = 1$, so $3x = 1$ and $x = \dfrac13$.
**Step:** Then $P(A) = 2x = \dfrac{2}{3}$, and the check is $\dfrac23 + \dfrac13 = 1$ with $P(A)$ twice $P(A')$.

---

:: id=complement-of-an-event-04 kp=complement-rule d=3 section=complement-of-an-event-sec4
? A fair coin is tossed $5$ times. What is the probability of getting at least one head? Give a fraction.

**Answer:** \frac{31}{32}

**Solution:**
**Step:** Counting every case with a head would be long, so use the complement: the opposite of "at least one head" is "no heads", that is all tails.
**Step:** Each toss has $2$ outcomes, so the whole sample space has $N = 2^5 = 32$ equally likely sequences.
**Step:** Only one sequence is all tails, so $P(\text{no heads}) = \dfrac{1}{32}$.
**Step:** By the complement rule, $P(\text{at least one head}) = 1 - \dfrac{1}{32} = \dfrac{31}{32}$.

---

:: id=complement-of-an-event-05 kp=complement-rule d=3 section=complement-of-an-event-sec4
? Three fair six-sided dice are rolled. What is the probability that at least one shows a $6$? Give a fraction.

**Answer:** \frac{91}{216}

**Solution:**
**Step:** The opposite of "at least one six" is "no sixes", so we count that case and subtract from $1$.
**Step:** The whole sample space has $N = 6^3 = 216$ equally likely outcomes.
**Step:** With no six, each die shows one of $5$ faces, so the number of favourable outcomes is $5^3 = 125$, and $P(\text{no six}) = \dfrac{125}{216}$.
**Step:** By the complement rule, $P(\text{at least one six}) = 1 - \dfrac{125}{216} = \dfrac{91}{216}$.

---

:: id=complement-of-an-event-06 kp=complement-rule d=4 section=complement-of-an-event-sec4
? Four colleagues each pick a weekday, Monday to Friday, independently at random. What is the probability that at least two of them pick the same day? Give a fraction.

**Answer:** \frac{101}{125}

**Solution:**
**Step:** "At least two the same" is hard to count directly, so we count its complement: all four pick different days.
**Step:** Each person has $5$ days, so the whole sample space is $N = 5^4 = 625$.
**Step:** For all different days, the first person has $5$ choices, the next $4$, then $3$, then $2$: $5 \cdot 4 \cdot 3 \cdot 2 = 120$.
**Step:** So $P(\text{all different}) = \dfrac{120}{625} = \dfrac{24}{125}$.
**Step:** By the complement rule, $P(\text{at least two the same}) = 1 - \dfrac{24}{125} = \dfrac{101}{125}$.

---

:: id=complement-of-an-event-07 kp=complement-rule d=4 section=complement-of-an-event-sec4
? A $6$-digit code is made by choosing each digit from $0$ to $9$ at random, repeats allowed. What is the probability that at least one digit appears more than once? Give a decimal.

**Answer:** 0.849
**Tolerance:** 0.0005

**Solution:**
**Step:** The opposite of "some digit repeats" is "all six digits are different", which is easier to count.
**Step:** Every digit string is equally likely, so the whole sample space is $N = 10^6 = 1\,000\,000$.
**Step:** For all different digits, the slots have $10, 9, 8, 7, 6, 5$ choices, so the count is $10 \cdot 9 \cdot 8 \cdot 7 \cdot 6 \cdot 5 = 151\,200$.
**Step:** So $P(\text{all different}) = \dfrac{151\,200}{1\,000\,000} = 0.1512$.
**Step:** By the complement rule, $P(\text{a repeat}) = 1 - 0.1512 = 0.8488 \approx 0.849$.

---
