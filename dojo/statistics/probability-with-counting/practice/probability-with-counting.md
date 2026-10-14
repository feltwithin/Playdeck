:: id=equally-likely-outcomes-08 kp=counting-probability d=2 section=probability-with-counting-sec1
? A $4$-digit lock code uses the digits $0$ to $9$, and digits may repeat. Every code is equally likely. What is the probability that the code has no repeated digit? Give a decimal.

**Answer:** 0.504

**Solution:**
**Step:** Recall the equally-likely rule, with $N$ counted by the rule of product (one factor per slot):
$$P(A) = \frac{n}{N}, \qquad N = m_1 \times m_2 \times \cdots.$$
**Step:** The code is ordered and each of the $4$ slots takes any of $10$ digits, so the whole sample space has $N = 10^4 = 10\,000$ codes.
**Step:** With no repeated digit, the first slot has $10$ choices, the second $9$, the third $8$ and the fourth $7$. That is a permutation: $n = P(10, 4) = 10 \cdot 9 \cdot 8 \cdot 7 = 5040$.
**Step:** $P = \dfrac{5040}{10\,000} = 0.504$.

---

:: id=equally-likely-outcomes-09 kp=counting-probability d=1 section=probability-with-counting-sec1
? A phone PIN has $3$ digits chosen from $0$ to $9$ with no repeated digit. Someone guesses the PIN at random. What is the probability that the first guess is correct? Give a fraction.

**Answer:** \frac{1}{720}

**Solution:**
**Step:** Recall the equally-likely rule: if the sample space has $N$ equally likely outcomes and event $A$ contains $n$ of them, then
$$P(A) = \frac{n}{N}.$$
**Step:** There is exactly one correct PIN, so the number of favourable outcomes is $n = 1$.
**Step:** The number of possible PINs is the number of ordered, no-repeat choices of $3$ digits from $10$: $N = 10 \cdot 9 \cdot 8 = 720$.
**Step:** Every PIN is equally likely to be guessed, so $P = \dfrac{1}{720}$.

---

:: id=equally-likely-outcomes-10 kp=counting-probability d=2 section=probability-with-counting-sec2
? A deck of $30$ cards contains $5$ jokers. Two cards are drawn at random. What is the probability that both are jokers? Give a fraction.

**Answer:** \frac{2}{87}

**Solution:**
**Step:** Recall the equally-likely rule, with both counts found as combinations when a group is chosen and order does not matter:
$$P(A) = \frac{n}{N}, \qquad \binom{a}{b} = \frac{a!}{(a-b)!\,b!}.$$
**Step:** The two cards form a group and the order does not matter, so both counts use combinations.
**Step:** The whole sample space is every pair from $30$ cards: $N = \dbinom{30}{2} = \dfrac{30 \cdot 29}{2} = 435$.
**Step:** Both jokers means a pair chosen from the $5$ jokers: $n = \dbinom{5}{2} = 10$.
**Step:** $P = \dfrac{10}{435} = \dfrac{2}{87}$.

---

:: id=equally-likely-outcomes-11 kp=counting-probability d=2 section=probability-with-counting-sec2
? A box holds $15$ components, of which $4$ are faulty. Three components are taken at random. Fill in the setup for the probability that all three are faulty.

**Template:** $P=\dfrac{\dbinom{\blank{4}}{\blank{3}}}{\dbinom{\blank{15}}{\blank{3}}}$

**Solution:**
**Step:** Recall the equally-likely rule, with both counts found as combinations when a group is chosen and order does not matter:
$$P(A) = \frac{n}{N}, \qquad \binom{a}{b} = \frac{a!}{(a-b)!\,b!}.$$
**Step:** The order of the three components does not matter, so each count is a combination, and $P = n/N$ is the ratio of the two.
**Step:** The denominator counts all the samples: choose $3$ components from all $15$, so $N = \dbinom{15}{3}$.
**Step:** The numerator counts the samples with all three faulty: choose $3$ from the $4$ faulty ones, so $n = \dbinom{4}{3}$.
**Step:** Evaluate: $\dfrac{4}{455} \approx 0.0088$.

---

