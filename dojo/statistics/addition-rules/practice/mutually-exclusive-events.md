:: id=mutually-exclusive-events-01 kp=mutually-exclusive-events d=1 section=mutually-exclusive-events-sec1
? Events $A$ and $B$ have $P(A) = \dfrac15$, $P(B) = \dfrac14$ and $P(A \cup B) = \dfrac{9}{20}$. Which statement is correct?

1. $A$ and $B$ are not mutually exclusive, because $P(A) \ne P(B)$
2. $A$ and $B$ are not mutually exclusive, because $P(A \cap B) \ne 0$
3. $A$ and $B$ are mutually exclusive, because $P(A \cap B) = 0$
4. $A$ and $B$ are not mutually exclusive, because $P(A \cup B) < 1$
5. $A$ and $B$ are mutually exclusive, because $P(A) < P(B)$

**Correct:** 3

**Solution:**
**Step:** Recall the addition rule, and the test for mutually exclusive events:
$$P(A \cup B) = P(A) + P(B) - P(A \cap B), \qquad \text{mutually exclusive} \iff P(A \cap B) = 0.$$
**Step:** Events are mutually exclusive exactly when their overlap has probability $0$. We are not given the overlap, so we find it from the addition rule: $P(A \cap B) = P(A) + P(B) - P(A \cup B)$.
**Step:** Put everything over the common denominator $20$: $\dfrac{4}{20} + \dfrac{5}{20} - \dfrac{9}{20} = \dfrac{0}{20} = 0$.
**Step:** The overlap is $0$, which is option 3. The other reasons are about the sizes of the probabilities, and those do not decide whether two events can occur together.

---

:: id=mutually-exclusive-events-02 kp=mutually-exclusive-events d=1 section=mutually-exclusive-events-sec1
? Events $A$ and $B$ have $P(A) = 0.3$, $P(B) = 0.45$ and $P(A \cup B) = 0.6$. Which statement is correct?

1. $A$ and $B$ are mutually exclusive, because $P(A \cap B) = 0$
2. $A$ and $B$ are not mutually exclusive, because $P(A) \ne P(B)$
3. $A$ and $B$ are not mutually exclusive, because $P(A \cap B) = 0.6$
4. $A$ and $B$ are not mutually exclusive, because $P(A \cap B) = 0.15$
5. $A$ and $B$ are mutually exclusive, because $P(A \cup B) = 0.6$

**Correct:** 4

**Solution:**
**Step:** Find the overlap with the addition rule: $P(A \cap B) = P(A) + P(B) - P(A \cup B)$.
**Step:** Substitute the values: $0.3 + 0.45 - 0.6 = 0.75 - 0.6 = 0.15$.
**Step:** The overlap is $0.15$, which is not $0$, so the events can occur together and are not mutually exclusive. That is option 4. The sum $0.3 + 0.45 = 0.75$ is bigger than the union $0.6$, which is the sign of an overlap.

---

:: id=mutually-exclusive-events-03 kp=mutually-exclusive-events d=1 section=mutually-exclusive-events-sec1
? Events $A$ and $B$ have $P(A) = \dfrac16$, $P(B) = \dfrac13$ and $P(A \cup B) = \dfrac12$. Which statement is correct?

1. $A$ and $B$ are not mutually exclusive, because $P(A \cap B) \ne 0$
2. $A$ and $B$ are mutually exclusive, because $P(A \cap B) = 0$
3. $A$ and $B$ are not mutually exclusive, because $P(B) = 2P(A)$
4. $A$ and $B$ are mutually exclusive, because $P(A \cup B) \ne 1$
5. $A$ and $B$ are not mutually exclusive, because $P(A) \cdot P(B) \ne P(A \cup B)$

**Correct:** 2

**Solution:**
**Step:** The test for mutually exclusive events is whether $P(A \cap B) = P(A) + P(B) - P(A \cup B)$ comes out as $0$.
**Step:** Over a denominator of $6$: $\dfrac{1}{6} + \dfrac{2}{6} - \dfrac{3}{6} = 0$.
**Step:** The overlap is $0$, so the events are mutually exclusive. That is option 2. Notice that $P(A \cup B) = \dfrac12$ equals the plain sum $P(A) + P(B)$, which only happens when there is no overlap.

---

:: id=mutually-exclusive-events-04 kp=mutually-exclusive-events d=2 section=mutually-exclusive-events-sec1
? Events $A$ and $B$ have $P(A) = 0.4$, $P(B) = 0.35$ and $P(A \cup B) = 0.7$. Which statement is correct?

1. $A$ and $B$ are mutually exclusive, because $P(A \cup B) > P(A)$
2. $A$ and $B$ are not mutually exclusive, because $P(A \cap B) = 0.05$
3. $A$ and $B$ are mutually exclusive, because $P(A \cap B) = 0$
4. $A$ and $B$ are not mutually exclusive, because $P(A \cap B) = 0.7$
5. $A$ and $B$ are not mutually exclusive, because $P(A) + P(B) < 1$

