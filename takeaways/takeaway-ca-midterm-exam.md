## Welcome

This lesson works through both **2023 midterm papers** (Assignments 1 and 2), every question. Each paper is 60 minutes and has three questions:

| Question | Marks | Assignment 1 | Assignment 2 |
|---|---|---|---|
| Q1 | 3 | CPU performance | the same |
| Q2 | 4 | POS from a truth table + circuit | simplify $\sum m$ + circuit |
| Q3 | 3 | a 3-in, 3-out code converter | the same |

So one practice session covers both papers. Do each check under time pressure: about **18 minutes per 3-mark question** and **24 for Q2**.

It assumes every earlier lesson: CPU Performance, the K-map lessons and Combinational Circuits.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| marks | điểm |
| simplified POS expression | biểu thức POS rút gọn |
| code converter | bộ chuyển mã |
| clock rate | tần số xung nhịp |
| draw the circuit | vẽ mạch |

---

## The Big Picture

1. **Q1:** $\text{IPS} = \text{rate} / \text{CPI}$; $\text{cycles} = \text{time} \times \text{rate}$; $\text{instructions} = \text{cycles} / \text{CPI}$; $\text{rate} = \text{IC} \times \text{CPI}_{new} / \text{time}_{new}$.
2. **Q2 (POS):** plot the 0s, loop them, write each loop as a **sum** term (a variable that is $0$ in the loop appears plain, one that is $1$ appears primed).
3. **Q2 (SOP):** loop the 1s on a 4-variable map; draw AND gates into one OR gate.
4. **Q3:** fill one output column per bit, then one K-map per output.

---

## Q1: CPU Performance

? From Midterm 2023 (both papers) Q1: P1: $3$ GHz, CPI $1.5$. P2: $2.5$ GHz, CPI $1.0$. P3: $4.0$ GHz, CPI $2.2$. (a) Which has the highest performance in instructions per second? (b) P1 runs a program in $10$ s: find the cycles and instructions. (c) Cut that time by $30\%$ while the CPI rises $20\%$: what clock rate must P1 have?

**Step:** **(a)** IPS $= \text{rate} / \text{CPI}$: P1 $2 \times 10^9$, P2 $2.5 \times 10^9$, P3 $\approx 1.82 \times 10^9$. **P2** wins.

**Step:** **(b) Cycles.** $10 \times 3 \times 10^9 = 3 \times 10^{10}$ cycles.

**Step:** **(b) Instructions.** $3 \times 10^{10} / 1.5 = 2 \times 10^{10}$ instructions.

**Step:** **(c) New factors.** Time $0.7 \times 10 = 7$ s; CPI $1.2 \times 1.5 = 1.8$; the instruction count is unchanged.

**Step:** **(c) Rate.** $\dfrac{2 \times 10^{10} \times 1.8}{7} \approx 5.14 \times 10^9$ Hz.

**Answer:** (a) P2. (b) $3 \times 10^{10}$ cycles, $2 \times 10^{10}$ instructions. (c) $\approx 5.14$ GHz.

---

## Check: Q1a

? From Midterm 2023 Q1a: P1 ($3$ GHz, CPI $1.5$), P2 ($2.5$ GHz, CPI $1.0$), P3 ($4.0$ GHz, CPI $2.2$). Which has the highest performance in instructions per second?

1. P1, because its CPI is in the middle.
2. P3, because it has the fastest clock.
3. P2, with $2.5 \times 10^9$ instructions per second.
4. P3, with $8.8 \times 10^9$ instructions per second.
5. All three are equal.

**Correct:** 3

**Explain:** Instructions per second is the clock rate divided by the cycles each instruction takes.

1. P1: $3 \times 10^9 / 1.5 = 2 \times 10^9$.
2. P2: $2.5 \times 10^9 / 1.0 = 2.5 \times 10^9$.
3. P3: $4 \times 10^9 / 2.2 \approx 1.82 \times 10^9$.

P2 is highest, even with the slowest clock, which rules out option 2. Option 4 multiplies by the CPI: more cycles per instruction must mean fewer instructions per second, so you have to divide.

---

## Check: Q1b

? From Midterm 2023 Q1b: P1 ($3$ GHz, CPI $1.5$) runs a program in $10$ s. Give the counts in units of $10^{10}$.

