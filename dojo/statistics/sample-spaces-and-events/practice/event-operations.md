:: id=event-operations-01 kp=event-operations d=1 section=event-operations-sec2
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

:: id=event-operations-02 kp=event-operations d=1 section=event-operations-sec2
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

:: id=event-operations-03 kp=event-operations d=2 section=event-operations-sec2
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

:: id=event-operations-04 kp=event-operations d=1 section=event-operations-sec2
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

:: id=event-operations-05 kp=event-operations d=2 section=event-operations-sec3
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

:: id=event-operations-06 kp=event-operations d=2 section=event-operations-sec3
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

:: id=event-operations-07 kp=event-operations d=1 section=event-operations-sec5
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

:: id=event-operations-08 kp=event-operations d=1 section=event-operations-sec4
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

:: id=event-operations-09 kp=event-operations d=1 section=event-operations-sec5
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

:: id=event-operations-10 kp=event-operations d=1 section=event-operations-sec5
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

:: id=event-operations-11 kp=event-operations d=2 section=event-operations-sec6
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

:: id=event-operations-12 kp=event-operations d=2 section=event-operations-sec6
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

:: id=event-operations-13 kp=event-operations d=3 section=event-operations-sec1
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

:: id=event-operations-14 kp=event-operations d=2 section=event-operations-sec7
? Let $A$ be the event that a unit fails the heat test and $B$ the event that it fails the vibration test. Shade the event that the unit fails vibration but **passes** heat.

**Venn:** A, B
**Answer:** A' \cap B

**Solution:**
**Step:** Recall the dictionary between words and set symbols: "$A$ or $B$" is the union $A \cup B$, "$A$ and $B$" is the intersection $A \cap B$, and "not $A$" is the complement $A'$.
**Step:** Translate each part of the description. "Fails vibration" is being in $B$. "Passes heat" is not failing heat, so being outside $A$, which is $A'$.
**Step:** The word "but" means both conditions hold, which is an intersection, so the event is $A' \cap B$.
**Step:** The region is the part of circle $B$ that does not overlap circle $A$, the crescent of $B$. The overlap fails both tests, so it is not shaded.

---

:: id=event-operations-15 kp=event-operations d=2 section=event-operations-sec7
? Let $A$ be the event that a unit fails the heat test and $B$ the event that it fails the vibration test. Shade the event that the unit fails **at least one** of the two tests.

**Venn:** A, B
**Answer:** A \cup B

**Solution:**
**Step:** Recall the dictionary between words and set symbols: "$A$ or $B$" is the union $A \cup B$, "$A$ and $B$" is the intersection $A \cap B$, and "not $A$" is the complement $A'$.
**Step:** "At least one" means one test or the other or both, which is an "or" and so a union.
**Step:** The event is $A \cup B$: everything inside circle $A$, everything inside circle $B$, and the overlap.
**Step:** The only unshaded region is the outside of both circles, the units that pass both tests. That region is $(A \cup B)'$, the opposite event.

---

:: id=event-operations-16 kp=event-operations d=3 section=event-operations-sec7
? A unit is tested for heat, vibration and humidity. Let $A$, $B$ and $C$ be the events that it fails heat, vibration and humidity respectively. Shade the event that the unit fails heat and vibration but **passes** humidity.

**Venn:** A, B, C
**Answer:** A \cap B \cap C'

**Solution:**
**Step:** Recall the dictionary between words and set symbols: "$A$ or $B$" is the union $A \cup B$, "$A$ and $B$" is the intersection $A \cap B$, and "not $A$" is the complement $A'$.
**Step:** Translate piece by piece. "Fails heat" is $A$, "fails vibration" is $B$ and "passes humidity" is not failing it, so $C'$.
**Step:** All three conditions must hold at once, so we intersect them: $A \cap B \cap C'$.
**Step:** On the diagram, $A \cap B$ is the overlap of the two upper circles. Inside that overlap, we keep only the part that is outside circle $C$.
**Step:** The part of $A \cap B$ that lies inside $C$ is the middle of the diagram, and it is not shaded because those units fail humidity too.

---

:: id=event-operations-17 kp=event-operations d=4 section=event-operations-sec7
? Let $A$ be the event that a unit fails the heat test and $B$ the event that it fails the vibration test. Shade the event that the unit does **not** fail both tests (it passes at least one).

**Venn:** A, B
**Answer:** (A \cap B)'

**Solution:**
**Step:** Recall the dictionary between words and set symbols: "$A$ or $B$" is the union $A \cup B$, "$A$ and $B$" is the intersection $A \cap B$, and "not $A$" is the complement $A'$.
**Step:** "Fails both" is the intersection $A \cap B$, the overlap of the two circles. The event we want is the opposite of that, so it is the complement $(A \cap B)'$.
**Step:** The complement is everything in the sample space except the overlap. So three of the four regions are shaded: the crescent of $A$, the crescent of $B$, and the outside of both circles.
**Step:** Check by wording. A unit that fails only heat passes vibration, so it passes at least one test and belongs to the event. A unit outside both passes both, so it belongs too. Only a unit that fails both is left out.
**Step:** The same event can be written $A' \cup B'$: passes heat, or passes vibration. The two descriptions shade the same three regions, which is De Morgan's rule $(A \cap B)' = A' \cup B'$.

---

:: id=event-operations-18 kp=event-operations d=5 section=event-operations-sec7
? A unit is tested for heat, vibration and humidity. Let $A$, $B$ and $C$ be the events that it fails heat, vibration and humidity respectively. Shade the event that the unit fails **at least two** of the three tests.

