:: id=trinomial-01 kp=trinomial d=1 section=trinomial-sec1
? $X \sim \mathrm{Trinomial}\big(6, (0.3, 0.5, 0.2)\big)$. Find $P(X_1 = 2, X_2 = 3, X_3 = 1)$.

**Answer:** 0.135
**Tolerance:** 0.0001

**Solution:**
**Step:** The trinomial pmf is
$$P(X_1 = x_1, X_2 = x_2, X_3 = x_3) = \frac{n!}{x_1!\,x_2!\,x_3!}\,p_1^{x_1}p_2^{x_2}p_3^{x_3},$$
where $n$ is the number of trials, $x_i$ the number of trials giving outcome $i$ and $p_i$ its probability. Here $n = 6$, the counts are $(2, 3, 1)$ and $p = (0.3, 0.5, 0.2)$. The counts add to $6$, as they must.

**Step:** The coefficient counts the orders: $\dfrac{6!}{2!\,3!\,1!} = \dfrac{720}{12} = 60$.

**Step:** The probability of one order is $(0.3)^2(0.5)^3(0.2)^1 = 0.09 \times 0.125 \times 0.2 = 0.00225$.

**Step:** Multiply: $60 \times 0.00225 = 0.135$.

---

:: id=trinomial-02 kp=trinomial d=1 section=trinomial-sec1
? $X \sim \mathrm{Trinomial}\big(5, (0.6, 0.3, 0.1)\big)$. Find $P(X_1 = 2, X_2 = 2, X_3 = 1)$.

**Answer:** 0.0972
**Tolerance:** 0.0001

**Solution:**
**Step:** Recall the trinomial pmf, $\dfrac{n!}{x_1!\,x_2!\,x_3!}p_1^{x_1}p_2^{x_2}p_3^{x_3}$. Here $n = 5$ and the counts $2 + 2 + 1 = 5$ add to $n$, so the pmf applies directly.

**Step:** The number of orders is $\dfrac{5!}{2!\,2!\,1!} = \dfrac{120}{4} = 30$.

**Step:** The probability of one order is $(0.6)^2(0.3)^2(0.1)^1 = 0.36 \times 0.09 \times 0.1 = 0.00324$.

**Step:** So the probability is $30 \times 0.00324 = 0.0972$.

---

:: id=trinomial-03 kp=trinomial d=2 section=trinomial-sec1
? $X \sim \mathrm{Trinomial}\big(7, (0.3, 0.5, p_3)\big)$. Find $P(X_1 = 2, X_2 = 4)$. Round to $4$ decimal places.

**Answer:** 0.1181
**Tolerance:** 0.0001

**Solution:**
**Step:** The pmf needs all three probabilities and all three counts, and we are missing one of each. The probabilities add to $1$, so $p_3 = 1 - 0.3 - 0.5 = 0.2$.

**Step:** The counts add to $n = 7$, so $x_3 = 7 - 2 - 4 = 1$. So we want $P(X_1 = 2, X_2 = 4, X_3 = 1)$.

**Step:** The coefficient is $\dfrac{7!}{2!\,4!\,1!} = 105$, and the probability of one order is $(0.3)^2(0.5)^4(0.2)^1 = 0.09 \times 0.0625 \times 0.2 = 0.001125$.

**Step:** The answer is $105 \times 0.001125 = 0.118125 \approx 0.1181$.

---

:: id=trinomial-04 kp=trinomial d=2 section=trinomial-sec1
? $X \sim \mathrm{Trinomial}\big(5, (0.25, 0.35, p_3)\big)$. Find $P(X_1 = 1, X_2 = 2)$.

**Answer:** 0.147
**Tolerance:** 0.0001

**Solution:**
**Step:** Recall $P(X_1 = x_1, X_2 = x_2, X_3 = x_3) = \dfrac{n!}{x_1!\,x_2!\,x_3!}p_1^{x_1}p_2^{x_2}p_3^{x_3}$. Both the third probability and the third count are missing, and both come from "the total is fixed".

