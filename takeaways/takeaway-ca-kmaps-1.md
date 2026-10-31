## Welcome

Simplifying with Boolean laws works, but you have to spot the right law at each step. A **Karnaugh map** (K-map) turns simplification into a picture: you draw the function as a grid and loop neighbouring 1s. This lesson follows Lecture 5, pages 11–28.

This is Part 1 of a two-part series. It assumes the minterms and SOP forms from Boolean Algebra, Part 2.

You will learn to:

- draw 2-, 3- and 4-variable K-maps with their rows and columns in **Gray order**,
- find every cell's **neighbours**, including the ones across the edges (**wrap-around**),
- fill a K-map from a minterm list or straight from an SOP expression,
- loop valid groups of 1, 2, 4 or 8 cells and read off each group's product term,
- turn a K-map into a short SOP expression.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| Karnaugh map (K-map) | bìa Karnaugh |
| cell, square | ô |
| adjacent, neighbour | kề nhau, ô kề |
| wrap-around | kề vòng (qua mép) |
| group, loop | nhóm, vòng gom |
| Gray code | mã Gray |

---

## The Big Picture

1. A K-map has **one cell per minterm**: 4 cells for 2 variables, 8 for 3, 16 for 4.
2. The row and column labels run in **Gray order** (00, 01, 11, 10), so cells next to each other differ in **exactly one** variable.
3. The map **wraps around**: the left edge touches the right edge, and the top touches the bottom.
4. A **group** is a rectangle of $1$, $2$, $4$, $8$ or $16$ cells holding 1s. A group of $2^k$ cells drops $k$ variables.
5. Read a group's term from the variables that **stay the same** across it. The SOP is the OR of the group terms.

---

## Why a Map?

The aim (Lec 5 p.11) is a **minimal SOP**: the fewest product terms, and then the fewest literals.

A K-map is a tidy **Venn diagram** (p.12). Each minterm gets its own region, and a set of minterms is a function. Combining two minterms that differ in one variable removes that variable:

$$ab + ab' = a(b + b') = a.$$

This uses the complement law $A + A' = 1$, which the slides call the **unifying theorem** (p.20). The trick of the K-map is to place such pairs **next to each other**, so you can see them at once.

Its limit is size. Maps work well up to 4 variables (5 or 6 at a push), so beyond that you need other methods.

---

## The 2-Variable Map

With variables $a$ and $b$ there are 4 minterms, so the map is $2 \times 2$ (Lec 5 p.13). $a$ labels the rows and $b$ labels the columns:

| a \ b | 0 | 1 |
|---|---|---|
| **0** | $m_0 = a'b'$ | $m_1 = a'b$ |
| **1** | $m_2 = ab'$ | $m_3 = ab$ |

To **fill** the map of a function, write $1$ in each cell that is a minterm of the function and $0$ in the others (p.14).

**Example (p.14).** For the half adder, the carry $C = ab$ is $1$ in $m_3$ only, the bottom-right cell.

Two cells side by side (in one row or one column) differ in exactly one variable. That is why they can be combined.

---

## Check: Fill a 2-Variable Map

? From Lec 5 p.14: fill in the K-map of the half adder's sum $S = ab' + a'b$.

**KMap:** a, b
**Answer:** ab' + a'b

**Explain:** Each term has both variables, so each term is one cell.

1. $ab'$ is $a = 1$, $b = 0$: bottom row, left column. That is $m_2$.
2. $a'b$ is $a = 0$, $b = 1$: top row, right column. That is $m_1$.
3. Put 1s in those two cells and 0s in the other two.

So $S = \sum m(1, 2)$: the 1s sit on a diagonal. Diagonal cells differ in two variables, so they can't be grouped. $S = ab' + a'b$ is already minimal; it is $a \oplus b$.

---

## The 3-Variable Map

Three variables give 8 minterms, so the map is $2 \times 4$ (Lec 5 p.15). $a$ labels the rows; the pair $bc$ labels the columns:

| a \ bc | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **0** | $m_0$ | $m_1$ | $m_3$ | $m_2$ |
| **1** | $m_4$ | $m_5$ | $m_7$ | $m_6$ |

