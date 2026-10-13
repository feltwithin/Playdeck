:: id=multiplication-rule-probability-01 kp=multiplication-rule-probability d=1 section=multiplication-rule-probability-sec1
? Events $A$ and $B$ have $P(A \cap B) = \dfrac{3}{8}$ and $P(A) = \dfrac{3}{4}$. Find $P(B \mid A)$. Give a fraction.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** We are told $A$ has happened and want the chance of $B$, so $P(B \mid A) = \dfrac{P(A \cap B)}{P(A)}$. The condition $A$ goes in the denominator.
**Step:** Substitute: $\dfrac{3/8}{3/4}$. Dividing by $\frac34$ is the same as multiplying by $\frac43$.
**Step:** $\dfrac38 \cdot \dfrac43 = \dfrac{12}{24} = \dfrac12$. As a check, the overlap $\frac38$ is smaller than $P(A) = \frac34$, so a share below $1$ is right.

---

:: id=multiplication-rule-probability-02 kp=multiplication-rule-probability d=1 section=multiplication-rule-probability-sec1
? Events $A$ and $B$ have $P(A \cap B) = 0.18$ and $P(B) = 0.45$. Find $P(A \mid B)$.

**Answer:** 0.4

**Solution:**
**Step:** Recall the definition of conditional probability:
$$P(A \mid B) = \frac{P(A \cap B)}{P(B)},$$
the overlap divided by the probability of the condition.
**Step:** The condition is $B$, so the denominator is $P(B) = 0.45$ and the numerator is the overlap $0.18$.
**Step:** $P(A \mid B) = \dfrac{0.18}{0.45}$. Multiply top and bottom by $100$ to get $\dfrac{18}{45}$, and divide both by $9$.
**Step:** The result is $\dfrac{2}{5} = 0.4$. It is a share of $B$, so it lies between $0$ and $1$.

---

:: id=multiplication-rule-probability-03 kp=multiplication-rule-probability d=1 section=multiplication-rule-probability-sec1
? Events $A$ and $B$ have $P(A \cap B) = \dfrac{1}{5}$ and $P(B) = \dfrac{2}{3}$. Find $P(A \mid B)$. Give a fraction.

**Answer:** \frac{3}{10}

**Solution:**
**Step:** Knowing $B$ has happened, $P(A \mid B) = \dfrac{P(A \cap B)}{P(B)}$.
**Step:** Substitute: $\dfrac{1/5}{2/3} = \dfrac15 \cdot \dfrac32$, because dividing by $\frac23$ means multiplying by $\frac32$.
**Step:** The product is $\dfrac{3}{10}$. The overlap $\frac15 = 0.2$ is less than $P(B) \approx 0.67$, as it must be.

---

:: id=multiplication-rule-probability-04 kp=multiplication-rule-probability d=2 section=multiplication-rule-probability-sec1
? Events $A$ and $B$ have $P(A \cap B) = \dfrac{5}{12}$ and $P(A) = \dfrac{5}{8}$. Find $P(B \mid A)$. Give a fraction.

**Answer:** \frac{2}{3}

**Solution:**
**Step:** The wording "$B$ given $A$" puts $A$ in the denominator: $P(B \mid A) = \dfrac{P(A \cap B)}{P(A)}$. Note that the overlap is the same set whichever way round we write it.
**Step:** Substitute: $\dfrac{5/12}{5/8} = \dfrac{5}{12} \cdot \dfrac{8}{5}$.
**Step:** The $5$s cancel, leaving $\dfrac{8}{12} = \dfrac{2}{3}$.

---

:: id=multiplication-rule-probability-05 kp=multiplication-rule-probability d=2 section=multiplication-rule-probability-sec2
? The probability that a VS-100 sensor passes calibration is $0.8$. The probability that it passes calibration **and** the burn-in test is $0.52$. A sensor that passed calibration is chosen. What is the probability that it also passes the burn-in test?

**Answer:** 0.65

**Solution:**
**Step:** Recall the definition of conditional probability:
$$P(A \mid B) = \frac{P(A \cap B)}{P(B)},$$
the overlap divided by the probability of the condition.
**Step:** Let $C$ be "passes calibration" and $T$ be "passes burn-in". We are told the sensor passed calibration, so we want $P(T \mid C)$ with $C$ as the condition.
**Step:** The given numbers are $P(C) = 0.8$ and $P(C \cap T) = 0.52$, so $P(T \mid C) = \dfrac{0.52}{0.8}$.
**Step:** $\dfrac{0.52}{0.8} = 0.65$. So $65\%$ of the sensors that pass calibration also pass burn-in.

---

