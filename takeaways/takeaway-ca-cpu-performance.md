## Welcome

Question 1 of both 2023 midterms is about **CPU performance**: clock rates, CPI and execution time. The lecture slides only name this topic (Lec 8 p.13), so this lesson teaches it from the course textbook, Patterson and Hennessy, *Computer Organization and Design*, Section 1.6.

It needs no earlier lesson, only careful arithmetic with powers of ten.

You will learn to:

- relate **performance** and **execution time**, and say "X is $n$ times as fast as Y",
- use **clock rate** and **clock cycle time**,
- apply the **CPU performance equation**: time $=$ instructions $\times$ CPI $\div$ clock rate,
- compute **instructions per second**, a **weighted CPI** and the clock rate needed for a target time,
- answer every part of Midterm Question 1.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| execution time, response time | thời gian thực thi, thời gian đáp ứng |
| throughput | thông lượng |
| clock cycle, clock rate | chu kỳ xung nhịp, tần số xung nhịp |
| instruction count | số lệnh |
| cycles per instruction (CPI) | số chu kỳ trung bình mỗi lệnh |

---

## The Big Picture

1. $\text{Performance} = \dfrac{1}{\text{Execution time}}$. X is $n$ times as fast as Y when $\dfrac{\text{Time}_Y}{\text{Time}_X} = n$.
2. $\text{Clock rate} = \dfrac{1}{\text{Clock cycle time}}$. $1\text{ GHz} = 10^9$ cycles per second.
3. $\text{CPU time} = \dfrac{\text{Clock cycles}}{\text{Clock rate}} = \dfrac{\text{Instruction count} \times \text{CPI}}{\text{Clock rate}}$.
4. $\text{Instructions per second} = \dfrac{\text{Clock rate}}{\text{CPI}}$.
5. With instruction classes: $\text{Clock cycles} = \sum \text{CPI}_i \times C_i$, and $\text{CPI} = \dfrac{\text{Clock cycles}}{\text{Instruction count}}$.

---

## Performance and Time

Patterson §1.6 starts with two ways to call a computer fast:

- **Response time** (or **execution time**): the time from the start to the end of one task. A laptop user cares about this.
- **Throughput**: the number of tasks done per unit time. A datacenter cares about this.

This lesson uses **execution time**. Less time means more performance:

$$\text{Performance}_X = \frac{1}{\text{Execution time}_X}.$$

"X is $n$ times as fast as Y" means

$$\frac{\text{Performance}_X}{\text{Performance}_Y} = \frac{\text{Execution time}_Y}{\text{Execution time}_X} = n.$$

**Example (Patterson p.31).** A runs a program in 10 s and B in 15 s. Then A is $15 / 10 = 1.5$ times as fast as B.

---

## Check: How Many Times Faster?

? From Patterson §1.6 Check Yourself: computer C is **4 times as fast as** computer B, which runs an application in 28 seconds. How long does C take, in seconds?

**Answer:** 7

**Explain:** "Faster" means less time, so divide B's time by 4.

1. "C is 4 times as fast as B" means $\dfrac{\text{Time}_B}{\text{Time}_C} = 4$.
2. Rearrange: $\text{Time}_C = \dfrac{\text{Time}_B}{4} = \dfrac{28}{4} = 7$.

So C takes $7$ seconds. Multiplying ($28 \times 4$) is the usual slip: faster means **less** time.

---

## Check: Throughput or Response Time?

? From Patterson p.30: a system runs separate tasks (such as web searches) on several processors. Adding **more processors** improves what?

1. Only the response time of each task.
2. Only the throughput.
3. Both the response time and the throughput.
4. Neither.
5. Only the clock rate.

**Correct:** 2

**Explain:** Ask two questions: does one task finish sooner, and do more tasks finish per second?

1. Each task still runs on one processor at the same speed. So one task doesn't finish sooner: response time is unchanged.
2. More processors run more tasks at the same time. So more tasks finish per second: throughput rises.

So option 2 is right. Replacing the processor with a **faster** one would improve both.

---

## Clock Cycles

Almost every computer runs on a **clock**: hardware events happen once per tick (Patterson p.33). Two ways to describe the clock:

- **Clock cycle time** (the clock period): the length of one tick, for example $250$ ps.
- **Clock rate**: ticks per second, for example $4$ GHz.

They are inverses:

$$\text{Clock rate} = \frac{1}{\text{Clock cycle time}}, \qquad \frac{1}{250 \times 10^{-12}\text{ s}} = 4 \times 10^9 \text{ Hz} = 4\text{ GHz}.$$

