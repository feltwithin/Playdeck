---
topic: counting
title: Counting Techniques
order: 100
kps:
  - key: multiplication-rule
    title: The rules of sum and product
    prerequisites: []
  - key: permutations
    title: Arrangements and ordered selections (n! and P(n, r))
    prerequisites: [multiplication-rule]
  - key: permutations-of-similar-objects
    title: Arrangements when some objects are identical
    prerequisites: [permutations]
  - key: combinations
    title: Selections where order does not matter
    prerequisites: [permutations]
---

# Lesson: full
:: id=counting-lesson minutes=100 title="Counting techniques"

## Why we count
:: role=tutorial kp=multiplication-rule

Many probabilities come down to one question: *how many ways can this happen?* If a lot of $N$ sensors is sampled, how many different samples are there? How many distinct serial numbers can a product line use? How many orders can a technician test the boards in?

Listing the possibilities one by one works for tiny cases and becomes hopeless fast. This lesson builds the tools that count them without listing: the rules of sum and product, permutations, permutations with identical objects, and combinations. Each tool answers a different kind of "how many ways" question, and the skill is to recognise which question you are asked.

---

## The rule of sum: "this or that"
:: role=tutorial kp=multiplication-rule

A technician needs **one** probe for a job. The bench holds $3$ temperature probes and $4$ pressure probes. Picking a probe means choosing *either* a temperature probe *or* a pressure probe, never both. The choices are separate piles, so we just add them up:

$$3 + 4 = 7 \text{ choices.}$$

**Rule of sum.** If you must pick one item from either a group of $m$ items **or** a different group of $n$ items, and no item is in both groups, there are $m + n$ choices. It extends to any number of groups: add all their sizes.

The cue is the word **or**: you take from one group *instead of* another.

---

## Example: choosing one item from several groups
:: role=example kp=multiplication-rule id=multiplication-rule-sec1

A lab bench holds $3$ temperature probes, $5$ pressure probes and $2$ humidity probes. A technician grabs a single probe for a job. How many choices does the technician have?

**Read the problem.** One probe is taken, and it is a temperature probe *or* a pressure probe *or* a humidity probe. The word "or" tells us to use the **rule of sum**.

**Add the group sizes.** The groups do not overlap, since a probe has one type, so no probe is counted twice:

$$3 + 5 + 2 = 10.$$

**Conclusion.** The technician has $10$ choices.

---

:: role=check kp=multiplication-rule id=multiplication-rule-lesson-check-1
? A parts bin holds $6$ type-A fuses, $4$ type-B fuses, $7$ type-C fuses and $1$ type-D fuse. An engineer takes one fuse. How many choices are there?

**Answer:** 18

**Solution:**
**Step:** Recall the rule of sum: if a task is done in one of several separate groups of ways, the total is $m_1 + m_2 + \cdots$. One fuse is taken, and it is type A *or* B *or* C *or* D, so we add the group sizes. The fuses are in separate groups, so none is counted twice: $6 + 4 + 7 + 1 = 18$ choices.

---

:: role=check kp=multiplication-rule id=multiplication-rule-lesson-check-1b
? A firmware release can be tagged stable ($4$ builds), beta ($3$ builds) or nightly ($9$ builds). A tester downloads exactly one build. How many builds can the tester choose from?

**Answer:** 16

**Solution:**
**Step:** Recall the rule of sum: if a task is done in one of several separate groups of ways, the total is $m_1 + m_2 + \cdots$. The tester picks one build from the stable group *or* the beta group *or* the nightly group, so the rule of sum applies. A build has one tag, so the groups do not overlap: $4 + 3 + 9 = 16$ builds.

---

## The rule of product: "this and that"
:: role=tutorial kp=multiplication-rule

Now suppose an order for a VS-100 sensor needs a housing colour **and** a cable length. There are $3$ colours and $2$ cable lengths. Every colour can be paired with every length, so we list the pairs in a table:

| | Short | Long |
|---|---|---|
| Grey | Grey, Short | Grey, Long |
| Black | Black, Short | Black, Long |
| Orange | Orange, Short | Orange, Long |

There are $3$ rows and $2$ columns, so $3 \times 2 = 6$ orders.

**Rule of product.** If you must make a choice from a group of $m$ items **and** then a choice from a group of $n$ items, and the second choice does not depend on the first, there are $m \times n$ ways. It extends to any number of choices: multiply all the counts.

