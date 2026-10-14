---
topic: union-and-intersection
title: Unions and Intersections of Events
order: 91
kps:
  - key: union-intersection
    title: The union and the intersection of events
    prerequisites: [sample-spaces-and-events/sample-spaces]
    from: [event-operations]
---

# Lesson: full
:: id=union-and-intersection-lesson minutes=35 title="Unions and Intersections of Events"

## Sets, and the union of two events
:: role=tutorial kp=union-intersection

An event is a **set**: a collection of outcomes, written in braces. Two facts about sets matter:

- Order does not matter: $\{3, 5, 8\}$ and $\{8, 3, 5\}$ are the same set.
- Each element is written **once**: if a unit appears twice, we still list it once.

We write $x \in A$ for "$x$ is an element of $A$" and $x \notin A$ for "it is not".

To combine two events, we start with the **union**. The union of $A$ and $B$, written $A \cup B$, is the event that **$A$ occurs, or $B$ occurs, or both**. As a set it holds every element that is in $A$ or in $B$ or in both.

A **Venn diagram** pictures this. The rectangle is the sample space, and each circle is an event. The union is everything inside **either** circle.

---

## Example: the union from a Venn diagram
:: role=example kp=union-intersection id=union-and-intersection-sec1

Two test benches each flag some units by their serial number. Bench $P$ flags the units $\{3, 5, 8, 12\}$ and bench $Q$ flags $\{5, 8, 9\}$, as shown. Find $P \cup Q$, the units flagged by at least one bench.

