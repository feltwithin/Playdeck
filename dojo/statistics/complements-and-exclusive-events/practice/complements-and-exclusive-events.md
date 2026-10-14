:: id=event-operations-14 kp=complement-and-exclusive d=2 section=complements-and-exclusive-events-sec2
? Let $A$ be the event that a unit fails the heat test and $B$ the event that it fails the vibration test. Shade the event that the unit fails vibration but **passes** heat.

**Venn:** A, B
**Answer:** A' \cap B

**Solution:**
**Step:** Recall the dictionary between words and set symbols: "$A$ or $B$" is the union $A \cup B$, "$A$ and $B$" is the intersection $A \cap B$, and "not $A$" is the complement $A'$.
**Step:** Translate each part of the description. "Fails vibration" is being in $B$. "Passes heat" is not failing heat, so being outside $A$, which is $A'$.
**Step:** The word "but" means both conditions hold, which is an intersection, so the event is $A' \cap B$.
**Step:** The region is the part of circle $B$ that does not overlap circle $A$, the crescent of $B$. The overlap fails both tests, so it is not shaded.

---

:: id=event-operations-15 kp=complement-and-exclusive d=2 section=complements-and-exclusive-events-sec2
? Let $A$ be the event that a unit fails the heat test and $B$ the event that it fails the vibration test. Shade the event that the unit fails **at least one** of the two tests.

**Venn:** A, B
**Answer:** A \cup B

**Solution:**
**Step:** Recall the dictionary between words and set symbols: "$A$ or $B$" is the union $A \cup B$, "$A$ and $B$" is the intersection $A \cap B$, and "not $A$" is the complement $A'$.
**Step:** "At least one" means one test or the other or both, which is an "or" and so a union.
**Step:** The event is $A \cup B$: everything inside circle $A$, everything inside circle $B$, and the overlap.
**Step:** The only unshaded region is the outside of both circles, the units that pass both tests. That region is $(A \cup B)'$, the opposite event.

---

:: id=event-operations-16 kp=complement-and-exclusive d=3 section=complements-and-exclusive-events-sec2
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

:: id=event-operations-17 kp=complement-and-exclusive d=4 section=complements-and-exclusive-events-sec2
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

:: id=event-operations-18 kp=complement-and-exclusive d=5 section=complements-and-exclusive-events-sec2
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

:: id=event-operations-19 kp=complement-and-exclusive d=2 section=complements-and-exclusive-events-sec3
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

:: id=event-operations-20 kp=complement-and-exclusive d=3 section=complements-and-exclusive-events-sec3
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

:: id=event-operations-21 kp=complement-and-exclusive d=4 section=complements-and-exclusive-events-sec1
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

:: id=event-operations-22 kp=complement-and-exclusive d=3 section=complements-and-exclusive-events-sec1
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

---

:: id=complements-and-exclusive-events-01 kp=complement-and-exclusive d=1 section=complements-and-exclusive-events-sec1
? A sample space has $20$ outcomes and the event $A$ has $7$ of them. How many outcomes are in $A'$?

**Answer:** 13