**Step:** $p_3 = 1 - 0.25 - 0.35 = 0.4$ and $x_3 = 5 - 1 - 2 = 2$.

**Step:** The coefficient is $\dfrac{5!}{1!\,2!\,2!} = 30$, and the probability of one order is $(0.25)(0.35)^2(0.4)^2 = 0.25 \times 0.1225 \times 0.16 = 0.0049$.

**Step:** So the probability is $30 \times 0.0049 = 0.147$.

---

:: id=trinomial-05 kp=trinomial d=2 section=trinomial-sec1
? $X \sim \mathrm{Trinomial}\big(9, (0.2, 0.3, 0.5)\big)$. Find $P(X_1 = 3, X_3 = 4)$. Round to $4$ decimal places.

**Answer:** 0.0567
**Tolerance:** 0.0001

**Solution:**
**Step:** The trinomial pmf uses all three counts. The question names only $X_1$ and $X_3$, so the count for outcome $2$ is what is left: $x_2 = 9 - 3 - 4 = 2$. We want $P(X_1 = 3, X_2 = 2, X_3 = 4)$.

**Step:** The coefficient is $\dfrac{9!}{3!\,2!\,4!} = \dfrac{362880}{6 \cdot 2 \cdot 24} = 1260$.

**Step:** The probability of one order is $(0.2)^3(0.3)^2(0.5)^4 = 0.008 \times 0.09 \times 0.0625 = 0.000045$.

**Step:** The answer is $1260 \times 0.000045 = 0.0567$. Be careful to pair each probability with its own count: $p_2 = 0.3$ goes with $x_2 = 2$, not $x_3$.

---

:: id=trinomial-06 kp=trinomial d=3 section=trinomial-sec1
? $X \sim \mathrm{Trinomial}\big(10, (0.5, 0.25, 0.25)\big)$. Find $P(X_1 = 5, X_2 = 3)$. Round to $4$ decimal places.

**Answer:** 0.0769
**Tolerance:** 0.0001

**Solution:**
**Step:** The pmf is $\dfrac{n!}{x_1!\,x_2!\,x_3!}p_1^{x_1}p_2^{x_2}p_3^{x_3}$. Only two counts are given, so the third is $x_3 = 10 - 5 - 3 = 2$.

**Step:** The coefficient is $\dfrac{10!}{5!\,3!\,2!} = \dfrac{3628800}{120 \cdot 6 \cdot 2} = 2520$.

**Step:** The probability of one order is $(0.5)^5(0.25)^3(0.25)^2 = (0.5)^5(0.25)^5 = 0.03125 \times 0.0009765625 \approx 0.00003052$. Since $p_2 = p_3$, the exponents combine to $3 + 2 = 5$.

**Step:** The answer is $2520 \times 0.00003052 \approx 0.0769$.

**Step:** Check: a probability must be below $1$, and with $3$ different outcomes among $10$ trials, a value well below $0.1$ is plausible for one exact combination.

---

:: id=trinomial-07 kp=trinomial d=3 section=trinomial-sec1
? $X \sim \mathrm{Trinomial}\big(8, (p_1, 0.35, 0.15)\big)$. Find $P(X_1 = 4, X_2 = 3)$. Round to $4$ decimal places.

**Answer:** 0.1125
**Tolerance:** 0.0001

**Solution:**
**Step:** The pmf needs all three probabilities and counts. The probabilities add to $1$, so $p_1 = 1 - 0.35 - 0.15 = 0.5$.

**Step:** The counts add to $8$, so $x_3 = 8 - 4 - 3 = 1$. So we want $P(X_1 = 4, X_2 = 3, X_3 = 1)$.

**Step:** The coefficient is $\dfrac{8!}{4!\,3!\,1!} = \dfrac{40320}{24 \cdot 6} = 280$.

