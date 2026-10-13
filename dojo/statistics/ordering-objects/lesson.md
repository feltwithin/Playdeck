---
topic: ordering-objects
title: Ordering Objects
order: 101
kps:
  - key: ordering-objects
    title: Arranging objects in a line (n!)
    from: [permutations]
    prerequisites: [counting/multiplication-rule]
---

# Lesson: full
:: id=ordering-objects-lesson minutes=15 title="Ordering Objects"

## Arranging objects in a line: n!
:: role=tutorial kp=ordering-objects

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
:: role=example kp=ordering-objects id=ordering-objects-sec1

Six VS-100 sensors are mounted in a row on a test rack. In how many different orders can they be mounted?

**Read the problem.** All six sensors are used, and a different order is a different arrangement. So we want the number of arrangements of $n = 6$ different objects: $n!$.

**Why this is a product.** The first position can take any of $6$ sensors. Whichever is used, $5$ remain for the second position, then $4$, and so on down to $1$ for the last position.

**Multiply.**

$$6! = 6 \times 5 \times 4 \times 3 \times 2 \times 1 = 720.$$

**Conclusion.** There are $720$ orders.

---

:: role=check kp=ordering-objects id=permutations-lesson-check-1
? Seven circuit boards are tested one after another. In how many different orders can the seven boards be tested?

**Answer:** 5040

**Solution:**
**Step:** Recall that $n$ different objects can be arranged in order in $n! = n(n-1)\cdots 2 \cdot 1$ ways. All $7$ different boards are used, so the number of orders is $7!$. The first test can use any of $7$ boards, the next $6$, and so on: $7! = 7 \times 6 \times 5 \times 4 \times 3 \times 2 \times 1 = 5040$.

---

:: role=check kp=ordering-objects id=permutations-lesson-check-1b
? A laminate is built by stacking $4$ different layers on top of each other. In how many orders can the layers be stacked?

**Answer:** 24

**Solution:**
**Step:** Recall that $n$ different objects can be arranged in order in $n! = n(n-1)\cdots 2 \cdot 1$ ways. The $4$ different layers can be stacked in $4!$ orders: $4$ choices for the bottom layer, $3$ for the next, then $2$, then $1$. So $4! = 4 \times 3 \times 2 \times 1 = 24$.

---

## Permutations: order matters
:: role=tutorial kp=ordering-objects

A **permutation** is a selection or arrangement where **order matters**. The arrangements $A, B, C$ and $C, B, A$ use the same objects but are different permutations.

This applies to words as well: the letters of a word can be rearranged, and each different ordering is a different permutation. When all the letters are different, the number of orderings is $n!$, where $n$ is the number of letters.

---

## Example: permutations of the letters of a word
:: role=example kp=ordering-objects id=ordering-objects-sec2

How many permutations are there of all the letters in the word VOLTAGE?

**Read the problem.** We rearrange the letters, and order matters. First check whether any letter repeats: V, O, L, T, A, G, E are all different. So every rearrangement is a different permutation, and we can use $n!$.

**Count the letters.** The word has $n = 7$ letters.

**Compute.**

$$7! = 7 \times 6 \times 5 \times 4 \times 3 \times 2 \times 1 = 5040.$$

**Conclusion.** There are $5040$ permutations of the letters of VOLTAGE.

---

:: role=check kp=ordering-objects id=permutations-lesson-check-2
? How many permutations are there of all the letters in the word FILTER?

**Answer:** 720

**Solution:**
**Step:** Recall that $n$ different objects can be arranged in order in $n! = n(n-1)\cdots 2 \cdot 1$ ways. The letters F, I, L, T, E, R are all different, so every rearrangement counts and the answer is $n!$ with $n = 6$ letters: $6! = 720$.

---

:: role=check kp=ordering-objects id=permutations-lesson-check-2b
? How many permutations are there of all the letters in the word SPECTRUM?

**Answer:** 40320

**Solution:**
**Step:** Recall that $n$ different objects can be arranged in order in $n! = n(n-1)\cdots 2 \cdot 1$ ways. SPECTRUM has $8$ letters and none repeats (S, P, E, C, T, R, U, M), so the number of permutations is $8! = 8 \times 7 \times 6 \times 5 \times 4 \times 3 \times 2 \times 1 = 40\,320$.

---

# Lesson: recap
:: id=ordering-objects-recap minutes=3 title="Ordering objects: recap"

## Arranging objects in a line
:: role=tutorial kp=ordering-objects

Fill the positions one at a time with the rule of product. An object already placed cannot be used again, so $n$ different objects can be arranged in a line in $n! = n(n-1)\cdots 2 \cdot 1$ ways. Each arrangement is a permutation, and the same count applies to the letters of a word when no letter repeats.

---

## Example: arranging objects
:: role=example kp=ordering-objects

The letters of PRISM are all different, so they can be arranged in $5! = 5 \cdot 4 \cdot 3 \cdot 2 \cdot 1 = 120$ orders.