**Venn:** A, B, C
**Answer:** (A \cap B) \cup (A \cap C) \cup (B \cap C)

**Solution:**
**Step:** Recall the dictionary between words and set symbols: "$A$ or $B$" is the union $A \cup B$, "$A$ and $B$" is the intersection $A \cap B$, and "not $A$" is the complement $A'$.
**Step:** "At least two" means exactly two or all three. A unit fails at least two tests when it is in some pair of the circles together, whichever pair it is.
**Step:** The three pairs give three overlaps: $A \cap B$, $A \cap C$ and $B \cap C$. A unit in any one of them fails at least two tests, so we join them with "or".
**Step:** Each overlap of two circles is made of two regions: the middle region where all three circles meet, and a lens that is outside the third circle. Put together, the three overlaps cover the three lenses and the middle.
**Step:** The regions that are left unshaded are the three crescents that lie in only one circle, and the outside of all three circles. Those are the units that fail one test or none.
**Step:** A check by counting regions: of the eight regions, one fails none, three fail exactly one, three fail exactly two and one fails all three. The at-least-two event is the last four, matching the shading.

---

:: id=event-operations-19 kp=event-operations d=2 section=event-operations-sec8
? A sensor reading is recorded from $1$ to $9$. Let $A = \{1, 2, 3\}$, $B = \{4, 5, 6\}$ and $C = \{3, 6, 9\}$. Which pairs of events are mutually exclusive?

1. $A$ and $B$ only
2. $A$ and $C$ only
3. $B$ and $C$ only
4. $A$ and $B$, and also $A$ and $C$
5. All three pairs

**Correct:** 1

**Solution:**
**Step:** Recall the definition. Events $A$ and $B$ are **mutually exclusive** when they cannot both happen:
$$A \cap B = \emptyset.$$
**Step:** Two events are mutually exclusive when they share no outcome, so we compute each intersection and see whether it is empty.
**Step:** $A \cap B$: $A = \{1, 2, 3\}$ and $B = \{4, 5, 6\}$ have nothing in common, so $A \cap B = \emptyset$ and these are mutually exclusive.
**Step:** $A \cap C = \{3\}$ and $B \cap C = \{6\}$. Each pair shares one outcome, and one shared outcome is enough to make them not mutually exclusive.
**Step:** Only $A$ and $B$ are mutually exclusive, which is option 1.

---

:: id=event-operations-20 kp=event-operations d=3 section=event-operations-sec8
? Events $A$ and $B$ are mutually exclusive. $A$ has $7$ outcomes and $B$ has $4$ outcomes. How many outcomes are in $A \cup B$?

**Answer:** 11

**Solution:**
**Step:** Recall the definition. Events $A$ and $B$ are **mutually exclusive** when they cannot both happen:
$$A \cap B = \emptyset, \qquad n(A \cap B) = 0.$$
**Step:** Mutually exclusive means that $A$ and $B$ have no outcome in common, so $A \cap B = \emptyset$ and the intersection has $0$ elements.
**Step:** The size of a union is the size of $A$ plus the size of $B$ minus the size of the overlap. Here the overlap is empty, so nothing needs to be subtracted.
**Step:** Substituting, $7 + 4 - 0 = 11$.
**Step:** Check: the two sets can be placed side by side with no double counting, so the union simply has all $7$ outcomes of $A$ and all $4$ of $B$, which is $11$.

---

:: id=event-operations-21 kp=event-operations d=4 section=event-operations-sec1
? A sample space has $12$ outcomes. Event $A$ has $5$ outcomes, event $B$ has $4$ outcomes, and $2$ outcomes are in both. How many outcomes are in $(A \cup B)'$?

**Answer:** 5

**Solution:**
**Step:** Recall the complement and the counting rule for a union:
$$n(A') = n(S) - n(A), \qquad n(A \cup B) = n(A) + n(B) - n(A \cap B).$$
**Step:** The complement $(A \cup B)'$ holds every outcome of the sample space that is not in $A \cup B$. So we first need the size of the union, then subtract it from the size of the sample space.
**Step:** Count the union without counting the shared outcomes twice: $5 + 4 - 2 = 7$ outcomes in $A \cup B$.
**Step:** The outcomes outside the union are the rest of the sample space: $12 - 7 = 5$.
**Step:** Check with the four regions of the diagram: $A$ only has $5 - 2 = 3$, $B$ only has $4 - 2 = 2$, both have $2$, and outside has $5$. The regions add to $3 + 2 + 2 + 5 = 12$, the whole sample space.

---

:: id=event-operations-22 kp=event-operations d=3 section=event-operations-sec2
? The sample space is $S = \{1, 2, 3, \dots, 10\}$ and the event $A = \{2, 4, 6, 8, 10\}$. List the complement $A'$.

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
**Step:** Recall the complement of an event $A$ in the sample space $S$:
$$A' = \{x \in S : x \notin A\}, \qquad n(A') = n(S) - n(A).$$
**Step:** The complement $A'$ is the event that $A$ does not occur. It contains every outcome of the sample space that is not in $A$, so we must look at $S$, not only at $A$.
**Step:** Go through $S = \{1, 2, \dots, 10\}$ and drop each element that is in $A$: $2, 4, 6, 8$ and $10$ are in $A$, so they are dropped.
**Step:** The elements left over are $1, 3, 5, 7, 9$, so $A' = \{1, 3, 5, 7, 9\}$.
**Step:** Check: $A$ and $A'$ together contain every outcome of $S$ exactly once, since $5 + 5 = 10$ and they share nothing.