:: id=multiplication-rule-probability-06 kp=multiplication-rule-probability d=2 section=multiplication-rule-probability-sec2
? A fair $12$-sided die is rolled and lands on an even number. What is the probability that the number is a multiple of $3$? Give a fraction.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** Let $E$ be "even" and $M$ be "multiple of $3$". We want $P(M \mid E) = \dfrac{P(M \cap E)}{P(E)}$.
**Step:** The even faces are $2, 4, 6, 8, 10, 12$, so $P(E) = \dfrac{6}{12}$. The faces that are even **and** multiples of $3$ are $6$ and $12$, so $P(M \cap E) = \dfrac{2}{12}$.
**Step:** $P(M \mid E) = \dfrac{2/12}{6/12} = \dfrac{2}{6} = \dfrac13$. This agrees with counting $2$ out of the $6$ even faces.

---

:: id=multiplication-rule-probability-07 kp=multiplication-rule-probability d=2 section=multiplication-rule-probability-sec2
? A number is chosen at random from the integers $1$ to $20$. Given that it is odd, what is the probability that it is prime? Give a fraction.

**Answer:** \frac{7}{10}

**Solution:**
**Step:** Let $O$ be "odd" and $P$ be "prime". The target is $P(P \mid O) = \dfrac{P(P \cap O)}{P(O)}$.
**Step:** There are $10$ odd numbers from $1$ to $20$, so $P(O) = \dfrac{10}{20}$. The odd primes are $3, 5, 7, 11, 13, 17, 19$ (the prime $2$ is even, and $1$ is not prime), so $P(P \cap O) = \dfrac{7}{20}$.
**Step:** $P(P \mid O) = \dfrac{7/20}{10/20} = \dfrac{7}{10}$.

---

:: id=multiplication-rule-probability-08 kp=multiplication-rule-probability d=2 section=multiplication-rule-probability-sec2
? At a fab, the probability that a wafer passes visual inspection is $\dfrac56$, and the probability that it passes visual inspection **and** the electrical test is $\dfrac12$. A wafer that passed visual inspection is chosen. What is the probability that it also passes the electrical test? Give a fraction.

**Answer:** \frac{3}{5}

**Solution:**
**Step:** Recall the definition of conditional probability:
$$P(A \mid B) = \frac{P(A \cap B)}{P(B)},$$
the overlap divided by the probability of the condition.
**Step:** The wafer passed visual inspection, so that event is the condition. Writing $V$ for visual and $T$ for electrical, we need $P(T \mid V) = \dfrac{P(V \cap T)}{P(V)}$.
**Step:** Substitute: $\dfrac{1/2}{5/6} = \dfrac12 \cdot \dfrac65$.
**Step:** The product is $\dfrac{6}{10} = \dfrac35$.

---

:: id=multiplication-rule-probability-09 kp=multiplication-rule-probability d=1 section=multiplication-rule-probability-sec2
? The probability that a packet arrives is $0.9$, and the probability that it arrives **and** is decoded correctly is $0.72$. Given that a packet arrives, what is the probability that it is decoded correctly?

**Answer:** 0.8

**Solution:**
**Step:** Recall the definition of conditional probability:
$$P(A \mid B) = \frac{P(A \cap B)}{P(B)},$$
the overlap divided by the probability of the condition.
**Step:** "Given that a packet arrives" makes arrival the condition, so its probability $0.9$ is the denominator.
**Step:** The numerator is the probability of both, $0.72$. So the probability is $\dfrac{0.72}{0.9}$.
**Step:** $\dfrac{0.72}{0.9} = 0.8$, a share of the packets that arrive.

---

:: id=multiplication-rule-probability-10 kp=multiplication-rule-probability d=2 section=multiplication-rule-probability-sec3
? Events $A$ and $B$ have $P(A \mid B) = 0.25$ and $P(B) = 0.4$. Find $P(A \cap B)$.

**Answer:** 0.1

**Solution:**
**Step:** Recall the multiplication rule, the conditional probability formula solved for the overlap:
$$P(A \cap B) = P(B)\,P(A \mid B) = P(A)\,P(B \mid A).$$
**Step:** We are given a conditional probability and the probability of its condition, and we want the overlap. That is exactly what the multiplication rule does: $P(A \cap B) = P(B)\,P(A \mid B)$.
**Step:** Substitute: $P(A \cap B) = 0.4 \times 0.25$.
**Step:** The product is $0.1$. Since $0.1 \le P(B) = 0.4$, the overlap fits inside $B$, as it must.

---

:: id=multiplication-rule-probability-11 kp=multiplication-rule-probability d=2 section=multiplication-rule-probability-sec3
? Events $A$ and $B$ have $P(A \mid B) = 0.45$, $P(A) = 0.5$ and $P(B) = 0.6$. Find $P(B \mid A)$.

**Answer:** 0.54

**Solution:**
**Step:** Recall the multiplication rule and the conditional probability formula:
$$P(A \cap B) = P(B)\,P(A \mid B) = P(A)\,P(B \mid A), \qquad P(B \mid A) = \frac{P(A \cap B)}{P(A)}.$$
**Step:** The target $P(B \mid A)$ needs $P(A \cap B)$, which we are not given directly. We can build it from the conditional probability: $P(A \cap B) = P(B)\,P(A \mid B) = 0.6 \times 0.45 = 0.27$.
**Step:** Now the condition is $A$, so divide by $P(A)$: $P(B \mid A) = \dfrac{0.27}{0.5}$.
**Step:** The result is $0.54$. Note that it differs from $P(A \mid B) = 0.45$, because the two divide by different probabilities.

