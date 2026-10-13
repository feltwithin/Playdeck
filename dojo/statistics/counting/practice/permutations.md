:: id=permutations-01 kp=permutations d=1 section=permutations-sec1
? Three different test signals are applied to a sensor one after another. In how many different orders can the three signals be applied?

**Answer:** 6

**Solution:**
**Step:** Recall the permutation formulas. The number of ways to arrange all $n$ different objects in order is
$$n! = n(n-1)\cdots 2 \cdot 1,$$
and the number of ways to choose and order $r$ of them is
$$P(n, r) = {}_nP_r = \frac{n!}{(n-r)!}.$$
**Step:** All $3$ different signals are used, and a different order is a different arrangement, so the answer is $3!$. The first signal can be any of $3$, the second any of the $2$ left, and the last is the $1$ left.
**Step:** Multiply the choices:

$$3! = 3 \times 2 \times 1 = 6.$$
**Step:** There are $6$ orders. For this few signals we can also list them to confirm: ABC, ACB, BAC, BCA, CAB, CBA.

---

:: id=permutations-02 kp=permutations d=2 section=permutations-sec1
? Ten circuit boards are queued for testing, and they are tested one at a time. In how many different orders can the ten boards be tested?

**Answer:** 3628800

**Solution:**
**Step:** Recall the permutation formulas. The number of ways to arrange all $n$ different objects in order is
$$n! = n(n-1)\cdots 2 \cdot 1,$$
and the number of ways to choose and order $r$ of them is
$$P(n, r) = {}_nP_r = \frac{n!}{(n-r)!}.$$
**Step:** All $10$ different boards are used and order matters, so we want the number of arrangements of $n = 10$ different objects: $n!$.
**Step:** The first test can be any of $10$ boards, the second any of the $9$ left, and so on down to $1$:

$$10! = 10 \times 9 \times 8 \times 7 \times 6 \times 5 \times 4 \times 3 \times 2 \times 1.$$
**Step:** Multiplying out gives $10! = 3\,628\,800$. Factorials grow very fast, which is why listing the orders by hand is hopeless.

---

:: id=permutations-03 kp=permutations d=1 section=permutations-sec2
? How many permutations are there of all the letters in the word MICROWAVE?

**Answer:** 362880

**Solution:**
**Step:** Recall the permutation formulas. The number of ways to arrange all $n$ different objects in order is
$$n! = n(n-1)\cdots 2 \cdot 1,$$
and the number of ways to choose and order $r$ of them is
$$P(n, r) = {}_nP_r = \frac{n!}{(n-r)!}.$$
**Step:** We rearrange all the letters, and order matters. First check for repeats: M, I, C, R, O, W, A, V, E are all different, so every rearrangement is a different permutation.
**Step:** The word has $n = 9$ letters, so the number of permutations is $9!$.
**Step:** Computing, $9! = 9 \times 8 \times 7 \times 6 \times 5 \times 4 \times 3 \times 2 \times 1 = 362\,880$.

---

:: id=permutations-04 kp=permutations d=1 section=permutations-sec3
? Evaluate ${}_{6}P_{3}$.

**Answer:** 120

**Solution:**
**Step:** The formula for permutations is ${}_nP_r = \dfrac{n!}{(n-r)!}$. Here $n = 6$ and $r = 3$.
**Step:** Substitute and cancel the tail of the factorial:

$$\frac{6!}{3!} = \frac{6 \cdot 5 \cdot 4 \cdot 3!}{3!} = 6 \cdot 5 \cdot 4.$$
**Step:** Multiplying, $6 \cdot 5 = 30$ and $30 \cdot 4 = 120$. So ${}_6P_3 = 120$.

---

:: id=permutations-05 kp=permutations d=1 section=permutations-sec4
? Evaluate $P(12, 4)$.

**Answer:** 11880

**Solution:**
**Step:** $P(12, 4)$ is another way to write ${}_{12}P_4$, with $n = 12$ and $r = 4$. We use $P(n, r) = \dfrac{n!}{(n-r)!}$.
**Step:** Substituting and cancelling the common $8!$:

