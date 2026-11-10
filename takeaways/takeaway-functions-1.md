## Welcome

Calculus is the study of how quantities change, and every quantity we study is a **function** of another one: the petrol a car burns depends on the distance, the cost of a letter depends on its weight, the position of a ball depends on time. Before we can take limits or derivatives, we need to be fluent with functions themselves.

This is Part 1 of a five-part series on Chapter 2a (Functions) of Prof. Van's Calculus 1. It covers what a function **is** and how to read one. Part 2 covers lines and the common families of functions, Part 3 exponentials and logarithms, Part 4 building new functions from old ones, and Part 5 inverse functions.

You will learn to:

- say what a function is, and spot a rule that is **not** a function,
- evaluate $f$ at numbers and at expressions like $f(a+h)$,
- find the **domain** and **range** of a function,
- move between the four representations: formula, table, graph and words,
- work with **piecewise** functions, $\lvert x\rvert$, and the **floor** and **ceiling** functions,
- simplify a **difference quotient**, the expression that will become the derivative.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| function | hàm số |
| domain / range | tập xác định / tập giá trị |
| independent / dependent variable | biến độc lập / biến phụ thuộc |
| piecewise function | hàm số cho bởi nhiều công thức |
| absolute value | giá trị tuyệt đối |
| floor / ceiling function | hàm sàn (phần nguyên) / hàm trần |
| difference quotient | tỉ sai phân |

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears. Cards titled **Worked Example** reveal one step at a time: try the next step yourself before you reveal it.

---

## The Big Picture

Here is the whole lesson on one card. Each idea uses only the ideas above it.

1. **Function.** A rule $f$ that gives each input $x$ **at most one** output $f(x)$. One input, never two outputs.
2. **Evaluating.** To find $f(\text{anything})$, replace every $x$ in the formula by that anything, in brackets.
3. **Domain and range.** The domain is every $x$ where the formula makes sense: no division by $0$, no square root of a negative. The range is every output you actually get.
4. **Four representations.** The same function can be a formula, a table, a graph or a sentence. Switch to whichever one answers your question fastest.
5. **Piecewise functions.** Different formulas on different intervals, such as $\lvert x\rvert$, or the postage cost that uses the ceiling $\lceil w\rceil$. Find the right piece first, then evaluate.
6. **Difference quotient.** $\dfrac{f(a+h)-f(a)}{h}$ measures the average rate of change of $f$. Expand, cancel, then divide by $h$. In Chapter 3 this becomes the derivative.

---

## What Is a Function?

Let $X$ and $Y$ be two sets: $X$ is the **input set** and $Y$ is the **output set**.

A **function** $f : X \to Y$ is a **rule** that assigns to each element $x \in X$ **at most one** element $y \in Y$. We write that element as $f(x)$, read "$f$ of $x$".

Think of $f$ as a **machine**:

- you put an input $x$ into the machine,
- the machine gives back the output $f(x)$.

The input $x$ is the **independent variable**: we choose it freely. The output $f(x)$ is the **dependent variable**: it depends on $x$.

The key phrase is *at most one*. A machine that could give back two different outputs for the same input is broken: it is not a function. For example, the rule "$y$ is a number with $y^2 = x$" is **not** a function of $x$, because the input $x = 4$ gives two outputs, $y = 2$ and $y = -2$.

**On a graph** this becomes the **vertical line test**: a curve is the graph of a function exactly when no vertical line meets it more than once.

---

## Check: Is It a Function?

? Which of these rules is **not** a function of $x$?

1. $y = x^2 - 3$
2. $y = \lvert x \rvert$
3. $y = \dfrac{1}{x}$, for $x \neq 0$
4. $y$ is any number with $x^2 + y^2 = 25$
5. $y = \sqrt{x}$, for $x \ge 0$

**Correct:** 4
**Explain:** For $x = 3$ the rule in option 4 allows $y^2 = 25 - 9 = 16$, so $y = 4$ **and** $y = -4$. One input gives two outputs, so it is not a function. (Its graph is a circle, and a vertical line through $x = 3$ meets it twice.) Option 5 is a function because $\sqrt{x}$ always means the **non-negative** root, so it gives only one output.

---

## Check: Is It a Function?

? A rule is given by this table. Which statement is true?

| $x$ | $1$ | $2$ | $3$ | $2$ | $5$ |
|---|---|---|---|---|---|
| $y$ | $4$ | $7$ | $4$ | $9$ | $0$ |

1. It is a function, because every $x$ has an output.
2. It is not a function, because the input $2$ has two outputs, $7$ and $9$.
3. It is a function, because no output is negative.
4. It is not a function, because the output $4$ appears twice.
5. It is not a function, because the input $4$ is missing.

**Correct:** 2
**Explain:** A function may give the **same output** to different inputs: $f(1) = f(3) = 4$ is fine. What it may not do is give **two outputs to one input**, and here $x = 2$ is sent to both $7$ and $9$. Option 4 confuses the two directions.

---

## Evaluating a Function

To evaluate $f$ at some input, replace **every** $x$ in the formula by that input, wrapped in brackets. The input can be a number or a whole expression.

