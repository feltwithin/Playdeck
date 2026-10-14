:: id=event-operations-01 kp=union-intersection d=1 section=union-and-intersection-sec2
? Two fault logs list the error codes $A = \{p, q, r, s\}$ and $B = \{r, s, u, v\}$. Find $A \cup B$.

Enter one element per box, in any order.

**Input:**
**Answer:** p
**Input:**
**Answer:** q
**Input:**
**Answer:** r
**Input:**
**Answer:** s
**Input:**
**Answer:** u
**Input:**
**Answer:** v
**Order:** any

**Solution:**
**Step:** Recall the union of two events:
$$A \cup B = \{x : x \in A \text{ or } x \in B \text{ (or both)}\},$$
the event that at least one of $A$, $B$ happens.
**Step:** The union $A \cup B$ holds every element that is in $A$, or in $B$, or in both. A good way to build it is to start with all of $A$ and then add what $B$ contributes that is new.
**Step:** Start with the elements of $A$: $p, q, r, s$. Now go through $B$: $r$ is already in the list, $s$ is already in the list, $u$ is new and $v$ is new.
**Step:** Add $u$ and $v$ to get $A \cup B = \{p, q, r, s, u, v\}$. The shared codes $r$ and $s$ appear once, because a set lists each element only once.

---

:: id=event-operations-02 kp=union-intersection d=1 section=union-and-intersection-sec2
? Two test benches flag the units $X = \{2, 5, 7, 9\}$ and $Y = \{5, 8, 9, 12\}$. Find $X \cup Y$.

Enter one element per box, in any order.

**Input:**
**Answer:** 2
**Input:**
**Answer:** 5
**Input:**
**Answer:** 7
**Input:**
**Answer:** 8
**Input:**
**Answer:** 9
**Input:**
**Answer:** 12
**Order:** any

**Solution:**
**Step:** Recall the union of two events:
$$X \cup Y = \{x : x \in X \text{ or } x \in Y \text{ (or both)}\},$$
the event that at least one of $X$, $Y$ happens.
**Step:** The union is the set of units flagged by at least one bench. We start from $X$ and add the new elements of $Y$.
**Step:** Start with $2, 5, 7, 9$. In $Y$: $5$ is already there, $8$ is new, $9$ is already there and $12$ is new.
**Step:** Add $8$ and $12$. In increasing order the union is $X \cup Y = \{2, 5, 7, 8, 9, 12\}$, six elements. The units $5$ and $9$ were flagged twice, but they are counted once.

---

:: id=event-operations-03 kp=union-intersection d=2 section=union-and-intersection-sec2
? Two groups of fault codes are $S = \{3, 6\}$ and $T = \{1, 4, 8\}$. Find $S \cup T$.

Enter one element per box, in any order.

**Input:**
**Answer:** 1
**Input:**
**Answer:** 3
**Input:**
**Answer:** 4
**Input:**
**Answer:** 6
**Input:**
**Answer:** 8
**Order:** any

**Solution:**
**Step:** Recall the union of two events:
$$S \cup T = \{x : x \in S \text{ or } x \in T \text{ (or both)}\},$$
the event that at least one of $S$, $T$ happens.
**Step:** The union holds everything in $S$ or $T$ or both. First compare the two sets to see if they overlap at all.
**Step:** $S = \{3, 6\}$ and $T = \{1, 4, 8\}$ share no element, so nothing needs to be skipped. The union is just all of $S$ together with all of $T$.
**Step:** Combining and writing in increasing order gives $S \cup T = \{1, 3, 4, 6, 8\}$. Its size is $2 + 3 = 5$, as it must be when two sets have no element in common.

---

:: id=event-operations-04 kp=union-intersection d=1 section=union-and-intersection-sec2
? Two logs list the register names $A = \{w, x, y, z\}$ and $B = \{y, z, u\}$. Find $A \cup B$.

Enter one element per box, in any order.

**Input:**
**Answer:** u
**Input:**
**Answer:** w
**Input:**
**Answer:** x
**Input:**
**Answer:** y
**Input:**
**Answer:** z
**Order:** any