The cue is the word **and**: you make *several* choices, one after the other.

**Sum or product?** Ask yourself: do I pick from *one* group out of several (sum), or do I make a choice in *every* group (product)?

---

## Example: several choices in a row
:: role=example kp=multiplication-rule id=multiplication-rule-sec2

A test rig has an $8$-position range knob and $2$ on/off switches. Every combination of knob position and switch settings is a different setup. How many setups are there?

**Read the problem.** The setup is the knob position *and* the first switch *and* the second switch. We make a choice for each part, so we use the **rule of product**.

**Count the options for each choice.** The knob has $8$ positions. Each switch has $2$ settings, on or off.

**Multiply.** Every knob position can be combined with every pair of switch settings:

$$8 \times 2 \times 2 = 32.$$

**Conclusion.** There are $32$ different setups.

---

:: role=check kp=multiplication-rule id=multiplication-rule-lesson-check-2
? A VS-100 order needs one of $3$ housing colours, one of $4$ cable lengths and one of $5$ connector types. How many different orders are possible?

**Answer:** 60

**Solution:**
**Step:** Recall the rule of product: if a task is a sequence of choices with $m_1, m_2, \dots$ options at each stage, the total is $m_1 \times m_2 \times \cdots$. An order includes a colour *and* a cable length *and* a connector, so we multiply the number of options for each choice. The counts are $3$, $4$ and $5$: $3 \times 4 \times 5 = 60$ orders.

---

:: role=check kp=multiplication-rule id=multiplication-rule-lesson-check-2b
? A sensor board has $5$ jumpers. Each jumper is either fitted or not fitted. How many different jumper settings are there?

**Answer:** 32

**Solution:**
**Step:** Recall the rule of product: if a task is a sequence of choices with $m_1, m_2, \dots$ options at each stage, the total is $m_1 \times m_2 \times \cdots$. Each of the $5$ jumpers makes its own choice between $2$ options, so we multiply: $2 \times 2 \times 2 \times 2 \times 2 = 2^5 = 32$ settings. (Each extra jumper doubles the count.)

---

## Slots: using both rules together
:: role=tutorial kp=multiplication-rule

Many counting problems describe a code with several **slots**, such as a serial number or a lock. The method is the same every time:

1. Draw one box for each slot.
2. In each box, write how many options that slot has.
3. Multiply the numbers.

Take a lock with $2$ letter slots (each letter from A–D) followed by $3$ digit slots (each digit $0$–$9$):

$$\underset{\text{letter}}{4} \times \underset{\text{letter}}{4} \times \underset{\text{digit}}{10} \times \underset{\text{digit}}{10} \times \underset{\text{digit}}{10} = 16\,000 \text{ codes.}$$

Sometimes one slot can hold a letter **or** a digit. That slot has "this or that" options, so we use the rule of sum *inside* the slot: with letters A–D and digits $0$–$9$ the slot has $4 + 10 = 14$ options. Then we multiply the slots as before.

---

## Example: slots that accept a letter or a digit
:: role=example kp=multiplication-rule id=multiplication-rule-sec3

A device serial number has $5$ characters. Each character is either a capital letter from A–H or a digit from $0$–$9$. How many serial numbers are possible?

**Read the problem.** There are five slots to fill, so the answer will be a product with one factor per slot. First we need to know how many options a single slot has.

**Options per slot.** A slot holds a letter *or* a digit. There are $8$ letters (A–H) and $10$ digits, so the rule of sum gives

$$8 + 10 = 18 \text{ options per slot.}$$

**Multiply the slots.** All five slots have the same $18$ options, and each choice is independent of the others:

$$18 \times 18 \times 18 \times 18 \times 18 = 18^5 = 1\,889\,568.$$

**Conclusion.** There are $1\,889\,568$ possible serial numbers.

---

:: role=check kp=multiplication-rule id=multiplication-rule-lesson-check-3
? A 3-character access code has characters that are each a capital letter from A–C or a digit from $0$–$9$. How many codes are there?

**Answer:** 2197

**Solution:**
**Step:** Recall the rule of product, and the rule of sum for a slot that allows "this *or* that": $\text{total} = m_1 \times m_2 \times \cdots$ and $m_{\text{slot}} = m_a + m_b$. Each slot holds a letter *or* a digit, so a slot has $3 + 10 = 13$ options by the rule of sum. The three slots are chosen independently, so we multiply: $13^3 = 13 \times 13 \times 13 = 2197$ codes.