**Example.** Let $f(x) = 2x^2 - 3x + 1$.

$$
\begin{aligned}
f(2) &= 2(2)^2 - 3(2) + 1 = 8 - 6 + 1 = 3, \\[4pt]
f(-1) &= 2(-1)^2 - 3(-1) + 1 = 2 + 3 + 1 = 6, \\[4pt]
f(a) &= 2a^2 - 3a + 1.
\end{aligned}
$$

The brackets matter. Without them, $f(-1)$ becomes $2 \cdot -1^2$, which a calculator reads as $-2$ instead of $2$.

Notice that $f(a)$ is just the formula with the letter $a$ instead of $x$. The name of the input letter does not matter: $f(x) = 2x^2 - 3x + 1$ and $f(t) = 2t^2 - 3t + 1$ are the same function.

---

## Worked Example: Evaluating $f(a + h)$

? Let $f(x) = 2x^2 - 3x + 1$. Find and simplify $f(a + h)$.

**Step:** Replace every $x$ by $(a + h)$, in brackets:

$$f(a + h) = 2(a + h)^2 - 3(a + h) + 1.$$

**Step:** Expand the square first: $(a + h)^2 = a^2 + 2ah + h^2$. So

$$2(a + h)^2 = 2a^2 + 4ah + 2h^2.$$

**Step:** Distribute the $-3$ over **both** terms: $-3(a + h) = -3a - 3h$.

**Step:** Collect everything:

$$f(a + h) = 2a^2 + 4ah + 2h^2 - 3a - 3h + 1.$$

**Step:** Common traps: $f(a + h)$ is **not** $f(a) + h$, and it is **not** $f(a) + f(h)$. Check with numbers: $a = 1$, $h = 1$ gives $f(2) = 3$ and the formula gives $2 + 4 + 2 - 3 - 3 + 1 = 3$ ✓.

**Answer:** $f(a + h) = 2a^2 + 4ah + 2h^2 - 3a - 3h + 1$.

---

## Check: Evaluating a Function

? Let $f(x) = x^2 - 5x + 4$. Find $f(-2)$.

**Answer:** $18$

**Explain:** Put $(-2)$ in brackets: $f(-2) = (-2)^2 - 5(-2) + 4 = 4 + 10 + 4 = 18$. Writing $-2^2 = -4$ (no brackets) gives $10$.

---

## Check: Evaluating a Function

? Let $f(x) = x^2 - 5x + 4$. Find and simplify $f(a + 1)$ in terms of $a$.

**Answer:** $a^2 - 3a$

**Explain:** Replace every $x$ by $(a + 1)$: $f(a + 1) = (a + 1)^2 - 5(a + 1) + 4 = a^2 + 2a + 1 - 5a - 5 + 4 = a^2 - 3a$. A quick test: $a = 1$ gives $f(2) = 4 - 10 + 4 = -2$, and $1 - 3 = -2$ ✓. The tempting $f(a) + 1 = a^2 - 5a + 5$ is a different expression.

---

## Domain and Range

The **domain** of a function $f$, written $D$, is the set of all inputs $x$ for which $f(x)$ is defined:

$$D = \{\, x \mid f(x) \text{ is defined} \,\}.$$

The **range** (or **image**) of $f$, written $R$, is the set of all outputs we get from inputs in the domain:

$$R = \{\, f(x) \mid x \in D \,\}.$$

**Example.** Is $f(x) = \dfrac{1}{x}$ a function? If so, find its domain and range.

**Is it a function?** Yes. For every real input $x \neq 0$, the rule $\frac1x$ gives one well-defined real output.

**Domain.** We cannot divide by $0$, and every other $x$ works:

$$D = (-\infty, 0) \cup (0, \infty).$$

**Range.** Can the output be any number $y$? Solve $\frac1x = y$: we get $x = \frac1y$, which works for every $y \neq 0$. But $\frac1x = 0$ has no solution. So

$$R = (-\infty, 0) \cup (0, \infty).$$

When a formula is given **without** a domain, the convention is that the domain is the largest set of real numbers for which the formula makes sense.

---

## Finding the Domain: The Rules

When no domain is stated, look for the operations that can **fail** on real numbers:

1. **Division:** the denominator must not be $0$.
2. **Even roots** ($\sqrt{\ }$, $\sqrt[4]{\ }$, …): the expression inside must be $\ge 0$.
3. **Logarithms** (Part 3): the expression inside must be $> 0$.

Everything else (adding, multiplying, powers, odd roots like $\sqrt[3]{\ }$) works for every real number.

**Example 1.** $f(x) = \dfrac{x + 4}{x^2 - 9}$. The denominator is $0$ when $x^2 = 9$, that is $x = \pm 3$. So the domain is all real $x$ except $\pm 3$:

$$D = (-\infty, -3) \cup (-3, 3) \cup (3, \infty).$$

**Example 2.** $g(t) = \sqrt{5 - t}$. We need $5 - t \ge 0$, that is $t \le 5$. So $D = (-\infty, 5]$. The endpoint $5$ is included because $\sqrt{0} = 0$ is fine.

