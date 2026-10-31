## Welcome

This lesson works through **Exercise Sheet 2** (Boolean Algebra and Logic Design 2), every item. It is harder than Sheet 1: it asks you to prove equivalences, build NAND-only and NOR-only circuits, compute **Boolean derivatives**, and design with the MSI blocks of Lecture 7.

It assumes every earlier lesson in this course. Try each check first, then read the explanation; the long items come as step-by-step solutions.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| equivalent functions | hàm tương đương |
| complement of a function | hàm bù |
| Boolean derivative | đạo hàm Boole |
| sensitivity | độ nhạy |
| one-hot signal | tín hiệu one-hot (chỉ một bit bằng 1) |

---

## The Big Picture

1. Two expressions are **equivalent** when their truth tables match. Algebra proves it; a truth table proves or disproves it for certain.
2. **De Morgan:** $(XY)' = X' + Y'$ and $(X + Y)' = X'Y'$. The complement of an SOP is found by De Morgan, then simplified like any function.
3. NAND-only circuits come from an **SOP**; NOR-only circuits from a **POS**. A NAND or NOR with both inputs tied is an inverter.
4. The **Boolean derivative** $\partial F / \partial A = F(A{=}0) \oplus F(A{=}1)$ is $1$ exactly where flipping $A$ flips $F$.
5. Any function can be built from a **decoder + OR gate** or from a **multiplexer** alone.

---

## Check: Item 1

? From Exercise Sheet 2, item 1: simplify $F(A, B, C, D) = ABC' + AB'D + A'BC'D + BCD + ABD'$. Type a minimal SOP.

**Logic:** A, B, C, D minimal sop
**Answer:** AB + AD + BD

**Explain:** Plot each term on the map, then loop the biggest groups.

1. $ABC'$ covers $m_{12}, m_{13}$. $AB'D$ covers $m_9, m_{11}$. $A'BC'D$ is $m_5$.
2. $BCD$ covers $m_7, m_{15}$. $ABD'$ covers $m_{12}, m_{14}$.
3. So $F = \sum m(5, 7, 9, 11, 12, 13, 14, 15)$.
4. Loop $m_{12}, m_{13}, m_{14}, m_{15}$ (the column $AB = 11$). Term: $AB$.
5. Loop $m_9, m_{11}, m_{13}, m_{15}$. Fixed: $A = 1$, $D = 1$. Term: $AD$.
6. Loop $m_5, m_7, m_{13}, m_{15}$. Fixed: $B = 1$, $D = 1$. Term: $BD$.

So $F = AB + AD + BD$. It is $1$ when at least two of $A, B, D$ are $1$, and $C$ doesn't matter at all.

![Map with AB across the top: the column AB = 11 as AB, the block m9 m11 m13 m15 as AD, the block m5 m7 m13 m15 as BD](https://posh-nightingale-269.convex.site/dojo/figures/11b24f3c16d6dc4c.svg)

---

## Check: Item 1 on the Map

? From Exercise Sheet 2, item 1: loop the 1s of $F = \sum m(5, 7, 9, 11, 12, 13, 14, 15)$ for a minimal SOP. ($AB$ across the top.)

**KMap:** A, B, C, D group
**Answer:** m(5, 7, 9, 11, 12, 13, 14, 15)

**Explain:** Loop three groups of 4. All three share the cell $m_{15}$.

1. The column $AB = 11$: $m_{12}, m_{13}, m_{15}, m_{14}$. Term: $AB$.
2. The block $m_9, m_{11}, m_{13}, m_{15}$ (columns $11, 10$, rows $01, 11$). Term: $AD$.
3. The block $m_5, m_7, m_{13}, m_{15}$ (columns $01, 11$, rows $01, 11$). Term: $BD$.

So $F = AB + AD + BD$.

---

## Worked Example: Item 2a, Are They Equal?

? From Exercise Sheet 2, item 2a: is $F_1 = AB + A'C + BC$ equivalent to $F_2 = (A + C)(A' + B)(B + C)$? Use Boolean algebra.

**Step:** **Simplify $F_1$.** $BC$ is the consensus of $AB$ and $A'C$, so $F_1 = AB + A'C$.

