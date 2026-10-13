:: id=bayes-two-events-01 kp=bayes-two-events d=1 section=bayes-two-events-sec1
? For two events, $P(B \mid A) = 0.2$, $P(A) = 0.3$ and $P(B) = 0.5$. Find $P(A \mid B)$.

**Answer:** 0.12

**Solution:**
**Step:** Recall Bayes' theorem for two cases $A$ and $A'$, which turns a conditional probability around:
$$P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)}, \qquad P(B) = P(B \mid A)\,P(A) + P(B \mid A')\,P(A').$$
**Step:** We are given $P(B \mid A)$ and asked for $P(A \mid B)$, the conditional probability turned around. That is the job of Bayes' theorem:

$$P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)}.$$

**Step:** Every quantity on the right is given, so substitute: the numerator is $0.2 \times 0.3 = 0.06$.
**Step:** Divide by $P(B)$: $\dfrac{0.06}{0.5} = 0.12$. This is below the prior $P(A) = 0.3$, because $B$ is less likely under $A$ ($0.2$) than overall ($0.5$).

---

:: id=bayes-two-events-02 kp=bayes-two-events d=1 section=bayes-two-events-sec1
? For two events, $P(C \mid A) = 0.9$, $P(A) = 0.2$ and $P(C) = 0.6$. Find $P(A \mid C)$.

**Answer:** 0.3

**Solution:**
**Step:** The known conditional is $P(C \mid A)$ and the wanted one is $P(A \mid C)$, so we use Bayes' theorem, $P(A \mid C) = \dfrac{P(C \mid A)P(A)}{P(C)}$.
**Step:** The numerator is $P(C \mid A)P(A) = 0.9 \times 0.2 = 0.18$.
**Step:** Divide by $P(C) = 0.6$ to get $\dfrac{0.18}{0.6} = 0.3$. The posterior $0.3$ is larger than the prior $0.2$, because $C$ is more likely under $A$ than overall.

---

:: id=bayes-two-events-03 kp=bayes-two-events d=1 section=bayes-two-events-sec1
? For two events, $P(X \mid Y) = 0.35$, $P(Y) = 0.4$ and $P(X) = 0.7$. Find $P(Y \mid X)$.

**Answer:** 0.2

**Solution:**
**Step:** Recall Bayes' theorem for two cases $Y$ and $Y'$, which turns a conditional probability around:
$$P(Y \mid X) = \frac{P(X \mid Y)\,P(Y)}{P(X)}, \qquad P(X) = P(X \mid Y)\,P(Y) + P(X \mid Y')\,P(Y').$$
**Step:** The roles are swapped here: we know the chance of $X$ given $Y$ and want the chance of $Y$ given $X$. Bayes' theorem reads $P(Y \mid X) = \dfrac{P(X \mid Y)P(Y)}{P(X)}$.
**Step:** The numerator is $0.35 \times 0.4 = 0.14$.
**Step:** Dividing by $P(X) = 0.7$ gives $0.14 / 0.7 = 0.2$.

---

:: id=bayes-two-events-04 kp=bayes-two-events d=1 section=bayes-two-events-sec1
? For two events, $P(F \mid E) = 0.5$, $P(E) = 0.6$ and $P(F) = 0.75$. Find $P(E \mid F)$.

**Answer:** 0.4

**Solution:**
**Step:** Reversing $P(F \mid E)$ into $P(E \mid F)$ calls for Bayes' theorem: $P(E \mid F) = \dfrac{P(F \mid E)P(E)}{P(F)}$.
**Step:** The numerator is $0.5 \times 0.6 = 0.3$.
**Step:** Divide by $P(F) = 0.75$: $0.3 / 0.75 = 0.4$. The posterior is below the prior $0.6$ because $F$ is less likely under $E$ than overall.

---

:: id=bayes-two-events-05 kp=bayes-two-events d=2 section=bayes-two-events-sec1
? For two events, $P(B \mid A) = \dfrac12$, $P(A) = \dfrac13$ and $P(B) = \dfrac34$. Find $P(A \mid B)$ as an exact fraction.

**Answer:** \frac{2}{9}

**Solution:**
**Step:** We turn $P(B \mid A)$ around with Bayes' theorem: $P(A \mid B) = \dfrac{P(B \mid A)P(A)}{P(B)}$.
**Step:** The numerator is $\dfrac12 \times \dfrac13 = \dfrac16$.
**Step:** Dividing by a fraction means multiplying by its flip:

$$\frac{1/6}{3/4} = \frac16 \times \frac43 = \frac{4}{18} = \frac29.$$

**Step:** Check: the posterior $\tfrac29 \approx 0.22$ is below the prior $\tfrac13$, because $B$ is less likely under $A$ ($\tfrac12$) than overall ($\tfrac34$).

---

:: id=bayes-two-events-06 kp=bayes-two-events d=1 section=bayes-two-events-sec1
? Which expression equals $P(A \mid B)$?

1. $\dfrac{P(A \mid B)\,P(B)}{P(A)}$
2. $\dfrac{P(B \mid A)\,P(A)}{P(B)}$
3. $\dfrac{P(B \mid A)\,P(B)}{P(A)}$
4. $\dfrac{P(A)\,P(B)}{P(B \mid A)}$
5. $P(B \mid A)\,P(A)$

**Correct:** 2

**Solution:**
**Step:** Bayes' theorem comes from writing the overlap two ways: $P(A \cap B) = P(B \mid A)P(A)$ and $P(A \cap B) = P(A \mid B)P(B)$.
**Step:** Setting them equal and dividing by $P(B)$ gives $P(A \mid B) = \dfrac{P(B \mid A)P(A)}{P(B)}$, which is option 2.
**Step:** Option 5 is only the numerator, which equals $P(A \cap B)$ and not a conditional probability. Option 1 starts from the posterior itself, so it is circular.