**Example 3.** $h(x) = \sqrt[3]{2x - 1}$. A cube root accepts negative numbers ($\sqrt[3]{-8} = -2$), so $D = \mathbb{R}$.

---

## Check: Finding the Domain

? What is the domain of $f(x) = \dfrac{3x}{x^2 - 4}$?

1. $(-\infty, 2) \cup (2, \infty)$
2. $(-\infty, -2) \cup (-2, 2) \cup (2, \infty)$
3. $(-2, 2)$
4. $(0, \infty)$
5. $\mathbb{R}$

**Correct:** 2
**Explain:** The denominator $x^2 - 4$ is $0$ when $x = 2$ **or** $x = -2$, so both must be removed. Option 1 forgets the negative root of $x^2 = 4$. The numerator $3x$ can be anything, including $0$.

---

## Check: Finding the Domain

? What is the domain of $g(x) = \sqrt{6 - 2x}$?

1. $(-\infty, 3]$
2. $[3, \infty)$
3. $(-\infty, 3)$
4. $(-\infty, 6]$
5. $[-3, \infty)$

**Correct:** 1
**Explain:** We need $6 - 2x \ge 0$, so $6 \ge 2x$, that is $x \le 3$. The endpoint is included because $\sqrt{0}$ is defined. Option 2 flips the inequality; option 3 wrongly excludes $x = 3$.

---

## Worked Example: A Root and a Fraction Together

? Find the domain of $f(x) = \dfrac{\sqrt{x + 2}}{x - 3}$.

**Step:** List every operation that can fail. There is a square root **and** a division, so there are two conditions, and $x$ must satisfy both.

**Step:** The square root needs $x + 2 \ge 0$, that is $x \ge -2$.

**Step:** The denominator needs $x - 3 \neq 0$, that is $x \neq 3$.

**Step:** Combine: start from $[-2, \infty)$ and remove the single point $3$.

**Answer:** $D = [-2, 3) \cup (3, \infty)$.

---

## Check: A Root and a Fraction Together

? What is the domain of $f(x) = \dfrac{1}{\sqrt{x - 1}}$?

1. $[1, \infty)$
2. $(-\infty, 1)$
3. $(1, \infty)$
4. $\mathbb{R}$ except $1$
5. $(0, \infty)$

**Correct:** 3
**Explain:** The root needs $x - 1 \ge 0$, and the root sits in the denominator, so it must also be non-zero: $\sqrt{x - 1} \neq 0$, that is $x \neq 1$. Together $x - 1 > 0$, so $D = (1, \infty)$. Option 1 forgets that $x = 1$ makes the denominator $0$.

---

## Check: A Root and a Fraction Together

? What is the domain of $h(x) = \sqrt{x + 4} + \dfrac{2}{x}$?

1. $[-4, \infty)$
2. $(-4, 0) \cup (0, \infty)$
3. $(0, \infty)$
4. $[-4, 0) \cup (0, \infty)$
5. $(-\infty, -4] \cup (0, \infty)$

**Correct:** 4
**Explain:** The root needs $x \ge -4$ (endpoint included) and the fraction needs $x \neq 0$. So start from $[-4, \infty)$ and remove $0$. Option 1 forgets the fraction; option 2 wrongly drops $x = -4$, where $\sqrt{0} = 0$ is fine.

---

## Finding the Range

The range is harder than the domain, because we must ask **which outputs actually occur**. Two tools help:

- **What can each piece produce?** A square root gives only values $\ge 0$; a square $x^2$ gives only values $\ge 0$.
- **Solve $f(x) = y$ for $x$.** The range is every $y$ for which a solution $x$ exists in the domain.

**Example 1.** $f(x) = x^2 + 1$. Since $x^2 \ge 0$, we get $f(x) \ge 1$, and every value $y \ge 1$ occurs (take $x = \sqrt{y - 1}$). So $R = [1, \infty)$.

**Example 2.** $g(x) = \sqrt{9 - x^2}$.

- **Domain:** $9 - x^2 \ge 0$, so $x^2 \le 9$, that is $-3 \le x \le 3$. $D = [-3, 3]$.
- **Range:** inside the root, $9 - x^2$ is largest ($9$) at $x = 0$ and smallest ($0$) at $x = \pm 3$. So $g(x)$ runs from $\sqrt0 = 0$ up to $\sqrt9 = 3$. $R = [0, 3]$.

The graph of $g$ is the top half of the circle $x^2 + y^2 = 9$, which agrees: it spans $x$ from $-3$ to $3$ and $y$ from $0$ to $3$.

---

## Check: Finding the Range

? What is the range of $f(x) = 5 - x^2$?

1. $[5, \infty)$
2. $(-\infty, 5]$
3. $\mathbb{R}$
4. $[0, 5]$
5. $(-\infty, 0]$

**Correct:** 2
**Explain:** $x^2 \ge 0$, so $-x^2 \le 0$ and $5 - x^2 \le 5$. Every value $y \le 5$ occurs, at $x = \sqrt{5 - y}$. So $R = (-\infty, 5]$. Option 1 forgets that subtracting $x^2$ makes the output **smaller**.