---

:: role=check kp=multiplication-rule id=multiplication-rule-lesson-check-3b
? A 4-character pairing code has characters that are each a capital letter from A–D or a digit from $0$–$9$. How many pairing codes are there?

**Answer:** 38416

**Solution:**
**Step:** Recall the rule of product, and the rule of sum for a slot that allows "this *or* that": $\text{total} = m_1 \times m_2 \times \cdots$ and $m_{\text{slot}} = m_a + m_b$. A slot holds a letter *or* a digit: $4 + 10 = 14$ options by the rule of sum. There are four slots, so the rule of product gives $14^4 = 14 \times 14 \times 14 \times 14 = 38\,416$ codes.

---

## Arranging objects in a line: n!
:: role=tutorial kp=permutations

How many ways can $3$ sensors, called $A$, $B$ and $C$, be mounted in a row? We fill three slots with the rule of product, remembering that a sensor already mounted cannot be used again:

- the first slot can take any of the $3$ sensors,
- the second slot can take any of the $2$ sensors that are left,
- the third slot must take the $1$ sensor that is left.

$$3 \times 2 \times 1 = 6.$$

Listing them confirms it: ABC, ACB, BAC, BCA, CAB, CBA.

For $n$ different objects the same reasoning gives $n \times (n-1) \times \cdots \times 2 \times 1$, which we write as $n!$ and read "$n$ factorial". Each arrangement is called a **permutation**, and the number of ways to arrange all $n$ different objects is

$$n! = n(n-1)(n-2)\cdots 2 \cdot 1.$$

---

## Example: arranging n objects
:: role=example kp=permutations id=permutations-sec1

Six VS-100 sensors are mounted in a row on a test rack. In how many different orders can they be mounted?

**Read the problem.** All six sensors are used, and a different order is a different arrangement. So we want the number of arrangements of $n = 6$ different objects: $n!$.

**Why this is a product.** The first position can take any of $6$ sensors. Whichever is used, $5$ remain for the second position, then $4$, and so on down to $1$ for the last position.

**Multiply.**

$$6! = 6 \times 5 \times 4 \times 3 \times 2 \times 1 = 720.$$

**Conclusion.** There are $720$ orders.

---

:: role=check kp=permutations id=permutations-lesson-check-1
? Seven circuit boards are tested one after another. In how many different orders can the seven boards be tested?

**Answer:** 5040

**Solution:**
**Step:** Recall that $n$ different objects can be arranged in order in $n! = n(n-1)\cdots 2 \cdot 1$ ways. All $7$ different boards are used, so the number of orders is $7!$. The first test can use any of $7$ boards, the next $6$, and so on: $7! = 7 \times 6 \times 5 \times 4 \times 3 \times 2 \times 1 = 5040$.

---

:: role=check kp=permutations id=permutations-lesson-check-1b
? A laminate is built by stacking $4$ different layers on top of each other. In how many orders can the layers be stacked?

**Answer:** 24

**Solution:**
**Step:** Recall that $n$ different objects can be arranged in order in $n! = n(n-1)\cdots 2 \cdot 1$ ways. The $4$ different layers can be stacked in $4!$ orders: $4$ choices for the bottom layer, $3$ for the next, then $2$, then $1$. So $4! = 4 \times 3 \times 2 \times 1 = 24$.

---

## Permutations: order matters
:: role=tutorial kp=permutations

A **permutation** is a selection or arrangement where **order matters**. The arrangements $A, B, C$ and $C, B, A$ use the same objects but are different permutations.

This applies to words as well: the letters of a word can be rearranged, and each different ordering is a different permutation. When all the letters are different, the number of orderings is $n!$, where $n$ is the number of letters.

---

## Example: permutations of the letters of a word
:: role=example kp=permutations id=permutations-sec2

How many permutations are there of all the letters in the word VOLTAGE?

**Read the problem.** We rearrange the letters, and order matters. First check whether any letter repeats: V, O, L, T, A, G, E are all different. So every rearrangement is a different permutation, and we can use $n!$.

**Count the letters.** The word has $n = 7$ letters.

**Compute.**

$$7! = 7 \times 6 \times 5 \times 4 \times 3 \times 2 \times 1 = 5040.$$

**Conclusion.** There are $5040$ permutations of the letters of VOLTAGE.

