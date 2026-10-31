## Welcome

A demultiplexer sends one input to one of many outputs. A **multiplexer** does the reverse: it picks one of many inputs and sends it to a single output. This lesson builds multiplexers, chains them into larger ones, and uses them to implement any Boolean function. It follows Lecture 7, pages 19–25 and the appendix pages 41–49.

This is Part 2 of a two-part series. It assumes Part 1 (decoders, encoders and demultiplexers).

You will learn to:

- write the output of a $2^n$:1 multiplexer as a sum of products,
- build a multiplexer from a decoder, and larger multiplexers from smaller ones,
- implement an $n$-variable function on a $2^n$:1 multiplexer,
- implement it on a **smaller** $2^{n-1}$:1 multiplexer by feeding a variable to the data lines.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| multiplexer (mux) | bộ dồn kênh |
| data selector | bộ chọn dữ liệu |
| selection lines | đường chọn |
| data input lines | đường dữ liệu vào |
| IC package (chip) | vi mạch đóng gói |

---

## The Big Picture

1. A $2^n$:1 **mux** has $2^n$ data inputs, $n$ selection lines and one output. The selects $S_{n-1} \ldots S_0$, read as a number $k$, send $I_k$ to the output.
2. Its output is the sum of (minterm of the selects) × (data line): $Y = \sum m_k I_k$.
3. A $2^n$:1 mux is an $n \times 2^n$ decoder with one data line added to each AND gate, plus an OR gate.
4. **Function on a $2^n$:1 mux:** the variables go to the selects; put $1$ on $I_k$ if $m_k$ is a minterm, else $0$.
5. **Function on a $2^{n-1}$:1 mux:** keep the last variable back. Each data line becomes $0$, $1$, that variable or its complement.

---

## Multiplexers

Lec 7 p.19: a multiplexer has

- a number of **input** lines,
- a number of **selection** lines,
- one **output** line.

It steers one of $2^n$ inputs to the output using $n$ selection lines, so it is also called a **data selector**.

**Example (p.20): a 4-to-1 mux.**

| $S_1$ | $S_0$ | $Y$ |
|---|---|---|
| 0 | 0 | $I_0$ |
| 0 | 1 | $I_1$ |
| 1 | 0 | $I_2$ |
| 1 | 1 | $I_3$ |

The selects spell the **number** of the input that gets through: $S_1S_0 = 10$ sends $I_2$.

An application (p.23): several devices **share one communication line**. The mux picks which source uses the line at any moment.

---

## Check: Count the Lines

? From Lec 7 p.19: a multiplexer has **5** selection lines. How many data inputs can it choose between?

**Answer:** 32

**Explain:** The selection lines spell a number, and each number picks one input.

1. 5 selection lines spell $2^5$ different numbers.
2. $2^5 = 32$.

So the mux chooses between $32$ data inputs: it is a 32:1 mux.

---

## The Mux as a Sum of Products

Lec 7 p.21 describes the output as the "sum of the (product of data lines and selection lines)". Each data line is ANDed with the minterm of the selects that picks it:

$$Y = S_1'S_0'I_0 + S_1'S_0I_1 + S_1S_0'I_2 + S_1S_0I_3 = m_0I_0 + m_1I_1 + m_2I_2 + m_3I_3.$$

For any select value exactly one minterm is $1$, so exactly one data line reaches $Y$.

The circuit (p.22) is a **2×4 decoder** (the four select minterms) with one data line added to each AND gate, and an OR gate:

![4:1 multiplexer: four 3-input AND gates, each taking one minterm of S1, S0 and one data input I0 to I3, feed an OR gate giving Y](https://posh-nightingale-269.convex.site/dojo/figures/8165b31eec7400c8.svg)

In general, a $2^n$:1 mux is an $n \times 2^n$ decoder with $2^n$ input lines added, one to each AND gate (p.21).

---

## Check: The 2-to-1 Mux

? A 2:1 mux has select $S$ and data inputs $A$ (picked when $S = 0$) and $B$ (picked when $S = 1$). Fill in its truth table, with $S$ as the MSB.

**TruthTable:** S, A, B -> Y
**Answer:** Y = S'A + SB

**Explain:** Split the table at $S$: the top half copies $A$, the bottom half copies $B$.

1. Rows $0$–$3$ have $S = 0$, so $Y = A$.
2. $A = 1$ in rows $010$ and $011$. So $Y = 0, 0, 1, 1$ there.
3. Rows $4$–$7$ have $S = 1$, so $Y = B$.
4. $B = 1$ in rows $101$ and $111$. So $Y = 0, 1, 0, 1$ there.

So $Y = 1$ in rows $2, 3, 5, 7$. That is $Y = S'A + SB$: one minterm of $S$ per data line.

---

## Check: The 4-to-1 Output

? From Lec 7 p.21: fill in the output of the 4:1 mux.

**Choose:**
$Y = $ [[$S_1S_0$ / $S_1'S_0'$ {correct} / $S_1'S_0$ / $S_1S_0'$]]$\,I_0$ $+$ [[$S_1'S_0$ {correct} / $S_1S_0'$ / $S_1S_0$ / $S_1'S_0'$]]$\,I_1$ $+$ [[$S_1'S_0$ / $S_1S_0'$ {correct} / $S_1S_0$ / $S_1'S_0'$]]$\,I_2$ $+$ [[$S_1S_0$ {correct} / $S_1'S_0'$ / $S_1'S_0$ / $S_1S_0'$]]$\,I_3$

**Explain:** $I_k$ gets through when $S_1S_0$ spells $k$, so it is ANDed with the minterm $m_k$ of the selects.

1. $I_0$: $S_1S_0 = 00$, so $S_1'S_0'$.
2. $I_1$: $S_1S_0 = 01$, so $S_1'S_0$.
3. $I_2$: $S_1S_0 = 10$, so $S_1S_0'$.
4. $I_3$: $S_1S_0 = 11$, so $S_1S_0$.

So $Y = S_1'S_0'I_0 + S_1'S_0I_1 + S_1S_0'I_2 + S_1S_0I_3$.

---

## Larger Multiplexers

Larger muxes can be built from smaller ones (Lec 7 p.41). Watch where each select line goes.

**8:1 from two 4:1 and one 2:1.** $S_1S_0$ go to **both** 4:1 muxes; the MSB $S_2$ picks between them.

![8:1 multiplexer: two 4:1 muxes on I0-I3 and I4-I7, both selected by S1 S0, feed a 2:1 mux selected by S2](https://posh-nightingale-269.convex.site/dojo/figures/9780f2f855f7d30d.svg)

When $S_2S_1S_0 = 110$ (p.42): each 4:1 mux picks its input number $10_2 = 2$, so they pass $I_2$ and $I_6$. Then $S_2 = 1$ picks the lower one: $Y = I_6$.

**8:1 from four 2:1 and one 4:1** (p.43). Now the **LSB** goes first: four 2:1 muxes on $S_0$ choose from the pairs $(I_0, I_1)$, $(I_2, I_3)$, $(I_4, I_5)$, $(I_6, I_7)$, and a 4:1 mux on $S_2S_1$ picks one pair.

**16:1 from five 4:1** (p.44): four 4:1 muxes on $S_1S_0$, then one 4:1 mux on $S_3S_2$.

---

## Check: Follow the Selects

? In the 8:1 mux built from four 2:1 muxes (on $S_0$) and one 4:1 mux (on $S_2S_1$), the selects are $S_2S_1S_0 = 101$. Which input reaches $Y$? Type its number.

**Answer:** 5

**Explain:** Follow the selects level by level: $S_0$ first, then $S_2S_1$.

1. $S_0 = 1$, so each 2:1 mux passes the **odd** input of its pair: $I_1$, $I_3$, $I_5$, $I_7$.
2. $S_2S_1 = 10 = 2$, so the 4:1 mux picks its input number 2. Counting from 0, that is the third pair's output: $I_5$.

So $I_5$ reaches $Y$. That's a good check: however the mux is built, selects $101 = 5$ must give $I_5$.

---

## Check: How Many Small Muxes?

? Using the method of Lec 7 p.44, how many **4:1** muxes do you need to build a **64:1** mux?

**Answer:** 21

**Explain:** Each level of 4:1 muxes cuts the number of lines by 4. Keep dividing until one line is left.

1. Level 1 (on $S_1S_0$): $64 \div 4 = 16$ muxes, giving 16 lines.
2. Level 2 (on $S_3S_2$): $16 \div 4 = 4$ muxes, giving 4 lines.
3. Level 3 (on $S_5S_4$): $4 \div 4 = 1$ mux, giving the output.

So you need $16 + 4 + 1 = 21$ muxes. For 16:1 the same count gives $4 + 1 = 5$, as on p.44.

---

## The Mux IC Package

Some chips hold several multiplexers that **share** their selection and enable inputs (Lec 7 p.49). One package has four 2:1 muxes: outputs $Y_0$ to $Y_3$ pick from $A_0$ to $A_3$ or $B_0$ to $B_3$.

| $E'$ | $S$ | output $Y$ |
|---|---|---|
| 1 | X | all 0s |
| 0 | 0 | select $A$ |
| 0 | 1 | select $B$ |

The enable is **active low** (written $E'$): the chip works only when $E' = 0$. So it picks a whole 4-bit word, $A$ or $B$, at once.

---

## Check: The Quad Mux Chip

? In the package of Lec 7 p.49, $A = 1010$ and $B = 0110$. Give the 4-bit output $Y_3Y_2Y_1Y_0$ in each case.

**Input:** $E' = 0$, $S = 1$: $Y =$
**Answer:** 0110
**Input:** $E' = 1$, $S = 0$: $Y =$
**Answer:** 0000

**Explain:** Check the active-low enable first, then the select.

1. $E' = 0$: the chip is on. $S = 1$ selects word $B$, so $Y = 0110$.
2. $E' = 1$: the chip is off. Every output is $0$, whatever $S$ is, so $Y = 0000$.

Active low means the chip works when the enable is **0**, not 1.

---

## Functions on a $2^n$:1 Mux

A $2^n$:1 mux can implement **any** function of $n$ variables (Lec 7 p.24):

1. Write the function in sum-of-minterms form.
2. Connect the $n$ variables to the $n$ selection lines (MSB to the top select).
3. Put $1$ on data line $I_k$ if $m_k$ is a minterm of the function, and $0$ otherwise.

**Example (pp.24–25).** $F(A, B, C) = A'B'C + A'BC + AB'C + ABC' = \sum m(1, 3, 5, 6)$ on an 8:1 mux: $I_1 = I_3 = I_5 = I_6 = 1$ and the other four inputs are $0$.

Why it works (p.25): the output is $m_0I_0 + m_1I_1 + \ldots + m_7I_7$. With those inputs it becomes $m_1 + m_3 + m_5 + m_6$, which is $F$.

---

## Check: Wire the 8:1 Mux

? $F(A, B, C) = \sum m(0, 2, 3, 7)$ is built on an 8:1 mux with $A, B, C$ on $S_2, S_1, S_0$. Give each data input.

**Choose:**
| input | $I_0$ | $I_1$ | $I_2$ | $I_3$ | $I_4$ | $I_5$ | $I_6$ | $I_7$ |
|---|---|---|---|---|---|---|---|---|
| value | [[0 / 1 {correct}]] | [[0 {correct} / 1]] | [[0 / 1 {correct}]] | [[0 / 1 {correct}]] | [[0 {correct} / 1]] | [[0 {correct} / 1]] | [[0 {correct} / 1]] | [[0 / 1 {correct}]] |

**Explain:** Data line $I_k$ gets a $1$ if $m_k$ is a minterm of $F$, and a $0$ if not.

1. The minterms are $0, 2, 3, 7$. So $I_0 = I_2 = I_3 = I_7 = 1$.
2. Every other line is $0$: $I_1 = I_4 = I_5 = I_6 = 0$.
3. Check: $Y = m_0I_0 + \ldots + m_7I_7 = m_0 + m_2 + m_3 + m_7 = F$.

---

## Using a Smaller Mux

A **single** $2^{n-1}$:1 mux is enough for a function of $n$ variables (Lec 7 p.45). The trick: keep one variable back and feed it to the **data** lines.

Procedure (pp.47–48):

1. Write the function in sum-of-minterms form.
2. Keep one variable (the least significant, here $C$) for the data lines; use the rest ($A$, $B$) as selects.
3. Group the truth-table rows in **pairs** with the same select values. In each pair, compare $F$ with $C$:

| $F$ when $C = 0$, $C = 1$ | data input |
|---|---|
| 0, 0 | $0$ |
| 1, 1 | $1$ |
| 0, 1 | $C$ |
| 1, 0 | $C'$ |

**Example (p.46).** $F(A, B, C) = \sum m(0, 1, 3, 6)$:

| $AB$ | rows | $F$ | input |
|---|---|---|---|
| 00 | $m_0, m_1$ | 1, 1 | $1$ |
| 01 | $m_2, m_3$ | 0, 1 | $C$ |
| 10 | $m_4, m_5$ | 0, 0 | $0$ |
| 11 | $m_6, m_7$ | 1, 0 | $C'$ |

![4:1 multiplexer with data inputs 1, C, 0, C' and selects A, B, giving F](https://posh-nightingale-269.convex.site/dojo/figures/9bd70144082a9f23.svg)

---

## Check: The Slide's Function

? From Lec 7 p.45: implement $F(A, B, C) = \sum m(1, 3, 5, 6)$ on a **4:1** mux with $A, B$ on the selects. Give each data input.

**Choose:**
| $AB$ | 00 | 01 | 10 | 11 |
|---|---|---|---|---|
| input | [[0 / 1 / $C$ {correct} / $C'$]] | [[0 / 1 / $C$ {correct} / $C'$]] | [[0 / 1 / $C$ {correct} / $C'$]] | [[0 / 1 / $C$ / $C'$ {correct}]] |

**Explain:** Pair the rows by $AB$, read $F$ for $C = 0$ and $C = 1$, and match it to $0$, $1$, $C$ or $C'$.

1. $AB = 00$: $m_0, m_1$ give $F = 0, 1$. $F$ copies $C$, so the input is $C$.
2. $AB = 01$: $m_2, m_3$ give $F = 0, 1$. Input $C$.
3. $AB = 10$: $m_4, m_5$ give $F = 0, 1$. Input $C$.
4. $AB = 11$: $m_6, m_7$ give $F = 1, 0$. $F$ is the opposite of $C$, so the input is $C'$.

So the inputs are $C, C, C, C'$.

---

## Check: Your Turn

? Implement $F(A, B, C) = \sum m(2, 3, 4, 7)$ on a 4:1 mux with $A, B$ on the selects. Give each data input.

**Choose:**
| $AB$ | 00 | 01 | 10 | 11 |
|---|---|---|---|---|
| input | [[0 {correct} / 1 / $C$ / $C'$]] | [[0 / 1 {correct} / $C$ / $C'$]] | [[0 / 1 / $C$ / $C'$ {correct}]] | [[0 / 1 / $C$ {correct} / $C'$]] |

**Explain:** Pair the rows by $AB$, read $F$ for $C = 0$ and $C = 1$, and match it to $0$, $1$, $C$ or $C'$.

1. $AB = 00$: $m_0, m_1$ give $F = 0, 0$. Input $0$.
2. $AB = 01$: $m_2, m_3$ give $F = 1, 1$. Input $1$.
3. $AB = 10$: $m_4, m_5$ give $F = 1, 0$. Input $C'$.
4. $AB = 11$: $m_6, m_7$ give $F = 0, 1$. Input $C$.

So the inputs are $0, 1, C', C$.

---

## Worked Example: Four Variables on an 8:1 Mux

? Implement $F(A, B, C, D) = \sum m(1, 3, 4, 11, 12, 13, 14, 15)$ on an **8:1** mux.

**Step:** **Split the variables.** $A, B, C$ go to the selects $S_2, S_1, S_0$. $D$, the least significant, is kept for the data lines.

**Step:** **Pair the rows.** Select value $k$ covers minterms $2k$ ($D = 0$) and $2k + 1$ ($D = 1$).

**Step:** **Inputs $I_0$ to $I_3$.** $m_0, m_1$: $0, 1 \to D$. $m_2, m_3$: $0, 1 \to D$. $m_4, m_5$: $1, 0 \to D'$. $m_6, m_7$: $0, 0 \to 0$.

**Step:** **Inputs $I_4$ to $I_7$.** $m_8, m_9$: $0, 0 \to 0$. $m_{10}, m_{11}$: $0, 1 \to D$. $m_{12}, m_{13}$: $1, 1 \to 1$. $m_{14}, m_{15}$: $1, 1 \to 1$.

**Step:** **Check one row.** $ABCD = 0100$ is $m_4$, a minterm. The selects $010$ pick $I_2 = D' = 1$. Correct.

**Answer:** $I_0, \ldots, I_7 = D, D, D', 0, 0, D, 1, 1$.

---

## Check: Four Variables

? Implement $G(A, B, C, D) = \sum m(0, 5, 6, 7, 9, 10, 14)$ on an 8:1 mux with $A, B, C$ on the selects and $D$ on the data lines.

**Choose:**
| $ABC$ | 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 |
|---|---|---|---|---|---|---|---|---|
| input | [[0 / 1 / $D$ / $D'$ {correct}]] | [[0 {correct} / 1 / $D$ / $D'$]] | [[0 / 1 / $D$ {correct} / $D'$]] | [[0 / 1 {correct} / $D$ / $D'$]] | [[0 / 1 / $D$ {correct} / $D'$]] | [[0 / 1 / $D$ / $D'$ {correct}]] | [[0 {correct} / 1 / $D$ / $D'$]] | [[0 / 1 / $D$ / $D'$ {correct}]] |

**Explain:** Select value $k$ covers the pair $m_{2k}$ ($D = 0$) and $m_{2k+1}$ ($D = 1$). Read $G$ for each pair.

1. $ABC = 000$: $m_0, m_1$ give $1, 0$. Input $D'$.
2. $001$: $m_2, m_3$ give $0, 0$. Input $0$.
3. $010$: $m_4, m_5$ give $0, 1$. Input $D$.
4. $011$: $m_6, m_7$ give $1, 1$. Input $1$.
5. $100$: $m_8, m_9$ give $0, 1$. Input $D$.
6. $101$: $m_{10}, m_{11}$ give $1, 0$. Input $D'$.
7. $110$: $m_{12}, m_{13}$ give $0, 0$. Input $0$.
8. $111$: $m_{14}, m_{15}$ give $1, 0$. Input $D'$.

So the inputs are $D', 0, D, 1, D, D', 0, D'$.

---

## Last Questions: Multiplexers

The next cards mix the whole lesson.

---

## Check: Last Questions

? A 4:1 mux has $A, B$ on its selects and data inputs $I_0 = 0$, $I_1 = 1$, $I_2 = 1$, $I_3 = 0$. Type the function it computes as an expression in $A$ and $B$.

**Logic:** A, B
**Answer:** A \oplus B

**Explain:** Read the mux backwards: each data line that is $1$ gives one minterm.

1. $I_1 = 1$: $F = 1$ for $AB = 01$, the minterm $A'B$.
2. $I_2 = 1$: $F = 1$ for $AB = 10$, the minterm $AB'$.
3. $I_0 = I_3 = 0$: $F = 0$ for $AB = 00$ and $11$.

So $F = A'B + AB' = A \oplus B$.

---

## Check: Last Questions

? Which statement is **false**?

1. A $2^n$:1 mux is an $n \times 2^n$ decoder with a data line added to each AND gate, plus an OR gate.
2. Any function of $n$ variables fits on one $2^{n-1}$:1 mux.
3. In the 8:1 mux built from two 4:1 muxes and a 2:1 mux, $S_2$ goes to the 2:1 mux.
4. Each data input of the smaller mux is $0$, $1$, the kept variable or its complement.
5. A 16:1 mux needs four 4:1 muxes.

**Correct:** 5

**Explain:** Test each statement against the lesson.

1. The decoder build of p.21. True.
2. The smaller-mux method of p.45. True.
3. $S_1S_0$ go to both 4:1 muxes; $S_2$ picks between them. True.
4. The four cases $0$, $1$, $C$, $C'$. True.
5. Four 4:1 muxes give four outputs, and a fifth 4:1 mux must choose between them. **False**: it needs five (p.44).

So option 5 is false.

---

## Check: Last Questions

? A 4:1 mux with selects $A, B$ has data inputs $C'$, $0$, $1$, $C$ (for $AB = 00, 01, 10, 11$). Which minterms does $F(A, B, C)$ have?

**Input:** $m$
**Answer:** 0
**Input:** $m$
**Answer:** 4
**Input:** $m$
**Answer:** 5
**Input:** $m$
**Answer:** 7
**Order:** any

**Explain:** Each data input covers one pair of rows. Find which row of each pair has $F = 1$.

1. $AB = 00$, input $C'$: $F = 1$ only when $C = 0$. Row $000 = m_0$.
2. $AB = 01$, input $0$: no rows.
3. $AB = 10$, input $1$: both rows, $100$ and $101$. $m_4$ and $m_5$.
4. $AB = 11$, input $C$: $F = 1$ only when $C = 1$. Row $111 = m_7$.

So $F = \sum m(0, 4, 5, 7)$.

---

## Wrap-Up

| Idea | Rule |
|---|---|
| $2^n$:1 mux | $n$ selects spell $k$; output $= I_k$ |
| output | $Y = \sum m_k I_k$ (select minterm × data line) |
| from a decoder | add $I_k$ to AND gate $k$, then OR |
| larger muxes | first level on the low selects, next level on the high ones |
| quad 2:1 chip | shared $S$ and active-low $E'$: picks word $A$ or $B$ |
| function on $2^n$:1 | variables on selects; $I_k = 1$ for minterms |
| function on $2^{n-1}$:1 | keep the LSB back; each pair gives $0$, $1$, $C$ or $C'$ |

Next up: **CPU Performance**, the first topic of the second half and Question 1 of both midterms.

---

## Check: Final

? A 4:1 mux has selects $S_1S_0 = 11$ and data inputs $I_0 = 1$, $I_1 = 0$, $I_2 = 1$, $I_3 = 0$. What is the output?

**Answer:** 0

**Explain:** Read the selects as a number; that number picks the data input.

1. $S_1S_0 = 11_2 = 3$.
2. The mux passes $I_3 = 0$.

So $Y = 0$.