---

:: id=multiplication-rule-probability-12 kp=multiplication-rule-probability d=2 section=multiplication-rule-probability-sec3
? Events $A$ and $B$ have $P(A \mid B) = 0.7$, $P(A) = 0.56$ and $P(B) = 0.32$. Find $P(B \mid A)$.

**Answer:** 0.4

**Solution:**
**Step:** First get the overlap from the pieces that include $B$: $P(A \cap B) = P(B)\,P(A \mid B) = 0.32 \times 0.7 = 0.224$.
**Step:** Then switch the condition to $A$: $P(B \mid A) = \dfrac{P(A \cap B)}{P(A)} = \dfrac{0.224}{0.56}$.
**Step:** $\dfrac{0.224}{0.56} = 0.4$. A quick check: $0.4 \times 0.56 = 0.224$.

---

:: id=multiplication-rule-probability-13 kp=multiplication-rule-probability d=3 section=multiplication-rule-probability-sec3
? Events $A$ and $B$ have $P(A \mid B) = \dfrac{3}{4}$ and $P(B) = \dfrac{1}{2}P(A)$. Find $P(B \mid A)$. Give a fraction.

**Answer:** \frac{3}{8}

**Solution:**
**Step:** Recall the multiplication rule, which writes the overlap two ways:
$$P(A \cap B) = P(B)\,P(A \mid B) = P(A)\,P(B \mid A).$$
**Step:** No numbers are given for $P(A)$ or $P(B)$, only how they compare. That is enough, because both versions of the multiplication rule describe the same overlap, so $P(A)\,P(B \mid A) = P(B)\,P(A \mid B)$.
**Step:** Solve for the target: $P(B \mid A) = \dfrac{P(B)}{P(A)}\,P(A \mid B)$.
**Step:** The ratio is $\dfrac{P(B)}{P(A)} = \dfrac12$, so $P(B \mid A) = \dfrac12 \cdot \dfrac34 = \dfrac38$.
**Step:** Check with any numbers that fit, such as $P(A) = 0.4$, $P(B) = 0.2$. Then $P(A \cap B) = 0.2 \times 0.75 = 0.15$ and $P(B \mid A) = \dfrac{0.15}{0.4} = 0.375 = \dfrac38$.

---

:: id=multiplication-rule-probability-14 kp=multiplication-rule-probability d=3 section=multiplication-rule-probability-sec3
? Events $A$ and $B$ have $P(A \mid B) = \dfrac{2}{3}$ and $P(B) = \dfrac{1}{4}P(A)$. Find $P(B \mid A)$. Give a fraction.

**Answer:** \frac{1}{6}

**Solution:**
**Step:** We only know how $P(B)$ and $P(A)$ compare, so use the fact that the overlap can be written two ways: $P(A)\,P(B \mid A) = P(B)\,P(A \mid B)$.
**Step:** Divide by $P(A)$ to isolate the target: $P(B \mid A) = \dfrac{P(B)}{P(A)}\,P(A \mid B)$.
**Step:** The ratio is $\dfrac14$, so $P(B \mid A) = \dfrac14 \cdot \dfrac23 = \dfrac{2}{12} = \dfrac16$.
**Step:** Sanity check: $B$ is much less likely than $A$, so a given $A$ should rarely be in $B$. The answer $\frac16$ is smaller than $P(A \mid B) = \frac23$, as expected.

---

:: id=multiplication-rule-probability-15 kp=multiplication-rule-probability d=3 section=multiplication-rule-probability-sec3
? Events $A$ and $B$ have $P(B \mid A) = 0.6$, $P(A) = 0.5$ and $P(B) = 0.4$. Find $P(A \mid B)$.

**Answer:** 0.75

**Solution:**
**Step:** This time the given conditional probability has $A$ as its condition. The overlap is $P(A \cap B) = P(A)\,P(B \mid A) = 0.5 \times 0.6 = 0.3$.
**Step:** The target has condition $B$, so divide by $P(B)$: $P(A \mid B) = \dfrac{0.3}{0.4}$.
**Step:** $\dfrac{0.3}{0.4} = 0.75$.
**Step:** Check: the overlap $0.3$ is less than both $P(A) = 0.5$ and $P(B) = 0.4$, so the numbers are consistent.

---

:: id=multiplication-rule-probability-16 kp=multiplication-rule-probability d=2 section=multiplication-rule-probability-sec4
? Two cards are dealt from a standard $52$-card deck, one after the other, without replacement. What is the probability that both are hearts? Give a fraction.

**Answer:** \frac{1}{17}