The columns run $00, 01, 11, 10$, not $00, 01, 10, 11$. This is the **Gray code** order: each label differs from the next in one bit. So the minterms in each row read $0, 1, 3, 2$, not $0, 1, 2, 3$.

To place a minterm, write its number in binary as $abc$. The first bit picks the row and the last two bits pick the column. For example, $m_6 = 110$ sits in row $a = 1$, column $bc = 10$: the last cell of the bottom row.

---

## Check: Where Is the Minterm?

? In the 3-variable map above (rows $a$, columns $bc$ in the order $00, 01, 11, 10$), which minterm sits in the **third** column of the **top** row?

1. $m_2$
2. $m_6$
3. $m_3$
4. $m_7$
5. $m_1$

**Correct:** 3

**Explain:** Read the row label and the column label, then join them into $abc$.

1. The top row is $a = 0$.
2. The columns run $00, 01, 11, 10$, so the third column is $bc = 11$.
3. Join them: $abc = 011 = 3$.

So the cell is $m_3$, option 3. Option 1, $m_2$, comes from counting the columns as $00, 01, 10, 11$. That is binary order, not Gray order.

---

## Wrap-Around

The map **wraps around** (Lec 5 p.16). Its left and right edges count as touching, as if the map were rolled into a tube.

- $m_0 = a'b'c'$ is next to $m_2 = a'bc'$: they differ only in $b$.
- $m_4 = ab'c'$ is next to $m_6 = abc'$.

