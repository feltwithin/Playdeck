:: id=multinomial-01 kp=multinomial d=1 section=multinomial-sec1
? $X \sim \mathrm{Multinomial}\big(6, (0.1, 0.4, 0.3, 0.2)\big)$. Find $P(X_1 = 1, X_2 = 2, X_3 = 2, X_4 = 1)$. Round to $4$ decimal places.

**Answer:** 0.0518
**Tolerance:** 0.0001

**Solution:**
**Step:** The multinomial pmf is
$$P(X_1 = x_1, \dots, X_k = x_k) = \frac{n!}{x_1!\cdots x_k!}\,p_1^{x_1}\cdots p_k^{x_k},$$
where $n$ is the number of trials, $x_i$ the number of trials giving outcome $i$ and $p_i$ its probability. Here $n = 6$, the counts are $(1, 2, 2, 1)$, which add to $6$, and $p = (0.1, 0.4, 0.3, 0.2)$.

**Step:** The coefficient counts the orders: $\dfrac{6!}{1!\,2!\,2!\,1!} = \dfrac{720}{4} = 180$.

**Step:** One order has probability $(0.1)(0.4)^2(0.3)^2(0.2) = 0.1 \times 0.16 \times 0.09 \times 0.2 = 0.000288$.

**Step:** Multiply: $180 \times 0.000288 = 0.05184 \approx 0.0518$.

---

:: id=multinomial-02 kp=multinomial d=1 section=multinomial-sec1
? $X \sim \mathrm{Multinomial}\big(5, (0.4, 0.3, 0.2, 0.1)\big)$. Find $P(X_1 = 2, X_2 = 1, X_3 = 1, X_4 = 1)$.

**Answer:** 0.0576
**Tolerance:** 0.0001

**Solution:**
**Step:** Recall the multinomial pmf, $\dfrac{n!}{x_1!\cdots x_k!}p_1^{x_1}\cdots p_k^{x_k}$. The counts $2 + 1 + 1 + 1 = 5$ add to $n$, so it applies directly with $n = 5$.

**Step:** The number of orders is $\dfrac{5!}{2!\,1!\,1!\,1!} = \dfrac{120}{2} = 60$.

**Step:** One order has probability $(0.4)^2(0.3)(0.2)(0.1) = 0.16 \times 0.3 \times 0.2 \times 0.1 = 0.00096$.

**Step:** The answer is $60 \times 0.00096 = 0.0576$.

---

:: id=multinomial-03 kp=multinomial d=2 section=multinomial-sec1
? $X \sim \mathrm{Multinomial}\big(8, (0.2, 0.1, 0.4, p_4)\big)$. Find $P(X_1 = 2, X_2 = 1, X_3 = 3)$. Round to $4$ decimal places.

**Answer:** 0.0387
**Tolerance:** 0.0001

**Solution:**
**Step:** The pmf needs all four probabilities and all four counts: $\dfrac{n!}{x_1!\,x_2!\,x_3!\,x_4!}p_1^{x_1}p_2^{x_2}p_3^{x_3}p_4^{x_4}$. We are missing $p_4$ and $x_4$, and both come from "the total is fixed".

**Step:** The probabilities add to $1$, so $p_4 = 1 - 0.2 - 0.1 - 0.4 = 0.3$. The counts add to $n = 8$, so $x_4 = 8 - 2 - 1 - 3 = 2$.

**Step:** The coefficient is $\dfrac{8!}{2!\,1!\,3!\,2!} = \dfrac{40320}{24} = 1680$, and one order has probability $(0.2)^2(0.1)(0.4)^3(0.3)^2 = 0.04 \times 0.1 \times 0.064 \times 0.09 = 0.00002304$.

**Step:** The answer is $1680 \times 0.00002304 = 0.0387072 \approx 0.0387$.

---

:: id=multinomial-04 kp=multinomial d=2 section=multinomial-sec1
? $X \sim \mathrm{Multinomial}\big(8, (0.25, p_2, 0.25, 0.3)\big)$. Find $P(X_1 = 2, X_2 = 3, X_3 = 1)$. Round to $4$ decimal places.

**Answer:** 0.0189
**Tolerance:** 0.0001