**Solution:**
**Step:** Let $H_1$ and $H_2$ be "the first card is a heart" and "the second card is a heart". We want $P(H_1 \cap H_2) = P(H_1)\,P(H_2 \mid H_1)$.
**Step:** The deck has $13$ hearts among $52$ cards, so $P(H_1) = \dfrac{13}{52}$. After one heart is removed, $51$ cards remain and $12$ are hearts, so $P(H_2 \mid H_1) = \dfrac{12}{51}$.
**Step:** Multiply: $\dfrac{13}{52} \cdot \dfrac{12}{51} = \dfrac{156}{2652} = \dfrac{1}{17}$.

---

:: id=multiplication-rule-probability-17 kp=multiplication-rule-probability d=2 section=multiplication-rule-probability-sec4
? A box holds $4$ red and $6$ blue marbles. Two are drawn one after the other without replacement. What is the probability that both are blue? Give a fraction.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** Let $B_1$ and $B_2$ be "the first is blue" and "the second is blue". Then $P(B_1 \cap B_2) = P(B_1)\,P(B_2 \mid B_1)$.
**Step:** There are $10$ marbles and $6$ are blue, so $P(B_1) = \dfrac{6}{10}$. After one blue marble is removed, $9$ marbles remain and $5$ are blue, so $P(B_2 \mid B_1) = \dfrac{5}{9}$.
**Step:** $\dfrac{6}{10} \cdot \dfrac{5}{9} = \dfrac{30}{90} = \dfrac13$.

---

:: id=multiplication-rule-probability-18 kp=multiplication-rule-probability d=2 section=multiplication-rule-probability-sec4
? A tray holds $12$ chips, and $3$ of them are defective. Two chips are taken one after the other without replacement. What is the probability that both are defective? Give a fraction.

**Answer:** \frac{1}{22}

**Solution:**
**Step:** Chain the two draws: $P(D_1 \cap D_2) = P(D_1)\,P(D_2 \mid D_1)$.
**Step:** The first chip is defective with probability $\dfrac{3}{12}$. If it was, then $11$ chips remain and $2$ are defective, so $P(D_2 \mid D_1) = \dfrac{2}{11}$.
**Step:** Multiply: $\dfrac{3}{12} \cdot \dfrac{2}{11} = \dfrac{6}{132} = \dfrac{1}{22}$.

---

:: id=multiplication-rule-probability-19 kp=multiplication-rule-probability d=3 section=multiplication-rule-probability-sec4
? A box holds $5$ red and $3$ blue marbles. Three are drawn one after the other without replacement. What is the probability that all three are red? Give a fraction.

**Answer:** \frac{5}{28}

**Solution:**
**Step:** The rule extends to three draws: $P(R_1 \cap R_2 \cap R_3) = P(R_1)\,P(R_2 \mid R_1)\,P(R_3 \mid R_1 \cap R_2)$. Each factor is worked out with the marbles that are left.
**Step:** First draw: $5$ red among $8$, so $\dfrac58$. Second draw, after one red is gone: $4$ red among $7$, so $\dfrac47$. Third draw, after two reds are gone: $3$ red among $6$, so $\dfrac36$.
**Step:** Multiply: $\dfrac58 \cdot \dfrac47 \cdot \dfrac36 = \dfrac{60}{336} = \dfrac{5}{28}$.
**Step:** Check: the numerators count down $5, 4, 3$ and the denominators count down $8, 7, 6$, because each draw removes one marble.

---

:: id=multiplication-rule-probability-20 kp=multiplication-rule-probability d=3 section=multiplication-rule-probability-sec4
? A box holds $4$ red, $3$ blue and $5$ green marbles. Two are drawn one after the other without replacement. What is the probability that the first is red and the second is green? Give a fraction.

**Answer:** \frac{5}{33}

**Solution:**
**Step:** Let $R_1$ be "first is red" and $G_2$ be "second is green". The rule gives $P(R_1 \cap G_2) = P(R_1)\,P(G_2 \mid R_1)$.
**Step:** There are $4 + 3 + 5 = 12$ marbles, so $P(R_1) = \dfrac{4}{12}$. Removing a red marble leaves $11$ marbles, still with all $5$ green ones, so $P(G_2 \mid R_1) = \dfrac{5}{11}$.
**Step:** Multiply: $\dfrac{4}{12} \cdot \dfrac{5}{11} = \dfrac{20}{132} = \dfrac{5}{33}$.
**Step:** Note the second numerator is $5$, not $4$: the first draw did not use up any green marbles.

---

:: id=multiplication-rule-probability-21 kp=multiplication-rule-probability d=2 section=multiplication-rule-probability-sec4
? Bag $X$ holds $3$ resistors and $1$ spare fuse. Bag $Y$ holds $5$ resistors and no fuses. A bag is chosen at random, then one item is taken from it at random. What is the probability that the item is the spare fuse? Give a fraction.

**Answer:** \frac{1}{8}

