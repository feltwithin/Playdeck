## Welcome

Boolean expressions become real hardware as **logic gates**: small circuits that compute AND, OR, NOT and a few more operations. This lesson draws circuits from expressions and reads expressions from circuits. It then shows how to build **any** circuit from just one kind of gate, NAND or NOR. It follows Lecture 4 (Logic Gates and Circuits), pages 4–17.

It assumes Boolean Algebra, Parts 1 and 2 (laws, DeMorgan, SOP and POS).

You will learn to:

- recognise the seven gates and fill in their truth tables,
- know **XOR** and **XNOR**, and the NAND/NOR equivalent symbols,
- draw a circuit for an expression, and find the expression of a circuit,
- build NOT, AND and OR from **NAND gates only** or **NOR gates only**,
- turn an SOP into a **NAND–NAND** circuit and a POS into a **NOR–NOR** circuit.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| logic gate | cổng logic |
| NAND, NOR | cổng NAND (VÀ-KHÔNG), NOR (HOẶC-KHÔNG) |
| XOR (exclusive OR), XNOR | cổng XOR (HOẶC loại trừ), XNOR |
| fan-in | số đầu vào của cổng |
| universal gate | cổng vạn năng |
| two-level circuit | mạch hai mức |

---

## The Big Picture

1. **Seven gates:** NOT, AND, OR, plus NAND (AND then NOT), NOR (OR then NOT), XOR (1 when the inputs differ) and XNOR (1 when they are equal).
2. **Expression ↔ circuit:** each operation is a gate and each literal is a wire. Precedence tells you which gate feeds which.
3. **Universal gates:** NAND alone can build NOT, AND and OR, and so can NOR. So any circuit can be built from one gate type.
4. **Two-level conversion:** an SOP (AND–OR) becomes NAND–NAND by swapping every gate for a NAND. A POS (OR–AND) becomes NOR–NOR by swapping every gate for a NOR. A single literal fed straight into the second level must be inverted.

---

## The Seven Gates