**Correct:** 2

**Solution:**
**Step:** Use the addition rule to find the overlap: $P(A \cap B) = P(A) + P(B) - P(A \cup B)$.
**Step:** Substitute: $0.4 + 0.35 - 0.7 = 0.75 - 0.7 = 0.05$.
**Step:** The overlap is small but it is not $0$, so there are outcomes in both events and $A$, $B$ are not mutually exclusive. That is option 2.

---

:: id=mutually-exclusive-events-05 kp=mutually-exclusive-events d=1 section=mutually-exclusive-events-sec2
? Events $A$ and $B$ are mutually exclusive. Given $P(A) = 0.35$ and $P(A \cup B) = 0.6$, find $P(B)$.

**Answer:** 0.25

**Solution:**
**Step:** Mutually exclusive events cannot occur together, so $P(A \cap B) = 0$ and the addition rule reduces to $P(A \cup B) = P(A) + P(B)$.
**Step:** Put in the known values: $0.6 = 0.35 + P(B)$.
**Step:** Subtract: $P(B) = 0.6 - 0.35 = 0.25$. Check: $0.35 + 0.25 = 0.6$ is the union.

---

:: id=mutually-exclusive-events-06 kp=mutually-exclusive-events d=1 section=mutually-exclusive-events-sec2
? Events $A$ and $B$ are mutually exclusive. Given $P(A) = 0.18$ and $P(A \cup B) = 0.5$, find $P(B)$.

**Answer:** 0.32

**Solution:**
**Step:** The events cannot occur together, so the overlap term in the addition rule is $0$ and $P(A \cup B) = P(A) + P(B)$.
**Step:** Substitute the known values into that equation: $0.5 = 0.18 + P(B)$, which leaves $P(B)$ as the only unknown.
**Step:** Solve for the unknown by subtracting: $P(B) = 0.5 - 0.18 = 0.32$. Adding back, $0.18 + 0.32 = 0.5$ is the union.

---

:: id=mutually-exclusive-events-07 kp=mutually-exclusive-events d=2 section=mutually-exclusive-events-sec2
? Events $A$ and $B$ are mutually exclusive. Given $P(A) = \dfrac3{10}$ and $P(A \cup B) = \dfrac45$, find $P(B)$. Give a fraction.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** Mutually exclusive means no overlap, so $P(A \cup B) = P(A) + P(B)$ and $P(B) = P(A \cup B) - P(A)$.
**Step:** Put both fractions over the common denominator $10$: $\dfrac45 = \dfrac{8}{10}$.
**Step:** Subtract: $P(B) = \dfrac{8}{10} - \dfrac{3}{10} = \dfrac{5}{10}$, which reduces to $\dfrac12$.

---

:: id=mutually-exclusive-events-08 kp=mutually-exclusive-events d=2 section=mutually-exclusive-events-sec2
? Events $A$ and $B$ are mutually exclusive. Given $P(A) = \dfrac19$ and $P(A \cup B) = \dfrac5{12}$, find $P(B)$. Give a fraction.

**Answer:** \frac{11}{36}

**Solution:**
**Step:** The overlap is $0$, so the union is the plain sum and $P(B) = P(A \cup B) - P(A)$.
**Step:** The denominators $12$ and $9$ have common multiple $36$. Rewrite $\dfrac{5}{12} = \dfrac{15}{36}$ and $\dfrac19 = \dfrac{4}{36}$.
**Step:** Subtract the numerators: $P(B) = \dfrac{15}{36} - \dfrac{4}{36} = \dfrac{11}{36}$. This fraction is in lowest terms.

---

:: id=mutually-exclusive-events-09 kp=mutually-exclusive-events d=2 section=mutually-exclusive-events-sec3
? A tray holds $3$ red, $5$ green, $4$ blue and $8$ yellow indicator lights. One light is chosen at random. What is the probability that it is red or green? Give a fraction.

**Answer:** \frac{2}{5}

**Solution:**
**Step:** Recall that events are mutually exclusive when they cannot both happen, $P(A \cap B) = 0$, and then the addition rule reduces to
$$P(A \cup B) = P(A) + P(B).$$
**Step:** A light has exactly one colour, so "red" and "green" can never both happen. The two events are mutually exclusive and the overlap term is $0$.
**Step:** The tray holds $3 + 5 + 4 + 8 = 20$ lights, so $P(\text{red}) = \dfrac{3}{20}$ and $P(\text{green}) = \dfrac{5}{20}$.
**Step:** Add the two probabilities: $\dfrac{3}{20} + \dfrac{5}{20} = \dfrac{8}{20} = \dfrac25$.

---