**Solution:**
**Step:** Recall the multiplication rule:
$$P(A \cap B) = P(A)\,P(B \mid A).$$
**Step:** The item can only be the fuse if bag $X$ is chosen. So the event is "choose $X$ **and** take the fuse", and the multiplication rule gives $P(X)\,P(\text{fuse} \mid X)$.
**Step:** The bag is chosen at random between two, so $P(X) = \dfrac12$. Inside bag $X$ there is $1$ fuse among $4$ items, so $P(\text{fuse} \mid X) = \dfrac14$.
**Step:** Multiply: $\dfrac12 \cdot \dfrac14 = \dfrac18$. Bag $Y$ adds nothing because it holds no fuse.

---

:: id=multiplication-rule-probability-22 kp=multiplication-rule-probability d=2 section=multiplication-rule-probability-sec4
? Drawer $1$ holds $2$ red and $3$ blue socks. Drawer $2$ holds $4$ green socks. A drawer is chosen at random, then one sock is taken from it at random. What is the probability that the sock is red? Give a fraction.

**Answer:** \frac{1}{5}

**Solution:**
**Step:** Recall the multiplication rule:
$$P(A \cap B) = P(A)\,P(B \mid A).$$
**Step:** A red sock is only possible from drawer $1$, so the event is "choose drawer $1$ and take a red sock": $P(\text{drawer 1})\,P(\text{red} \mid \text{drawer 1})$.
**Step:** The drawer is picked at random, so $P(\text{drawer 1}) = \dfrac12$. In drawer $1$, $2$ of the $5$ socks are red, so $P(\text{red} \mid \text{drawer 1}) = \dfrac25$.
**Step:** Multiply: $\dfrac12 \cdot \dfrac25 = \dfrac15$.

---

:: id=multiplication-rule-probability-23 kp=multiplication-rule-probability d=3 section=multiplication-rule-probability-sec3
? Events $A$ and $B$ are in the same random experiment. Which of the following equal $P(A \cap B)$?

I. $P(A \mid B)\,P(B)$

II. $P(B \mid A)\,P(A)$

III. $P(A \mid B)\,P(A)$

1. I only
2. I and II only
3. II and III only
4. I and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** Statement I: the multiplication rule says $P(A \cap B) = P(B)\,P(A \mid B)$, which is statement I with the factors in the other order. So I is true.
**Step:** Statement II: the overlap $A \cap B$ is the same set as $B \cap A$, so the rule also gives $P(A \cap B) = P(A)\,P(B \mid A)$. So II is true.
**Step:** Statement III mixes the conditional probability for condition $B$ with the weight of $A$. The weight must be the probability of the condition, so III is false in general.
**Step:** Only I and II are true, which is option $2$.

---

:: id=multiplication-rule-probability-24 kp=multiplication-rule-probability d=3 section=multiplication-rule-probability-sec3
? Events $A$ and $B$ have $P(A \mid B) = 0.3$ and $P(B \mid A) = 0.6$, and both $P(A)$ and $P(B)$ are positive. Which statements must be true?

I. $P(B) > P(A)$

II. $P(A \cap B) \le 0.3$

III. $P(A) = 2P(B)$

1. I only
2. III only
3. II and III only
4. I and II only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** Recall the multiplication rule, which writes the overlap two ways:
$$P(A \cap B) = P(B)\,P(A \mid B) = P(A)\,P(B \mid A).$$
**Step:** Write the overlap both ways: $P(A \cap B) = 0.3\,P(B)$ and $P(A \cap B) = 0.6\,P(A)$. Setting them equal gives $0.3\,P(B) = 0.6\,P(A)$, so $P(B) = 2P(A)$.
**Step:** Statement I: $P(B) = 2P(A)$ and $P(A) > 0$, so $P(B) > P(A)$. True.
**Step:** Statement II: $P(A \cap B) = 0.3\,P(B)$ and $P(B) \le 1$, so the overlap is at most $0.3$. True.
**Step:** Statement III says $P(A) = 2P(B)$, but we found $P(B) = 2P(A)$, the other way round. False.
**Step:** I and II are true, which is option $4$.

---

:: id=multiplication-rule-probability-25 kp=multiplication-rule-probability d=4 section=multiplication-rule-probability-sec3
? Events $A$ and $B$ have $P(A \mid B) = 0.2$, $P(B \mid A) = 0.5$ and $P(B) = 0.35$. Find $P(A)$.

**Answer:** 0.14

**Solution:**
**Step:** Recall the multiplication rule, which writes the overlap two ways:
$$P(A \cap B) = P(B)\,P(A \mid B) = P(A)\,P(B \mid A).$$
**Step:** We want $P(A)$, and the only way in is through the overlap, which both conditional probabilities describe. Start with the one whose condition has a known probability: $P(A \cap B) = P(B)\,P(A \mid B) = 0.35 \times 0.2 = 0.07$.
**Step:** The other conditional probability gives $P(A \cap B) = P(A)\,P(B \mid A)$. Substitute: $0.07 = P(A) \times 0.5$.
**Step:** Solve: $P(A) = \dfrac{0.07}{0.5} = 0.14$.
**Step:** Check: $P(B \mid A) = \dfrac{0.07}{0.14} = 0.5$, and $P(A \mid B) = \dfrac{0.07}{0.35} = 0.2$, matching the givens.

