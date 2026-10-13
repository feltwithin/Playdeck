---
topic: permutations
title: Permutations
order: 102
kps:
  - key: permutations
    title: Ordered selections, P(n, r)
    prerequisites: [ordering-objects/ordering-objects]
---

# Lesson: full
:: id=permutations-lesson minutes=35 title="Permutations"

## Choosing and ordering only some objects: P(n, r)
:: role=tutorial kp=permutations

Often we use only some of the objects. Suppose $5$ prototype boards are available and we place $3$ of them in a rack with $3$ slots. The order matters, because slot 1, slot 2 and slot 3 are different. Fill the slots one at a time:

$$5 \times 4 \times 3 = 60.$$

In general, the number of permutations of $n$ objects taken $r$ at a time is $r$ factors, starting at $n$ and counting down:

$$P(n, r) = n(n-1)\cdots(n-r+1) = \frac{n!}{(n-r)!}.$$

The fraction form works because dividing by $(n-r)!$ cancels the tail of $n!$ that we do not use. For our boards,

$$P(5, 3) = \frac{5!}{2!} = \frac{5 \cdot 4 \cdot 3 \cdot 2!}{2!} = 60.$$

The same quantity is also written ${}_nP_r$. Two special cases are worth remembering: $P(n, 0) = 1$ (there is one way to choose nothing) and $P(n, n) = n!$.

---

## Example: evaluating a permutation
:: role=example kp=permutations id=permutations-sec1

Evaluate ${}_{12}P_2$.

**Read the problem.** We are given $n = 12$ and $r = 2$, so we use $P(n, r) = \dfrac{n!}{(n-r)!}$.

**Substitute.**

$$ {}_{12}P_2 = \frac{12!}{(12-2)!} = \frac{12!}{10!}.$$

**Cancel the common tail.** Write $12! = 12 \cdot 11 \cdot 10!$. The $10!$ on top and bottom cancels:

$$\frac{12 \cdot 11 \cdot 10!}{10!} = 12 \cdot 11 = 132.$$

**Conclusion.** ${}_{12}P_2 = 132$. As a check, this is two factors starting at $12$, as expected for $r = 2$.

---

:: role=check kp=permutations id=permutations-lesson-check-3
? Evaluate ${}_{10}P_3$.

**Answer:** 720

**Solution:**
**Step:** Recall the number of ways to choose and order $r$ of $n$ different objects: $P(n, r) = {}_nP_r = \dfrac{n!}{(n-r)!}$. With $n = 10$ and $r = 3$ we want three factors counting down from $10$: $\dfrac{10!}{7!} = 10 \cdot 9 \cdot 8 = 720$, because the $7!$ cancels the rest of $10!$.

---

:: role=check kp=permutations id=permutations-lesson-check-3b
? Evaluate ${}_{9}P_5$.

**Answer:** 15120

**Solution:**
**Step:** Recall the number of ways to choose and order $r$ of $n$ different objects: $P(n, r) = {}_nP_r = \dfrac{n!}{(n-r)!}$. Here $n = 9$ and $r = 5$, so we multiply five factors counting down from $9$: $\dfrac{9!}{4!} = 9 \cdot 8 \cdot 7 \cdot 6 \cdot 5 = 15\,120$.

---

## Other notation for permutations
:: role=tutorial kp=permutations

You will see the same quantity written in several ways:

$${}_nP_r = {}^nP_r = P(n, r).$$

They all mean $\dfrac{n!}{(n-r)!}$. Calculators often label it $nPr$. When you meet a new notation, translate it back to $n$ and $r$ first, then use the formula.

---

## Example: permutation written as P(n, r)
:: role=example kp=permutations id=permutations-sec2

Evaluate $P(10, 4)$.

**Translate.** $P(10, 4)$ is the same as ${}_{10}P_4$, so $n = 10$ and $r = 4$.

**Substitute and cancel.**

$$P(10, 4) = \frac{10!}{6!} = \frac{10 \cdot 9 \cdot 8 \cdot 7 \cdot 6!}{6!} = 10 \cdot 9 \cdot 8 \cdot 7.$$

**Multiply.** $10 \cdot 9 = 90$, then $90 \cdot 8 = 720$, then $720 \cdot 7 = 5040$.

**Conclusion.** $P(10, 4) = 5040$.

---

:: role=check kp=permutations id=permutations-lesson-check-4
? Evaluate $P(13, 3)$.

**Answer:** 1716

**Solution:**
**Step:** Recall $P(n, r) = \dfrac{n!}{(n-r)!}$. $P(13, 3)$ means $n = 13$ and $r = 3$, so it is $\dfrac{13!}{10!} = 13 \cdot 12 \cdot 11$. Multiplying, $13 \cdot 12 = 156$ and $156 \cdot 11 = 1716$.

---

:: role=check kp=permutations id=permutations-lesson-check-4b
? Evaluate $P(8, 6)$.

**Answer:** 20160

**Solution:**
**Step:** Recall $P(n, r) = \dfrac{n!}{(n-r)!}$. Here $n = 8$ and $r = 6$, so we multiply six factors counting down from $8$: $8 \cdot 7 \cdot 6 \cdot 5 \cdot 4 \cdot 3$. Step by step, $8 \cdot 7 = 56$, then $\cdot 6 = 336$, then $\cdot 5 = 1680$, then $\cdot 4 = 6720$, then $\cdot 3 = 20\,160$.

