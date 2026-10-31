## Welcome

Adders were the first ready-made block. Lecture 7 adds four more **MSI** (medium-scale integration) blocks that turn up all through a processor. This lesson covers three of them: **decoders**, **encoders** and **demultiplexers**. It follows Lecture 7 and its appendix on larger decoders and priority encoders.

This is Part 1 of a two-part series. Part 2 covers multiplexers. It assumes Combinational Circuits, Parts 1 and 2.

You will learn to:

- build a **decoder** and see that its outputs are the **minterms** of its inputs,
- add an **enable** input, and build larger decoders from smaller ones,
- implement any function with a decoder and an **OR** (or **NOR**) gate,
- build an **encoder** and a **priority encoder**,
- see that a **demultiplexer** is a decoder with enable.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| decoder, encoder | bộ giải mã, bộ mã hóa |
| demultiplexer (demux) | bộ phân kênh |
| enable input | ngõ vào cho phép |
| priority encoder | bộ mã hóa ưu tiên |
| active high, active low | tích cực mức cao, tích cực mức thấp |

---

## The Big Picture

1. An $n \times 2^n$ **decoder** turns an $n$-bit code into one high line out of $2^n$. Output $k$ is minterm $m_k$.
2. An **enable** $E$ switches the decoder on ($E = 1$) or forces every output to $0$.
3. **Decoder + OR**: OR the outputs of the function's minterms. **Decoder + NOR**: NOR the outputs of its maxterms.
4. An **encoder** does the reverse: exactly one of $2^n$ inputs is high, and it outputs that input's $n$-bit number. A **priority encoder** lets the highest input win.
5. A **demultiplexer** sends one data line to the output picked by the select lines. It is a decoder whose enable is the data.

---

## Decoders

Lec 7 pp.6–7: a code names an entity, like a name names a person. A **decoder** takes a code and identifies the entity: it converts $n$ input lines into (at most) $2^n$ output lines, exactly one of which is $1$.

**Example (p.7).** Four light bulbs have the codes $00$, $01$, $10$, $11$. A **2×4 decoder** with inputs $X, Y$ lights the bulb whose code is $XY$:

| $X$ | $Y$ | $F_0$ | $F_1$ | $F_2$ | $F_3$ |
|---|---|---|---|---|---|
| 0 | 0 | 1 | 0 | 0 | 0 |
| 0 | 1 | 0 | 1 | 0 | 0 |
| 1 | 0 | 0 | 0 | 1 | 0 |
| 1 | 1 | 0 | 0 | 0 | 1 |

Each output is a 2-variable **minterm** (p.8): $F_0 = X'Y'$, $F_1 = X'Y$, $F_2 = XY'$, $F_3 = XY$.