**Solution:**
**Step:** Recall the pmf $\dfrac{n!}{x_1!\cdots x_4!}p_1^{x_1}\cdots p_4^{x_4}$. Here $p_2$ and $x_4$ are missing. Each one is "the rest" of its total.

**Step:** $p_2 = 1 - 0.25 - 0.25 - 0.3 = 0.2$ and $x_4 = 8 - 2 - 3 - 1 = 2$, so we want $P(X_1 = 2, X_2 = 3, X_3 = 1, X_4 = 2)$.

**Step:** The coefficient is $\dfrac{8!}{2!\,3!\,1!\,2!} = 1680$, and one order has probability $(0.25)^2(0.2)^3(0.25)(0.3)^2 = 0.0625 \times 0.008 \times 0.25 \times 0.09 = 0.00001125$.

**Step:** The answer is $1680 \times 0.00001125 = 0.0189$.

---

:: id=multinomial-05 kp=multinomial d=2 section=multinomial-sec1
? $X \sim \mathrm{Multinomial}\big(6, (0.1, 0.2, 0.2, 0.3, 0.2)\big)$. Find $P(X_1 = 1, X_2 = 1, X_3 = 1, X_4 = 2)$. Round to $4$ decimal places.

**Answer:** 0.0259
**Tolerance:** 0.0001

**Solution:**
**Step:** There are $k = 5$ categories now, but the pmf is the same: $\dfrac{n!}{x_1!\cdots x_5!}p_1^{x_1}\cdots p_5^{x_5}$. The question names four counts, so the fifth is what is left: $x_5 = 6 - 1 - 1 - 1 - 2 = 1$.

**Step:** The coefficient is $\dfrac{6!}{1!\,1!\,1!\,2!\,1!} = \dfrac{720}{2} = 360$.

**Step:** One order has probability $(0.1)(0.2)(0.2)(0.3)^2(0.2) = 0.1 \times 0.2 \times 0.2 \times 0.09 \times 0.2 = 0.000072$.

**Step:** The answer is $360 \times 0.000072 = 0.02592 \approx 0.0259$.

---

:: id=multinomial-06 kp=multinomial d=3 section=multinomial-sec1
? $X \sim \mathrm{Multinomial}\big(10, (0.3, 0.2, 0.4, 0.1)\big)$. Find $P(X_2 = 2, X_3 = 4, X_4 = 1)$. Round to $4$ decimal places.

**Answer:** 0.0348
**Tolerance:** 0.0001

**Solution:**
**Step:** The multinomial pmf uses every count, but the question leaves out $x_1$. The counts add to $n = 10$, so $x_1 = 10 - 2 - 4 - 1 = 3$ and the event is $\{X_1 = 3, X_2 = 2, X_3 = 4, X_4 = 1\}$.

**Step:** The coefficient is $\dfrac{10!}{3!\,2!\,4!\,1!} = \dfrac{3628800}{288} = 12600$.

**Step:** One order has probability $(0.3)^3(0.2)^2(0.4)^4(0.1) = 0.027 \times 0.04 \times 0.0256 \times 0.1 = 0.0000027648$. Keep each probability with its own count: $0.3$ goes with $x_1 = 3$, not with $x_2$.

**Step:** The answer is $12600 \times 0.0000027648 = 0.034836 \approx 0.0348$. A single exact mix among many possible mixes of $10$ trials is rarely above $0.1$, so this is plausible.

---

:: id=multinomial-07 kp=multinomial d=3 section=multinomial-sec1
? $X \sim \mathrm{Multinomial}\big(9, (0.15, 0.2, 0.3, p_4)\big)$. Find $P(X_1 = 2, X_2 = 2, X_3 = 3)$. Round to $4$ decimal places.

**Answer:** 0.0225
**Tolerance:** 0.0001

**Solution:**
**Step:** The pmf needs $p_4$ and $x_4$, and we know neither. The probabilities add to $1$, so $p_4 = 1 - 0.15 - 0.2 - 0.3 = 0.35$. The counts add to $9$, so $x_4 = 9 - 2 - 2 - 3 = 2$.

**Step:** The coefficient is $\dfrac{9!}{2!\,2!\,3!\,2!} = \dfrac{362880}{48} = 7560$.

**Step:** One order has probability $(0.15)^2(0.2)^2(0.3)^3(0.35)^2 = 0.0225 \times 0.04 \times 0.027 \times 0.1225 = 0.00000297675$.

