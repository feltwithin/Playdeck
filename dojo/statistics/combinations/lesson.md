---
topic: combinations
title: Combinations
order: 104
kps:
  - key: combinations
    title: Selections where order does not matter
    prerequisites: [permutations/permutations]
---

# Lesson: full
:: id=combinations-lesson minutes=30 title="Combinations"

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
:: id=combinations-recap minutes=3 title="Combinations: recap"

## Combinations
:: role=tutorial kp=combinations

Order does not matter. $\dbinom{n}{r} = \dfrac{n!}{(n-r)!\, r!} = \dfrac{P(n, r)}{r!}$, and $\dbinom{n}{r} = \dbinom{n}{n-r}$. The cue: a group, team or sample, where who is in matters but not the order.

---

## Example: combinations
:: role=example kp=combinations

Choose $4$ of $11$ sensors for a calibration run: $\dbinom{11}{4} = \dfrac{11 \cdot 10 \cdot 9 \cdot 8}{24} = 330$ ways.