**Solution:**
**Step:** Recall the union of two events:
$$A \cup B = \{x : x \in A \text{ or } x \in B \text{ (or both)}\},$$
the event that at least one of $A$, $B$ happens.
**Step:** The union of two sets contains every element that appears in either of them. We copy $A$ first and then look for anything new in $B$.
**Step:** Start with $w, x, y, z$. In $B$, the names $y$ and $z$ are already in the list, so only $u$ is new.
**Step:** Add $u$ to get $A \cup B = \{u, w, x, y, z\}$. The union is never smaller than either set: it has $5$ elements and the larger set $A$ has $4$.

---

:: id=event-operations-05 kp=union-intersection d=2 section=union-and-intersection-sec3
? Let $A$ be the positive multiples of $3$ that are at most $12$, and $B$ the positive multiples of $4$ that are at most $12$. Find $A \cup B$.

Enter one element per box, in any order.

**Input:**
**Answer:** 3
**Input:**
**Answer:** 4
**Input:**
**Answer:** 6
**Input:**
**Answer:** 8
**Input:**
**Answer:** 9
**Input:**
**Answer:** 12
**Order:** any

**Solution:**
**Step:** Recall the two basic operations on events:
$$A \cup B = \{x : x \in A \text{ or } x \in B\}, \qquad A \cap B = \{x : x \in A \text{ and } x \in B\}.$$
**Step:** The sets are described in words, so first write each out as a list. The positive multiples of $3$ up to $12$ are $A = \{3, 6, 9, 12\}$, and the positive multiples of $4$ up to $12$ are $B = \{4, 8, 12\}$.
**Step:** Start from $A$: $3, 6, 9, 12$. Going through $B$: $4$ is new, $8$ is new and $12$ is already there.
**Step:** The union is $\{3, 4, 6, 8, 9, 12\}$. The number $12$ is in both lists because it is a multiple of both $3$ and $4$, and it is written once.

---

:: id=event-operations-06 kp=union-intersection d=2 section=union-and-intersection-sec3
? Let $A$ be the positive multiples of $2$ that are at most $12$, and $B$ the positive multiples of $6$ that are at most $12$. Find $A \cup B$.

Enter one element per box, in any order.

**Input:**
**Answer:** 2
**Input:**
**Answer:** 4
**Input:**
**Answer:** 6
**Input:**
**Answer:** 8
**Input:**
**Answer:** 10
**Input:**
**Answer:** 12
**Order:** any

**Solution:**
**Step:** Recall the two basic operations on events:
$$A \cup B = \{x : x \in A \text{ or } x \in B\}, \qquad A \cap B = \{x : x \in A \text{ and } x \in B\}.$$
**Step:** Write the sets out: $A = \{2, 4, 6, 8, 10, 12\}$ and $B = \{6, 12\}$.
**Step:** Start from $A$. Going through $B$, both $6$ and $12$ are already in $A$, so nothing new is added.
**Step:** The union is $A$ itself: $\{2, 4, 6, 8, 10, 12\}$. This happens whenever one set sits entirely inside the other, here because every multiple of $6$ is also a multiple of $2$.

---

:: id=event-operations-07 kp=union-intersection d=1 section=union-and-intersection-sec5
? Two fault logs list the codes $A = \{b, c, d, f, g\}$ and $B = \{d, f, g, h, k\}$. Find $A \cap B$.

Enter one element per box, in any order.

**Input:**
**Answer:** d
**Input:**
**Answer:** f
**Input:**
**Answer:** g
**Order:** any

**Solution:**
**Step:** Recall the intersection of two events:
$$A \cap B = \{x : x \in A \text{ and } x \in B\},$$
the event that both $A$ and $B$ happen.
**Step:** The intersection $A \cap B$ holds only the elements that are in both sets. We go through $A$ and ask, for each element, whether it is also in $B$.
**Step:** $b$ is not in $B$, $c$ is not in $B$, $d$ is in $B$, $f$ is in $B$ and $g$ is in $B$.
**Step:** The elements of $A$ that are also in $B$ are $d, f, g$, so $A \cap B = \{d, f, g\}$. The codes $h$ and $k$ are in $B$ only, so they do not belong.

---

:: id=event-operations-08 kp=union-intersection d=1 section=union-and-intersection-sec4
? Two test benches flag the units $S = \{3, 5, 8, 11\}$ and $T = \{2, 5, 8, 9\}$. Find $S \cap T$, the units flagged by both benches.

