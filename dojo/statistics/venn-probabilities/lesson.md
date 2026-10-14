---
topic: venn-probabilities
title: Probabilities From Venn Diagrams
order: 122
kps:
  - key: venn-region-probabilities
    title: Probabilities from a Venn diagram
    prerequisites: [addition-rules/addition-rule-two-events]
    from: [venn-probabilities]
---

# Lesson: full
:: id=venn-probabilities-lesson minutes=30 title="Probabilities From Venn Diagrams"

## Venn diagrams with numbers in them
:: role=tutorial kp=venn-region-probabilities

A Venn diagram is a picture of the addition rule. Draw a rectangle for the whole sample space and two overlapping circles for $A$ and $B$. The circles cut the rectangle into **four regions**:

- only $A$, the part of $A$ outside $B$,
- both $A$ and $B$, the overlap,
- only $B$, the part of $B$ outside $A$,
- neither, the part of the rectangle outside both circles.

When outcomes are equally likely, write the **number** of outcomes in each region, and a probability is that region's count divided by the total in the rectangle. When you know probabilities, write them in the regions instead and the four numbers add to $1$.

To fill a diagram from a description, work from the middle outwards:

1. Put the overlap in the middle.
2. Subtract the overlap from each circle's total, to get "only $A$" and "only $B$".
3. Subtract everything inside the circles from the total, to get "neither".

Once the regions are filled, any event is a sum of regions. For example "$A$ but not $B$" is the region "only $A$", and $A' \cap B'$ ("neither") is the region outside both circles. This is how you handle complements: find the regions the event covers and add them.

---

## Example: building a Venn diagram from a description
:: role=example kp=venn-region-probabilities id=venn-probabilities-sec1

A lot has $60$ chips. Of these, $24$ fail the heat test, $18$ fail the vibration test and $7$ fail both. Fill in the Venn diagram: how many chips fail only the heat test, only the vibration test, and neither test?

**Start with the overlap.** Seven chips fail both tests, so $7$ goes in the middle region.

**Work out the two "only" regions.** The heat circle holds $24$ chips in total, and $7$ of them are in the overlap, so only heat is $24 - 7 = 17$. The vibration circle holds $18$, so only vibration is $18 - 7 = 11$.

**Work out "neither".** The chips inside the circles number $17 + 7 + 11 = 35$, and the lot has $60$, so neither is $60 - 35 = 25$.