![The seven gate symbols NOT AND OR NAND NOR XOR XNOR](https://posh-nightingale-269.convex.site/dojo/figures/675b6ecf777e146d.svg)

| $A$ | $B$ | AND $AB$ | OR $A + B$ | NAND $(AB)'$ | NOR $(A + B)'$ | XOR $A \oplus B$ | XNOR $(A \oplus B)'$ |
|---|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 | 1 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 0 | 0 | 1 | 1 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 | 0 | 0 | 1 |

- A small circle (a **bubble**) on a gate means NOT. NAND is AND with a bubble; NOR is OR with a bubble.
- **XOR** is $1$ when the inputs are **different**: $A \oplus B = A'B + AB'$.
- **XNOR** is $1$ when the inputs are **equal**: $(A \oplus B)' = A'B' + AB$. Lec 4 p.7 also writes it $A \odot B$.

---

## Check: Gate Outputs

? Inputs $A = 1$ and $B = 1$ go into each gate. Which gate outputs $1$?

1. NAND
2. NOR
3. XOR
4. XNOR
5. NOT on $A$

**Correct:** 4

**Explain:** Put $A = 1$, $B = 1$ into each gate's rule.

1. NAND: $(1 \cdot 1)' = 1' = 0$.
2. NOR: $(1 + 1)' = 1' = 0$.
3. XOR: the inputs are equal, so $0$.
4. XNOR: the inputs are equal, so $1$.
5. NOT on $A$: $1' = 0$.

So only XNOR outputs $1$, option 4. XNOR is the "equal inputs" gate.

---

## Check: XOR

? Fill in the truth table of $F = A \oplus B \oplus C$. Work in two columns: first $G = A \oplus B$, then $F = G \oplus C$. Tap a cell to switch it between 0 and 1.

**TruthTable:** A, B, C -> G, F
**Answer:** G = A \oplus B
**Answer:** F = A \oplus B \oplus C

**Explain:** Fill $G = A \oplus B$ first, then XOR it with $C$.

1. $G$ is $1$ when $A \ne B$: $G = 0, 0, 1, 1, 1, 1, 0, 0$ down the rows.
2. XOR with $0$ copies, and XOR with $1$ flips. So $F = C$ where $G = 0$, and $F = C'$ where $G = 1$.
3. Rows $000, 001$ ($G = 0$): $F = C$: $0, 1$.
4. Rows $010, 011$ and $100, 101$ ($G = 1$): $F = C'$: $1, 0$ and $1, 0$.
5. Rows $110, 111$ ($G = 0$): $F = C$: $0, 1$.

So $F = 1$ in rows $001, 010, 100, 111$ (rows $1, 2, 4, 7$). The pattern: $F = 1$ exactly when an **odd** number of inputs are $1$. You will meet this again as the sum bit of a full adder.

---

## NAND and NOR, Drawn Two Ways

DeMorgan gives each of NAND and NOR a second symbol (Lec 4 p.6):

- NAND: $(AB)' = A' + B'$. So a NAND is the same as an **OR with bubbles on its inputs** (the "negative-OR").
- NOR: $(A + B)' = A'B'$. So a NOR is the same as an **AND with bubbles on its inputs** (the "negative-AND").

The rule: **moving the bubbles from the output to the inputs swaps AND with OR.** This is DeMorgan drawn as a picture, and it is the key to the NAND and NOR conversions later in this lesson.

---

## Check: The Negative-OR

? A gate is drawn as an OR gate with a bubble on each input (and no bubble on the output). Which gate is it the same as?

1. AND
2. NOR
3. NAND
4. XNOR
5. OR

**Correct:** 3

**Explain:** Write what the gate computes, then use DeMorgan.

1. The bubbles invert the inputs, so the OR receives $A'$ and $B'$.
2. The OR outputs $A' + B'$.
3. DeMorgan: $A' + B' = (AB)'$.
4. $(AB)'$ is AND followed by NOT: a NAND.

So the gate is a NAND, option 3. Option 2 (NOR) is the trap: the gate looks like an OR, but moving the bubbles to the output swaps OR for AND.

---

## Drawing a Circuit

To draw a circuit for an expression (Lec 4 pp.8–9):

1. Each complemented variable $x'$ needs a NOT gate, unless complemented inputs are already available.
2. Each product term is an AND gate. Each sum is an OR gate.
3. Follow precedence: NOT first, then AND, then OR. An inner gate's output wires into the outer gate.

The number of inputs of a gate is its **fan-in**. $F_1 = xyz'$ uses one 3-input AND (fan-in 3) and one NOT.

**Example (p.9).** $F_2 = x + y'z$: NOT on $y$, a 2-input AND for $y'z$, and a 2-input OR for $x + (y'z)$. That is 3 gates.

An SOP always gives a **two-level** circuit: a level of AND gates feeding one OR gate (plus input inverters).

---

## Check: Count the Gates

? From Lec 4 p.9: how many gates does $F_3 = xy' + x'z$ need, if only $x$, $y$ and $z$ are available (no complemented inputs)?

**Answer:** 5

**Explain:** Count one gate for each NOT, each product and each sum.

1. NOT gates: $y'$ and $x'$ each need one. That is 2.
2. AND gates: $xy'$ and $x'z$ each need one. That is 2.
3. OR gate: one OR adds the two products. That is 1.

So the circuit needs $2 + 2 + 1 = 5$ gates. If $x'$ and $y'$ were already available as inputs, it would need only 3.

---

## Analysing a Circuit

To find the expression of a circuit (Lec 4 p.10), work **from the inputs to the output**. Label the output of every gate with its expression, one gate at a time.

![A and B each inverted into an AND; the AND and C into an OR; the OR inverted to give F4](https://posh-nightingale-269.convex.site/dojo/figures/a440800bdeb3014c.svg)

For this circuit from Lec 4 p.10:

1. The two NOT gates give $A'$ and $B'$.
2. The AND gives $A'B'$.
3. The OR adds $C$: $A'B' + C$.
4. The last NOT complements everything: $F_4 = (A'B' + C)'$.

---

## Check: Simplify the Analysed Circuit

? Simplify $F_4 = (A'B' + C)'$ from the circuit above to a minimal sum of products.

**Logic:** A, B, C minimal sop
**Answer:** AC' + BC'

**Explain:** Apply DeMorgan from the outside in, then multiply out.

1. The outer bar covers an OR: $(A'B' + C)' = (A'B')' \cdot C'$.
2. The inner bar covers an AND: $(A'B')' = A'' + B'' = A + B$.
3. So $F_4 = (A + B)\,C'$.
4. Distribute: $F_4 = AC' + BC'$.

So $F_4 = AC' + BC'$. The original circuit has 5 gates. $(A + B)C'$ needs only 3: a NOT on $C$, an OR and an AND.

---

## Universal Gates: NAND

A gate is **universal** if NOT, AND and OR can all be built from it alone. Then **any** circuit can be built from it (Lec 4 pp.11–12). NAND is universal:

![NOT, AND and OR built from NAND gates only](https://posh-nightingale-269.convex.site/dojo/figures/2ca9a0fe61f0ad79.svg)

- **NOT:** tie both inputs together: $(x \cdot x)' = x'$.
- **AND:** a NAND followed by a NAND-inverter: $((xy)')' = xy$.
- **OR:** invert each input, then NAND: $(x' \cdot y')' = x + y$, by DeMorgan.

---

## Universal Gates: NOR

NOR is universal too (Lec 4 p.13). Each build is the dual of the NAND one:

![NOT, OR and AND built from NOR gates only](https://posh-nightingale-269.convex.site/dojo/figures/62267f1676bf5d85.svg)

- **NOT:** tie both inputs together: $(x + x)' = x'$.
- **OR:** a NOR followed by a NOR-inverter: $((x + y)')' = x + y$.
- **AND:** invert each input, then NOR: $(x' + y')' = xy$, by DeMorgan.

---

## Check: How Many NANDs?

? How many 2-input NAND gates does it take to build a 2-input OR gate?

**Answer:** 3

**Explain:** Build OR as "invert each input, then NAND".

1. Make $x'$: a NAND with both inputs tied to $x$. That is 1 gate.
2. Make $y'$: a NAND with both inputs tied to $y$. That is 1 gate.
3. NAND the two results: $(x' \cdot y')' = x'' + y'' = x + y$. That is 1 gate.

So a 2-input OR takes $1 + 1 + 1 = 3$ NAND gates.

---

## Check: A NOR Build

? A circuit feeds $x$ into a NOR-inverter, $y$ into another NOR-inverter, and both results into a NOR gate. What does it compute?

1. $x + y$
2. $xy$
3. $(xy)'$
4. $x'y'$
5. $x \oplus y$

**Correct:** 2

**Explain:** Label each gate's output, from the inputs to the output.

1. The two NOR-inverters give $x'$ and $y'$.
2. The last NOR gives $(x' + y')'$.
3. DeMorgan: $(x' + y')' = x'' \cdot y'' = xy$.

So the circuit computes $xy$, option 2. It is the AND build from the NOR card. Option 4, $x'y'$, forgets that the inputs were already inverted.

---

## SOP to NAND–NAND

Any SOP circuit (AND gates into an OR gate) can be turned into **NAND gates only** (Lec 4 pp.14–15). Take $F = AB + C'D + E$:

![F = AB + C'D + E as AND gates into an OR gate](https://posh-nightingale-269.convex.site/dojo/figures/a9067da8a8c3df56.svg)

The steps:

1. Draw the AND–OR circuit.
2. Put two bubbles (NOT NOT) on each wire between the levels. Two bubbles cancel, so nothing changes.
3. Each AND with a bubble on its output is now a **NAND**. The OR with bubbles on all its inputs is a negative-OR, which is also a **NAND**.
4. A literal that goes **straight** into the second level (here $E$) keeps its bubble, so it must be inverted: feed in $E'$.

![F = AB + C'D + E as NAND gates into a NAND gate, with E inverted](https://posh-nightingale-269.convex.site/dojo/figures/6b8b68c246a40d55.svg)

Check with DeMorgan: $\big((AB)' \cdot (C'D)' \cdot E''\big)' = AB + C'D + E$.

---

## POS to NOR–NOR

The dual works for a POS (Lec 4 pp.16–17). Take $G = (A + B)(C' + D)E$:

![G = (A+B)(C'+D)E as OR gates into an AND gate](https://posh-nightingale-269.convex.site/dojo/figures/9b33c4324bf98ca7.svg)

1. Draw the OR–AND circuit.
2. Put two bubbles on each wire between the levels.
3. Each OR with an output bubble is a **NOR**. The AND with input bubbles is a negative-AND, which is also a **NOR**.
4. A literal fed straight into the second level is inverted: feed in $E'$.

![G = (A+B)(C'+D)E as NOR gates into a NOR gate, with E inverted](https://posh-nightingale-269.convex.site/dojo/figures/a850cfb6458a7513.svg)

So: **SOP → NAND–NAND, POS → NOR–NOR.** The circuit's shape stays the same; only the gate type changes.

---

## Check: NAND–NAND

? $F = xy + x'z$ is built as a NAND–NAND circuit. What do the two first-level NAND gates output?

1. $(xy)'$ and $(x'z)'$
2. $xy$ and $x'z$
3. $x + y$ and $x' + z$
4. $(x + y)'$ and $(x' + z)'$
5. $x'y'$ and $xz'$

**Correct:** 1

**Explain:** In the SOP → NAND–NAND conversion, each first-level AND becomes a NAND.

1. The AND for $xy$ becomes a NAND, which outputs $(xy)'$.
2. The AND for $x'z$ becomes a NAND, which outputs $(x'z)'$.
3. Check the second level: $\big((xy)' \cdot (x'z)'\big)' = xy + x'z$ by DeMorgan.

So the first level outputs $(xy)'$ and $(x'z)'$, option 1. Option 2 forgets the bubbles: those are the AND outputs before the conversion. Option 4 complements sums, which is the NOR–NOR form of a POS.

---

## Check: The Lonely Literal

? $F = AB + C$ is converted to NAND gates only, in two levels. What goes into the second-level NAND?

1. $(AB)'$ and $C'$
2. $(AB)'$ and $C$
3. $AB$ and $C$
4. $AB$ and $C'$
5. $(A + B)'$ and $C'$

**Correct:** 1

**Explain:** Convert the AND, then handle the literal that skips the first level.

1. The AND for $AB$ becomes a NAND, which delivers $(AB)'$.
2. $C$ has no first-level gate. It goes straight into the second level, so it keeps a bubble: feed in $C'$.
3. Check: $\big((AB)' \cdot C'\big)' = AB + C'' = AB + C$.

So the second NAND gets $(AB)'$ and $C'$, option 1. Option 2 forgets to invert $C$: it would compute $AB + C'$.

---

## Exam Warm-up

? A circuit feeds $A$ and $B$ into a NOR gate, and the NOR output and $C$ into a NAND gate. Type the output as an expression.

**Logic:** A, B, C
**Answer:** A + B + C'

**Explain:** Label each gate's output, then simplify with DeMorgan.

1. The NOR outputs $(A + B)'$.
2. The NAND takes $(A + B)'$ and $C$, so it outputs $\big((A + B)' \cdot C\big)'$.
3. DeMorgan on the NAND: $(A + B)'' + C'$.
4. Involution: $(A + B)'' = A + B$.

So the output is $A + B + C'$. Any equal expression is accepted.

---

## Exam Warm-up

? Which statement is **false**?

1. NAND and NOR are both universal gates.
2. A NAND with its inputs tied together is a NOT gate.
3. A POS circuit can be built from NOR gates only, in two levels.
4. An AND with bubbles on its inputs is a NAND.
5. XOR outputs 1 when its two inputs differ.

**Correct:** 4

**Explain:** Test each statement against the rules in this lesson.

1. NAND and NOR both build NOT, AND and OR, so both are universal. True.
2. $(x \cdot x)' = x'$, so a NAND with tied inputs is a NOT. True.
3. POS → NOR–NOR is a two-level conversion. True.
4. An AND with bubbles on its inputs computes $A'B' = (A + B)'$. That is NOR, not NAND. **False.**
5. XOR is the "inputs differ" gate. True.

So option 4 is false. The fix: an **OR** with bubbles on its inputs is a NAND.

---

## Wrap-Up

| Gate | Output | Note |
|---|---|---|
| NAND | $(AB)'$ | $= A' + B'$ (negative-OR); universal |
| NOR | $(A + B)'$ | $= A'B'$ (negative-AND); universal |
| XOR | $A \oplus B = A'B + AB'$ | 1 when inputs differ; odd number of 1s |
| XNOR | $(A \oplus B)' = A'B' + AB$ | 1 when inputs are equal |

- **Analyse** a circuit from the inputs to the output, labelling every gate.
- **NAND-only:** NOT $= (xx)'$, AND $= ((xy)')'$, OR $= (x'y')'$. **NOR-only:** the duals.
- **SOP → NAND–NAND**, **POS → NOR–NOR**: same shape; invert any literal that goes straight into the second level.

Next up: **Karnaugh Maps, Part 1**, a faster way to simplify.

---

## Final Check

? A circuit feeds $x$ and $y$ into a NAND gate, and feeds $x$ and the NAND output into a second NAND gate. Simplify the output to a minimal sum of products.

**Logic:** x, y minimal sop
**Answer:** x'+ y

**Explain:** Label each NAND's output, then simplify the inside before the last bar.

1. The first NAND outputs $(xy)'$. DeMorgan: $(xy)' = x' + y'$.
2. The second NAND takes $x$ and $x' + y'$, so it outputs $\big(x(x' + y')\big)'$.
3. Distribute inside: $x(x' + y') = xx' + xy' = 0 + xy' = xy'$.
4. So the output is $(xy')'$. DeMorgan: $(xy')' = x' + y'' = x' + y$.

So the output is $x' + y$.
