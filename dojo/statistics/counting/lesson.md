---
topic: counting
title: The Rules of Sum and Product
order: 100
kps:
  - key: multiplication-rule
    title: The rules of sum and product
    prerequisites: []
---

# Lesson: full
:: id=counting-lesson minutes=25 title="The Rules of Sum and Product"

## Why we count
:: role=tutorial kp=multiplication-rule

Many probabilities come down to one question: *how many ways can this happen?* If a lot of $N$ sensors is sampled, how many different samples are there? How many distinct serial numbers can a product line use? How many orders can a technician test the boards in?

Listing the possibilities one by one works for tiny cases and becomes hopeless fast. This lesson builds the two rules that every counting tool rests on: the rule of sum and the rule of product. Permutations and combinations, which come later, are both built from them.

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

# Lesson: recap
:: id=counting-recap minutes=3 title="The rules of sum and product: recap"

## Rules of sum and product
:: role=tutorial kp=multiplication-rule

"Or" means **add**: one item from one group out of several (rule of sum). "And" means **multiply**: a choice in every slot (rule of product). In a slot-by-slot problem, count the options in each slot (using the rule of sum inside a slot if it can be a letter *or* a digit), then multiply the slots.

---

## Example: sum and product
:: role=example kp=multiplication-rule

A code has $3$ characters, each a letter A–E or a digit $0$–$9$. Each slot has $5 + 10 = 15$ options, so there are $15^3 = 3375$ codes.