**Step:** The answer is $7560 \times 0.00000297675 = 0.0225043 \approx 0.0225$.

---

:: id=multinomial-08 kp=multinomial d=3 section=multinomial-sec1
? A spinner has four equal sectors, coloured red, blue, green and yellow. It is spun $8$ times. Find the probability that each colour comes up exactly twice. Round to $4$ decimal places.

**Answer:** 0.0385
**Tolerance:** 0.0001

**Solution:**
**Step:** Each spin gives one of four colours with probability $\frac14$, so $X \sim \mathrm{Multinomial}\big(8, (\tfrac14, \tfrac14, \tfrac14, \tfrac14)\big)$ and we want $P(X_1 = X_2 = X_3 = X_4 = 2)$. The counts $2 + 2 + 2 + 2 = 8$ add to $n$.

**Step:** The pmf is $\dfrac{n!}{x_1!\cdots x_4!}p_1^{x_1}\cdots p_4^{x_4}$. The coefficient is $\dfrac{8!}{2!\,2!\,2!\,2!} = \dfrac{40320}{16} = 2520$.

**Step:** When all probabilities are equal, one order has probability $(\tfrac14)^{8} = \dfrac{1}{65536}$, since the exponents add to $n = 8$.

**Step:** The answer is $\dfrac{2520}{65536} \approx 0.0385$.

---

:: id=multinomial-09 kp=multinomial d=3 section=multinomial-sec1
? $X \sim \mathrm{Multinomial}\big(10, (0.1, 0.15, 0.25, 0.3, p_5)\big)$. Find $P(X_1 = 1, X_2 = 2, X_3 = 2, X_4 = 3)$. Round to $4$ decimal places.

**Answer:** 0.0115
**Tolerance:** 0.0001

**Solution:**
**Step:** With five categories the pmf is $\dfrac{n!}{x_1!\cdots x_5!}p_1^{x_1}\cdots p_5^{x_5}$. Both $p_5$ and $x_5$ are missing: $p_5 = 1 - 0.1 - 0.15 - 0.25 - 0.3 = 0.2$ and $x_5 = 10 - 1 - 2 - 2 - 3 = 2$.

**Step:** The coefficient is $\dfrac{10!}{1!\,2!\,2!\,3!\,2!} = \dfrac{3628800}{48} = 75600$.

**Step:** One order has probability $(0.1)(0.15)^2(0.25)^2(0.3)^3(0.2)^2 = 0.1 \times 0.0225 \times 0.0625 \times 0.027 \times 0.04 \approx 1.5188 \times 10^{-7}$.

**Step:** The answer is $75600 \times 1.5188 \times 10^{-7} \approx 0.01148 \approx 0.0115$.

---

:: id=multinomial-10 kp=multinomial d=2 section=multinomial-sec2
? $X \sim \mathrm{Multinomial}\big(8, (0.2, 0.3, 0.4, 0.1)\big)$. Find $P(1 < X_1 < 4, X_2 = 2, X_3 = 1)$. Round to $4$ decimal places.

**Answer:** 0.0073
**Tolerance:** 0.0001

**Solution:**
**Step:** A range allows several outcomes, so list them and add. $1 < X_1 < 4$ means $X_1 \in \{2, 3\}$. The unmentioned count is $x_4 = 8 - x_1 - 2 - 1 = 5 - x_1$, which is $3$ and $2$, both allowed.

**Step:** For $(2, 2, 1, 3)$: $\dfrac{8!}{2!\,2!\,1!\,3!}(0.2)^2(0.3)^2(0.4)(0.1)^3 = 1680 \times 0.00000144 = 0.0024192$.

**Step:** For $(3, 2, 1, 2)$: $\dfrac{8!}{3!\,2!\,1!\,2!}(0.2)^3(0.3)^2(0.4)(0.1)^2 = 1680 \times 0.00000288 = 0.0048384$.

**Step:** Add: $0.0024192 + 0.0048384 = 0.0072576 \approx 0.0073$.

---

:: id=multinomial-11 kp=multinomial d=2 section=multinomial-sec2
? $X \sim \mathrm{Multinomial}\big(6, (0.3, 0.2, 0.4, 0.1)\big)$. Find $P(X_1 \ge 2, X_2 = 1, X_3 = 2)$. Round to $4$ decimal places.

