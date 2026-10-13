---
topic: permutations-with-repetition
title: Permutations With Repetition
order: 103
kps:
  - key: permutations-of-similar-objects
    title: Arrangements when some objects are identical
    prerequisites: [ordering-objects/ordering-objects]
---

# Lesson: full
:: id=permutations-with-repetition-lesson minutes=25 title="Permutations With Repetition"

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

# Lesson: recap
:: id=permutations-with-repetition-recap minutes=3 title="Permutations with repetition: recap"

## Identical objects
:: role=tutorial kp=permutations-of-similar-objects

When some objects are identical, divide $N!$ by the factorial of each repeated count: $\dfrac{N!}{m_1!\, m_2! \cdots m_k!}$. Check that the counts add to $N$.

---

## Example: identical objects
:: role=example kp=permutations-of-similar-objects

The letters of LEVEL: $N = 5$, with L twice, E twice and V once. The count is $\dfrac{5!}{2!\,2!} = 30$ distinct orders.