**Step:** The probability of one order is $(0.5)^4(0.35)^3(0.15)^1 = 0.0625 \times 0.042875 \times 0.15 \approx 0.000402$.

**Step:** The answer is $280 \times 0.000402 \approx 0.1125$.

---

:: id=trinomial-08 kp=trinomial d=2 section=trinomial-sec2
? $X \sim \mathrm{Trinomial}\big(5, (0.3, 0.3, 0.4)\big)$. Find $P(1 \le X_1 < 3, X_2 = 2)$. Round to $4$ decimal places.

**Answer:** 0.2268
**Tolerance:** 0.0001

**Solution:**
**Step:** For a probability over a range, list each outcome that satisfies the condition, compute its pmf term and add. Here $1 \le X_1 < 3$ means $X_1 \in \{1, 2\}$, and $X_2 = 2$.

**Step:** With $x_3 = 5 - x_1 - 2$, the outcomes are $(1, 2, 2)$ and $(2, 2, 1)$.

**Step:** For $(1, 2, 2)$: $\dfrac{5!}{1!\,2!\,2!}(0.3)(0.3)^2(0.4)^2 = 30 \times 0.00432 = 0.1296$.

**Step:** For $(2, 2, 1)$: $\dfrac{5!}{2!\,2!\,1!}(0.3)^2(0.3)^2(0.4) = 30 \times 0.00324 = 0.0972$.

**Step:** The two outcomes cannot happen together, so add: $0.1296 + 0.0972 = 0.2268$.

---

:: id=trinomial-09 kp=trinomial d=2 section=trinomial-sec2
? $X \sim \mathrm{Trinomial}\big(5, (0.2, 0.2, 0.6)\big)$. Find $P(X_1 \ge 2, X_2 = 2)$.

**Answer:** 0.032
**Tolerance:** 0.0001

**Solution:**
**Step:** We list the outcomes with $X_2 = 2$ and $X_1 \ge 2$. The third count is $x_3 = 5 - x_1 - 2 = 3 - x_1$, which cannot be negative, so $x_1 \le 3$. So $x_1 \in \{2, 3\}$ and the outcomes are $(2, 2, 1)$ and $(3, 2, 0)$.

**Step:** For $(2, 2, 1)$: $\dfrac{5!}{2!\,2!\,1!}(0.2)^2(0.2)^2(0.6) = 30 \times 0.00096 = 0.0288$.

**Step:** For $(3, 2, 0)$: $\dfrac{5!}{3!\,2!\,0!}(0.2)^3(0.2)^2(0.6)^0 = 10 \times 0.00032 = 0.0032$. Here $0! = 1$ and $(0.6)^0 = 1$.

**Step:** Add the two terms: $0.0288 + 0.0032 = 0.032$.

---

:: id=trinomial-10 kp=trinomial d=3 section=trinomial-sec2
? $X \sim \mathrm{Trinomial}\big(6, (0.3, 0.2, 0.5)\big)$. Find $P(X_1 \ge 1, X_2 = 3)$. Round to $4$ decimal places.

**Answer:** 0.0619
**Tolerance:** 0.0001

**Solution:**
**Step:** The pmf is $\dfrac{n!}{x_1!\,x_2!\,x_3!}p_1^{x_1}p_2^{x_2}p_3^{x_3}$, and for a range we sum it over every allowed outcome. With $X_2 = 3$ and $n = 6$ we need $x_1 + x_3 = 3$.

**Step:** $X_1 \ge 1$ allows $x_1 = 1, 2, 3$, with $x_3 = 2, 1, 0$. The outcomes are $(1, 3, 2)$, $(2, 3, 1)$ and $(3, 3, 0)$. The excluded outcome is $(0, 3, 3)$.