:: id=mutually-exclusive-events-10 kp=mutually-exclusive-events d=2 section=mutually-exclusive-events-sec3
? A bin holds $12$ resistors rated $10\ \Omega$, $18$ rated $22\ \Omega$, $6$ rated $47\ \Omega$ and $14$ rated $100\ \Omega$. One resistor is drawn at random. What is the probability that it is rated $22\ \Omega$ or $47\ \Omega$? Give a fraction.

**Answer:** \frac{12}{25}

**Solution:**
**Step:** Recall that events are mutually exclusive when they cannot both happen, $P(A \cap B) = 0$, and then the addition rule reduces to
$$P(A \cup B) = P(A) + P(B).$$
**Step:** A resistor has one rating, so the two ratings cannot both happen. The events are mutually exclusive and the overlap is $0$.
**Step:** The bin holds $12 + 18 + 6 + 14 = 50$ resistors, so $P(22\ \Omega) = \dfrac{18}{50}$ and $P(47\ \Omega) = \dfrac{6}{50}$.
**Step:** Add them: $\dfrac{18}{50} + \dfrac{6}{50} = \dfrac{24}{50} = \dfrac{12}{25}$.

---

:: id=mutually-exclusive-events-11 kp=mutually-exclusive-events d=2 section=mutually-exclusive-events-sec3
? The first character of a sensor ID is a uniformly random capital letter from $\text{A}$ to $\text{Z}$. What is the probability that it is $\text{M}$ or $\text{N}$? Give a fraction.

**Answer:** \frac{1}{13}

**Solution:**
**Step:** Recall that events are mutually exclusive when they cannot both happen, $P(A \cap B) = 0$, and then the addition rule reduces to
$$P(A \cup B) = P(A) + P(B).$$
**Step:** The first character is one letter, so it cannot be both $\text{M}$ and $\text{N}$. The events are mutually exclusive and the addition rule is a plain sum.
**Step:** There are $26$ equally likely letters, so $P(\text{M}) = \dfrac{1}{26}$ and $P(\text{N}) = \dfrac{1}{26}$.
**Step:** Add them: $\dfrac{1}{26} + \dfrac{1}{26} = \dfrac{2}{26} = \dfrac{1}{13}$.

---

:: id=mutually-exclusive-events-12 kp=mutually-exclusive-events d=2 section=mutually-exclusive-events-sec3
? A fair spinner has $10$ equal sections numbered $1$ to $10$. What is the probability that it stops on a prime number or on a multiple of $4$? Give a fraction.

**Answer:** \frac{3}{5}

**Solution:**
**Step:** Recall that events are mutually exclusive when they cannot both happen, $P(A \cap B) = 0$, and then the addition rule reduces to
$$P(A \cup B) = P(A) + P(B).$$
**Step:** Check for an overlap first. The primes up to $10$ are $2, 3, 5, 7$ and the multiples of $4$ are $4, 8$. No number is on both lists, so the events are mutually exclusive.
**Step:** The two lists have $4$ and $2$ sections, so $P(\text{prime}) = \dfrac{4}{10}$ and $P(\text{multiple of } 4) = \dfrac{2}{10}$.
**Step:** Add them, with no overlap to subtract: $\dfrac{4}{10} + \dfrac{2}{10} = \dfrac{6}{10} = \dfrac35$.

---

:: id=mutually-exclusive-events-13 kp=mutually-exclusive-events d=1 section=mutually-exclusive-events-sec3
? A fair die is rolled once. Which pair of events is mutually exclusive?

1. "the result is even" and "the result is prime"
2. "the result is greater than $4$" and "the result is less than $3$"
3. "the result is odd" and "the result is prime"
4. "the result is a multiple of $3$" and "the result is even"
5. "the result is at most $4$" and "the result is at least $3$"

**Correct:** 2

**Solution:**
**Step:** Recall that events are mutually exclusive when they cannot both happen, $A \cap B = \emptyset$, and then the addition rule reduces to
$$P(A \cup B) = P(A) + P(B).$$
**Step:** Two events are mutually exclusive when no outcome belongs to both. For each pair, list the faces of each event and look for a face on both lists.
**Step:** Option 1 shares the face $2$. Option 3 shares $3$ and $5$. Option 4 shares $6$. Option 5 shares $3$ and $4$. Each of these pairs overlaps.
**Step:** Option 2 uses the faces $\{5, 6\}$ and $\{1, 2\}$, which have nothing in common. No roll can be both greater than $4$ and less than $3$, so option 2 is correct.

---

:: id=mutually-exclusive-events-14 kp=mutually-exclusive-events d=3 section=mutually-exclusive-events-sec3
? The first character of a product code is chosen at random from the $26$ capital letters and the $10$ digits $0$ to $9$, all equally likely. What is the probability that it is a vowel ($\text{A}, \text{E}, \text{I}, \text{O}, \text{U}$) or an odd digit? Give a fraction.