![Venn diagram of P and Q: 3 and 12 only in P, 5 and 8 in both, 9 only in Q](https://posh-nightingale-269.convex.site/dojo/figures/ced83436badcfef7.svg)

**What to shade.** The union is all the area inside $P$ or inside $Q$ or inside both, so we shade both circles completely.

![The same Venn diagram with every part of both circles shaded](https://posh-nightingale-269.convex.site/dojo/figures/756db9218671c4ee.svg)

**Read the shaded region.** It contains $3$ and $12$ (only in $P$), $5$ and $8$ (in both), and $9$ (only in $Q$).

**Write the set.** The units $5$ and $8$ are in both circles, but a set lists each element once, so

$$P \cup Q = \{3, 5, 8, 9, 12\}.$$

---

:: role=check kp=union-intersection id=union-and-intersection-lesson-check-1
? Bench $X$ flags the units $\{4, 9, 15\}$ and bench $Y$ flags $\{9, 15, 22\}$. Find $X \cup Y$.

Enter one element per box, in any order.

**Input:**
**Answer:** 4
**Input:**
**Answer:** 9
**Input:**
**Answer:** 15
**Input:**
**Answer:** 22
**Order:** any

**Solution:**
**Step:** Recall the union $X \cup Y = \{x : x \in X \text{ or } x \in Y \text{ (or both)}\}$. The union holds everything in $X$ or in $Y$ or in both. Take $4, 9, 15$ from $X$, then add the one element of $Y$ that is new, $22$. Units $9$ and $15$ are in both sets but are listed once, so $X \cup Y = \{4, 9, 15, 22\}$.

---

:: role=check kp=union-intersection id=union-and-intersection-lesson-check-1b
? Bench $S$ flags the units $\{6, 10\}$ and bench $T$ flags $\{3, 8, 14\}$. The two sets have no unit in common. Find $S \cup T$.

Enter one element per box, in any order.

**Input:**
**Answer:** 3
**Input:**
**Answer:** 6
**Input:**
**Answer:** 8
**Input:**
**Answer:** 10
**Input:**
**Answer:** 14
**Order:** any

**Solution:**
**Step:** Recall the union $S \cup T = \{x : x \in S \text{ or } x \in T \text{ (or both)}\}$. With nothing in common, the union is simply every element of $S$ together with every element of $T$: $6, 10$ and $3, 8, 14$. In increasing order, $S \cup T = \{3, 6, 8, 10, 14\}$, five elements.

---

## The union without a picture
:: role=tutorial kp=union-intersection

You do not need to draw a Venn diagram each time. To find $A \cup B$ from two lists:

1. Write down every element of $A$.
2. Go through the elements of $B$ one at a time. Add an element only if it is **not already** in your list.

Take $A = \{a, b, c\}$ and $B = \{b, d, f\}$. Start with $a, b, c$. Then $b$ is already there (skip it), $d$ is new (add it) and $f$ is new (add it). So $A \cup B = \{a, b, c, d, f\}$.

---

## Example: a union by going through the list
:: role=example kp=union-intersection id=union-and-intersection-sec2

Three groups of fault codes are $X = \{3, 4, 8, 11\}$, $Y = \{2, 4, 9\}$ and $Z = \{3, 6, 8, 12\}$. Find $X \cup Y$, $Y \cup Z$ and $Z \cup X$.

**$X \cup Y$.** Start with $3, 4, 8, 11$. Now go through $Y$: $2$ is new (add), $4$ is already there (skip), $9$ is new (add).

$$X \cup Y = \{2, 3, 4, 8, 9, 11\}.$$

**$Y \cup Z$.** Start with $2, 4, 9$. Go through $Z$: $3$ new, $6$ new, $8$ new, $12$ new, and none is already there.

$$Y \cup Z = \{2, 3, 4, 6, 8, 9, 12\}.$$

**$Z \cup X$.** Start with $3, 6, 8, 12$. Go through $X$: $3$ is already there, $4$ is new, $8$ is already there, $11$ is new.

$$Z \cup X = \{3, 4, 6, 8, 11, 12\}.$$

**Check.** A union can never be smaller than either set, and the order of the two sets does not matter: $Z \cup X$ equals $X \cup Z$.

---

:: role=check kp=union-intersection id=union-and-intersection-lesson-check-2
? If $A = \{1, 3, 5, 7\}$ and $B = \{3, 5, 9\}$, find $A \cup B$.

Enter one element per box, in any order.

**Input:**
**Answer:** 1
**Input:**
**Answer:** 3
**Input:**
**Answer:** 5
**Input:**
**Answer:** 7
**Input:**
**Answer:** 9
**Order:** any

**Solution:**
**Step:** Recall the union $A \cup B = \{x : x \in A \text{ or } x \in B \text{ (or both)}\}$. Start with $1, 3, 5, 7$ from $A$. Going through $B$, $3$ and $5$ are already in the list and $9$ is new, so we add only $9$. The union is $\{1, 3, 5, 7, 9\}$.

---

:: role=check kp=union-intersection id=union-and-intersection-lesson-check-2b
? If $A = \{a, b, c, d\}$ and $B = \{c, d, f\}$, find $A \cup B$.

Enter one element per box, in any order.

**Input:**
**Answer:** a
**Input:**
**Answer:** b
**Input:**
**Answer:** c
**Input:**
**Answer:** d
**Input:**
**Answer:** f
**Order:** any

**Solution:**
**Step:** Recall the union $A \cup B = \{x : x \in A \text{ or } x \in B \text{ (or both)}\}$. Start with $a, b, c, d$. Going through $B$, $c$ and $d$ are already there and $f$ is new, so the union is $\{a, b, c, d, f\}$.

---

## Example: a union of sets described in words
:: role=example kp=union-intersection id=union-and-intersection-sec3

Let $A$ be the set of positive multiples of $3$ that are at most $20$, and $B$ the set of positive multiples of $5$ that are at most $20$. Find $A \cup B$.

**Write each set out.** First turn each description into a list:

$$A = \{3, 6, 9, 12, 15, 18\}, \qquad B = \{5, 10, 15, 20\}.$$

**Combine.** Start with the elements of $A$. Going through $B$: $5$ new, $10$ new, $15$ already there, $20$ new.

**Write the set** in increasing order, so it is easy to read:

$$A \cup B = \{3, 5, 6, 9, 10, 12, 15, 18, 20\}.$$

**Check.** $A$ has $6$ elements and $B$ has $4$, and they share one element, $15$, so the union has $6 + 4 - 1 = 9$ elements. We listed $9$.

---

:: role=check kp=union-intersection id=union-and-intersection-lesson-check-3
? Let $A$ be the positive multiples of $4$ that are at most $12$ and $B$ the positive multiples of $6$ that are at most $12$. Find $A \cup B$.

Enter one element per box, in any order.

**Input:**
**Answer:** 4
**Input:**
**Answer:** 6
**Input:**
**Answer:** 8
**Input:**
**Answer:** 12
**Order:** any

**Solution:**
**Step:** Recall the two operations $A \cup B = \{x : x \in A \text{ or } x \in B\}$ and $A \cap B = \{x : x \in A \text{ and } x \in B\}$. Write the sets out: $A = \{4, 8, 12\}$ and $B = \{6, 12\}$. They share $12$, so it is listed once. The union is $\{4, 6, 8, 12\}$.

---

:: role=check kp=union-intersection id=union-and-intersection-lesson-check-3b
? Let $A$ be the positive multiples of $3$ that are at most $15$ and $B$ the positive multiples of $5$ that are at most $15$. Fill in $A \cup B$ in increasing order.

**Template:** $A \cup B = \{\blank{3}, \blank{5}, \blank{6}, \blank{9}, \blank{10}, \blank{12}, \blank{15}\}$

**Solution:**
**Step:** Recall the two operations $A \cup B = \{x : x \in A \text{ or } x \in B\}$ and $A \cap B = \{x : x \in A \text{ and } x \in B\}$. Write the sets out: $A = \{3, 6, 9, 12, 15\}$ and $B = \{5, 10, 15\}$. They share $15$. Merging in increasing order gives $3, 5, 6, 9, 10, 12, 15$, with $15$ written once.

---

## The intersection of two events
:: role=tutorial kp=union-intersection

The **intersection** of $A$ and $B$, written $A \cap B$, is the event that **both $A$ and $B$ occur**. As a set it holds the elements that are in $A$ **and** in $B$. On a Venn diagram it is the overlap of the two circles.

Compare the two operations:

- the union $A \cup B$ is *or* (either one, or both), so it is the larger set;
- the intersection $A \cap B$ is *and* (both at once), so it is the smaller set.

If two sets share no element at all, the intersection is the **empty set**, written $\emptyset$ or $\{\ \}$.

---

## Example: the intersection from a Venn diagram
:: role=example kp=union-intersection id=union-and-intersection-sec4

Test bench $M$ flags the units $\{2, 4, 7, 11\}$ and bench $N$ flags $\{4, 7, 13, 15\}$, as shown. Find $M \cap N$, the units flagged by **both** benches.

![Venn diagram of M and N: 2 and 11 only in M, 4 and 7 in both, 13 and 15 only in N](https://posh-nightingale-269.convex.site/dojo/figures/24322b1d0664b1eb.svg)

**What to shade.** The intersection is the area inside $M$ **and** inside $N$ at the same time, which is only the overlap of the circles.

![The same Venn diagram with only the overlap of the two circles shaded](https://posh-nightingale-269.convex.site/dojo/figures/ff52245c4199180f.svg)

**Read the shaded region.** The only numbers in the overlap are $4$ and $7$:

$$M \cap N = \{4, 7\}.$$

**Check.** Each of $4$ and $7$ is in both original lists, and no other unit appears in both.

---

:: role=check kp=union-intersection id=union-and-intersection-lesson-check-4
? Bench $X$ flags the units $\{4, 9, 15\}$ and bench $Y$ flags $\{9, 15, 22\}$. Find $X \cap Y$.

Enter one element per box, in any order.

**Input:**
**Answer:** 9
**Input:**
**Answer:** 15
**Order:** any

**Solution:**
**Step:** Recall the intersection $X \cap Y = \{x : x \in X \text{ and } x \in Y\}$. The intersection holds the units flagged by both benches. Check each element of $X$: $4$ is not in $Y$, $9$ is in $Y$ and $15$ is in $Y$. So $X \cap Y = \{9, 15\}$.

---

:: role=check kp=union-intersection id=union-and-intersection-lesson-check-4b
? Bench $S$ flags the units $\{6, 10, 13, 21\}$ and bench $T$ flags $\{3, 10, 13, 17, 21\}$. Find $S \cap T$.

Enter one element per box, in any order.

**Input:**
**Answer:** 10
**Input:**
**Answer:** 13
**Input:**
**Answer:** 21
**Order:** any

**Solution:**
**Step:** Recall the intersection $S \cap T = \{x : x \in S \text{ and } x \in T\}$. Check each element of $S$ against $T$: $6$ is not in $T$, while $10$, $13$ and $21$ are. The units $3$ and $17$ are only in $T$, so they are not shared. Hence $S \cap T = \{10, 13, 21\}$.

---

## The intersection without a picture
:: role=tutorial kp=union-intersection

To find $A \cap B$ from two lists, go through the elements of $A$ one at a time and ask: *is this one also in $B$?* Keep it if yes and drop it if not.

Take $A = \{a, b, c\}$ and $B = \{b, d, f\}$. Is $a \in B$? No. Is $b \in B$? Yes, keep it. Is $c \in B$? No. So $A \cap B = \{b\}$.

---

## Example: three intersections
:: role=example kp=union-intersection id=union-and-intersection-sec5

Fault-code groups are $X = \{3, 6, 9, 12\}$, $Y = \{2, 4, 6, 8, 10, 12\}$ and $Z = \{1, 5, 7, 11\}$. Find $X \cap Y$, $Y \cap Z$ and $Z \cap X$.

**$X \cap Y$.** Go through $X$ and test each element against $Y$: $3 \notin Y$, $6 \in Y$ (keep), $9 \notin Y$, $12 \in Y$ (keep).

$$X \cap Y = \{6, 12\}.$$

**$Y \cap Z$.** Go through $Y$ and test against $Z$: none of $2, 4, 6, 8, 10, 12$ is in $Z$. The two sets have nothing in common, so the intersection is the empty set:

$$Y \cap Z = \emptyset.$$

**$Z \cap X$.** Go through $Z$ and test against $X$: none of $1, 5, 7, 11$ is in $X$, so

$$Z \cap X = \emptyset.$$

**Check.** An intersection is never larger than either set, and the order does not matter, so $Z \cap X = X \cap Z$.

---

:: role=check kp=union-intersection id=union-and-intersection-lesson-check-5
? If $A = \{a, b, d, f\}$ and $B = \{b, c, d, g\}$, find $A \cap B$.

Enter one element per box, in any order.

**Input:**
**Answer:** b
**Input:**
**Answer:** d
**Order:** any

**Solution:**
**Step:** Recall the intersection $A \cap B = \{x : x \in A \text{ and } x \in B\}$. Go through $A$ and keep what is also in $B$: $a$ is not in $B$, $b$ is, $d$ is, and $f$ is not. So $A \cap B = \{b, d\}$.

---

:: role=check kp=union-intersection id=union-and-intersection-lesson-check-5b
? If $P = \{7, 14, 21, 28\}$ and $Q = \{5, 14, 28, 35, 42\}$, find $P \cap Q$.

Enter one element per box, in any order.

**Input:**
**Answer:** 14
**Input:**
**Answer:** 28
**Order:** any

**Solution:**
**Step:** Recall the intersection $P \cap Q = \{x : x \in P \text{ and } x \in Q\}$. Test each element of $P$ against $Q$: $7$ is not in $Q$, $14$ is, $21$ is not and $28$ is. The shared elements are $14$ and $28$, so $P \cap Q = \{14, 28\}$.

---

## Example: an intersection of sets described in words
:: role=example kp=union-intersection id=union-and-intersection-sec6

Let $A$ be the positive multiples of $4$ that are at most $36$, and $B$ the positive multiples of $6$ that are at most $36$. Find $A \cap B$.

**Write each set out.**

$$A = \{4, 8, 12, 16, 20, 24, 28, 32, 36\}, \qquad B = \{6, 12, 18, 24, 30, 36\}.$$

**Keep what is in both.** Go through $B$, the shorter list: $6 \notin A$, $12 \in A$, $18 \notin A$, $24 \in A$, $30 \notin A$, $36 \in A$.

$$A \cap B = \{12, 24, 36\}.$$

**Why these numbers.** A number in both lists is a multiple of both $4$ and $6$, so it is a multiple of $12$, the smallest number that both divide. The multiples of $12$ up to $36$ are exactly $12$, $24$ and $36$.

---

:: role=check kp=union-intersection id=union-and-intersection-lesson-check-6
? Let $A$ be the positive multiples of $3$ that are at most $30$ and $B$ the positive multiples of $5$ that are at most $30$. Find $A \cap B$.

Enter one element per box, in any order.

**Input:**
**Answer:** 15
**Input:**
**Answer:** 30
**Order:** any

**Solution:**
**Step:** Recall the intersection $A \cap B = \{x : x \in A \text{ and } x \in B\}$. A number in both sets is a multiple of $3$ and of $5$, so a multiple of $15$. The multiples of $15$ up to $30$ are $15$ and $30$, so $A \cap B = \{15, 30\}$.

---

:: role=check kp=union-intersection id=union-and-intersection-lesson-check-6b
? Let $A$ be the positive multiples of $4$ that are at most $40$ and $B$ the positive multiples of $10$ that are at most $40$. Find $A \cap B$.

Enter one element per box, in any order.

**Input:**
**Answer:** 20
**Input:**
**Answer:** 40
**Order:** any

**Solution:**
**Step:** Recall the intersection $A \cap B = \{x : x \in A \text{ and } x \in B\}$. Write them out: $A = \{4, 8, 12, 16, 20, 24, 28, 32, 36, 40\}$ and $B = \{10, 20, 30, 40\}$. Testing each element of $B$ against $A$, $10$ and $30$ are not in $A$, while $20$ and $40$ are. So $A \cap B = \{20, 40\}$.

---

# Lesson: recap
:: id=union-and-intersection-recap minutes=4 title="Unions and Intersections of Events: recap"

## Union and intersection
:: role=tutorial kp=union-intersection

$A \cup B$ is "$A$ or $B$ or both": start with $A$ and add what is new from $B$, listing each element once. $A \cap B$ is "both": keep the elements of $A$ that are also in $B$. To count a union, add the sizes and subtract the overlap once: $n(A \cup B) = n(A) + n(B) - n(A \cap B)$.

---

## Example: union and intersection
:: role=example kp=union-intersection

With $A = \{1, 4, 6, 9\}$ and $B = \{4, 9, 10\}$: $A \cup B = \{1, 4, 6, 9, 10\}$ (start with $A$, add $10$) and $A \cap B = \{4, 9\}$ (the elements of $A$ that are in $B$).