| prefix | value | | prefix | value |
|---|---|---|---|---|
| kHz | $10^3$ | | ms | $10^{-3}$ s |
| MHz | $10^6$ | | µs | $10^{-6}$ s |
| GHz | $10^9$ | | ns | $10^{-9}$ s |
| | | | ps | $10^{-12}$ s |

---

## Check: Period From Rate

? A processor runs at $2.5$ GHz. What is its clock cycle time, in **picoseconds**?

**Answer:** 400

**Explain:** Clock cycle time is $1 \div$ clock rate. Then convert the units.

1. $2.5$ GHz $= 2.5 \times 10^9$ Hz.
2. Cycle time $= \dfrac{1}{2.5 \times 10^9} = 0.4 \times 10^{-9}$ s $= 0.4$ ns.
3. $1$ ns $= 1000$ ps, so $0.4$ ns $= 400$ ps.

So the clock cycle time is $400$ ps.

---

## CPU Time From Clock Cycles

The CPU time of a program is the number of cycles it needs times the length of each (Patterson p.34):

$$\text{CPU time} = \text{Clock cycles} \times \text{Clock cycle time} = \frac{\text{Clock cycles}}{\text{Clock rate}}.$$

So a designer can speed a program up in two ways: **fewer cycles**, or **shorter cycles** (a higher clock rate). The two often trade off: a design that cuts cycles may lengthen each one.

---

## Worked Example: Target Clock Rate

? From Patterson pp.34–35: a program runs in 10 s on computer A, which has a 2 GHz clock. Computer B should run it in **6 s**. B can have a faster clock, but it will then need **1.2 times** as many clock cycles as A. What clock rate must B have?

**Step:** **Cycles on A.** $\text{Clock cycles}_A = \text{CPU time}_A \times \text{Clock rate}_A = 10 \times 2 \times 10^9 = 20 \times 10^9$ cycles.

**Step:** **Cycles on B.** $\text{Clock cycles}_B = 1.2 \times 20 \times 10^9 = 24 \times 10^9$ cycles.

**Step:** **Solve for B's rate.** $\text{CPU time}_B = \dfrac{\text{Clock cycles}_B}{\text{Clock rate}_B}$, so $\text{Clock rate}_B = \dfrac{24 \times 10^9}{6} = 4 \times 10^9$ Hz.

**Step:** **Read it.** B needs a 4 GHz clock: twice A's rate, to run in $0.6$ of the time with $1.2$ times the cycles.

**Answer:** $4$ GHz

---

## Check: Cycles From Time

? A program runs for $4$ seconds on a $2.5$ GHz processor. How many clock cycles does it take? Give the answer in **billions** of cycles.

**Answer:** 10

**Explain:** Cycles $=$ time $\times$ cycles per second.

1. Rearrange $\text{CPU time} = \dfrac{\text{Clock cycles}}{\text{Clock rate}}$: $\text{Clock cycles} = \text{CPU time} \times \text{Clock rate}$.
2. Put in the numbers: $4 \times 2.5 \times 10^9 = 10 \times 10^9$.

So the program takes $10$ billion cycles.

---

## CPI: Cycles per Instruction

A program executes many instructions, and each takes some clock cycles. Patterson p.35 writes

$$\text{Clock cycles} = \text{Instruction count} \times \text{CPI},$$

where **CPI** (clock cycles per instruction) is the **average** number of cycles per instruction for that program. Different instructions take different times, so CPI is an average over all instructions executed.

Putting it together gives the **CPU performance equation** (p.36):

$$\boxed{\text{CPU time} = \text{Instruction count} \times \text{CPI} \times \text{Clock cycle time} = \frac{\text{Instruction count} \times \text{CPI}}{\text{Clock rate}}}$$

It splits performance into three factors you can compare one by one:

| factor | unit |
|---|---|
| instruction count | instructions per program |
| CPI | clock cycles per instruction |
| clock cycle time | seconds per clock cycle |

---

## Worked Example: Same Program, Two Computers

? From Patterson pp.35–36: two computers run the same program (so the same instruction count $I$). A has a clock cycle time of $250$ ps and a CPI of $2.0$; B has $500$ ps and a CPI of $1.2$. Which is faster, and by how much?

**Step:** **Time on A.** $\text{CPU time}_A = I \times 2.0 \times 250\text{ ps} = 500\,I$ ps.

**Step:** **Time on B.** $\text{CPU time}_B = I \times 1.2 \times 500\text{ ps} = 600\,I$ ps.

**Step:** **Compare.** A takes less time, so A is faster. The ratio is $\dfrac{600\,I}{500\,I} = 1.2$.