**Answer:** \frac{5}{18}

**Solution:**
**Step:** Recall that events are mutually exclusive when they cannot both happen, $P(A \cap B) = 0$, and then the addition rule reduces to
$$P(A \cup B) = P(A) + P(B).$$
**Step:** There are $26 + 10 = 36$ equally likely characters. A character is either a letter or a digit, never both, so "vowel" and "odd digit" cannot occur together. The events are mutually exclusive.
**Step:** There are $5$ vowels, so $P(\text{vowel}) = \dfrac{5}{36}$. The odd digits are $1, 3, 5, 7, 9$, which is $5$ characters, so $P(\text{odd digit}) = \dfrac{5}{36}$.
**Step:** Because the overlap is $0$, add the two probabilities: $\dfrac{5}{36} + \dfrac{5}{36} = \dfrac{10}{36}$.
**Step:** Reduce by dividing top and bottom by $2$: $\dfrac{5}{18}$.

---

:: id=mutually-exclusive-events-15 kp=mutually-exclusive-events d=3 section=mutually-exclusive-events-sec3
? The king of clubs and the nine of clubs are removed from a standard deck, and one card is drawn at random from the remaining $50$ cards. What is the probability that it is a king or a club? Give a fraction.

*Hint: a standard deck has $13$ clubs and $4$ kings.*

**Answer:** \frac{7}{25}

**Solution:**
**Step:** Recall the addition rule, and the test for mutually exclusive events:
$$P(A \cup B) = P(A) + P(B) - P(A \cap B), \qquad \text{mutually exclusive} \iff P(A \cap B) = 0.$$
**Step:** In a full deck, the king of clubs is the one card that is both a king and a club. It has been removed, so no card left in the deck is in both events. The two events are now mutually exclusive.
**Step:** Count what remains. There are $4 - 1 = 3$ kings, so $P(\text{king}) = \dfrac{3}{50}$. There are $13 - 2 = 11$ clubs, because two clubs were removed, so $P(\text{club}) = \dfrac{11}{50}$.
**Step:** The overlap is $0$, so add the probabilities: $\dfrac{3}{50} + \dfrac{11}{50} = \dfrac{14}{50}$.
**Step:** Reduce the fraction: $\dfrac{14}{50} = \dfrac{7}{25}$.

---

:: id=mutually-exclusive-events-16 kp=mutually-exclusive-events d=3 section=mutually-exclusive-events-sec3
? A bin holds $8$ steel, $12$ brass, $5$ nylon and $15$ copper bolts. One bolt is chosen at random. What is the probability that it is steel, brass or nylon? Give a fraction.

**Answer:** \frac{5}{8}

**Solution:**
**Step:** Recall that for mutually exclusive events every overlap is $0$, so the probability of a union is a plain sum:
$$P(A \cup B \cup C) = P(A) + P(B) + P(C).$$
**Step:** A bolt is made of exactly one material, so the three events "steel", "brass" and "nylon" are mutually exclusive. With no overlaps at all, the probability of "one of them" is the sum of the three probabilities.
**Step:** The bin holds $8 + 12 + 5 + 15 = 40$ bolts. The three materials together account for $8 + 12 + 5 = 25$ bolts.
**Step:** Add the probabilities: $\dfrac{8}{40} + \dfrac{12}{40} + \dfrac{5}{40} = \dfrac{25}{40}$.
**Step:** Reduce by dividing top and bottom by $5$: $\dfrac58$. Check with the opposite event: the copper bolts have probability $\dfrac{15}{40} = \dfrac38$, and $\dfrac58 + \dfrac38 = 1$.

---

:: id=mutually-exclusive-events-17 kp=mutually-exclusive-events d=3 section=mutually-exclusive-events-sec2
? Events $A$ and $B$ are mutually exclusive, with $P(B) = 2P(A)$ and $P(A \cup B) = 0.45$. Find $P(A)$.

**Answer:** 0.15

**Solution:**
**Step:** Recall that for mutually exclusive events $P(A \cap B) = 0$, so the addition rule reduces to
$$P(A \cup B) = P(A) + P(B).$$
**Step:** Let $x = P(A)$. Then $P(B) = 2x$. The events are mutually exclusive, so the union is the plain sum, $P(A \cup B) = P(A) + P(B)$.
**Step:** Write the equation with $x$ in both places: $x + 2x = 0.45$, which combines to $3x = 0.45$.
**Step:** Divide both sides by $3$: $x = 0.15$. So $P(A) = 0.15$ and $P(B) = 0.3$.
**Step:** Check by adding the two probabilities back: $0.15 + 0.3 = 0.45$ matches the given union.

---