---

## Check: Finding the Range

? What is the range of $g(x) = \sqrt{16 - x^2}$?

1. $[-4, 4]$
2. $[0, 16]$
3. $[0, 4]$
4. $[0, \infty)$
5. $[4, 16]$

**Correct:** 3
**Explain:** The domain is $[-4, 4]$. Inside the root, $16 - x^2$ runs from $0$ (at $x = \pm 4$) to $16$ (at $x = 0$), so the output runs from $\sqrt0 = 0$ to $\sqrt{16} = 4$. Option 1 is the **domain**; option 2 forgets to take the square root.

---

## When Are Two Functions Equal?

Two functions $f$ and $g$ are **equal** when they have the **same domain** and give the **same output** for every input in it. Matching formulas are not enough.

**Example.** Compare $f(x) = \dfrac{x^2 - 4}{x - 2}$ and $g(x) = x + 2$.

Factor: $\dfrac{x^2 - 4}{x - 2} = \dfrac{(x - 2)(x + 2)}{x - 2} = x + 2$ **for $x \neq 2$**.

So the outputs agree wherever both are defined. But $f(2)$ is $\frac00$, undefined, while $g(2) = 4$. The domains differ:

$$D(f) = \mathbb{R} \setminus \{2\}, \qquad D(g) = \mathbb{R}.$$

So $f \neq g$. The graph of $f$ is the line $y = x + 2$ with a **hole** at the point $(2, 4)$.

This hole will matter a lot in the chapter on limits: the limit of $f(x)$ as $x \to 2$ is $4$, even though $f(2)$ does not exist.

---

## Check: When Are Two Functions Equal?

? Let $f(x) = \dfrac{x^2 + 3x}{x}$ and $g(x) = x + 3$. Which statement is true?

1. $f = g$, because the formulas simplify to the same thing.
2. $f \neq g$, because $f(1) \neq g(1)$.
3. $f \neq g$, because $g$ is not defined at $x = -3$.
4. $f = g$, because both graphs are straight lines.
5. $f \neq g$, because $0$ is in the domain of $g$ but not of $f$.

**Correct:** 5
**Explain:** For $x \neq 0$, $\frac{x(x + 3)}{x} = x + 3$, so the outputs agree there; for example $f(1) = 4 = g(1)$. But $f(0) = \frac00$ is undefined while $g(0) = 3$. Different domains, so the functions are not equal. Option 1 is the trap: cancelling $x$ silently assumes $x \neq 0$.

---

## Four Ways to Represent a Function

A function can be described in four ways:

1. **Algebraically** (a formula): $A(r) = \pi r^2$ gives the area of a circle of radius $r$.
2. **Numerically** (a table): a list of input-output pairs, such as measured temperatures at each hour.
3. **Graphically** (a graph): the set of points $(x, f(x))$ drawn in the plane.
4. **Verbally** (in words): "the cost of mailing a letter depends on its weight."

Often it helps to switch between them:

- a **formula** gives exact values and lets us do algebra,
- a **table** is what experiments produce,
- a **graph** shows the overall shape at a glance (where it rises, where it falls, where it is largest),
- **words** say what the function means in the real world.

The next card shows one function, the price of a stamp, in all four forms.

---

## Example: The Postage Function

**In words.** Let $C(w)$ be the cost, in dollars, of mailing a letter of weight $w$ ounces. In 2010 the US Postal Service charged $\$0.88$ for up to $1$ oz, plus $\$0.17$ for each additional ounce **or part of an ounce**.

**As a table.**

| $w$ (ounces) | $C(w)$ (dollars) |
|---|---|
| $0 < w \le 1$ | $0.88$ |
| $1 < w \le 2$ | $1.05$ |
| $2 < w \le 3$ | $1.22$ |
| $3 < w \le 4$ | $1.39$ |
| $4 < w \le 5$ | $1.56$ |

**As a graph.** A staircase: flat steps of height $0.17$, each one ounce wide, with a solid dot at the right end of each step and an open circle at the left end.

**As a formula.**

$$C(w) = 0.88 + 0.17\big(\lceil w \rceil - 1\big), \qquad w > 0.$$

Here $\lceil w \rceil$ is the **ceiling** of $w$: the number of started ounces. A letter of $2.3$ oz has started $\lceil 2.3 \rceil = 3$ ounces, so it pays the base price plus $3 - 1 = 2$ extra ounces: $0.88 + 0.34 = 1.22$ dollars, matching the table.

---

## Floor and Ceiling

The **ceiling** $\lceil x \rceil$ is the **smallest integer greater than or equal to** $x$: round **up**.

The **floor** $\lfloor x \rfloor$ is the **largest integer less than or equal to** $x$: round **down**.

$$
\begin{aligned}
\lceil 2.3 \rceil &= 3, & \lfloor 2.3 \rfloor &= 2, \\[4pt]
\lceil 4 \rceil &= 4, & \lfloor 4 \rfloor &= 4, \\[4pt]
\lceil -1.5 \rceil &= -1, & \lfloor -1.5 \rfloor &= -2.
\end{aligned}
$$

