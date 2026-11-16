---
topic: functions-from-words
title: Building a function from a description
order: 127
kps:
  - key: functions-from-words
    title: "Writing a function from a verbal description: geometric models and piecewise rates"
    prerequisites: [piecewise-functions/piecewise-functions, domain-and-range/domain-and-range]
---

# Lesson: full
:: id=functions-from-words-lesson minutes=12 title="Building a function from a description"

## The recipe for a word problem
:: role=tutorial kp=functions-from-words

A **mathematical model** describes a real situation with a function, so we can compute and predict. Many problems describe the function in words and ask for its formula. The recipe:

1. **Name** the variables, and draw a picture if there is a shape.
2. **Write** every fact you are given as an equation.
3. **Eliminate** every variable except the input, using those equations.
4. State the **domain** that makes physical sense: lengths positive, amounts not negative.

The physical domain is often smaller than the algebraic one. A formula may happily accept a side length of $-3$, but a rectangle cannot.

---

## Example: area from a fixed perimeter
:: role=example kp=functions-from-words id=functions-from-words-sec1

A rectangle has perimeter $24$ m. Express its area $A$ as a function of the length $L$ of one side.

**Step 1: name.** Let $L$ be one side and $W$ the other. The input is $L$; the output is the area $A$.

**Step 2: write the facts.** Perimeter: $2L + 2W = 24$. Area: $A = LW$.

**Step 3: eliminate $W$.** From the perimeter, $W = 12 - L$. Substituting into the area:

$$A(L) = L(12 - L) = 12L - L^2.$$

**Step 4: the domain.** Both sides must be positive: $L > 0$ and $12 - L > 0$, so $0 < L < 12$.

**Step 5: check.** A square of side $6$ has perimeter $24$ and area $36$; the formula gives $72 - 36 = 36$ ✓.

---

:: role=check kp=functions-from-words id=functions-from-words-check-1a
? A rectangle has area $36$ m². Express its perimeter $P$ as a function of the length $L$ of one side.

**Answer:** 2L+\frac{72}{L}

**Solution:**
**Step:** The other side is $W = \frac{36}{L}$, from $LW = 36$. Then $P = 2L + 2W = 2L + \frac{72}{L}$, for $L > 0$. Forgetting to double $W$ gives $2L + \frac{36}{L}$.

---

:: role=check kp=functions-from-words id=functions-from-words-check-1b
? A box with an open top has a square base of side $x$ cm and a height of $5$ cm. What is its surface area $S(x)$, the base plus the four sides?

1. $S = x^2 + 5x$
2. $S = 2x^2 + 20x$
3. $S = x^2 + 20x$
4. $S = 5x^2$
5. $S = x^2 + 10x$

**Correct:** 3

**Solution:**
**Step:** The base has area $x^2$. Each of the four sides is an $x \times 5$ rectangle of area $5x$, so the sides give $20x$. With no lid, $S = x^2 + 20x$. Option 2 adds a lid.

---

## Rates that change at a threshold
:: role=tutorial kp=functions-from-words

Prices and taxes often change **rate** at a threshold: one price per unit up to some amount, another price beyond it. Such a model is a **piecewise** function.

Build it slice by slice. Below the threshold, use the first rate. Above it, the cost is **the full cost of everything up to the threshold** plus the second rate times the amount **beyond** the threshold. Then, to evaluate, pick the piece by the input as usual.

The classic trap is to charge the second rate on the whole amount. That is not how brackets work: each slice is charged at its own rate.

---

## Example: an electricity bill
:: role=example kp=functions-from-words id=functions-from-words-sec2

An electricity company charges $\$10$ a month plus $6$ cents per kWh for the first $1200$ kWh and $7$ cents per kWh above $1200$ kWh. Write the monthly cost $E(x)$ for $x$ kWh, and find $E(2000)$.

**Step 1: the first slice.** For $0 \le x \le 1200$: $E(x) = 10 + 0.06x$.

**Step 2: the cost at the threshold.** $E(1200) = 10 + 0.06 \cdot 1200 = 10 + 72 = 82$.

**Step 3: the second slice.** Above $1200$, add $7$ cents for each kWh beyond the threshold:

$$E(x) = \begin{cases} 10 + 0.06x, & 0 \le x \le 1200, \\ 82 + 0.07(x - 1200), & x > 1200. \end{cases}$$

**Step 4: evaluate.** $2000 > 1200$, so $E(2000) = 82 + 0.07 \cdot 800 = 82 + 56 = 138$ dollars.

**Step 5: the trap.** Charging $7$ cents on all $2000$ kWh gives $10 + 140 = 150$, which overcharges the first $1200$ kWh.

---

:: role=check kp=functions-from-words id=functions-from-words-check-2a
? Using the bill $E(x)$ from the example, what is the cost, in dollars, of $900$ kWh?

**Answer:** 64

**Solution:**
**Step:** $900 \le 1200$, so use the first piece: $E(900) = 10 + 0.06 \cdot 900 = 10 + 54 = 64$.

---

:: role=check kp=functions-from-words id=functions-from-words-check-2b
? A parking garage charges $\$4$ per hour for the first $3$ hours and $\$2$ per hour after that. What does a $7$-hour stay cost, in dollars?

**Answer:** 20

**Solution:**
**Step:** The first $3$ hours cost $3 \cdot 4 = 12$. The remaining $7 - 3 = 4$ hours cost $4 \cdot 2 = 8$. Total $12 + 8 = 20$. Charging $\$2$ on all $7$ hours would give $14$.

---

# Lesson: recap
:: id=functions-from-words-recap minutes=3

## Method
:: role=tutorial kp=functions-from-words

Name the variables, write the facts as equations, eliminate everything but the input, and state the physical domain.

For a rate that changes at a threshold $c$: below $c$ use the first rate; above $c$ use (cost up to $c$) $+$ (second rate) $\times (x - c)$.

Example: a closed box with a square base of side $x$ and volume $4$ has height $\frac{4}{x^2}$, so its surface area is $2x^2 + 4x \cdot \frac{4}{x^2} = 2x^2 + \frac{16}{x}$, for $x > 0$.
