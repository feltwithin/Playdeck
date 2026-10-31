## Welcome

You can now simplify any function with a K-map. This lesson uses that skill to **analyse** and **design** real circuits, starting with the adders inside every processor. It follows Lecture 6, pages 4–13 and 20–22.

This is Part 1 of a two-part series. It assumes the K-map lessons and Logic Gates and Circuits.

You will learn to:

- tell a **combinational** circuit from a **sequential** one,
- **analyse** a circuit: label it, write its outputs, fill its truth table and say what it does,
- **design** a circuit from a word problem in five steps,
- build the **half adder** and the **full adder**, and a full adder from two half adders,
- use **don't-cares** when some inputs never happen.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| combinational circuit | mạch tổ hợp |
| sequential circuit | mạch tuần tự |
| half adder, full adder | bộ cộng bán phần, bộ cộng toàn phần |
| carry in, carry out | số nhớ vào, số nhớ ra |
| logic diagram | sơ đồ logic |

---

## The Big Picture

1. A **combinational** circuit's outputs depend only on its **present inputs**. A sequential circuit also has memory.
2. **Analysis:** circuit → expressions at each point → truth table → what it does.
3. **Design:** state the problem → name the inputs and outputs → truth table → simplify each output (K-map) → draw the circuit.
4. **Half adder:** $C = XY$, $S = X \oplus Y$. **Full adder:** $C = XY + XZ + YZ$, $S = X \oplus Y \oplus Z$.
5. A full adder is **two half adders plus an OR gate**: $C = XY + (X \oplus Y)Z$.

---

## Combinational or Sequential?

Lec 6 p.4 splits logic circuits into two classes.

- In a **combinational circuit**, each output depends **entirely on the present inputs**. Give it the same inputs and you always get the same outputs. Everything so far (gates, SOP circuits, K-map designs) is combinational.
- In a **sequential circuit**, each output depends on the present inputs **and the memory state**. The circuit remembers something from the past, so the same inputs can give different outputs at different times.

A combinational circuit is fully described by a **truth table**. That is why the design method below always starts from one.

---

## Check: Which Class?

? Which circuit is **sequential**?

1. A circuit that adds two 4-bit numbers.
2. A circuit that lights an LED when a 4-bit input is divisible by 3.
3. A circuit that converts a 3-bit input into another 3-bit code.
4. A circuit that counts how many times a button has been pressed.
5. A circuit whose output is $1$ when at least two of three inputs are $1$.

**Correct:** 4

**Explain:** Ask of each circuit: can it find its output from the present inputs alone?

1. Adding two 4-bit numbers: the sum depends only on the two numbers now. Combinational.
2. Divisible by 3: depends only on the 4-bit input now. Combinational.
3. Code converter: each input code always gives the same output code. Combinational.
4. Press counter: a press always looks the same, but the count must include every earlier press. It needs memory. **Sequential.**
5. Two of three inputs: depends only on the inputs now. Combinational.

So option 4 is sequential.

---

## Analysing a Circuit

To find out what a given circuit does, Lec 6 p.5 uses four steps:

1. **Label** the inputs and the outputs.
2. Write the function at each **intermediate point**, then at each **output**.
3. Draw the **truth table**.
4. **Deduce** what the circuit does.

**Example (p.5).**