![3-variable map with 1s at m0 and m2, one loop leaving the left edge and coming back on the right: a'c'](https://posh-nightingale-269.convex.site/dojo/figures/b8e2b7b365c0276f.svg)

So in an $n$-variable map **every cell has $n$ neighbours**: one for each variable you can flip. In a 3-variable map, $m_0$ has the neighbours $m_1$, $m_2$ and $m_4$.

A quick way to list the neighbours of $m_i$: flip each bit of $i$ in turn. For $m_0 = 000$, flipping gives $100 = 4$, $010 = 2$ and $001 = 1$.

---

## Check: Find the Neighbours

? In a 3-variable map ($a, b, c$), which cells are the neighbours of $m_5$?

1. $m_4$, $m_6$, $m_7$
2. $m_1$, $m_4$, $m_7$
3. $m_1$, $m_3$, $m_7$
4. $m_4$ and $m_7$ only
5. $m_1$, $m_4$, $m_6$

**Correct:** 2

**Explain:** Write $m_5$ in binary and flip one bit at a time.

1. $m_5 = 101$.
2. Flip $a$: $001 = 1$.
3. Flip $b$: $111 = 7$.
4. Flip $c$: $100 = 4$.

So the neighbours are $m_1$, $m_4$, $m_7$, option 2. On the map, $m_4$ and $m_7$ sit beside $m_5$ in its row, and $m_1$ sits above it. $m_6 = 110$ differs from $101$ in two bits, so it isn't a neighbour (options 1 and 5).

---

## Check: Read a Map

? From Lec 5 p.17: a 3-variable map has the top row ($a = 0$) reading $1, 0, 0, 1$ and the bottom row ($a = 1$) reading $0, 1, 0, 0$, with the columns $bc = 00, 01, 11, 10$. What is $F$ as a sum of minterms?

1. $F = \sum m(0, 3, 5)$
2. $F = \sum m(0, 1, 5)$
3. $F = \sum m(0, 2, 6)$
4. $F = \sum m(0, 2, 5)$
5. $F = \sum m(1, 3, 4, 6, 7)$

**Correct:** 4

**Explain:** For each 1, join its row label and column label into $abc$.

1. Top row ($a = 0$), column $00$: $abc = 000 = 0$.
2. Top row, column $10$ (the last one): $abc = 010 = 2$.
3. Bottom row ($a = 1$), column $01$: $abc = 101 = 5$.

So $F = \sum m(0, 2, 5)$, option 4. Option 1 reads the last column as $11$ (binary order). Option 5 lists the 0s instead of the 1s.

---

## Check: Plot an Expression

? From Lec 5 p.17: fill in the K-map of $A(x, y, z) = xy + yz' + x'y'z$.

**KMap:** x, y, z
**Answer:** xy + yz' + x'y'z

**Explain:** Plot each term: fix its literals and let the missing variable take both values.

1. $xy$ fixes $x = 1$, $y = 1$; $z$ is free. Cells $110, 111$: $m_6, m_7$.
2. $yz'$ fixes $y = 1$, $z = 0$; $x$ is free. Cells $010, 110$: $m_2, m_6$.
3. $x'y'z$ has all three variables, so it is one cell: $001 = m_1$.
4. $m_6$ appears twice. It is still just one 1.

So $A = \sum m(1, 2, 6, 7)$.

---

## The 4-Variable Map

Four variables give a $4 \times 4$ map of 16 cells (Lec 5 pp.18–19). Lec 5's template puts $wx$ on the rows and $yz$ on the columns, both in Gray order:

| wx \ yz | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **00** | $m_0$ | $m_1$ | $m_3$ | $m_2$ |
| **01** | $m_4$ | $m_5$ | $m_7$ | $m_6$ |
| **11** | $m_{12}$ | $m_{13}$ | $m_{15}$ | $m_{14}$ |
| **10** | $m_8$ | $m_9$ | $m_{11}$ | $m_{10}$ |

Now there are **two** wrap-arounds: left with right, and top with bottom. Every cell has **4** neighbours. For example, $m_0$ has the neighbours $m_1$, $m_2$ (wrap), $m_4$ and $m_8$ (wrap).

Both the rows and the columns run $00, 01, 11, 10$. So the third row is $wx = 11$ ($m_{12}$ to $m_{15}$) and the last row is $wx = 10$ ($m_8$ to $m_{11}$).

---

## Check: Four Neighbours

? In the 4-variable map ($w, x, y, z$), which cells are the neighbours of $m_{13}$?

1. $m_5$, $m_9$, $m_{12}$, $m_{15}$
2. $m_{12}$, $m_{14}$, $m_9$, $m_5$
3. $m_{12}$, $m_{15}$, $m_{14}$, $m_9$
4. $m_5$, $m_{12}$, $m_{15}$
5. $m_1$, $m_9$, $m_{12}$, $m_{15}$

**Correct:** 1

**Explain:** Write $m_{13}$ in binary and flip one bit at a time.

1. $m_{13} = 1101$.
2. Flip $w$: $0101 = 5$.
3. Flip $x$: $1001 = 9$.
4. Flip $y$: $1111 = 15$.
5. Flip $z$: $1100 = 12$.

So the neighbours are $m_5$, $m_9$, $m_{12}$, $m_{15}$, option 1. On the map, $m_{12}$ and $m_{15}$ sit beside $m_{13}$ in row $11$. $m_5$ sits above it (row $01$) and $m_9$ below it (row $10$). $m_{14} = 1110$ differs in two bits, so options 2 and 3 are wrong.

---

## Watch the Layout

The worked examples in Lec 5 (pp.28–46) use the variables $A, B, C, D$ and **swap the axes**: $AB$ labels the **columns** and $CD$ labels the **rows**.

| CD \ AB | 00 | 01 | 11 | 10 |
|---|---|---|---|---|
| **00** | $m_0$ | $m_4$ | $m_{12}$ | $m_8$ |
| **01** | $m_1$ | $m_5$ | $m_{13}$ | $m_9$ |
| **11** | $m_3$ | $m_7$ | $m_{15}$ | $m_{11}$ |
| **10** | $m_2$ | $m_6$ | $m_{14}$ | $m_{10}$ |

This map is the template **turned on its side**: the minterm numbers move, but neighbours stay neighbours, so every answer comes out the same.

Before you read or fill a map, check which pair labels the columns. The first variable $A$ is always the most significant bit: the cell in column $AB = 01$ and row $CD = 10$ is $ABCD = 0110 = 6$.

In this course's K-map questions, $A, B, C, D$ maps use the **examples' layout** ($AB$ across the top), and $w, x, y, z$ maps use the template ($wx$ down the side).

---

## Check: Place the Minterm

? In the examples' layout ($AB$ across the top, $CD$ down the side), where is $m_{11}$?

1. column $AB = 11$, row $CD = 10$
2. column $AB = 10$, row $CD = 11$
3. column $AB = 11$, row $CD = 01$
4. column $AB = 01$, row $CD = 11$
5. column $AB = 10$, row $CD = 10$

**Correct:** 2

**Explain:** Write the number in binary, then split it into $AB$ and $CD$.

1. $11 = 8 + 2 + 1 = (1011)_2$.
2. The first two bits are $AB = 10$. In this layout $AB$ picks the column: the last column.
3. The last two bits are $CD = 11$. $CD$ picks the row: the third row.

So $m_{11}$ is in column $AB = 10$, row $CD = 11$, option 2. Option 1 swaps the two pairs. That is the usual slip when the axes are turned.

---

## Filling From an SOP

A minterm list fills the map directly. An SOP expression can fill it too, without expanding (Lec 5 p.27):

- A product term with **all** variables is one cell.
- A term **missing** one variable covers 2 cells; missing two, 4 cells; missing three, 8 cells.
- The cells are those where the term's literals hold. **Fix** the literals and let the missing variables take every value.

**Example (Lec 5 p.22).** $F(w, x, y, z) = w'xy'z' + w'xy'z + wx'yz' + wx'yz + wxyz' + wxyz$. Each term has all four variables, so each is one cell: $0100 = 4$, $0101 = 5$, $1010 = 10$, $1011 = 11$, $1110 = 14$, $1111 = 15$. So

$$F = \sum m(4, 5, 10, 11, 14, 15).$$

If an expression is not yet an SOP (it has brackets or bars over groups), expand it into an SOP first.

---

## Check: Fill the Map

? From Lec 5 p.22: fill in the K-map of $F(w, x, y, z) = \sum m(4, 5, 10, 11, 14, 15)$. The map uses the template layout ($wx$ down the side).

**KMap:** w, x, y, z rows=wx cols=yz
**Answer:** m(4, 5, 10, 11, 14, 15)

**Explain:** Write each number as $wxyz$. The first two bits pick the row, the last two the column.

1. $4 = 01\,00$ and $5 = 01\,01$: row $wx = 01$, columns $00$ and $01$.
2. $14 = 11\,10$ and $15 = 11\,11$: row $wx = 11$, columns $10$ and $11$.
3. $10 = 10\,10$ and $11 = 10\,11$: row $wx = 10$, columns $10$ and $11$.

So the 1s form a pair in row $01$ and a $2 \times 2$ block in the bottom right.

---

## Check: Fill From Terms

? Fill in the K-map of $G(A, B, C, D) = B'D' + ACD$. The map uses the examples' layout ($AB$ across the top).

**KMap:** A, B, C, D
**Answer:** B'D' + ACD

**Explain:** Plot each term: fix its literals and let the missing variables take every value.

1. $B'D'$ fixes $B = 0$, $D = 0$. $A$ and $C$ are free: $0000, 0010, 1000, 1010$.
2. Those are $m_0, m_2, m_8, m_{10}$: the **four corners** of the map.
3. $ACD$ fixes $A = 1$, $C = 1$, $D = 1$. $B$ is free: $1011, 1111$.
4. Those are $m_{11}, m_{15}$: row $CD = 11$, columns $AB = 10$ and $11$.

So $G = \sum m(0, 2, 8, 10, 11, 15)$.

---

## Grouping Rules

Each **group** of neighbouring 1s is one product term of $F$ (Lec 5 pp.20–21):

1. A group is a **rectangle** of $1$, $2$, $4$, $8$ or $16$ cells (a power of two). Rectangles may wrap around the edges.
2. A group holds only 1s.
3. Groups **may overlap**: a 1 can sit in several groups.
4. Make each group **as big as possible**. A bigger group has fewer literals.
5. Use **as few groups as possible** to cover every 1. Fewer groups means fewer product terms.

A group of $2^k$ cells removes $k$ variables (p.25). In a 4-variable map:

| cells | literals | examples |
|---|---|---|
| 1 | 4 | $wxyz$, $w'xy'z$ |
| 2 | 3 | $wxy$, $wy'z'$ |
| 4 | 2 | $wx$, $x'y$ |
| 8 | 1 | $w$, $y'$, $z$ |
| 16 | 0 | the constant $1$ |

---

## Check: Group Size

? In a 3-variable map, a group of **4** cells gives a product term with how many literals?

1. $4$
2. $3$
3. $2$
4. $0$
5. $1$

**Correct:** 5

**Explain:** A group of $2^k$ cells removes $k$ variables.

1. $4 = 2^2$, so $k = 2$.
2. The map has 3 variables. Removing 2 leaves $3 - 2 = 1$.

So the term has 1 literal, option 5. For example, the whole bottom row of a 3-variable map ($m_4, m_5, m_7, m_6$) is the term $a$. Option 1 confuses the number of cells with the number of literals.

---

## Reading a Group

A group's term keeps the variables that **stay the same** across all its cells. A variable that is $1$ throughout appears plain, a variable that is $0$ throughout appears primed, and a variable that changes drops out (Lec 5 pp.23–24).

**Example (p.23).** For $F = \sum m(4, 5, 10, 11, 14, 15)$:

- **Group A** is $\{m_4, m_5\}$ $= \{0100, 0101\}$. $w = 0$, $x = 1$, $y = 0$ stay fixed; $z$ changes. So A $= w'xy'$.
- **Group B** is the block $\{m_{10}, m_{11}, m_{14}, m_{15}\}$ $= \{1010, 1011, 1110, 1111\}$. $w = 1$ and $y = 1$ stay fixed; $x$ and $z$ change. So B $= wy$.

![Map with wx down the side: a pair m4 m5 looped as w'xy' and a block m10 m11 m14 m15 looped as wy](https://posh-nightingale-269.convex.site/dojo/figures/60ed007ae4a4995a.svg)

The algebra agrees: $w'xy'z' + w'xy'z = w'xy'(z' + z) = w'xy'$. So

$$F(w, x, y, z) = w'xy' + wy.$$

Six minterms with 24 literals became 5 literals.

---

## Check: Name the Group

? In a 4-variable map ($w, x, y, z$), a group holds the cells $m_2$, $m_3$, $m_6$, $m_7$. Which product term is it?

1. $w'y$
2. $w'x'y$
3. $wy'$
4. $x'y$
5. $w'z$

**Correct:** 1

**Explain:** Write the cells in binary and keep only the bits that never change.

1. $m_2, m_3, m_6, m_7 = 0010, 0011, 0110, 0111$.
2. $w = 0$ in all four, so keep $w'$.
3. $y = 1$ in all four, so keep $y$.
4. $x$ and $z$ each take both values, so they drop out.

So the term is $w'y$, option 1: 4 cells, 2 literals. Option 2 keeps $x'$, but $x$ changes between $m_3$ and $m_7$.

---

## Valid and Invalid Groups

Lec 5 p.26 shows which loops are allowed.

**Valid**:

- the **four corners** together: they are neighbours through both wrap-arounds;
- a pair split across the **top and bottom** edges, or across the **left and right** edges;
- two groups of 4 that **overlap** in the middle.

**Invalid**:

- an **L-shape** such as three cells down a column plus two along a row: it is not a rectangle;
- **diagonal** cells: they differ in two variables;
- a group of **6** or of **3** cells: the size is not a power of two;
- a **zig-zag** of two pairs offset by one column.

**Example.** In the template map ($w, x, y, z$), the corners are $m_0, m_2, m_8, m_{10}$ $= 0000, 0010, 1000, 1010$. Only $x = 0$ and $z = 0$ stay fixed, so the corner group is $x'z'$.

![Map with 1s in the four corners, looped as one group through both edges: x'z'](https://posh-nightingale-269.convex.site/dojo/figures/27ec47f14adf17d6.svg)

---

## Check: Valid or Not?

? From Lec 5 p.26: in a 4-variable map, decide whether each loop is a valid group.

**Choose:**
| loop | valid? |
|---|---|
| the four corner cells | [[valid {correct} / invalid]] |
| $m_0$ and $m_5$ (diagonal) | [[valid / invalid {correct}]] |
| the six cells of two rows by three columns | [[valid / invalid {correct}]] |
| $m_0$ and $m_8$ (top and bottom of the first column) | [[valid {correct} / invalid]] |
| the whole first column | [[valid {correct} / invalid]] |

**Explain:** A valid group is a rectangle (wrap-around allowed) whose size is a power of two.

1. Four corners: one $2 \times 2$ rectangle through both wrap-arounds. **Valid.**
2. $m_0 = 0000$ and $m_5 = 0101$ differ in two bits, so they aren't neighbours. **Invalid.**
3. Six cells: 6 is not a power of two. **Invalid.**
4. $m_0$ and $m_8$ meet through the top-bottom wrap. **Valid.**
5. A whole column: a $4 \times 1$ rectangle of 4 cells. **Valid.**

---

## Your First Grouping

? From Lec 5 pp.22–24: loop the 1s of $F(w, x, y, z) = \sum m(4, 5, 10, 11, 14, 15)$ to get a minimal SOP. Tap cells to build each loop.

**KMap:** w, x, y, z rows=wx cols=yz group
**Answer:** m(4, 5, 10, 11, 14, 15)

**Explain:** Loop the biggest rectangles first, then read each loop's term.

1. The block $m_{10}, m_{11}, m_{14}, m_{15}$ in the bottom right is a group of 4.
2. Its fixed bits: $w = 1$, $y = 1$. Term: $wy$.
3. $m_4, m_5$ in row $01$ can't join a group of 4 (the cells above and below them are 0). Loop them as a pair.
4. Its fixed bits: $w = 0$, $x = 1$, $y = 0$. Term: $w'xy'$.

So $F = w'xy' + wy$: every 1 is covered by two loops.

---

## Worked Example: From Expression to Map

? From Lec 5 p.28: simplify $F(A, B, C, D) = A(C + D)'(B' + D') + C(B + C' + A'D)$.

**Step:** **Remove the bar.** By DeMorgan, $(C + D)' = C'D'$. So the first part is $AC'D'(B' + D') = AB'C'D' + AC'D'$, because $D'D' = D'$.

**Step:** **Expand the second part.** $C(B + C' + A'D) = BC + CC' + A'CD = BC + A'CD$, because $CC' = 0$. So $F = AB'C'D' + AC'D' + BC + A'CD$.

**Step:** **Plot each term** (the examples' layout, $AB$ across the top). $AC'D'$ is $1\text{-}00$: $m_8, m_{12}$. $AB'C'D'$ is $m_8$ again. $BC$ is $\text{-}11\text{-}$: $m_6, m_7, m_{14}, m_{15}$. $A'CD$ is $0\text{-}11$: $m_3, m_7$. So $F = \sum m(3, 6, 7, 8, 12, 14, 15)$.

**Step:** **Group.** $BC$ is a $2 \times 2$ block ($m_6, m_7, m_{14}, m_{15}$). $m_3$ pairs with $m_7$ to give $A'CD$. $m_8$ pairs with $m_{12}$ in row $CD = 00$ to give $AC'D'$.

![Map with AB across the top: the block BC, the pair m3 m7 as A'CD and the pair m8 m12 as AC'D'](https://posh-nightingale-269.convex.site/dojo/figures/b47565ae5db137aa.svg)

**Step:** **Check.** Every 1 is in a loop, and none of the three loops can grow: $m_3$ has no other 1 neighbour besides $m_7$, and $m_8$ none besides $m_{12}$.

**Answer:** $F = BC + A'CD + AC'D'$

---

## Check: Fill It In

? From Lec 5 p.28: fill in the K-map of $F(A, B, C, D) = A(C + D)'(B' + D') + C(B + C' + A'D)$. ($AB$ across the top.)

**KMap:** A, B, C, D
**Answer:** m(3, 6, 7, 8, 12, 14, 15)

**Explain:** Expand into an SOP first (see the worked example), then plot each term.

1. Expanded: $F = AB'C'D' + AC'D' + BC + A'CD$.
2. $AB'C'D'$ is one cell: $1000 = m_8$.
3. $AC'D'$ fixes $A = 1$, $C = 0$, $D = 0$: $m_8, m_{12}$.
4. $BC$ fixes $B = 1$, $C = 1$: $m_6, m_7, m_{14}, m_{15}$.
5. $A'CD$ fixes $A = 0$, $C = 1$, $D = 1$: $m_3, m_7$.

So $F = \sum m(3, 6, 7, 8, 12, 14, 15)$. Repeated cells ($m_7$, $m_8$) are just one 1.

---

## Check: Loop It

? From Lec 5 p.28: loop the 1s of $F(A, B, C, D) = \sum m(3, 6, 7, 8, 12, 14, 15)$ for a minimal SOP.

**KMap:** A, B, C, D group
**Answer:** m(3, 6, 7, 8, 12, 14, 15)

**Explain:** Loop the group of 4 first, then pair up the 1s that are left.

1. $m_6, m_7, m_{14}, m_{15}$ form a $2 \times 2$ block. Fixed: $B = 1$, $C = 1$. Term: $BC$.
2. $m_3$ (row $CD = 11$, column $00$) has one 1 neighbour, $m_7$. Pair them. Fixed: $A = 0$, $C = 1$, $D = 1$. Term: $A'CD$.
3. $m_8$ (row $CD = 00$, column $10$) has one 1 neighbour, $m_{12}$. Pair them. Fixed: $A = 1$, $C = 0$, $D = 0$. Term: $AC'D'$.

So $F = BC + A'CD + AC'D'$.

---

## Last Questions: K-Maps

The next cards mix everything from this lesson: placing minterms, filling maps and grouping. Some loop across the edges.

---

## Check: Last Questions

? Loop the 1s of $F(a, b, c) = \sum m(0, 2, 4, 5, 6)$ for a minimal SOP.

**KMap:** a, b, c group
**Answer:** m(0, 2, 4, 5, 6)

**Explain:** Look for a group that wraps around the left and right edges.

1. $m_0, m_4$ fill the first column; $m_2, m_6$ fill the last column.
2. The first and last columns are neighbours (wrap-around). So the four cells form one group of 4.
3. Fixed in $000, 010, 100, 110$: only $c = 0$. Term: $c'$.
4. $m_5 = 101$ is left. Its neighbour $m_4$ is a 1, so loop the pair $m_4, m_5$.
5. Fixed in $100, 101$: $a = 1$, $b = 0$. Term: $ab'$.

So $F = c' + ab'$. Reusing $m_4$ in two loops is allowed.

---

## Check: Last Questions

? Loop the 1s of $G(A, B, C, D) = \sum m(0, 2, 5, 7, 8, 10, 13, 15)$ for a minimal SOP. ($AB$ across the top.)

**KMap:** A, B, C, D group
**Answer:** m(0, 2, 5, 7, 8, 10, 13, 15)

**Explain:** Spot two groups of 4: the corners and the centre.

1. $m_0, m_2, m_8, m_{10}$ are the four corners, one group through both wrap-arounds.
2. Fixed in $0000, 0010, 1000, 1010$: $B = 0$, $D = 0$. Term: $B'D'$.
3. $m_5, m_7, m_{13}, m_{15}$ are the $2 \times 2$ block in the centre.
4. Fixed in $0101, 0111, 1101, 1111$: $B = 1$, $D = 1$. Term: $BD$.

So $G = B'D' + BD$. (This is the XNOR of $B$ and $D$.)

---

## Check: Last Questions

? Simplify $F(x, y, z) = \sum m(1, 3, 5, 6, 7)$ to a minimal SOP. Type it with $'$ for NOT.

**Logic:** x, y, z minimal sop
**Answer:** z + xy

**Explain:** Plot the 1s, loop the biggest group, then cover what's left.

1. $m_1, m_3$ (top row) and $m_5, m_7$ (bottom row) fill the middle two columns, $yz = 01$ and $11$.
2. That is a group of 4. Fixed: $z = 1$. Term: $z$.
3. $m_6$ is left. Its neighbour $m_7$ is a 1, so loop the pair $m_6, m_7$.
4. Fixed in $110, 111$: $x = 1$, $y = 1$. Term: $xy$.

So $F = z + xy$.

![3-variable map: the middle two columns looped as z and the pair m6 m7 as xy](https://posh-nightingale-269.convex.site/dojo/figures/eb467a72b4d68056.svg)

---

## Check: Last Questions

? A 4-variable map ($w, x, y, z$) has 1s in the whole second and third columns (the columns $yz = 01$ and $yz = 11$) and nowhere else. What is the minimal SOP?

1. $y'z + yz$
2. $x$
3. $wz + w'z$
4. $y$
5. $z$

**Correct:** 5

**Explain:** Find what the two columns have in common.

1. Column $yz = 01$ has $z = 1$. Column $yz = 11$ has $z = 1$.
2. So the 8 cells are exactly the cells with $z = 1$. $w$, $x$ and $y$ all change.
3. A group of $8 = 2^3$ removes 3 variables, leaving one literal: $z$.

So $F = z$, option 5. Option 1 is equal to $z$, but it has 4 literals, so it isn't minimal. Option 4 ($y$) would be the last two columns.

---

## Check: Last Questions

? Loop the 1s of $F(A, B, C, D) = \sum m(1, 3, 4, 5, 9, 11, 12, 13)$ for a minimal SOP. ($AB$ across the top.)

**KMap:** A, B, C, D group
**Answer:** m(1, 3, 4, 5, 9, 11, 12, 13)

**Explain:** Plot the 1s ($AB$ across the top). They form two blocks of 4, one through the wrap-around.

1. $m_4, m_5, m_{12}, m_{13}$: columns $AB = 01, 11$, rows $CD = 00, 01$. A $2 \times 2$ block.
2. Fixed: $B = 1$, $C = 0$. Term: $BC'$.
3. $m_1, m_9, m_3, m_{11}$: columns $AB = 00$ and $10$, rows $CD = 01, 11$.
4. Columns $00$ and $10$ are the first and last, so they are neighbours through the wrap-around. This is a $2 \times 2$ block too.
5. Fixed: $B = 0$, $D = 1$. Term: $B'D$.

So $F = BC' + B'D$.

---

## Wrap-Up

| Idea | Rule |
|---|---|
| cells | one per minterm: 4, 8 or 16 |
| axis order | Gray code $00, 01, 11, 10$ |
| neighbours | differ in one variable; $n$ of them in an $n$-variable map |
| wrap-around | left meets right, top meets bottom |
| layouts | template: $wx$ down the side; Lec 5 examples: $AB$ across the top |
| fill from SOP | fix a term's literals, let the missing variables vary |
| a group | rectangle of $1, 2, 4, 8, 16$ cells of 1s; may overlap |
| group of $2^k$ | drops $k$ variables |
| read a group | keep the variables that stay fixed |
| goal | biggest groups, fewest groups |

Next up: **K-Maps, Part 2**, which makes "fewest groups" exact with prime implicants, and adds POS forms and don't-cares.

---

## Check: Final

? Loop the 1s of $F(w, x, y, z) = \sum m(0, 1, 2, 3, 8, 10, 13)$ for a minimal SOP. (Template layout: $wx$ down the side.)

**KMap:** w, x, y, z rows=wx cols=yz group
**Answer:** m(0, 1, 2, 3, 8, 10, 13)

**Explain:** Loop the big groups first, then deal with any 1 that has no neighbours.

1. The whole top row, $m_0, m_1, m_3, m_2$, is a group of 4. Fixed: $w = 0$, $x = 0$. Term: $w'x'$.
2. $m_8$ and $m_{10}$ are left in the bottom row. With $m_0$ and $m_2$ they make the four corners, a group of 4.
3. Fixed in the corners: $x = 0$, $z = 0$. Term: $x'z'$. Reusing $m_0$ and $m_2$ is allowed.
4. $m_{13} = 1101$ is left. Its neighbours $m_5, m_9, m_{12}, m_{15}$ are all 0, so it stays alone.
5. A single cell keeps all four variables. Term: $wxy'z$.

So $F = w'x' + x'z' + wxy'z$.