**Input:** cycles $\div 10^{10} =$
**Answer:** 3
**Input:** instructions $\div 10^{10} =$
**Answer:** 2

**Explain:** Get the cycles from the time, then the instructions from the cycles.

1. Cycles $= \text{time} \times \text{rate} = 10 \times 3 \times 10^9 = 3 \times 10^{10}$.
2. Instructions $= \text{cycles} / \text{CPI} = 3 \times 10^{10} / 1.5 = 2 \times 10^{10}$.

Check: $2 \times 10^{10}$ instructions at the $2 \times 10^9$ per second from Q1a takes $10$ s.

---

## Check: Q1c

? From Midterm 2023 Q1c: reduce P1's $10$ s by $30\%$, which raises its CPI of $1.5$ by $20\%$. What clock rate is needed, in GHz, to 2 decimal places?

**Answer:** 5.14
**Tolerance:** 0.01

**Explain:** The program is the same, so the instruction count stays at $2 \times 10^{10}$ from Q1b. Only the time and the CPI change.

1. New time: $0.7 \times 10 = 7$ s. Reducing by $30\%$ leaves $70\%$, so don't use $1.3 \times 10$.
2. New CPI: $1.2 \times 1.5 = 1.8$.
3. Rate $= \dfrac{\text{instructions} \times \text{CPI}}{\text{time}} = \dfrac{2 \times 10^{10} \times 1.8}{7}$.
4. That is $\dfrac{3.6 \times 10^{10}}{7} \approx 5.14 \times 10^9$ Hz.

So P1 needs about $5.14$ GHz, up from $3$ GHz.

---

## Assignment 1, Q2: POS From a Truth Table

The table gives $f(w, x, y, z)$. Its **0s** are in rows

$$0010,\ 0011,\ 0110,\ 0111,\ 1110,\ 1111 \;\Rightarrow\; f = \prod M(2, 3, 6, 7, 14, 15).$$

Every other row is a $1$. For a **POS**, put the 0s in the map and loop **them**: each loop of 0s becomes one sum term.

---

## Check: A1 Q2a, Loop the 0s

? From Midterm 2023 A1 Q2a: loop the **0s** of $f = \prod M(2, 3, 6, 7, 14, 15)$ for a minimal POS. ($wx$ across the top.)

**KMap:** w, x, y, z group pos
**Answer:** M(2, 3, 6, 7, 14, 15)

**Explain:** Mark the six 0s, then make each loop as large as it can be.

1. $M_2, M_3, M_6, M_7$ all have $w = 0$, $y = 1$: a loop of 4.
2. $M_6, M_7, M_{14}, M_{15}$ all have $x = 1$, $y = 1$: a loop of 4.
3. The loops share $M_6$ and $M_7$, which is allowed.

Two loops cover all six 0s.

---

## Check: A1 Q2a, The POS

? From Midterm 2023 A1 Q2a: type the simplified POS of $f = \prod M(2, 3, 6, 7, 14, 15)$.