![A and B into an OR gate, A' and B' into a second OR gate; both OR outputs into an AND gate giving F1; the second OR output inverted gives F2](https://posh-nightingale-269.convex.site/dojo/figures/117ad23e4f93e917.svg)

The top OR gate gives $A + B$ and the bottom one gives $A' + B'$. So

$$F_1 = (A + B)(A' + B'), \qquad F_2 = (A' + B')' = AB.$$

---

## Check: Analyse It

? From Lec 6 p.5: fill in the truth table of $F_1 = (A + B)(A' + B')$ and $F_2 = (A' + B')'$.

**TruthTable:** A, B -> F1, F2
**Answer:** F1 = (A + B)(A' + B')
**Answer:** F2 = (A' + B')'

**Explain:** $F_1$ is a product of two sums, so find where each bracket is $0$.

1. $A + B = 0$ only in row $00$.
2. $A' + B' = 0$ only in row $11$.
3. So $F_1 = 0$ in rows $00$ and $11$, and $1$ in rows $01$ and $10$.
4. $F_2 = (A' + B')' = AB$ by DeMorgan. It is $1$ only in row $11$.

So $F_1 = \sum m(1, 2)$ and $F_2 = \sum m(3)$.

---

## Check: What Does It Do?

? From Lec 6 p.5: the circuit gives $F_1 = \sum m(1, 2)$ and $F_2 = \sum m(3)$ for inputs $A, B$. What does it do?

1. It compares $A$ and $B$: $F_1 = 1$ when they are equal.
2. It adds the bits $A$ and $B$: $F_1$ is the sum bit and $F_2$ the carry.
3. It subtracts $B$ from $A$.
4. It outputs the larger of $A$ and $B$.
5. It is a sequential circuit that stores $A$.

**Correct:** 2

**Explain:** Write the outputs as $F_2 F_1$ for each row and look for a pattern.

1. Row $00$: $F_2 F_1 = 00$. And $0 + 0 = 0 = (00)_2$.
2. Rows $01$ and $10$: $F_2 F_1 = 01$. And $0 + 1 = 1 = (01)_2$.
3. Row $11$: $F_2 F_1 = 10$. And $1 + 1 = 2 = (10)_2$.

So $F_2 F_1$ is the 2-bit sum $A + B$: $F_1 = A \oplus B$ is the sum bit and $F_2 = AB$ is the carry. This circuit is a **half adder**, option 2. Option 1 has it backwards: $F_1 = 1$ when the bits **differ**.

---

## The Design Procedure

Lec 6 pp.6–8 build circuits at two levels: **gate level** (with logic gates) and **block level** (with ready-made blocks such as adders). The goals are low **cost** (fewer gates), high **speed** and a **simple** design.

The gate-level design procedure has five steps:

1. **State the problem.** Example: build a half adder.
2. **Name the inputs and outputs.** Inputs $X, Y$ (the two bits); outputs $C$ (carry) and $S$ (sum).
3. **Draw the truth table.**
4. **Simplify** each output (with a K-map). $C = XY$ and $S = X'Y + XY' = X \oplus Y$.
5. **Draw the logic diagram.**

![Half adder: X and Y into an XOR gate giving S, and into an AND gate giving C](https://posh-nightingale-269.convex.site/dojo/figures/d42b9caa71c27ffe.svg)

The circuit outputs a **2-bit** result $CS$, so $1 + 1 = (10)_2$ comes out as $C = 1$, $S = 0$.

---

## Check: Four Half Adders

? From Lec 6 p.21: the half adder's sum can be built several ways. Which expression is **not** equal to $S = X \oplus Y$?

1. $XY' + X'Y$
2. $(X + Y)(X' + Y')$
3. $(C + X'Y')'$, where $C = XY$
4. $(X + Y')(X' + Y)$
5. $X \oplus Y$, from an XOR gate

**Correct:** 4

**Explain:** $S = X \oplus Y$ is $1$ in rows $01$ and $10$ only. Find the rows where each option is $1$.

1. $XY' + X'Y$: rows $10$ and $01$. Equal to $S$.
2. $(X + Y)(X' + Y')$: $0$ in rows $00$ and $11$, so $1$ in $01$ and $10$. Equal to $S$.
3. $(XY + X'Y')'$: $XY + X'Y'$ is $1$ in rows $11$ and $00$, so its complement is $1$ in $01$ and $10$. Equal to $S$.
4. $(X + Y')(X' + Y)$: $0$ in rows $01$ and $10$, so $1$ in $00$ and $11$. **Not equal**: this is XNOR.
5. An XOR gate is $S$ by definition.

So option 4 is not equal to $S$. It is the complement of $S$, $1$ when the bits are **equal**.

---

## Why a Full Adder?

A half adder adds only **two** bits. To add two binary **numbers**, each column must add **three** bits: the two digits and the **carry in** from the column on its right (Lec 6 p.9).

$$\begin{array}{r} {\scriptstyle 1\,1\,1\phantom{0}} \\ 0011 \\ +\ 0111 \\ \hline 1010 \end{array}$$

In the second column from the right, $1 + 1$ plus the carry $1$ gives $3 = (11)_2$: sum bit $1$, carry out $1$.

A **full adder** takes $X$, $Y$ and the carry in $Z$, and outputs the sum bit $S$ and the carry out $C$ (p.10). Its name comes from the fact that it can be built from two half adders.

---

## Check: Full Adder Table

? From Lec 6 p.10: fill in the truth table of the full adder. $X$ and $Y$ are the bits, $Z$ is the carry in; $C$ is the carry out and $S$ the sum bit.

**TruthTable:** X, Y, Z -> C, S
**Answer:** C = m(3, 5, 6, 7)
**Answer:** S = m(1, 2, 4, 7)

**Explain:** A full adder adds three bits, so $CS$ is the number of 1s in the row, written in 2 bits.

1. Row $0$ ($000$): no 1s. $CS = 00$.
2. Rows $1, 2, 4$ ($001, 010, 100$): one 1. $CS = 01$.
3. Rows $3, 5, 6$ ($011, 101, 110$): two 1s. $CS = 10$.
4. Row $7$ ($111$): three 1s. $CS = 11$.

So $C = \sum m(3, 5, 6, 7)$ and $S = \sum m(1, 2, 4, 7)$.

---

## Check: Simplify the Carry

? From Lec 6 p.22: loop the 1s of the carry $C(X, Y, Z) = \sum m(3, 5, 6, 7)$ for a minimal SOP.

**KMap:** X, Y, Z group
**Answer:** m(3, 5, 6, 7)

**Explain:** Every 1 touches $m_7$, so build each loop around it.

1. $m_7 = 111$ has three 1 neighbours: $m_3$, $m_5$ and $m_6$. No group of 4 fits.
2. Loop $\{m_3, m_7\} = \{011, 111\}$. Fixed: $Y = 1$, $Z = 1$. Term: $YZ$.
3. Loop $\{m_5, m_7\} = \{101, 111\}$. Fixed: $X = 1$, $Z = 1$. Term: $XZ$.
4. Loop $\{m_6, m_7\} = \{110, 111\}$. Fixed: $X = 1$, $Y = 1$. Term: $XY$.

So $C = XY + XZ + YZ$: the carry is $1$ when at least two inputs are $1$.

---

## Check: The Sum Bit

? From Lec 6 p.10: the sum $S = \sum m(1, 2, 4, 7)$. Why can't a K-map shorten its SOP?

1. Its 1s form one group of 4.
2. It has don't-care cells.
3. No two of its 1s are neighbours, so every group is a single cell.
4. It needs a POS instead.
5. A 3-variable map cannot hold it.

**Correct:** 3

**Explain:** Check whether any two 1s are neighbours (differ in one bit).

1. In binary the 1s are $001$, $010$, $100$, $111$.
2. Any two of them differ in at least two bits, so no two are neighbours.
3. On the map they sit like a checkerboard, so every group is a single cell.

So option 3 is right, and the SOP stays $S = X'Y'Z + X'YZ' + XY'Z' + XYZ$. With XOR gates it is short: $S = X \oplus Y \oplus Z$ (p.11).

---

## Full Adder From Two Half Adders

Algebra gives a cheaper circuit (Lec 6 p.11):

$$C = XY + (X + Y)Z = XY + \big((X \oplus Y) + XY\big)Z = XY + (X \oplus Y)Z,$$

because the extra term $XYZ$ is absorbed into $XY$. And $S = X \oplus (Y \oplus Z) = (X \oplus Y) \oplus Z$, since XOR is associative.

So the first half adder adds $X$ and $Y$, the second adds $Z$ to their sum, and an OR gate joins the two carries (pp.12–13):

![Full adder: X XOR Y, then XOR with Z gives S; (X XOR Y)Z and XY into an OR gate give C](https://posh-nightingale-269.convex.site/dojo/figures/bbbcb01bd74d549e.svg)

Both half adders can never carry at once: if $XY = 1$, then $X \oplus Y = 0$.

---

## Check: Two Forms of the Carry

? From Lec 6 p.11: type the full adder's carry in its **two-half-adder** form, using `\oplus` for XOR. (Any expression equal to the carry is accepted.)

**Logic:** X, Y, Z
**Answer:** XY + (X \oplus Y)Z

**Explain:** Follow the two half adders from the inputs to the carry out.

1. The first half adder adds $X$ and $Y$. Its carry is $XY$; its sum is $X \oplus Y$.
2. The second half adder adds $Z$ to $X \oplus Y$. Its carry is $(X \oplus Y)Z$.
3. The OR gate joins the two carries.

So $C = XY + (X \oplus Y)Z$. Its truth table equals $XY + XZ + YZ$.

---

## Worked Example: A Prime Detector

? Design a circuit with a 3-bit input $xyz$ (an unsigned number $0$–$7$) whose output $F$ is $1$ when the number is **prime**.

**Step:** **Inputs and outputs.** Three inputs $x, y, z$ ($x$ is the MSB) and one output $F$.

**Step:** **Truth table.** The primes below 8 are $2, 3, 5, 7$. So $F = 1$ in rows $2, 3, 5, 7$: $F = \sum m(2, 3, 5, 7)$.

**Step:** **K-map.** $m_2, m_3$ (top row, columns $11, 10$) is $x'y$. $m_5, m_7$ (bottom row, columns $01, 11$) is $xz$.

![3-variable map: m2 m3 looped as x'y and m5 m7 as xz](https://posh-nightingale-269.convex.site/dojo/figures/783e9a74a8fe02d5.svg)

**Step:** **Check coverage.** All four 1s are in a group, and neither pair can grow: $m_6$ and $m_1$ are 0s.

**Step:** **Circuit.** Two AND gates ($x'y$ and $xz$) feed one OR gate, with one inverter for $x'$.

![Circuit: an inverter on x; AND gates x'y and xz into an OR gate giving F](https://posh-nightingale-269.convex.site/dojo/figures/deb2a8ac01175439.svg)

**Answer:** $F = x'y + xz$

---

## Check: Design It

? A 3-bit input $xyz$ is a number $0$–$7$. Output $F$ is $1$ when the number is **at least 3 and at most 6**. Find a minimal SOP for $F$.

**Logic:** x, y, z minimal sop
**Answer:** x'yz + xy' + xz'

**Explain:** Turn the words into a minterm list, then loop the map.

1. "At least 3 and at most 6" means the numbers $3, 4, 5, 6$. So $F = \sum m(3, 4, 5, 6)$.
2. Loop $m_4, m_5$ (bottom row, first two columns). Fixed: $x = 1$, $y = 0$. Term: $xy'$.
3. Loop $m_4, m_6$ (bottom row, first and last columns, through the wrap). Fixed: $x = 1$, $z = 0$. Term: $xz'$.
4. $m_3 = 011$ is left. Its neighbours $m_1$, $m_2$, $m_7$ are all 0s, so it stays alone: $x'yz$.

So $F = x'yz + xy' + xz'$.

![3-variable map: m3 alone as x'yz, m4 m5 as xy', m4 m6 through the wrap as xz'](https://posh-nightingale-269.convex.site/dojo/figures/0778db71b699250b.svg)

![Circuit: inverters on x, y, z; AND gates x'yz, xy' and xz' into a 3-input OR gate giving F](https://posh-nightingale-269.convex.site/dojo/figures/1d4de21afe0e1142.svg)

---

## Multi-Output Design

A **code converter** maps each input code to an output code, so it has several outputs. Fill one column per output bit, then simplify **each output separately**.

**Example.** A 3-bit counter step: input $xyz$, output $ABC$ = input $+ 1$, where $7$ wraps round to $0$.

| $xyz$ | 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 |
|---|---|---|---|---|---|---|---|---|
| $ABC$ | 001 | 010 | 011 | 100 | 101 | 110 | 111 | 000 |

Read each column: $A = \sum m(3, 4, 5, 6)$, $B = \sum m(1, 2, 5, 6)$, $C = \sum m(0, 2, 4, 6)$.

Then one K-map per output: $C = z'$ (every even row), $B = y'z + yz' = y \oplus z$, and $A = x'yz + xy' + xz'$.

---

## Check: Fill the Converter

? A converter has input $xyz$ (a number $0$–$7$) and output $ABC$ = the input **plus 1**, with $7$ wrapping round to $0$. Fill in its truth table.

**TruthTable:** x, y, z -> A, B, C
**Answer:** A = m(3, 4, 5, 6)
**Answer:** B = m(1, 2, 5, 6)
**Answer:** C = m(0, 2, 4, 6)

**Explain:** Work out the output number for each row, write it in 3 bits, then split the bits into $A$, $B$, $C$.

1. Rows $0$–$6$ give $1$–$7$. Row $7$ wraps round to $0$.
2. In binary, the outputs are $001, 010, 011, 100, 101, 110, 111, 000$.
3. $A$ is the first bit: $1$ in rows $3, 4, 5, 6$.
4. $B$ is the second bit: $1$ in rows $1, 2, 5, 6$.
5. $C$ is the third bit: $1$ in rows $0, 2, 4, 6$.

So $A = \sum m(3, 4, 5, 6)$, $B = \sum m(1, 2, 5, 6)$ and $C = \sum m(0, 2, 4, 6)$.

---

## Check: One Output at a Time

? For the same converter, $B = \sum m(1, 2, 5, 6)$. Loop its 1s for a minimal SOP.

**KMap:** x, y, z group
**Answer:** m(1, 2, 5, 6)

**Explain:** The 1s fill two whole columns. Loop each column as a pair.

1. $m_1, m_5$ fill the column $yz = 01$. Fixed: $y = 0$, $z = 1$. Term: $y'z$.
2. $m_2, m_6$ fill the column $yz = 10$. Fixed: $y = 1$, $z = 0$. Term: $yz'$.
3. The two columns are not neighbours ($01$ and $10$ differ in two bits), so they can't merge.

So $B = y'z + yz'$, which is $y \oplus z$.

---

## Design With Don't-Cares

When some input combinations **never occur**, their outputs are don't-cares (Lec 5 p.40). Put X in those rows and let the K-map use them.

**Example.** The input is one **BCD digit** $ABCD$ ($0$–$9$). Output $F$ is $1$ when the digit is **5 or more**. Rows $10$–$15$ never occur:

$$F = \sum m(5, 6, 7, 8, 9) + \sum d(10, 11, 12, 13, 14, 15).$$

With the X's, the whole $A = 1$ half of the map is one group of 8: $A$. Then $m_5, m_7$ join X's in $BD$, and $m_6, m_7$ join X's in $BC$. So

$$F = A + BD + BC.$$

Without the X's you would need $AB'C' + A'BD + A'BC$: three terms of 3 literals each.

---

## Check: Loop With Don't-Cares

? A BCD digit $ABCD$ is the input. Loop the 1s of $F = \sum m(5, 6, 7, 8, 9) + \sum d(10, 11, 12, 13, 14, 15)$ for a minimal SOP. Loops may use X cells. ($AB$ across the top.)

**KMap:** A, B, C, D group
**Answer:** m(5, 6, 7, 8, 9) d(10, 11, 12, 13, 14, 15)

**Explain:** Treat the X's as 1s wherever they make a loop bigger.

1. The columns $AB = 11$ and $AB = 10$ hold only 1s ($m_8, m_9$) and X's. Together they are a group of 8. Fixed: $A = 1$. Term: $A$.
2. $m_5, m_7$ with the X's $m_{13}, m_{15}$ make a block of 4. Fixed: $B = 1$, $D = 1$. Term: $BD$.
3. $m_6, m_7$ with the X's $m_{14}, m_{15}$ make a block of 4. Fixed: $B = 1$, $C = 1$. Term: $BC$.

So $F = A + BD + BC$.

---

## Last Questions: Design

The next cards mix analysis and design. For each word problem, write the truth table first.

---

## Check: Last Questions

? Fill in the truth table of the circuit with inputs $A, B, C$ whose output $F$ is $1$ when **exactly one** input is $1$.

**TruthTable:** A, B, C -> F
**Answer:** F = m(1, 2, 4)

**Explain:** List the rows with exactly one 1.

1. With $A = 1$ only: row $100 = 4$.
2. With $B = 1$ only: row $010 = 2$.
3. With $C = 1$ only: row $001 = 1$.

So $F = 1$ in rows $1, 2, 4$ and $0$ in every other row: $F = \sum m(1, 2, 4)$.

---

## Check: Last Questions

? A circuit has inputs $A, B$ and output $F = (A + B)(A' + B') + AB$. Which single gate gives the same output?

1. AND
2. NAND
3. XOR
4. OR
5. NOR

**Correct:** 4

**Explain:** Find the rows where each part is $1$, then join them.

1. $(A + B)(A' + B') = A \oplus B$: $1$ in rows $01$ and $10$.
2. $AB$: $1$ in row $11$.
3. Their OR is $1$ in rows $01$, $10$ and $11$, and $0$ only in row $00$.
4. A function that is $0$ only when both inputs are $0$ is $A + B$.

So a single OR gate gives the same output, option 4. In half-adder terms, $F = S + C$.

---

## Check: Last Questions

? A 3-bit input $xyz$ is a number $0$–$7$. Output $F$ is $1$ when the number is **odd or equal to 2**. Find a minimal SOP.

**Logic:** x, y, z minimal sop
**Answer:** z + x'y

**Explain:** Turn the words into a minterm list, then loop the map.

1. Odd numbers: $1, 3, 5, 7$. Plus $2$. So $F = \sum m(1, 2, 3, 5, 7)$.
2. The odd rows all end in $z = 1$, so they fill the middle two columns: a group of 4. Term: $z$.
3. $m_2 = 010$ is left. Its neighbour $m_3$ is a 1, so loop the pair. Fixed: $x = 0$, $y = 1$. Term: $x'y$.

So $F = z + x'y$.

![3-variable map: the middle two columns looped as z and m2 m3 as x'y](https://posh-nightingale-269.convex.site/dojo/figures/eda38f059910a12c.svg)

---

## Wrap-Up

| Idea | Rule |
|---|---|
| combinational | outputs depend only on present inputs |
| sequential | outputs also depend on a memory state |
| analysis | label → expressions → truth table → meaning |
| design | problem → inputs/outputs → truth table → K-map per output → circuit |
| half adder | $C = XY$, $S = X \oplus Y$ |
| full adder | $C = XY + XZ + YZ$, $S = X \oplus Y \oplus Z$ |
| two half adders | $C = XY + (X \oplus Y)Z$, plus an OR gate |
| multi-output | one column and one K-map per output bit |
| unused inputs | don't-cares (X) |

Next up: **Combinational Circuits, Part 2**, which chains full adders into multi-bit adders and measures how fast they are.

---

## Check: Final

? Fill in the truth table of a full adder's outputs, with bits $X, Y$ and carry in $Z$ (outputs: carry out $C$, sum $S$).

**TruthTable:** X, Y, Z -> C, S
**Answer:** C = XY + XZ + YZ
**Answer:** S = X \oplus Y \oplus Z

**Explain:** $CS$ is the number of 1s in the row, written in 2 bits.

1. $C = 1$ when at least two inputs are $1$: rows $3, 5, 6, 7$.
2. $S = 1$ when an odd number of inputs are $1$: rows $1, 2, 4, 7$.
3. Check row $7$ ($111$): three 1s, and $3 = (11)_2$, so $C = 1$, $S = 1$.

So $C = \sum m(3, 5, 6, 7)$ and $S = \sum m(1, 2, 4, 7)$.