---

:: id=multiplication-rule-probability-26 kp=multiplication-rule-probability d=3 section=multiplication-rule-probability-sec4
? Two cards are dealt from a standard $52$-card deck without replacement. What is the probability that the first is a spade and the second is a heart? Give a fraction.

**Answer:** \frac{13}{204}

**Solution:**
**Step:** Let $S_1$ be "first is a spade" and $H_2$ be "second is a heart". The rule gives $P(S_1 \cap H_2) = P(S_1)\,P(H_2 \mid S_1)$.
**Step:** There are $13$ spades in $52$ cards, so $P(S_1) = \dfrac{13}{52}$. Removing a spade leaves $51$ cards, and all $13$ hearts are still there, so $P(H_2 \mid S_1) = \dfrac{13}{51}$.
**Step:** Multiply: $\dfrac{13}{52} \cdot \dfrac{13}{51} = \dfrac{169}{2652} = \dfrac{13}{204}$.
**Step:** The second numerator is $13$, not $12$, because the card removed first was a spade and not a heart.

---

:: id=multiplication-rule-probability-27 kp=multiplication-rule-probability d=4 section=multiplication-rule-probability-sec4
? A box holds $5$ good and $3$ bad fuses. Two are drawn one after the other without replacement. What is the probability that exactly one of them is bad? Give a fraction.

**Answer:** \frac{15}{28}

**Solution:**
**Step:** Recall the multiplication rule for two draws, and the addition rule for events that cannot both happen:
$$P(A \cap B) = P(A)\,P(B \mid A), \qquad P(E_1 \cup E_2) = P(E_1) + P(E_2).$$
**Step:** Exactly one bad fuse can happen in two different orders: good then bad, or bad then good. These cannot both happen, so we find each probability and add.
**Step:** Good then bad: $\dfrac58 \cdot \dfrac37 = \dfrac{15}{56}$. After a good fuse is removed, $7$ remain and all $3$ bad ones are still there.
**Step:** Bad then good: $\dfrac38 \cdot \dfrac57 = \dfrac{15}{56}$. After a bad fuse is removed, $7$ remain and all $5$ good ones are still there.
**Step:** Add: $\dfrac{15}{56} + \dfrac{15}{56} = \dfrac{30}{56} = \dfrac{15}{28}$.
**Step:** Sanity check: the answer is a little over $\frac12$, which makes sense because the box has more good fuses than bad.

---

:: id=multiplication-rule-probability-28 kp=multiplication-rule-probability d=4 section=multiplication-rule-probability-sec4
? A box holds $10$ parts, and $3$ of them are defective. Parts are taken one after the other without replacement. What is the probability that the first two are good and the third is defective? Give a fraction.

**Answer:** \frac{7}{40}

**Solution:**
**Step:** Recall the multiplication rule for three events:
$$P(A \cap B \cap C) = P(A)\,P(B \mid A)\,P(C \mid A \cap B).$$
**Step:** Chain three draws, each conditioned on what came before: $P(G_1)\,P(G_2 \mid G_1)\,P(D_3 \mid G_1 \cap G_2)$.
**Step:** First draw: $7$ good among $10$, so $\dfrac{7}{10}$. Second draw, with one good part gone: $6$ good among $9$, so $\dfrac69$. Third draw, with two good parts gone: all $3$ defective parts among $8$, so $\dfrac38$.
**Step:** Multiply: $\dfrac{7}{10} \cdot \dfrac{6}{9} \cdot \dfrac{3}{8} = \dfrac{126}{720}$.
**Step:** Divide top and bottom by $18$: $\dfrac{126}{720} = \dfrac{7}{40}$.
**Step:** Check: the three denominators $10, 9, 8$ count down, one per part removed, and the third numerator is $3$ since no defective part has been taken yet.

---

:: id=multiplication-rule-probability-29 kp=multiplication-rule-probability d=5 section=multiplication-rule-probability-sec3
? Events $A$ and $B$ have $P(A \mid B) = 0.4$, $P(B \mid A) = 0.5$ and $P(A \cup B) = 0.7$. Find $P(A)$.

**Answer:** 0.4