$$\frac{12!}{8!} = 12 \cdot 11 \cdot 10 \cdot 9.$$
**Step:** Multiply step by step: $12 \cdot 11 = 132$, then $132 \cdot 10 = 1320$, then $1320 \cdot 9 = 11\,880$.

---

:: id=permutations-06 kp=permutations d=2 section=permutations-sec4
? Evaluate $P(9, 7)$.

**Answer:** 181440

**Solution:**
**Step:** Here $n = 9$ and $r = 7$, so $P(9, 7) = \dfrac{9!}{(9-7)!} = \dfrac{9!}{2!}$.
**Step:** Instead of expanding all of $9!$, remember that $r = 7$ means seven factors counting down from $9$:

$$9 \cdot 8 \cdot 7 \cdot 6 \cdot 5 \cdot 4 \cdot 3.$$
**Step:** Multiply in stages: $9 \cdot 8 = 72$, $72 \cdot 7 = 504$, $504 \cdot 6 = 3024$, $3024 \cdot 5 = 15\,120$, $15\,120 \cdot 4 = 60\,480$, $60\,480 \cdot 3 = 181\,440$.
**Step:** Check with the fraction: $9! = 362\,880$ and $362\,880 / 2 = 181\,440$, the same.

---

:: id=permutations-07 kp=permutations d=2 section=permutations-sec3
? Evaluate ${}_{200}P_{0}$.

**Answer:** 1

**Solution:**
**Step:** Use ${}_nP_r = \dfrac{n!}{(n-r)!}$ with $n = 200$ and $r = 0$. Nothing is being chosen.
**Step:** Substituting gives $\dfrac{200!}{(200-0)!} = \dfrac{200!}{200!}$.
**Step:** A number divided by itself is $1$, so ${}_{200}P_0 = 1$. This agrees with the idea that there is exactly one way to choose nothing: do nothing.

---

:: id=permutations-08 kp=permutations d=1 section=permutations-sec5
? Eleven runners enter a race. Assuming there are no ties, in how many ways can the gold, silver and bronze medals be awarded?

**Answer:** 990

**Solution:**
**Step:** Recall the number of ways to choose and order $r$ objects from $n$ different ones:
$$P(n, r) = {}_nP_r = \frac{n!}{(n-r)!}.$$
**Step:** Gold, silver and bronze are different medals, so order matters. We choose and order $r = 3$ runners from $n = 11$, which is a permutation.
**Step:** Fill the medals one at a time: $11$ runners can win gold, then $10$ remain for silver, then $9$ for bronze:

$$P(11, 3) = 11 \cdot 10 \cdot 9.$$
**Step:** Multiplying, $11 \cdot 10 = 110$ and $110 \cdot 9 = 990$. There are $990$ ways.

---

:: id=permutations-09 kp=permutations d=2 section=permutations-sec5
? A technician has $8$ different test routines and must choose $4$ of them to run in a fixed sequence. How many different 4-routine sequences are possible?

**Answer:** 1680

**Solution:**
**Step:** Recall the number of ways to choose and order $r$ objects from $n$ different ones:
$$P(n, r) = {}_nP_r = \frac{n!}{(n-r)!}.$$
**Step:** A sequence is ordered, so running routine A before B differs from B before A. We choose $r = 4$ routines from $n = 8$ and order them: a permutation.
**Step:** The slot method: $8$ options for the first position, $7$ for the second, $6$ for the third and $5$ for the fourth:

$$P(8, 4) = 8 \cdot 7 \cdot 6 \cdot 5.$$
**Step:** Multiplying, $8 \cdot 7 = 56$, $56 \cdot 6 = 336$ and $336 \cdot 5 = 1680$ sequences.

---

:: id=permutations-10 kp=permutations d=2 section=permutations-sec6
? A dashboard has $3$ different panels, and a designer has $20$ widgets to choose from. Each panel shows one widget, and no widget is used twice. In how many ways can the panels be filled?

**Answer:** 6840