:: id=mutually-exclusive-events-18 kp=mutually-exclusive-events d=3 section=mutually-exclusive-events-sec2
? Events $A$ and $B$ are mutually exclusive, with $P(A) = 3P(B)$ and $P(A \cup B) = \dfrac25$. Find $P(A)$. Give a fraction.

**Answer:** \frac{3}{10}

**Solution:**
**Step:** Recall that for mutually exclusive events $P(A \cap B) = 0$, so the addition rule reduces to
$$P(A \cup B) = P(A) + P(B).$$
**Step:** Let $y = P(B)$. Then $P(A) = 3y$. The events cannot overlap, so $P(A \cup B) = P(A) + P(B)$.
**Step:** Write the equation: $3y + y = \dfrac25$, so $4y = \dfrac25$.
**Step:** Divide by $4$: $y = \dfrac{2}{20} = \dfrac{1}{10}$. This is $P(B)$.
**Step:** The question asks for $P(A) = 3y = \dfrac{3}{10}$. Check: $\dfrac{3}{10} + \dfrac{1}{10} = \dfrac{4}{10} = \dfrac25$.

---

:: id=mutually-exclusive-events-19 kp=mutually-exclusive-events d=3 section=mutually-exclusive-events-sec1
? Events $A$ and $B$ have $P(A) = \dfrac38$, $P(B) = \dfrac13$ and $P(A \cup B) = \dfrac{17}{24}$. Which statement is correct?

1. $A$ and $B$ are not mutually exclusive, because $P(A \cap B) \ne 0$
2. $A$ and $B$ are mutually exclusive, because $P(A \cup B) < 1$
3. $A$ and $B$ are not mutually exclusive, because $P(A) \ne P(B)$
4. $A$ and $B$ are mutually exclusive, because $P(A \cap B) = 0$
5. $A$ and $B$ are not mutually exclusive, because $P(A) + P(B) \ne 1$

**Correct:** 4

**Solution:**
**Step:** To test for mutually exclusive events, find $P(A \cap B)$ from the addition rule: $P(A \cap B) = P(A) + P(B) - P(A \cup B)$.
**Step:** The denominators $8$ and $3$ lead to the common denominator $24$: $\dfrac38 = \dfrac{9}{24}$ and $\dfrac13 = \dfrac{8}{24}$.
**Step:** Substitute: $\dfrac{9}{24} + \dfrac{8}{24} - \dfrac{17}{24} = 0$.
**Step:** The overlap is $0$, so the events are mutually exclusive. That is option 4. Options 2, 3 and 5 compare sizes of probabilities, which says nothing about overlap.

---

:: id=mutually-exclusive-events-20 kp=mutually-exclusive-events d=3 section=mutually-exclusive-events-sec1
? Events $A$ and $B$ have $P(A) = 0.36$, $P(B) = 0.28$ and $P(A \cup B) = 0.5$. Which statement is correct?

1. $A$ and $B$ are mutually exclusive, because $P(A \cap B) = 0$
2. $A$ and $B$ are not mutually exclusive, because $P(A \cap B) = 0.64$
3. $A$ and $B$ are not mutually exclusive, because $P(A \cap B) = 0.14$
4. $A$ and $B$ are mutually exclusive, because $P(A) + P(B) < 1$
5. $A$ and $B$ are not mutually exclusive, because $P(A \cap B) = 0.5$

**Correct:** 3

**Solution:**
**Step:** Use the addition rule to solve for the overlap: $P(A \cap B) = P(A) + P(B) - P(A \cup B)$.
**Step:** Add the single probabilities: $0.36 + 0.28 = 0.64$.
**Step:** Subtract the union: $0.64 - 0.5 = 0.14$. The overlap is not $0$, so the events are not mutually exclusive, which is option 3.
**Step:** The value $0.64$ in option 2 is the plain sum of the two probabilities, not the overlap. The overlap is the part of the sum that exceeds the union.

---

:: id=mutually-exclusive-events-21 kp=mutually-exclusive-events d=2 section=mutually-exclusive-events-sec1
? Events $A$ and $B$ have $P(A) = 0.25$, $P(B) = 0.4$ and $P(A \cup B) = 0.65$. What is $P(A \cap B)$?

**Answer:** 0

**Solution:**
**Step:** Rearrange the addition rule to solve for the overlap: $P(A \cap B) = P(A) + P(B) - P(A \cup B)$.
**Step:** Substitute: $0.25 + 0.4 - 0.65 = 0.65 - 0.65 = 0$.
**Step:** The overlap is $0$, which means $A$ and $B$ are mutually exclusive and $P(A \cup B)$ is just the sum $P(A) + P(B)$.

---

:: id=mutually-exclusive-events-22 kp=mutually-exclusive-events d=3 section=mutually-exclusive-events-sec3
? Two fair dice are rolled. What is the probability that the sum of the two numbers is $3$ or $10$? Give a fraction.

**Answer:** \frac{5}{36}