Enter one element per box, in any order.

**Input:**
**Answer:** 5
**Input:**
**Answer:** 8
**Order:** any

**Solution:**
**Step:** Recall the intersection of two events:
$$S \cap T = \{x : x \in S \text{ and } x \in T\},$$
the event that both $S$ and $T$ happen.
**Step:** The intersection is the set of units flagged by both benches, so each element must be in $S$ and in $T$. We test the elements of $S$ one by one.
**Step:** $3$ is not in $T$, $5$ is in $T$, $8$ is in $T$ and $11$ is not in $T$.
**Step:** The elements that passed are $5$ and $8$, so $S \cap T = \{5, 8\}$. The units $2$ and $9$ are in $T$ only, so they are left out.

---

:: id=event-operations-09 kp=union-intersection d=1 section=union-and-intersection-sec5
? Two logs list the register names $A = \{g, h, j, k, m, n\}$ and $B = \{h, m, p, q\}$. Find $A \cap B$.

Enter one element per box, in any order.

**Input:**
**Answer:** h
**Input:**
**Answer:** m
**Order:** any

**Solution:**
**Step:** Recall the intersection of two events:
$$A \cap B = \{x : x \in A \text{ and } x \in B\},$$
the event that both $A$ and $B$ happen.
**Step:** An element is in $A \cap B$ only if it is in both lists. Because $B$ is the shorter list, we can test each of its elements against $A$.
**Step:** $h$ is in $A$, $m$ is in $A$, $p$ is not in $A$ and $q$ is not in $A$.
**Step:** Keep $h$ and $m$, so $A \cap B = \{h, m\}$. The intersection can never have more elements than the smaller set, and here it has $2$ against $B$'s $4$.

---

:: id=event-operations-10 kp=union-intersection d=1 section=union-and-intersection-sec5
? Two fault-code groups are $S = \{3, 6, 12, 18, 24, 36\}$ and $T = \{7, 12, 36, 48\}$. Find $S \cap T$.

Enter one element per box, in any order.

**Input:**
**Answer:** 12
**Input:**
**Answer:** 36
**Order:** any

**Solution:**
**Step:** Recall the intersection of two events:
$$S \cap T = \{x : x \in S \text{ and } x \in T\},$$
the event that both $S$ and $T$ happen.
**Step:** We need the codes that appear in both groups. The set $T$ is shorter, so we check each of its elements against $S$.
**Step:** $7$ is not in $S$, $12$ is in $S$, $36$ is in $S$ and $48$ is not in $S$.
**Step:** The codes in both groups are $12$ and $36$, so $S \cap T = \{12, 36\}$. As a check, both numbers are indeed listed in each of the two sets.

---

:: id=event-operations-11 kp=union-intersection d=2 section=union-and-intersection-sec6
? Let $A$ be the positive multiples of $2$ that are at most $30$, and $B$ the positive multiples of $5$ that are at most $30$. Find $A \cap B$.

Enter one element per box, in any order.

**Input:**
**Answer:** 10
**Input:**
**Answer:** 20
**Input:**
**Answer:** 30
**Order:** any

**Solution:**
**Step:** Recall the intersection of two events:
$$A \cap B = \{x : x \in A \text{ and } x \in B\},$$
the event that both $A$ and $B$ happen.
**Step:** A number is in $A \cap B$ when it is a multiple of both $2$ and $5$. We can write the lists out: $A = \{2, 4, \dots, 30\}$ and $B = \{5, 10, 15, 20, 25, 30\}$.
**Step:** Go through $B$ and keep the even numbers: $5$ is odd, $10$ is even, $15$ is odd, $20$ is even, $25$ is odd and $30$ is even.
**Step:** So $A \cap B = \{10, 20, 30\}$. These are the multiples of $10$, the smallest number divisible by both $2$ and $5$, up to $30$.

---

:: id=event-operations-12 kp=union-intersection d=2 section=union-and-intersection-sec6
? Let $A$ be the positive multiples of $5$ that are at most $40$, and $B$ the positive multiples of $10$ that are at most $40$. Find $A \cap B$.

Enter one element per box, in any order.