**Step:** For $(1, 3, 2)$: $60 \times (0.3)(0.2)^3(0.5)^2 = 60 \times 0.0006 = 0.036$. For $(2, 3, 1)$: $60 \times (0.3)^2(0.2)^3(0.5) = 60 \times 0.00036 = 0.0216$.

**Step:** For $(3, 3, 0)$: $20 \times (0.3)^3(0.2)^3 = 20 \times 0.000216 = 0.00432$.

**Step:** Add: $0.036 + 0.0216 + 0.00432 = 0.06192 \approx 0.0619$.

---

:: id=trinomial-11 kp=trinomial d=3 section=trinomial-sec2
? $X \sim \mathrm{Trinomial}\big(5, (0.4, 0.5, 0.1)\big)$. Find $P(X_1 = 1, 1 \le X_2 \le 2)$.

**Answer:** 0.034
**Tolerance:** 0.0001

**Solution:**
**Step:** We need every outcome with $X_1 = 1$ and $X_2 \in \{1, 2\}$. The third count is $x_3 = 5 - 1 - x_2$, so the outcomes are $(1, 1, 3)$ and $(1, 2, 2)$.

**Step:** For $(1, 1, 3)$: $\dfrac{5!}{1!\,1!\,3!}(0.4)(0.5)(0.1)^3 = 20 \times 0.0002 = 0.004$.

**Step:** For $(1, 2, 2)$: $\dfrac{5!}{1!\,2!\,2!}(0.4)(0.5)^2(0.1)^2 = 30 \times 0.001 = 0.03$.

**Step:** Add: $0.004 + 0.03 = 0.034$. The second outcome dominates because $x_3 = 2$ is much less penalised by $p_3 = 0.1$ than $x_3 = 3$.

---

:: id=trinomial-12 kp=trinomial d=4 section=trinomial-sec2
? $X \sim \mathrm{Trinomial}\big(6, (0.4, 0.4, 0.2)\big)$. Find $P(X_1 \le 1, 2 < X_2 < 5)$. Round to $4$ decimal places.

**Answer:** 0.1485
**Tolerance:** 0.0001

**Solution:**
**Step:** The conditions are $X_1 \in \{0, 1\}$ and $X_2 \in \{3, 4\}$. We list the combinations and keep those where $x_3 = 6 - x_1 - x_2 \ge 0$. All four combinations qualify: $(0, 3, 3)$, $(0, 4, 2)$, $(1, 3, 2)$ and $(1, 4, 1)$.

**Step:** For $(0, 3, 3)$: $\frac{6!}{0!\,3!\,3!}(0.4)^3(0.2)^3 = 20 \times 0.000512 = 0.01024$. For $(0, 4, 2)$: $\frac{6!}{0!\,4!\,2!}(0.4)^4(0.2)^2 = 15 \times 0.001024 = 0.01536$.

**Step:** For $(1, 3, 2)$: $\frac{6!}{1!\,3!\,2!}(0.4)(0.4)^3(0.2)^2 = 60 \times 0.001024 = 0.06144$. For $(1, 4, 1)$: $\frac{6!}{1!\,4!\,1!}(0.4)(0.4)^4(0.2) = 30 \times 0.002048 = 0.06144$.

**Step:** The strict inequality $2 < X_2 < 5$ means $X_2 \in \{3, 4\}$, so we do not include $X_2 = 5$ or $X_2 = 2$.

**Step:** Add all four terms: $0.01024 + 0.01536 + 0.06144 + 0.06144 = 0.14848 \approx 0.1485$.

---

:: id=trinomial-13 kp=trinomial d=5 section=trinomial-sec2
? $X \sim \mathrm{Trinomial}\big(5, (0.3, 0.3, 0.4)\big)$. Find $P(X_1 \ge 1, X_2 \ge 1)$. Round to $4$ decimal places.

**Answer:** 0.6741
**Tolerance:** 0.0001

