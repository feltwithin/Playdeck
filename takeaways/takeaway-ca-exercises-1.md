## Welcome

This lesson works through **Exercise Sheet 1** (Boolean Algebra and Logic Design), every item. Part I simplifies seven functions; Part II designs three circuits from word problems.

It assumes the lessons on Boolean algebra, K-maps and combinational circuits. Each item comes as a check: try it first, then read the explanation. The longer simplifications come as step-by-step solutions.

How to attack each kind of item:

- **An expression with few variables:** simplify with the laws (absorption, $X + X'Y = X + Y$, consensus), or plot it on a K-map.
- **A minterm list:** go straight to the K-map.
- **A word problem:** inputs and outputs → truth table → K-map → circuit.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| simplify | rút gọn |
| absorption | luật hấp thụ |
| consensus theorem | định lý đồng thuận |
| divisible by 3 | chia hết cho 3 |
| majority circuit | mạch đa số |

---

## The Big Picture

1. **Absorption:** $X + XY = X$. **Redundancy:** $X + X'Y = X + Y$. **Consensus:** $XY + X'Z + YZ = XY + X'Z$.
2. A sum of products where every term contains a variable $A$ simplifies to $A$ times something: factor it out.
3. On a K-map, the largest groups of $2^k$ cells give the fewest literals; a 1 with no 1 neighbours stays a full minterm.
4. A word problem's conditions become rows of the truth table. Read "however …" clauses as rows forced to $0$.

---

## Worked Example: Item I.1

? From Exercise Sheet 1, I.1: simplify $F = AB + AC' + ABC' + AB'C$.

**Step:** **Absorb.** $ABC'$ contains $AB$, so $AB + ABC' = AB$. Now $F = AB + AC' + AB'C$.

**Step:** **Factor out $A$.** Every term has $A$: $F = A(B + C' + B'C)$.

**Step:** **Redundancy.** $B + B'C = B + C$, so the bracket is $B + C' + C$.

**Step:** **Finish.** $C' + C = 1$, so the bracket is $1$ and $F = A$.

**Answer:** $F = A$

---

## Check: Item I.1 Again

? From Exercise Sheet 1, I.1: type a minimal SOP for $F = AB + AC' + ABC' + AB'C$.

**Logic:** A, B, C minimal sop
**Answer:** A

**Explain:** Plot each term on the map, then loop.

1. $AB$ covers $m_6, m_7$. $AC'$ covers $m_4, m_6$.
2. $ABC'$ is $m_6$ again. $AB'C$ is $m_5$.
3. So the 1s are $m_4, m_5, m_6, m_7$: the whole bottom row.
4. One group of 4. Fixed: $A = 1$.

So $F = A$, the same answer the algebra gave.

![3-variable map: the whole bottom row looped as A](https://posh-nightingale-269.convex.site/dojo/figures/0e7b6af4eee40316.svg)

---

## Worked Example: Item I.2

? From Exercise Sheet 1, I.2: simplify $F = (A + B)(A + B' + C)(A' + C)$.

**Step:** **First two factors.** They share $A$: $(A + B)(A + B' + C) = A + B(B' + C)$, by the distributive law $(X + Y)(X + Z) = X + YZ$.

**Step:** **Simplify the inside.** $B(B' + C) = BB' + BC = BC$. So the first two factors give $A + BC$.

**Step:** **Multiply by the last factor.** $(A + BC)(A' + C) = AA' + AC + A'BC + BC = AC + A'BC + BC$.

**Step:** **Absorb.** $A'BC$ contains $BC$, so it disappears: $F = AC + BC$.

**Answer:** $F = AC + BC = (A + B)C$

---

## Check: Item I.2 as a POS

? From Exercise Sheet 1, I.2: type a minimal **POS** for $F = (A + B)(A + B' + C)(A' + C)$.

**Logic:** A, B, C minimal pos
**Answer:** (A + B)C

**Explain:** For a POS, loop the 0s and read each loop as a sum term.

1. From the worked example, $F = AC + BC$, so $F = \sum m(3, 5, 7)$.
2. The 0s are rows $0, 1, 2, 4, 6$.
3. Loop $m_0, m_2, m_4, m_6$ (the first and last columns, through the wrap). Fixed: $C = 0$. Sum term: $C$.
4. Loop $m_0, m_1$. Fixed: $A = 0$, $B = 0$. Sum term: $(A + B)$.

So $F = (A + B)C$. Factoring the SOP gives the same: $AC + BC = (A + B)C$.

![3-variable map, 0s looped: m0 m1 as (A + B) and the columns C = 0 (m0 m2 m4 m6, through the wrap) as C](https://posh-nightingale-269.convex.site/dojo/figures/1e0e157d0542aeb6.svg)

---

## Check: Item I.3

? From Exercise Sheet 1, I.3: type a minimal SOP for $F = AB + A'C + BC + AD + A'D$.

**Logic:** A, B, C, D minimal sop
**Answer:** D + AB + A'C

**Explain:** Spot two patterns: a pair that differs only in $A$, and a consensus term.

1. $AD + A'D = (A + A')D = D$.
2. $A$ is plain in $AB$ and primed in $A'C$. Their consensus is $B \cdot C = BC$.
3. $BC$ is already in $F$, so the consensus theorem removes it: $AB + A'C + BC = AB + A'C$.

So $F = D + AB + A'C$.

---

## Worked Example: Item I.4

? From Exercise Sheet 1, I.4: simplify $F = (A + B)'C + A(B + C)' + A'(B + C) + ABC' + (A' + B)(A + C')$.

**Step:** **Expand every term.** De Morgan: $(A + B)'C = A'B'C$ and $A(B + C)' = AB'C'$. Distribute: $A'(B + C) = A'B + A'C$. And $(A' + B)(A + C') = A'A + A'C' + AB + BC' = A'C' + AB + BC'$.

**Step:** **Collect.** $F = A'B'C + AB'C' + A'B + A'C + ABC' + A'C' + AB + BC'$.

**Step:** **Merge the $A'$ terms.** $A'C + A'C' = A'$, and $A'$ absorbs $A'B'C$ and $A'B$. Now $F = A' + AB'C' + ABC' + AB + BC'$.

**Step:** **Merge again.** $AB'C' + ABC' = AC'$. Then $A' + AC' = A' + C'$ and $A' + AB = A' + B$ (redundancy). $BC'$ is absorbed by $C'$.

**Step:** **Check with rows.** $F = A' + B + C'$ is $0$ only when $A = 1$, $B = 0$, $C = 1$: row $5$. Every term of the original is $0$ on row $5$, so it agrees.

**Answer:** $F = A' + B + C'$

---

## Check: Item I.4

? From Exercise Sheet 1, I.4: the function is $0$ on exactly one row. Type a minimal SOP for it.

**Logic:** A, B, C minimal sop
**Answer:** A' + B + C'

**Explain:** When a function is $0$ on one row only, complement that row's minterm.

1. From the worked example, $F = 0$ only on row $5$: $ABC = 101$.
2. So $F = (m_5)' = (AB'C)'$.
3. DeMorgan: $(AB'C)' = A' + B + C'$.

So $F = A' + B + C'$: three one-literal terms.

---

## Check: Item I.5

? From Exercise Sheet 1, I.5: loop the 1s of $F(A, B, C) = \sum m(0, 2, 3, 5, 6, 7)$ for a minimal SOP.

**KMap:** A, B, C group
**Answer:** m(0, 2, 3, 5, 6, 7)

**Explain:** Loop the group of 4 first, then the two 1s it misses.

1. $m_3, m_2, m_7, m_6$ fill the last two columns ($BC = 11$ and $10$). Fixed: $B = 1$. Term: $B$.
2. $m_0$ is left. Its neighbour $m_2$ (through the wrap) is a 1. Loop $m_0, m_2$. Fixed: $A = 0$, $C = 0$. Term: $A'C'$.
3. $m_5$ is left. Its neighbour $m_7$ is a 1. Loop $m_5, m_7$. Fixed: $A = 1$, $C = 1$. Term: $AC$.

So $F = B + A'C' + AC$.

---

## Check: Item I.5 Typed

? From Exercise Sheet 1, I.5: type the minimal SOP of $F(A, B, C) = \sum m(0, 2, 3, 5, 6, 7)$.

**Logic:** A, B, C minimal sop
**Answer:** B + A'C' + AC

**Explain:** Read the three loops from the previous card.

1. The group of 4 in the last two columns: $B$.
2. $m_0, m_2$ through the wrap: $A'C'$.
3. $m_5, m_7$: $AC$.

So $F = B + A'C' + AC$. Note that $A'C' + AC$ is the XNOR of $A$ and $C$, so $F = B + (A \oplus C)'$.

![3-variable map: the last two columns looped as B, m0 m2 through the wrap as A'C', m5 m7 as AC](https://posh-nightingale-269.convex.site/dojo/figures/24d465d53348bd0b.svg)

---

## Check: Item I.6

? From Exercise Sheet 1, I.6: loop the 1s of $F(A, B, C, D) = \sum m(0, 1, 2, 3, 5, 7, 8, 10, 11, 14, 15)$ for a minimal SOP. ($AB$ across the top.)

**KMap:** A, B, C, D group
**Answer:** m(0, 1, 2, 3, 5, 7, 8, 10, 11, 14, 15)

**Explain:** Look for groups of 4; here three of them cover everything.

1. $m_0, m_2, m_8, m_{10}$ are the four corners. Fixed: $B = 0$, $D = 0$. Term: $B'D'$.
2. $m_1, m_3, m_5, m_7$: columns $AB = 00, 01$, rows $CD = 01, 11$. Fixed: $A = 0$, $D = 1$. Term: $A'D$.
3. $m_{10}, m_{11}, m_{14}, m_{15}$: columns $AB = 11, 10$, rows $CD = 11, 10$. Fixed: $A = 1$, $C = 1$. Term: $AC$.
4. Check: these 12 cells (with overlaps) cover all eleven 1s.

So $F = A'D + B'D' + AC$.

---

## Check: Item I.6 Typed

? From Exercise Sheet 1, I.6: type a minimal SOP of $F(A, B, C, D) = \sum m(0, 1, 2, 3, 5, 7, 8, 10, 11, 14, 15)$.

**Logic:** A, B, C, D minimal sop
**Answer:** A'D + B'D' + AC

**Explain:** Read the three loops from the previous card.

1. The block $m_1, m_3, m_5, m_7$: $A'D$.
2. The four corners: $B'D'$.
3. The block $m_{10}, m_{11}, m_{14}, m_{15}$: $AC$.

So $F = A'D + B'D' + AC$. There are 11 ones, so no group of 8 fits, and two groups of 4 can hold at most 8. Three terms of 2 literals is the best possible.

![Map with AB across the top: the block A'D, the four corners B'D' and the block AC](https://posh-nightingale-269.convex.site/dojo/figures/6391a700a581e3ea.svg)

---

## Check: Item I.7

? From Exercise Sheet 1, I.7: simplify $F = A'B'C + A'BC + AB'C + ABC + A'BD' + ABD' + A'B'D + AB'D$. Type a minimal SOP.

**Logic:** A, B, C, D minimal sop
**Answer:** C + BD' + B'D

**Explain:** Group the terms in pairs and fours that differ only in some variables.

1. $A'B'C + A'BC + AB'C + ABC$ is $C$ with all four values of $AB$. Together: $C$.
2. $A'BD' + ABD'$ differ only in $A$: $BD'$.
3. $A'B'D + AB'D$ differ only in $A$: $B'D$.

So $F = C + BD' + B'D = C + (B \oplus D)$. The variable $A$ drops out completely.

---

## Part II: Logic Circuit Design

The three design problems follow the five-step procedure (Lec 6 p.6): state the problem, name the inputs and outputs, fill the truth table, simplify each output with a K-map, draw the circuit.

---

## Check: II.1 Traffic Warning Table

? From Exercise Sheet 1, II.1: a traffic warning light has inputs $A$ (a vehicle on the main road), $B$ (a pedestrian wants to cross) and $C$ (an emergency vehicle). $F$ turns on when a pedestrian requests or an emergency vehicle is present, **but** stays off when a vehicle is on the main road and no emergency vehicle is present. Fill in the truth table.

**TruthTable:** A, B, C -> F
**Answer:** F = m(1, 2, 3, 5, 7)

**Explain:** Turn each clause into rows: first the "on" rows, then remove the "but off" rows.

1. "On when $B = 1$ or $C = 1$": every row except $000$ and $100$. That is rows $1, 2, 3, 5, 6, 7$.
2. "Off when $A = 1$ and $C = 0$": rows $100 = 4$ and $110 = 6$.
3. Row $6$ was on, so turn it off. Row $4$ was already off.

So $F = 1$ in rows $1, 2, 3, 5, 7$: $F = \sum m(1, 2, 3, 5, 7)$.

---

## Check: II.1 Simplify

? From Exercise Sheet 1, II.1: type a minimal SOP for the traffic warning light $F = \sum m(1, 2, 3, 5, 7)$.

**Logic:** A, B, C minimal sop
**Answer:** C + A'B

**Explain:** Loop the group of 4, then the 1 it misses.

1. The odd rows $1, 3, 5, 7$ fill the middle two columns: a group of 4. Fixed: $C = 1$. Term: $C$.
2. $m_2$ is left. Its neighbour $m_3$ is a 1. Loop $m_2, m_3$. Fixed: $A = 0$, $B = 1$. Term: $A'B$.

So $F = C + A'B$. In words: the light is on for an emergency vehicle, or for a pedestrian when no vehicle is on the main road. The circuit is one inverter, one AND gate and one OR gate.

![3-variable map: the middle two columns looped as C and m2 m3 as A'B](https://posh-nightingale-269.convex.site/dojo/figures/adadc97d2d16248e.svg)

![Circuit: an inverter on A; A' and B into an AND gate; C and the AND output into an OR gate giving F](https://posh-nightingale-269.convex.site/dojo/figures/3ae70e0f122c8470.svg)

---

## Check: II.2 Divisible by 3

? From Exercise Sheet 1, II.2: a 4-bit unsigned number $ABCD$ ($A$ is the MSB) drives $F$, which is $1$ when the number is divisible by 3, including zero. Fill in the truth table.

**TruthTable:** A, B, C, D -> F
**Answer:** F = m(0, 3, 6, 9, 12, 15)

**Explain:** List the multiples of 3 that 4 bits can hold ($0$ to $15$).

1. $0, 3, 6, 9, 12, 15$.
2. In binary: $0000, 0011, 0110, 1001, 1100, 1111$.

So $F = 1$ in those six rows: $F = \sum m(0, 3, 6, 9, 12, 15)$.

---

## Check: II.2 On the Map

? From Exercise Sheet 1, II.2: loop the 1s of $F = \sum m(0, 3, 6, 9, 12, 15)$ for a minimal SOP. ($AB$ across the top.)

**KMap:** A, B, C, D group
**Answer:** m(0, 3, 6, 9, 12, 15)

**Explain:** Check whether any two 1s are neighbours.

1. Two cells are neighbours when their numbers differ in one bit, so they differ by $1$, $2$, $4$ or $8$.
2. Two multiples of 3 always differ by a multiple of 3: $3, 6, 9, 12$ or $15$.
3. None of those is $1$, $2$, $4$ or $8$. So no two 1s are neighbours.
4. Each 1 is its own loop: six one-cell loops, six 4-literal terms.

So the K-map can't simplify this function. The circuit is six 4-input AND gates into a 6-input OR gate:

![Circuit: inverters on A, B, C, D; six 4-input AND gates, one per minterm 0, 3, 6, 9, 12, 15, into a 6-input OR gate giving F](https://posh-nightingale-269.convex.site/dojo/figures/172cfc0d6860c5a2.svg)

---

## Check: II.3 Majority

? From Exercise Sheet 1, II.3: a majority circuit has inputs $A, B, C$, and $F = 1$ whenever at least two inputs are $1$. Type a minimal SOP.

**Logic:** A, B, C minimal sop
**Answer:** AB + AC + BC

**Explain:** List the rows, then build each loop around $m_7$.

1. At least two 1s: rows $011, 101, 110, 111 = 3, 5, 6, 7$.
2. Loop $m_3, m_7$. Fixed: $B = 1$, $C = 1$. Term: $BC$.
3. Loop $m_5, m_7$. Fixed: $A = 1$, $C = 1$. Term: $AC$.
4. Loop $m_6, m_7$. Fixed: $A = 1$, $B = 1$. Term: $AB$.

So $F = AB + AC + BC$: the same function as the full adder's carry. The circuit needs no inverters.

![3-variable map: three pairs, each with m7: m3 m7 as BC, m5 m7 as AC, m6 m7 as AB](https://posh-nightingale-269.convex.site/dojo/figures/dada82bd47247ef3.svg)

![Circuit: AND gates AB, AC and BC into a 3-input OR gate giving F; no inverters](https://posh-nightingale-269.convex.site/dojo/figures/3152949930ab1000.svg)

---

## Last Questions: The Sheet Mixed

The next cards revisit the sheet with small twists.

---

## Check: Last Questions

? Which law removes the term $BC$ from $AB + A'C + BC$ in item I.3?

1. Absorption
2. De Morgan's law
3. The consensus theorem
4. Involution
5. The distributive law

**Correct:** 3

**Explain:** Match the shape to a theorem.

1. $A$ appears plain in $AB$ and primed in $A'C$.
2. The consensus theorem: $XY + X'Z + YZ = XY + X'Z$.
3. With $X = A$, $Y = B$, $Z = C$, it removes $YZ = BC$.

So the law is the consensus theorem, option 3. Absorption (option 1) needs one term to contain another, and neither $AB$ nor $A'C$ is inside $BC$.

---

## Check: Last Questions

? Change item II.1: the light must also stay off whenever **no pedestrian** requests, unless an emergency vehicle is present. Does $F$ change?

1. No: $F = C + A'B$ already stays off then.
2. Yes: $F = BC$.
3. Yes: $F = C$.
4. Yes: $F = A'B$.
5. Yes: $F = B + C$.

**Correct:** 1

**Explain:** Find the rows the new rule talks about, and check what $F$ already does there.

1. "No pedestrian, and no emergency vehicle" is $B = 0$, $C = 0$: rows $000 = 0$ and $100 = 4$.
2. $F = C + A'B$ on row $0$: $0 + 1 \cdot 0 = 0$.
3. $F$ on row $4$: $0 + 0 \cdot 0 = 0$.

So $F$ is already off on both rows, and nothing changes: option 1.

---

## Check: Last Questions

? A 3-bit number $ABC$ drives $F$, which is $1$ when the number is **divisible by 3**, including zero. Type a minimal SOP.

**Logic:** A, B, C minimal sop
**Answer:** A'B'C' + A'BC + ABC'

**Explain:** List the rows, then check for neighbours.

1. The multiples of 3 below 8 are $0, 3, 6$: $000$, $011$, $110$.
2. Any two of them differ in two bits, so no two are neighbours.
3. Each 1 stays a full minterm: $000 = A'B'C'$, $011 = A'BC$, $110 = ABC'$.

So $F = A'B'C' + A'BC + ABC'$.

![3-variable map with 1s at m0, m3, m6, each looped alone](https://posh-nightingale-269.convex.site/dojo/figures/9992f62322267c32.svg)

---

## Wrap-Up

| Item | Minimal result |
|---|---|
| I.1 | $A$ |
| I.2 | $AC + BC = (A + B)C$ |
| I.3 | $D + AB + A'C$ |
| I.4 | $A' + B + C'$ |
| I.5 | $B + A'C' + AC$ |
| I.6 | $A'D + B'D' + AC$ |
| I.7 | $C + BD' + B'D$ |
| II.1 traffic light | $C + A'B$ |
| II.2 divisible by 3 | $\sum m(0, 3, 6, 9, 12, 15)$, no simplification |
| II.3 majority | $AB + AC + BC$ |

Next up: **Exercise Sheet 2**, which brings in the MSI blocks.

---

## Check: Final

? Simplify $F = AB + AB' + A'B$. Type a minimal SOP.

**Logic:** A, B minimal sop
**Answer:** A + B

**Explain:** Combine a pair, then use the redundancy law.

1. $AB + AB' = A(B + B') = A$.
2. Now $F = A + A'B$.
3. Redundancy: $A + A'B = A + B$.

So $F = A + B$. Check: $F$ is $0$ only when $A = B = 0$, and so is $A + B$.