**Input:**
**Answer:** 10
**Input:**
**Answer:** 20
**Input:**
**Answer:** 30
**Input:**
**Answer:** 40
**Order:** any

**Solution:**
**Step:** Recall the two basic operations on events:
$$A \cup B = \{x : x \in A \text{ or } x \in B\}, \qquad A \cap B = \{x : x \in A \text{ and } x \in B\}.$$
**Step:** Write the sets out: $A = \{5, 10, 15, 20, 25, 30, 35, 40\}$ and $B = \{10, 20, 30, 40\}$.
**Step:** Go through $B$ and test each element against $A$: $10$, $20$, $30$ and $40$ are all multiples of $5$, so every one of them is in $A$.
**Step:** Since all of $B$ lies inside $A$, the intersection is $B$ itself: $A \cap B = \{10, 20, 30, 40\}$. Every multiple of $10$ is automatically a multiple of $5$.

---

:: id=event-operations-13 kp=union-intersection d=3 section=union-and-intersection-sec1
? Event $A$ has $6$ outcomes, event $B$ has $5$ outcomes, and exactly $2$ outcomes are in both. How many outcomes are in $A \cup B$?

**Answer:** 9

**Solution:**
**Step:** Recall how to count the outcomes in a union, so that shared outcomes are counted once:
$$n(A \cup B) = n(A) + n(B) - n(A \cap B).$$
**Step:** If we simply add $6 + 5 = 11$, the two shared outcomes are counted twice, once as part of $A$ and once as part of $B$. A union lists each outcome once, so we must correct for that.
**Step:** Remove the double count by subtracting the overlap once: the number of elements in the union is the size of $A$ plus the size of $B$ minus the size of $A \cap B$.
**Step:** Substituting, $6 + 5 - 2 = 9$.
**Step:** Check with a picture: $A$ has $6 - 2 = 4$ outcomes only in $A$, $B$ has $5 - 2 = 3$ only in $B$, and $2$ are in both. Then $4 + 3 + 2 = 9$.

---


:: id=union-and-intersection-01 kp=union-intersection d=1 section=union-and-intersection-sec1
? Event $A$ has $8$ outcomes, event $B$ has $5$ outcomes, and exactly $3$ outcomes are in both. How many outcomes are in $A \cup B$?

**Answer:** 10

**Solution:**
**Step:** Recall how to count a union so that shared outcomes are counted once:
$$n(A \cup B) = n(A) + n(B) - n(A \cap B).$$
**Step:** Adding $8 + 5 = 13$ counts the $3$ shared outcomes twice, once in $A$ and once in $B$. We subtract the overlap once.
**Step:** $8 + 5 - 3 = 10$. Check: $A$ only has $5$, $B$ only has $2$ and both have $3$, and $5 + 2 + 3 = 10$.

---

:: id=union-and-intersection-02 kp=union-intersection d=2 section=union-and-intersection-sec1
? Event $A$ has $12$ outcomes and event $B$ has $9$ outcomes. The union $A \cup B$ has $16$ outcomes. How many outcomes are in $A \cap B$?

**Answer:** 5

**Solution:**
**Step:** Recall the counting rule for a union:
$$n(A \cup B) = n(A) + n(B) - n(A \cap B).$$
**Step:** Only the overlap is unknown, so we solve for it: $n(A \cap B) = n(A) + n(B) - n(A \cup B)$.
**Step:** Substitute: $12 + 9 - 16 = 5$. Check: $12 + 9 - 5 = 16$, which matches the given union.

---

:: id=union-and-intersection-03 kp=union-intersection d=1 section=union-and-intersection-sec2
? Two fault logs list the error codes $A = \{a, c, e\}$ and $B = \{c, d, e, f\}$. Find $A \cup B$.

Enter one element per box, in any order.

**Input:**
**Answer:** a
**Input:**
**Answer:** c
**Input:**
**Answer:** d
**Input:**
**Answer:** e
**Input:**
**Answer:** f
**Order:** any

**Solution:**
**Step:** Recall that the union $A \cup B$ holds every element that is in $A$, or in $B$, or in both, each listed once.
**Step:** Start with all of $A$: $a, c, e$. Now go through $B$: $c$ is already there, $d$ is new, $e$ is already there and $f$ is new.
**Step:** Add $d$ and $f$ to get $A \cup B = \{a, c, d, e, f\}$. The shared codes $c$ and $e$ appear once.