**Step:** **Simplify $F_2$.** The dual consensus theorem says $(X + Y)(X' + Z)(Y + Z) = (X + Y)(X' + Z)$. With $X = A$, $Y = C$, $Z = B$: $F_2 = (A + C)(A' + B)$.

**Step:** **Multiply $F_2$ out.** $(A + C)(A' + B) = AA' + AB + A'C + BC = AB + A'C + BC = AB + A'C$, using consensus again.

**Step:** **Compare.** Both reduce to $AB + A'C$.

**Answer:** Yes, $F_1 \equiv F_2 = AB + A'C$.

---

## Check: Item 2b, The Truth Table

? From Exercise Sheet 2, item 2b: fill in the truth table of both functions to confirm the equivalence.

**TruthTable:** A, B, C -> F1, F2
**Answer:** F1 = AB + A'C + BC
**Answer:** F2 = (A + C)(A' + B)(B + C)

**Explain:** Split the table at $A$: both functions reduce to one variable in each half.

1. $A = 0$ (rows $0$–$3$): $F_1 = C + BC = C$, and $F_2 = C \cdot 1 \cdot (B + C) = C$. Both give $0, 1, 0, 1$.
2. $A = 1$ (rows $4$–$7$): $F_1 = B + BC = B$, and $F_2 = 1 \cdot B \cdot (B + C) = B$. Both give $0, 0, 1, 1$.
3. So both columns are $1$ in rows $1, 3, 6, 7$ and $0$ elsewhere.

Equal columns prove $F_1 \equiv F_2$.

---

## Check: Item 2c, Minimum Forms

? From Exercise Sheet 2, item 2c: type the minimum **POS** of $F_1 = F_2$.

**Logic:** A, B, C minimal pos
**Answer:** (A + C)(A' + B)

**Explain:** Drop the redundant third factor of $F_2$, then check it on the map.

1. The dual consensus theorem removes $(B + C)$ from $F_2$: $(A + C)(A' + B)$.
2. Check with the 0s, rows $0, 2, 4, 5$. Loop $m_0, m_2$: $A = 0$, $C = 0$, so $(A + C)$.
3. Loop $m_4, m_5$: $A = 1$, $B = 0$, so $(A' + B)$.

So the minimum POS is $(A + C)(A' + B)$. The minimum SOP, $AB + A'C$, likewise drops the redundant $BC$.

---

## Check: Item 2d, Gate Counts

? From Exercise Sheet 2, item 2d: draw both **original** expressions with AND, OR and NOT gates (one inverter for $A'$). How do their gate counts compare?

1. $F_1$ needs 5 gates and $F_2$ needs 5 gates.
2. $F_1$ needs 4 gates and $F_2$ needs 5.
3. $F_1$ needs 5 gates and $F_2$ needs 3.
4. Both need 3 gates.
5. $F_1$ needs 6 gates and $F_2$ needs 4.

**Correct:** 1

**Explain:** Count one gate per NOT, per term and per final AND or OR.

1. $F_1$: one inverter ($A'$), three 2-input ANDs ($AB$, $A'C$, $BC$), one 3-input OR. That is 5 gates.
2. $F_2$: one inverter ($A'$), three 2-input ORs ($A + C$, $A' + B$, $B + C$), one 3-input AND. That is 5 gates.

So both need 5 gates, option 1. The minimum forms drop the redundant term and need only 4 gates each.

![F1 = AB + A'C + BC: an inverter on A, AND gates AB, A'C, BC into a 3-input OR gate](https://posh-nightingale-269.convex.site/dojo/figures/ea3968836e254506.svg)

![F2 = (A + C)(A' + B)(B + C): an inverter on A, OR gates A + C, A' + B, B + C into a 3-input AND gate](https://posh-nightingale-269.convex.site/dojo/figures/c09128a5a51bcd8b.svg)

---

## Worked Example: Item 3a, De Morgan

? From Exercise Sheet 2, item 3a: simplify $F(A, B, C) = \overline{(A + B)(B' + C)} + ABC'$.

**Step:** **Break the bar over the product.** $\overline{XY} = X' + Y'$: $\overline{(A + B)(B' + C)} = (A + B)' + (B' + C)'$.

**Step:** **Break the bars over the sums.** $(A + B)' = A'B'$ and $(B' + C)' = BC'$. So $F = A'B' + BC' + ABC'$.

**Step:** **Absorb.** $ABC'$ contains $BC'$, so it disappears.

**Answer:** $F = A'B' + BC'$

---

## Check: Item 3b, The Complement

? From Exercise Sheet 2, item 3b: find the complement $F'$ of $F = A'B' + BC'$ and type its minimum SOP.

**Logic:** A, B, C minimal sop
**Answer:** AB' + BC

**Explain:** Apply De Morgan, multiply out, then remove the consensus term.

1. De Morgan on the OR: $F' = (A'B')' \cdot (BC')'$.
2. De Morgan on each AND: $(A'B')' = A + B$ and $(BC')' = B' + C$. So $F' = (A + B)(B' + C)$.
3. Multiply out: $AB' + AC + BB' + BC = AB' + AC + BC$.
4. $B$ is plain in $BC$ and primed in $AB'$. Their consensus is $AC$, so remove it.

So $F' = AB' + BC$. Check: $F = \sum m(0, 1, 2, 6)$, so $F' = \sum m(3, 4, 5, 7)$, which is exactly $AB' + BC$.

---

## Check: Item 3c, Minimum SOP of $F$

? From Exercise Sheet 2, item 3c: type the minimum SOP of $F = \overline{(A + B)(B' + C)} + ABC'$.

**Logic:** A, B, C minimal sop
**Answer:** A'B' + BC'

**Explain:** Use the result of item 3a, then confirm it on the map.

1. From 3a, $F = A'B' + BC'$, which covers $m_0, m_1$ and $m_2, m_6$.
2. On the map, $m_0, m_1$ is a pair: $A'B'$.
3. $m_2, m_6$ is a pair (column $BC = 10$): $BC'$.
4. No group of 4 fits, because $m_3, m_4, m_5, m_7$ are 0s.

So $F = A'B' + BC'$.

![3-variable map: m0 m1 looped as A'B' and m2 m6 as BC'](https://posh-nightingale-269.convex.site/dojo/figures/51bd3411398b83bc.svg)

---

## Worked Example: Items 3d and 3e, NAND and NOR Only

? From Exercise Sheet 2, items 3d–3e: implement $F = A'B' + BC'$ with only 2-input NAND gates, then with only 2-input NOR gates.

**Step:** **NAND from the SOP.** Double-complement: $F = \overline{\overline{A'B'} \cdot \overline{BC'}}$. That is a NAND of two NANDs: $\text{NAND}\big(\text{NAND}(A', B'),\ \text{NAND}(B, C')\big)$.

**Step:** **NAND inverters.** $A'$, $B'$ and $C'$ each come from a NAND with both inputs tied ($\text{NAND}(X, X) = X'$). Total: 3 inverters $+$ 3 NANDs $= 6$ gates.

**Step:** **NOR from the POS.** The minimum POS is $F = (B' + C')(A' + B)$, read off the 0s of the map. Double-complement: $F = \overline{\overline{B' + C'} + \overline{A' + B}}$, a NOR of two NORs: $\text{NOR}\big(\text{NOR}(B', C'),\ \text{NOR}(A', B)\big)$.

**Step:** **NOR inverters.** $A'$, $B'$, $C'$ come from NORs with both inputs tied. Total: 3 inverters $+$ 3 NORs $= 6$ gates.

**Answer:** NAND-NAND on the SOP, NOR-NOR on the POS, each with 3 tied-input inverters: 6 gates either way.

---

## Check: Item 3e, The POS

? From Exercise Sheet 2, item 3e: the NOR-only circuit starts from a minimal POS of $F = A'B' + BC'$. Type it.

**Logic:** A, B, C minimal pos
**Answer:** (B' + C')(A' + B)

**Explain:** Loop the 0s and read each loop as a sum term.

1. $F = \sum m(0, 1, 2, 6)$, so the 0s are $m_3, m_4, m_5, m_7$.
2. Loop $m_3, m_7$. Fixed: $B = 1$, $C = 1$. Sum term: $(B' + C')$.
3. Loop $m_4, m_5$. Fixed: $A = 1$, $B = 0$. Sum term: $(A' + B)$.

So $F = (B' + C')(A' + B)$. (These are the complements of the two terms of $F' = AB' + BC$.)

![3-variable map, 0s looped: m3 m7 as (B' + C') and m4 m5 as (A' + B)](https://posh-nightingale-269.convex.site/dojo/figures/53410757d257172e.svg)

---

## Boolean Derivatives

Item 4 defines a new tool. For $F(A, B, C, D)$, the **Boolean derivative** with respect to $A$ is

$$\frac{\partial F}{\partial A} = F(0, B, C, D) \oplus F(1, B, C, D).$$

XOR is $1$ when its inputs differ. So $\partial F / \partial A = 1$ exactly for the values of the **other** variables where flipping $A$ flips $F$: $F$ is **sensitive** to $A$ there. Where it is $0$, $A$ has no effect.

**Recipe:**

1. Substitute $A = 0$ and simplify. Substitute $A = 1$ and simplify.
2. XOR the two results.
3. Simplify the XOR with a truth table or K-map over the remaining variables.

---

## Worked Example: $\partial F / \partial A$

? From Exercise Sheet 2, item 4: for $F = AB + A'C + BD$, find $\partial F / \partial A$.

**Step:** **$A = 0$.** $F(0) = 0 + C + BD = C + BD$.

**Step:** **$A = 1$.** $F(1) = B + 0 + BD = B$, since $B$ absorbs $BD$.

**Step:** **Case $B = 1$.** $F(0) = C + D$ and $F(1) = 1$. They differ when $C + D = 0$: $C = D = 0$. That gives the term $BC'D'$.

**Step:** **Case $B = 0$.** $F(0) = C$ and $F(1) = 0$. They differ when $C = 1$. That gives the term $B'C$.

**Answer:** $\dfrac{\partial F}{\partial A} = B'C + BC'D'$

---

## Check: $\partial F / \partial B$

? From Exercise Sheet 2, item 4: for $F = AB + A'C + BD$, find $\partial F / \partial B$ as a minimal SOP in $A, C, D$.

**Logic:** A, C, D minimal sop
**Answer:** A + C'D

**Explain:** Substitute $B = 0$ and $B = 1$, then find where the two results differ.

1. $B = 0$: $F = 0 + A'C + 0 = A'C$.
2. $B = 1$: $F = A + A'C + D = A + C + D$.
3. Case $A = 1$: $F(B{=}0) = 0$ and $F(B{=}1) = 1$. They always differ: term $A$.
4. Case $A = 0$: $F(B{=}0) = C$ and $F(B{=}1) = C + D$. They differ only when $C = 0$, $D = 1$: term $A'C'D$.
5. $A + A'C'D = A + C'D$ (redundancy law).

So $\partial F / \partial B = A + C'D$.

---

## Check: $\partial F / \partial C$

? From Exercise Sheet 2, item 4: for $F = AB + A'C + BD$, find $\partial F / \partial C$ as a minimal SOP in $A, B, D$.

**Logic:** A, B, D minimal sop
**Answer:** A'B' + A'D'

**Explain:** Substitute $C = 0$ and $C = 1$, then find where the two results differ.

1. $C = 0$: $F = AB + BD$.
2. $C = 1$: $F = AB + A' + BD = A' + B$.
3. Case $A = 1$: $F(C{=}0) = B + BD = B$ and $F(C{=}1) = B$. Never different.
4. Case $A = 0$: $F(C{=}0) = BD$ and $F(C{=}1) = 1$. They differ when $BD = 0$: term $A'(BD)'$.
5. De Morgan: $A'(BD)' = A'(B' + D') = A'B' + A'D'$.

So $\partial F / \partial C = A'B' + A'D'$.

---

## Check: $\partial F / \partial D$

? From Exercise Sheet 2, item 4: for $F = AB + A'C + BD$, find $\partial F / \partial D$ in $A, B, C$.

**Logic:** A, B, C minimal sop
**Answer:** A'BC'

**Explain:** Substitute $D = 0$ and $D = 1$, then find where the two results differ.

1. $D = 0$: $F = AB + A'C$.
2. $D = 1$: $F = AB + A'C + B$.
3. The second has the extra term $B$. It makes a difference only when $B = 1$ and $AB + A'C = 0$.
4. With $B = 1$, $AB + A'C = A + A'C = A + C$. That is $0$ only when $A = 0$, $C = 0$.

So $\partial F / \partial D = A'BC'$: $D$ matters only on that one pattern.

---

## Check: Reading a Derivative

? For $F = AB + A'C + BD$, $\partial F / \partial D = A'BC'$. What does this tell you?

1. $F$ never depends on $D$.
2. $F$ depends on $D$ only when $A = 0$, $B = 1$, $C = 0$.
3. $F = 1$ only when $A = 0$, $B = 1$, $C = 0$.
4. $F$ depends on $D$ whenever $B = 1$.
5. $D$ can be removed from $F$.

**Correct:** 2

**Explain:** The derivative is $1$ exactly where flipping $D$ flips $F$.

1. $A'BC' = 1$ only for $A = 0$, $B = 1$, $C = 0$.
2. There, $F = 0 + 0 + 1 \cdot D = D$. So $F$ follows $D$.
3. For any other values, $AB$ or $A'C$ (or $B = 0$) already fixes $F$, so $D$ has no effect.

So option 2 is right. Option 3 confuses the derivative with $F$ itself. Options 1 and 5 are wrong because the derivative is not $0$: $D$ matters on one pattern, so it can't be removed.

---

## Item 5: Multi-Output With MSI Blocks

Item 5 asks for three functions of $A, B, C, D$ using **only** encoders, decoders, multiplexers or demultiplexers:

$$F_1 = \sum m(1, 3, 4, 7, 9, 11, 12, 15),\quad F_2 = \sum m(0, 2, 5, 7, 8, 10, 13, 15),\quad F_3 = \sum m(2, 3, 6, 7, 12, 13, 14, 15).$$

Two designs from Lecture 7:

- **One 4×16 decoder + three OR gates.** Each OR gate takes the 8 decoder outputs of its function's minterms (Lec 7 p.11). One decoder serves all three outputs, but the OR gates are not MSI blocks.
- **Three 8:1 multiplexers**, one per output, with $A, B, C$ on the selects and $D$ (or $0$, $1$, $D'$) on the data lines (Lec 7 pp.45–48). Nothing else is needed, so this meets "only MSI blocks".

---

## Check: Item 5, $F_1$ on a Mux

? From Exercise Sheet 2, item 5: give the data inputs of an 8:1 mux implementing $F_1 = \sum m(1, 3, 4, 7, 9, 11, 12, 15)$, with $A, B, C$ on the selects.

**Choose:**
| $ABC$ | 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 |
|---|---|---|---|---|---|---|---|---|
| input | [[0 / 1 / $D$ {correct} / $D'$]] | [[0 / 1 / $D$ {correct} / $D'$]] | [[0 / 1 / $D$ / $D'$ {correct}]] | [[0 / 1 / $D$ {correct} / $D'$]] | [[0 / 1 / $D$ {correct} / $D'$]] | [[0 / 1 / $D$ {correct} / $D'$]] | [[0 / 1 / $D$ / $D'$ {correct}]] | [[0 / 1 / $D$ {correct} / $D'$]] |

**Explain:** Select value $k$ covers the pair $m_{2k}$ ($D = 0$) and $m_{2k+1}$ ($D = 1$). Check which members are minterms.

1. $(0, 1)$: only $1$. Input $D$.
2. $(2, 3)$: only $3$. Input $D$.
3. $(4, 5)$: only $4$. Input $D'$.
4. $(6, 7)$: only $7$. Input $D$.
5. $(8, 9)$: only $9$. Input $D$.
6. $(10, 11)$: only $11$. Input $D$.
7. $(12, 13)$: only $12$. Input $D'$.
8. $(14, 15)$: only $15$. Input $D$.

So the inputs are $D, D, D', D, D, D, D', D$.

---

## Check: Item 5, $F_2$

? From Exercise Sheet 2, item 5: give the data inputs of the 8:1 mux for $F_2 = \sum m(0, 2, 5, 7, 8, 10, 13, 15)$, with $A, B, C$ on the selects.

**Choose:**
| $ABC$ | 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 |
|---|---|---|---|---|---|---|---|---|
| input | [[0 / 1 / $D$ / $D'$ {correct}]] | [[0 / 1 / $D$ / $D'$ {correct}]] | [[0 / 1 / $D$ {correct} / $D'$]] | [[0 / 1 / $D$ {correct} / $D'$]] | [[0 / 1 / $D$ / $D'$ {correct}]] | [[0 / 1 / $D$ / $D'$ {correct}]] | [[0 / 1 / $D$ {correct} / $D'$]] | [[0 / 1 / $D$ {correct} / $D'$]] |

**Explain:** Check each pair $(m_{2k}, m_{2k+1})$. A pattern appears quickly.

1. $(0, 1)$, $(2, 3)$: only the even ones, $0$ and $2$. Inputs $D'$, $D'$.
2. $(4, 5)$, $(6, 7)$: only the odd ones, $5$ and $7$. Inputs $D$, $D$.
3. $(8, 9)$, $(10, 11)$: only the even ones, $8$ and $10$. Inputs $D'$, $D'$.
4. $(12, 13)$, $(14, 15)$: only the odd ones, $13$ and $15$. Inputs $D$, $D$.

So the inputs are $D', D', D, D, D', D', D, D$. The input is $D'$ when $B = 0$ and $D$ when $B = 1$, so $F_2 = B'D' + BD$.

---

## Check: Item 5, $F_3$

? From Exercise Sheet 2, item 5: give the data inputs of the 8:1 mux for $F_3 = \sum m(2, 3, 6, 7, 12, 13, 14, 15)$, with $A, B, C$ on the selects.

**Choose:**
| $ABC$ | 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 |
|---|---|---|---|---|---|---|---|---|
| input | [[0 {correct} / 1 / $D$ / $D'$]] | [[0 / 1 {correct} / $D$ / $D'$]] | [[0 {correct} / 1 / $D$ / $D'$]] | [[0 / 1 {correct} / $D$ / $D'$]] | [[0 {correct} / 1 / $D$ / $D'$]] | [[0 {correct} / 1 / $D$ / $D'$]] | [[0 / 1 {correct} / $D$ / $D'$]] | [[0 / 1 {correct} / $D$ / $D'$]] |

**Explain:** Check each pair $(m_{2k}, m_{2k+1})$. Here every pair is all in or all out.

1. $(2, 3)$, $(6, 7)$, $(12, 13)$, $(14, 15)$: both members are minterms. Input $1$.
2. $(0, 1)$, $(4, 5)$, $(8, 9)$, $(10, 11)$: neither member is. Input $0$.

So the inputs are $0, 1, 0, 1, 0, 0, 1, 1$. No input uses $D$, so $F_3$ does not depend on $D$ at all.

---

## Check: Item 5, Simplest Forms

? From Exercise Sheet 2, item 5: $F_3 = \sum m(2, 3, 6, 7, 12, 13, 14, 15)$. Type its minimal SOP.

**Logic:** A, B, C, D minimal sop
**Answer:** A'C + AB

**Explain:** Loop two groups of 4.

1. $m_2, m_3, m_6, m_7$: columns $AB = 00, 01$, rows $CD = 11, 10$. Fixed: $A = 0$, $C = 1$. Term: $A'C$.
2. $m_{12}, m_{13}, m_{14}, m_{15}$: the column $AB = 11$. Term: $AB$.

So $F_3 = A'C + AB$. It is the same function as $F_1 \equiv F_2$ of item 2, with $D$ unused.

![Map with AB across the top: the block m2 m3 m6 m7 as A'C and the column AB = 11 as AB](https://posh-nightingale-269.convex.site/dojo/figures/d3bf1b6cd3fb9f7e.svg)

---

## Worked Example: Item 6, The Arithmetic Control Unit

? From Exercise Sheet 2, item 6: two 10-to-4 encoders turn one-hot digit keys into BCD digits $A$ and $B$. A 2-bit code $OP$ selects $R = A + B$ (00), $A - B$ (01), $A + 1$ (10) or $A - 1$ (11). Design it.

**Step:** **(a) The encoders.** Each 10-to-4 encoder takes one-hot inputs $D_0$ to $D_9$ and outputs the BCD code $b_3b_2b_1b_0$ of the high input. Like the octal encoder (Lec 7 p.16), each bit ORs the inputs whose number has that bit set: $b_3 = D_8 + D_9$, $b_2 = D_4 + D_5 + D_6 + D_7$, $b_1 = D_2 + D_3 + D_6 + D_7$, $b_0 = D_1 + D_3 + D_5 + D_7 + D_9$.

**Step:** **(b) Addition and increment.** A 4-bit parallel adder (Lec 6 p.17) gives $A + B$ with $C_1 = 0$. The same adder gives $A + 1$ with second operand $0000$ and $C_1 = 1$. The result needs 5 bits ($9 + 9 = 18$).

**Step:** **(b) Subtraction and decrement.** In 2s complement, $A - B = A + B' + 1$: complement each bit of $B$ (XOR or inverters) and set $C_1 = 1$. And $A - 1 = A + 1111$ with $C_1 = 0$, since $1111$ is $-1$ in 4-bit 2s complement.

**Step:** **(c) Select with muxes.** Build the four results, then one 4:1 mux per result bit, with $OP_1OP_0$ on the selects and the four results on $I_0$ to $I_3$ (Lec 7 p.20).

**Step:** **A cheaper version.** All four operations are "$A + Y + C_1$". So use **one** adder: feed it $Y$ from a 4:1 mux per bit with inputs $B_i$, $B_i'$, $0$, $1$, and set $C_1 = OP_1 \oplus OP_0$ ($0, 1, 1, 0$ for the four codes).

**Answer:** Encoders: OR gates as above. Datapath: one 4-bit adder computing $A + Y + C_1$, with $Y \in \{B, B', 0000, 1111\}$ chosen by 4:1 muxes on $OP$, and $C_1 = OP_1 \oplus OP_0$.

---

## Check: Item 6, The Encoder

? From Exercise Sheet 2, item 6a: in the 10-to-4 BCD encoder, bit $b_0$ is an OR of which one-hot inputs? Give the five subscripts.

**Input:** $D$
**Answer:** 1
**Input:** $D$
**Answer:** 3
**Input:** $D$
**Answer:** 5
**Input:** $D$
**Answer:** 7
**Input:** $D$
**Answer:** 9
**Order:** any

**Explain:** $b_0$ is the last bit of the BCD code. OR the inputs whose digit has last bit $1$.

1. The digits $0$–$9$ in BCD: $0000, 0001, \ldots, 1001$.
2. The last bit is $1$ for the odd digits: $1, 3, 5, 7, 9$.

So $b_0 = D_1 + D_3 + D_5 + D_7 + D_9$.

---

## Check: Item 6, The Carry In

? In the one-adder design, $R = A + Y + C_1$. Give $C_1$ for each operation.

**Choose:**
| $OP$ | operation | $C_1$ |
|---|---|---|
| 00 | $A + B$ | [[0 {correct} / 1]] |
| 01 | $A - B = A + B' + 1$ | [[0 / 1 {correct}]] |
| 10 | $A + 1 = A + 0000 + 1$ | [[0 / 1 {correct}]] |
| 11 | $A - 1 = A + 1111$ | [[0 {correct} / 1]] |

**Explain:** Read the "$+1$" off each operation's formula.

1. $OP = 00$: $A + B$ has no extra $1$. $C_1 = 0$.
2. $OP = 01$: $A - B = A + B' + 1$. The $+1$ finishes the 2s complement of $B$. $C_1 = 1$.
3. $OP = 10$: $A + 1 = A + 0000 + 1$. $C_1 = 1$.
4. $OP = 11$: $A - 1 = A + 1111$, since $1111 = -1$. No extra $1$. $C_1 = 0$.

So $C_1 = 0, 1, 1, 0$, which is $OP_1 \oplus OP_0$.

---

## Wrap-Up

| Item | Result |
|---|---|
| 1 | $AB + AD + BD$ ($C$ drops out) |
| 2 | $F_1 \equiv F_2 = AB + A'C = (A + C)(A' + B)$; 5 gates each as given |
| 3 | $F = A'B' + BC'$, $F' = AB' + BC$; NAND-NAND or NOR-NOR, 6 gates |
| 4 | $\partial_A F = B'C + BC'D'$, $\partial_B F = A + C'D$, $\partial_C F = A'B' + A'D'$, $\partial_D F = A'BC'$ |
| 5 | three 8:1 muxes on $A, B, C$ with data $0$, $1$, $D$, $D'$ |
| 6 | OR-gate BCD encoders; one adder $A + Y + C_1$, $Y$ by 4:1 muxes, $C_1 = OP_1 \oplus OP_0$ |

Next up: the **Midterm** practice set, both 2023 papers.

---

## Check: Final

? For $F = AB + C$, find $\partial F / \partial C$ as a minimal SOP in $A, B$.

**Logic:** A, B minimal sop
**Answer:** A' + B'

**Explain:** Substitute $C = 0$ and $C = 1$, then XOR the results.

1. $C = 0$: $F = AB$.
2. $C = 1$: $F = AB + 1 = 1$.
3. XOR: $AB \oplus 1 = (AB)'$.
4. De Morgan: $(AB)' = A' + B'$.

So $\partial F / \partial C = A' + B'$. In words: $C$ matters unless $AB = 1$ already forces $F = 1$.