**Solution:**
**Step:** Summing every outcome with $x_1 \ge 1$ and $x_2 \ge 1$ would take many terms, so we use the complement. Let $A$ be "$X_1 = 0$" and $B$ be "$X_2 = 0$". The event we want is "neither $A$ nor $B$", so $P(X_1 \ge 1, X_2 \ge 1) = 1 - P(A \cup B)$.

**Step:** By the addition rule, $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. Each single count is binomial: $X_1 \sim B(5, 0.3)$ and $X_2 \sim B(5, 0.3)$, so $P(A) = (0.7)^5 = 0.16807$ and $P(B) = (0.7)^5 = 0.16807$.

**Step:** For $A \cap B$, both $X_1 = 0$ and $X_2 = 0$ mean all $5$ trials give outcome $3$, so $P(A \cap B) = (0.4)^5 = 0.01024$.

**Step:** So $P(A \cup B) = 0.16807 + 0.16807 - 0.01024 = 0.3259$.

**Step:** The answer is $1 - 0.3259 = 0.6741$. Check: the three outcomes have probabilities $0.3$, $0.3$ and $0.4$ over $5$ trials, so it is likely that outcomes $1$ and $2$ each appear at least once.

---

:: id=trinomial-14 kp=trinomial d=1 section=trinomial-sec3
? Each morning a commuter takes the bus with probability $0.5$, cycles with probability $0.3$ and walks with probability $0.2$, independently each day. Over $10$ days, find the probability of $5$ bus days, $3$ cycling days and $2$ walking days. Round to $4$ decimal places.

**Answer:** 0.0851
**Tolerance:** 0.0001

**Solution:**
**Step:** Each day has three exclusive, exhaustive outcomes with probabilities $0.5$, $0.3$ and $0.2$, and the days are independent, so $X = (X_1, X_2, X_3)$ counts bus, cycle and walk days, with $X \sim \mathrm{Trinomial}(10, (0.5, 0.3, 0.2))$. We want $P(X_1 = 5, X_2 = 3, X_3 = 2)$.

**Step:** The pmf is $\dfrac{n!}{x_1!\,x_2!\,x_3!}p_1^{x_1}p_2^{x_2}p_3^{x_3}$. The coefficient is $\dfrac{10!}{5!\,3!\,2!} = 2520$.

**Step:** The probability of one order is $(0.5)^5(0.3)^3(0.2)^2 = 0.03125 \times 0.027 \times 0.04 = 0.00003375$.

**Step:** The answer is $2520 \times 0.00003375 = 0.08505 \approx 0.0851$.

---

:: id=trinomial-15 kp=trinomial d=1 section=trinomial-sec3
? In a survey, a voter supports party A with probability $0.45$, party B with $0.35$ and party C with $0.20$, independently. Among $8$ voters, find the probability that $4$ support A, $3$ support B and $1$ supports C. Round to $4$ decimal places.

**Answer:** 0.0985
**Tolerance:** 0.0001

**Solution:**
**Step:** Each voter has three exclusive and exhaustive choices, so the counts $(X_1, X_2, X_3)$ follow $\mathrm{Trinomial}(8, (0.45, 0.35, 0.20))$. We want $P(X_1 = 4, X_2 = 3, X_3 = 1)$, and the counts add to $8$.

**Step:** The coefficient is $\dfrac{8!}{4!\,3!\,1!} = 280$.

**Step:** The probability of one order is $(0.45)^4(0.35)^3(0.20) = 0.04100625 \times 0.042875 \times 0.2 \approx 0.0003516$.

**Step:** The answer is $280 \times 0.0003516 \approx 0.0985$.

---

:: id=trinomial-16 kp=trinomial d=2 section=trinomial-sec3
? A shop records whether a customer buys nothing, one item or two or more items, with probabilities $0.25$, $0.5$ and $0.25$. Six customers enter independently. Find the probability that exactly one buys nothing and exactly three buy one item. Round to $4$ decimal places.