**Answer:** 0.1037
**Tolerance:** 0.0001

**Solution:**
**Step:** List the outcomes. The unmentioned count is $x_4 = 6 - x_1 - 1 - 2 = 3 - x_1$, which cannot be negative, so $x_1 \le 3$. With $x_1 \ge 2$ the tuples are $(2, 1, 2, 1)$ and $(3, 1, 2, 0)$.

**Step:** For $(2, 1, 2, 1)$: $\dfrac{6!}{2!\,1!\,2!\,1!}(0.3)^2(0.2)(0.4)^2(0.1) = 180 \times 0.000288 = 0.05184$.

**Step:** For $(3, 1, 2, 0)$: $\dfrac{6!}{3!\,1!\,2!\,0!}(0.3)^3(0.2)(0.4)^2 = 60 \times 0.000864 = 0.05184$. The zero count drops out because $0! = 1$ and $(0.1)^0 = 1$.

**Step:** Add: $0.05184 + 0.05184 = 0.10368 \approx 0.1037$.

---

:: id=multinomial-12 kp=multinomial d=3 section=multinomial-sec2
? $X \sim \mathrm{Multinomial}\big(5, (0.3, 0.3, 0.2, 0.2)\big)$. Find $P(X_1 = 1, X_2 \ge 1, X_3 = 1)$. Round to $4$ decimal places.

**Answer:** 0.1404
**Tolerance:** 0.0001

**Solution:**
**Step:** The unmentioned count is $x_4 = 5 - 1 - x_2 - 1 = 3 - x_2$, so $x_2$ runs from $1$ up to $3$, where $x_4$ reaches $0$. The tuples are $(1, 1, 1, 2)$, $(1, 2, 1, 1)$ and $(1, 3, 1, 0)$.

**Step:** For $(1, 1, 1, 2)$: $\dfrac{5!}{1!\,1!\,1!\,2!}(0.3)(0.3)(0.2)(0.2)^2 = 60 \times 0.00072 = 0.0432$.

**Step:** For $(1, 2, 1, 1)$: $\dfrac{5!}{1!\,2!\,1!\,1!}(0.3)(0.3)^2(0.2)(0.2) = 60 \times 0.00108 = 0.0648$.

**Step:** For $(1, 3, 1, 0)$: $\dfrac{5!}{1!\,3!\,1!\,0!}(0.3)(0.3)^3(0.2) = 20 \times 0.00162 = 0.0324$.

**Step:** Add: $0.0432 + 0.0648 + 0.0324 = 0.1404$.

---

:: id=multinomial-13 kp=multinomial d=3 section=multinomial-sec2
? $X \sim \mathrm{Multinomial}\big(6, (0.4, 0.3, 0.2, 0.1)\big)$. Find $P(X_1 = 2, X_2 \ge 1, X_3 = 1)$. Round to $4$ decimal places.

**Answer:** 0.1210
**Tolerance:** 0.0001

**Solution:**
**Step:** The unmentioned count is $x_4 = 6 - 2 - x_2 - 1 = 3 - x_2$. The condition $x_2 \ge 1$ and $x_4 \ge 0$ leave $x_2 \in \{1, 2, 3\}$, giving $(2, 1, 1, 2)$, $(2, 2, 1, 1)$ and $(2, 3, 1, 0)$.

**Step:** For $(2, 1, 1, 2)$: $\dfrac{6!}{2!\,1!\,1!\,2!}(0.4)^2(0.3)(0.2)(0.1)^2 = 180 \times 0.000096 = 0.01728$.

**Step:** For $(2, 2, 1, 1)$: $\dfrac{6!}{2!\,2!\,1!\,1!}(0.4)^2(0.3)^2(0.2)(0.1) = 180 \times 0.000288 = 0.05184$.

**Step:** For $(2, 3, 1, 0)$: $\dfrac{6!}{2!\,3!\,1!\,0!}(0.4)^2(0.3)^3(0.2) = 60 \times 0.000864 = 0.05184$.

**Step:** Add: $0.01728 + 0.05184 + 0.05184 = 0.12096 \approx 0.1210$.

---

