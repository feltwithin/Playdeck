## Welcome

Part 1 said "use the biggest groups, and as few as possible". This lesson turns that into a method you can follow step by step. It uses **prime implicants** and **essential prime implicants**. Then it adds two exam favourites: the minimal **POS**, found by looping the 0s, and **don't-care** cells. It follows Lecture 5, pages 29–46.

This is Part 2 of a two-part series. It assumes Part 1 (drawing, filling and grouping K-maps).

You will learn to:

- tell an **implicant**, a **prime implicant** (PI) and an **essential prime implicant** (EPI) apart,
- run the three-step algorithm for a **minimal SOP**,
- spot a **redundant** group and leave it out,
- find a minimal **POS** by looping the 0s and applying DeMorgan,
- use **don't-care** cells (X) to make groups bigger.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| implicant | tích con (implicant) |
| prime implicant (PI) | implicant nguyên tố |
| essential prime implicant (EPI) | implicant nguyên tố cốt yếu |
| redundant | dư thừa |
| don't-care condition | điều kiện tùy định (không quan tâm) |

---

## The Big Picture

1. An **implicant** is any valid group of 1s. A **prime implicant** is a group that cannot grow any bigger.
2. A PI is **essential** if it covers some 1 that **no other PI** covers.
3. **Minimal SOP:** (1) find all PIs, (2) take every EPI, (3) cover the 1s that are left with as few of the other PIs as possible.
4. **Minimal POS:** loop the **0s** to get an SOP of $F'$, then apply DeMorgan to get $F$.
5. A **don't-care** X may be used as a 1 or a 0, whichever makes the groups bigger. It never has to be covered.

---

## Implicants and Prime Implicants

Lec 5 pp.29–30 define the words.

- An **implicant** is a product term that covers only 1s of the function: any valid group.
- A **prime implicant (PI)** is a group that cannot be made bigger: it is not inside any larger valid group. It is the biggest grouping possible around its cells.

**Example (p.30).** A map has the six 1s of a $2 \times 3$ block. You could loop the left column as a pair and the right four cells as a block. But that pair can grow to the left $2 \times 2$ block, so the pair is **not** prime. The better answer uses two **overlapping** $2 \times 2$ blocks. Both are PIs, and each has 2 literals instead of 3.