---

:: role=check kp=permutations id=permutations-lesson-check-2
? How many permutations are there of all the letters in the word FILTER?

**Answer:** 720

**Solution:**
**Step:** Recall that $n$ different objects can be arranged in order in $n! = n(n-1)\cdots 2 \cdot 1$ ways. The letters F, I, L, T, E, R are all different, so every rearrangement counts and the answer is $n!$ with $n = 6$ letters: $6! = 720$.

---

:: role=check kp=permutations id=permutations-lesson-check-2b
? How many permutations are there of all the letters in the word SPECTRUM?

**Answer:** 40320

**Solution:**
**Step:** Recall that $n$ different objects can be arranged in order in $n! = n(n-1)\cdots 2 \cdot 1$ ways. SPECTRUM has $8$ letters and none repeats (S, P, E, C, T, R, U, M), so the number of permutations is $8! = 8 \times 7 \times 6 \times 5 \times 4 \times 3 \times 2 \times 1 = 40\,320$.

---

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
:: role=example kp=permutations id=permutations-sec3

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
:: role=example kp=permutations id=permutations-sec4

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
:: role=example kp=permutations id=permutations-sec5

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
:: role=example kp=permutations id=permutations-sec6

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

## When some objects are identical
:: role=tutorial kp=permutations-of-similar-objects

So far all the objects were different. If some are identical, swapping them changes nothing, so $n!$ **overcounts**.

Four indicator lights are in a row: two are red (R), one is green (G) and one is blue (B). All $4! = 24$ orders would be right if every light were different. Because the two reds look the same, each real pattern was counted twice (once for each way to swap the reds). So we divide by $2!$:

$$\frac{4!}{2!} = 12.$$

The $12$ patterns are RRGB, RRBG, RGRB, RBRG, RGBR, RBGR, GRRB, BRRG, GRBR, BRGR, GBRR, BGRR.

**General rule.** For $N$ objects in which $m_1$ are identical of the first kind, $m_2$ of the second kind, and so on up to $m_k$, with $m_1 + m_2 + \cdots + m_k = N$, the number of distinct arrangements is

$$\frac{N!}{m_1!\, m_2! \cdots m_k!}.$$

An object that appears once contributes $1! = 1$, so you can leave it out of the denominator.

---

## Example: one repeated letter
:: role=example kp=permutations-of-similar-objects id=permutations-of-similar-objects-sec1

How many distinct permutations can be made using all the letters of SYSTEM?

**Read the problem.** We rearrange all six letters, but some letters are the same, so rearranging them gives nothing new. We count distinct arrangements.

**Tally the letters.** S appears twice. Y, T, E and M appear once each. Total $N = 6$, with $m_1 = 2$ for S.

**Apply the formula.** Start with all $6!$ orders and divide by $2!$, the ways to swap the two S's:

$$\frac{6!}{2!} = \frac{720}{2} = 360.$$

**Conclusion.** There are $360$ distinct permutations.

---

:: role=check kp=permutations-of-similar-objects id=permutations-of-similar-objects-lesson-check-1
? How many distinct permutations can be made using all the letters of ERROR?

**Answer:** 20

**Solution:**
**Step:** Recall the count of distinguishable arrangements with repeats: for $N$ objects with $m_1, m_2, \dots$ of each kind, $\dfrac{N!}{m_1!\,m_2!\cdots}$. ERROR has $5$ letters: R appears $3$ times, E once and O once. Swapping the identical R's changes nothing, so we divide $5!$ by $3!$: $\dfrac{5!}{3!} = \dfrac{120}{6} = 20$ distinct arrangements.

---

:: role=check kp=permutations-of-similar-objects id=permutations-of-similar-objects-lesson-check-1b
? How many distinct permutations can be made using all the letters of CHANNEL?

**Answer:** 2520

**Solution:**
**Step:** Recall the count of distinguishable arrangements with repeats: for $N$ objects with $m_1, m_2, \dots$ of each kind, $\dfrac{N!}{m_1!\,m_2!\cdots}$. CHANNEL has $7$ letters. Only N is repeated, twice; C, H, A, E, L each appear once. So the count is $\dfrac{7!}{2!} = \dfrac{5040}{2} = 2520$.

---

## Example: two repeated digits
:: role=example kp=permutations-of-similar-objects id=permutations-of-similar-objects-sec2