**Solution:**
**Step:** Recall the number of ways to choose and order $r$ objects from $n$ different ones:
$$P(n, r) = {}_nP_r = \frac{n!}{(n-r)!}.$$
**Step:** The panels are different, so putting widget A in panel 1 and B in panel 2 differs from the reverse. Order matters, so we use a permutation with $n = 20$ and $r = 3$.
**Step:** Panel 1 has $20$ choices, panel 2 has $19$ left, and panel 3 has $18$ left:

$$P(20, 3) = 20 \cdot 19 \cdot 18.$$
**Step:** Multiply: $20 \cdot 19 = 380$ and $380 \cdot 18 = 6840$. There are $6840$ ways.

---

:: id=permutations-11 kp=permutations d=2 section=permutations-sec5
? In a contest, $12$ teams compete. In how many different ways can the first, second and third prizes be awarded, if no two teams tie?

**Answer:** 1320

**Solution:**
**Step:** Recall the number of ways to choose and order $r$ objects from $n$ different ones:
$$P(n, r) = {}_nP_r = \frac{n!}{(n-r)!}.$$
**Step:** The prizes are ranked, so order matters. We pick and order $r = 3$ teams from $n = 12$: $P(12, 3)$.
**Step:** The first prize has $12$ candidates, the second prize $11$ and the third prize $10$:

$$12 \cdot 11 \cdot 10.$$
**Step:** Multiply: $12 \cdot 11 = 132$, and $132 \cdot 10 = 1320$ ways to award the prizes.

---

:: id=permutations-12 kp=permutations d=3 section=permutations-sec1
? A rack has $5$ pairs of connectors. Each pair always stays together, and the order of the two connectors inside a pair is fixed. In how many different ways can the $5$ pairs be arranged along the rack?

**Answer:** 120

**Solution:**
**Step:** Recall that $n$ different objects can be arranged in order in
$$n! = n(n-1)\cdots 2 \cdot 1$$
ways, and that objects forced to stay together can be treated as a single object.
**Step:** Because each pair stays together and its inside order is fixed, we can treat each pair as one object. The question becomes: in how many orders can $5$ different objects be arranged?
**Step:** Arranging $n = 5$ different objects in a row gives $n!$: the first position can hold any of $5$ pairs, the next any of $4$, and so on.
**Step:** Multiply:

$$5! = 5 \times 4 \times 3 \times 2 \times 1 = 120.$$
**Step:** There are $120$ arrangements. The inside order of each pair does not add anything, because it is fixed.

---

:: id=permutations-13 kp=permutations d=3 section=permutations-sec6
? A factory schedules $4$ different products, in order, on its line. There are $15$ products to choose from. Fill in the setup for the number of schedules.

**Template:** $\dfrac{\blank{15}!}{\blank{11}!}$

**Solution:**
**Step:** The schedule is ordered, so we use a permutation with $n = 15$ products and $r = 4$ slots, and $P(n, r) = \dfrac{n!}{(n-r)!}$.
**Step:** The numerator is $n! = 15!$. The denominator is $(n-r)! = (15-4)! = 11!$, which is where the blanks come from.
**Step:** Cancel the common $11!$ from the top and bottom:

$$\frac{15!}{11!} = 15 \cdot 14 \cdot 13 \cdot 12.$$
**Step:** Multiplying, $15 \cdot 14 = 210$, $210 \cdot 13 = 2730$ and $2730 \cdot 12 = 32\,760$ schedules.

---

:: id=permutations-14 kp=permutations d=3 section=permutations-sec5
? A committee ranks the top $3$ of $14$ designs: first, second and third. Fill in the number of options for each rank.

**Template:** $\blank{14} \times \blank{13} \times \blank{12}$

**Solution:**
**Step:** Recall the rule of product for choices made one after another, and the permutation count it gives:
$$\text{total} = m_1 \times m_2 \times \cdots, \qquad P(n, r) = \frac{n!}{(n-r)!}.$$
**Step:** The ranks are different, so order matters. We fill the three ranks one by one with the slot method, remembering that a design already ranked cannot be used again.
**Step:** The first rank can go to any of the $14$ designs. Then $13$ designs remain for the second rank, and $12$ remain for the third rank.
**Step:** Multiply the slots (this is $P(14, 3)$):

$$14 \times 13 \times 12 = 182 \times 12 = 2184.$$
**Step:** There are $2184$ possible rankings. Notice that we stop after three factors and never expand $14!$.

