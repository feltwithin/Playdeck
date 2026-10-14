---
topic: complements-and-exclusive-events
title: Complements and Mutually Exclusive Events
order: 92
kps:
  - key: complement-and-exclusive
    title: Complements, Venn regions and mutually exclusive events
    prerequisites: [union-and-intersection/union-intersection]
    from: [event-operations]
---

# Lesson: full
:: id=complements-and-exclusive-events-lesson minutes=30 title="Complements and Mutually Exclusive Events"

## The complement, and building events with Venn diagrams
:: role=tutorial kp=complement-and-exclusive

Two more ideas go with the union and the intersection:

- The **complement** of $A$, written $A'$, is the event that $A$ does **not** occur. It holds every outcome of the sample space that is *not* in $A$.
- Two events are **mutually exclusive** if they cannot both occur, which means they share no outcome: $A \cap B = \emptyset$.

Two overlapping circles cut the sample space into **four regions**, and every combination of the operations is a choice of regions:

- $A \cap B$: in both circles.
- $A \cap B'$: in $A$ but outside $B$.
- $A' \cap B$: in $B$ but outside $A$.
- $(A \cup B)'$: outside both circles.

To shade a complicated event, work out which of the four regions satisfy the description, and shade exactly those.

---

## Example: listing and counting a complement
:: role=example kp=complement-and-exclusive id=complements-and-exclusive-events-sec1

A bench records the number of faulty solder joints on a board, from $0$ to $7$, so $S = \{0, 1, 2, 3, 4, 5, 6, 7\}$. Let $A$ be the event "at most $2$ faulty joints". List $A'$ and find how many outcomes it has.

**Name the event.** $A = \{0, 1, 2\}$. The complement $A'$ is the event that $A$ does **not** occur: "more than $2$ faulty joints".

**Go through $S$.** The complement must come from the whole sample space, not from $A$. Drop every outcome that is in $A$: $0$, $1$ and $2$ go. The outcomes left over are

$$A' = \{3, 4, 5, 6, 7\}.$$

**Count.** $S$ has $8$ outcomes and $A$ has $3$, so

$$n(A') = n(S) - n(A) = 8 - 3 = 5.$$

**Check.** $A$ and $A'$ share no outcome, and together they hold every outcome of $S$ once: $3 + 5 = 8$.

---

:: role=check kp=complement-and-exclusive id=complements-and-exclusive-events-lesson-check-1
? A sample space has $20$ outcomes and the event $A$ has $7$ of them. How many outcomes are in $A'$?

**Answer:** 13

**Solution:**
**Step:** Recall that the complement $A'$ holds every outcome of $S$ that is not in $A$, so $n(A') = n(S) - n(A)$.
**Step:** Substitute: $20 - 7 = 13$. The events $A$ and $A'$ together fill the sample space, since $7 + 13 = 20$.

---

:: role=check kp=complement-and-exclusive id=complements-and-exclusive-events-lesson-check-1b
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
**Step:** Recall that $A' = \{x \in S : x \notin A\}$, so we must look through all of $S$ and drop what is in $A$.
**Step:** Going through $1, 2, \dots, 8$, the outcomes $2, 3, 5$ and $7$ are in $A$ and are dropped. What remains is $A' = \{1, 4, 6, 8\}$, which has $8 - 4 = 4$ outcomes, as expected.

---

## Example: shading an event from its description
:: role=example kp=complement-and-exclusive id=complements-and-exclusive-events-sec2

Let $A$ be the event that a unit fails the heat test and $B$ the event that it fails the vibration test. Describe in regions the event "the unit fails the heat test but passes the vibration test".

**Translate the words.** Failing heat means being in $A$. Passing vibration means *not* failing it, so being in $B'$.

**Join them.** "But" means both must hold, which is an intersection:

$$A \cap B'.$$

**Find the region.** The part of circle $A$ that lies outside circle $B$ is the crescent of $A$ that does not overlap $B$. That is the single region for this event.

**Check.** A unit in the overlap fails both tests, so it is not in the event. A unit in only $B$ fails vibration, so it is not either. Only the crescent of $A$ fits.

---

:: role=check kp=complement-and-exclusive id=complements-and-exclusive-events-lesson-check-2
? Let $A$ be the event that a unit fails the heat test and $B$ the event that it fails the vibration test. Shade the event that the unit fails **exactly one** of the two tests.

**Venn:** A, B
**Answer:** (A \cap B') \cup (A' \cap B)

**Solution:**
**Step:** Recall the dictionary between words and symbols: "$A$ or $B$" is $A \cup B$, "$A$ and $B$" is $A \cap B$, and "not $A$" is $A'$. Failing exactly one test means failing heat but not vibration, which is $A \cap B'$, or failing vibration but not heat, which is $A' \cap B$. Joining the two cases with "or" gives the two crescents. The overlap, where both fail, and the outside, where neither fails, stay unshaded.