:: id=multinomial-14 kp=multinomial d=4 section=multinomial-sec2
? A fair four-sided die is rolled $7$ times. Let $X_i$ be the number of times face $i$ appears. Find $P(X_1 = 1, 2 \le X_2 \le 3, X_3 = 2)$. Round to $4$ decimal places.

**Answer:** 0.0641
**Tolerance:** 0.0001

**Solution:**
**Step:** The model is $X \sim \mathrm{Multinomial}\big(7, (\tfrac14, \tfrac14, \tfrac14, \tfrac14)\big)$, and the pmf is $\dfrac{n!}{x_1!\cdots x_4!}p_1^{x_1}\cdots p_4^{x_4}$. The unmentioned count is $x_4 = 7 - 1 - x_2 - 2 = 4 - x_2$, so $x_2 = 2$ and $x_2 = 3$ give the tuples $(1, 2, 2, 2)$ and $(1, 3, 2, 1)$.

**Step:** Every tuple has the same one-order probability, $(\tfrac14)^7 = \dfrac{1}{16384}$, because the exponents always add to $n = 7$. So only the coefficients differ.

**Step:** The coefficients are $\dfrac{7!}{1!\,2!\,2!\,2!} = 630$ and $\dfrac{7!}{1!\,3!\,2!\,1!} = 420$.

**Step:** The probability is $\dfrac{630 + 420}{16384} = \dfrac{1050}{16384} \approx 0.0641$.

---

:: id=multinomial-15 kp=multinomial d=4 section=multinomial-sec2
? $X \sim \mathrm{Multinomial}\big(6, (0.5, 0.2, 0.2, 0.1)\big)$. Find $P(X_1 = 3, X_2 \le 1, X_3 = 1)$.

**Answer:** 0.075
**Tolerance:** 0.0001

**Solution:**
**Step:** "At most $1$" includes $0$, since a count may be zero. The unmentioned count is $x_4 = 6 - 3 - x_2 - 1 = 2 - x_2$, so $x_2 = 0$ gives $(3, 0, 1, 2)$ and $x_2 = 1$ gives $(3, 1, 1, 1)$.

**Step:** For $(3, 0, 1, 2)$ the pmf is $\dfrac{6!}{3!\,0!\,1!\,2!}(0.5)^3(0.2)^0(0.2)(0.1)^2 = 60 \times 0.00025 = 0.015$, where $0! = 1$ and $(0.2)^0 = 1$.

**Step:** For $(3, 1, 1, 1)$ the pmf is $\dfrac{6!}{3!\,1!\,1!\,1!}(0.5)^3(0.2)(0.2)(0.1) = 120 \times 0.0005 = 0.06$.

**Step:** Add: $0.015 + 0.06 = 0.075$.

---

:: id=multinomial-16 kp=multinomial d=1 section=multinomial-sec3
? Of the emails a student receives, $20\%$ are spam, $30\%$ are promotions, $10\%$ are social updates and $40\%$ are personal. Among $8$ emails, find the probability that $3$ are spam, $2$ are promotions, $1$ is a social update and $2$ are personal. Round to $4$ decimal places.

**Answer:** 0.0194
**Tolerance:** 0.0001

**Solution:**
**Step:** Each email is a trial, so $n = 8$ and the four categories (spam, promotions, social, personal) are exclusive and add to $1$. The model is $X \sim \mathrm{Multinomial}\big(8, (0.2, 0.3, 0.1, 0.4)\big)$ and the pmf is $\dfrac{n!}{x_1!\cdots x_4!}p_1^{x_1}\cdots p_4^{x_4}$.

**Step:** The counts are $(3, 2, 1, 2)$ and add to $8$. The coefficient is $\dfrac{8!}{3!\,2!\,1!\,2!} = 1680$.

**Step:** One order has probability $(0.2)^3(0.3)^2(0.1)(0.4)^2 = 0.008 \times 0.09 \times 0.1 \times 0.16 = 0.00001152$.

**Step:** The answer is $1680 \times 0.00001152 = 0.0193536 \approx 0.0194$.

---

:: id=multinomial-17 kp=multinomial d=2 section=multinomial-sec3
? A library patron borrows fiction with probability $0.5$, non-fiction with probability $0.3$, comics with probability $0.1$ and anything else with probability $0.1$. Among $6$ patrons, find the probability that $3$ borrow fiction, $2$ borrow non-fiction and $1$ borrows comics.