Two points to watch:

- An **integer** is its own floor and ceiling.
- For **negative** numbers, "down" means further from zero: $-2$ is below $-1.5$ on the number line, so $\lfloor -1.5 \rfloor = -2$, not $-1$.

Both functions are **piecewise constant**: their graphs are staircases.

---

## Check: Floor and Ceiling

? Find $\lfloor -2.5 \rfloor$.

**Answer:** $-3$

**Explain:** The floor is the largest integer **at or below** $-2.5$. On the number line, $-3$ is below $-2.5$ and $-2$ is above it, so $\lfloor -2.5 \rfloor = -3$. Answering $-2$ is the trap of "dropping the decimal", which only works for positive numbers.

---

## Check: Floor and Ceiling

? Use the postage formula $C(w) = 0.88 + 0.17\big(\lceil w \rceil - 1\big)$ to find the cost, in dollars, of a $4.2$ oz letter.

**Answer:** $1.56$

**Explain:** $\lceil 4.2 \rceil = 5$ (five ounces started). So $C(4.2) = 0.88 + 0.17 \cdot (5 - 1) = 0.88 + 0.68 = 1.56$. Using the floor $\lfloor 4.2 \rfloor = 4$ gives $1.39$, the price of a letter of at most $4$ oz.

---

## Piecewise Functions and $\lvert x \rvert$

A function defined by **different formulas on different parts of its domain** is called a **piecewise** (or case-defined) function. The most important example is the **absolute value**:

$$
\lvert x \rvert =
\begin{cases}
x & \text{if } x \ge 0, \\
-x & \text{otherwise}.
\end{cases}
$$

For a negative $x$, the formula $-x$ is **positive**: $\lvert -5 \rvert = -(-5) = 5$. So $\lvert x \rvert$ is the distance from $x$ to $0$, and its graph is a V with its corner at the origin.

**To evaluate a piecewise function:**

1. Look at the input and decide **which condition** it satisfies.
2. Use **only** that piece's formula.

Watch the boundary points. In the function below, $x = 0$ belongs to the second piece because of the "$\le$":

$$
f(x) =
\begin{cases}
-\frac23 x + 2, & x > 0, \\[4pt]
-1, & x \le 0.
\end{cases}
$$

So $f(3) = -\frac23(3) + 2 = 0$, $f(0) = -1$, and $f(-5) = -1$.

---

## Sketching a Piecewise Function

To sketch a function like the $f$ on the last card:

1. Draw the $x$- and $y$-axes. The scales on the two axes may differ.
2. Plot points from each piece **on its own interval only**, then join them with a ruler.
3. Mark the ends of each piece: a **solid dot** $\bullet$ for an endpoint that is **included**, an **open circle** $\circ$ for one that is **not**.

For $f(x) = -\frac23 x + 2$ ($x > 0$), $f(x) = -1$ ($x \le 0$):

- **Right piece:** the line through $(3, 0)$ and $(6, -2)$. As $x \to 0$ it heads towards $(0, 2)$, but $x = 0$ is not in this piece, so draw an **open circle** at $(0, 2)$.
- **Left piece:** the horizontal ray $y = -1$ for $x \le 0$, with a **solid dot** at $(0, -1)$.

The graph jumps at $x = 0$ from height $-1$ to (just above) height $2$. Such jumps are the first kind of **discontinuity** you will meet in Chapter 2b.

---

## Check: Piecewise Functions

? Let
$$
g(x) =
\begin{cases}
x^2, & x < 1, \\
3 - x, & x \ge 1.
\end{cases}
$$
Find $g(1) + g(-3)$.

**Answer:** $11$

**Explain:** $x = 1$ satisfies $x \ge 1$, so $g(1) = 3 - 1 = 2$. $x = -3$ satisfies $x < 1$, so $g(-3) = (-3)^2 = 9$. The sum is $11$. Using the first piece at the boundary gives $g(1) = 1$ and a total of $10$.

---

## Check: Piecewise Functions

? Sketch
$$
f(x) =
\begin{cases}
x + 2, & x < 1, \\
4, & x \ge 1.
\end{cases}
$$
What does the graph look like at $x = 1$?

1. An open circle at $(1, 3)$ and a solid dot at $(1, 4)$.
2. A solid dot at $(1, 3)$ and an open circle at $(1, 4)$.
3. Solid dots at both $(1, 3)$ and $(1, 4)$.
4. One unbroken line through $(1, 3)$.
5. Open circles at both $(1, 3)$ and $(1, 4)$.

**Correct:** 1
**Explain:** The left piece $x + 2$ heads to $1 + 2 = 3$, but $x = 1$ is **not** in it (strict $<$), so it ends with an open circle at $(1, 3)$. The right piece includes $x = 1$ ("$\ge$"), so $f(1) = 4$ gets a solid dot. Option 3 would give two outputs at $x = 1$, which a function cannot have.

---

## Worked Example: Removing Absolute Values

? Write $f(x) = \lvert 2x + 6 \rvert$ as a piecewise function without absolute value bars.