**Step:** **Note.** $I$ cancels: when the instruction count is the same, compare $\text{CPI} \times \text{cycle time}$ only.

**Answer:** A is $1.2$ times as fast as B.

---

## Check: Compare Two Processors

? Processor X runs at $2$ GHz with a CPI of $1.5$. Processor Y runs at $3$ GHz with a CPI of $2.7$. Both run the same program. How many times as fast as Y is X?

**Answer:** 1.2

**Explain:** The program is the same, so the instruction count cancels. Compare the time per instruction, $\text{CPI} \div \text{Clock rate}$.

1. X: $\dfrac{1.5}{2 \times 10^9} = 0.75 \times 10^{-9}$ s $= 0.75$ ns per instruction.
2. Y: $\dfrac{2.7}{3 \times 10^9} = 0.9 \times 10^{-9}$ s $= 0.9$ ns per instruction.
3. Ratio: $\dfrac{\text{Time}_Y}{\text{Time}_X} = \dfrac{0.9}{0.75} = 1.2$.

So X is $1.2$ times as fast as Y, even though its clock is slower.

---

## Instructions per Second

Midterm Q1a measures performance "in **instructions per second**" (IPS). Divide the cycles per second by the cycles per instruction:

$$\text{IPS} = \frac{\text{Clock rate}}{\text{CPI}}.$$

**Example.** A $3$ GHz processor with CPI $1.5$ executes $\dfrac{3 \times 10^9}{1.5} = 2 \times 10^9$ instructions per second.

Higher IPS is better. On the **same instruction set** the instruction count is the same, so the processor with the highest IPS also runs a program in the least time.

---

## Check: Instructions per Second

? A processor runs at $4$ GHz with a CPI of $2.5$. How many instructions does it execute per second? Give the answer in **billions**.

**Answer:** 1.6

**Explain:** Instructions per second $=$ cycles per second $\div$ cycles per instruction.

1. Cycles per second: $4 \times 10^9$.
2. Divide by the CPI: $\dfrac{4 \times 10^9}{2.5} = 1.6 \times 10^9$.

So the processor executes $1.6$ billion instructions per second.

---

## CPI With Instruction Classes

Instructions fall into **classes** with different CPIs. If class $i$ has $\text{CPI}_i$ and the program executes $C_i$ instructions of it (Patterson p.37):

$$\text{Clock cycles} = \sum_i \text{CPI}_i \times C_i, \qquad \text{CPI} = \frac{\text{Clock cycles}}{\text{Instruction count}}.$$

**Example (p.37).** Classes A, B, C have CPIs $1, 2, 3$. Two code sequences for the same statement:

| sequence | A | B | C | instructions | cycles | CPI |
|---|---|---|---|---|---|---|
| 1 | 2 | 1 | 2 | 5 | $2 + 2 + 6 = 10$ | $2.0$ |
| 2 | 4 | 1 | 1 | 6 | $4 + 2 + 3 = 9$ | $1.5$ |

Sequence 2 is faster even though it executes **more** instructions. That is the lesson of p.38: the only reliable measure of performance is **time**, never one factor alone.

---

## Check: Weighted CPI

? From Patterson Exercise 1.6: processor P1 runs at $2.5$ GHz. Instruction classes A, B, C, D have CPIs $1, 2, 3, 3$. A program of $10^6$ instructions is $10\%$ class A, $20\%$ B, $50\%$ C and $20\%$ D. What is P1's average CPI?

**Answer:** 2.6

**Explain:** Multiply each class's CPI by its share of the instructions, then add.

1. Class A: $0.1 \times 1 = 0.1$.
2. Class B: $0.2 \times 2 = 0.4$.
3. Class C: $0.5 \times 3 = 1.5$.
4. Class D: $0.2 \times 3 = 0.6$.
5. Add: $0.1 + 0.4 + 1.5 + 0.6 = 2.6$.

So P1's average CPI is $2.6$. The plain average $(1 + 2 + 3 + 3) / 4 = 2.25$ is wrong, because the classes are not used equally.

---

## Check: Which Is Faster?

? Same program as before. P1 runs at $2.5$ GHz with average CPI $2.6$. P2 runs at $3$ GHz with CPI $2$ for every class. Give each CPU time in **milliseconds**, to 3 decimal places.

**Input:** P1:
**Answer:** 1.04
**Input:** P2:
**Answer:** 0.667
**Tolerance:** 0.001

**Explain:** Use $\text{CPU time} = \dfrac{\text{Instruction count} \times \text{CPI}}{\text{Clock rate}}$ for each processor.