**Logic:** w, x, y, z minimal pos
**Answer:** (w + y')(x' + y')

**Explain:** Each loop of 0s becomes one sum term. Write each fixed variable so that the term is $0$ inside the loop.

1. Loop $w = 0$, $y = 1$: $w$ stays plain and $y$ gets a prime, giving $(w + y')$.
2. Loop $x = 1$, $y = 1$: both get a prime, giving $(x' + y')$.
3. AND the terms: $f = (w + y')(x' + y')$.

Check: expanding gives $f = y' + wx'$, which is $1$ whenever $y = 0$, and no 0 of $f$ has $y = 0$.

---

## Check: A1 Q2b, The Circuit

? From Midterm 2023 A1 Q2b: draw $f = (w + y')(x' + y')$ with AND, OR and NOT gates. Which circuit is it?

1. ![Inverters on x and y; AND gates w y' and x' y' into an OR gate giving f](https://posh-nightingale-269.convex.site/dojo/figures/2ac6f4a4ca25a43e.svg)
2. ![Inverters on x and y; OR gates w + y' and x' + y' into an AND gate giving f](https://posh-nightingale-269.convex.site/dojo/figures/3000eb3fa48fd027.svg)
3. ![Inverters on x and y; one 3-input OR gate of w, x', y' giving f](https://posh-nightingale-269.convex.site/dojo/figures/3e8fa009e7731997.svg)
4. ![Inverters on x and y; OR gates w + y' and x' + y' into an OR gate giving f](https://posh-nightingale-269.convex.site/dojo/figures/ddc4e315d0f2704c.svg)
5. ![Inverters on w and y; OR gates w' + y' and x + y' into an AND gate giving f](https://posh-nightingale-269.convex.site/dojo/figures/ac5834c18f4dc071.svg)

**Correct:** 2

**Explain:** A POS is built as OR gates feeding one AND gate.

1. The primed inputs are $x'$ and $y'$, so draw inverters on $x$ and $y$.
2. One OR gate per sum term: $w + y'$ and $x' + y'$. The $y'$ wire feeds both.
3. One AND gate joins the two OR outputs to give $f$.

That is five gates in all. Option 1 is AND-OR, the SOP shape. Option 3 has no second level. Option 4 ends in OR instead of AND. Option 5 puts the inverters on the wrong inputs.

---

## Assignment 2, Q2: Simplify $\sum m(3, 7, 11, 12, 13, 14, 15)$

The paper asks for the **Quine–McCluskey** method. Lec 5 p.4 says the course does **not** cover it, so solve with a K-map, which gives the same minimal answer. (If the exam insists on QM, the K-map still tells you what QM must arrive at.)

With $AB$ across the top and $CD$ down the side:

- the column $AB = 11$ ($m_{12}, m_{13}, m_{14}, m_{15}$) is all 1s: the term $AB$,
- the row $CD = 11$ ($m_3, m_7, m_{15}, m_{11}$) is all 1s: the term $CD$.

They share $m_{15}$, and together they cover all seven 1s.

---

## Check: A2 Q2a, Loop the 1s

? From Midterm 2023 A2 Q2a: loop the 1s of $F(A, B, C, D) = \sum m(3, 7, 11, 12, 13, 14, 15)$ for a minimal SOP. ($AB$ across the top.)

**KMap:** A, B, C, D group
**Answer:** m(3, 7, 11, 12, 13, 14, 15)

**Explain:** Look for full rows and columns first, since those are the largest loops here.

1. Column $AB = 11$ holds $m_{12}, m_{13}, m_{15}, m_{14}$: a loop of 4.
2. Row $CD = 11$ holds $m_3, m_7, m_{15}, m_{11}$: a loop of 4.
3. The loops share $m_{15}$, and all seven 1s are covered.

Each loop of 4 leaves 2 literals.

---

## Check: A2 Q2a, The Result

? From Midterm 2023 A2 Q2a: type the minimal SOP of $F = \sum m(3, 7, 11, 12, 13, 14, 15)$.

**Logic:** A, B, C, D minimal sop
**Answer:** AB + CD

**Explain:** Read each loop by keeping only the variables that stay fixed.

1. In the column loop, $A = 1$ and $B = 1$ stay fixed while $C, D$ change: the term $AB$.
2. In the row loop, $C = 1$ and $D = 1$ stay fixed while $A, B$ change: the term $CD$.
3. OR the terms: $F = AB + CD$.

QM would find these same two prime implicants, both essential. The circuit for Q2b is two 2-input AND gates into a 2-input OR gate, with no inverters.

---

## Q3: The Code Converter

The same question is on both papers. Inputs $xyz$ (a number $0$–$7$), outputs $ABC$:

- input $0$–$3$: output $=$ input $+ 2$,
- input $4$–$7$: output $=$ input $- 3$.

| $xyz$ | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
|---|---|---|---|---|---|---|---|---|
| value | 2 | 3 | 4 | 5 | 1 | 2 | 3 | 4 |
| $ABC$ | 010 | 011 | 100 | 101 | 001 | 010 | 011 | 100 |

Every output fits in 3 bits ($0$–$7$), so there are no overflow cases to worry about.

---

## Check: Q3, The Truth Table

? From Midterm 2023 Q3: fill in the truth table of the converter (input $0$–$3$: add 2; input $4$–$7$: subtract 3).

**TruthTable:** x, y, z -> A, B, C
**Answer:** A = m(2, 3, 7)
**Answer:** B = m(0, 1, 5, 6)
**Answer:** C = m(1, 3, 4, 6)

**Explain:** Work out the output value for each row, write it in binary, then read off one column at a time.

1. Rows $0$–$3$ add 2: outputs $2, 3, 4, 5$.
2. Rows $4$–$7$ subtract 3: outputs $1, 2, 3, 4$.
3. In binary, row by row: $010, 011, 100, 101, 001, 010, 011, 100$.
4. $A$ is $1$ for the outputs $4$ and $5$: rows $2, 3, 7$.
5. $B$ is $1$ for the outputs $2$ and $3$: rows $0, 1, 5, 6$.
6. $C$ is $1$ for the odd outputs: rows $1, 3, 4, 6$.

---

## Check: Q3, Output $A$

? From Midterm 2023 Q3: type a minimal SOP for $A = \sum m(2, 3, 7)$.

**Logic:** x, y, z minimal sop
**Answer:** x'y + yz

**Explain:** Three 1s sit next to each other in an L, so two pairs cover them.

1. $m_2, m_3$ have $x = 0$, $y = 1$: the term $x'y$.
2. $m_3, m_7$ have $y = 1$, $z = 1$: the term $yz$.
3. OR the terms: $A = x'y + yz$.

The factored form $y(x' + z)$ is the same function.

![3-variable map: m2 m3 looped as x'y and m3 m7 as yz](https://posh-nightingale-269.convex.site/dojo/figures/67a54c2172dcb16c.svg)

---

## Check: Q3, Output $B$

? From Midterm 2023 Q3: loop the 1s of $B = \sum m(0, 1, 5, 6)$ for a minimal SOP.

**KMap:** x, y, z group
**Answer:** m(0, 1, 5, 6)

**Explain:** Start with the 1s that have only one possible partner.

1. $m_0$ can only pair with $m_1$: the loop $x'y'$.
2. $m_5$ can only pair with $m_1$: the loop $y'z$.
3. $m_6 = 110$ has neighbours $m_2$, $m_4$ and $m_7$, all 0s, so it stays alone as $xyz'$.

$B = x'y' + y'z + xyz'$. A single cell like $m_6$ is a correct loop when it has no 1 next to it.

---

## Check: Q3, Output $C$

? From Midterm 2023 Q3: type a minimal expression for $C = \sum m(1, 3, 4, 6)$. (An XOR gate is allowed: use `\oplus`.)

**Logic:** x, y, z
**Answer:** x \oplus z

**Explain:** Loop the map first, then look for the XOR pattern.

1. $m_1, m_3$ have $x = 0$, $z = 1$: the term $x'z$.
2. $m_4, m_6$ wrap around the map and have $x = 1$, $z = 0$: the term $xz'$.
3. So $C = x'z + xz'$, which is exactly $x \oplus z$.

$C$ is $1$ when $x$ and $z$ differ, and $y$ doesn't matter.

![3-variable map: m1 m3 looped as x'z and m4 m6 through the wrap as xz'](https://posh-nightingale-269.convex.site/dojo/figures/586688758362f5e7.svg)

---

## Check: Q3, The Circuit

? For the converter, $A = x'y + yz$, $B = x'y' + y'z + xyz'$ and $C = x'z + xz'$. Which statement about drawing it is **true**?

1. Each output needs its own copy of the input inverters.
2. $C$ cannot be built without an XOR gate.
3. $B$ needs a 4-input OR gate.
4. A K-map per output is not needed, since the outputs are already minimal.
5. The three outputs can share inverters for $x'$, $y'$ and $z'$; each output is AND gates into one OR gate.

**Correct:** 5

**Explain:** A circuit with several outputs shares what it can.

1. Draw $x'$, $y'$, $z'$ once and wire them wherever they are needed, so option 1 is false.
2. Each output is AND gates into one OR gate.
3. $B$ has three terms, so it needs a 3-input OR, not a 4-input one (option 3).
4. $C$ can use AND-OR ($x'z + xz'$) or one XOR gate, so option 2 is false.

Option 4 is false because the K-maps are how we found these minimal forms.

![The converter: three shared inverters on x, y, z; A = x'y + yz, B = x'y' + y'z + xyz' and C = x'z + xz', each AND gates into an OR gate](https://posh-nightingale-269.convex.site/dojo/figures/d7ecf79b415f25ba.svg)

---

## Last Questions: Exam Twists

The next cards change the numbers, as a new paper would.

---

## Check: Last Questions

? A twist on Q1: P2 ($2.5$ GHz, CPI $1.0$) runs a program in $8$ s. We want to cut the time by $25\%$, which raises the CPI by $50\%$. What clock rate is needed, in GHz?

**Answer:** 5

**Explain:** Same three moves as Q1: find the instructions, change the time and CPI, solve for the rate.

1. Instructions $= 8 \times 2.5 \times 10^9 / 1.0 = 2 \times 10^{10}$.
2. New time: $0.75 \times 8 = 6$ s.
3. New CPI: $1.5 \times 1.0 = 1.5$.
4. Rate $= \dfrac{2 \times 10^{10} \times 1.5}{6} = 5 \times 10^9$ Hz.

So P2 needs $5$ GHz.

---

## Check: Last Questions

? A twist on Q3: the converter outputs input $+ 1$ for inputs $0$–$3$ and input $- 4$ for inputs $4$–$7$. Fill in its truth table.

**TruthTable:** x, y, z -> A, B, C
**Answer:** A = m(3)
**Answer:** B = m(1, 2, 6, 7)
**Answer:** C = m(0, 2, 5, 7)

**Explain:** Same method as Q3: value, then binary, then one column at a time.

1. Rows $0$–$3$ add 1: outputs $1, 2, 3, 4$.
2. Rows $4$–$7$ subtract 4: outputs $0, 1, 2, 3$.
3. In binary, row by row: $001, 010, 011, 100, 000, 001, 010, 011$.
4. $A$ is $1$ only for the output $4$: row $3$.
5. $B$ is $1$ for the outputs $2$ and $3$: rows $1, 2, 6, 7$.
6. $C$ is $1$ for the odd outputs: rows $0, 2, 5, 7$.

---

## Check: Last Questions

? A twist on A1 Q2: find a minimal POS of $f(w, x, y, z) = \prod M(0, 1, 4, 5, 13)$.

**Logic:** w, x, y, z minimal pos
**Answer:** (w + y)(x' + y + z')

**Explain:** Loop the 0s, then write each loop as a sum term that is $0$ inside it.

1. $M_0, M_1, M_4, M_5$ all have $w = 0$, $y = 0$: the term $(w + y)$.
2. $M_{13} = 1101$ pairs with $M_5 = 0101$, leaving $x = 1$, $y = 0$, $z = 1$: the term $(x' + y + z')$.
3. AND the terms: $f = (w + y)(x' + y + z')$.

![Map with wx across the top, 0s looped: M0 M1 M4 M5 as (w + y) and M5 M13 as (x' + y + z')](https://posh-nightingale-269.convex.site/dojo/figures/b8be398509a4ca52.svg)

---

## Wrap-Up

| Question | Method | Answer (2023) |
|---|---|---|
| Q1a | IPS $= \text{rate} / \text{CPI}$ | P2, $2.5 \times 10^9$ |
| Q1b | cycles $= t \times f$; IC $=$ cycles $/$ CPI | $3 \times 10^{10}$ cycles, $2 \times 10^{10}$ instructions |
| Q1c | $f = \text{IC} \times \text{CPI}_{new} / t_{new}$ | $\approx 5.14$ GHz |
| A1 Q2 | loop the 0s, sum terms | $(w + y')(x' + y')$ |
| A2 Q2 | K-map (QM not covered) | $AB + CD$ |
| Q3 | one column and one K-map per output | $A = x'y + yz$, $B = x'y' + y'z + xyz'$, $C = x \oplus z$ |

Good luck in the exam.

---

## Check: Final

? In Q3, output $C = \sum m(1, 3, 4, 6)$. Which input does **not** affect $C$? (Type the letter.)

**Answer:** y

**Explain:** A variable has no effect when flipping it never changes the output.

1. $C = x \oplus z$ has no $y$ in it.
2. Rows $1$ and $3$ ($x = 0$, $z = 1$) differ only in $y$, and both are 1s.
3. Rows $4$ and $6$ ($x = 1$, $z = 0$) differ only in $y$, and both are 1s.

So $y$ has no effect.