---

:: id=union-and-intersection-04 kp=union-intersection d=2 section=union-and-intersection-sec3
? Let $A$ be the positive multiples of $4$ that are at most $20$, and $B$ the positive multiples of $10$ that are at most $20$. Find $A \cup B$.

Enter one element per box, in any order.

**Input:**
**Answer:** 4
**Input:**
**Answer:** 8
**Input:**
**Answer:** 10
**Input:**
**Answer:** 12
**Input:**
**Answer:** 16
**Input:**
**Answer:** 20
**Order:** any

**Solution:**
**Step:** Recall that $A \cup B = \{x : x \in A \text{ or } x \in B\}$. The sets are described in words, so we write each out first.
**Step:** $A = \{4, 8, 12, 16, 20\}$ and $B = \{10, 20\}$.
**Step:** Start from $A$. Going through $B$, $10$ is new and $20$ is already in $A$.
**Step:** The union is $\{4, 8, 10, 12, 16, 20\}$. The number $20$ is a multiple of both $4$ and $10$, and it is written once.

---

:: id=union-and-intersection-05 kp=union-intersection d=2 section=union-and-intersection-sec6
? Let $A$ be the positive multiples of $3$ that are at most $30$, and $B$ the positive multiples of $4$ that are at most $30$. Find $A \cap B$.

Enter one element per box, in any order.

**Input:**
**Answer:** 12
**Input:**
**Answer:** 24
**Order:** any

**Solution:**
**Step:** Recall that $A \cap B = \{x : x \in A \text{ and } x \in B\}$, the numbers in both lists.
**Step:** $B = \{4, 8, 12, 16, 20, 24, 28\}$ is the shorter list, so we test each element of $B$ for being a multiple of $3$.
**Step:** $4$ no, $8$ no, $12$ yes, $16$ no, $20$ no, $24$ yes, $28$ no.
**Step:** So $A \cap B = \{12, 24\}$. These are the multiples of $12$, the smallest number divisible by both $3$ and $4$.

---

:: id=union-and-intersection-06 kp=union-intersection d=2 section=union-and-intersection-sec4
? Let $A$ be the event that a unit fails the heat test and $B$ the event that it fails the vibration test. Which phrase describes $A \cap B$?

1. The unit fails at least one of the two tests
2. The unit fails both tests
3. The unit fails heat but passes vibration
4. The unit passes both tests
5. The unit fails heat or fails vibration, but not both

**Correct:** 2

**Solution:**
**Step:** Recall that $A \cap B$ is the event that both $A$ and $B$ happen, the overlap of the two circles.
**Step:** "Fails at least one" is the union $A \cup B$, which is option 1. "Fails heat but passes vibration" is $A \cap B'$, and "passes both" is $(A \cup B)'$.
**Step:** Only "fails both tests" needs the unit to be in $A$ and in $B$, so the answer is option 2.

---

:: id=union-and-intersection-07 kp=union-intersection d=3 section=union-and-intersection-sec5
? Let $A = \{1, 2, 3, 4\}$ and $B = \{3, 4, 5\}$. Which statement is correct?

1. $A \cup B = \{3, 4\}$ and $A \cap B = \{1, 2, 3, 4, 5\}$
2. $A \cup B = \{1, 2, 3, 4, 5\}$ and $A \cap B = \{3, 4\}$
3. $A \cup B = \{1, 2, 5\}$ and $A \cap B = \{3, 4\}$
4. $A \cup B = \{1, 2, 3, 4, 5\}$ and $A \cap B = \{1, 2, 5\}$
5. $A \cup B = \{1, 2, 3, 4\}$ and $A \cap B = \{3, 4, 5\}$

**Correct:** 2

**Solution:**
**Step:** Recall that the union keeps every element that is in either set, and the intersection keeps only the elements that are in both.
**Step:** The elements in $A$ or $B$ are $1, 2, 3, 4, 5$, so $A \cup B = \{1, 2, 3, 4, 5\}$. Options 1 and 3 get the union wrong.
**Step:** The elements in both are $3$ and $4$, so $A \cap B = \{3, 4\}$. Option 4 lists the elements that are in only one set instead.
**Step:** The correct statement is option 2. Check the sizes: $5 = 4 + 3 - 2$.