1. P1: $\dfrac{10^6 \times 2.6}{2.5 \times 10^9} = \dfrac{2.6 \times 10^6}{2.5 \times 10^9} = 1.04 \times 10^{-3}$ s $= 1.040$ ms.
2. P2: $\dfrac{10^6 \times 2}{3 \times 10^9} = \dfrac{2 \times 10^6}{3 \times 10^9} \approx 0.667 \times 10^{-3}$ s $= 0.667$ ms.

So P2 is faster: $1.040 / 0.667 \approx 1.56$ times as fast.

---

## Change One Factor, Watch the Others

Exam questions change a factor by a percentage. Translate each change into a multiplier first:

| statement | multiplier |
|---|---|
| reduce time by $30\%$ | new time $= 0.7 \times$ old |
| increase CPI by $20\%$ | new CPI $= 1.2 \times$ old |
| $0.6$ as many instructions | new count $= 0.6 \times$ old |

Then put the multipliers into the equation. Anything not mentioned (often the instruction count) stays the same.

**Example (Patterson p.40, Check Yourself).** A program runs in $15$ s. A new compiler needs only $0.6$ as many instructions but raises the CPI by a factor of $1.1$. The new time is $15 \times 0.6 \times 1.1 = 9.9$ s.

---

## Check: A New Compiler

? A program runs in $20$ s. A new compiler cuts the instruction count by $25\%$ but raises the CPI by $10\%$. The clock is unchanged. What is the new time, in seconds?

**Answer:** 16.5

**Explain:** Turn each change into a multiplier, then multiply the old time by both.

1. "Cut the count by $25\%$": new count $= 0.75 \times$ old.
2. "Raise the CPI by $10\%$": new CPI $= 1.1 \times$ old.
3. The clock is unchanged, and time is proportional to count $\times$ CPI.
4. New time $= 20 \times 0.75 \times 1.1 = 16.5$ s.

So the new time is $16.5$ s.

---

## Midterm Question 1

? From Midterm 2023 (both papers) Q1: processors P1, P2, P3 run the same instruction set. P1: $3$ GHz, CPI $1.5$. P2: $2.5$ GHz, CPI $1.0$. P3: $4.0$ GHz, CPI $2.2$. (a) Which has the highest performance in instructions per second? (b) P1 runs a program in $10$ s: find the cycles and the instructions. (c) We want to cut that time by $30\%$, but this raises the CPI by $20\%$. What clock rate must P1 have?

**Step:** **(a) IPS of each.** P1: $\dfrac{3 \times 10^9}{1.5} = 2 \times 10^9$. P2: $\dfrac{2.5 \times 10^9}{1.0} = 2.5 \times 10^9$. P3: $\dfrac{4 \times 10^9}{2.2} \approx 1.82 \times 10^9$. So **P2** is fastest, despite the slowest clock.

**Step:** **(b) Cycles.** $\text{Clock cycles} = \text{Time} \times \text{Clock rate} = 10 \times 3 \times 10^9 = 3 \times 10^{10}$ cycles.

**Step:** **(b) Instructions.** $\text{Instruction count} = \dfrac{\text{Clock cycles}}{\text{CPI}} = \dfrac{3 \times 10^{10}}{1.5} = 2 \times 10^{10}$ instructions.

**Step:** **(c) New factors.** New time $= 0.7 \times 10 = 7$ s. New CPI $= 1.2 \times 1.5 = 1.8$. The program is the same, so the count stays $2 \times 10^{10}$.

**Step:** **(c) Solve for the rate.** $\text{Clock rate} = \dfrac{\text{Instruction count} \times \text{CPI}}{\text{Time}} = \dfrac{2 \times 10^{10} \times 1.8}{7} = \dfrac{3.6 \times 10^{10}}{7} \approx 5.14 \times 10^9$ Hz.

**Answer:** (a) P2. (b) $3 \times 10^{10}$ cycles and $2 \times 10^{10}$ instructions. (c) about $5.14$ GHz.

---

## Check: Same Question, New Numbers

? Processor Q runs at $2$ GHz with a CPI of $2.0$ and runs a program in $15$ s.

**Input:** clock cycles, in billions:
**Answer:** 30
**Input:** instructions, in billions:
**Answer:** 15

**Explain:** Find the cycles from the time, then the instructions from the cycles.

1. Cycles $=$ time $\times$ clock rate $= 15 \times 2 \times 10^9 = 30 \times 10^9$.
2. Instructions $=$ cycles $\div$ CPI $= \dfrac{30 \times 10^9}{2.0} = 15 \times 10^9$.

So the program takes $30$ billion cycles and $15$ billion instructions.

---

## Check: The Target Clock