---

:: id=bayes-two-events-07 kp=bayes-two-events d=2 section=bayes-two-events-sec1
? For two events, $P(A) = 0.2$, $P(B) = 0.5$ and $P(B \mid A) = 0.9$. Which statement about $P(A \mid B)$ is correct?

1. $P(A \mid B) = 0.9$, since it equals $P(B \mid A)$
2. $P(A \mid B) = 0.36$, which is larger than $P(A)$
3. $P(A \mid B) = 0.36$, which is smaller than $P(A)$
4. $P(A \mid B) = 0.09$, which is smaller than $P(A)$
5. $P(A \mid B) = 0.2$, since $A$ and $B$ are independent

**Correct:** 2

**Solution:**
**Step:** Recall Bayes' theorem, which turns a conditional probability around:
$$P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)}.$$
**Step:** The two conditional probabilities are not equal in general, so option 1 is out. We compute $P(A \mid B)$ by Bayes' theorem.
**Step:** $P(A \mid B) = \dfrac{0.9 \times 0.2}{0.5} = \dfrac{0.18}{0.5} = 0.36$.
**Step:** Compare with the prior $0.2$. Since $0.36 > 0.2$, seeing $B$ raises the chance of $A$, which is option 2. The events are not independent, because independence would need $P(A \mid B) = P(A)$.

---

:: id=bayes-two-events-08 kp=bayes-two-events d=2 section=bayes-two-events-sec2
? Sixty percent of the units in a shipment come from line 1. Three percent of line-1 units are defective, and $4\%$ of all units in the shipment are defective. A defective unit is chosen at random. What is the probability it came from line 1?

**Answer:** 0.45

**Solution:**
**Step:** Recall Bayes' theorem for two cases $L$ and $L'$, which turns a conditional probability around:
$$P(L \mid D) = \frac{P(D \mid L)\,P(L)}{P(D)}, \qquad P(D) = P(D \mid L)\,P(L) + P(D \mid L')\,P(L').$$
**Step:** Let $L$ be "from line 1" and $D$ be "defective". We want $P(L \mid D)$. The known conditional is $P(D \mid L) = 0.03$, so this is a Bayes' theorem problem.
**Step:** The prior is $P(L) = 0.6$ and the overall defect rate is $P(D) = 0.04$.
**Step:** Substitute: $P(L \mid D) = \dfrac{0.03 \times 0.6}{0.04} = \dfrac{0.018}{0.04} = 0.45$.
**Step:** Line 1 makes $60\%$ of the units but only $45\%$ of the defective ones, because its defect rate ($3\%$) is below the overall rate ($4\%$).

---

:: id=bayes-two-events-09 kp=bayes-two-events d=2 section=bayes-two-events-sec2
? Thirty percent of VS-100 sensors are shipped to region N. Eight percent of sensors shipped there fail in the field. Overall, $5\%$ of sensors fail in the field. A failed sensor is chosen at random. What is the probability it was shipped to region N?

**Answer:** 0.48

**Solution:**
**Step:** Recall Bayes' theorem for two cases $N$ and $N'$, which turns a conditional probability around:
$$P(N \mid F) = \frac{P(F \mid N)\,P(N)}{P(F)}, \qquad P(F) = P(F \mid N)\,P(N) + P(F \mid N')\,P(N').$$
**Step:** Let $N$ be "shipped to region N" and $F$ be "fails". We want $P(N \mid F)$, and we know $P(F \mid N) = 0.08$. Bayes' theorem reverses it.
**Step:** The prior is $P(N) = 0.3$ and the evidence probability is $P(F) = 0.05$.
**Step:** $P(N \mid F) = \dfrac{0.08 \times 0.3}{0.05} = \dfrac{0.024}{0.05} = 0.48$.
**Step:** Region N is only $30\%$ of the sensors, but its failure rate is well above average, so it supplies $48\%$ of the failures.

---

:: id=bayes-two-events-10 kp=bayes-two-events d=2 section=bayes-two-events-sec2
? One quarter of the circuit boards are rev B. Twelve percent of rev-B boards are returned. Overall, $6\%$ of boards are returned. A returned board is chosen at random. What percentage of such boards are rev B? Give the percentage without the % sign.

**Answer:** 50

**Solution:**
**Step:** Recall Bayes' theorem for two cases $R$ and $R'$, which turns a conditional probability around:
$$P(R \mid T) = \frac{P(T \mid R)\,P(R)}{P(T)}, \qquad P(T) = P(T \mid R)\,P(R) + P(T \mid R')\,P(R').$$
**Step:** Let $R$ be "rev B" and $T$ be "returned". We want $P(R \mid T)$ and are given $P(T \mid R) = 0.12$, so we use Bayes' theorem.
**Step:** The prior is $P(R) = 0.25$ and $P(T) = 0.06$.
**Step:** $P(R \mid T) = \dfrac{0.12 \times 0.25}{0.06} = \dfrac{0.03}{0.06} = 0.5$.
**Step:** As a percentage that is $50\%$. Rev-B boards are returned at twice the overall rate, so they take a $50\%$ share of the returns from a $25\%$ share of the boards.

---

:: id=bayes-two-events-11 kp=bayes-two-events d=2 section=bayes-two-events-sec2
? Forty-five percent of packets travel over link A. Four percent of link-A packets are corrupted, and $3\%$ of all packets are corrupted. A corrupted packet is chosen at random. What is the probability it travelled over link A?

**Answer:** 0.6