---

:: role=check kp=complement-and-exclusive id=complements-and-exclusive-events-lesson-check-2b
? Let $A$ be the event that a unit fails the heat test and $B$ the event that it fails the vibration test. Shade the event that the unit **passes both** tests.

**Venn:** A, B
**Answer:** (A \cup B)'

**Solution:**
**Step:** Recall the dictionary between words and symbols: "$A$ or $B$" is $A \cup B$, "$A$ and $B$" is $A \cap B$, and "not $A$" is $A'$. Passing both tests means failing neither, so the unit is outside circle $A$ and outside circle $B$. That is the region outside both circles, which is the complement of the union, $(A \cup B)'$. It is also $A' \cap B'$, the same region.

---

## Example: are two events mutually exclusive?
:: role=example kp=complement-and-exclusive id=complements-and-exclusive-events-sec3

A sensor reports a reading from $1$ to $10$, so $S = \{1, 2, \dots, 10\}$. Let $A = \{1, 2, 3\}$, $B = \{4, 5\}$ and $C = \{3, 4, 6\}$. Which pairs of these events are mutually exclusive?

**The test.** Two events are mutually exclusive when they share no outcome, so we compute each intersection and see whether it is empty.

**$A$ and $B$.** $A = \{1, 2, 3\}$ and $B = \{4, 5\}$ have nothing in common, so $A \cap B = \emptyset$. They are mutually exclusive.

**$A$ and $C$.** Both contain $3$, so $A \cap C = \{3\} \ne \emptyset$. A reading of $3$ makes both events occur, so they are **not** mutually exclusive.

**$B$ and $C$.** Both contain $4$, so $B \cap C = \{4\} \ne \emptyset$. Not mutually exclusive.

**Conclusion.** Only $A$ and $B$ are mutually exclusive. Note that a single shared outcome is enough to spoil it.

---

:: role=check kp=complement-and-exclusive id=complements-and-exclusive-events-lesson-check-3
? A die is rolled, so $S = \{1, 2, 3, 4, 5, 6\}$. Let $A = \{2, 4, 6\}$, $B = \{1, 3, 5\}$ and $C = \{4, 5, 6\}$. Which pairs are mutually exclusive?

1. $A$ and $B$ only
2. $A$ and $C$ only
3. $B$ and $C$ only
4. $A$ and $B$, and also $B$ and $C$
5. All three pairs

**Correct:** 1

**Solution:**
**Step:** Recall that events are mutually exclusive when they cannot both happen, $A \cap B = \emptyset$. Compute the intersections. $A \cap B = \emptyset$ because even and odd numbers never coincide, so they are mutually exclusive. $A \cap C = \{4, 6\}$ and $B \cap C = \{5\}$ are not empty, so those pairs are not. Only $A$ and $B$ are mutually exclusive.

---

:: role=check kp=complement-and-exclusive id=complements-and-exclusive-events-lesson-check-3b
? A sensor reading is recorded from $1$ to $8$. Let $A = \{1, 2\}$, $B = \{3, 4, 5\}$ and $C = \{5, 6, 7\}$. Which pairs are mutually exclusive?

1. $A$ and $B$ only
2. $A$ and $C$ only
3. $B$ and $C$ only
4. $A$ and $B$, and also $A$ and $C$
5. All three pairs

**Correct:** 4

**Solution:**
**Step:** Recall that events are mutually exclusive when they cannot both happen, $A \cap B = \emptyset$. Here $A \cap B = \emptyset$ and $A \cap C = \emptyset$, since $A$ has only $1$ and $2$. But $B \cap C = \{5\}$, so $B$ and $C$ can occur together. The mutually exclusive pairs are $A$ and $B$, and $A$ and $C$.

---

# Lesson: recap
:: id=complements-and-exclusive-events-recap minutes=3 title="Complements and Mutually Exclusive Events: recap"

## Complement, regions and mutually exclusive events
:: role=tutorial kp=complement-and-exclusive

$A'$ is everything in $S$ not in $A$, so $n(A') = n(S) - n(A)$. Events are mutually exclusive when $A \cap B = \emptyset$. On a Venn diagram, two circles make four regions, and every event is a choice of regions.

---

## Example: complement and exclusive events
:: role=example kp=complement-and-exclusive

With $S = \{1, 2, \dots, 10\}$, $A = \{1, 2, 3\}$ and $B = \{6, 7\}$: $A' = \{4, 5, 6, 7, 8, 9, 10\}$, and since $A \cap B = \emptyset$ the events $A$ and $B$ are mutually exclusive.