**Solution:**
**Step:** Recall that for mutually exclusive events $P(A \cap B) = 0$, so the addition rule reduces to
$$P(A \cup B) = P(A) + P(B).$$
**Step:** One sum cannot equal both $3$ and $10$, so the two events are mutually exclusive and we can add their probabilities. There are $6 \times 6 = 36$ equally likely outcomes.
**Step:** A sum of $3$ comes from $(1, 2)$ and $(2, 1)$, which is $2$ outcomes. A sum of $10$ comes from $(4, 6)$, $(5, 5)$ and $(6, 4)$, which is $3$ outcomes.
**Step:** Add the probabilities: $\dfrac{2}{36} + \dfrac{3}{36} = \dfrac{5}{36}$.
**Step:** The fraction is already in lowest terms.

---

:: id=mutually-exclusive-events-23 kp=mutually-exclusive-events d=3 section=mutually-exclusive-events-sec3
? A two-digit number from $10$ to $99$ is chosen at random, each number being equally likely. What is the probability that it is a multiple of $11$ or has digits that add to $3$? Give a fraction.

**Answer:** \frac{2}{15}

**Solution:**
**Step:** Recall the addition rule, and the test for mutually exclusive events:
$$P(A \cup B) = P(A) + P(B) - P(A \cap B), \qquad \text{mutually exclusive} \iff P(A \cap B) = 0.$$
**Step:** There are $90$ two-digit numbers. The multiples of $11$ are $11, 22, 33, \dots, 99$, which is $9$ numbers. The numbers whose digits add to $3$ are $12$, $21$ and $30$, which is $3$ numbers.
**Step:** Check for an overlap. The multiples of $11$ have two equal digits, so their digit sums are $2, 4, 6, \dots, 18$ and none equals $3$. The two lists share no number, so the events are mutually exclusive.
**Step:** Add the counts: $9 + 3 = 12$ favourable numbers out of $90$.
**Step:** The probability is $\dfrac{12}{90} = \dfrac{2}{15}$.

---

:: id=mutually-exclusive-events-24 kp=mutually-exclusive-events d=3 section=mutually-exclusive-events-sec2
? Events $A$, $B$ and $C$ are mutually exclusive, with $P(A) = 0.2$, $P(B) = 0.35$ and $P(A \cup B \cup C) = 0.9$. Find $P(C)$.

**Answer:** 0.35

**Solution:**
**Step:** Recall that for mutually exclusive events every overlap is $0$, so the probability of a union is a plain sum:
$$P(A \cup B \cup C) = P(A) + P(B) + P(C).$$
**Step:** No two of the events can occur together, so every overlap is $0$ and the union of all three is the plain sum: $P(A \cup B \cup C) = P(A) + P(B) + P(C)$.
**Step:** Substitute the known values: $0.9 = 0.2 + 0.35 + P(C)$.
**Step:** The two known probabilities add to $0.55$, so $P(C) = 0.9 - 0.55 = 0.35$.
**Step:** Check: $0.2 + 0.35 + 0.35 = 0.9$.

---

:: id=mutually-exclusive-events-25 kp=mutually-exclusive-events d=4 section=mutually-exclusive-events-sec1
? Let $A$ and $B$ be events with $P(A) > 0$ and $P(B) > 0$. Which statements are true?

I. If $A$ and $B$ are mutually exclusive, then $P(A \cup B) = P(A) + P(B)$.

II. If $P(A) + P(B) > 1$, then $A$ and $B$ cannot be mutually exclusive.

III. If $A$ and $B$ are mutually exclusive, then $P(A) + P(B) \le 1$.

1. I only
2. I and II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 5

**Solution:**
**Step:** Statement I: mutually exclusive events have no overlap, so the addition rule loses its subtraction term and $P(A \cup B) = P(A) + P(B)$. True.
**Step:** Statement III: for mutually exclusive events $P(A) + P(B)$ is the probability of the union $A \cup B$, and a probability is at most $1$. True.
**Step:** Statement II is the other side of III. If $P(A) + P(B) > 1$, the events cannot be mutually exclusive, because then the sum would be a probability above $1$. True.
**Step:** All three statements are true, so the answer is option 5.

---