**Solution:**
**Step:** Recall Bayes' theorem for two cases $A$ and $A'$, which turns a conditional probability around:
$$P(A \mid C) = \frac{P(C \mid A)\,P(A)}{P(C)}, \qquad P(C) = P(C \mid A)\,P(A) + P(C \mid A')\,P(A').$$
**Step:** Let $A$ be "travels over link A" and $C$ be "corrupted". The given conditional is $P(C \mid A) = 0.04$ and we want $P(A \mid C)$, so we use Bayes' theorem.
**Step:** The prior is $P(A) = 0.45$ and $P(C) = 0.03$.
**Step:** $P(A \mid C) = \dfrac{0.04 \times 0.45}{0.03} = \dfrac{0.018}{0.03} = 0.6$.
**Step:** Link A's corruption rate ($4\%$) is above average ($3\%$), so its share of the corrupted packets ($60\%$) is bigger than its share of the traffic ($45\%$).

---

:: id=bayes-two-events-12 kp=bayes-two-events d=3 section=bayes-two-events-sec2
? The night shift makes $35\%$ of the parts. Six percent of night-shift parts are defective, and $4.8\%$ of all parts are defective. A defective part is chosen at random. What is the probability, to the nearest percent, that it came from the night shift? Give the percentage without the % sign.

**Answer:** 44

**Solution:**
**Step:** Recall Bayes' theorem for two cases $N$ and $N'$, which turns a conditional probability around:
$$P(N \mid D) = \frac{P(D \mid N)\,P(N)}{P(D)}, \qquad P(D) = P(D \mid N)\,P(N) + P(D \mid N')\,P(N').$$
**Step:** Let $N$ be "night shift" and $D$ be "defective". We want $P(N \mid D)$ and know $P(D \mid N) = 0.06$, so we reverse the conditional with Bayes' theorem.
**Step:** The prior is $P(N) = 0.35$ and $P(D) = 0.048$.
**Step:** Substitute:

$$P(N \mid D) = \frac{0.06 \times 0.35}{0.048} = \frac{0.021}{0.048} = 0.4375.$$

**Step:** As a percentage this is $43.75\%$, which rounds to $44\%$.
**Step:** Check: the night shift's defect rate ($6\%$) is above the overall rate ($4.8\%$), so its share of the defective parts should be above $35\%$. It is.

---

:: id=bayes-two-events-13 kp=bayes-two-events d=1 section=bayes-two-events-sec1
? In the formula

$$P(\text{sensor is faulty} \mid \text{alarm}) = \frac{P(\text{alarm} \mid \text{faulty})\,P(\text{faulty})}{P(\text{alarm})},$$

which quantity is the **prior**?

1. $P(\text{sensor is faulty} \mid \text{alarm})$
2. $P(\text{alarm} \mid \text{faulty})$
3. $P(\text{faulty})$
4. $P(\text{alarm})$
5. The numerator

**Correct:** 3

**Solution:**
**Step:** Recall the vocabulary of Bayes' theorem. The **prior** $P(H)$ is the probability of the hypothesis before seeing evidence $E$, the **likelihood** is $P(E \mid H)$, and the **posterior** is
$$P(H \mid E) = \frac{P(E \mid H)\,P(H)}{P(E)}.$$
**Step:** The prior is the probability of the hypothesis before we see any evidence. Here the hypothesis is "the sensor is faulty", so the prior is $P(\text{faulty})$.
**Step:** The other quantities have different names: $P(\text{alarm} \mid \text{faulty})$ is the likelihood (how often the evidence appears when the hypothesis is true), and the left-hand side $P(\text{faulty} \mid \text{alarm})$ is the posterior.
**Step:** So the answer is option 3.

---

:: id=bayes-two-events-14 kp=bayes-two-events d=1 section=bayes-two-events-sec3
? Bin 1 holds $3$ red and $1$ blue chip. Bin 2 holds $1$ red and $3$ blue chips. A bin is chosen at random and one chip is drawn from it. The chip is red. What is the probability it came from bin 1? Give an exact fraction.

**Answer:** \frac{3}{4}

**Solution:**
**Step:** Recall Bayes' theorem for two cases $B_1$ and $B_2$:
$$P(B_1 \mid R) = \frac{P(R \mid B_1)\,P(B_1)}{P(R \mid B_1)\,P(B_1) + P(R \mid B_2)\,P(B_2)}.$$
**Step:** Let $B_1$ be "bin 1" and $R$ be "red". The bin is chosen at random, so $P(B_1) = P(B_2) = \tfrac12$. We are not given $P(R)$, so we build it with total probability.
**Step:** $P(R \mid B_1) = \tfrac34$ and $P(R \mid B_2) = \tfrac14$.
**Step:** The denominator is $P(R) = \tfrac34 \cdot \tfrac12 + \tfrac14 \cdot \tfrac12 = \tfrac38 + \tfrac18 = \tfrac12$.
**Step:** Bayes' theorem gives

$$P(B_1 \mid R) = \frac{\tfrac34 \cdot \tfrac12}{\tfrac12} = \frac{3/8}{1/2} = \frac34.$$

---

:: id=bayes-two-events-15 kp=bayes-two-events d=1 section=bayes-two-events-sec3
? Tray 1 holds $2$ working and $2$ faulty chips. Tray 2 holds $3$ working and $1$ faulty chip. A tray is chosen at random and a chip is drawn from it. The chip is faulty. What is the probability it came from tray 1? Give an exact fraction.

**Answer:** \frac{2}{3}

**Solution:**
**Step:** Recall Bayes' theorem for two cases $T_1$ and $T_2$:
$$P(T_1 \mid F) = \frac{P(F \mid T_1)\,P(T_1)}{P(F \mid T_1)\,P(T_1) + P(F \mid T_2)\,P(T_2)}.$$
**Step:** Each tray is chosen with probability $\tfrac12$. Let $F$ be "faulty". Then $P(F \mid T_1) = \tfrac24 = \tfrac12$ and $P(F \mid T_2) = \tfrac14$.
**Step:** The numerator is the path through tray 1: $\tfrac12 \cdot \tfrac12 = \tfrac14$. The path through tray 2 is $\tfrac14 \cdot \tfrac12 = \tfrac18$.
**Step:** The denominator adds both paths: $P(F) = \tfrac14 + \tfrac18 = \tfrac38$.
**Step:** So $P(T_1 \mid F) = \dfrac{1/4}{3/8} = \dfrac14 \cdot \dfrac83 = \dfrac23$.