? For the same processor Q ($15 \times 10^9$ instructions, CPI $2.0$, $15$ s), we want to cut the time by $40\%$, but this raises the CPI by $10\%$. What clock rate is needed, in GHz?

**Answer:** 3.67
**Tolerance:** 0.01

**Explain:** Work out the new time and the new CPI, then solve the CPU equation for the clock rate.

1. "Cut the time by $40\%$": new time $= 0.6 \times 15 = 9$ s.
2. "Raise the CPI by $10\%$": new CPI $= 1.1 \times 2.0 = 2.2$.
3. The program is the same, so the count stays $15 \times 10^9$.
4. Clock rate $= \dfrac{\text{Instruction count} \times \text{CPI}}{\text{Time}} = \dfrac{15 \times 10^9 \times 2.2}{9} = \dfrac{33 \times 10^9}{9} \approx 3.67 \times 10^9$ Hz.

So the clock must run at about $3.67$ GHz.

---

## Last Questions: Performance

The next cards mix the whole lesson.

---

## Check: Last Questions

? Which statement is **true** for processors that share an instruction set?

1. The processor with the highest clock rate is always the fastest.
2. The processor with the lowest CPI is always the fastest.
3. The processor with the highest $\text{Clock rate} / \text{CPI}$ runs a given program fastest.
4. A program with fewer instructions always runs faster.
5. CPI is the same for every program on one processor.

**Correct:** 3

**Explain:** With the same instruction set, the instruction count is fixed. So time $= \text{count} \times \text{CPI} / \text{rate}$ depends only on $\text{CPI} / \text{rate}$.

1. A high clock rate can be wiped out by a high CPI (P3 in Midterm Q1). False.
2. A low CPI can be wiped out by a slow clock. False.
3. Time is smallest when $\text{rate} / \text{CPI}$ is largest. **True.**
4. Fewer instructions can still take longer if the CPI rises (Patterson p.37). False.
5. CPI depends on the instruction mix, which changes from program to program. False.

So option 3 is true. No single factor decides performance; only the time does.

---

## Check: Last Questions

? From Patterson Exercise 1.7: a program compiled by compiler A has $1.0 \times 10^9$ instructions and runs in $1.1$ s on a processor with a $1$ ns clock cycle. What is its average CPI?

**Answer:** 1.1

**Explain:** Find the cycles from the time, then divide by the instruction count.

1. Cycles $=$ time $\div$ cycle time $= \dfrac{1.1\text{ s}}{1 \times 10^{-9}\text{ s}} = 1.1 \times 10^9$.
2. CPI $=$ cycles $\div$ instructions $= \dfrac{1.1 \times 10^9}{1.0 \times 10^9} = 1.1$.

So the average CPI is $1.1$.

---

## Check: Last Questions

? Computer A takes $12$ s for a program and computer B takes $18$ s. How many times as fast as B is A?

**Answer:** 1.5

**Explain:** "A is $n$ times as fast as B" means $n = \dfrac{\text{Time}_B}{\text{Time}_A}$. The slower time goes on top.

1. $\dfrac{\text{Time}_B}{\text{Time}_A} = \dfrac{18}{12} = 1.5$.

So A is $1.5$ times as fast as B.

---

## Wrap-Up

| Idea | Rule |
|---|---|
| performance | $1 / \text{execution time}$ |
| X is $n$ times as fast as Y | $\text{Time}_Y / \text{Time}_X = n$ |
| clock | rate $= 1 /$ cycle time; GHz $= 10^9$ Hz |
| CPU time | $\text{cycles} / \text{rate} = \text{IC} \times \text{CPI} / \text{rate}$ |
| instructions per second | $\text{rate} / \text{CPI}$ |
| instruction classes | cycles $= \sum \text{CPI}_i C_i$; CPI $=$ cycles $/$ IC |
| percentage changes | turn each into a multiplier; unmentioned factors stay |
| target clock rate | $\text{rate} = \text{IC} \times \text{CPI}_{new} / \text{time}_{new}$ |

Next up: the **exercise sheets** and the full **midterm** practice set.

---

## Check: Final

? A processor executes $6 \times 10^9$ instructions with a CPI of $1.5$ at $3$ GHz. What is the CPU time, in seconds?

**Answer:** 3

**Explain:** Use the CPU performance equation.

1. Cycles $=$ instructions $\times$ CPI $= 6 \times 10^9 \times 1.5 = 9 \times 10^9$.
2. Time $=$ cycles $\div$ clock rate $= \dfrac{9 \times 10^9}{3 \times 10^9} = 3$ s.

So the CPU time is $3$ seconds.