**Answer:** 0.1172
**Tolerance:** 0.0001

**Solution:**
**Step:** Let $X_1$, $X_2$ and $X_3$ be the numbers of customers who buy nothing, one item and two or more. Then $X \sim \mathrm{Trinomial}(6, (0.25, 0.5, 0.25))$ and we want $P(X_1 = 1, X_2 = 3)$.

**Step:** The third count is what is left: $x_3 = 6 - 1 - 3 = 2$, so we want $P(X_1 = 1, X_2 = 3, X_3 = 2)$.

**Step:** The coefficient is $\dfrac{6!}{1!\,3!\,2!} = 60$, and the probability of one order is $(0.25)^1(0.5)^3(0.25)^2 = 0.25 \times 0.125 \times 0.0625 = 0.001953125$.

**Step:** The answer is $60 \times 0.001953125 = 0.1171875 \approx 0.1172$.

---

:: id=trinomial-17 kp=trinomial d=2 section=trinomial-sec3
? A train arrives early with probability $0.2$, on time with probability $0.6$ and late with probability $0.2$, independently each day. Over $5$ days, find the probability of exactly $2$ early and exactly $2$ on-time arrivals.

**Answer:** 0.0864
**Tolerance:** 0.0001

**Solution:**
**Step:** The three outcomes are early, on time and late, with probabilities $(0.2, 0.6, 0.2)$, so the counts follow $\mathrm{Trinomial}(5, (0.2, 0.6, 0.2))$. We want $P(X_1 = 2, X_2 = 2)$.

**Step:** The late count is the rest: $x_3 = 5 - 2 - 2 = 1$. This means exactly one late arrival, which the question did not need to say.

**Step:** The coefficient is $\dfrac{5!}{2!\,2!\,1!} = 30$, and the probability of one order is $(0.2)^2(0.6)^2(0.2) = 0.04 \times 0.36 \times 0.2 = 0.00288$.

**Step:** The answer is $30 \times 0.00288 = 0.0864$.

---

:: id=trinomial-18 kp=trinomial d=3 section=trinomial-sec3
? A machine produces units that have a critical defect ($10\%$), a minor defect ($30\%$) or no defect (the rest), independently. In a batch of $8$ units, find the probability that exactly $1$ has a critical defect and exactly $3$ have a minor defect. Round to $4$ decimal places.

**Answer:** 0.098
**Tolerance:** 0.0001

**Solution:**
**Step:** The three categories must cover every unit, so the "no defect" probability is the remainder: $1 - 0.10 - 0.30 = 0.60$. The model is $\mathrm{Trinomial}(8, (0.1, 0.3, 0.6))$.

**Step:** We want $P(X_1 = 1, X_2 = 3)$. The number with no defect is the rest, $x_3 = 8 - 1 - 3 = 4$.

**Step:** The coefficient is $\dfrac{8!}{1!\,3!\,4!} = 280$, and the probability of one order is $(0.1)(0.3)^3(0.6)^4 = 0.1 \times 0.027 \times 0.1296 = 0.00034992$.

**Step:** The answer is $280 \times 0.00034992 \approx 0.098$.

**Step:** Check: most of the units (four) are defect-free, which agrees with $0.6$ being the largest probability.

---

:: id=trinomial-19 kp=trinomial d=3 section=trinomial-sec3
? A technician rates a repair as perfect ($15\%$), acceptable ($35\%$) or failed ($50\%$), independently. Among $6$ repairs, find the probability that at most $1$ is perfect and exactly $2$ are acceptable. Round to $4$ decimal places.

**Answer:** 0.2527
**Tolerance:** 0.0001

**Solution:**
**Step:** The counts follow $\mathrm{Trinomial}(6, (0.15, 0.35, 0.50))$, and we want $P(X_1 \le 1, X_2 = 2)$, which has two outcomes: $x_1 = 0$ or $x_1 = 1$.