---

:: id=bayes-two-events-16 kp=bayes-two-events d=1 section=bayes-two-events-sec3
? Bin 1 holds $1$ white and $4$ black balls. Bin 2 holds $3$ white and $2$ black balls. A bin is chosen at random and one ball is drawn from it. The ball is white. What is the probability it came from bin 2? Give an exact fraction.

**Answer:** \frac{3}{4}

**Solution:**
**Step:** Recall Bayes' theorem for two cases $B_1$ and $B_2$:
$$P(B_2 \mid W) = \frac{P(W \mid B_2)\,P(B_2)}{P(W \mid B_1)\,P(B_1) + P(W \mid B_2)\,P(B_2)}.$$
**Step:** The bins are equally likely, so each has prior $\tfrac12$. For a white ball, $P(W \mid B_2) = \tfrac35$ and $P(W \mid B_1) = \tfrac15$.
**Step:** The path through bin 2 has probability $\tfrac35 \cdot \tfrac12 = \tfrac{3}{10}$, and the path through bin 1 has probability $\tfrac15 \cdot \tfrac12 = \tfrac{1}{10}$.
**Step:** The total chance of white is $\tfrac{3}{10} + \tfrac{1}{10} = \tfrac{4}{10}$, so $P(B_2 \mid W) = \dfrac{3/10}{4/10} = \dfrac34$.

---

:: id=bayes-two-events-17 kp=bayes-two-events d=2 section=bayes-two-events-sec4
? The day shift makes $30\%$ of the parts and the night shift makes the rest. Twenty percent of day-shift parts and $5\%$ of night-shift parts are rejected. A rejected part is chosen at random. What is the probability it is from the day shift? Give your answer to 4 decimal places.

**Answer:** 0.6316
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall Bayes' theorem for two cases $D$ and $D'$, which turns a conditional probability around:
$$P(D \mid J) = \frac{P(J \mid D)\,P(D)}{P(J)}, \qquad P(J) = P(J \mid D)\,P(D) + P(J \mid D')\,P(D').$$
**Step:** Let $D$ be "day shift" and $J$ be "rejected". The night shift makes the rest, so $P(D) = 0.3$ and $P(D') = 0.7$. The rejection rates are $P(J \mid D) = 0.2$ and $P(J \mid D') = 0.05$.
**Step:** The paths into "rejected" are $0.2 \times 0.3 = 0.06$ (day) and $0.05 \times 0.7 = 0.035$ (night), so $P(J) = 0.095$.
**Step:** $P(D \mid J) = \dfrac{0.06}{0.095} \approx 0.6316$.

---

:: id=bayes-two-events-18 kp=bayes-two-events d=2 section=bayes-two-events-sec4
? Plant X makes $25\%$ of the chips and plant Y makes the rest. Eight percent of plant-X chips and $2\%$ of plant-Y chips are defective. A defective chip is chosen at random. What is the probability it came from plant X? Give your answer to 4 decimal places.

**Answer:** 0.5714
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall Bayes' theorem for two cases $X$ and $X'$, which turns a conditional probability around:
$$P(X \mid D) = \frac{P(D \mid X)\,P(X)}{P(D)}, \qquad P(D) = P(D \mid X)\,P(X) + P(D \mid X')\,P(X').$$
**Step:** Let $X$ be "from plant X". Then $P(X) = 0.25$, $P(X') = 0.75$, $P(D \mid X) = 0.08$ and $P(D \mid X') = 0.02$. We want $P(X \mid D)$.
**Step:** The defective chips from X make up $0.08 \times 0.25 = 0.02$ of the total. The defective chips from Y make up $0.02 \times 0.75 = 0.015$.
**Step:** So $P(D) = 0.02 + 0.015 = 0.035$.
**Step:** $P(X \mid D) = \dfrac{0.02}{0.035} = \dfrac47 \approx 0.5714$.

---

:: id=bayes-two-events-19 kp=bayes-two-events d=2 section=bayes-two-events-sec4
? Thirty percent of web sessions come from mobile devices. Five percent of mobile sessions time out, and $2\%$ of the other sessions time out. A session that timed out is chosen at random. What is the probability it was a mobile session? Give your answer to 4 decimal places.

**Answer:** 0.5172
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall Bayes' theorem for two cases $M$ and $M'$, which turns a conditional probability around:
$$P(M \mid O) = \frac{P(O \mid M)\,P(M)}{P(O)}, \qquad P(O) = P(O \mid M)\,P(M) + P(O \mid M')\,P(M').$$
**Step:** Let $M$ be "mobile" and $O$ be "times out". Then $P(M) = 0.3$, $P(M') = 0.7$, $P(O \mid M) = 0.05$ and $P(O \mid M') = 0.02$.
**Step:** The mobile path to a time-out has probability $0.05 \times 0.3 = 0.015$, and the other path has probability $0.02 \times 0.7 = 0.014$.
**Step:** Their sum is $P(O) = 0.029$.
**Step:** $P(M \mid O) = \dfrac{0.015}{0.029} \approx 0.5172$.

---

:: id=bayes-two-events-20 kp=bayes-two-events d=3 section=bayes-two-events-sec3
? A die is rolled. On a $1$ or $2$ bin 1 is used, and otherwise bin 2 is used. Bin 1 holds $3$ red and $2$ blue marbles, and bin 2 holds $1$ red and $3$ blue marbles. One marble is drawn from the chosen bin and it is red. What is the probability it came from bin 1? Give an exact fraction.

**Answer:** \frac{6}{11}