:: id=equally-likely-outcomes-12 kp=counting-probability d=3 section=probability-with-counting-sec3
? A bag holds $7$ white and $5$ black marbles. Four marbles are drawn at random. What is the probability of exactly $2$ white and $2$ black marbles? Round to three decimal places.

**Answer:** 0.424
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall the equally-likely rule, with both counts found as combinations when a group is chosen and order does not matter:
$$P(A) = \frac{n}{N}, \qquad \binom{a}{b} = \frac{a!}{(a-b)!\,b!}.$$
**Step:** The order of drawing does not matter, so we count groups of marbles. The whole sample space is every group of $4$ from the $12$ marbles: $N = \dbinom{12}{4} = 495$.
**Step:** For the favourable groups we choose the whites and the blacks separately. Choose $2$ of the $7$ whites: $\dbinom{7}{2} = 21$. Choose $2$ of the $5$ blacks: $\dbinom{5}{2} = 10$.
**Step:** Both choices happen together, so multiply: $n = 21 \cdot 10 = 210$.
**Step:** $P = \dfrac{210}{495} \approx 0.424$.

---

:: id=equally-likely-outcomes-13 kp=counting-probability d=3 section=probability-with-counting-sec3
? A tray holds $5$ steel bolts and $4$ brass bolts. Three bolts are taken at random. What is the probability of exactly $1$ steel and $2$ brass bolts? Round to three decimal places.

**Answer:** 0.357
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall the equally-likely rule, with both counts found as combinations when a group is chosen and order does not matter:
$$P(A) = \frac{n}{N}, \qquad \binom{a}{b} = \frac{a!}{(a-b)!\,b!}.$$
**Step:** The bolts are taken as a group, so use combinations. The sample space is every group of $3$ from $9$ bolts: $N = \dbinom{9}{3} = 84$.
**Step:** For the favourable groups, choose $1$ of the $5$ steel bolts, $\dbinom{5}{1} = 5$ ways, and $2$ of the $4$ brass bolts, $\dbinom{4}{2} = 6$ ways.
**Step:** The two choices go together, so $n = 5 \cdot 6 = 30$.
**Step:** $P = \dfrac{30}{84} \approx 0.357$.

---

:: id=equally-likely-outcomes-15 kp=counting-probability d=4 section=probability-with-counting-sec2
? A tray holds $20$ chips, of which $4$ are defective. Five chips are taken at random. What is the probability that none of them is defective? Round to three decimal places.

**Answer:** 0.282
**Tolerance:** 0.0005

**Solution:**
**Step:** Recall the equally-likely rule, with both counts found as combinations when a group is chosen and order does not matter:
$$P(A) = \frac{n}{N}, \qquad \binom{a}{b} = \frac{a!}{(a-b)!\,b!}.$$
**Step:** The five chips are a group, so we count groups with combinations. The sample space is every group of $5$ chips from $20$: $N = \dbinom{20}{5} = 15\,504$.
**Step:** None defective means all five come from the $20 - 4 = 16$ good chips, so the number of favourable groups is $n = \dbinom{16}{5} = 4368$.
**Step:** Divide:

$$P = \frac{4368}{15\,504} = \frac{91}{323}.$$
**Step:** As a decimal, $\dfrac{91}{323} \approx 0.282$.

---

:: id=equally-likely-outcomes-16 kp=counting-probability d=4 section=probability-with-counting-sec2
? A drawer holds $7$ white socks and $5$ black socks. Two socks are pulled out at random. Which expression gives the probability that they are the same colour?

1. $\dfrac{\binom{7}{2} + \binom{5}{2}}{\binom{12}{2}}$
2. $\dfrac{\binom{7}{2}\binom{5}{2}}{\binom{12}{2}}$
3. $\dfrac{\binom{7}{1} + \binom{5}{1}}{\binom{12}{2}}$
4. $\dfrac{\binom{12}{2}}{\binom{7}{2} + \binom{5}{2}}$
5. $\dfrac{\binom{7}{2} + \binom{5}{2}}{12^2}$

**Correct:** 1

