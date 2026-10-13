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

:: id=equally-likely-outcomes-08 kp=equally-likely-outcomes d=2 section=equally-likely-outcomes-sec5
? A $4$-digit lock code uses the digits $0$ to $9$, and digits may repeat. Every code is equally likely. What is the probability that the code has no repeated digit? Give a decimal.

**Answer:** 0.504

**Solution:**
**Step:** Recall the equally-likely rule, with $N$ counted by the rule of product (one factor per slot):
$$P(A) = \frac{n}{N}, \qquad N = m_1 \times m_2 \times \cdots.$$
**Step:** The code is ordered and each of the $4$ slots takes any of $10$ digits, so the whole sample space has $N = 10^4 = 10\,000$ codes.
**Step:** With no repeated digit, the first slot has $10$ choices, the second $9$, the third $8$ and the fourth $7$. That is a permutation: $n = P(10, 4) = 10 \cdot 9 \cdot 8 \cdot 7 = 5040$.
**Step:** $P = \dfrac{5040}{10\,000} = 0.504$.

---

:: id=equally-likely-outcomes-09 kp=equally-likely-outcomes d=1 section=equally-likely-outcomes-sec5
? A phone PIN has $3$ digits chosen from $0$ to $9$ with no repeated digit. Someone guesses the PIN at random. What is the probability that the first guess is correct? Give a fraction.

**Answer:** \frac{1}{720}

**Solution:**
**Step:** Recall the equally-likely rule: if the sample space has $N$ equally likely outcomes and event $A$ contains $n$ of them, then
$$P(A) = \frac{n}{N}.$$
**Step:** There is exactly one correct PIN, so the number of favourable outcomes is $n = 1$.
**Step:** The number of possible PINs is the number of ordered, no-repeat choices of $3$ digits from $10$: $N = 10 \cdot 9 \cdot 8 = 720$.
**Step:** Every PIN is equally likely to be guessed, so $P = \dfrac{1}{720}$.

---

:: id=equally-likely-outcomes-10 kp=equally-likely-outcomes d=2 section=equally-likely-outcomes-sec6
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

:: id=equally-likely-outcomes-11 kp=equally-likely-outcomes d=2 section=equally-likely-outcomes-sec6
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

:: id=equally-likely-outcomes-12 kp=equally-likely-outcomes d=3 section=equally-likely-outcomes-sec7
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

:: id=equally-likely-outcomes-13 kp=equally-likely-outcomes d=3 section=equally-likely-outcomes-sec7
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

:: id=equally-likely-outcomes-15 kp=equally-likely-outcomes d=4 section=equally-likely-outcomes-sec6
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

:: id=equally-likely-outcomes-16 kp=equally-likely-outcomes d=4 section=equally-likely-outcomes-sec6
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

:: id=equally-likely-outcomes-17 kp=equally-likely-outcomes d=4 section=equally-likely-outcomes-sec6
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

:: id=equally-likely-outcomes-18 kp=equally-likely-outcomes d=5 section=equally-likely-outcomes-sec5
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