How many distinct 6-digit codes can be formed using all of the digits $1, 1, 2, 2, 2, 7$?

**Read the problem.** Each code is a rearrangement of these six digits. Two kinds of digit repeat, so the denominator will have two factorials.

**Tally.** The digit $1$ appears $2$ times. The digit $2$ appears $3$ times. The digit $7$ appears once. Check: $2 + 3 + 1 = 6 = N$.

**Apply the formula.**

$$\frac{6!}{2!\,3!\,1!} = \frac{720}{2 \cdot 6 \cdot 1} = \frac{720}{12} = 60.$$

**Conclusion.** There are $60$ distinct codes.

---

:: role=check kp=permutations-of-similar-objects id=permutations-of-similar-objects-lesson-check-2
? How many distinct 7-digit codes can be formed using all of the digits $7, 7, 7, 7, 0, 0, 3$?

**Answer:** 105

**Solution:**
**Step:** Recall the count of distinguishable arrangements with repeats: for $N$ objects with $m_1, m_2, \dots$ of each kind, $\dfrac{N!}{m_1!\,m_2!\cdots}$. There are $N = 7$ digits: $7$ appears $4$ times, $0$ appears $2$ times and $3$ appears once ($4 + 2 + 1 = 7$). So the count is $\dfrac{7!}{4!\,2!\,1!} = \dfrac{5040}{24 \cdot 2} = \dfrac{5040}{48} = 105$.

---

:: role=check kp=permutations-of-similar-objects id=permutations-of-similar-objects-lesson-check-2b
? How many distinct 8-digit codes can be formed using all of the digits $6, 6, 6, 2, 2, 9, 3, 4$?

**Answer:** 3360

**Solution:**
**Step:** Recall the count of distinguishable arrangements with repeats: for $N$ objects with $m_1, m_2, \dots$ of each kind, $\dfrac{N!}{m_1!\,m_2!\cdots}$. There are $N = 8$ digits: $6$ appears $3$ times, $2$ appears $2$ times, and $9$, $3$, $4$ appear once each. So the count is $\dfrac{8!}{3!\,2!} = \dfrac{40\,320}{6 \cdot 2} = \dfrac{40\,320}{12} = 3360$.

---

## Example: three or more kinds of object
:: role=example kp=permutations-of-similar-objects id=permutations-of-similar-objects-sec3

A test queue holds $6$ voltage tests, $3$ current tests and $2$ thermal tests. Tests of the same kind are interchangeable. In how many different sequences can the queue be run?

**Read the problem.** Each sequence is an arrangement of all the tests, and tests of one kind are identical for counting. So we use the formula with three repeated kinds.

**Tally.** $m_1 = 6$, $m_2 = 3$, $m_3 = 2$, and $N = 6 + 3 + 2 = 11$.

**Apply the formula and cancel.** Write $11!$ as $11 \cdot 10 \cdot 9 \cdot 8 \cdot 7 \cdot 6!$ so the $6!$ cancels:

$$\frac{11!}{6!\,3!\,2!} = \frac{11 \cdot 10 \cdot 9 \cdot 8 \cdot 7}{3! \cdot 2!} = \frac{55\,440}{12} = 4620.$$

**Conclusion.** There are $4620$ different sequences.

---

:: role=check kp=permutations-of-similar-objects id=permutations-of-similar-objects-lesson-check-3
? A reel holds $5$ resistors of type A, $2$ of type B, $2$ of type C and $1$ of type D. Resistors of one type are interchangeable. In how many different orders can the $10$ resistors be placed along a strip?

**Answer:** 7560

**Solution:**
**Step:** Recall the count of distinguishable arrangements with repeats: for $N$ objects with $m_1, m_2, \dots$ of each kind, $\dfrac{N!}{m_1!\,m_2!\cdots}$. $N = 10$, with $m = 5, 2, 2, 1$. The formula gives $\dfrac{10!}{5!\,2!\,2!\,1!} = \dfrac{10 \cdot 9 \cdot 8 \cdot 7 \cdot 6}{4} = \dfrac{30\,240}{4} = 7560$.

---

:: role=check kp=permutations-of-similar-objects id=permutations-of-similar-objects-lesson-check-3b
? How many distinct 9-digit codes can be formed using all of the digits $1, 1, 1, 2, 2, 2, 3, 3, 3$?

**Answer:** 1680