**Solution:**
**Step:** Recall Bayes' theorem for two cases $B_1$ and $B_2$:
$$P(B_1 \mid E) = \frac{P(E \mid B_1)\,P(B_1)}{P(E \mid B_1)\,P(B_1) + P(E \mid B_2)\,P(B_2)}.$$
**Step:** The bins are not equally likely this time. A roll of $1$ or $2$ has probability $\tfrac13$, so $P(B_1) = \tfrac13$ and $P(B_2) = \tfrac23$.
**Step:** The likelihoods are $P(R \mid B_1) = \tfrac35$ and $P(R \mid B_2) = \tfrac14$.
**Step:** The two paths to red have probabilities $\tfrac35 \cdot \tfrac13 = \tfrac15$ and $\tfrac14 \cdot \tfrac23 = \tfrac16$, so $P(R) = \tfrac15 + \tfrac16 = \tfrac{11}{30}$.
**Step:** $P(B_1 \mid R) = \dfrac{1/5}{11/30} = \dfrac15 \cdot \dfrac{30}{11} = \dfrac{6}{11}$.
**Step:** Check: bin 1 is half as likely to be chosen, but it has much more red, so a posterior a little over $\tfrac12$ makes sense.

---

:: id=bayes-two-events-21 kp=bayes-two-events d=1 section=bayes-two-events-sec4
? A test detects $90\%$ of defective units and falsely flags $5\%$ of good units. Ten percent of units are defective. A unit is flagged. What is the probability it is defective? Give an exact fraction.

**Answer:** \frac{2}{3}

**Solution:**
**Step:** Recall Bayes' theorem for two cases $D$ and $D'$, which turns a conditional probability around:
$$P(D \mid T) = \frac{P(T \mid D)\,P(D)}{P(T)}, \qquad P(T) = P(T \mid D)\,P(D) + P(T \mid D')\,P(D').$$
**Step:** Let $D$ be "defective" and $T$ be "flagged". Then $P(D) = 0.1$, $P(D') = 0.9$, $P(T \mid D) = 0.9$ and $P(T \mid D') = 0.05$. We want $P(D \mid T)$.
**Step:** The flagged units that are defective have probability $0.9 \times 0.1 = 0.09$. The flagged units that are good have probability $0.05 \times 0.9 = 0.045$.
**Step:** So $P(T) = 0.09 + 0.045 = 0.135$.
**Step:** $P(D \mid T) = \dfrac{0.09}{0.135} = \dfrac23$.

---

:: id=bayes-two-events-22 kp=bayes-two-events d=2 section=bayes-two-events-sec4
? A test flags $95\%$ of defective units and falsely flags $4\%$ of good units. Two percent of units are defective. A unit is flagged. What is the probability it is defective? Give your answer to 2 decimal places.

**Answer:** 0.33
**Tolerance:** 0.005

**Solution:**
**Step:** Recall Bayes' theorem for two cases $D$ and $D'$, which turns a conditional probability around:
$$P(D \mid T) = \frac{P(T \mid D)\,P(D)}{P(T)}, \qquad P(T) = P(T \mid D)\,P(D) + P(T \mid D')\,P(D').$$
**Step:** Let $D$ be defective and $T$ flagged. Then $P(D) = 0.02$, $P(D') = 0.98$, $P(T \mid D) = 0.95$, $P(T \mid D') = 0.04$.
**Step:** The true-positive path is $0.95 \times 0.02 = 0.019$, and the false-positive path is $0.04 \times 0.98 = 0.0392$. These add to $P(T) = 0.0582$.
**Step:** $P(D \mid T) = \dfrac{0.019}{0.0582} \approx 0.3265$, which is $0.33$ to 2 decimal places.
**Step:** Even with a good test, only about one flagged unit in three is truly defective, because defects are rare.

---

:: id=bayes-two-events-23 kp=bayes-two-events d=2 section=bayes-two-events-sec4
? A test detects $80\%$ of defective units and falsely flags $10\%$ of good units. Twenty percent of units are defective. A unit is flagged. What is the probability it is **not** defective? Give an exact fraction.

**Answer:** \frac{1}{3}