**Answer:** 0.0675
**Tolerance:** 0.0001

**Solution:**
**Step:** A patron is a trial, so $n = 6$ and $X \sim \mathrm{Multinomial}\big(6, (0.5, 0.3, 0.1, 0.1)\big)$. The question fixes three counts, $(3, 2, 1)$, so the fourth is $x_4 = 6 - 3 - 2 - 1 = 0$: nobody borrows anything else.

**Step:** The pmf is $\dfrac{n!}{x_1!\cdots x_4!}p_1^{x_1}\cdots p_4^{x_4}$. The coefficient is $\dfrac{6!}{3!\,2!\,1!\,0!} = 60$.

**Step:** One order has probability $(0.5)^3(0.3)^2(0.1)(0.1)^0 = 0.125 \times 0.09 \times 0.1 = 0.001125$.

**Step:** The answer is $60 \times 0.001125 = 0.0675$.

---

:: id=multinomial-18 kp=multinomial d=3 section=multinomial-sec3
? In a cross of pea plants, each offspring independently has one of four trait combinations with probabilities $\tfrac{9}{16}$, $\tfrac{3}{16}$, $\tfrac{3}{16}$ and $\tfrac{1}{16}$. Among $8$ offspring, find the probability of $4$, $2$, $1$ and $1$ in the four combinations respectively. Round to $4$ decimal places.

**Answer:** 0.0346
**Tolerance:** 0.0001

**Solution:**
**Step:** Each offspring is a trial, so $n = 8$ and $X \sim \mathrm{Multinomial}\big(8, (\tfrac{9}{16}, \tfrac{3}{16}, \tfrac{3}{16}, \tfrac{1}{16})\big)$. The probabilities add to $\tfrac{16}{16} = 1$, and the counts $4 + 2 + 1 + 1 = 8$ add to $n$.

**Step:** The pmf is $\dfrac{n!}{x_1!\cdots x_4!}p_1^{x_1}\cdots p_4^{x_4}$. The coefficient is $\dfrac{8!}{4!\,2!\,1!\,1!} = 840$.

**Step:** One order has probability $\left(\tfrac{9}{16}\right)^4\left(\tfrac{3}{16}\right)^2\left(\tfrac{3}{16}\right)\left(\tfrac{1}{16}\right) = \dfrac{6561 \cdot 9 \cdot 3 \cdot 1}{16^8} = \dfrac{177147}{4294967296} \approx 0.00004125$.

**Step:** The answer is $840 \times 0.00004125 \approx 0.03465 \approx 0.0346$.

---

:: id=multinomial-19 kp=multinomial d=3 section=multinomial-sec3
? A commuter's train is on time with probability $0.6$, up to five minutes late with probability $0.2$, six to ten minutes late with probability $0.1$ and more than ten minutes late with probability $0.1$, independently each day. Over $7$ days, find the probability that it is on time on $4$ days, up to five minutes late on $2$ days and six to ten minutes late on $1$ day. Round to $4$ decimal places.

**Answer:** 0.0544
**Tolerance:** 0.0001

**Solution:**
**Step:** Each day is a trial with four exclusive categories, so $n = 7$ and $X \sim \mathrm{Multinomial}\big(7, (0.6, 0.2, 0.1, 0.1)\big)$. The given counts are $(4, 2, 1)$ and the fourth is $x_4 = 7 - 4 - 2 - 1 = 0$.

**Step:** The pmf is $\dfrac{n!}{x_1!\cdots x_4!}p_1^{x_1}\cdots p_4^{x_4}$. The coefficient is $\dfrac{7!}{4!\,2!\,1!\,0!} = 105$.

**Step:** One order has probability $(0.6)^4(0.2)^2(0.1)(0.1)^0 = 0.1296 \times 0.04 \times 0.1 = 0.0005184$.

**Step:** The answer is $105 \times 0.0005184 = 0.054432 \approx 0.0544$.

---

:: id=multinomial-20 kp=multinomial d=4 section=multinomial-sec3
? At a food truck each customer buys a taco with probability $0.4$, a burrito with probability $0.3$, a bowl with probability $0.2$ and only a drink with probability $0.1$. Among $6$ customers, find the probability that exactly $2$ buy a burrito, exactly $1$ buys a bowl and at least $1$ buys a taco. Round to $4$ decimal places.