**Solution:**
**Step:** Recall the count of distinguishable arrangements with repeats: for $N$ objects with $m_1, m_2, \dots$ of each kind, $\dfrac{N!}{m_1!\,m_2!\cdots}$. Each digit $1$, $2$, $3$ appears $3$ times and $N = 9$, so the count is $\dfrac{9!}{3!\,3!\,3!} = \dfrac{362\,880}{6 \cdot 6 \cdot 6} = \dfrac{362\,880}{216} = 1680$.

---

## Combinations: order does not matter
:: role=tutorial kp=combinations

A **combination** is a selection where **order does not matter**. Picking sensors A then B is the same selection as B then A.

Suppose we must choose $2$ of $5$ test points to probe (labelled A to E). If order mattered, we would have $P(5, 2) = 20$ ordered pairs. But each unordered pair has been counted twice (for example AB and BA). The ten selections are

AB, AC, AD, AE, BC, BD, BE, CD, CE, DE.

So we divide the number of permutations by the number of ways to order the chosen objects, which is $r!$:

$$ {}_nC_r = \frac{P(n, r)}{r!} = \frac{n!}{(n-r)!\, r!}.$$

For the test points: $\dfrac{20}{2!} = 10$. This count is also written $\binom{n}{r}$, read "$n$ choose $r$".

Notice that $\binom{n}{r} = \binom{n}{n-r}$. Choosing which $r$ items to take is the same as choosing which $n - r$ to leave behind. Also, the formula for two kinds of identical object, $\dfrac{N!}{m_1!\, m_2!}$, is exactly $\binom{N}{m_1}$.

**Permutation or combination?** Ask: does swapping two chosen objects give a different result? If yes (ranked, assigned to different roles), use a permutation. If no (just a group or a set), use a combination.

---

## Example: evaluating a combination
:: role=example kp=combinations id=combinations-sec1

Evaluate ${}_8C_6$.

**Read the problem.** We have $n = 8$ and $r = 6$, and we use ${}_nC_r = \dfrac{n!}{(n-r)!\, r!}$.

**Substitute.**

$${}_8C_6 = \frac{8!}{2!\,6!}.$$

**Cancel the larger factorial.** Write $8! = 8 \cdot 7 \cdot 6!$ and cancel the $6!$:

$$\frac{8 \cdot 7 \cdot 6!}{2!\,6!} = \frac{8 \cdot 7}{2} = \frac{56}{2} = 28.$$

**Conclusion.** ${}_8C_6 = 28$. Check with symmetry: ${}_8C_6 = {}_8C_2 = \dfrac{8 \cdot 7}{2} = 28$. 

---

:: role=check kp=combinations id=combinations-lesson-check-1
? Evaluate ${}_9C_3$.

**Answer:** 84

**Solution:**
**Step:** Recall the number of combinations ${}_nC_r = \binom{n}{r} = \dfrac{n!}{(n-r)!\,r!}$. With $n = 9$ and $r = 3$, ${}_9C_3 = \dfrac{9!}{6!\,3!} = \dfrac{9 \cdot 8 \cdot 7}{3 \cdot 2 \cdot 1} = \dfrac{504}{6} = 84$, because the $6!$ cancels.

---

:: role=check kp=combinations id=combinations-lesson-check-1b
? Evaluate ${}_{10}C_7$.

**Answer:** 120

**Solution:**
**Step:** Recall the number of combinations and its symmetry, $\binom{n}{r} = \dfrac{n!}{(n-r)!\,r!} = \binom{n}{n-r}$. Choosing $7$ from $10$ is the same as choosing the $3$ to leave out, so ${}_{10}C_7 = {}_{10}C_3 = \dfrac{10 \cdot 9 \cdot 8}{3 \cdot 2 \cdot 1} = \dfrac{720}{6} = 120$. This avoids a long product.

---

## Combination notation: n choose r
:: role=tutorial kp=combinations

The same count is often written with a stacked pair of numbers:

$$\binom{n}{r} = {}_nC_r = C(n, r) = \frac{n!}{(n-r)!\, r!}.$$

Read $\binom{13}{11}$ as "13 choose 11". Two quick facts help: $\binom{n}{n} = 1$ (take everything) and $\binom{n}{0} = 1$ (take nothing).

---

## Example: combination written as n choose r
:: role=example kp=combinations id=combinations-sec2

Evaluate $\dbinom{13}{11}$.