**Solution:**
**Step:** Recall that the complement $A'$ holds every outcome of the sample space that is not in $A$:
$$n(A') = n(S) - n(A).$$
**Step:** Substitute: $20 - 7 = 13$.
**Step:** Check: $A$ and $A'$ share nothing and together fill $S$, since $7 + 13 = 20$.

---

:: id=complements-and-exclusive-events-02 kp=complement-and-exclusive d=1 section=complements-and-exclusive-events-sec1
? The sample space is $S = \{1, 2, 3, \dots, 8\}$ and the event is $A = \{2, 3, 5, 7\}$. List the complement $A'$.

Enter one element per box, in any order.

**Input:**
**Answer:** 1
**Input:**
**Answer:** 4
**Input:**
**Answer:** 6
**Input:**
**Answer:** 8
**Order:** any

**Solution:**
**Step:** Recall that $A' = \{x \in S : x \notin A\}$. We must look through all of $S$, not only at $A$.
**Step:** Go through $1, \dots, 8$ and drop each element that is in $A$: $2, 3, 5$ and $7$ are dropped.
**Step:** What remains is $A' = \{1, 4, 6, 8\}$. Check: $4 + 4 = 8$, the size of $S$.

---

:: id=complements-and-exclusive-events-03 kp=complement-and-exclusive d=2 section=complements-and-exclusive-events-sec1
? The sample space is $S = \{1, 2, 3, \dots, 12\}$ and $A$ is the event "the number is a multiple of $3$". How many outcomes are in $A'$?

**Answer:** 8

**Solution:**
**Step:** Recall that $n(A') = n(S) - n(A)$, so we first need $n(A)$.
**Step:** The multiples of $3$ in $S$ are $3, 6, 9, 12$, so $n(A) = 4$.
**Step:** Subtract the size of $A$ from the size of the sample space: $n(A') = 12 - 4 = 8$.
**Step:** Check by listing: $A' = \{1, 2, 4, 5, 7, 8, 10, 11\}$ has $8$ outcomes, and $4 + 8 = 12$ fills the sample space.

---

:: id=complements-and-exclusive-events-04 kp=complement-and-exclusive d=3 section=complements-and-exclusive-events-sec1
? The sample space is $S = \{1, 2, 3, \dots, 10\}$, with $A = \{1, 2, 3, 4, 5\}$ and $B = \{4, 5, 6\}$. List $(A \cup B)'$.

Enter one element per box, in any order.

**Input:**
**Answer:** 7
**Input:**
**Answer:** 8
**Input:**
**Answer:** 9
**Input:**
**Answer:** 10
**Order:** any

**Solution:**
**Step:** Recall that the complement of the union holds the outcomes of $S$ that are in neither $A$ nor $B$.
**Step:** First find the union. Start with $A = \{1, 2, 3, 4, 5\}$ and add the new element $6$ from $B$: $A \cup B = \{1, 2, 3, 4, 5, 6\}$.
**Step:** Remove these six outcomes from $S$. What is left is $(A \cup B)' = \{7, 8, 9, 10\}$.
**Step:** Check by counting: $n(S) - n(A \cup B) = 10 - 6 = 4$, which matches the four elements listed.

---

:: id=complements-and-exclusive-events-05 kp=complement-and-exclusive d=2 section=complements-and-exclusive-events-sec2
? Let $A$ be the event that a unit fails the heat test and $B$ the event that it fails the vibration test. Which expression describes "the unit passes both tests"?

1. $A \cap B$
2. $A' \cup B'$
3. $A' \cap B'$
4. $A \cup B'$
5. $A' \cap B$

**Correct:** 3

**Solution:**
**Step:** Recall the dictionary: "not $A$" is $A'$, "and" is an intersection and "or" is a union.
**Step:** Passing heat means being in $A'$, and passing vibration means being in $B'$. Passing both needs both at once, so we intersect: $A' \cap B'$.
**Step:** Option 2 is "passes at least one", since a union only needs one condition. Options 1 and 4 involve failing a test. The answer is option 3.

---

:: id=complements-and-exclusive-events-06 kp=complement-and-exclusive d=3 section=complements-and-exclusive-events-sec2
? Let $A$ be the event that a unit fails the heat test and $B$ the event that it fails the vibration test. Which expression is the same event as $(A \cup B)'$?

1. $A' \cup B'$
2. $A' \cap B'$
3. $A \cap B$
4. $(A \cap B)'$
5. $A \cup B$

**Correct:** 2

**Solution:**
**Step:** Recall that $(A \cup B)'$ is the event that it is not true that $A$ or $B$ happens.
**Step:** If neither happens, the unit is outside $A$ and outside $B$, which is $A' \cap B'$. On the diagram it is the region outside both circles.
**Step:** Options 1 and 4 are the same event as each other, the three regions outside the overlap, so they are not the outside of both circles.
**Step:** Option 3 is the overlap, where both events happen. The only choice that matches the region outside both circles is option 2.

---

:: id=complements-and-exclusive-events-07 kp=complement-and-exclusive d=3 section=complements-and-exclusive-events-sec2
? A sample space has $30$ outcomes. Event $A$ has $14$ outcomes, event $B$ has $11$ outcomes, and $5$ outcomes are in both. How many outcomes are in neither event, $A' \cap B'$?

**Answer:** 10

**Solution:**
**Step:** Recall that "neither" is the complement of the union: $A' \cap B' = (A \cup B)'$. Its size is $n(S) - n(A \cup B)$.
**Step:** Count the union without counting the shared outcomes twice: $14 + 11 - 5 = 20$.
**Step:** Subtract from the sample space: $30 - 20 = 10$.
**Step:** Check with the regions: $A$ only has $9$, $B$ only has $6$, both have $5$ and neither has $10$, and $9 + 6 + 5 + 10 = 30$.

---

:: id=complements-and-exclusive-events-08 kp=complement-and-exclusive d=1 section=complements-and-exclusive-events-sec3
? A sensor reading is recorded from $1$ to $10$. Let $A = \{1, 2\}$ and $B = \{3, 4, 5\}$. Are $A$ and $B$ mutually exclusive?

1. Yes, because they share no outcome
2. Yes, because $B$ has more outcomes than $A$
3. No, because both are events of the same sample space
4. No, because $A \cup B$ is not the whole sample space
5. Yes, because $A \cup B$ is smaller than the sample space

**Correct:** 1

**Solution:**
**Step:** Recall that events are mutually exclusive when they cannot both happen, which means $A \cap B = \emptyset$.
**Step:** $A = \{1, 2\}$ and $B = \{3, 4, 5\}$ have no outcome in common, so $A \cap B = \emptyset$.
**Step:** The sizes of the events and whether the union fills $S$ do not matter. The answer is option 1.

---

:: id=complements-and-exclusive-events-09 kp=complement-and-exclusive d=2 section=complements-and-exclusive-events-sec3
? A fair die is rolled. Which pair of events is mutually exclusive?

1. "the number is even" and "the number is prime"
2. "the number is even" and "the number is odd"
3. "the number is prime" and "the number is odd"
4. "the number is at most $4$" and "the number is even"
5. "the number is odd" and "the number is a multiple of $3$"

**Correct:** 2

**Solution:**
**Step:** Recall that two events are mutually exclusive when they share no outcome, so we look for an outcome common to both.
**Step:** Option 1 shares $2$ (even and prime). Option 3 shares $3$ and $5$. Option 4 shares $2$ and $4$.
**Step:** Option 2 shares nothing, because a number cannot be both even and odd. The answer is option 2.

---

:: id=complements-and-exclusive-events-10 kp=complement-and-exclusive d=2 section=complements-and-exclusive-events-sec3
? Events $A$ and $B$ are mutually exclusive. The sample space has $20$ outcomes, $A$ has $9$ outcomes and $B$ has $6$ outcomes. How many outcomes are in $(A \cup B)'$?

**Answer:** 5

**Solution:**
**Step:** Recall that mutually exclusive events have $A \cap B = \emptyset$, so $n(A \cap B) = 0$ and $n(A \cup B) = n(A) + n(B)$.
**Step:** The union has $9 + 6 = 15$ outcomes, with nothing to subtract.
**Step:** The complement of the union is the rest of $S$: $20 - 15 = 5$.

---

:: id=complements-and-exclusive-events-11 kp=complement-and-exclusive d=3 section=complements-and-exclusive-events-sec3
? Event $A$ has $10$ outcomes, event $B$ has $7$ outcomes, and $A \cup B$ has $14$ outcomes. How many outcomes are in both $A$ and $B$? (If this is $0$, the events are mutually exclusive.)

**Answer:** 3

**Solution:**
**Step:** Recall that $n(A \cup B) = n(A) + n(B) - n(A \cap B)$, so $n(A \cap B) = n(A) + n(B) - n(A \cup B)$.
**Step:** Substitute the three given sizes: $10 + 7 - 14 = 3$ outcomes lie in both events.
**Step:** Check: $10 + 7 - 3 = 14$, which matches the given union, so the overlap is correct.
**Step:** The overlap is not empty, so $A$ and $B$ are **not** mutually exclusive. If they were, the union would have $10 + 7 = 17$ outcomes.

---

:: id=complements-and-exclusive-events-12 kp=complement-and-exclusive d=4 section=complements-and-exclusive-events-sec3
? A sample space has $40$ outcomes. Events $A$ and $B$ are mutually exclusive. The complement $A'$ has $27$ outcomes and $B$ has $8$ outcomes. How many outcomes are in neither $A$ nor $B$?

**Answer:** 19

**Solution:**
**Step:** Recall that the complement satisfies $n(A) = n(S) - n(A')$, so we can find the size of $A$ from the size of $A'$.
**Step:** Substitute the two sizes: $n(A) = 40 - 27 = 13$ outcomes lie in $A$.
**Step:** The events are mutually exclusive, so they share no outcome and $n(A \cup B) = 13 + 8 = 21$, with nothing to subtract.
**Step:** The outcomes in neither event are the complement of the union: $40 - 21 = 19$.

---