**Answer:** 0.1339
**Tolerance:** 0.0001

**Solution:**
**Step:** The model is $X \sim \mathrm{Multinomial}\big(6, (0.4, 0.3, 0.2, 0.1)\big)$ and we want $P(X_1 \ge 1, X_2 = 2, X_3 = 1)$. The pmf is $\dfrac{n!}{x_1!\cdots x_4!}p_1^{x_1}\cdots p_4^{x_4}$.

**Step:** The unmentioned count is $x_4 = 6 - x_1 - 2 - 1 = 3 - x_1$, so $x_1$ runs from $1$ to $3$. The tuples are $(1, 2, 1, 2)$, $(2, 2, 1, 1)$ and $(3, 2, 1, 0)$.

**Step:** For $(1, 2, 1, 2)$: $\dfrac{6!}{1!\,2!\,1!\,2!}(0.4)(0.3)^2(0.2)(0.1)^2 = 180 \times 0.000072 = 0.01296$. For $(2, 2, 1, 1)$: $\dfrac{6!}{2!\,2!\,1!\,1!}(0.4)^2(0.3)^2(0.2)(0.1) = 180 \times 0.000288 = 0.05184$.

**Step:** For $(3, 2, 1, 0)$: $\dfrac{6!}{3!\,2!\,1!\,0!}(0.4)^3(0.3)^2(0.2) = 60 \times 0.001152 = 0.06912$.

**Step:** Add: $0.01296 + 0.05184 + 0.06912 = 0.13392 \approx 0.1339$.

---

:: id=multinomial-21 kp=multinomial d=5 section=multinomial-sec3
? Product reviews are rated five stars with probability $0.3$, four stars with probability $0.3$, three stars with probability $0.2$, two stars with probability $0.1$ and one star with probability $0.1$. Among $10$ reviews, find the probability that $4$ are five-star, $3$ are four-star, $1$ is three-star and the other $2$ reviews are rated two stars or fewer. Round to $4$ decimal places.

**Answer:** 0.0220
**Tolerance:** 0.0001

**Solution:**
**Step:** The question does not say how the last $2$ reviews split between two stars and one star, so we cannot use all five counts. Merge those two categories into one, "two stars or fewer", with probability $0.1 + 0.1 = 0.2$. A merged category is still a category, so the model is $X \sim \mathrm{Multinomial}\big(10, (0.3, 0.3, 0.2, 0.2)\big)$.

**Step:** The event is $(x_1, x_2, x_3, x_4) = (4, 3, 1, 2)$, and the counts add to $10$. The pmf is $\dfrac{n!}{x_1!\cdots x_4!}p_1^{x_1}\cdots p_4^{x_4}$.

**Step:** The coefficient is $\dfrac{10!}{4!\,3!\,1!\,2!} = \dfrac{3628800}{288} = 12600$.

**Step:** One order has probability $(0.3)^4(0.3)^3(0.2)(0.2)^2$. Combine the equal bases: $(0.3)^7 = 0.0002187$ and $(0.2)^3 = 0.008$, so the product is $0.0002187 \times 0.008 = 0.0000017496$.

**Step:** The answer is $12600 \times 0.0000017496 = 0.022045 \approx 0.0220$. Summing the five-category pmf over both splits of the last two reviews would give the same value.

---

:: id=multinomial-22 kp=multinomial d=4 section=multinomial-sec3
? A vending machine sells water with probability $0.35$, soda with probability $0.25$ and juice with probability $0.15$. Every other sale is a snack. Among $10$ independent sales, find the probability of $4$ waters, $3$ sodas and $2$ juices. Round to $4$ decimal places.

**Answer:** 0.0166
**Tolerance:** 0.0001

**Solution:**
**Step:** The problem lists three categories, but a sale can also be a snack, so there are four categories that must add to $1$. The snack probability is the leftover: $p_4 = 1 - 0.35 - 0.25 - 0.15 = 0.25$.

**Step:** The model is $X \sim \mathrm{Multinomial}\big(10, (0.35, 0.25, 0.15, 0.25)\big)$. The three given counts are $(4, 3, 2)$, so the snack count is $x_4 = 10 - 4 - 3 - 2 = 1$.