**Step:** The failed count is $x_3 = 6 - x_1 - 2$, so the outcomes are $(0, 2, 4)$ and $(1, 2, 3)$.

**Step:** For $(0, 2, 4)$: $\dfrac{6!}{0!\,2!\,4!}(0.35)^2(0.5)^4 = 15 \times 0.00765625 = 0.11484$. The factor $(0.15)^0 = 1$.

**Step:** For $(1, 2, 3)$: $\dfrac{6!}{1!\,2!\,3!}(0.15)(0.35)^2(0.5)^3 = 60 \times 0.002296875 = 0.13781$.

**Step:** Add: $0.11484 + 0.13781 = 0.25266 \approx 0.2527$.

---

:: id=trinomial-20 kp=trinomial d=4 section=trinomial-sec3
? A call centre classifies each call as resolved ($40\%$), escalated ($30\%$) or abandoned ($30\%$), independently. Among $5$ calls, find the probability that at least $2$ are resolved and exactly $1$ is escalated. Round to $4$ decimal places.

**Answer:** 0.2832
**Tolerance:** 0.0001

**Solution:**
**Step:** The counts follow $\mathrm{Trinomial}(5, (0.4, 0.3, 0.3))$, and we want $P(X_1 \ge 2, X_2 = 1)$. With $X_2 = 1$ the other two counts add to $4$, so $x_1 + x_3 = 4$.

**Step:** The condition $x_1 \ge 2$ gives $x_1 \in \{2, 3, 4\}$ and $x_3 = 2, 1, 0$. The outcomes are $(2, 1, 2)$, $(3, 1, 1)$ and $(4, 1, 0)$.

**Step:** For $(2, 1, 2)$: $\frac{5!}{2!\,1!\,2!}(0.4)^2(0.3)(0.3)^2 = 30 \times 0.00432 = 0.1296$. For $(3, 1, 1)$: $\frac{5!}{3!\,1!\,1!}(0.4)^3(0.3)(0.3) = 20 \times 0.00576 = 0.1152$.

**Step:** For $(4, 1, 0)$: $\frac{5!}{4!\,1!\,0!}(0.4)^4(0.3) = 5 \times 0.00768 = 0.0384$.

**Step:** Add the three terms: $0.1296 + 0.1152 + 0.0384 = 0.2832$.

---

:: id=trinomial-21 kp=trinomial d=2 section=trinomial-sec4
? $X \sim \mathrm{Trinomial}\big(12, (0.3, 0.5, 0.2)\big)$. Find $P(X_2 = 6)$. Round to $4$ decimal places.

**Answer:** 0.2256
**Tolerance:** 0.0001

**Solution:**
**Step:** Only one count is mentioned, so we can use its marginal distribution. $X_2$ is the number of trials giving outcome $2$, and each of the $12$ independent trials does so with probability $0.5$. So $X_2 \sim B(12, 0.5)$.

**Step:** The binomial pmf is $P(X_2 = k) = \binom{12}{k}(0.5)^k(0.5)^{12-k}$.

**Step:** Substitute: $P(X_2 = 6) = \binom{12}{6}(0.5)^{12} = \dfrac{924}{4096} \approx 0.2256$.

---

:: id=trinomial-22 kp=trinomial d=3 section=trinomial-sec4
? $X \sim \mathrm{Trinomial}\big(8, (0.2, 0.3, 0.5)\big)$. Find $P(X_3 \ge 7)$. Round to $4$ decimal places.

**Answer:** 0.0352
**Tolerance:** 0.0001

**Solution:**
**Step:** The condition involves only $X_3$, whose marginal distribution is binomial: each of $8$ trials gives outcome $3$ with probability $0.5$, so $X_3 \sim B(8, 0.5)$.

**Step:** The event $X_3 \ge 7$ means $X_3 = 7$ or $X_3 = 8$, so we add two binomial terms: $P(X_3 \ge 7) = P(X_3 = 7) + P(X_3 = 8)$.