**Step:** Apply the definition of $\lvert u \rvert$ with $u = 2x + 6$: it is $u$ when $u \ge 0$ and $-u$ when $u < 0$.

**Step:** Find where the inside changes sign: $2x + 6 \ge 0 \iff x \ge -3$.

**Step:** For $x \ge -3$ the inside is non-negative, so $f(x) = 2x + 6$.

**Step:** For $x < -3$ the inside is negative, so $f(x) = -(2x + 6) = -2x - 6$.

**Answer:**
$$
\lvert 2x + 6 \rvert =
\begin{cases}
2x + 6, & x \ge -3, \\
-2x - 6, & x < -3.
\end{cases}
$$
The graph is a V with its corner at $(-3, 0)$.

---

## Check: Removing Absolute Values

? Which piecewise formula equals $\lvert x - 4 \rvert$?

1. $x - 4$ for $x \ge 0$; $\ -x + 4$ for $x < 0$
2. $x - 4$ for $x \ge 4$; $\ x + 4$ for $x < 4$
3. $x - 4$ for $x \ge 4$; $\ 4 - x$ for $x < 4$
4. $4 - x$ for $x \ge 4$; $\ x - 4$ for $x < 4$
5. $x + 4$ for $x \ge -4$; $\ -x - 4$ for $x < -4$

**Correct:** 3
**Explain:** The inside $x - 4$ is $\ge 0$ exactly when $x \ge 4$; there $\lvert x - 4\rvert = x - 4$. For $x < 4$ it is negative, so $\lvert x - 4\rvert = -(x - 4) = 4 - x$. Option 1 splits at $0$ instead of where the **inside** changes sign; option 2 forgets to negate the constant.

---

## The Difference Quotient

Let $f$ be a function and $h \neq 0$. The expression

$$\frac{f(a + h) - f(a)}{h}$$

is called a **difference quotient**. It is the change in output divided by the change in input: the **average rate of change** of $f$ between $x = a$ and $x = a + h$. On the graph, it is the slope of the line through the points $(a, f(a))$ and $(a + h, f(a + h))$.

In Chapter 3 we will let $h \to 0$, and the difference quotient becomes the **derivative** $f'(a)$. So simplifying difference quotients now is direct practice for derivatives later.

The recipe:

1. Compute $f(a + h)$ and **expand** it.
2. Subtract $f(a)$: the terms without $h$ cancel.
3. Every remaining term contains $h$. Factor it out and **cancel** it with the denominator.

**Example.** $f(x) = x^2$:

$$\frac{(a + h)^2 - a^2}{h} = \frac{a^2 + 2ah + h^2 - a^2}{h} = \frac{h(2a + h)}{h} = 2a + h.$$

A second form compares any $x$ with a fixed $a$: $\dfrac{f(x) - f(a)}{x - a}$. Here you cancel the factor $x - a$ instead of $h$.

---

## Worked Example: A Difference Quotient with a Fraction

? Let $f(x) = \dfrac{2}{x}$. Simplify $\dfrac{f(x) - f(a)}{x - a}$.

**Step:** Write it out: $\dfrac{\frac2x - \frac2a}{x - a}$.

**Step:** Combine the top over the common denominator $ax$:

$$\frac2x - \frac2a = \frac{2a - 2x}{ax} = \frac{2(a - x)}{ax}.$$

**Step:** Dividing by $x - a$ is multiplying by $\frac{1}{x - a}$:

$$\frac{2(a - x)}{ax} \cdot \frac{1}{x - a}.$$

**Step:** Note that $a - x = -(x - a)$. So the factor $x - a$ cancels and leaves a minus sign:

$$\frac{-2(x - a)}{ax(x - a)} = -\frac{2}{ax}.$$

**Answer:** $\dfrac{f(x) - f(a)}{x - a} = -\dfrac{2}{ax}$.

---

## Check: The Difference Quotient

? Let $f(x) = x^2 - 4x$. Simplify $\dfrac{f(2 + h) - f(2)}{h}$.

**Answer:** $h$

**Explain:** $f(2 + h) = (2 + h)^2 - 4(2 + h) = 4 + 4h + h^2 - 8 - 4h = h^2 - 4$, and $f(2) = 4 - 8 = -4$. So the top is $h^2 - 4 - (-4) = h^2$, and $\frac{h^2}{h} = h$. Forgetting to subtract $f(2)$, or subtracting it with the wrong sign, leaves a stray constant.

---

## Check: The Difference Quotient

? Let $f(x) = 3x^2 + x$. Simplify $\dfrac{f(a + h) - f(a)}{h}$.

**Answer:** $6a + 3h + 1$

**Explain:** $f(a + h) = 3(a^2 + 2ah + h^2) + a + h = 3a^2 + 6ah + 3h^2 + a + h$. Subtract $f(a) = 3a^2 + a$: the top is $6ah + 3h^2 + h = h(6a + 3h + 1)$. Cancel $h$ to get $6a + 3h + 1$. A common slip is $3(a + h)^2 = 3a^2 + 3h^2$, which loses the $6ah$ term.

---

## Building a Function from Words