![2x4 decoder: X, Y and their complements feed four AND gates giving F0 = X'Y', F1 = X'Y, F2 = XY', F3 = XY](https://posh-nightingale-269.convex.site/dojo/figures/81354c96fc4b2b83.svg)

---

## Check: The 3×8 Decoder

? From Lec 7 p.9: a 3×8 decoder has inputs $x, y, z$ ($x$ is the MSB). Which output is $1$ when $xyz = 101$? Type its number.

**Answer:** 5

**Explain:** Read the input as a binary number; that number is the output that lights.

1. $xyz = 101_2 = 4 + 1 = 5$.
2. Output $F_5$ is the minterm $m_5 = xy'z$. It is $1$ only for $101$.

So output $5$ is $1$, and all the others are $0$. In general $F_k$ is the minterm $m_k$: $F_0 = x'y'z'$ up to $F_7 = xyz$.

---

## Check: How Many Lines?

? From Lec 7 p.10: how many output lines can a decoder for a **5-bit** code select?

**Answer:** 32

**Explain:** A decoder has one output line for each code value.

1. A 5-bit code has $2^5$ values.
2. $2^5 = 32$.

So a $5 \times 32$ decoder selects up to $32$ lines.

---

## Decoders With Enable

Decoders often have an **enable** input $E$ (Lec 7 p.36). The decoder works only when $E = 1$; when $E = 0$ every output is $0$.

| $E$ | $X$ | $Y$ | $F_0$ | $F_1$ | $F_2$ | $F_3$ |
|---|---|---|---|---|---|---|
| 1 | 0 | 0 | 1 | 0 | 0 | 0 |
| 1 | 0 | 1 | 0 | 1 | 0 | 0 |
| 1 | 1 | 0 | 0 | 0 | 1 | 0 |
| 1 | 1 | 1 | 0 | 0 | 0 | 1 |
| 0 | X | X | 0 | 0 | 0 | 0 |

So each output gains the factor $E$: $F_0 = EX'Y'$, $F_1 = EX'Y$, $F_2 = EXY'$, $F_3 = EXY$. In the circuit, each AND gate gets a third input, $E$.

Decoders may also have **negated** outputs. Normal outputs are **active high** (the chosen line is $1$). Negated outputs are **active low**: the chosen line is $0$ and all the others are $1$.

---

## Check: Fill the Enable Table

? Fill in the full truth table of the 2×4 decoder with enable. The inputs are $E, X, Y$, with $E$ as the MSB.

**TruthTable:** E, X, Y -> F0, F1, F2, F3
**Answer:** F0 = EX'Y'
**Answer:** F1 = EX'Y
**Answer:** F2 = EXY'
**Answer:** F3 = EXY

**Explain:** Split the table at $E$: off in the top half, normal decoder in the bottom half.

1. Rows $0$–$3$ have $E = 0$. Every output is $0$.
2. Rows $4$–$7$ have $E = 1$, so the decoder works on $XY$.
3. Row $4$ ($XY = 00$) lights $F_0$. Row $5$ ($01$) lights $F_1$.
4. Row $6$ ($10$) lights $F_2$. Row $7$ ($11$) lights $F_3$.

So each output column has exactly one 1, in rows $4, 5, 6, 7$ for $F_0, F_1, F_2, F_3$.

---

## Larger Decoders From Smaller Ones

Lec 7 pp.33–34 builds a **3×8 decoder** from two 2×4 decoders with enable and one inverter. The inputs $x, y$ go to **both** small decoders; the MSB $w$ chooses which one is on:

![3x8 decoder from two 2x4 decoders: x, y drive both; w enables the bottom one (F4 to F7) and w' through an inverter enables the top one (F0 to F3)](https://posh-nightingale-269.convex.site/dojo/figures/4a26d3ba49f40679.svg)

- $w = 0$: the top decoder is on (its $E = w' = 1$) and gives $F_0$ to $F_3 = w'x'y'$ to $w'xy$.
- $w = 1$: the bottom decoder is on and gives $F_4$ to $F_7 = wx'y'$ to $wxy$.

The input $w$ and its complement $w'$ select one of the two smaller decoders (p.32).

---

## Check: A 4×16 Decoder

? From Lec 7 p.35: build a 4×16 decoder with inputs $w, x, y, z$ from two 3×8 decoders with enable. Which is right?

1. $w, x, y$ go to both decoders; $z$ enables the second and $z'$ the first.
2. $x, y, z$ go to both decoders; $w$ enables the second (outputs $F_8$ to $F_{15}$) and $w'$ the first.
3. $w, x$ go to one decoder and $y, z$ to the other.
4. $x, y, z$ go to both decoders and both are always enabled.
5. Each decoder gets all four inputs.

**Correct:** 2

**Explain:** Copy the 3×8 build: the MSB picks the decoder, the other bits go to both.

1. The MSB $w$ splits the 16 codes in half: $0$–$7$ have $w = 0$, and $8$–$15$ have $w = 1$.
2. Within each half, $x, y, z$ pick one of 8 outputs. So $x, y, z$ go to both 3×8 decoders.
3. $w'$ enables the decoder for $F_0$ to $F_7$; $w$ enables the one for $F_8$ to $F_{15}$.

So option 2 is right. Option 1 uses the LSB $z$ to pick the half, but the halves $0$–$7$ and $8$–$15$ differ in $w$, not $z$. Option 4 would light two outputs at once.

---

## Check: Five Small Decoders

? Exercise from Lec 7 p.32: build a 4×16 decoder from **five** 2×4 decoders with enable and no other gates. Which design works?

1. One decoder decodes $w, x$; its four outputs enable four decoders that each decode $y, z$.
2. All five decode $y, z$, and $w$ enables them.
3. Four decoders decode $w, x$, and all four are enabled by output $0$ of a fifth decoder that decodes $y, z$.
4. Two decoders decode $w, x$ and three decode $y, z$.
5. It cannot be done without an inverter.

**Correct:** 1

**Explain:** Use one decoder to pick a group, and four decoders to pick the line inside it.

1. The first decoder takes $wx$ and makes one high line out of four.
2. Each of its outputs enables one of the four other decoders.
3. So exactly one of the four is on, and it decodes $yz$.
4. Code $wxyz$ lights output $4 \cdot (wx) + (yz)$. For example, $1001$ turns on decoder $wx = 10$, which lights its line $yz = 01$: output $9$.

So design 1 works. In design 3, all four $wx$ decoders switch on together when $yz = 00$, so four lines light at once, and none lights otherwise.

---

## Check: Adding an Enable

? Exercise from Lec 7 p.32: the 3×8 decoder built from two 2×4 decoders and an inverter has no enable of its own. How can it get an enable input $E$?

1. Connect $E$ to the input $x$.
2. Replace the inverter with an OR gate.
3. Feed $E$ to both enables and drop $w$.
4. Feed $Ew'$ to the top decoder's enable and $Ew$ to the bottom one's.
5. Add $E$ as a fourth select input.

**Correct:** 4

**Explain:** Each small decoder should be on only when $E = 1$ **and** $w$ picks it.

1. The top decoder is picked by $w'$. Its enable becomes $E \cdot w'$.
2. The bottom decoder is picked by $w$. Its enable becomes $E \cdot w$.
3. With $E = 0$, both enables are $0$, so every output is $0$.
4. With $E = 1$, the enables are $w'$ and $w$ again, so the decoder works as before.

So option 4 is right: AND the enable into each small decoder's enable line. Option 3 drops $w$, so both halves would light together.

---

## Implementing Functions With a Decoder

A decoder outputs **all** $2^n$ minterms of its $n$ inputs (Lec 7 p.11). A function in sum-of-minterms form is then just an **OR** of some outputs:

- the decoder makes the minterms,
- an OR gate adds the ones the function needs.

Any circuit with $n$ inputs and $m$ outputs can be built from one $n \times 2^n$ decoder and $m$ OR gates. This is a good choice when there are **many outputs** and each one has **few minterms**.

**Example (p.12): the full adder.** $S = \sum m(1, 2, 4, 7)$ and $C = \sum m(3, 5, 6, 7)$:

![Full adder from a 3x8 decoder: x, y, z on S2, S1, S0; outputs 1, 2, 4, 7 into an OR gate give S; outputs 3, 5, 6, 7 into an OR gate give C](https://posh-nightingale-269.convex.site/dojo/figures/ea0df597f6638003.svg)

Output $7$ feeds both OR gates: one decoder serves every output.

---

## Check: Which Outputs?

? A 3×8 decoder has inputs $A, B, C$ ($A$ is the MSB). Which outputs go into the OR gate for $F = AB' + BC$? Give the four output numbers.

**Input:** output
**Answer:** 3
**Input:** output
**Answer:** 4
**Input:** output
**Answer:** 5
**Input:** output
**Answer:** 7
**Order:** any

**Explain:** Turn $F$ into its minterm list; each minterm is one decoder output.

1. $AB'$ fixes $A = 1$, $B = 0$; $C$ is free. Rows $100, 101$: minterms $4, 5$.
2. $BC$ fixes $B = 1$, $C = 1$; $A$ is free. Rows $011, 111$: minterms $3, 7$.
3. So $F = \sum m(3, 4, 5, 7)$.

So outputs $3$, $4$, $5$ and $7$ feed the OR gate.

---

## Decoder With a NOR Gate

Lec 7 p.37 shows a second way. Take $f(Q, X, P) = \sum m(0, 1, 4, 6, 7) = \prod M(2, 3, 5)$.

- **Decoder + OR:** $f = m_0 + m_1 + m_4 + m_6 + m_7$, a 5-input OR.
- **Decoder + NOR:** $f$ is $0$ exactly on rows $2, 3, 5$, so $f = (m_2 + m_3 + m_5)'$, a 3-input NOR. This equals $M_2 \cdot M_3 \cdot M_5$.

Pick whichever needs the **smaller** gate: OR the minterms when the function has few 1s, NOR the maxterms when it has few 0s.

---

## Check: OR or NOR?

? $F(A, B, C) = \sum m(0, 1, 2, 3, 5, 6)$ is built from a 3×8 decoder and **one NOR gate**. How many inputs does the NOR gate need?

**Answer:** 2

**Explain:** A NOR gate takes the outputs of the rows where $F = 0$.

1. Rows $0$–$7$ minus the list $0, 1, 2, 3, 5, 6$ leaves rows $4$ and $7$.
2. So $F = 0$ only on rows $4, 7$: $F = (m_4 + m_7)'$.
3. That is a NOR of decoder outputs $4$ and $7$.

So the NOR gate needs $2$ inputs. The OR version would need 6.

---

## Check: The NOR Inputs

? From Lec 7 p.37: $f(Q, X, P) = \sum m(0, 1, 4, 6, 7)$ uses a 3×8 decoder and a NOR gate. Which decoder outputs feed the NOR gate?

**Input:** output
**Answer:** 2
**Input:** output
**Answer:** 3
**Input:** output
**Answer:** 5
**Order:** any

**Explain:** A NOR gate takes the outputs of the rows where $f = 0$.

1. Rows $0$–$7$ minus the list $0, 1, 4, 6, 7$ leaves rows $2, 3, 5$.
2. NOR those outputs: $(m_2 + m_3 + m_5)'$.
3. The NOR is $1$ exactly when none of outputs $2, 3, 5$ is high: rows $0, 1, 4, 6, 7$.

So outputs $2$, $3$ and $5$ feed the NOR gate.

---

## Encoders

**Encoding** is the reverse of decoding (Lec 7 p.13). Of a set of input lines, **exactly one** is high; the encoder outputs the code of that line. It has $2^n$ (or fewer) inputs, $n$ outputs, and is built from **OR gates**.

**Example (p.14): a 4-to-2 encoder.** Inputs $F_0$ to $F_3$, outputs $D_1D_0$:

| high input | $D_1$ | $D_0$ |
|---|---|---|
| $F_0$ | 0 | 0 |
| $F_1$ | 0 | 1 |
| $F_2$ | 1 | 0 |
| $F_3$ | 1 | 1 |

Every other input pattern never happens, so its outputs are don't-cares. The K-maps then give

$$D_0 = F_1 + F_3, \qquad D_1 = F_2 + F_3.$$

Read it straight off the table: $D_0$ is $1$ for the inputs whose number has a $1$ in bit 0.

---

## Check: Octal to Binary

? From Lec 7 pp.15–16: an 8-to-3 (octal-to-binary) encoder has inputs $D_0$ to $D_7$ and outputs $xyz$. Its output $z$ is an OR of four inputs. Which ones? Give their subscripts.

**Input:** $D$
**Answer:** 1
**Input:** $D$
**Answer:** 3
**Input:** $D$
**Answer:** 5
**Input:** $D$
**Answer:** 7
**Order:** any

**Explain:** $z$ is the last bit of the output code. OR the inputs whose number has last bit $1$.

1. The codes are $D_0 = 000$, $D_1 = 001$, …, $D_7 = 111$.
2. The last bit is $1$ for the odd numbers: $1, 3, 5, 7$.
3. So $z = D_1 + D_3 + D_5 + D_7$.

So the four inputs are $D_1, D_3, D_5, D_7$. In the same way, $y = D_2 + D_3 + D_6 + D_7$ and $x = D_4 + D_5 + D_6 + D_7$.

---

## Check: Two Inputs at Once

? In the 8-to-3 encoder ($x = D_4 + D_5 + D_6 + D_7$, $y = D_2 + D_3 + D_6 + D_7$, $z = D_1 + D_3 + D_5 + D_7$), inputs $D_3$ and $D_5$ are **both** $1$. What does it output?

1. $011$, the code of $D_3$
2. $101$, the code of $D_5$
3. $111$, the code of neither
4. $000$
5. $100$

**Correct:** 3

**Explain:** Put $D_3 = D_5 = 1$ into each OR gate.

1. $x = D_4 + D_5 + D_6 + D_7 = 1$, because of $D_5$.
2. $y = D_2 + D_3 + D_6 + D_7 = 1$, because of $D_3$.
3. $z = D_1 + D_3 + D_5 + D_7 = 1$, because of both.

So the output is $111$, option 3. It claims $D_7$ is high, which is wrong. A plain encoder assumes one input at a time; for more, you need a **priority encoder** (p.15).

---

## Priority Encoders

A **priority encoder** (Lec 7 p.39) gives each input a priority. If two or more inputs are $1$, the one with the **highest priority** wins. If all inputs are $0$, the input is **invalid**, and a third output $V$ (valid) says so.

**Example: a 4-to-2 priority encoder**, where $D_3$ has the highest priority:

| $D_0$ | $D_1$ | $D_2$ | $D_3$ | $x$ | $y$ | $V$ |
|---|---|---|---|---|---|---|
| 0 | 0 | 0 | 0 | X | X | 0 |
| 1 | 0 | 0 | 0 | 0 | 0 | 1 |
| X | 1 | 0 | 0 | 0 | 1 | 1 |
| X | X | 1 | 0 | 1 | 0 | 1 |
| X | X | X | 1 | 1 | 1 | 1 |

This is a **compact** table. An X in an **input** column means "either value": the row $X\,1\,0\,0$ stands for both $0100$ and $1100$. Once $D_1 = 1$ and nothing higher is on, $D_0$ doesn't matter. Expanded, the five rows give all 16.

---

## Check: Who Wins?

? In the 4-to-2 priority encoder above, $D_0 = 1$, $D_1 = 1$, $D_2 = 1$ and $D_3 = 0$. Give the outputs.

**Input:** $x =$
**Answer:** 1
**Input:** $y =$
**Answer:** 0
**Input:** $V =$
**Answer:** 1

**Explain:** Find the highest-priority input that is on, and output its code.

1. $D_3 = 0$, so it doesn't win.
2. $D_2 = 1$. It is the highest input that is on, so it wins.
3. $D_2$'s code is $2 = 10$: $x = 1$, $y = 0$.
4. At least one input is $1$, so the input is valid: $V = 1$.

So $x = 1$, $y = 0$, $V = 1$. $D_0$ and $D_1$ are ignored.

---

## Worked Example: Simplify the Priority Encoder

? Exercise from Lec 7 p.40: find simplified expressions for $x$, $y$ and $V$.

**Step:** **$V$.** The input is valid when at least one input is $1$: $V = D_0 + D_1 + D_2 + D_3$.

**Step:** **$x$.** From the table, $x = 1$ exactly in the last two rows: $D_2 = 1$ or $D_3 = 1$. So $x = D_2 + D_3$. (In the all-zero row $x$ is a don't-care, so $0$ is fine there.)

**Step:** **$y$, the last row.** $y = 1$ whenever $D_3 = 1$.

**Step:** **$y$, the third row.** $y = 1$ also when $D_1 = 1$ and $D_2 = D_3 = 0$. Since $D_3$ is already covered, $D_3 + D_1D_2'D_3' = D_3 + D_1D_2'$.

**Step:** **Check.** If $D_2 = 1$ and $D_3 = 0$, then $y = 0 + D_1 \cdot 0 = 0$: $D_2$ overrides $D_1$, as it should.

**Answer:** $x = D_2 + D_3$, $\quad y = D_3 + D_1D_2'$, $\quad V = D_0 + D_1 + D_2 + D_3$.

---

## Check: The Output $y$

? For the same priority encoder, write $D_0, D_1, D_2, D_3$ as $a, b, c, d$. Type a minimal SOP for $y$, which is $1$ for the input patterns $abcd$ = 0001, 0011, 0100, 0101, 0111, 1001, 1011, 1100, 1101, 1111.

**Logic:** a, b, c, d minimal sop
**Answer:** d + bc'

**Explain:** Sort the list into big groups, the same way a K-map would.

1. All 8 patterns with $d = 1$ are in the list. That is one group of 8: the term $d$.
2. Two patterns are left: $0100$ and $1100$.
3. In both, $b = 1$, $c = 0$, $d = 0$, and $a$ changes. With the $d = 1$ cells $0101$ and $1101$, they make a group of 4: the term $bc'$.

So $y = d + bc'$, which is $D_3 + D_1D_2'$.

---

## Demultiplexers

A **demultiplexer** (Lec 7 p.17) has one data input $D$, a set of **select** lines and several outputs. It sends $D$ to the one output that the select lines pick.

**Example: a 1-to-4 demux** with selects $S_1S_0$:

| $S_1$ | $S_0$ | $Y_0$ | $Y_1$ | $Y_2$ | $Y_3$ |
|---|---|---|---|---|---|
| 0 | 0 | $D$ | 0 | 0 | 0 |
| 0 | 1 | 0 | $D$ | 0 | 0 |
| 1 | 0 | 0 | 0 | $D$ | 0 |
| 1 | 1 | 0 | 0 | 0 | $D$ |

So $Y_0 = DS_1'S_0'$, $Y_1 = DS_1'S_0$, $Y_2 = DS_1S_0'$ and $Y_3 = DS_1S_0$.

Compare with the decoder with enable: $F_0 = EX'Y'$, and so on. They are the **same circuit** (p.18): the selects go to the decoder's inputs and the data $D$ goes to its enable $E$.

---

## Check: Demux From a Decoder

? From Lec 7 p.18: a 2×4 decoder with enable is used as a 1-to-4 demux. Its inputs are $A = S_1$ and $B = S_0$, and its enable is $E = D$. Fill in each output.

**Choose:**
| output | equals |
|---|---|
| $Y_0$ | [[$DS_1'S_0'$ {correct} / $DS_1S_0$ / $S_1'S_0'$ / $D'S_1'S_0'$]] |
| $Y_1$ | [[$DS_1'S_0$ {correct} / $DS_1S_0'$ / $S_1'S_0$ / $D + S_1'S_0$]] |
| $Y_2$ | [[$DS_1'S_0$ / $DS_1S_0'$ {correct} / $S_1S_0'$ / $D'S_1S_0'$]] |
| $Y_3$ | [[$DS_1S_0$ {correct} / $S_1S_0$ / $DS_1'S_0'$ / $D + S_1S_0$]] |

**Explain:** Output $k$ of a decoder with enable is $E \cdot m_k(A, B)$. Substitute $E = D$, $A = S_1$, $B = S_0$.

1. $Y_0 = E\,A'B' = D\,S_1'S_0'$.
2. $Y_1 = E\,A'B = D\,S_1'S_0$.
3. $Y_2 = E\,AB' = D\,S_1S_0'$.
4. $Y_3 = E\,AB = D\,S_1S_0$.

These are exactly the demux equations. The options without $D$ forget the enable; the options with $D'$ or $+$ change what the enable does.

---

## Last Questions: Decoders and Encoders

The next cards mix the whole lesson.

---

## Check: Last Questions

? A 3×8 decoder (inputs $A, B, C$) and **two** OR gates implement $F_1 = \sum m(0, 2, 7)$ and $F_2 = \sum m(2, 3, 4)$. Which decoder output is wired to **both** OR gates? Type its number.

**Answer:** 2

**Explain:** Each OR gate takes the outputs of its own function's minterms. Look for a shared number.

1. $F_1$'s OR gate takes outputs $0, 2, 7$.
2. $F_2$'s OR gate takes outputs $2, 3, 4$.
3. The only number in both lists is $2$.

So output $2$ is wired to both OR gates, as output $7$ is in the full adder.

---

## Check: Last Questions

? Which statement is **false**?

1. Each output of an $n \times 2^n$ decoder is a minterm of its $n$ inputs.
2. An encoder is built from OR gates.
3. A 1-to-4 demultiplexer is a 2×4 decoder whose enable carries the data.
4. With active-low outputs, the selected decoder line is $0$.
5. A plain 8-to-3 encoder gives the right code when two inputs are high at once.

**Correct:** 5

**Explain:** Test each statement against the lesson.

1. Output $k$ is the minterm $m_k$. True.
2. Each encoder output is an OR of inputs. True.
3. A demux is a decoder with $E = D$ (p.18). True.
4. Active low means the chosen line is $0$. True.
5. With two inputs high, a plain encoder ORs their codes. For $D_3$ and $D_5$ it outputs $111$, the code of $D_7$. **False.**

So option 5 is false. That is why priority encoders exist.

---

## Check: Last Questions

? Fill in the truth table of the 1-to-4 demux, with data $D$ and selects $A = S_1$, $B = S_0$. Take $D$ as the MSB.

**TruthTable:** D, A, B -> Y0, Y1, Y2, Y3
**Answer:** Y0 = DA'B'
**Answer:** Y1 = DA'B
**Answer:** Y2 = DAB'
**Answer:** Y3 = DAB

**Explain:** Split the table at $D$: no data in the top half, the selects route a $1$ in the bottom half.

1. Rows $0$–$3$ have $D = 0$. Every output is $0$.
2. Rows $4$–$7$ have $D = 1$. The selects $AB$ pick which output gets it.
3. Row $4$ ($AB = 00$) gives $Y_0 = 1$. Row $5$ ($01$) gives $Y_1 = 1$.
4. Row $6$ ($10$) gives $Y_2 = 1$. Row $7$ ($11$) gives $Y_3 = 1$.

It is the same table as the 2×4 decoder with enable.

---

## Wrap-Up

| Idea | Rule |
|---|---|
| $n \times 2^n$ decoder | one output per code; output $k$ = minterm $m_k$ |
| enable | outputs work only when $E = 1$: $F_k = E\,m_k$ |
| larger decoders | MSB (and its complement) enables one of two smaller decoders |
| decoder + OR | OR the outputs of the function's minterms |
| decoder + NOR | NOR the outputs of its maxterms (the rows where it is 0) |
| encoder | one high input in, its code out; OR gates |
| priority encoder | highest input wins; $V = 0$ when no input is on |
| demultiplexer | data to the selected output = decoder with $E = D$ |

Next up: **Multiplexers**, the data selectors that pick one input and can build any function on their own.

---

## Check: Final

? A 2×4 decoder with enable has $E = 1$ and inputs $X = 1$, $Y = 0$. Which output is $1$? Type its number.

**Answer:** 2

**Explain:** Check the enable first, then read the input as a number.

1. $E = 1$, so the decoder works normally.
2. $XY = 10_2 = 2$.
3. $F_2 = EXY' = 1 \cdot 1 \cdot 1 = 1$.

So output $2$ is $1$, and the others are $0$.