---

## Ordered selections from a small group
:: role=tutorial kp=permutations

The formula becomes a tool for word problems when you can spot the two numbers.

- $n$ is how many objects you are choosing **from**.
- $r$ is how many **positions** you are filling, where each position is different (first place, second place, slot 1, slot 2, and so on).

The cue for a permutation is that **swapping two chosen objects gives a different result**. Giving the gold medal to Ann and silver to Ben is not the same as gold to Ben and silver to Ann.

---

## Example: ranking some of a small group
:: role=example kp=permutations id=permutations-sec3

A lab has $9$ prototype boards. The $4$ best are to be ranked first, second, third and fourth. In how many ways can the ranking be made?

**Read the problem.** We choose $4$ boards *and* put them in order, since first place and second place are different. Order matters, so we use a permutation with $n = 9$ boards and $r = 4$ ranks.

**Apply the formula.**

$$P(9, 4) = \frac{9!}{5!} = \frac{9 \cdot 8 \cdot 7 \cdot 6 \cdot 5!}{5!} = 9 \cdot 8 \cdot 7 \cdot 6.$$

**Multiply.** $9 \cdot 8 = 72$, $72 \cdot 7 = 504$, $504 \cdot 6 = 3024$.

**Conclusion.** There are $3024$ possible rankings.

---

:: role=check kp=permutations id=permutations-lesson-check-5
? A line has $3$ different inspection stations in a row. There are $8$ inspectors, and each station gets one different inspector. In how many ways can the stations be staffed?

**Answer:** 336

**Solution:**
**Step:** Recall the number of ways to choose and order $r$ of $n$ different objects: $P(n, r) = \dfrac{n!}{(n-r)!}$. The stations are different, so swapping two inspectors gives a new arrangement: order matters. We fill $r = 3$ stations from $n = 8$ inspectors, so $P(8, 3) = 8 \cdot 7 \cdot 6 = 336$.

---

:: role=check kp=permutations id=permutations-lesson-check-5b
? A mast has $4$ different mounting positions. There are $6$ antennas, and each position receives one different antenna. In how many ways can the mast be fitted?

**Answer:** 360

**Solution:**
**Step:** Recall the number of ways to choose and order $r$ of $n$ different objects: $P(n, r) = \dfrac{n!}{(n-r)!}$. The four positions are different, so order matters. We choose and place $r = 4$ antennas from $n = 6$: $P(6, 4) = 6 \cdot 5 \cdot 4 \cdot 3 = 360$.

---

## Ordered selections from a large group
:: role=tutorial kp=permutations

Nothing changes when the group is large. The numbers are bigger, but cancelling the tail of the factorial means we multiply only $r$ numbers, never all of $n!$. Do not expand $25!$: for $r = 3$, write the three factors $25 \cdot 24 \cdot 23$ and stop.

---

## Example: assigning distinct roles from a large group
:: role=example kp=permutations id=permutations-sec4

A company has $25$ engineers. A project needs a lead, a deputy and a safety officer, three different roles, each held by a different engineer. In how many ways can the roles be filled?

**Read the problem.** The roles are different, so assigning Ana as lead and Ben as deputy differs from the reverse. Order matters: $n = 25$, $r = 3$.

**Count with the slot method.** Lead: $25$ choices. Deputy: $24$ remain. Safety officer: $23$ remain.

$$P(25, 3) = 25 \cdot 24 \cdot 23 = 600 \cdot 23 = 13\,800.$$

**Conclusion.** There are $13\,800$ ways to fill the roles.

---

:: role=check kp=permutations id=permutations-lesson-check-6
? From $40$ applicants, a first, second and third finalist are ranked. In how many ways can the finalists be ranked?

**Answer:** 59280

**Solution:**
**Step:** Recall the number of ways to choose and order $r$ of $n$ different objects: $P(n, r) = \dfrac{n!}{(n-r)!}$. The ranks are different, so order matters, with $n = 40$ and $r = 3$. The slot method gives $40 \cdot 39 \cdot 38$: $40 \cdot 39 = 1560$, and $1560 \cdot 38 = 59\,280$.

---

:: role=check kp=permutations id=permutations-lesson-check-6b
? A plant has $12$ test chambers. Five different jobs, labelled in order, are each assigned to a different chamber. In how many ways can the jobs be assigned?

**Answer:** 95040

**Solution:**
**Step:** Recall the number of ways to choose and order $r$ of $n$ different objects: $P(n, r) = \dfrac{n!}{(n-r)!}$. Each job goes to one chamber, and the jobs are different, so order matters. We fill $r = 5$ jobs from $n = 12$ chambers: $12 \cdot 11 \cdot 10 \cdot 9 \cdot 8 = 95\,040$.

---

# Lesson: recap
:: id=permutations-recap minutes=3 title="Permutations: recap"

## Permutations
:: role=tutorial kp=permutations

Order matters. Choosing and arranging $r$ of $n$ different objects in $r$ positions gives $P(n, r) = \dfrac{n!}{(n-r)!}$ ways, which is $r$ factors counting down from $n$. It is also written ${}_nP_r$. The cue: swapping two chosen objects gives a different result.

---

## Example: permutations
:: role=example kp=permutations

Rank the top $3$ of $12$ designs: $P(12, 3) = 12 \cdot 11 \cdot 10 = 1320$ ways.