**Solution:**
**Step:** Recall the multiplication rule, and the addition rule:
$$P(A \cap B) = P(B)\,P(A \mid B) = P(A)\,P(B \mid A), \qquad P(A \cup B) = P(A) + P(B) - P(A \cap B).$$
**Step:** Two different rules must work together. The overlap can be written both ways: $P(A \cap B) = 0.4\,P(B)$ and $P(A \cap B) = 0.5\,P(A)$. Setting these equal gives $P(B) = 1.25\,P(A)$.
**Step:** Now write the overlap in terms of $P(A)$ alone: $P(A \cap B) = 0.5\,P(A)$.
**Step:** The addition rule says $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. Substituting everything in terms of $P(A)$ gives $0.7 = P(A) + 1.25\,P(A) - 0.5\,P(A)$.
**Step:** Combine: $0.7 = 1.75\,P(A)$, so $P(A) = 0.4$.
**Step:** Check: then $P(B) = 0.5$ and $P(A \cap B) = 0.2$, so $P(A \cup B) = 0.4 + 0.5 - 0.2 = 0.7$. Also $\frac{0.2}{0.5} = 0.4$ and $\frac{0.2}{0.4} = 0.5$.

---

:: id=multiplication-rule-probability-30 kp=multiplication-rule-probability d=3 section=multiplication-rule-probability-sec4
? A box holds $5$ red and $4$ blue marbles. Two are drawn one after the other without replacement. Which product gives the probability that both are red?

1. $\dfrac59 \cdot \dfrac59$
2. $\dfrac59 \cdot \dfrac49$
3. $\dfrac59 \cdot \dfrac48$
4. $\dfrac59 \cdot \dfrac58$
5. $\dfrac49 \cdot \dfrac48$

**Correct:** 3

**Solution:**
**Step:** The rule is $P(R_1 \cap R_2) = P(R_1)\,P(R_2 \mid R_1)$. The first factor is the chance the first marble is red: $5$ red among $9$, which is $\dfrac59$. Option $5$ starts with $\dfrac49$ (the blue count), so it is out.
**Step:** For the second factor, a red marble has been removed. That leaves $8$ marbles, of which $4$ are red, so $P(R_2 \mid R_1) = \dfrac48$.
**Step:** Option $1$ puts back the first marble (draws with replacement). Option $2$ uses the blue count in the second factor, and option $4$ forgets to remove the red marble.
**Step:** Option $3$, $\dfrac59 \cdot \dfrac48$, is the correct product.

---

:: id=multiplication-rule-probability-31 kp=multiplication-rule-probability d=2 section=multiplication-rule-probability-sec4
? A box holds $3$ red and $5$ blue marbles. Two are drawn one after the other without replacement. Fill in the product that gives the probability that both are red.

**Template:** $P(R_1 \cap R_2) = \dfrac{\blank{3}}{\blank{8}} \cdot \dfrac{\blank{2}}{\blank{7}}$

**Solution:**
**Step:** Recall the multiplication rule for two draws without replacement:
$$P(R_1 \cap R_2) = P(R_1)\,P(R_2 \mid R_1).$$
**Step:** The first marble is red with probability $\dfrac{\text{red}}{\text{all}} = \dfrac{3}{8}$: $3$ red marbles among $3 + 5 = 8$.
**Step:** If the first was red, one red marble has gone. That leaves $2$ red among $7$ marbles, so the second factor is $\dfrac27$.
**Step:** The product is $\dfrac38 \cdot \dfrac27 = \dfrac{6}{56} = \dfrac{3}{28}$. Both the top and bottom of the second fraction drop by one.

---

:: id=multiplication-rule-probability-32 kp=multiplication-rule-probability d=2 section=multiplication-rule-probability-sec3
? Events $A$ and $B$ have $P(B) = 0.6$ and $P(A \mid B) = 0.3$. Fill in the multiplication rule and the value of $P(A \cap B)$.

**Template:** $P(A \cap B) = \blank{0.6|0.3} \times \blank{0.3|0.6} = \blank{0.18}$

**Solution:**
**Step:** The multiplication rule says $P(A \cap B) = P(B)\,P(A \mid B)$: the probability of the condition times the conditional probability.
**Step:** The two factors are $P(B) = 0.6$ and $P(A \mid B) = 0.3$. Multiplying is commutative, so either order is fine.
**Step:** $0.6 \times 0.3 = 0.18$. This is smaller than both factors, as it must be, since the overlap sits inside $B$.

---

:: id=multiplication-rule-probability-33 kp=multiplication-rule-probability d=3 section=multiplication-rule-probability-sec4
? A box holds $5$ red and $3$ blue marbles. Three are drawn one after the other without replacement. Fill in the probabilities that all three are red.

**Template:** $P(R_1 \cap R_2 \cap R_3) = \dfrac{5}{8} \cdot \dfrac{\blank{4}}{\blank{7}} \cdot \dfrac{\blank{3}}{\blank{6}} = \blank{\frac{5}{28}}$

**Solution:**
**Step:** Recall the multiplication rule for two draws without replacement:
$$P(R_1 \cap R_2) = P(R_1)\,P(R_2 \mid R_1).$$
**Step:** The first factor $\dfrac58$ is given. For the second draw, one red marble has been removed, so $4$ red marbles remain among $7$.
**Step:** For the third draw, two red marbles have been removed, so $3$ red marbles remain among $6$.
**Step:** Multiply: $\dfrac58 \cdot \dfrac47 \cdot \dfrac36 = \dfrac{60}{336} = \dfrac{5}{28}$. The numerators and denominators both count down by one at each draw.
**Step:** Check that $\dfrac{60}{336}$ reduces: divide both by $12$ to get $\dfrac{5}{28}$.

