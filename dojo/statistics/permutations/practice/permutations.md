:: id=permutations-04 kp=permutations d=1 section=permutations-sec1
? Evaluate ${}_{6}P_{3}$.

**Answer:** 120

**Solution:**
**Step:** The formula for permutations is ${}_nP_r = \dfrac{n!}{(n-r)!}$. Here $n = 6$ and $r = 3$.
**Step:** Substitute and cancel the tail of the factorial:

$$\frac{6!}{3!} = \frac{6 \cdot 5 \cdot 4 \cdot 3!}{3!} = 6 \cdot 5 \cdot 4.$$
**Step:** Multiplying, $6 \cdot 5 = 30$ and $30 \cdot 4 = 120$. So ${}_6P_3 = 120$.

---

:: id=permutations-05 kp=permutations d=1 section=permutations-sec2
? Evaluate $P(12, 4)$.

**Answer:** 11880

**Solution:**
**Step:** $P(12, 4)$ is another way to write ${}_{12}P_4$, with $n = 12$ and $r = 4$. We use $P(n, r) = \dfrac{n!}{(n-r)!}$.
**Step:** Substituting and cancelling the common $8!$:

$$\frac{12!}{8!} = 12 \cdot 11 \cdot 10 \cdot 9.$$
**Step:** Multiply step by step: $12 \cdot 11 = 132$, then $132 \cdot 10 = 1320$, then $1320 \cdot 9 = 11\,880$.

---

:: id=permutations-06 kp=permutations d=2 section=permutations-sec2
? Evaluate $P(9, 7)$.

**Answer:** 181440

**Solution:**
**Step:** Here $n = 9$ and $r = 7$, so $P(9, 7) = \dfrac{9!}{(9-7)!} = \dfrac{9!}{2!}$.
**Step:** Instead of expanding all of $9!$, remember that $r = 7$ means seven factors counting down from $9$:

$$9 \cdot 8 \cdot 7 \cdot 6 \cdot 5 \cdot 4 \cdot 3.$$
**Step:** Multiply in stages: $9 \cdot 8 = 72$, $72 \cdot 7 = 504$, $504 \cdot 6 = 3024$, $3024 \cdot 5 = 15\,120$, $15\,120 \cdot 4 = 60\,480$, $60\,480 \cdot 3 = 181\,440$.
**Step:** Check with the fraction: $9! = 362\,880$ and $362\,880 / 2 = 181\,440$, the same.

---

:: id=permutations-07 kp=permutations d=2 section=permutations-sec1
? Evaluate ${}_{200}P_{0}$.

**Answer:** 1

**Solution:**
**Step:** Use ${}_nP_r = \dfrac{n!}{(n-r)!}$ with $n = 200$ and $r = 0$. Nothing is being chosen.
**Step:** Substituting gives $\dfrac{200!}{(200-0)!} = \dfrac{200!}{200!}$.
**Step:** A number divided by itself is $1$, so ${}_{200}P_0 = 1$. This agrees with the idea that there is exactly one way to choose nothing: do nothing.

---

:: id=permutations-08 kp=permutations d=1 section=permutations-sec3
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

:: id=permutations-09 kp=permutations d=2 section=permutations-sec3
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

:: id=permutations-10 kp=permutations d=2 section=permutations-sec4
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

:: id=permutations-11 kp=permutations d=2 section=permutations-sec3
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

:: id=permutations-13 kp=permutations d=3 section=permutations-sec4
? A factory schedules $4$ different products, in order, on its line. There are $15$ products to choose from. Fill in the setup for the number of schedules.

**Template:** $\dfrac{\blank{15}!}{\blank{11}!}$

**Solution:**
**Step:** The schedule is ordered, so we use a permutation with $n = 15$ products and $r = 4$ slots, and $P(n, r) = \dfrac{n!}{(n-r)!}$.
**Step:** The numerator is $n! = 15!$. The denominator is $(n-r)! = (15-4)! = 11!$, which is where the blanks come from.
**Step:** Cancel the common $11!$ from the top and bottom:

$$\frac{15!}{11!} = 15 \cdot 14 \cdot 13 \cdot 12.$$
**Step:** Multiplying, $15 \cdot 14 = 210$, $210 \cdot 13 = 2730$ and $2730 \cdot 12 = 32\,760$ schedules.

---

:: id=permutations-14 kp=permutations d=3 section=permutations-sec3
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

:: id=permutations-15 kp=permutations d=4 section=permutations-sec2
? Evaluate $P(18, 5)$.

**Answer:** 1028160

**Solution:**
**Step:** We have $n = 18$ and $r = 5$, so $P(18, 5) = \dfrac{18!}{13!}$. Because $r = 5$, the cancelled fraction has just five factors counting down from $18$.
**Step:** Write them:

$$P(18, 5) = 18 \cdot 17 \cdot 16 \cdot 15 \cdot 14.$$
**Step:** Multiply in stages: $18 \cdot 17 = 306$, then $306 \cdot 16 = 4896$, then $4896 \cdot 15 = 73\,440$.
**Step:** Finally $73\,440 \cdot 14 = 1\,028\,160$. Check the size: five factors between $14$ and $18$ give about $16^5 \approx 1\,000\,000$, which matches.

---

:: id=permutations-16 kp=permutations d=4 section=permutations-sec4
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

:: id=permutations-18 kp=permutations d=4 section=permutations-sec2
? Evaluate ${}_{25}P_4$.

**Answer:** 303600

**Solution:**
**Step:** Here $n = 25$ and $r = 4$, so ${}_{25}P_4 = \dfrac{25!}{21!}$. The cancellation leaves four factors counting down from $25$.
**Step:** Write them:

$${}_{25}P_4 = 25 \cdot 24 \cdot 23 \cdot 22.$$
**Step:** Multiply: $25 \cdot 24 = 600$, then $600 \cdot 23 = 13\,800$.
**Step:** Finally $13\,800 \cdot 22 = 303\,600$. Check: four factors near $23.5$ give about $23.5^4 \approx 305\,000$, which matches.

---

:: id=permutations-19 kp=permutations d=3 section=permutations-sec1
? Evaluate ${}_9P_4$.

**Answer:** 3024

**Solution:**
**Step:** Recall the number of ways to choose and order $r$ of $n$ different objects: ${}_nP_r = \dfrac{n!}{(n-r)!}$.
**Step:** Here $n = 9$ and $r = 4$, so ${}_9P_4 = \dfrac{9!}{5!}$.
**Step:** The $5!$ cancels the tail $5 \cdot 4 \cdot 3 \cdot 2 \cdot 1$ of $9!$, leaving $r = 4$ factors counting down from $9$: $9 \cdot 8 \cdot 7 \cdot 6$.
**Step:** Multiply: $9 \cdot 8 = 72$, $72 \cdot 7 = 504$ and $504 \cdot 6 = 3024$.

---

:: id=permutations-20 kp=permutations d=3 section=permutations-sec1
? Evaluate ${}_8P_8$.

**Answer:** 40320

**Solution:**
**Step:** Recall the number of ways to choose and order $r$ of $n$ different objects: ${}_nP_r = \dfrac{n!}{(n-r)!}$.
**Step:** Here $n = r = 8$, so ${}_8P_8 = \dfrac{8!}{(8-8)!} = \dfrac{8!}{0!}$.
**Step:** By definition $0! = 1$, so the fraction is just $8!$. This makes sense: choosing and ordering all $8$ objects is the same as arranging all of them.
**Step:** $8! = 8 \times 7 \times 6 \times 5 \times 4 \times 3 \times 2 \times 1 = 40\,320$.

---

:: id=permutations-21 kp=permutations d=3 section=permutations-sec2
? Evaluate $P(20, 3)$.

**Answer:** 6840