:: id=mutually-exclusive-events-26 kp=mutually-exclusive-events d=3 section=mutually-exclusive-events-sec2
? Events $A$ and $B$ are mutually exclusive, with $P(A) = 0.55$ and $P((A \cup B)') = 0.15$. Find $P(B)$.

**Answer:** 0.3

**Solution:**
**Step:** Recall the complement rule, and the addition rule for mutually exclusive events:
$$P\big((A \cup B)'\big) = 1 - P(A \cup B), \qquad P(A \cup B) = P(A) + P(B).$$
**Step:** The event $(A \cup B)'$ is "neither $A$ nor $B$". By the complement rule, $P(A \cup B) = 1 - 0.15 = 0.85$.
**Step:** The events are mutually exclusive, so $P(A \cup B) = P(A) + P(B)$ and $0.85 = 0.55 + P(B)$.
**Step:** Subtract: $P(B) = 0.85 - 0.55 = 0.3$.
**Step:** Check by adding all the regions: $0.55 + 0.3 + 0.15 = 1$.

---

:: id=mutually-exclusive-events-27 kp=mutually-exclusive-events d=4 section=mutually-exclusive-events-sec2
? Events $A$ and $B$ are mutually exclusive, with $P(A \cup B) = 0.8$ and $P(A) - P(B) = 0.2$. Find $P(A)$.

**Answer:** 0.5

**Solution:**
**Step:** Recall that for mutually exclusive events $P(A \cap B) = 0$, so the addition rule reduces to
$$P(A \cup B) = P(A) + P(B).$$
**Step:** The events are mutually exclusive, so $P(A) + P(B) = P(A \cup B) = 0.8$. We also know $P(A) - P(B) = 0.2$. That is two equations in two unknowns.
**Step:** Add the two equations. The $P(B)$ terms cancel, leaving $2P(A) = 0.8 + 0.2 = 1.0$.
**Step:** Divide by $2$: $P(A) = 0.5$.
**Step:** Find $P(B)$ from the first equation, $P(B) = 0.8 - 0.5 = 0.3$, and check the difference: $0.5 - 0.3 = 0.2$.

---

:: id=mutually-exclusive-events-28 kp=mutually-exclusive-events d=4 section=mutually-exclusive-events-sec1
? Events $A$ and $B$ have $P(A) = 0.5$, $P(B) = 0.4$ and $P((A \cup B)') = 0.2$. Find $P(A \cap B)$.

**Answer:** 0.1

**Solution:**
**Step:** Recall the complement rule, and the addition rule for mutually exclusive events:
$$P\big((A \cup B)'\big) = 1 - P(A \cup B), \qquad P(A \cup B) = P(A) + P(B).$$
**Step:** The event $(A \cup B)'$ is "neither $A$ nor $B$". By the complement rule, $P(A \cup B) = 1 - 0.2 = 0.8$.
**Step:** Use the addition rule to solve for the overlap: $P(A \cap B) = P(A) + P(B) - P(A \cup B)$.
**Step:** Substitute: $0.5 + 0.4 - 0.8 = 0.1$.
**Step:** The overlap is not $0$, so these events are **not** mutually exclusive. An overlap of $0.1$ is below both $0.5$ and $0.4$, as it must be.

---

:: id=mutually-exclusive-events-29 kp=mutually-exclusive-events d=5 section=mutually-exclusive-events-sec2
? Events $A$, $B$ and $C$ are mutually exclusive, with $P(B) = 2P(A)$, $P(C) = 3P(A)$ and $P(A \cup B \cup C) = 0.9$. Find $P(C)$.

**Answer:** 0.45

**Solution:**
**Step:** Recall that for mutually exclusive events every overlap is $0$, so the probability of a union is a plain sum:
$$P(A \cup B \cup C) = P(A) + P(B) + P(C).$$
**Step:** Let $x = P(A)$. Then $P(B) = 2x$ and $P(C) = 3x$. The three events are mutually exclusive, so the union is the plain sum of the three probabilities.
**Step:** Write the equation: $x + 2x + 3x = 0.9$, which gives $6x = 0.9$.
**Step:** Divide by $6$: $x = 0.15$. This is $P(A)$.
**Step:** The question asks for $P(C) = 3x = 3 \times 0.15 = 0.45$.
**Step:** Check: $P(A) = 0.15$, $P(B) = 0.3$ and $P(C) = 0.45$ add to $0.9$, and each probability is between $0$ and $1$.

---

:: id=mutually-exclusive-events-30 kp=mutually-exclusive-events d=4 section=mutually-exclusive-events-sec1
? Events $A$ and $B$ have $P(A) = 0.6$ and $P(B) = 0.5$. Which statement is correct?

1. $A$ and $B$ must be mutually exclusive
2. $A$ and $B$ cannot be mutually exclusive, because then $P(A \cup B)$ would be $1.1$
3. $A$ and $B$ cannot be mutually exclusive, because $P(A) \ne P(B)$
4. $A$ and $B$ can be mutually exclusive, with $P(A \cup B) = 0.9$
5. $A$ and $B$ can be mutually exclusive, with $P(A \cap B) = 0.1$

**Correct:** 2

**Solution:**
**Step:** Recall that for mutually exclusive events $P(A \cap B) = 0$, so
$$P(A \cup B) = P(A) + P(B),$$
and every probability, including a union, must stay at most $1$.
**Step:** If the events were mutually exclusive, the union would be the plain sum: $P(A \cup B) = P(A) + P(B) = 0.6 + 0.5 = 1.1$.
**Step:** A union is a probability, so it can never exceed $1$. That is a contradiction, so the events cannot be mutually exclusive. This is option 2.
**Step:** Options 4 and 5 are wrong for the same reason: the first uses a union that is not the sum, and the second claims an overlap for events that would have none.
**Step:** In fact the events must overlap by at least $0.6 + 0.5 - 1 = 0.1$.

---

:: id=mutually-exclusive-events-31 kp=mutually-exclusive-events d=3 section=mutually-exclusive-events-sec2
? Events $A$ and $B$ are mutually exclusive, with $P(A') = 0.7$ and $P(A \cup B) = 0.55$. Find $P(B)$.

**Answer:** 0.25

**Solution:**
**Step:** Recall the complement rule, and the addition rule for mutually exclusive events:
$$P(A) = 1 - P(A'), \qquad P(A \cup B) = P(A) + P(B).$$
**Step:** We are given the complement of $A$, so first use the complement rule to get $P(A)$: $P(A) = 1 - P(A') = 1 - 0.7 = 0.3$.
**Step:** The events are mutually exclusive, so the union is a plain sum, $P(A \cup B) = P(A) + P(B)$, and $0.55 = 0.3 + P(B)$.
**Step:** Subtract to isolate the unknown: $P(B) = 0.55 - 0.3 = 0.25$.
**Step:** Check by adding the two probabilities back: $0.3 + 0.25 = 0.55$ is the given union.

---

:: id=mutually-exclusive-events-32 kp=mutually-exclusive-events d=4 section=mutually-exclusive-events-sec2
? Events $A$ and $B$ are mutually exclusive, with $P(A) = x$, $P(B) = 2x - 0.05$ and $P(A \cup B) = 0.7$. Find $P(B)$.

**Answer:** 0.45

**Solution:**
**Step:** Recall that for mutually exclusive events $P(A \cap B) = 0$, so the addition rule reduces to
$$P(A \cup B) = P(A) + P(B).$$
**Step:** The events are mutually exclusive, so $P(A \cup B) = P(A) + P(B)$. Put in the expressions: $0.7 = x + (2x - 0.05)$.
**Step:** Simplify the right-hand side: $3x - 0.05 = 0.7$.
**Step:** Add $0.05$ to both sides: $3x = 0.75$, so $x = 0.25$. That is $P(A)$.
**Step:** The question asks for $P(B) = 2x - 0.05 = 0.5 - 0.05 = 0.45$. Check: $0.25 + 0.45 = 0.7$.

---

:: id=mutually-exclusive-events-33 kp=mutually-exclusive-events d=5 section=mutually-exclusive-events-sec2
? Events $A$, $B$ and $C$ are mutually exclusive. Their probabilities satisfy $P(A) = 2P(C)$ and $P(B) = P(C) + 0.1$, and $P(A \cup B \cup C) = 0.8$. Find $P(A)$. Give a decimal.

**Answer:** 0.35

**Solution:**
**Step:** Recall that for mutually exclusive events every overlap is $0$, so the probability of a union is a plain sum:
$$P(A \cup B \cup C) = P(A) + P(B) + P(C).$$
**Step:** Let $c = P(C)$. Then $P(A) = 2c$ and $P(B) = c + 0.1$.
**Step:** The events are mutually exclusive, so the union is the sum of all three: $0.8 = 2c + (c + 0.1) + c$.
**Step:** Combine like terms: $0.8 = 4c + 0.1$, so $4c = 0.7$.
**Step:** Divide by $4$: $c = 0.175$. This is $P(C)$.
**Step:** The question asks for $P(A) = 2c = 0.35$. Check: $P(B) = 0.275$, and $0.35 + 0.275 + 0.175 = 0.8$ matches the union.

---

:: id=mutually-exclusive-events-34 kp=mutually-exclusive-events d=3 section=mutually-exclusive-events-sec3
? Two fair dice are rolled. What is the probability that the sum is $7$ or that the two dice show the same number? Give a fraction.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** Recall the addition rule, and the test for mutually exclusive events:
$$P(A \cup B) = P(A) + P(B) - P(A \cap B), \qquad \text{mutually exclusive} \iff P(A \cap B) = 0.$$
**Step:** There are $36$ equally likely outcomes. First check for an overlap. A sum of $7$ is odd, but two equal numbers always give an even sum, so no roll is in both events. They are mutually exclusive.
**Step:** A sum of $7$ comes from $(1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1)$, which is $6$ outcomes. Matching dice are $(1, 1), \dots, (6, 6)$, which is $6$ outcomes.
**Step:** Add the probabilities: $\dfrac{6}{36} + \dfrac{6}{36} = \dfrac{12}{36}$.
**Step:** Reduce: $\dfrac{12}{36} = \dfrac13$.