**Step:** $P(X_3 = 7) = \binom87(0.5)^8 = \dfrac{8}{256}$ and $P(X_3 = 8) = \binom88(0.5)^8 = \dfrac1{256}$.

**Step:** The sum is $\dfrac{9}{256} \approx 0.0352$. This avoids summing many trinomial terms.

---

:: id=trinomial-23 kp=trinomial d=3 section=trinomial-sec4
? $X \sim \mathrm{Trinomial}\big(10, (0.2, 0.5, 0.3)\big)$. Find $P(X_1 = 2)$. Round to $4$ decimal places.

**Answer:** 0.302
**Tolerance:** 0.0001

**Solution:**
**Step:** The question concerns only the count of outcome $1$. Lumping outcomes $2$ and $3$ together as "not $1$" gives a binomial situation: each of the $10$ trials gives outcome $1$ with probability $0.2$, independently. So $X_1 \sim B(10, 0.2)$.

**Step:** The binomial pmf is $P(X_1 = k) = \binom{10}{k}(0.2)^k(0.8)^{10-k}$.

**Step:** Substitute: $P(X_1 = 2) = \binom{10}{2}(0.2)^2(0.8)^8 = 45 \times 0.04 \times 0.16777 \approx 0.302$.

**Step:** Note that the probabilities $0.5$ and $0.3$ of the other two outcomes are not needed. Only $1 - 0.2 = 0.8$ matters.

---

:: id=trinomial-24 kp=trinomial d=2 section=trinomial-sec1
? Which of the following probability vectors **cannot** be the parameter $(p_1, p_2, p_3)$ of a trinomial distribution?

1. $(0.2, 0.5, 0.3)$
2. $(0.6, 0.1, 0.3)$
3. $(0.4, 0.4, 0.3)$
4. $(0.1, 0.1, 0.8)$
5. $(0.25, 0.25, 0.5)$

**Correct:** 3

**Solution:**
**Step:** The three outcomes of a trial are exclusive and exhaustive, so their probabilities must add to exactly $1$. This is the only requirement besides each being between $0$ and $1$.

**Step:** The sums are $0.2 + 0.5 + 0.3 = 1$, $0.6 + 0.1 + 0.3 = 1$, $0.4 + 0.4 + 0.3 = 1.1$, $0.1 + 0.1 + 0.8 = 1$ and $0.25 + 0.25 + 0.5 = 1$.

**Step:** Only option 3 fails, with a total of $1.1$. If we tried to use it in the pmf, the probabilities of all possible outcomes would add to more than $1$.

---

:: id=trinomial-25 kp=trinomial d=3 section=trinomial-sec4
? Let $X \sim \mathrm{Trinomial}\big(n, (p_1, p_2, p_3)\big)$. Which statements are true?

I. $X_1 + X_2 + X_3 = n$ always.

II. $X_1 \sim B(n, p_1)$.

III. $X_1$ and $X_2$ are independent.

1. I only
2. I and II only
3. II and III only
4. I and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** Statement I. Each of the $n$ trials gives exactly one of the three outcomes, so the counts of the three outcomes add up to the number of trials, $n$. Statement I is true.

**Step:** Statement II. Looking only at outcome $1$, each trial either gives it (probability $p_1$) or not, independently of the others, so $X_1$ counts successes in $n$ independent trials. So $X_1 \sim B(n, p_1)$ and statement II is true.

**Step:** Statement III. If $X_1 = n$, then every trial gave outcome $1$, so $X_2$ must be $0$. Knowing $X_1$ restricts $X_2$, so the counts are dependent. Equivalently, the counts add to $n$, so a large $X_1$ leaves less room for $X_2$. Statement III is false.

**Step:** So I and II are true and III is false, which is option 2. The usual trap is III: each count is binomial, but that does not make them independent.
