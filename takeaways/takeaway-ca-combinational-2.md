## Welcome

A full adder adds one column. This lesson chains full adders into adders for whole numbers, measures how long their outputs take to settle, and shows the **carry look-ahead** trick that makes them fast. It follows Lecture 6, pages 14–19 and 23–35.

This is Part 2 of a two-part series. It assumes Combinational Circuits, Part 1 (the half and full adder).

You will learn to:

- build a 4-bit **parallel (ripple-carry) adder** from four full adders, and larger adders from 4-bit ones,
- add two numbers column by column the way the adder does,
- find when each output of a circuit is **stable**, given a delay $t$ per gate,
- work out the delay of an $n$-bit ripple-carry adder,
- write the **generate** and **propagate** signals and the flattened **look-ahead** carries.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| parallel adder, ripple-carry adder | bộ cộng song song, bộ cộng nhớ nối tiếp |
| propagation delay | độ trễ lan truyền |
| carry generate, carry propagate | tín hiệu sinh nhớ, tín hiệu truyền nhớ |
| carry look-ahead adder | bộ cộng nhớ nhìn trước |
| cascade | ghép nối tầng |

---

## The Big Picture

1. An $n$-bit adder is $n$ full adders **cascaded** through their carries: $C_{i+1}$ out of column $i$ is the carry in of column $i + 1$.
2. A gate's output is stable at $\max(\text{input times}) + t$.
3. A ripple-carry adder waits for the carry to pass every column: $S_n = 2nt$ and $C_{n+1} = (2n + 1)t$.
4. With $P_i = X_i \oplus Y_i$ and $G_i = X_iY_i$: $S_i = P_i \oplus C_i$ and $C_{i+1} = G_i + P_iC_i$.
5. **Look-ahead** flattens every carry into a two-level SOP in the $G$s, the $P$s and $C_1$, so all carries are ready at the same time.

---

## Adding Two 4-Bit Numbers

Lec 6 p.14 wants a circuit that adds two 4-bit numbers $X_4X_3X_2X_1$ and $Y_4Y_3Y_2Y_1$ and a carry in $C_1$. Bit 1 is the **least significant** bit.

The result needs **5 bits**, $C_5S_4S_3S_2S_1$, because the largest possible sum is

$$1111_2 + 1111_2 + 1_2 = 11111_2 \quad (15 + 15 + 1 = 31).$$

Can we use the gate-level design procedure? Lec 6 p.15 says no. The circuit has $4 + 4 + 1 = 9$ inputs, so its truth table has $2^9 = 512$ rows, and five 9-variable K-maps are far too big to simplify by hand.

---

## Check: Too Big a Table

? From Lec 6 p.15, scaled up: an adder for two **8-bit** numbers plus a carry in. How many rows would its truth table have?

**Answer:** 131072

**Explain:** Count the input bits, then raise 2 to that power.

1. Inputs: $8 + 8 + 1 = 17$ bits.
2. Rows: $2^{17} = 2^{10} \times 2^7 = 1024 \times 128 = 131\,072$.

So the table would have $131\,072$ rows. That is why adders are built from blocks, not from one giant truth table.

---

## One Full Adder per Column

Lec 6 p.16 uses the formula for one column with a carry in:

$$C_{i+1}S_i = X_i + Y_i + C_i.$$

That is exactly a full adder: $S_i = X_i \oplus Y_i \oplus C_i$ and $C_{i+1} = X_iY_i + (X_i \oplus Y_i)C_i$.

**Example (p.16).** $X = 1010$, $Y = 1111$, $C_1 = 0$. Work from the right:

| column $i$ | 4 | 3 | 2 | 1 |
|---|---|---|---|---|
| carry in $C_i$ | 1 | 1 | 0 | 0 |
| $X_i$ | 1 | 0 | 1 | 0 |
| $Y_i$ | 1 | 1 | 1 | 1 |
| sum $S_i$ | 0 | 0 | 1 | 1 |
| carry out $C_{i+1}$ | 1 | 1 | 1 | 0 |