**Solution:**
**Step:** Recall that $P(n, r)$ is another way of writing ${}_nP_r = \dfrac{n!}{(n-r)!}$, the number of ways to choose and order $r$ of $n$ different objects.
**Step:** Here $n = 20$ and $r = 3$, so $P(20, 3) = \dfrac{20!}{17!}$.
**Step:** Cancelling $17!$ leaves three factors counting down from $20$: $20 \cdot 19 \cdot 18$.
**Step:** Multiply: $20 \cdot 19 = 380$ and $380 \cdot 18 = 6840$.

---

:: id=permutations-22 kp=permutations d=3 section=permutations-sec3
? Eight drones enter a race, and there are no ties. In how many ways can the first, second and third places be awarded?

**Answer:** 336

**Solution:**
**Step:** Recall the number of ways to choose and order $r$ of $n$ different objects: $P(n, r) = \dfrac{n!}{(n-r)!}$.
**Step:** The three places are different, so swapping two drones between places gives a different result: order matters. We choose and order $r = 3$ of the $n = 8$ drones.
**Step:** Fill the places one at a time: $8$ drones can win first place, then $7$ are left for second and $6$ for third.
**Step:** $P(8, 3) = 8 \cdot 7 \cdot 6 = 336$ ways to award the places.

---

:: id=permutations-23 kp=permutations d=4 section=permutations-sec3
? A relay team needs $6$ runners, and the order in which they run matters. The coach has $9$ runners to choose from. How many different running orders are possible?

**Answer:** 60480

**Solution:**
**Step:** Recall the number of ways to choose and order $r$ of $n$ different objects: $P(n, r) = \dfrac{n!}{(n-r)!}$.
**Step:** Each leg of the relay is a different position, so order matters, and a runner can only run once. We choose and order $r = 6$ of $n = 9$ runners.
**Step:** $P(9, 6) = \dfrac{9!}{3!}$, which is six factors counting down from $9$: $9 \cdot 8 \cdot 7 \cdot 6 \cdot 5 \cdot 4$.
**Step:** Multiply in stages: $9 \cdot 8 \cdot 7 \cdot 6 = 3024$, then $3024 \cdot 5 = 15\,120$, then $15\,120 \cdot 4 = 60\,480$.
**Step:** Check with the fraction form: $9! = 362\,880$ and $3! = 6$, and $362\,880 \div 6 = 60\,480$, which matches.

---

:: id=permutations-24 kp=permutations d=3 section=permutations-sec4
? A radio station has $28$ songs to choose from for a $3$-song sequence, and the order of the songs matters. How many different sequences are possible?

**Answer:** 19656

**Solution:**
**Step:** Recall the number of ways to choose and order $r$ of $n$ different objects: $P(n, r) = \dfrac{n!}{(n-r)!}$.
**Step:** A sequence is ordered, and a song is used at most once, so this is a permutation with $n = 28$ and $r = 3$.
**Step:** With a large pool, never expand $28!$. Write only the three factors counting down from $28$: $28 \cdot 27 \cdot 26$.
**Step:** Multiply: $28 \cdot 27 = 756$ and $756 \cdot 26 = 19\,656$ sequences.

---

:: id=permutations-25 kp=permutations d=4 section=permutations-sec4
? A club of $40$ members elects a president, a vice-president, a secretary and a treasurer. No member can hold two offices. In how many ways can the four offices be filled?

**Answer:** 2193360

**Solution:**
**Step:** Recall the number of ways to choose and order $r$ of $n$ different objects: $P(n, r) = \dfrac{n!}{(n-r)!}$.
**Step:** The four offices are different roles, so giving two people swapped offices is a different outcome: order matters. We choose and order $r = 4$ of $n = 40$ members.
**Step:** $P(40, 4) = \dfrac{40!}{36!}$, which leaves the four factors $40 \cdot 39 \cdot 38 \cdot 37$.
**Step:** Multiply in stages: $40 \cdot 39 = 1560$, then $1560 \cdot 38 = 59\,280$, then $59\,280 \cdot 37 = 2\,193\,360$.
**Step:** Check the size: four factors near $38.5$ give about $38.5^4 \approx 2\,200\,000$, which matches.