**Solution:**
**Step:** Recall the equally-likely rule, with both counts found as combinations when a group is chosen and order does not matter:
$$P(A) = \frac{n}{N}, \qquad \binom{a}{b} = \frac{a!}{(a-b)!\,b!}.$$
**Step:** The two socks are a group, so the whole sample space is every pair from the $12$ socks. This gives the denominator $\dbinom{12}{2}$. Option 4 puts it upside down, and option 5 divides by $12^2$, which counts ordered pairs with repeats.
**Step:** "The same colour" means both white **or** both black. These are two separate ways with no overlap, so the counts add.
**Step:** Both white: $\dbinom{7}{2} = 21$ pairs. Both black: $\dbinom{5}{2} = 10$ pairs. Together $21 + 10 = 31$. Option 2 multiplies, which would count one white pair *and* one black pair, a different event.
**Step:** The probability is $\dfrac{31}{66}$, and the expression is option 1.

---

:: id=equally-likely-outcomes-17 kp=counting-probability d=4 section=probability-with-counting-sec2
? Two cards are drawn at random from a standard $52$-card deck. What is the probability that both are face cards (jack, queen or king)? Give a fraction.

**Answer:** \frac{11}{221}

**Solution:**
**Step:** Recall the equally-likely rule, with both counts found as combinations when a group is chosen and order does not matter:
$$P(A) = \frac{n}{N}, \qquad \binom{a}{b} = \frac{a!}{(a-b)!\,b!}.$$
**Step:** The two cards form a group, so use combinations. The sample space is every pair of the $52$ cards: $N = \dbinom{52}{2} = \dfrac{52 \cdot 51}{2} = 1326$.
**Step:** A deck has $3$ face cards in each of $4$ suits, so $12$ face cards. A favourable pair is chosen from these: $n = \dbinom{12}{2} = \dfrac{12 \cdot 11}{2} = 66$.
**Step:** Divide:

$$P = \frac{66}{1326}.$$
**Step:** Both $66$ and $1326$ are divisible by $6$, which gives $\dfrac{11}{221}$.

---

:: id=equally-likely-outcomes-18 kp=counting-probability d=5 section=probability-with-counting-sec1
? The six letters of the word SENSOR are arranged in a random order, and every distinct arrangement is equally likely. What is the probability that the two S's end up next to each other? Give a fraction.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** Recall the equally-likely rule, with $N$ counted by arrangements of objects that are partly identical:
$$P(A) = \frac{n}{N}, \qquad \frac{N_{\text{objects}}!}{m_1!\,m_2!\cdots}.$$
**Step:** The word has the letter S twice and four other different letters, so the number of distinct arrangements is the permutations of similar objects: $N = \dfrac{6!}{2!} = \dfrac{720}{2} = 360$.
**Step:** For the favourable arrangements, glue the two S's into one block, SS. Now we arrange $5$ items, the block and the letters E, N, O and R, which are all different.
**Step:** Five different items can be arranged in $n = 5! = 120$ ways. The two S's inside the block are identical, so the block has no extra internal order to count.
**Step:** Divide:

$$P = \frac{120}{360} = \frac{1}{3}.$$
**Step:** Check with a different count. Of the $\dbinom{6}{2} = 15$ ways to choose the two positions for the S's, exactly $5$ are neighbours (positions $1$-$2$, $2$-$3$, $3$-$4$, $4$-$5$ or $5$-$6$), and $\dfrac{5}{15} = \dfrac13$ agrees.

---

:: id=probability-with-counting-01 kp=counting-probability d=1 section=probability-with-counting-sec1
? A $3$-digit PIN uses the digits $0$ to $9$, repeats are allowed, and every PIN is equally likely. What is the probability that the PIN starts with $9$? Give a fraction.

**Answer:** \frac{1}{10}

**Solution:**
**Step:** The PIN is ordered and each slot takes any of $10$ digits, so the product rule gives the whole sample space: $N = 10^3 = 1000$.
**Step:** For the favourable PINs the first slot is fixed at $9$, which is $1$ choice, and the other two slots are free.
**Step:** So the favourable count is $n = 1 \cdot 10 \cdot 10 = 100$.
**Step:** $P = \dfrac{100}{1000} = \dfrac{1}{10}$.

---

:: id=probability-with-counting-02 kp=counting-probability d=2 section=probability-with-counting-sec1
? Four books labelled A, B, C and D are placed on a shelf in a random order. What is the probability that A is first and D is last? Give a fraction.