So $X + Y = 11001$: $10 + 15 = 25$. The carry out of column 4 is the fifth bit $C_5$.

---

## Check: Add Column by Column

? From Lec 6 p.23: add $A = 1011$ and $B = 0011$ with carry in $C_1 = 0$.

**Input:** sum $S_4S_3S_2S_1 =$
**Answer:** 1110
**Input:** output carry $C_5 =$
**Answer:** 0

**Explain:** Add one column at a time, from the right. Each column adds $A_i + B_i + C_i$.

1. Column 1: $1 + 1 + 0 = 2 = (10)_2$. $S_1 = 0$, carry $C_2 = 1$.
2. Column 2: $1 + 1 + 1 = 3 = (11)_2$. $S_2 = 1$, carry $C_3 = 1$.
3. Column 3: $0 + 0 + 1 = 1$. $S_3 = 1$, carry $C_4 = 0$.
4. Column 4: $1 + 0 + 0 = 1$. $S_4 = 1$, carry $C_5 = 0$.

So $S_4S_3S_2S_1 = 1110$ and $C_5 = 0$. Check: $11 + 3 = 14 = (1110)_2$.

---

## The Ripple-Carry Adder

Cascade four full adders through their carries (Lec 6 p.17):

![4-bit ripple-carry adder: four full adders in a row; each takes X_i, Y_i from above and outputs S_i below; carries pass right to left from C1 to C5](https://posh-nightingale-269.convex.site/dojo/figures/776dfa3e858e4bf8.svg)

Lec 6 p.18 gives it two names:

- **Parallel adder**, because all the inputs $X_i$, $Y_i$ arrive **at the same time** (in parallel).
- **Ripple-carry adder**, because the carry **ripples** from one full adder to the next, right to left.

Lec 6 p.23 notes two ways to add $n$-bit numbers: **serially**, with one full adder used once per bit, or **in parallel**, with $n$ full adders.

---

## Check: Why the Names?

? From Lec 6 p.18: which statement about the 4-bit ripple-carry adder is **true**?

1. It is called parallel because its four sums are ready at the same time.
2. It is called parallel because all its input bits are presented at the same time.
3. Its carries travel from $C_5$ towards $C_1$.
4. It was designed from one 512-row truth table.
5. It needs a half adder in every column.

**Correct:** 2

**Explain:** Test each statement against the two names on p.18.

1. The sums are **not** ready together: $S_4$ waits for the carry to ripple through three columns. False.
2. "Parallel" means all the input bits arrive at the same time. **True.**
3. The carry runs from $C_1$ (right) to $C_5$ (left), not the other way. False.
4. It was built from full-adder blocks, because the 512-row table is too big. False.
5. Every column has a carry in, so every column needs a full adder. False.

So option 2 is true. Option 1 is the trap: "parallel" is about the inputs, not the outputs.

---

## Larger Adders From Smaller Ones

The same cascading builds bigger adders from 4-bit blocks (Lec 6 p.19). A **16-bit** adder is four 4-bit adders:

| block | adds bits | carry in | carry out |
|---|---|---|---|
| 1st | $X_4..X_1$, $Y_4..Y_1$ | $C_1$ | $C_5$ |
| 2nd | $X_8..X_5$, $Y_8..Y_5$ | $C_5$ | $C_9$ |
| 3rd | $X_{12}..X_9$, $Y_{12}..Y_9$ | $C_9$ | $C_{13}$ |
| 4th | $X_{16}..X_{13}$, $Y_{16}..Y_{13}$ | $C_{13}$ | $C_{17}$ |

This is **block-level design** (p.20): split the problem into smaller problems until each one is a block you already have.

---

## Check: Count the Blocks

? Using the method of Lec 6 p.19, how many **4-bit** parallel adders do you need for a **32-bit** adder?

**Answer:** 8

**Explain:** Each block adds 4 bits, so divide.

1. $32 \div 4 = 8$ blocks.
2. Chain them through their carries: $C_5$, $C_9$, …, $C_{29}$ link the blocks.

So you need $8$ blocks. The last carry out is $C_{33}$.

---

## Check: Which Carry?

? In the 16-bit adder of Lec 6 p.19, which carry goes **into** the block that adds bits 9 to 12? Type its subscript.

**Answer:** 9

**Explain:** The carry into column $i$ is $C_i$.

1. The block for bits 9–12 starts at column 9.
2. So its carry in is $C_9$.
3. $C_9$ is the carry out of bit 8, made by the block for bits 5–8.

So the carry is $C_9$: type $9$.

---

## Circuit Delays

A real gate does not answer at once. Lec 6 p.25 gives the rule: if a gate has delay $t$ and its inputs are stable at times $t_1, t_2, \ldots, t_n$, its output is stable at

$$\max(t_1, t_2, \ldots, t_n) + t.$$

The gate must wait for its **slowest** input. To find the delay of every output of a circuit, apply the rule gate by gate, from the inputs to the outputs.

In this course every gate, XOR included, has the same delay $t$.

---

## Check: One Gate

? From Lec 6 p.25: a gate with delay $t$ has inputs stable at $2t$, $5t$ and $3t$. When is its output stable? Type the multiple of $t$.

**Answer:** 6

**Explain:** Wait for the slowest input, then add the gate's own delay.

1. Slowest input: $\max(2t, 5t, 3t) = 5t$.
2. Add the delay: $5t + t = 6t$.

So the output is stable at $6t$.

---

## Worked Example: The Full Adder's Delays

? Lec 6 p.26: all three inputs of the full adder are stable at time $0$ and each gate has delay $t$. When are $S$ and $C$ stable?

![Full adder: X XOR Y, then XOR with Z gives S; (X XOR Y)Z and XY into an OR gate give C](https://posh-nightingale-269.convex.site/dojo/figures/bbbcb01bd74d549e.svg)

**Step:** **First level.** $X \oplus Y$ and $XY$ both have inputs at $0$: they are stable at $0 + t = t$.

**Step:** **The second XOR.** Its inputs are $X \oplus Y$ (at $t$) and $Z$ (at $0$): $S$ is stable at $\max(t, 0) + t = 2t$.

**Step:** **The second AND.** $(X \oplus Y)Z$ has the same inputs, so it is stable at $2t$.

**Step:** **The OR gate.** Its inputs are at $2t$ and $t$: $C$ is stable at $\max(2t, t) + t = 3t$.

**Answer:** $S$ at $2t$ and $C$ at $3t$.

---

## The Repeated Block

In a ripple-carry adder every column is the same full adder, but its carry in arrives late. Lec 6 p.28 lets $X_i$, $Y_i$ be stable at $0$ and $C_i$ at $mt$:

- $X_i \oplus Y_i$ and $X_iY_i$: stable at $t$.
- $S_i$: $\max(t, mt) + t$.
- $(X_i \oplus Y_i)C_i$: $\max(t, mt) + t$.
- $C_{i+1}$: $\max(t, mt) + 2t$.

So once the carry is the slowest input, each column adds $t$ to get its sum and $2t$ to pass the carry on.

---

## Check: One Column

? From Lec 6 p.28: in column 3 of a ripple-carry adder, $X_3$ and $Y_3$ are stable at $0$ and the carry $C_3$ at $5t$. Type the multiples of $t$.

**Input:** $S_3$ stable at
**Answer:** 6
**Input:** $C_4$ stable at
**Answer:** 7

**Explain:** Use the column rule with $m = 5$.

1. $X_3 \oplus Y_3$ and $X_3Y_3$ are ready at $t$.
2. The slowest input of the second level is the carry: $\max(t, 5t) = 5t$.
3. $S_3$ is one XOR later: $5t + t = 6t$.
4. $C_4$ is an AND and an OR later: $5t + 2t = 7t$.

So $S_3$ is stable at $6t$ and $C_4$ at $7t$.

---

## Delay of a Ripple-Carry Adder

Apply the column rule four times, starting with $C_1$ at $0$ (Lec 6 p.29):

| column $i$ | $C_i$ at | $S_i$ at | $C_{i+1}$ at |
|---|---|---|---|
| 1 | $0$ | $2t$ | $3t$ |
| 2 | $3t$ | $4t$ | $5t$ |
| 3 | $5t$ | $6t$ | $7t$ |
| 4 | $7t$ | $8t$ | $9t$ |

Each column adds $2t$. The slide leaves the general case as a question. The answer, for an $n$-bit ripple-carry adder:

$$S_n = 2nt, \qquad C_{n+1} = (2n + 1)t.$$

The **maximum delay** is the last carry, $(2n + 1)t$. The delay grows in proportion to the number of bits.

---

## Check: A Wider Adder

? From Lec 6 p.29: a **16-bit** ripple-carry adder has all inputs stable at $0$. When is its final carry $C_{17}$ stable? Type the multiple of $t$.

**Answer:** 33

**Explain:** Use $C_{n+1} = (2n + 1)t$.

1. $n = 16$.
2. $C_{17} = (2 \cdot 16 + 1)t = 33t$.

So $C_{17}$ is stable at $33t$. Building it from four 4-bit ripple adders (p.19) changes nothing: the carry still passes through all 16 full adders.

---

## Check: The Last Sum

? An **8-bit** ripple-carry adder has all inputs stable at $0$. When is $S_8$ stable? Type the multiple of $t$.

**Answer:** 16

**Explain:** The sum of column 8 waits for the carry $C_8$, then takes one XOR.

1. $C_8$ is the carry out of column 7: $(2 \cdot 7 + 1)t = 15t$.
2. $S_8$ is one XOR later: $15t + t = 16t$.

So $S_8$ is stable at $16t$. The formula $S_n = 2nt$ gives the same: $2 \cdot 8 = 16$.

---

## Check: A Late Carry In

? A 4-bit ripple-carry adder's bits $X_i$, $Y_i$ are stable at $0$, but its carry in $C_1$ comes from another block and is stable only at $6t$. When is $C_5$ stable? Type the multiple of $t$.

**Answer:** 14

**Explain:** Apply $C_{i+1} = \max(t, mt) + 2t$ column by column. The carry is always the slowest input here.

1. Column 1: $C_1$ at $6t$, so $C_2 = 6t + 2t = 8t$.
2. Column 2: $C_3 = 8t + 2t = 10t$.
3. Column 3: $C_4 = 10t + 2t = 12t$.
4. Column 4: $C_5 = 12t + 2t = 14t$.

So $C_5$ is stable at $14t$: the late start of $6t$ plus $2t$ for each of the 4 columns.

---

## Faster Circuits

A 64-bit ripple-carry adder needs $129t$. Lec 6 p.30 lists three ways to speed circuits up, each with a catch:

| way | catch |
|---|---|
| better technology | costs more, needs more power, physical limits (speed of light, size of an atom) |
| two-level SOP or POS circuits | complicated for large circuits; product and sum terms need **many** inputs |
| clever **look-ahead** techniques | some extra cost (hopefully reasonable) |

The rest of this lesson is the third way.

---

## Check: Speeding Up

? From Lec 6 p.30: why not build a 32-bit adder as a two-level SOP circuit straight from its truth table?

1. A two-level circuit is always slower than a ripple-carry adder.
2. SOP circuits cannot add numbers.
3. Two-level circuits need faster technology.
4. Adders must be sequential circuits.
5. The design is too complicated, and its product terms would need very many inputs.

**Correct:** 5

**Explain:** Two levels would be fast. The problem is size.

1. The inputs are $32 + 32 + 1 = 65$ bits, so the truth table has $2^{65}$ rows.
2. Simplifying that by hand is impossible, and the product terms would need huge numbers of inputs.
3. This is the catch for two-level circuits in the table on p.30.

So option 5 is right. Option 1 is false: two levels is the fastest shape. Look-ahead keeps the two-level speed, but only for the carries.

---

## Generate and Propagate

Lec 6 p.31 names the two intermediate signals inside the full adder:

![Full adder with P_i = X_i XOR Y_i and G_i = X_i Y_i labelled; S_i = P_i XOR C_i, C_{i+1} = G_i + P_i C_i](https://posh-nightingale-269.convex.site/dojo/figures/44f7eb686998dec8.svg)

$$P_i = X_i \oplus Y_i, \qquad G_i = X_iY_i.$$

Then the outputs are

$$S_i = P_i \oplus C_i \quad (1), \qquad C_{i+1} = G_i + P_iC_i \quad (2).$$

Read equation (2):

- $G_i$ is the carry **generate** signal. If $X_i = Y_i = 1$, column $i$ makes a carry by itself.
- $P_i$ is the carry **propagate** signal. If exactly one of $X_i$, $Y_i$ is $1$, column $i$ passes its carry in straight through.

---

## Check: Generate or Propagate?

? Using Lec 6 p.31, give $G_i$ and $P_i$ for each pair of bits.

**Choose:**
| $X_i\,Y_i$ | $G_i$ | $P_i$ |
|---|---|---|
| $0\,0$ | [[0 {correct} / 1]] | [[0 {correct} / 1]] |
| $0\,1$ | [[0 {correct} / 1]] | [[0 / 1 {correct}]] |
| $1\,0$ | [[0 {correct} / 1]] | [[0 / 1 {correct}]] |
| $1\,1$ | [[0 / 1 {correct}]] | [[0 {correct} / 1]] |

**Explain:** Apply the two definitions to each row.

1. $G_i = X_iY_i$ (AND): $1$ only for $11$.
2. $P_i = X_i \oplus Y_i$ (XOR): $1$ only when the bits differ, $01$ and $10$.
3. Row $00$: $G = 0$, $P = 0$. Row $01$ and $10$: $G = 0$, $P = 1$. Row $11$: $G = 1$, $P = 0$.

$G$ and $P$ are never both $1$. A column either makes its own carry, or passes one on, or does neither.

---

## Nested Carries Are Slow

Write equation (2) for four columns in a row (Lec 6 p.32):

$$\begin{aligned} C_{i+1} &= G_i + P_iC_i \\ C_{i+2} &= G_{i+1} + P_{i+1}C_{i+1} \\ C_{i+3} &= G_{i+2} + P_{i+2}C_{i+2} \\ C_{i+4} &= G_{i+3} + P_{i+3}C_{i+3} \end{aligned}$$

Each carry needs the one before it. Built as written, $C_{i+2}$ is an AND, an OR, an AND and an OR in a row: a **4-level** circuit. Every extra column adds two more levels. That is the ripple again.

---

## Flattening the Carries

To cut the delay, **substitute** each carry into the next and expand (Lec 6 p.33):

$$C_{i+2} = G_{i+1} + P_{i+1}(G_i + P_iC_i) = G_{i+1} + P_{i+1}G_i + P_{i+1}P_iC_i.$$

Now $C_{i+2}$ is a **two-level** SOP: AND gates, then one OR gate.

![Two-level carry C_{i+2}: AND gates P_{i+1}P_iC_i and P_{i+1}G_i plus G_{i+1} into one OR gate](https://posh-nightingale-269.convex.site/dojo/figures/4a8075c120243878.svg)

Read each term as a story: column $i+1$ generates a carry, **or** column $i$ generates one and column $i+1$ passes it on, **or** $C_i$ comes in and both columns pass it on.

---

## Check: Flatten $C_{i+3}$

? From Lec 6 p.34: which is the flattened form of $C_{i+3} = G_{i+2} + P_{i+2}C_{i+2}$?

1. $G_{i+2}G_{i+1}G_i + P_{i+2}P_{i+1}P_iC_i$
2. $G_{i+2} + P_{i+2}G_{i+1} + P_{i+1}G_i + P_iC_i$
3. $G_{i+2} + P_{i+2}\big(G_{i+1} + P_{i+1}C_{i+1}\big)$
4. $G_{i+2} + P_{i+2}G_{i+1} + P_{i+2}P_{i+1}G_i + P_{i+2}P_{i+1}P_iC_i$
5. $G_{i+2} + P_{i+2}G_{i+1} + P_{i+2}P_{i+1}P_iC_i$

**Correct:** 4

**Explain:** Substitute the flat $C_{i+2}$, then multiply out.

1. Flat $C_{i+2} = G_{i+1} + P_{i+1}G_i + P_{i+1}P_iC_i$.
2. Substitute: $C_{i+3} = G_{i+2} + P_{i+2}\big(G_{i+1} + P_{i+1}G_i + P_{i+1}P_iC_i\big)$.
3. Multiply out: each term in the bracket gains the factor $P_{i+2}$.
4. Result: $G_{i+2} + P_{i+2}G_{i+1} + P_{i+2}P_{i+1}G_i + P_{i+2}P_{i+1}P_iC_i$.

So option 4 is the flat form. Option 3 still contains a carry, so it isn't flat. Option 5 drops the term $P_{i+2}P_{i+1}G_i$. Option 2 forgets to multiply the later terms by $P_{i+2}$.

---

## The Look-Ahead Carry Adder

Flattening $C_{i+4}$ the same way gives five terms (Lec 6 p.34):

$$C_{i+4} = G_{i+3} + P_{i+3}G_{i+2} + P_{i+3}P_{i+2}G_{i+1} + P_{i+3}P_{i+2}P_{i+1}G_i + P_{i+3}P_{i+2}P_{i+1}P_iC_i.$$

Two facts from p.34:

- The formulas get **longer** for higher carries: $C_{i+k}$ has $k + 1$ terms, and its longest product has $k + 1$ inputs.
- Every carry is a **two-level SOP** in the $G$s, the $P$s and the first carry in $C_i$. No carry waits for another.

The look-ahead circuit (p.35) builds the four carries side by side: one AND gate for $C_{i+1}$, two for $C_{i+2}$, three for $C_{i+3}$, four for $C_{i+4}$, and one OR gate per carry.

---

## Check: Gate Inputs

? From Lec 6 p.34: in the look-ahead circuit, how many inputs does the OR gate that outputs $C_{i+4}$ need?

**Answer:** 5

**Explain:** The OR gate needs one input per term of $C_{i+4}$.

1. $C_{i+4} = G_{i+3} + P_{i+3}G_{i+2} + P_{i+3}P_{i+2}G_{i+1} + P_{i+3}P_{i+2}P_{i+1}G_i + P_{i+3}P_{i+2}P_{i+1}P_iC_i$.
2. Count the terms: $G_{i+3}$ plus four AND terms, so $5$.

So the OR gate has $5$ inputs. This is the "many inputs" catch of p.30, kept small by doing only 4 columns at a time.

---

## Check: Count the AND Gates

? From Lec 6 p.35: how many AND gates does the 4-bit look-ahead circuit use for the carries $C_{i+1}$ to $C_{i+4}$?

**Answer:** 10

**Explain:** Each carry has one bare $G$ term (no gate needed) and the rest are AND terms.

1. $C_{i+1} = G_i + P_iC_i$: 1 AND gate.
2. $C_{i+2}$: 3 terms, so 2 AND gates.
3. $C_{i+3}$: 4 terms, so 3 AND gates.
4. $C_{i+4}$: 5 terms, so 4 AND gates.

So the circuit uses $1 + 2 + 3 + 4 = 10$ AND gates.

---

## Worked Example: Carries Without Rippling

? Add $X = 1010$ and $Y = 0111$ with $C_1 = 0$, using generate and propagate.

**Step:** **Generate and propagate.** $P = X \oplus Y = 1101$ and $G = XY = 0010$ (bits 4 to 1). So $G_2 = 1$ and $P_4 = P_3 = P_1 = 1$.

**Step:** **$C_2$.** $C_2 = G_1 + P_1C_1 = 0 + 1 \cdot 0 = 0$.

**Step:** **$C_3$.** $C_3 = G_2 + P_2G_1 + P_2P_1C_1 = 1$, since $G_2 = 1$.

**Step:** **$C_4$ and $C_5$.** $C_4 = G_3 + P_3G_2 + \ldots = 0 + 1 \cdot 1 = 1$. $C_5 = G_4 + P_4G_3 + P_4P_3G_2 + \ldots = 0 + 0 + 1 \cdot 1 \cdot 1 = 1$. The carry made in column 2 is passed on by columns 3 and 4.

**Step:** **Sums.** $S_i = P_i \oplus C_i$: $S_4 = 1 \oplus 1 = 0$, $S_3 = 1 \oplus 1 = 0$, $S_2 = 0 \oplus 0 = 0$, $S_1 = 1 \oplus 0 = 1$.

**Answer:** $C_5S_4S_3S_2S_1 = 10001$, which is $10 + 7 = 17$.

---

## Check: Your Turn

? Add $X = 0110$ and $Y = 0011$ with carry in $C_1 = 1$, using generate and propagate. Give each group of bits from the highest index down.

**Input:** $P_4P_3P_2P_1 =$
**Answer:** 0101
**Input:** $G_4G_3G_2G_1 =$
**Answer:** 0010
**Input:** $C_5C_4C_3C_2 =$
**Answer:** 0111
**Input:** $S_4S_3S_2S_1 =$
**Answer:** 1010

**Explain:** Find $P$ and $G$ bit by bit, then the carries, then the sums.

1. $P = X \oplus Y$: $0110 \oplus 0011 = 0101$.
2. $G = X \cdot Y$: $0110 \cdot 0011 = 0010$. So only $G_2 = 1$.
3. $C_2 = G_1 + P_1C_1 = 0 + 1 \cdot 1 = 1$.
4. $C_3 = G_2 + P_2G_1 + P_2P_1C_1 = 1$, since $G_2 = 1$.
5. $C_4 = G_3 + P_3G_2 + \ldots = 0 + 1 \cdot 1 = 1$.
6. $C_5 = G_4 + P_4(\ldots) = 0 + 0 = 0$, since $G_4 = P_4 = 0$.
7. $S_i = P_i \oplus C_i$: $S_4 = 0 \oplus 1 = 1$, $S_3 = 1 \oplus 1 = 0$, $S_2 = 0 \oplus 1 = 1$, $S_1 = 1 \oplus 1 = 0$.

So $S = 1010$ and $C_5C_4C_3C_2 = 0111$. Check: $6 + 3 + 1 = 10 = (01010)_2$.

---

## How Fast Is Look-Ahead?

Use the delay rule of p.25 with all inputs stable at $0$:

- every $P_i$ and $G_i$: one gate, stable at $t$,
- every carry: AND then OR, stable at $t + 2t = 3t$, **whatever** its column,
- every sum $S_i = P_i \oplus C_i$: one more XOR, stable at $4t$ ($S_1$ at $2t$, since $C_1$ is ready at $0$).

| 4-bit adder | last carry $C_5$ | slowest sum |
|---|---|---|
| ripple-carry | $9t$ | $S_4$ at $8t$ |
| look-ahead | $3t$ | $4t$ |

The price is the extra AND and OR gates, which grow with the number of columns.

---

## Check: Look-Ahead Delay

? In the 4-bit look-ahead adder with all inputs stable at $0$ and delay $t$ per gate, when is $S_3$ stable? Type the multiple of $t$.

**Answer:** 4

**Explain:** Follow the three levels: $P$ and $G$, then the flat carry, then the sum XOR.

1. $P_3$ and every $G_i$, $P_i$: one gate, ready at $t$.
2. The flat $C_3$: an AND, then an OR, after them: $t + 2t = 3t$.
3. $S_3 = P_3 \oplus C_3$: $\max(t, 3t) + t = 4t$.

So $S_3$ is stable at $4t$. In the ripple-carry adder it would be $6t$.

---

## Last Questions: Adders

The next cards mix the whole lesson.

---

## Check: Last Questions

? A 4-bit ripple-carry adder adds $X = 0111$ and $Y = 0101$ with $C_1 = 1$. Give the 5-bit result $C_5S_4S_3S_2S_1$.

**Answer:** 01101

**Explain:** Add one column at a time, from the right.

1. Column 1: $1 + 1 + 1 = 3 = (11)_2$. $S_1 = 1$, carry $1$.
2. Column 2: $1 + 0 + 1 = 2 = (10)_2$. $S_2 = 0$, carry $1$.
3. Column 3: $1 + 1 + 1 = 3 = (11)_2$. $S_3 = 1$, carry $1$.
4. Column 4: $0 + 0 + 1 = 1$. $S_4 = 1$, carry $C_5 = 0$.

So the result is $01101$. Check: $7 + 5 + 1 = 13 = (1101)_2$.

---

## Check: Last Questions

? Which statement is **false**?

1. In a ripple-carry adder, the delay grows in proportion to the number of bits.
2. $C_{i+1} = G_i + P_iC_i$, with $G_i = X_iY_i$ and $P_i = X_i \oplus Y_i$.
3. In a look-ahead adder, $C_{i+3}$ must wait for $C_{i+2}$.
4. The sum of each column is $S_i = P_i \oplus C_i$.
5. A 16-bit adder can be built from four 4-bit parallel adders.

**Correct:** 3

**Explain:** Test each statement against the lesson.

1. Ripple-carry: $C_{n+1} = (2n + 1)t$, which grows with $n$. True.
2. These are the definitions on p.31. True.
3. After flattening, $C_{i+3}$ uses only the $G$s, the $P$s and $C_i$. It never waits for $C_{i+2}$. **False.**
4. Equation (1) on p.31. True.
5. Cascading 4-bit blocks, p.19. True.

So option 3 is false. Not waiting for earlier carries is the whole point of look-ahead.

---

## Check: Last Questions

? A 4-bit ripple-carry adder has all inputs stable at $0$, with delay $t$ per gate. When is $S_3$ stable? Type the multiple of $t$.

**Answer:** 6

**Explain:** The sum of column 3 waits for $C_3$, then takes one XOR.

1. From the delay table, $C_3$ arrives at $5t$.
2. $S_3$ is one XOR later: $5t + t = 6t$.

So $S_3$ is stable at $6t$. The formula $S_i = 2it$ gives the same.

---

## Wrap-Up

| Idea | Rule |
|---|---|
| $n$-bit parallel adder | $n$ full adders, carry out of column $i$ = carry in of column $i + 1$ |
| result size | $n + 1$ bits: $C_{n+1}S_n \ldots S_1$ |
| larger adders | cascade 4-bit blocks: $C_5$, $C_9$, $C_{13}$, … link them |
| gate delay | output stable at $\max(\text{inputs}) + t$ |
| full adder | $S$ at $2t$, $C$ at $3t$ |
| ripple-carry delay | $S_n = 2nt$, $C_{n+1} = (2n + 1)t$ |
| generate, propagate | $G_i = X_iY_i$, $P_i = X_i \oplus Y_i$ |
| outputs | $S_i = P_i \oplus C_i$, $C_{i+1} = G_i + P_iC_i$ |
| look-ahead | flatten each carry to a two-level SOP: carries at $3t$, sums at $4t$ |

Next up: **Decoders and Encoders**, the first of the ready-made MSI blocks in Lecture 7.

---

## Check: Final

? Expand $C_{i+2} = G_{i+1} + P_{i+1}C_{i+1}$ with $C_{i+1} = G_i + P_iC_i$. How many product terms does the flat form have?

**Answer:** 3

**Explain:** Substitute, then multiply out.

1. $C_{i+2} = G_{i+1} + P_{i+1}(G_i + P_iC_i)$.
2. Multiply out: $C_{i+2} = G_{i+1} + P_{i+1}G_i + P_{i+1}P_iC_i$.
3. Count: $G_{i+1}$, $P_{i+1}G_i$, $P_{i+1}P_iC_i$.

So the flat form has $3$ product terms: a two-level SOP (Lec 6 p.33).