**Translate.** $\dbinom{13}{11}$ is ${}_{13}C_{11}$, with $n = 13$ and $r = 11$.

**Use symmetry to shrink the work.** $13 - 11 = 2$, so $\dbinom{13}{11} = \dbinom{13}{2}$.

**Compute.**

$$\binom{13}{2} = \frac{13!}{11!\,2!} = \frac{13 \cdot 12}{2} = \frac{156}{2} = 78.$$

**Conclusion.** $\dbinom{13}{11} = 78$.

---

:: role=check kp=combinations id=combinations-lesson-check-2
? Evaluate $\dbinom{15}{13}$.

**Answer:** 105

**Solution:**
**Step:** Recall the number of combinations and its symmetry, $\binom{n}{r} = \dfrac{n!}{(n-r)!\,r!} = \binom{n}{n-r}$. Since $15 - 13 = 2$, $\dbinom{15}{13} = \dbinom{15}{2} = \dfrac{15 \cdot 14}{2} = \dfrac{210}{2} = 105$.

---

:: role=check kp=combinations id=combinations-lesson-check-2b
? Evaluate $\dbinom{11}{4}$.

**Answer:** 330

**Solution:**
**Step:** Recall the number of combinations $\binom{n}{r} = \dfrac{n!}{(n-r)!\,r!}$. With $n = 11$ and $r = 4$, the formula gives $\dfrac{11!}{7!\,4!} = \dfrac{11 \cdot 10 \cdot 9 \cdot 8}{4 \cdot 3 \cdot 2 \cdot 1} = \dfrac{7920}{24} = 330$.

---

## Choosing a group from a small pool
:: role=tutorial kp=combinations

The cue for a combination in a word problem is a **group, team, set or sample** with no roles: only *who is in* matters, not who was picked first. Identify $n$ (the pool) and $r$ (the group size), then compute $\dbinom{n}{r}$.

---

## Example: forming a committee
:: role=example kp=combinations id=combinations-sec3

A team has $9$ engineers, and $4$ of them are chosen for a design review panel. All panel members have the same role. How many different panels are possible?

**Read the problem.** The panel is a *group*. Picking Ana then Ben gives the same panel as picking Ben then Ana, so order does not matter: a combination with $n = 9$ and $r = 4$.

**Compute.**

$$\binom{9}{4} = \frac{9!}{5!\,4!} = \frac{9 \cdot 8 \cdot 7 \cdot 6}{4 \cdot 3 \cdot 2 \cdot 1} = \frac{3024}{24} = 126.$$

**Conclusion.** There are $126$ possible panels. (As a check: $P(9, 4) = 3024$ ordered panels, and each group was counted $4! = 24$ times, so $3024/24 = 126$.)

---

:: role=check kp=combinations id=combinations-lesson-check-3
? A data logger has $8$ input channels. Three of them are chosen to be recorded. How many different sets of channels are possible?

**Answer:** 56

**Solution:**
**Step:** Recall the number of combinations $\binom{n}{r} = \dfrac{n!}{(n-r)!\,r!}$ for an unordered selection of $r$ of $n$ objects. A set of channels has no order, so this is a combination with $n = 8$ and $r = 3$: $\dbinom{8}{3} = \dfrac{8 \cdot 7 \cdot 6}{3 \cdot 2 \cdot 1} = \dfrac{336}{6} = 56$.

---

:: role=check kp=combinations id=combinations-lesson-check-3b
? A procurement team shortlists $2$ vendors from $9$ candidates. In how many ways can the shortlist be chosen?

**Answer:** 36

**Solution:**
**Step:** Recall the number of combinations $\binom{n}{r} = \dfrac{n!}{(n-r)!\,r!}$ for an unordered selection of $r$ of $n$ objects. A shortlist is a group, so order does not matter: $n = 9$ and $r = 2$. Then $\dbinom{9}{2} = \dfrac{9 \cdot 8}{2 \cdot 1} = \dfrac{72}{2} = 36$.

---

## Choosing a group from a large pool
:: role=tutorial kp=combinations

For large pools do not expand the factorials. Write only $r$ factors on top, counting down from $n$, and divide by $r!$. For example, $\dbinom{40}{3} = \dfrac{40 \cdot 39 \cdot 38}{3 \cdot 2 \cdot 1}$. If $r$ is more than half of $n$, switch to $\dbinom{n}{n-r}$ first to keep the product short.