**Answer:** \frac{1}{12}

**Solution:**
**Step:** The order matters, so the whole sample space is every arrangement of the $4$ books: $N = 4! = 24$.
**Step:** For the favourable arrangements A and D are fixed at the two ends, so only B and C can move.
**Step:** B and C can be placed in the two middle slots in $2! = 2$ ways: ABCD and ACBD, so $n = 2$.
**Step:** $P = \dfrac{2}{24} = \dfrac{1}{12}$.

---

:: id=probability-with-counting-03 kp=counting-probability d=3 section=probability-with-counting-sec1
? A $5$-letter code is made from the $26$ letters of the alphabet with no letter repeated, and every such code is equally likely. What is the probability that the code starts with a vowel (A, E, I, O or U)? Give a fraction.

**Answer:** \frac{5}{26}

**Solution:**
**Step:** The code is ordered with no repeats, so we count with the product rule or permutations. The whole sample space is $N = 26 \cdot 25 \cdot 24 \cdot 23 \cdot 22$.
**Step:** For the favourable codes the first slot is one of $5$ vowels, and the other four slots follow with $25, 24, 23, 22$ choices.
**Step:** So $n = 5 \cdot 25 \cdot 24 \cdot 23 \cdot 22$.
**Step:** The factors $25 \cdot 24 \cdot 23 \cdot 22$ are common to $n$ and $N$, so they cancel.
**Step:** $P = \dfrac{5}{26}$, which is the same as the chance that one random letter is a vowel.

---

:: id=probability-with-counting-04 kp=counting-probability d=3 section=probability-with-counting-sec1
? A $3$-digit number is formed by choosing each digit at random from $1$ to $9$, repeats allowed. What is the probability that all three digits are odd? Give a decimal.

**Answer:** 0.171
**Tolerance:** 0.0005

**Solution:**
**Step:** Repeats are allowed and order matters, so each of the $3$ slots has all $9$ digits available: $N = 9^3 = 729$.
**Step:** The odd digits from $1$ to $9$ are $1, 3, 5, 7, 9$, which is $5$ choices for each slot.
**Step:** So the favourable count is $n = 5^3 = 125$.
**Step:** Divide the favourable count by the total: $P = \dfrac{125}{729} \approx 0.171$, about one chance in six.

---

:: id=probability-with-counting-05 kp=counting-probability d=1 section=probability-with-counting-sec2
? A committee of $2$ people is chosen at random from $6$ volunteers. What is the probability that it is a particular pair, Asha and Ben? Give a fraction.

**Answer:** \frac{1}{15}

**Solution:**
**Step:** The committee is a group and the order of choosing does not matter, so the whole sample space is counted with combinations: $N = \dbinom{6}{2} = 15$.
**Step:** The recipe is $\dbinom{a}{b} = \dfrac{a!}{(a-b)!\,b!}$, so $\dbinom{6}{2} = \dfrac{6 \cdot 5}{2} = 15$.
**Step:** Only one group is the pair Asha and Ben, so $n = 1$.
**Step:** Divide the favourable count by the total: $P = \dfrac{1}{15}$, which is about $0.067$.

---

:: id=probability-with-counting-06 kp=counting-probability d=2 section=probability-with-counting-sec2
? A tray holds $12$ bolts, of which $8$ are zinc-plated and $4$ are plain. Three bolts are taken at random. What is the probability that all three are zinc-plated? Give a fraction.

**Answer:** \frac{14}{55}

**Solution:**
**Step:** The bolts are taken as a group, so order does not matter and we count with combinations: $N = \dbinom{12}{3} = 220$.
**Step:** For all three zinc-plated we choose the group from the $8$ zinc-plated bolts only: $n = \dbinom{8}{3} = 56$.
**Step:** Divide the favourable groups by all groups: $P = \dfrac{56}{220}$.
**Step:** Simplify by $4$: $P = \dfrac{14}{55}$.

---

:: id=probability-with-counting-07 kp=counting-probability d=3 section=probability-with-counting-sec2
? A group of $4$ students is chosen at random from $10$. What is the probability that one particular student, Cam, is in the group?

1. $\dfrac{1}{4}$
2. $\dfrac{1}{3}$
3. $\dfrac{2}{5}$
4. $\dfrac{1}{2}$
5. $\dfrac{3}{5}$