---

:: id=union-and-intersection-08 kp=union-intersection d=4 section=union-and-intersection-sec1
? A lot of $40$ wafers is inspected. Exactly $22$ have a scratch, $18$ have a void, and $9$ have neither defect. How many wafers have both defects?

**Answer:** 9

**Solution:**
**Step:** Recall the counting rule for a union, $n(A \cup B) = n(A) + n(B) - n(A \cap B)$, where $A$ is "has a scratch" and $B$ is "has a void". We want $n(A \cap B)$.
**Step:** The union is the wafers with at least one defect. Nine of the $40$ wafers have neither, so $n(A \cup B) = 40 - 9 = 31$.
**Step:** Solve the counting rule for the overlap: $n(A \cap B) = n(A) + n(B) - n(A \cup B) = 22 + 18 - 31 = 9$.
**Step:** Check with the regions: scratch only has $22 - 9 = 13$, void only has $18 - 9 = 9$, both have $9$ and neither has $9$, and $13 + 9 + 9 + 9 = 40$.

---

:: id=union-and-intersection-09 kp=union-intersection d=4 section=union-and-intersection-sec3
? How many of the integers from $1$ to $50$ are multiples of $4$ or multiples of $6$ (or both)?

**Answer:** 16

**Solution:**
**Step:** Recall that the numbers in the union of two sets are counted once each, so $n(A \cup B) = n(A) + n(B) - n(A \cap B)$. Let $A$ be the multiples of $4$ and $B$ the multiples of $6$.
**Step:** Count each set: the multiples of $4$ up to $50$ are $4, 8, \dots, 48$, so $n(A) = 12$. The multiples of $6$ are $6, 12, \dots, 48$, so $n(B) = 8$.
**Step:** The overlap is the numbers divisible by both $4$ and $6$, which are the multiples of $12$: $12, 24, 36, 48$. So $n(A \cap B) = 4$.
**Step:** Combine: $12 + 8 - 4 = 16$. The four multiples of $12$ were counted in both lists, so they are taken away once.

---

:: id=union-and-intersection-10 kp=union-intersection d=4 section=union-and-intersection-sec6
? Let $A$ be the positive multiples of $6$ that are at most $100$, and $B$ the positive multiples of $8$ that are at most $100$. How many outcomes are in $A \cap B$?

**Answer:** 4

**Solution:**
**Step:** Recall that $A \cap B$ holds the numbers that are in both lists, so each number must be a multiple of $6$ and of $8$.
**Step:** A number divisible by both $6$ and $8$ is divisible by their least common multiple. Since $6 = 2 \cdot 3$ and $8 = 2^3$, the least common multiple is $2^3 \cdot 3 = 24$.
**Step:** List the multiples of $24$ up to $100$: $24, 48, 72, 96$. The next one, $120$, is too large.
**Step:** So $A \cap B = \{24, 48, 72, 96\}$ has $4$ outcomes. Check: $24 = 4 \cdot 6 = 3 \cdot 8$, so it is in both lists.

---

:: id=union-and-intersection-11 kp=union-intersection d=5 section=union-and-intersection-sec1
? Event $A$ has $3$ more outcomes than event $B$. The overlap $A \cap B$ has $5$ outcomes and the union $A \cup B$ has $22$ outcomes. How many outcomes are in $B$?

**Answer:** 12

**Solution:**
**Step:** Recall the counting rule $n(A \cup B) = n(A) + n(B) - n(A \cap B)$. Let $b$ be the number of outcomes in $B$, so $A$ has $b + 3$.
**Step:** Substitute the known values into the rule: $22 = (b + 3) + b - 5$.
**Step:** Simplify the right side by combining the like terms, $b + 3 + b - 5 = 2b - 2$, so $22 = 2b - 2$.
**Step:** Add $2$ to both sides to get $2b = 24$, and divide by $2$: $b = 12$.
**Step:** Check: $A$ has $15$ outcomes, and $15 + 12 - 5 = 22$, which is the given union.

---