---

:: id=multiplication-rule-probability-34 kp=multiplication-rule-probability d=2 section=multiplication-rule-probability-sec4
? A box holds $4$ red and $6$ blue marbles. Two are drawn one after the other without replacement. The tree shows the draws. Fill in the missing probability on the branch after a red first draw, and the probability of each path.

**Tree:** \text{Box}
- \frac{4}{10} => \text{R}
  - \blank{\frac{3}{9}|\frac{1}{3}} => \blank{\frac{2}{15}}
  - \frac{6}{9} => \blank{\frac{4}{15}}
- \frac{6}{10} => \text{B}
  - \blank{\frac{4}{9}} => \blank{\frac{4}{15}}
  - \frac{5}{9} => \blank{\frac{1}{3}}

**Solution:**
**Step:** Recall the multiplication rule for two draws, and that the branches leaving one node of a tree add to $1$:
$$P(R_1 \cap R_2) = P(R_1)\,P(R_2 \mid R_1), \qquad P(R_2 \mid R_1) + P(R_2' \mid R_1) = 1.$$
**Step:** After a red first draw, $9$ marbles remain and $3$ are red, so the missing branch is $\dfrac39 = \dfrac13$. The two branches out of the red node add to $1$: $\dfrac39 + \dfrac69$.
**Step:** The probability of a path is the product of its branches, by the multiplication rule. Red then red: $\dfrac{4}{10} \cdot \dfrac{3}{9} = \dfrac{12}{90} = \dfrac{2}{15}$. Red then blue: $\dfrac{4}{10} \cdot \dfrac{6}{9} = \dfrac{24}{90} = \dfrac{4}{15}$.
**Step:** After a blue first draw, $9$ marbles remain and $4$ are red, so that branch is $\dfrac49$. Blue then red: $\dfrac{6}{10} \cdot \dfrac49 = \dfrac{24}{90} = \dfrac{4}{15}$. Blue then blue: $\dfrac{6}{10} \cdot \dfrac59 = \dfrac{30}{90} = \dfrac13$.
**Step:** Check: the four path probabilities $\dfrac{2}{15} + \dfrac{4}{15} + \dfrac{4}{15} + \dfrac{5}{15}$ add to $1$.

---

:: id=multiplication-rule-probability-35 kp=multiplication-rule-probability d=3 section=multiplication-rule-probability-sec3
? A chip passes test $1$ with probability $0.9$. A chip that passes test $1$ then passes test $2$ with probability $0.8$. What is the probability that a chip passes both tests?

**Answer:** 0.72

**Solution:**
**Step:** Recall the multiplication rule, which multiplies a plain probability by a conditional one:
$$P(T_1 \cap T_2) = P(T_1)\,P(T_2 \mid T_1).$$
**Step:** The two probabilities have different roles. $0.9$ is the plain probability of passing test $1$, $P(T_1)$. The $0.8$ is a probability **given** passing test $1$, so it is $P(T_2 \mid T_1)$.
**Step:** "Both tests" is the overlap $T_1 \cap T_2$. The multiplication rule builds it from exactly these two numbers: $P(T_1 \cap T_2) = P(T_1)\,P(T_2 \mid T_1)$.
**Step:** Multiply the two numbers: $0.9 \times 0.8 = 0.72$.
**Step:** Check: the answer must be below $0.9$ (passing both is harder than passing the first), and it is.

---

:: id=multiplication-rule-probability-36 kp=multiplication-rule-probability d=3 section=multiplication-rule-probability-sec4
? Box $1$ holds $2$ spare parts among $5$ items. Box $2$ holds $3$ spare parts among $4$ items. A box is chosen with probability $\dfrac13$ for box $1$ and $\dfrac23$ for box $2$, then one item is taken from the chosen box at random. What is the probability that box $2$ was chosen **and** the item is a spare part? Give a fraction.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** Recall the multiplication rule:
$$P(A \cap B) = P(A)\,P(B \mid A).$$
**Step:** The event is "box $2$ chosen and spare part taken", so it is an overlap. Use the multiplication rule with the box as the condition: $P(\text{box 2})\,P(\text{spare} \mid \text{box 2})$.
**Step:** The probability of choosing box $2$ is given as $\dfrac23$. Once box $2$ is chosen, $3$ of its $4$ items are spares, so $P(\text{spare} \mid \text{box 2}) = \dfrac34$.
**Step:** Multiply: $\dfrac23 \cdot \dfrac34 = \dfrac{6}{12} = \dfrac12$.
**Step:** Check: the answer cannot exceed $P(\text{box 2}) = \dfrac23$, and $\dfrac12 < \dfrac23$.