![Map with AB across the top and six 1s in rows CD = 01 and 11: two overlapping blocks of four, A'D and BD](https://posh-nightingale-269.convex.site/dojo/figures/d81d3b5270882e81.svg)

So **always loop prime implicants**. A smaller loop only adds literals.

---

## Check: Is It Prime?

? $F(a, b, c) = \sum m(0, 1, 2, 5)$. Which group is a **prime implicant**?

1. $\{m_0\}$, the term $a'b'c'$
2. $\{m_0, m_1, m_2\}$
3. $\{m_0, m_2\}$, the term $a'c'$
4. $\{m_0, m_1, m_4, m_5\}$, the term $b'$
5. $\{m_2, m_5\}$

**Correct:** 3

**Explain:** A prime implicant must be a valid group of 1s that can't grow any bigger. Test each option.

1. $\{m_0\}$ fits inside the pair $\{m_0, m_2\}$, so it can grow. Not prime.
2. $\{m_0, m_1, m_2\}$ has 3 cells, which is not a power of two. Not a valid group.
3. $\{m_0, m_2\}$ is a pair through the wrap-around. To double it you'd need $m_4, m_6$ or $m_1, m_3$, and $m_3$, $m_4$, $m_6$ are 0s. It can't grow, so it is **prime**.
4. $\{m_0, m_1, m_4, m_5\}$ contains $m_4$, which is a 0. Not a group of 1s.
5. $m_2 = 010$ and $m_5 = 101$ differ in all three bits. Not neighbours.

So option 3, $a'c'$, is the prime implicant.

---

## Essential Prime Implicants

An **essential prime implicant (EPI)** is a PI that covers at least one 1 that **no other PI** covers (Lec 5 p.31). Every minimal SOP must contain all the EPIs: without one, that lone 1 would be left uncovered.

To find them, look at each 1 in turn. If **exactly one** PI covers it, that PI is essential.

**Example (p.32, left).** $F(a, b, c) = \sum m(0, 1, 2, 5)$ has three PIs:

- $a'c'$ $= \{m_0, m_2\}$ (wrap-around),
- $a'b'$ $= \{m_0, m_1\}$,
- $b'c$ $= \{m_1, m_5\}$.

$m_2$ is covered only by $a'c'$, and $m_5$ only by $b'c$. So both are **EPIs**. Together they already cover $m_0$, $m_1$, $m_2$ and $m_5$, so $a'b'$ is not needed:

$$F = a'c' + b'c.$$

![3-variable map: m0 and m2 looped through the wrap as a'c', m1 and m5 looped as b'c](https://posh-nightingale-269.convex.site/dojo/figures/454a4f05fa0925ad.svg)

---

## Check: Count the EPIs

? From Lec 5 p.32: $F(a, b, c) = \sum m(0, 1, 2, 5)$ has the PIs $a'c'$, $a'b'$ and $b'c$. Which statement is true?

1. All three PIs are essential.
2. $a'b'$ is the only EPI.
3. There are no EPIs.
4. $a'c'$ and $b'c$ are EPIs; $a'b'$ is not.
5. $a'b'$ and $b'c$ are EPIs; $a'c'$ is not.

**Correct:** 4

**Explain:** For each 1, count how many PIs cover it. A 1 with exactly one PI makes that PI essential.

1. $m_0$: in $a'c'$ and $a'b'$. Two PIs, so no conclusion.
2. $m_1$: in $a'b'$ and $b'c$. Two PIs, so no conclusion.
3. $m_2$: only in $a'c'$. So $a'c'$ is **essential**.
4. $m_5$: only in $b'c$. So $b'c$ is **essential**.
5. $a'b'$ covers $m_0$ and $m_1$, and both are also in other PIs. So $a'b'$ is not essential.

So option 4 is true.

---

## No Redundant Groups

A group is **redundant** when every one of its 1s is already covered by other groups. It is a valid PI, but it only adds a term (Lec 5 p.31).

**Example (p.31).** A map has four 1s in the top-right $2 \times 2$ block and four in the bottom-middle $2 \times 2$ block. A column of four 1s runs down between them. It is tempting to loop that column too. But its top half is already in the red block and its bottom half in the blue block, so the column is redundant. The two blocks are the EPIs, and they are the whole answer.

The trap is the **big group in the middle**: being large does not make it needed. A group is needed only if it covers something no chosen group covers.

---

## The Minimal-SOP Algorithm

Lec 5 p.33 gives the method:

1. **Circle all prime implicants** on the map.
2. **Select all essential prime implicants.**
3. **Cover the rest:** pick a minimum number of the remaining PIs to cover the 1s the EPIs missed.

**Example #1 (pp.34–36).** $F(A, B, C, D) = \sum m(2, 3, 4, 5, 7, 8, 10, 13, 15)$, with $AB$ across the top.

- **PIs:** $BD$ (the centre block $m_5, m_7, m_{13}, m_{15}$), $A'BC'$ ($m_4, m_5$), $AB'D'$ ($m_8, m_{10}$), $A'B'C$ ($m_2, m_3$), $A'CD$ ($m_3, m_7$) and $B'CD'$ ($m_2, m_{10}$).
- **EPIs:** $m_4$ is only in $A'BC'$, $m_8$ only in $AB'D'$, and $m_{13}$ only in $BD$. So these three are essential.
- **The rest:** the EPIs miss $m_2$ and $m_3$. The single PI $A'B'C$ covers both.

$$F = BD + A'BC' + AB'D' + A'B'C.$$

---

## Check: Run the Algorithm

? From Lec 5 pp.34–36: loop $F(A, B, C, D) = \sum m(2, 3, 4, 5, 7, 8, 10, 13, 15)$ for a minimal SOP. ($AB$ across the top.)

**KMap:** A, B, C, D group
**Answer:** m(2, 3, 4, 5, 7, 8, 10, 13, 15)

**Explain:** Follow the three steps: all PIs, then the EPIs, then cover the rest.

1. Loop $BD$: the centre block $m_5, m_7, m_{13}, m_{15}$. It is the only PI that covers $m_{13}$, so it is essential.
2. Loop $A'BC'$: the pair $m_4, m_5$. It is the only PI that covers $m_4$, so it is essential.
3. Loop $AB'D'$: the pair $m_8, m_{10}$ through the top-bottom wrap. It is the only PI that covers $m_8$, so it is essential.
4. Only $m_2$ and $m_3$ are still uncovered.
5. The pair $A'B'C$ ($m_2, m_3$) covers both with one loop.

So $F = BD + A'BC' + AB'D' + A'B'C$: four loops.

---

## Check: Spot the Redundant Group

? From Lec 5 p.37: $G(A, B, C, D) = \sum m(3, 4, 5, 7, 9, 13, 14, 15)$. Its PIs are $A'CD$, $A'BC'$, $AC'D$, $ABC$ and $BD$. Which is the minimal SOP?

1. $G = BD + A'CD + A'BC' + AC'D + ABC$
2. $G = BD + A'C + AC'$
3. $G = BD + A'CD + ABC$
4. $G = A'CD + A'BC' + AC'D + ABC$
5. $G = A'CD + A'BC' + AC'D + BD$

**Correct:** 4

**Explain:** Find the EPIs first, then ask whether $BD$ still covers anything new.

1. $m_3$ is only in $A'CD$. Essential.
2. $m_4$ is only in $A'BC'$. Essential.
3. $m_9$ is only in $AC'D$. Essential.
4. $m_{14}$ is only in $ABC$. Essential.
5. These four pairs also cover $m_5$, $m_7$, $m_{13}$ and $m_{15}$: every cell of $BD$.
6. So $BD$ covers nothing new. It is **redundant**.

So $G = A'CD + A'BC' + AC'D + ABC$, option 4. Option 1 is equal to $G$ but has the extra term $BD$. Option 5 drops $ABC$, so $m_{14}$ is left uncovered.

---

## Check: Loop It Yourself

? From Lec 5 p.37: loop the 1s of $G(A, B, C, D) = \sum m(3, 4, 5, 7, 9, 13, 14, 15)$ for a minimal SOP. ($AB$ across the top.)

**KMap:** A, B, C, D group
**Answer:** m(3, 4, 5, 7, 9, 13, 14, 15)

**Explain:** Loop the four essential pairs, and leave out the big block in the middle.

1. $m_3, m_7$: fixed $A = 0$, $C = 1$, $D = 1$. Term: $A'CD$.
2. $m_4, m_5$: fixed $A = 0$, $B = 1$, $C = 0$. Term: $A'BC'$.
3. $m_9, m_{13}$: fixed $A = 1$, $C = 0$, $D = 1$. Term: $AC'D$.
4. $m_{14}, m_{15}$: fixed $A = 1$, $B = 1$, $C = 1$. Term: $ABC$.
5. Don't loop the centre block $BD$. The four pairs already cover all its cells.

So $G = A'CD + A'BC' + AC'D + ABC$.

---

## When There Is a Choice

? Step 3 is not always unique: several sets of PIs may cover the rest equally well. From Lec 5 p.32 (right map): find a minimal SOP of $F(A, B, C, D) = \sum m(0, 2, 3, 4, 7, 8, 9, 10, 11, 13, 14)$.

**Step:** **List the PIs.** The pairs $A'C'D'$ ($m_0, m_4$), $A'CD$ ($m_3, m_7$), $AC'D$ ($m_9, m_{13}$) and $ACD'$ ($m_{10}, m_{14}$). The blocks of four $B'D'$ (the corners), $B'C$ ($m_2, m_3, m_{10}, m_{11}$) and $AB'$ ($m_8, m_9, m_{10}, m_{11}$).

**Step:** **Find the EPIs.** $m_4$ is only in $A'C'D'$, $m_7$ only in $A'CD$, $m_{13}$ only in $AC'D$, and $m_{14}$ only in $ACD'$. So all four pairs are essential.

**Step:** **See what is left.** The EPIs cover $m_0, m_3, m_4, m_7, m_9, m_{10}, m_{13}, m_{14}$. Still uncovered: $m_2$, $m_8$ and $m_{11}$.

**Step:** **Cover the rest.** No single PI holds all three, so two are needed. Any two of $B'D'$, $B'C$ and $AB'$ work: for example $B'D'$ covers $m_2$ and $m_8$, and $B'C$ covers $m_{11}$.

**Answer:** $F = A'C'D' + A'CD + AC'D + ACD' + B'D' + B'C$ (or with $AB'$ in place of either of the last two terms)

---

## Check: Finish the Cover

? Simplify $F(A, B, C, D) = \sum m(0, 2, 3, 4, 7, 8, 9, 10, 11, 13, 14)$ to a minimal SOP. Type it with $'$ for NOT. (Any of the minimal answers is accepted.)

**Logic:** A, B, C, D minimal sop
**Answer:** A'C'D' + A'CD + AC'D + ACD' + B'D' + B'C

**Explain:** Take the four EPIs, then cover what's left with the fewest blocks.

1. EPIs: $A'C'D'$ (only cover of $m_4$), $A'CD$ (of $m_7$), $AC'D$ (of $m_{13}$), $ACD'$ (of $m_{14}$).
2. Still uncovered: $m_2$, $m_8$ and $m_{11}$.
3. No single PI covers all three, so you need two of the blocks $B'D'$, $B'C$, $AB'$.
4. For example, $B'D'$ covers $m_2$ and $m_8$, and $B'C$ covers $m_{11}$.

So $F = A'C'D' + A'CD + AC'D + ACD' + B'D' + B'C$: 6 terms and 16 literals. No answer does better.

![Map with AB across the top: four pairs A'C'D', A'CD, AC'D, ACD', the four corners B'D' and the block B'C](https://posh-nightingale-269.convex.site/dojo/figures/23b6d47da53a8cff.svg)

---

## Minimal POS: Loop the 0s

A minimal **POS** comes from the **0s** (Lec 5 pp.38–39):

1. Loop the 0s exactly like 1s. Each group is a product term of $F'$.
2. Write the minimal SOP of $F'$.
3. Apply **DeMorgan**: complement every literal and swap AND with OR. This gives a POS of $F$.

**Example (pp.38–39).** $F = \sum m(0, 1, 2, 3, 5, 7, 8, 9, 10, 11)$. The 0s are $m_4, m_6, m_{12}, m_{13}, m_{14}, m_{15}$.

- The column $AB = 11$ ($m_{12}, m_{13}, m_{15}, m_{14}$) is $AB$.
- $m_4, m_6, m_{12}, m_{14}$ (rows $CD = 00$ and $10$, through the wrap, in columns $01$ and $11$) is $BD'$.

So $F' = BD' + AB$, and by DeMorgan

$$F = (BD' + AB)' = (B' + D)(A' + B').$$

![Map with AB across the top, 0s looped: m4 m6 m12 m14 through the top-bottom wrap as (B' + D), the column AB = 11 as (A' + B')](https://posh-nightingale-269.convex.site/dojo/figures/8bec747083b552fa.svg)

A **shortcut**: read each 0-group straight as a sum term. A variable that is $0$ throughout appears plain, and one that is $1$ throughout appears primed.

---

## Check: Loop the 0s

? From Lec 5 pp.38–39: loop the **0s** of $F(A, B, C, D) = \sum m(0, 1, 2, 3, 5, 7, 8, 9, 10, 11)$ for a minimal POS. ($AB$ across the top.)

**KMap:** A, B, C, D group pos
**Answer:** m(0, 1, 2, 3, 5, 7, 8, 9, 10, 11)

**Explain:** Find the 0s, loop them like 1s, then read each loop as a sum term.

1. The 0s are the rows missing from the list: $m_4, m_6, m_{12}, m_{13}, m_{14}, m_{15}$.
2. Loop the whole column $AB = 11$: $m_{12}, m_{13}, m_{15}, m_{14}$. Fixed: $A = 1$, $B = 1$.
3. Read it as a sum term (a $1$ becomes primed): $(A' + B')$.
4. Loop $m_4, m_6, m_{12}, m_{14}$: columns $01, 11$, rows $CD = 00$ and $10$ (neighbours through the top-bottom wrap). Fixed: $B = 1$, $D = 0$.
5. Read it as a sum term: $(B' + D)$.

So $F = (B' + D)(A' + B')$.

---

## Check: POS by DeMorgan

? From Lec 5 p.45: $F(A, B, C, D) = ABC + B'CD' + AD + B'C'D'$ (Example #2). Looping the 0s gives $F' = A'D + A'B + BC'D'$. What is the minimal POS of $F$?

1. $F = (A + D')(A + B')(B' + C + D)$
2. $F = (A' + D)(A' + B)(B + C' + D')$
3. $F = AD' + AB' + B'CD$
4. $F = (A + D)(A + B)(B + C + D)$
5. $F = (A' + D')(A' + B')(B' + C' + D')$

**Correct:** 1

**Explain:** Complement $F'$ with DeMorgan: each product becomes a sum, and each literal flips.

1. The OR of three terms becomes an AND of three brackets.
2. $A'D$ becomes $(A + D')$.
3. $A'B$ becomes $(A + B')$.
4. $BC'D'$ becomes $(B' + C + D)$.

So $F = (A + D')(A + B')(B' + C + D)$, option 1. Option 2 swaps AND and OR but forgets to flip the literals. Option 3 flips the literals but keeps the SOP shape.

---

## Check: Your Turn, POS

? Find the minimal POS of $F(x, y, z) = \sum m(1, 2, 3, 5, 7)$. Type it with $'$ for NOT and brackets around each sum.

**Logic:** x, y, z minimal pos
**Answer:** (y + z)(x' + z)

**Explain:** Find the 0s, loop them, then read each loop as a sum term.

1. The rows missing from the list are $0, 4, 6$. Those are the 0s.
2. Loop $m_0, m_4$ (the first column). Fixed: $y = 0$, $z = 0$. Sum term: $(y + z)$.
3. Loop $m_4, m_6$ (bottom row, first and last columns, through the wrap). Fixed: $x = 1$, $z = 0$. Sum term: $(x' + z)$.

So $F = (y + z)(x' + z)$.

![3-variable map, 0s looped: m0 m4 as (y + z) and m4 m6 through the wrap as (x' + z)](https://posh-nightingale-269.convex.site/dojo/figures/e3aab953eb4c75af.svg)

---

## Don't-Care Conditions

Some input combinations **never happen**, or their output does not matter. These rows are **don't-cares**, written X (or d) (Lec 5 p.40).

**Example (p.40).** An odd-parity generator for BCD digits. BCD only uses $0000$ to $1001$, so the rows $1010$ to $1111$ never occur:

$$P = \sum m(0, 3, 5, 6, 9) + \sum d(10, 11, 12, 13, 14, 15).$$

In a K-map, an X may join a group as if it were a 1, **only when that helps** (it makes a group bigger or saves a group). An X never has to be covered.

---

## Check: Fill With Don't-Cares

? From Lec 5 p.40: fill in the K-map of the BCD odd-parity bit $P(A, B, C, D) = \sum m(0, 3, 5, 6, 9) + \sum d(10, 11, 12, 13, 14, 15)$. Tap a cell twice for X. ($AB$ across the top.)

**KMap:** A, B, C, D dontcare
**Answer:** m(0, 3, 5, 6, 9) d(10, 11, 12, 13, 14, 15)

**Explain:** Place each number by its bits: $AB$ picks the column, $CD$ picks the row.

1. $m_0 = 00\,00$: column $00$, row $00$.
2. $m_3 = 00\,11$: column $00$, row $11$.
3. $m_5 = 01\,01$: column $01$, row $01$.
4. $m_6 = 01\,10$: column $01$, row $10$.
5. $m_9 = 10\,01$: column $10$, row $01$.
6. X's: $m_{12}$ to $m_{15}$ fill the whole column $AB = 11$; $m_{10}, m_{11}$ sit in column $10$, rows $10$ and $11$.

Every other cell is 0.

---

## Worked Example: Using Don't-Cares

? From Lec 5 pp.43–44: simplify $F(A, B, C, D) = \sum m(2, 8, 10, 15) + \sum d(0, 1, 3, 7)$.

**Step:** **Fill the map** ($AB$ across the top). 1s at $m_2, m_8, m_{10}, m_{15}$. X's at $m_0, m_1, m_3, m_7$.

**Step:** **Use an X to grow a group.** $m_2, m_8, m_{10}$ are three corners. Treat the X at $m_0$ as a 1, and the four corners make one group: $B'D'$.

**Step:** **Use another X.** $m_{15}$ alone would be $ABCD$. With the X at $m_7$ it becomes the pair $BCD$.

**Step:** **Leave the other X's out.** $m_1$ and $m_3$ could form the group $A'B'$, but they are don't-cares, so they never need covering. Adding $A'B'$ would only add a term (this answers the slide's question).

![Map with AB across the top, X at m0 m1 m3 m7: the four corners looped as B'D' (using the X at m0), m7 m15 as BCD](https://posh-nightingale-269.convex.site/dojo/figures/93056b06f20a192e.svg)

**Answer:** $F = B'D' + BCD$

---

## Check: Loop With Don't-Cares

? From Lec 5 pp.43–44: loop the 1s of $F(A, B, C, D) = \sum m(2, 8, 10, 15) + \sum d(0, 1, 3, 7)$ for a minimal SOP. Loops may include X cells. ($AB$ across the top.)

**KMap:** A, B, C, D group
**Answer:** m(2, 8, 10, 15) d(0, 1, 3, 7)

**Explain:** Use an X only when it makes a loop bigger.

1. $m_2, m_8, m_{10}$ are three of the four corners. The fourth corner, $m_0$, is an X.
2. Treat that X as a 1: the four corners make one loop. Fixed: $B = 0$, $D = 0$. Term: $B'D'$.
3. $m_{15}$ alone would be $ABCD$. Its neighbour $m_7$ is an X, so loop the pair $m_7, m_{15}$.
4. Fixed: $B = 1$, $C = 1$, $D = 1$. Term: $BCD$.
5. The X's at $m_1$ and $m_3$ would only add a loop. Leave them out.

So $F = B'D' + BCD$.

---

## Check: POS With Don't-Cares

? From Lec 5 p.46: for the same $F = \sum m(2, 8, 10, 15) + \sum d(0, 1, 3, 7)$, loop the **0s** for a minimal POS. ($AB$ across the top.)

**KMap:** A, B, C, D group pos
**Answer:** m(2, 8, 10, 15) d(0, 1, 3, 7)

**Explain:** Find the 0s, loop them (X's may help), then read each loop as a sum term.

1. The 0s are the cells that are neither 1 nor X: $m_4, m_5, m_6, m_9, m_{11}, m_{12}, m_{13}, m_{14}$.
2. Loop $m_4, m_5, m_{12}, m_{13}$. Fixed: $B = 1$, $C = 0$. Sum term: $(B' + C)$.
3. Loop $m_4, m_6, m_{12}, m_{14}$ (through the top-bottom wrap). Fixed: $B = 1$, $D = 0$. Sum term: $(B' + D)$.
4. $m_9, m_{11}$ are left. Add the X's $m_1, m_3$ to make a block of 4. Fixed: $B = 0$, $D = 1$. Sum term: $(B + D')$.

So $F = (B + D')(B' + D)(B' + C)$. Here the X's $m_1, m_3$ are used as 0s, while the SOP used $m_0, m_7$ as 1s. Each X can play a different role in each form.

---

## Last Questions: Minimal Forms

The next cards mix PIs, POS and don't-cares. Decide first whether you are looping the 1s or the 0s.

---

## Check: Last Questions

? Simplify $F(x, y, z) = \sum m(0, 1, 3, 7) + \sum d(2, 6)$ to a minimal SOP.

**Logic:** x, y, z minimal sop
**Answer:** x' + y

**Explain:** Use each X to turn a smaller group into a group of 4.

1. The top row is $m_0, m_1, m_3$ plus the X at $m_2$. Treat it as a 1: the whole row is a group of 4.
2. Fixed: $x = 0$. Term: $x'$.
3. $m_7$ is left. The last two columns hold $m_3, m_7$ plus the X's at $m_2, m_6$: another group of 4.
4. Fixed: $y = 1$. Term: $y$.

So $F = x' + y$: two groups of 4, two literals.

![3-variable map with X at m2 and m6: the top row looped as x' and the last two columns as y](https://posh-nightingale-269.convex.site/dojo/figures/3c5e989ba3e8513f.svg)

---

## Check: Last Questions

? $F(A, B, C, D) = \prod M(0, 2, 8, 9, 10)$. Loop the 0s for a minimal POS. ($AB$ across the top.)

**KMap:** A, B, C, D group pos
**Answer:** M(0, 2, 8, 9, 10)

**Explain:** $\prod M$ lists the 0s directly. Loop them and read each loop as a sum term.

1. The 0s are $m_0, m_2, m_8, m_{10}$ and $m_9$.
2. $m_0, m_2, m_8, m_{10}$ are the four corners. Fixed: $B = 0$, $D = 0$. Sum term: $(B + D)$.
3. $m_9$ is left. Its neighbour $m_8$ is a 0, so loop the pair (column $AB = 10$, rows $00$ and $01$).
4. Fixed in $1000, 1001$: $A = 1$, $B = 0$, $C = 0$. Sum term: $(A' + B + C)$.

So $F = (B + D)(A' + B + C)$.

---

## Check: Last Questions

? $F(A, B, C, D) = \sum m(1, 3, 7, 11, 15) + \sum d(0, 2, 5)$. Which is a minimal SOP?

1. $F = A'D + CD + A'B'$
2. $F = A'B'D + CD$
3. $F = CD + A'D$
4. $F = B'D + CD$
5. $F = D$

**Correct:** 3

**Explain:** Loop the full row first, then use an X to cover the last 1.

1. $m_3, m_7, m_{11}, m_{15}$ fill the row $CD = 11$. Term: $CD$.
2. $m_1$ is still uncovered.
3. With the X at $m_5$, the block $m_1, m_3, m_5, m_7$ is a group of 4. Fixed: $A = 0$, $D = 1$. Term: $A'D$.

So $F = CD + A'D$, option 3. Option 4's $B'D$ includes $m_9$, which is a 0. Option 5's $D$ includes the 0s at $m_9$ and $m_{13}$. Option 1 is correct but has an extra term. (Using the X's $m_0, m_2$ instead, $A'B' + CD$ is just as short: a K-map can have more than one minimal answer.)

---

## Wrap-Up

| Idea | Rule |
|---|---|
| implicant | any valid group of 1s |
| prime implicant | a group that cannot grow |
| essential PI | covers a 1 no other PI covers |
| redundant group | all its 1s are covered by other groups |
| minimal SOP | all PIs → take the EPIs → cover the rest with fewest PIs |
| minimal POS | loop the 0s → SOP of $F'$ → DeMorgan |
| 0-group as sum term | $0$ throughout → plain, $1$ throughout → primed |
| don't-care X | use it only if it grows or saves a group; never cover it for its own sake |

Next up: **Combinational Circuits, Part 1**, which uses K-maps to design adders and other circuits from a word problem.

---

## Check: Final

? Loop the 1s of $F(A, B, C, D) = \sum m(0, 1, 2, 4, 5, 6, 8, 9, 12, 13, 14)$ for a minimal SOP. ($AB$ across the top.)

**KMap:** A, B, C, D group
**Answer:** m(0, 1, 2, 4, 5, 6, 8, 9, 12, 13, 14)

**Explain:** Look for a group of 8 first, then grow each leftover 1 into the biggest loop it can join.

1. The rows $CD = 00$ and $01$ are all 1s. That is a group of 8. Fixed: $C = 0$. Term: $C'$.
2. Left in row $CD = 10$: $m_2$, $m_6$ and $m_{14}$.
3. $m_2, m_6$ join $m_0, m_4$ through the top-bottom wrap: a block of 4. Fixed: $A = 0$, $D = 0$. Term: $A'D'$.
4. $m_6, m_{14}$ join $m_4, m_{12}$ the same way: a block of 4. Fixed: $B = 1$, $D = 0$. Term: $BD'$.

So $F = C' + A'D' + BD'$. Pairs such as $\{m_2, m_6\}$ alone would work too, but they have 3 literals each, so they aren't prime.