**Correct:** 3

**Solution:**
**Step:** The group is unordered, so the whole sample space is every group of $4$ from $10$: $N = \dbinom{10}{4} = 210$.
**Step:** If Cam is in the group, we choose the other $3$ members from the remaining $9$ students.
**Step:** That gives $n = \dbinom{9}{3} = 84$ favourable groups.
**Step:** $P = \dfrac{84}{210} = \dfrac{2}{5}$, option 3. This matches the quick check that each student is in $4$ of the $10$ places.

---

:: id=probability-with-counting-08 kp=counting-probability d=2 section=probability-with-counting-sec3
? A drawer holds $3$ red socks and $4$ blue socks. Two socks are taken at random. What is the probability that there is one of each colour? Give a fraction.

**Answer:** \frac{4}{7}

**Solution:**
**Step:** The socks are taken as a group, so the whole sample space is $N = \dbinom{7}{2} = 21$.
**Step:** One of each colour means choosing $1$ of the $3$ red socks, $\dbinom{3}{1} = 3$ ways, and $1$ of the $4$ blue socks, $\dbinom{4}{1} = 4$ ways.
**Step:** The two choices are made together, so we multiply: $n = 3 \cdot 4 = 12$.
**Step:** $P = \dfrac{12}{21} = \dfrac{4}{7}$.

---

:: id=probability-with-counting-09 kp=counting-probability d=3 section=probability-with-counting-sec3
? A kit holds $5$ resistors, $4$ capacitors and $3$ inductors. Three parts are taken at random. What is the probability that one of each type is taken? Give a fraction.

**Answer:** \frac{3}{11}

**Solution:**
**Step:** The three parts are a group, so order does not matter. The kit has $5 + 4 + 3 = 12$ parts, so $N = \dbinom{12}{3} = 220$.
**Step:** One of each type means one part from each of the three groups: $5$ ways, $4$ ways and $3$ ways.
**Step:** The three choices are made together, so we multiply: $n = 5 \cdot 4 \cdot 3 = 60$.
**Step:** $P = \dfrac{60}{220} = \dfrac{3}{11}$.

---

:: id=probability-with-counting-10 kp=counting-probability d=4 section=probability-with-counting-sec3
? A committee of $4$ is chosen at random from $6$ men and $5$ women. What is the probability that it has exactly $2$ women? Give a fraction.

**Answer:** \frac{5}{11}

**Solution:**
**Step:** The committee is an unordered group of $4$ from $11$ people, so $N = \dbinom{11}{4} = 330$.
**Step:** Exactly $2$ women means $2$ of the $5$ women and so $2$ of the $6$ men, because the group has $4$ people.
**Step:** Count each choice: $\dbinom{5}{2} = 10$ ways for the women and $\dbinom{6}{2} = 15$ ways for the men.
**Step:** The choices are made together, so $n = 10 \cdot 15 = 150$.
**Step:** $P = \dfrac{150}{330} = \dfrac{5}{11}$.

---

:: id=probability-with-counting-11 kp=counting-probability d=4 section=probability-with-counting-sec3
? A box holds $10$ bulbs, of which $3$ are faulty. Four bulbs are taken at random. What is the probability that at least one of them is faulty? Give a fraction.

**Answer:** \frac{5}{6}

**Solution:**
**Step:** The bulbs are a group, so $N = \dbinom{10}{4} = 210$. "At least one faulty" means $1$, $2$ or $3$ faulty bulbs, and these cases share no group, so we can add their counts.
**Step:** Exactly $1$ faulty: choose $1$ of the $3$ faulty and $3$ of the $7$ good, $\dbinom{3}{1}\dbinom{7}{3} = 3 \cdot 35 = 105$.
**Step:** Exactly $2$ faulty: $\dbinom{3}{2}\dbinom{7}{2} = 3 \cdot 21 = 63$. Exactly $3$ faulty: $\dbinom{3}{3}\dbinom{7}{1} = 1 \cdot 7 = 7$.
**Step:** Add the cases: $n = 105 + 63 + 7 = 175$.
**Step:** $P = \dfrac{175}{210} = \dfrac{5}{6}$.

---