A **mathematical model** uses functions to describe a real-world situation, so that we can understand how quantities are related and make predictions. The modelling loop is: formulate the model, solve it, interpret the result in the real world, and test it against reality.

Many problems describe a function **verbally** and ask for the formula. Formulating it follows a recipe:

1. Name the variables and draw a picture.
2. Write what you know as equations.
3. Use them to eliminate every variable except the input.
4. State the domain that makes **physical** sense.

**Example.** A rectangle has perimeter $24$ m. Express its area $A$ as a function of the length $L$ of one side.

- Let the other side be $W$. The perimeter gives $2L + 2W = 24$, so $W = 12 - L$.
- The area is $A = LW = L(12 - L)$.
- Both sides must be positive: $L > 0$ and $12 - L > 0$.

$$A(L) = 12L - L^2, \qquad 0 < L < 12.$$

The formula alone would accept $L = 20$, but a side of $20$ m leaves $W = -8$: the physical domain is smaller than the algebraic one.

---

## Check: Building a Function from Words

? A rectangle has area $36$ m². Express its perimeter $P$ as a function of the length $L$ of one side.

**Answer:** $2L + \frac{72}{L}$

**Explain:** The other side is $W = \frac{36}{L}$, since $LW = 36$. Then $P = 2L + 2W = 2L + \frac{72}{L}$, for $L > 0$. Forgetting to double $W$ gives $2L + \frac{36}{L}$.

---

## Check: Building a Function from Words

? A box with an open top has a square base of side $x$ cm and a height of $5$ cm. What is its surface area $S(x)$ (the base plus the four sides)?

1. $S = x^2 + 5x$
2. $S = 2x^2 + 20x$
3. $S = x^2 + 20x$
4. $S = 5x^2$
5. $S = x^2 + 10x$

**Correct:** 3
**Explain:** The base is $x \cdot x = x^2$. Each of the four sides is an $x \times 5$ rectangle, area $5x$, so together $20x$. With no top, $S = x^2 + 20x$. Option 2 counts a lid as well.

---

## Check: Last Questions

? What is the domain of $f(x) = \dfrac{x}{x^2 + 1}$?

1. $x \neq 1$
2. $x \neq \pm 1$
3. $x > -1$
4. $\mathbb{R}$
5. $x \neq 0$

**Correct:** 4
**Explain:** $x^2 \ge 0$, so $x^2 + 1 \ge 1$ is never $0$. Nothing can fail, so the domain is all of $\mathbb{R}$. Options 1 and 2 solve $x^2 - 1 = 0$, which is a different denominator.

---

## Check: Last Questions

? Let $f(x) = \lvert x \rvert + \lfloor x \rfloor$. Find $f(-1.5)$.

**Answer:** $-0.5$

**Explain:** $\lvert -1.5 \rvert = 1.5$ and $\lfloor -1.5 \rfloor = -2$ (round **down**, further from $0$). So $f(-1.5) = 1.5 + (-2) = -0.5$. Using $\lfloor -1.5\rfloor = -1$ gives $0.5$.

---

## Check: Last Questions

? Let $f(x) = 1 - 2x^2$. Simplify $\dfrac{f(a + h) - f(a)}{h}$.

**Answer:** $-4a - 2h$

**Explain:** $f(a + h) = 1 - 2(a^2 + 2ah + h^2) = 1 - 2a^2 - 4ah - 2h^2$. Subtract $f(a) = 1 - 2a^2$: the top is $-4ah - 2h^2 = h(-4a - 2h)$. Cancel $h$: $-4a - 2h$. Distributing the $-2$ to only the first term of the square is the usual slip.

---

## Check: Last Questions

? A taxi charges $\$3$ for the first kilometre (or part of it) and $\$1.20$ for each further kilometre or part of one. Which formula gives the fare for a trip of $d > 0$ km?

1. $F(d) = 3 + 1.2\,d$
2. $F(d) = 3 + 1.2\big(\lfloor d \rfloor - 1\big)$
3. $F(d) = 3 + 1.2\,\lceil d \rceil$
4. $F(d) = 1.2\,\lceil d \rceil$
5. $F(d) = 3 + 1.2\big(\lceil d \rceil - 1\big)$

**Correct:** 5
**Explain:** This is the postage pattern: $\lceil d \rceil$ counts the started kilometres, the first costs $\$3$, and the other $\lceil d \rceil - 1$ cost $\$1.20$ each. Check $d = 2.5$: three kilometres started, fare $3 + 1.2 \cdot 2 = 5.40$. Option 2 rounds down, so a $1.5$ km trip would cost only $\$3$; option 3 charges the first kilometre twice.

---

## Stewart Warm-up

The next checks are exercises from Stewart's *Calculus* (8th ed.), the course textbook, §1.1. The homework exercises #23–54 have their own exercise set at the end of this series. Before each one, ask:

1. Is it about **equality** of functions? Compare the domains, not just the formulas.
2. Is it a **word problem**? Name the variables, write the facts, eliminate.
3. Is it a **rate that changes** at some point? Write a piecewise function and use the right piece.

---