![Venn diagram of heat failures A and vibration failures B: 17 only in the first circle, 7 in the overlap, 11 only in the second circle, 25 outside both](https://posh-nightingale-269.convex.site/dojo/figures/b4aa978da5634d60.svg)

**Check.** The four regions add to $17 + 7 + 11 + 25 = 60$, the whole lot.

---

:: role=check kp=venn-region-probabilities id=venn-probabilities-lesson-check-1
? A class has $50$ students. Of these, $30$ take Mathematics, $22$ take Physics and $9$ take both. How many students take **only** Physics?

**Answer:** 13

**Solution:**
**Step:** Recall that in a two-circle Venn diagram $n(A \text{ only}) = n(A) - n(A \cap B)$, $n(B \text{ only}) = n(B) - n(A \cap B)$, and the four regions add to $n(S)$. The $9$ students who take both subjects are inside the Physics circle, but they are not "only Physics".
**Step:** Subtract the overlap from the Physics total: $22 - 9 = 13$ students take only Physics.

---

:: role=check kp=venn-region-probabilities id=venn-probabilities-lesson-check-1b
? Of $70$ drivers surveyed, $40$ own a car, $25$ own a bike and $10$ own both. How many own neither?

**Answer:** 15

**Solution:**
**Step:** Recall that in a two-circle Venn diagram $n(A \text{ only}) = n(A) - n(A \cap B)$, $n(B \text{ only}) = n(B) - n(A \cap B)$, and the four regions add to $n(S)$. Fill the regions from the middle outwards. Only car is $40 - 10 = 30$, only bike is $25 - 10 = 15$, and both is $10$, so the circles hold $30 + 10 + 15 = 55$ drivers.
**Step:** The remaining drivers are in neither circle: $70 - 55 = 15$.

---

## Example: reading a probability from a Venn diagram
:: role=example kp=venn-region-probabilities id=venn-probabilities-sec2

The diagram shows two events $A$ and $B$ and the number of equally likely outcomes in each region. Find $P(A \cup B)$.

![Venn diagram of A and B: 18 only in the first circle, 12 in the overlap, 25 only in the second circle, 45 outside both](https://posh-nightingale-269.convex.site/dojo/figures/3dd27efddf2dbe09.svg)

**Find the total.** Add all four regions: $18 + 12 + 25 + 45 = 100$ outcomes in the sample space.

**Find the favourable count.** $A \cup B$ is everything inside either circle, which means the three regions that are **not** "neither":

![The same Venn diagram with both circles shaded](https://posh-nightingale-269.convex.site/dojo/figures/6e38e7a1a515a2c2.svg)

$$n = 18 + 12 + 25 = 55.$$

**Divide.**

$$P(A \cup B) = \frac{55}{100} = 0.55.$$

**Check.** The addition rule agrees: $A$ has $18 + 12 = 30$, $B$ has $12 + 25 = 37$, and $30 + 37 - 12 = 55$.

---

:: role=check kp=venn-region-probabilities id=venn-probabilities-lesson-check-2
? The diagram shows two events $A$ and $B$ and the number of equally likely outcomes in each region. Find $P(A \cap B)$.

![Venn diagram of A and B: 14 only in the first circle, 6 in the overlap, 20 only in the second circle, 60 outside both](https://posh-nightingale-269.convex.site/dojo/figures/e611aaebc23d4e17.svg)

**Answer:** 0.06

**Solution:**
**Step:** Recall that for equally likely outcomes $P(E) = \dfrac{n(E)}{n(S)}$, with $n(S)$ the sum of all four regions. The total is $14 + 6 + 20 + 60 = 100$ outcomes.
**Step:** $A \cap B$ is the overlap, which holds $6$ outcomes, so $P(A \cap B) = \dfrac{6}{100} = 0.06$.

---

:: role=check kp=venn-region-probabilities id=venn-probabilities-lesson-check-2b
? The diagram shows two events $A$ and $B$ and the number of equally likely outcomes in each region. Find $P(A)$.

![Venn diagram of A and B: 9 only in the first circle, 16 in the overlap, 5 only in the second circle, 70 outside both](https://posh-nightingale-269.convex.site/dojo/figures/00808e26a1d3d15c.svg)

**Answer:** 0.25

**Solution:**
**Step:** Recall that for equally likely outcomes $P(E) = \dfrac{n(E)}{n(S)}$, with $n(S)$ the sum of all four regions. The total is $9 + 16 + 5 + 70 = 100$. The event $A$ is the whole of its circle, which is the "only $A$" region and the overlap together.
**Step:** That is $9 + 16 = 25$ outcomes, so $P(A) = \dfrac{25}{100} = 0.25$.

---

## Example: from a survey to a probability
:: role=example kp=venn-region-probabilities id=venn-probabilities-sec3

A survey of $120$ programmers found that $70$ use Python, $55$ use C and $30$ use both. One programmer is chosen at random. What is the probability that they use at least one of the two languages?

**Fill the Venn diagram.** Let $P$ be "uses Python" and $C$ be "uses C". Thirty use both, so the overlap is $30$. Only Python is $70 - 30 = 40$ and only C is $55 - 30 = 25$.

**Count the programmers who use neither.** The circles hold $40 + 30 + 25 = 95$, so neither is $120 - 95 = 25$.

![Venn diagram of Python users P and C users C: 40 only in the first circle, 30 in the overlap, 25 only in the second circle, 25 outside both](https://posh-nightingale-269.convex.site/dojo/figures/ce1fd9fe27ff677c.svg)

**Read the probability.** "At least one" means inside either circle, which is $40 + 30 + 25 = 95$ programmers out of $120$:

$$P(P \cup C) = \frac{95}{120} = \frac{19}{24}.$$

**Check.** The probability of the opposite, using neither, is $\dfrac{25}{120}$, and $\dfrac{95}{120} + \dfrac{25}{120} = 1$.

---

:: role=check kp=venn-region-probabilities id=venn-probabilities-lesson-check-3
? A survey of $80$ homes found that $45$ have fibre internet, $30$ have cable and $12$ have both. One home is chosen at random. What is the probability that it has at least one of the two? Give a decimal.

**Answer:** 0.7875

**Solution:**
**Step:** Recall the counting form of the addition rule, $n(A \cup B) = n(A) + n(B) - n(A \cap B)$, and $n(\text{neither}) = n(S) - n(A \cup B)$. The homes with at least one connection number $45 + 30 - 12 = 63$, because the $12$ homes with both are in each total and must be counted once.
**Step:** The probability is $\dfrac{63}{80} = 0.7875$.

---

:: role=check kp=venn-region-probabilities id=venn-probabilities-lesson-check-3b
? Of $100$ boards, $36$ fail the visual check, $28$ fail the electrical check and $14$ fail both. One board is chosen at random. What is the probability that it fails neither check?

**Answer:** 0.5

**Solution:**
**Step:** Recall the counting form of the addition rule, $n(A \cup B) = n(A) + n(B) - n(A \cap B)$, and $n(\text{neither}) = n(S) - n(A \cup B)$. The boards that fail at least one check number $36 + 28 - 14 = 50$, so $50$ boards fail neither.
**Step:** The probability is $\dfrac{50}{100} = 0.5$.

---

## Example: a region with a complement
:: role=example kp=venn-region-probabilities id=venn-probabilities-sec4

Events $A$ and $B$ have $P(A) = 0.6$, $P(B) = 0.35$ and $P(A \cup B) = 0.75$. Find $P(A \cap B')$, the probability of $A$ but **not** $B$.

**Find the overlap first.** The addition rule gives

$$P(A \cap B) = P(A) + P(B) - P(A \cup B) = 0.6 + 0.35 - 0.75 = 0.2.$$

**Fill the Venn diagram.** Only $A$ is $0.6 - 0.2 = 0.4$, and only $B$ is $0.35 - 0.2 = 0.15$. Neither is $1 - 0.75 = 0.25$.

![Venn diagram with region probabilities: 0.4 only in A, 0.2 in the overlap, 0.15 only in B, 0.25 outside](https://posh-nightingale-269.convex.site/dojo/figures/106522f1b6d78d5f.svg)

**Pick the region.** $A \cap B'$ means in $A$ and outside $B$, which is the "only $A$" region.

$$P(A \cap B') = 0.4.$$

**Check.** The four regions add to $0.4 + 0.2 + 0.15 + 0.25 = 1$.

---

:: role=check kp=venn-region-probabilities id=venn-probabilities-lesson-check-4
? Given $P(A) = 0.5$, $P(A \cap B) = 0.15$ and $P(A \cup B) = 0.8$, find $P(A' \cap B)$.

**Answer:** 0.3

**Solution:**
**Step:** Recall that $P(A' \cap B) = P(B) - P(A \cap B)$ and $P(B) = P(A \cup B) - P(A) + P(A \cap B)$. $A' \cap B$ is the "only $B$" region. Everything in $A \cup B$ is either in $A$ or only in $B$, so $P(A' \cap B) = P(A \cup B) - P(A)$.
**Step:** Substitute: $0.8 - 0.5 = 0.3$. Check with $P(B) = 0.8 + 0.15 - 0.5 = 0.45$, then only $B$ is $0.45 - 0.15 = 0.3$ as well.

---

:: role=check kp=venn-region-probabilities id=venn-probabilities-lesson-check-4b
? Given $P(A) = 0.45$, $P(B) = 0.3$ and $P(A \cup B) = 0.6$, find $P(A \cap B')$.

**Answer:** 0.3

**Solution:**
**Step:** Recall the addition rule solved for the overlap, $P(A \cap B) = P(A) + P(B) - P(A \cup B)$. The overlap is $P(A \cap B) = 0.45 + 0.3 - 0.6 = 0.15$.
**Step:** The region "$A$ but not $B$" is the part of $A$ outside the overlap: $0.45 - 0.15 = 0.3$.

---

## Example: a union that includes a complement
:: role=example kp=venn-region-probabilities id=venn-probabilities-sec5

Events $A$ and $B$ have $P(A) = 0.3$, $P(B) = 0.55$ and $P(A \cap B) = 0.2$. Find $P(A \cup B')$.

**Fill the Venn diagram.** Only $A$ is $0.3 - 0.2 = 0.1$, and only $B$ is $0.55 - 0.2 = 0.35$. The union is $0.1 + 0.2 + 0.35 = 0.65$, so neither is $1 - 0.65 = 0.35$.

![Venn diagram with region probabilities: 0.1 only in A, 0.2 in the overlap, 0.35 only in B, 0.35 outside](https://posh-nightingale-269.convex.site/dojo/figures/1c7b05fce5d8143c.svg)

**Find the regions the event covers.** $A \cup B'$ is everything in $A$ together with everything outside $B$. That covers the "only $A$" region, the overlap (which is in $A$) and the "neither" region (which is outside $B$). The only region it leaves out is "only $B$".

**Add the regions.**

$$P(A \cup B') = 0.1 + 0.2 + 0.35 = 0.65.$$

**Check.** Because the single missing region is "only $B$", also $P(A \cup B') = 1 - 0.35 = 0.65$.

---

:: role=check kp=venn-region-probabilities id=venn-probabilities-lesson-check-5
? Given $P(A) = 0.4$, $P(B) = 0.5$ and $P(A \cap B) = 0.2$, find $P(A' \cup B)$.

**Answer:** 0.8

**Solution:**
**Step:** Recall the complement rule $P(E) = 1 - P(E')$, and that $(A' \cup B)' = A \cap B'$. $A' \cup B$ covers everything except the one region that is in $A$ and not in $B$, namely "only $A$". Only $A$ has probability $0.4 - 0.2 = 0.2$.
**Step:** Take that region away from the whole sample space: $P(A' \cup B) = 1 - 0.2 = 0.8$.

---

:: role=check kp=venn-region-probabilities id=venn-probabilities-lesson-check-5b
? Given $P(A) = \dfrac13$, $P(B) = \dfrac14$ and $P(A \cap B) = \dfrac1{12}$, find $P(A \cup B')$. Give a fraction.

**Answer:** \frac{5}{6}

**Solution:**
**Step:** Recall the complement rule $P(E) = 1 - P(E')$, and that $(A \cup B')' = A' \cap B$. $A \cup B'$ covers everything except the region "only $B$", which has probability $P(B) - P(A \cap B) = \dfrac{3}{12} - \dfrac{1}{12} = \dfrac{2}{12}$.
**Step:** Take that region away from the whole sample space: $P(A \cup B') = 1 - \dfrac{2}{12} = \dfrac{10}{12} = \dfrac56$.

---

## Example: finding the probability of a complement
:: role=example kp=venn-region-probabilities id=venn-probabilities-sec6

Events $A$ and $B$ have $P(B) = 0.5$, $P(A \cap B) = 0.3$ and $P(A \cup B) = 0.85$. Find $P(A')$.

**Find $P(A)$ first.** The complement rule needs $P(A)$, and the addition rule gives it:

$$0.85 = P(A) + 0.5 - 0.3 \quad\Rightarrow\quad P(A) = 0.85 + 0.3 - 0.5 = 0.65.$$

**Apply the complement rule.**

$$P(A') = 1 - P(A) = 1 - 0.65 = 0.35.$$

**Check on the diagram.** Only $A$ is $0.65 - 0.3 = 0.35$, only $B$ is $0.5 - 0.3 = 0.2$, and neither is $1 - 0.85 = 0.15$. The outside of circle $A$ is "only $B$" plus "neither", which is $0.2 + 0.15 = 0.35$.

![Venn diagram with region probabilities: 0.35 only in A, 0.3 in the overlap, 0.2 only in B, 0.15 outside](https://posh-nightingale-269.convex.site/dojo/figures/cea105d04945c103.svg)

---

:: role=check kp=venn-region-probabilities id=venn-probabilities-lesson-check-6
? Given $P(A) = 0.35$, $P(A \cap B) = 0.1$ and $P(A \cup B) = 0.6$, find $P(B')$.

**Answer:** 0.65

**Solution:**
**Step:** Recall the addition rule $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. Use the addition rule to find $P(B)$: $0.6 = 0.35 + P(B) - 0.1$, so $P(B) = 0.6 + 0.1 - 0.35 = 0.35$.
**Step:** Apply the complement rule: $P(B') = 1 - 0.35 = 0.65$.

---

:: role=check kp=venn-region-probabilities id=venn-probabilities-lesson-check-6b
? Given $P(B) = \dfrac12$, $P(A \cap B) = \dfrac15$ and $P(A \cup B) = \dfrac7{10}$, find $P(A')$. Give a fraction.

**Answer:** \frac{3}{5}

**Solution:**
**Step:** Recall the addition rule $P(A \cup B) = P(A) + P(B) - P(A \cap B)$. Use the addition rule over a common denominator of $10$: $\dfrac{7}{10} = P(A) + \dfrac{5}{10} - \dfrac{2}{10}$, so $P(A) = \dfrac{7}{10} + \dfrac{2}{10} - \dfrac{5}{10} = \dfrac{4}{10}$.
**Step:** Apply the complement rule: $P(A') = 1 - \dfrac{4}{10} = \dfrac{6}{10} = \dfrac35$.

---

# Lesson: recap
:: id=venn-probabilities-recap minutes=4 title="Probabilities From Venn Diagrams: recap"

## Venn diagrams with numbers in them
:: role=tutorial kp=venn-region-probabilities

A two-event diagram has four regions: only $A$, both, only $B$, neither. Fill them from the middle outwards (overlap, then each circle minus the overlap, then total minus the circles). Any event, including complements such as $A \cap B'$ or $A' \cup B$, is the sum of the regions it covers.

---

## Example: a Venn diagram
:: role=example kp=venn-region-probabilities

If $P(A) = 0.4$, $P(B) = 0.3$ and $P(A \cap B) = 0.1$, then only $A$ is $0.3$, only $B$ is $0.2$ and neither is $1 - 0.6 = 0.4$. So $P(A' \cap B') = 0.4$.