**Step:** The pmf is $\dfrac{n!}{x_1!\cdots x_4!}p_1^{x_1}\cdots p_4^{x_4}$, and the coefficient is $\dfrac{10!}{4!\,3!\,2!\,1!} = 12600$.

**Step:** One order has probability $(0.35)^4(0.25)^3(0.15)^2(0.25) = 0.01500625 \times 0.015625 \times 0.0225 \times 0.25 \approx 0.0000013189$. The answer is $12600 \times 0.0000013189 \approx 0.016618 \approx 0.0166$.

---

:: id=multinomial-23 kp=multinomial d=3 section=multinomial-sec4
? $X \sim \mathrm{Multinomial}\big(10, (0.1, 0.2, 0.3, 0.4)\big)$. Find $P(X_4 = 4)$. Round to $4$ decimal places.

**Answer:** 0.2508
**Tolerance:** 0.0001

**Solution:**
**Step:** Only $X_4$ is mentioned, so use its marginal distribution. Each of the $10$ trials gives outcome $4$ with probability $0.4$, independently, so $X_4 \sim B(10, 0.4)$. This avoids summing the multinomial pmf over every split of the other $6$ trials.

**Step:** The binomial pmf is $P(X = k) = \binom{n}{k}p^k(1-p)^{n-k}$. Here $n = 10$, $k = 4$ and $p = 0.4$.

**Step:** The coefficient is $\binom{10}{4} = \dfrac{10!}{4!\,6!} = 210$, and the probability of one arrangement with four hits and six misses is $(0.4)^4(0.6)^6 = 0.0256 \times 0.046656 \approx 0.0011944$.

**Step:** So $P(X_4 = 4) = 210 \times 0.0011944 \approx 0.2508$.

---

:: id=multinomial-24 kp=multinomial d=4 section=multinomial-sec4
? $X \sim \mathrm{Multinomial}\big(10, (0.1, 0.2, 0.3, 0.4)\big)$. Find $P(X_1 \ge 2)$. Round to $4$ decimal places.

**Answer:** 0.2639
**Tolerance:** 0.0001

**Solution:**
**Step:** Only $X_1$ is mentioned, so use its marginal: $X_1 \sim B(10, 0.1)$, since each trial gives outcome $1$ with probability $0.1$. The pmf is $P(X_1 = k) = \binom{10}{k}(0.1)^k(0.9)^{10-k}$.

**Step:** "At least $2$" would need $9$ terms, from $k = 2$ to $k = 10$. The complement has two terms: $P(X_1 \ge 2) = 1 - P(X_1 = 0) - P(X_1 = 1)$.

**Step:** $P(X_1 = 0) = (0.9)^{10} \approx 0.34868$ and $P(X_1 = 1) = 10(0.1)(0.9)^9 \approx 0.38742$.

**Step:** So $P(X_1 \ge 2) = 1 - 0.34868 - 0.38742 = 0.26390 \approx 0.2639$.

---

:: id=multinomial-25 kp=multinomial d=2 section=multinomial-sec1
? Someone claims that $X \sim \mathrm{Multinomial}\big(6, (0.2, 0.3, 0.5, 0.1)\big)$. Which statement is correct about $P(X_1 = 1, X_2 = 2, X_3 = 2, X_4 = 1)$?

1. It equals $\dfrac{6!}{1!\,2!\,2!\,1!}(0.2)(0.3)^2(0.5)^2(0.1) = 0.0405$
2. It equals $0.0405$ only after rescaling the counts to add to $1$
3. It cannot be found, because the counts add to $6$ and not to $1$
4. It is not defined, because the probabilities add to $1.1$ and not to $1$
5. It cannot be found, because the multinomial needs at most three categories

**Correct:** 4

**Solution:**
**Step:** A multinomial distribution needs the category probabilities to add to $1$, because every trial must give exactly one of the categories. Here $0.2 + 0.3 + 0.5 + 0.1 = 1.1$, so no such distribution exists and the probability is not defined.

**Step:** Option 1 plugs the numbers into the formula anyway, which gives a meaningless number. Option 2 rescales the counts, but the counts are fine: they add to $n = 6$ as they should.

**Step:** Option 3 mixes up the two totals: the counts must add to $n$, not to $1$, and the probabilities must add to $1$. Option 5 is false, since any number of categories is allowed.