## Check: Stewart Warm-up

? **From Stewart §1.1 #1.** Let $f(x) = x + \sqrt{2 - x}$ and $g(u) = u + \sqrt{2 - u}$. Is $f = g$?

1. No, because they use different variables.
2. No, because $f$ is defined at $x = 2$ but $g$ is not defined at $u = 2$.
3. Yes, because both have domain $(-\infty, 2]$ and the same rule.
4. Yes, but only for inputs $x \ge 0$.
5. No, because $g$ has a larger domain.

**Correct:** 3
**Explain:** The name of the input letter does not matter: both rules say "add the input to the square root of $2$ minus the input". Both need $2 - x \ge 0$, so both domains are $(-\infty, 2]$. Same domain, same outputs: $f = g$.

---

## Check: Stewart Warm-up

? **From Stewart §1.1 #57.** A rectangle has perimeter $20$ m. Express its area $A$ as a function of the length $L$ of one of its sides.

**Answer:** $10L - L^2$

**Explain:** The other side is $W$ with $2L + 2W = 20$, so $W = 10 - L$. Then $A = L(10 - L) = 10L - L^2$, with domain $0 < L < 10$ so that both sides are positive.

---

## Check: Stewart Warm-up

? **From Stewart §1.1 #66.** An electricity company charges a base rate of $\$10$ a month, plus $6$ cents per kilowatt-hour (kWh) for the first $1200$ kWh and $7$ cents per kWh for all usage over $1200$ kWh. What is the monthly cost, in dollars, of using $2000$ kWh?

**Answer:** $138$

**Explain:** The cost is piecewise: $E(x) = 10 + 0.06x$ for $0 \le x \le 1200$, and $E(x) = 82 + 0.07(x - 1200)$ for $x > 1200$ (the $82$ is the cost of the first $1200$ kWh: $10 + 72$). For $x = 2000$ use the second piece: $82 + 0.07 \cdot 800 = 82 + 56 = 138$. Charging $7$ cents on all $2000$ kWh gives $150$, which is the trap.

---

## Check: Stewart Warm-up

? **From Stewart §1.1 #67.** In a certain country there is no income tax on income up to $\$10{,}000$. Income over $\$10{,}000$ is taxed at $10\%$ up to an income of $\$20{,}000$, and income over $\$20{,}000$ is taxed at $15\%$. How much tax, in dollars, is due on an income of $\$26{,}000$?

**Answer:** $1900$

**Explain:** Tax each slice at its own rate. The first $\$10{,}000$: $0$. The slice from $\$10{,}000$ to $\$20{,}000$: $10\%$ of $10{,}000 = 1000$. The slice above $\$20{,}000$: $15\%$ of $6{,}000 = 900$. Total $1000 + 900 = 1900$. Taxing the whole $\$26{,}000$ at $15\%$ gives $3900$, which is not how brackets work.

---

## Wrap-Up

Your cheat sheet for this lesson:

- **Function:** each input gets **at most one** output. Graph test: every vertical line meets the graph at most once.
- **Evaluate:** replace every $x$ by the input **in brackets**. $f(a + h) \neq f(a) + h$.
- **Domain:** no zero denominators, nothing negative under an even root, logs of positive numbers only. Odd roots accept everything.
- **Range:** what each piece can produce, or solve $f(x) = y$ for $x$.
- **Equal functions:** same domain **and** same outputs. Cancelling a factor can change the domain.
- **Four representations:** formula, table, graph, words.
- **Floor / ceiling:** $\lfloor x \rfloor$ rounds down, $\lceil x \rceil$ rounds up; careful with negatives.
- **Piecewise:** pick the piece by its condition first. Graph: solid dot = included, open circle = not.
- **$\lvert u \rvert$:** split where the inside $u$ changes sign.
- **Difference quotient:** $\frac{f(a + h) - f(a)}{h}$: expand, cancel the $h$-free terms, factor out $h$, cancel.

Next up: **Functions, Part 2: Lines, Quadratics and Properties.** You will build linear models from two data points, sketch parabolas, and test functions for being increasing, even, odd or periodic.

---

## Check: Final

? Let $f(x) = \dfrac{1}{x + 1}$. Simplify $\dfrac{f(a + h) - f(a)}{h}$.

1. $\dfrac{1}{(a + h + 1)(a + 1)}$
2. $-\dfrac{1}{(a + 1)^2}$
3. $\dfrac{h}{(a + h + 1)(a + 1)}$
4. $-\dfrac{1}{(a + h + 1)(a + 1)}$
5. $\dfrac{1}{h}$

**Correct:** 4
**Explain:** Combine the top over a common denominator: $\frac{1}{a + h + 1} - \frac{1}{a + 1} = \frac{(a + 1) - (a + h + 1)}{(a + h + 1)(a + 1)} = \frac{-h}{(a + h + 1)(a + 1)}$. Dividing by $h$ cancels the $h$: $-\frac{1}{(a + h + 1)(a + 1)}$. Option 1 loses the minus sign; option 2 is what this tends to as $h \to 0$ (the derivative you will meet in Chapter 3), not the quotient itself.