**Solution:**
**Step:** Recall Bayes' theorem for the case $D'$ given evidence $T$:
$$P(D' \mid T) = \frac{P(T \mid D')\,P(D')}{P(T \mid D)\,P(D) + P(T \mid D')\,P(D')}.$$
**Step:** Let $D$ be defective and $T$ flagged. We want $P(D' \mid T)$, so the numerator is the false-positive path.
**Step:** The false-positive path is $P(T \mid D')P(D') = 0.1 \times 0.8 = 0.08$. The true-positive path is $P(T \mid D)P(D) = 0.8 \times 0.2 = 0.16$.
**Step:** So $P(T) = 0.16 + 0.08 = 0.24$.
**Step:** $P(D' \mid T) = \dfrac{0.08}{0.24} = \dfrac13$. The two posteriors $\tfrac13$ and $\tfrac23$ add to $1$, as they must.

---

:: id=bayes-two-events-24 kp=bayes-two-events d=4 section=bayes-two-events-sec4
? A test detects $90\%$ of defective units and falsely flags $4\%$ of good units. Ten percent of units are defective. A unit is **not** flagged. What is the probability it is defective? Give your answer to 4 decimal places.

**Answer:** 0.0114
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall Bayes' theorem, with the evidence now a negative result $T'$:
$$P(D \mid T') = \frac{P(T' \mid D)\,P(D)}{P(T' \mid D)\,P(D) + P(T' \mid D')\,P(D')}.$$
**Step:** The evidence is now a *negative* result. Let $D$ be defective and $T'$ be "not flagged". The likelihoods of a negative are the complements of the flagging rates.
**Step:** A defective unit goes unflagged with probability $P(T' \mid D) = 1 - 0.9 = 0.1$. A good unit goes unflagged with probability $P(T' \mid D') = 1 - 0.04 = 0.96$.
**Step:** The paths into "not flagged" are $0.1 \times 0.1 = 0.01$ (a missed defect) and $0.96 \times 0.9 = 0.864$, so $P(T') = 0.874$.
**Step:** $P(D \mid T') = \dfrac{0.01}{0.874} \approx 0.01144$, which is $0.0114$.
**Step:** The prior was $0.1$. A negative result lowers it by almost a factor of ten, which is what a negative result should do.

---

:: id=bayes-two-events-25 kp=bayes-two-events d=3 section=bayes-two-events-sec4
? A monitor raises an alarm for $92\%$ of faulty units and for $3\%$ of working units. Three percent of the units are faulty. An alarm sounds. What is the probability the unit is faulty? Give your answer to 4 decimal places.

**Answer:** 0.4868
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall Bayes' theorem for two cases $F$ and $F'$, which turns a conditional probability around:
$$P(F \mid A) = \frac{P(A \mid F)\,P(F)}{P(A)}, \qquad P(A) = P(A \mid F)\,P(F) + P(A \mid F')\,P(F').$$
**Step:** Let $F$ be faulty and $A$ be "alarm". The rates given are $P(A \mid F) = 0.92$ and $P(A \mid F') = 0.03$, and the prior is $P(F) = 0.03$, so $P(F') = 0.97$.
**Step:** The true-alarm path is $0.92 \times 0.03 = 0.0276$. The false-alarm path is $0.03 \times 0.97 = 0.0291$.
**Step:** The alarm probability is $P(A) = 0.0276 + 0.0291 = 0.0567$.
**Step:** $P(F \mid A) = \dfrac{0.0276}{0.0567} \approx 0.4868$.
**Step:** The false alarm rate and the fault rate are both $3\%$, so the two paths are nearly equal in size, and the posterior is close to $\tfrac12$.

---

:: id=bayes-two-events-26 kp=bayes-two-events d=4 section=bayes-two-events-sec4
? A test detects $90\%$ of defective units and falsely flags $4\%$ of good units. Ten percent of units are defective. A unit is **not** flagged. What is the probability it is good (not defective)? Give your answer to 4 decimal places.

**Answer:** 0.9886
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall Bayes' theorem, with the evidence a negative result $T'$:
$$P(D' \mid T') = \frac{P(T' \mid D')\,P(D')}{P(T' \mid D)\,P(D) + P(T' \mid D')\,P(D')}.$$
**Step:** A not-flagged result has likelihoods $P(T' \mid D) = 0.1$ and $P(T' \mid D') = 0.96$. We want the posterior for the *good* case, $P(D' \mid T')$.
**Step:** The good-and-unflagged path is $0.96 \times 0.9 = 0.864$. The defective-and-unflagged path is $0.1 \times 0.1 = 0.01$.
**Step:** $P(T') = 0.864 + 0.01 = 0.874$.
**Step:** $P(D' \mid T') = \dfrac{0.864}{0.874} \approx 0.9886$.
**Step:** Check: this should equal $1 - P(D \mid T') = 1 - 0.0114 = 0.9886$, because the unit is either defective or good.

---

:: id=bayes-two-events-27 kp=bayes-two-events d=4 section=bayes-two-events-sec4
? A screening test finds $99\%$ of defective units and falsely flags $2\%$ of good units. Only $0.5\%$ of units are defective. A unit is flagged. What is the probability, to the nearest percent, that it is defective? Give the percentage without the % sign.

**Answer:** 20

**Solution:**
**Step:** Recall Bayes' theorem for two cases $D$ and $D'$, which turns a conditional probability around:
$$P(D \mid T) = \frac{P(T \mid D)\,P(D)}{P(T \mid D)\,P(D) + P(T \mid D')\,P(D')}.$$
**Step:** Let $D$ be defective and $T$ flagged. The prior is tiny: $P(D) = 0.005$ and $P(D') = 0.995$.
**Step:** The true-positive path is $0.99 \times 0.005 = 0.00495$. The false-positive path is $0.02 \times 0.995 = 0.0199$.
**Step:** $P(T) = 0.00495 + 0.0199 = 0.02485$.
**Step:** $P(D \mid T) = \dfrac{0.00495}{0.02485} \approx 0.199$, which is $20\%$ to the nearest percent.
**Step:** Although the test finds $99\%$ of defects, only about one flagged unit in five is truly defective. When the condition is rare, the many good units generate far more false positives than the few defective ones generate true positives.

---

:: id=bayes-two-events-28 kp=bayes-two-events d=2 section=bayes-two-events-sec4
? A test flags $90\%$ of defective units and falsely flags $5\%$ of good units. Ten percent of units are defective. The tree shows one unit. Fill in the missing branch and the path probabilities.

**Tree:** \text{Unit}
- 0.1 => \text{D}
  - 0.9 => \blank{0.09}
  - 0.1 => 0.01
- \blank{0.9} => \text{good}
  - 0.05 => \blank{0.045}
  - 0.95 => 0.855

**Solution:**
**Step:** Recall that the branches leaving one node of a probability tree add to $1$, and Bayes' theorem read off the tree:
$$P(H \mid E) = \frac{P(H)\,P(E \mid H)}{P(H)\,P(E \mid H) + P(H')\,P(E \mid H')}.$$
**Step:** The two first branches are a split of all units, so they add to $1$: the good branch is $1 - 0.1 = 0.9$.
**Step:** A path's probability is the product of its branches. Defective and flagged: $0.1 \times 0.9 = 0.09$. Good and flagged: $0.9 \times 0.05 = 0.045$.
**Step:** The flagged probability adds the two flagged paths: $P(T) = 0.09 + 0.045 = 0.135$. This is the denominator of Bayes' theorem.
**Step:** The posterior is the defective flagged path over that total: $P(D \mid T) = \dfrac{0.09}{0.135} = \dfrac23$.

---

:: id=bayes-two-events-29 kp=bayes-two-events d=4 section=bayes-two-events-sec4
? A test detects $90\%$ of defective units and falsely flags $5\%$ of good units. Ten percent of units are defective. A unit is tested twice with the same test. The two results are independent for a given unit, and both are positive. What is the probability the unit is defective? Give your answer to 4 decimal places.

**Answer:** 0.9730
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall Bayes' theorem, and that the posterior after one piece of evidence becomes the prior for the next:
$$P(D \mid T) = \frac{P(T \mid D)\,P(D)}{P(T \mid D)\,P(D) + P(T \mid D')\,P(D')}.$$
**Step:** After the first positive, the posterior becomes the new prior. The first update is $P(D \mid T) = \dfrac{0.9 \times 0.1}{0.9 \times 0.1 + 0.05 \times 0.9} = \dfrac{0.09}{0.135} = \dfrac23$.
**Step:** For the second positive the prior for "defective" is $\tfrac23$ and for "good" is $\tfrac13$. The same likelihoods apply, $0.9$ and $0.05$.
**Step:** The defective path is $0.9 \times \tfrac23 = 0.6$. The good path is $0.05 \times \tfrac13 \approx 0.016667$.
**Step:** $P(D \mid \text{both}) = \dfrac{0.6}{0.6 + 0.016667} = \dfrac{36}{37} \approx 0.9730$.
**Step:** Check by doing it in one go: $\dfrac{0.9^2 \cdot 0.1}{0.9^2 \cdot 0.1 + 0.05^2 \cdot 0.9} = \dfrac{0.081}{0.08325} \approx 0.9730$, the same answer.

---

:: id=bayes-two-events-30 kp=bayes-two-events d=4 section=bayes-two-events-sec4
? A test has $P(\text{positive} \mid \text{defective}) = 0.95$ and $P(\text{positive} \mid \text{good}) = 0.05$. A unit that tests positive is defective with probability $0.5$. What fraction of all units are defective?

**Answer:** 0.05

**Solution:**
**Step:** Recall Bayes' theorem for two cases $D$ and $D'$:
$$P(D \mid +) = \frac{P(+ \mid D)\,P(D)}{P(+ \mid D)\,P(D) + P(+ \mid D')\,P(D')}.$$
**Step:** Let $p$ be the fraction of defective units, so $P(D) = p$ and $P(D') = 1 - p$. Bayes' theorem for a positive result says

$$0.5 = \frac{0.95\,p}{0.95\,p + 0.05\,(1 - p)}.$$

**Step:** Clear the fraction by multiplying both sides by the denominator: $0.5\,(0.95p + 0.05 - 0.05p) = 0.95p$.
**Step:** The bracket simplifies to $0.9p + 0.05$, so the left side is $0.45p + 0.025$. Then $0.45p + 0.025 = 0.95p$.
**Step:** Collect the $p$ terms: $0.025 = 0.5p$, so $p = 0.05$.
**Step:** Check: with $p = 0.05$ the defective path is $0.0475$ and the good path is $0.95 \times 0.05 = 0.0475$. They are equal, so the posterior is $0.5$.

---

:: id=bayes-two-events-31 kp=bayes-two-events d=3 section=bayes-two-events-sec4
? A test has $P(\text{positive} \mid \text{defective}) = 0.9$ and $P(\text{positive} \mid \text{good}) = 0.1$. Which statements are true?

I. If $P(\text{defective}) = 0.5$, then $P(\text{defective} \mid \text{positive}) = 0.9$.

II. If $P(\text{defective}) = 0.1$, then $P(\text{defective} \mid \text{positive}) = 0.5$.

III. The posterior $P(\text{defective} \mid \text{positive})$ does not depend on $P(\text{defective})$.

1. I only
2. II only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall Bayes' theorem for two cases $D$ and $D'$, with positive evidence $+$:
$$P(D \mid +) = \frac{P(+ \mid D)\,P(D)}{P(+ \mid D)\,P(D) + P(+ \mid D')\,P(D')}.$$
**Step:** Statement I. With prior $0.5$ the paths are $0.9 \times 0.5 = 0.45$ and $0.1 \times 0.5 = 0.05$, so $P(D \mid +) = \dfrac{0.45}{0.5} = 0.9$. True.
**Step:** Statement II. With prior $0.1$ the paths are $0.9 \times 0.1 = 0.09$ and $0.1 \times 0.9 = 0.09$. They are equal, so $P(D \mid +) = 0.5$. True.
**Step:** Statement III. Statements I and II use the same test but give different posteriors ($0.9$ and $0.5$), so the posterior does depend on the prior. False.
**Step:** I and II are true and III is false, which is option 3.

---

:: id=bayes-two-events-32 kp=bayes-two-events d=4 section=bayes-two-events-sec4
? A test finds $99\%$ of defective units and falsely flags $1\%$ of good units. One unit in a thousand is defective. A unit is flagged. What is the probability it is defective? Give your answer to 4 decimal places.

**Answer:** 0.0902
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall Bayes' theorem for two cases $D$ and $D'$, which turns a conditional probability around:
$$P(D \mid T) = \frac{P(T \mid D)\,P(D)}{P(T \mid D)\,P(D) + P(T \mid D')\,P(D')}.$$
**Step:** Let $D$ be defective and $T$ flagged: $P(D) = 0.001$, $P(D') = 0.999$, $P(T \mid D) = 0.99$, $P(T \mid D') = 0.01$.
**Step:** The true-positive path is $0.99 \times 0.001 = 0.00099$. The false-positive path is $0.01 \times 0.999 = 0.00999$.
**Step:** $P(T) = 0.00099 + 0.00999 = 0.01098$.
**Step:** $P(D \mid T) = \dfrac{0.00099}{0.01098} \approx 0.0902$.
**Step:** A test that is wrong only $1\%$ of the time still leaves a flagged unit with a $9\%$ chance of being defective. The prior is so small that false positives from the huge good group dominate, about ten for every true positive.

---

:: id=bayes-two-events-33 kp=bayes-two-events d=2 section=bayes-two-events-sec1
? Match the names: in $P(\text{has disease} \mid \text{65+}) = P(\text{has disease}) \cdot \dfrac{P(\text{65+} \mid \text{has disease})}{P(\text{65+})}$, which of the following is the **posterior**?

1. $P(\text{has disease})$
2. $P(\text{65+} \mid \text{has disease})$
3. $P(\text{65+})$
4. $P(\text{has disease} \mid \text{65+})$
5. The ratio $\dfrac{P(\text{65+} \mid \text{has disease})}{P(\text{65+})}$

**Correct:** 4

**Solution:**
**Step:** Recall the vocabulary of Bayes' theorem. The **prior** $P(H)$ is the probability of the hypothesis before the evidence $E$, and the **posterior** is its probability after:
$$P(H \mid E) = \frac{P(E \mid H)\,P(H)}{P(E)}.$$
**Step:** The posterior is the probability of the hypothesis *after* the evidence is taken into account. The hypothesis is "has disease" and the evidence is "65+".
**Step:** So the posterior is $P(\text{has disease} \mid \text{65+})$, the quantity on the left-hand side. It is option 4.
**Step:** For comparison: option 1 is the prior, option 2 is the likelihood, and option 5 is the factor that turns the prior into the posterior.

---

:: id=bayes-two-events-34 kp=bayes-two-events d=3 section=bayes-two-events-sec4
? A lot has $2000$ sensors. Of these, $100$ are defective. The test flags $90$ of the defective sensors and also flags $76$ of the good sensors. A sensor is flagged. What is the probability it is defective? Give your answer to 4 decimal places.

**Answer:** 0.5422
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall conditional probability for counts of equally likely outcomes, which is Bayes' theorem in counting form:
$$P(H \mid E) = \frac{n(H \cap E)}{n(E)}.$$
**Step:** With counts we can read the answer straight off. The flagged sensors are the ones that matter, so the new sample space is the flagged group.
**Step:** The flagged group has $90 + 76 = 166$ sensors, of which $90$ are defective.
**Step:** So $P(D \mid T) = \dfrac{90}{166} \approx 0.5422$.
**Step:** This is the same as Bayes' theorem: $\dfrac{0.9 \times 0.05}{0.9 \times 0.05 + 0.04 \times 0.95}$ where $0.9 = \tfrac{90}{100}$, $0.05 = \tfrac{100}{2000}$ and $0.04 = \tfrac{76}{1900}$. Counting just skips the division by $2000$.

---

:: id=bayes-two-events-35 kp=bayes-two-events d=3 section=bayes-two-events-sec4
? Machine A makes $55\%$ of the parts and machine B makes $45\%$. Two percent of A's parts and $3\%$ of B's parts are defective. A defective part is chosen at random. What is the probability it came from machine B? Give your answer to 4 decimal places.

**Answer:** 0.5510
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall Bayes' theorem, with the denominator from the law of total probability:
$$P(B \mid D) = \frac{P(D \mid B)\,P(B)}{P(D)}, \qquad P(D) = P(D \mid A)\,P(A) + P(D \mid B)\,P(B).$$
**Step:** Let $B$ be "from machine B" and $D$ be "defective". We want $P(B \mid D)$, so we need $P(D)$ from total probability.
**Step:** The path through A is $0.02 \times 0.55 = 0.011$. The path through B is $0.03 \times 0.45 = 0.0135$.
**Step:** $P(D) = 0.011 + 0.0135 = 0.0245$.
**Step:** $P(B \mid D) = \dfrac{0.0135}{0.0245} = \dfrac{27}{49} \approx 0.5510$.
**Step:** Machine B makes fewer parts but has the higher defect rate, so it is responsible for the larger share of the defects.

---

:: id=bayes-two-events-36 kp=bayes-two-events d=5 section=bayes-two-events-sec4
? Before a lot is shipped, a unit is tested by two different tests. Test 1 flags $90\%$ of defective units and $5\%$ of good ones. Test 2 flags $80\%$ of defective units and $10\%$ of good ones. Two percent of units are defective. For a given unit the two tests are independent. A unit is flagged by **both** tests. What is the probability it is defective? Give your answer to 4 decimal places.

**Answer:** 0.7461
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall Bayes' theorem, and that for independent tests the likelihood of two positives is a product:
$$P(D \mid T_1 \cap T_2) = \frac{P(T_1 \mid D)\,P(T_2 \mid D)\,P(D)}{P(T_1 \mid D)\,P(T_2 \mid D)\,P(D) + P(T_1 \mid D')\,P(T_2 \mid D')\,P(D')}.$$
**Step:** Let $D$ be defective. A unit flagged by both tests has two pieces of evidence. Because the tests are independent given the unit's true state, the likelihood of "both flag" is the product of the individual likelihoods.
**Step:** For a defective unit it is $0.9 \times 0.8 = 0.72$. For a good unit it is $0.05 \times 0.1 = 0.005$.
**Step:** The defective path is $0.72 \times 0.02 = 0.0144$ and the good path is $0.005 \times 0.98 = 0.0049$.
**Step:** $P(\text{both}) = 0.0144 + 0.0049 = 0.0193$.
**Step:** $P(D \mid \text{both}) = \dfrac{0.0144}{0.0193} \approx 0.7461$.
**Step:** Check: each test alone would leave a much smaller posterior (a flag from test 1 alone gives about $0.269$). Two independent flags multiply the evidence, so the chance climbs to about $75\%$.