---

:: id=permutations-15 kp=permutations d=4 section=permutations-sec4
? Evaluate $P(18, 5)$.

**Answer:** 1028160

**Solution:**
**Step:** We have $n = 18$ and $r = 5$, so $P(18, 5) = \dfrac{18!}{13!}$. Because $r = 5$, the cancelled fraction has just five factors counting down from $18$.
**Step:** Write them:

$$P(18, 5) = 18 \cdot 17 \cdot 16 \cdot 15 \cdot 14.$$
**Step:** Multiply in stages: $18 \cdot 17 = 306$, then $306 \cdot 16 = 4896$, then $4896 \cdot 15 = 73\,440$.
**Step:** Finally $73\,440 \cdot 14 = 1\,028\,160$. Check the size: five factors between $14$ and $18$ give about $16^5 \approx 1\,000\,000$, which matches.

---

:: id=permutations-16 kp=permutations d=4 section=permutations-sec6
? A scheduler has $24$ different jobs. The next shift will run $6$ of them, one in each of $6$ distinct time slots. How many different shift lineups are possible?

**Answer:** 96909120

**Solution:**
**Step:** Recall the number of ways to choose and order $r$ objects from $n$ different ones:
$$P(n, r) = {}_nP_r = \frac{n!}{(n-r)!}.$$
**Step:** The time slots are different, so the order of the jobs matters. We choose and order $r = 6$ jobs from $n = 24$: a permutation $P(24, 6)$.
**Step:** The first slot has $24$ choices, then $23$, $22$, $21$, $20$ and $19$ choices remain, so

$$P(24, 6) = 24 \cdot 23 \cdot 22 \cdot 21 \cdot 20 \cdot 19.$$
**Step:** Multiply in stages: $24 \cdot 23 = 552$, $552 \cdot 22 = 12\,144$, $12\,144 \cdot 21 = 255\,024$.
**Step:** Then $255\,024 \cdot 20 = 5\,100\,480$ and $5\,100\,480 \cdot 19 = 96\,909\,120$ lineups.
**Step:** Sanity check: six factors of about $21$ give roughly $21^6 \approx 8.6 \times 10^7$, close to the answer.

---

:: id=permutations-17 kp=permutations d=5 section=permutations-sec1
? A technician must inspect all $4$ stations on line A and all $5$ stations on line B. The technician finishes line A completely before starting line B, and may visit the stations within each line in any order. How many different inspection routes are there?

**Answer:** 2880

**Solution:**
**Step:** Recall the rule of product for stages done one after another, and the count of orderings of $n$ different objects:
$$\text{total} = m_1 \times m_2, \qquad n! = n(n-1)\cdots 2 \cdot 1.$$
**Step:** The route has two stages: first an order of the $4$ stations of line A, and *then* an order of the $5$ stations of line B. The stages are independent, so we count each stage and multiply (rule of product).
**Step:** Line A: all $4$ different stations are arranged in order, so there are $4! = 24$ orders.
**Step:** Line B: all $5$ different stations are arranged in order, so there are $5! = 120$ orders.
**Step:** Every order for line A can be followed by every order for line B, so

$$4! \times 5! = 24 \times 120 = 2880.$$
**Step:** There are $2880$ routes. Note that it is not $9!$: that would also count routes that mix the two lines, which the technician does not do.

---

:: id=permutations-18 kp=permutations d=4 section=permutations-sec4
? Evaluate ${}_{25}P_4$.

**Answer:** 303600

**Solution:**
**Step:** Here $n = 25$ and $r = 4$, so ${}_{25}P_4 = \dfrac{25!}{21!}$. The cancellation leaves four factors counting down from $25$.
**Step:** Write them:

$${}_{25}P_4 = 25 \cdot 24 \cdot 23 \cdot 22.$$
**Step:** Multiply: $25 \cdot 24 = 600$, then $600 \cdot 23 = 13\,800$.
**Step:** Finally $13\,800 \cdot 22 = 303\,600$. Check: four factors near $23.5$ give about $23.5^4 \approx 305\,000$, which matches.