---

## Example: sampling from a large lot
:: role=example kp=combinations id=combinations-sec4

From a lot of $16$ VS-100 sensors, $5$ are picked for destructive testing. The order of picking does not matter. How many different samples of $5$ are possible?

**Read the problem.** A sample is a group of sensors, so this is a combination with $n = 16$ and $r = 5$.

**Set up with $r$ factors.**

$$\binom{16}{5} = \frac{16 \cdot 15 \cdot 14 \cdot 13 \cdot 12}{5 \cdot 4 \cdot 3 \cdot 2 \cdot 1}.$$

**Simplify.** The top is $524\,160$ and the bottom is $120$:

$$\frac{524\,160}{120} = 4368.$$

**Conclusion.** There are $4368$ possible samples.

---

:: role=check kp=combinations id=combinations-lesson-check-4
? From a batch of $30$ wafers, $3$ are picked for inspection. How many different sets of $3$ wafers are possible?

**Answer:** 4060

**Solution:**
**Step:** Recall the number of combinations $\binom{n}{r} = \dfrac{n!}{(n-r)!\,r!}$ for an unordered selection of $r$ of $n$ objects. The set of wafers has no order, so use $n = 30$, $r = 3$: $\dbinom{30}{3} = \dfrac{30 \cdot 29 \cdot 28}{3 \cdot 2 \cdot 1} = \dfrac{24\,360}{6} = 4060$.

---

:: role=check kp=combinations id=combinations-lesson-check-4b
? A test plan picks $6$ of $14$ candidate bugs to fix this week. In how many ways can the $6$ bugs be chosen?

**Answer:** 3003

**Solution:**
**Step:** Recall the number of combinations $\binom{n}{r} = \dfrac{n!}{(n-r)!\,r!}$ for an unordered selection of $r$ of $n$ objects. The chosen bugs form a group with no order: $n = 14$, $r = 6$. Then $\dbinom{14}{6} = \dfrac{14 \cdot 13 \cdot 12 \cdot 11 \cdot 10 \cdot 9}{6!} = \dfrac{2\,162\,160}{720} = 3003$.

---

# Lesson: recap
:: id=counting-recap minutes=8 title="Counting techniques: recap"

## Rules of sum and product
:: role=tutorial kp=multiplication-rule

"Or" means **add**: one item from one group out of several (rule of sum). "And" means **multiply**: a choice in every slot (rule of product). In a slot-by-slot problem, count the options in each slot (using the rule of sum inside a slot if it can be a letter *or* a digit), then multiply the slots.

---

## Example: sum and product
:: role=example kp=multiplication-rule

A code has $3$ characters, each a letter A–E or a digit $0$–$9$. Each slot has $5 + 10 = 15$ options, so there are $15^3 = 3375$ codes.

---

## Permutations
:: role=tutorial kp=permutations

Order matters. All $n$ different objects in a line: $n!$. Some of them, $r$ positions: $P(n, r) = \dfrac{n!}{(n-r)!}$, which is $r$ factors counting down from $n$. The cue: swapping two chosen objects gives a different result.

---

## Example: permutations
:: role=example kp=permutations

Rank the top $3$ of $12$ designs: $P(12, 3) = 12 \cdot 11 \cdot 10 = 1320$ ways.

---

## Identical objects
:: role=tutorial kp=permutations-of-similar-objects

When some objects are identical, divide $N!$ by the factorial of each repeated count: $\dfrac{N!}{m_1!\, m_2! \cdots m_k!}$. Check that the counts add to $N$.

---

## Example: identical objects
:: role=example kp=permutations-of-similar-objects

The letters of LEVEL: $N = 5$, with L twice, E twice and V once. The count is $\dfrac{5!}{2!\,2!} = 30$ distinct orders.

---

## Combinations
:: role=tutorial kp=combinations

Order does not matter. $\dbinom{n}{r} = \dfrac{n!}{(n-r)!\, r!} = \dfrac{P(n, r)}{r!}$, and $\dbinom{n}{r} = \dbinom{n}{n-r}$. The cue: a group, team or sample, where who is in matters but not the order.

---

## Example: combinations
:: role=example kp=combinations

Choose $4$ of $11$ sensors for a calibration run: $\dbinom{11}{4} = \dfrac{11 \cdot 10 \cdot 9 \cdot 8}{24} = 330$ ways.