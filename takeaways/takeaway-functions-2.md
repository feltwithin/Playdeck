## Welcome

The simplest functions are straight lines, and they are also the most useful: whenever one quantity grows at a **constant rate** with another, a line models it. In this lesson you build linear models from two data points, exactly as engineers and economists do, then move on to parabolas and to the properties that describe the shape of any graph.

This is Part 2 of a five-part series on Chapter 2a (Functions). You need **Part 1**: evaluating a function, domain and range, and piecewise functions.

You will learn to:

- compute the **slope** of a line and write its equation in three forms,
- build a **linear model** with the four-step modelling recipe, and interpret its slope and intercept,
- sketch a **quadratic** from its vertex and intercepts,
- recognise the basic families: $\frac1x$, the trigonometric functions, powers, polynomials,
- decide whether a function is **increasing** or **decreasing**, **even**, **odd** or **periodic**.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| slope | hệ số góc (độ dốc) |
| $x$-intercept / $y$-intercept | hoành độ giao điểm với trục $Ox$ / tung độ giao điểm với trục $Oy$ |
| linear / quadratic function | hàm bậc nhất / hàm bậc hai |
| vertex, axis of symmetry | đỉnh, trục đối xứng |
| increasing / decreasing | đồng biến (tăng) / nghịch biến (giảm) |
| even / odd function | hàm chẵn / hàm lẻ |
| periodic, period | tuần hoàn, chu kỳ |

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears. Cards titled **Worked Example** reveal one step at a time: try the next step yourself before you reveal it.

---

## The Big Picture

Here is the whole lesson on one card. Each idea uses only the ideas above it.

1. **Slope.** $m = \dfrac{y_2 - y_1}{x_2 - x_1}$: rise over run. Horizontal lines have slope $0$; vertical lines have no slope.
2. **Equations of a line.** Standard $Ax + By = C$, point-slope $y = m(x - x_A) + y_A$, slope-intercept $y = mx + b$.
3. **Linear models.** Name the variables, assume $y = mx + b$, solve for $m$ and $b$ from two data points, predict, interpret.
4. **Quadratics.** $f(x) = ax^2 + bx + c$ is a parabola with vertex at $x = -\frac{b}{2a}$, opening up if $a > 0$ and down if $a < 0$.
5. **Increasing / decreasing.** Bigger input gives bigger (or smaller) output on an interval.
6. **Symmetry.** Even: $f(-x) = f(x)$, mirror image in the $y$-axis. Odd: $f(-x) = -f(x)$, symmetric about the origin.
7. **Periodic.** $f(x + T) = f(x)$ for all $x$: the graph repeats every $T$.

---

## The Slope of a Line

The **slope** $m$ of a non-vertical line measures its steepness. Through two points $(x_1, y_1)$ and $(x_2, y_2)$ on the line,

$$m = \tan\theta = \frac{\text{rise}}{\text{run}} = \frac{\Delta y}{\Delta x} = \frac{y_2 - y_1}{x_2 - x_1} = \frac{y_1 - y_2}{x_1 - x_2},$$

where $\theta$ is the angle between the line and the positive $x$-axis. Similar triangles show that **any two points** on the line give the same slope.

- $m > 0$: the line rises from left to right.
- $m < 0$: the line falls.
- $m = 0$: the line is **horizontal**.
- A **vertical** line has $\Delta x = 0$, so its slope is **undefined**.

Two more words: the **$x$-intercept** is the $x$-coordinate where the line crosses the $x$-axis ($y = 0$), and the **$y$-intercept** is the $y$-coordinate where it crosses the $y$-axis ($x = 0$).

**Example.** Through $(1, 2)$ and $(4, 11)$: $m = \frac{11 - 2}{4 - 1} = \frac93 = 3$. Each step of $1$ to the right raises the line by $3$.

---

## Check: The Slope of a Line

? Find the slope of the line through $(-1, 4)$ and $(3, -4)$.

**Answer:** $-2$

**Explain:** $m = \frac{-4 - 4}{3 - (-1)} = \frac{-8}{4} = -2$. Mixing the order (top from one point first, bottom from the other first) gives $+2$; dividing run by rise gives $-\frac12$.

---

## Check: The Slope of a Line

? What is the slope of the line through $(2, 5)$ and $(2, -1)$?

1. $0$
2. $3$
3. $-6$
4. $\frac{1}{3}$
5. Undefined: the line is vertical.

**Correct:** 5
**Explain:** Both points have $x = 2$, so $\Delta x = 0$ and $\frac{\Delta y}{\Delta x} = \frac{-6}{0}$ is undefined. The line is the vertical line $x = 2$. Option 1 is the slope of a **horizontal** line, where $\Delta y = 0$.

---

## Three Equations of a Line

The same line can be written in three forms.

**Standard form:** $Ax + By = C$ with $A, B, C \in \mathbb{R}$. Example: $2x + 3y = 6$.

**Point-slope form**, for the line of slope $m$ through $(x_A, y_A)$:

$$y = m(x - x_A) + y_A.$$

Example: slope $-\frac23$ through $(0, 2)$ gives $y = -\frac23(x - 0) + 2$.

**Slope-intercept form:**

$$y = mx + b \equiv \beta_0 + \beta_1 x,$$

where $b = \beta_0$ is the $y$-intercept and $m = \beta_1$ the slope. (Statistics writes lines as $\beta_0 + \beta_1 x$.) Example: $y = -\frac23 x + 2$.

All three examples are **the same line**. Solving $2x + 3y = 6$ for $y$ gives $3y = -2x + 6$, so $y = -\frac23 x + 2$. Its intercepts:

- $y$-intercept: put $x = 0$: $y = 2$.
- $x$-intercept: put $y = 0$: $2x = 6$, so $x = 3$.

Use point-slope form to **build** a line, slope-intercept form to **read** it.

---

## Worked Example: The Line Through Two Points

? Find the equation of the line through $(-2, 1)$ and $(4, 10)$ in slope-intercept form, and find its $x$-intercept.

**Step:** Slope: $m = \dfrac{10 - 1}{4 - (-2)} = \dfrac{9}{6} = \dfrac32$.

**Step:** Point-slope form with the point $(-2, 1)$: $y = \frac32\big(x - (-2)\big) + 1 = \frac32(x + 2) + 1$.

**Step:** Expand: $y = \frac32 x + 3 + 1 = \frac32 x + 4$.

**Step:** Check with the other point: $x = 4$ gives $\frac32 \cdot 4 + 4 = 6 + 4 = 10$ ✓.

**Step:** $x$-intercept: set $y = 0$: $\frac32 x = -4$, so $x = -\frac83$.

**Answer:** $y = \frac32 x + 4$, with $x$-intercept $-\frac83$.

---

## Check: Three Equations of a Line

? Find the equation of the line through $(1, 2)$ and $(3, 8)$. Enter the right-hand side of $y = mx + b$.

**Answer:** $3x - 1$

**Explain:** $m = \frac{8 - 2}{3 - 1} = 3$. Point-slope with $(1, 2)$: $y = 3(x - 1) + 2 = 3x - 1$. Check $(3, 8)$: $9 - 1 = 8$ ✓.

---

## Check: Three Equations of a Line

? Find the $x$-intercept of the line $4x - 5y = 20$.

**Answer:** $5$

**Explain:** On the $x$-axis, $y = 0$: $4x = 20$, so $x = 5$. Putting $x = 0$ instead gives $y = -4$, the $y$-intercept.

---

## Steps of Modelling

A **linear model** assumes that one quantity changes at a constant rate with another. Building one follows four steps:

1. **Identify** the problem and **define the variables**. Formulate the model: $y = mx + b$.
2. **Solve** the model: use the data to find $m$ and $b$.
3. **Predict** with the model, if required.
4. **Interpret**: explain what the slope and the intercept mean, and whether the results are sensible.

With two data points, step 2 is a system of two equations in $m$ and $b$. **Subtract** one equation from the other: $b$ cancels and $m$ drops out.

Real data sets usually have **many** points that only roughly lie on a line, such as fuel prices against each other, or test scores against a disease index. Then we use the line that **best fits** the data, found by regression in statistics. The steps and the interpretation stay the same.

---

## Worked Example: Petrol Use

? A car uses $6$ litres of petrol for $100$ km and $9$ litres for $150$ km. Assuming a linear relation, find the petrol-use equation and predict the usage for $30$ km.

**Step:** **Identify.** Let $x$ = distance (km) and $y$ = petrol used (litres). Model: $y = mx + b$.

**Step:** **Solve.** The data give two equations:
$$
\begin{cases}
6 = 100m + b, \\
9 = 150m + b.
\end{cases}
$$
Subtract the first from the second: $3 = 50m$, so $m = 0.06$. Then $b = 6 - 100(0.06) = 0$. So $y = 0.06x$.

**Step:** **Predict.** At $x = 30$: $y = 0.06 \cdot 30 = 1.8$ litres.

**Step:** **Interpret.** The slope $m = 0.06$ means the car uses $0.06$ L per km. The intercept $b = 0$ means no petrol is used when the distance is zero. Petrol use is proportional to distance.

**Answer:** $y = 0.06x$; a $30$ km trip uses $1.8$ L.

---

## Worked Example: Study Hours

? A student who studies $6$ hours per day scores $80$ marks, and one who studies $3$ hours per day scores $50$ marks. Assuming a linear relation, find it and predict the score for $5$ hours per day.

**Step:** **Identify.** Let $x$ = study hours per day and $y$ = test score. Model: $y = mx + b$.

**Step:** **Solve.**
$$
\begin{cases}
80 = 6m + b, \\
50 = 3m + b.
\end{cases}
$$
Subtract: $30 = 3m$, so $m = 10$. Then $b = 50 - 3 \cdot 10 = 20$. So $y = 10x + 20$.

**Step:** **Predict.** At $x = 5$: $y = 10 \cdot 5 + 20 = 70$ marks.

**Step:** **Interpret.** Each extra hour of study adds about $10$ marks. The intercept $20$ is the baseline score with no study at all. The model cannot hold forever: at $9$ hours it predicts $110$ marks, more than a full score, so it is only valid for a limited range of $x$.

**Answer:** $y = 10x + 20$; $5$ hours a day predicts $70$ marks.

---

## Check: Linear Models

? A phone plan costs $\$23$ in a month with $200$ minutes of calls and $\$35$ in a month with $500$ minutes. Assuming a linear relation, what does a month with $350$ minutes cost, in dollars?

**Answer:** $29$

**Explain:** Let $x$ = minutes and $C = mx + b$. Subtract $23 = 200m + b$ from $35 = 500m + b$: $12 = 300m$, so $m = 0.04$. Then $b = 23 - 200(0.04) = 15$. So $C(350) = 0.04 \cdot 350 + 15 = 14 + 15 = 29$. (Since $350$ is halfway between $200$ and $500$, the cost is halfway between $23$ and $35$.)

---

## Check: Linear Models

? For the phone plan above, $C = 0.04x + 15$, where $x$ is the number of minutes. What does the number $15$ mean?

1. The cost of each minute of calls, in dollars.
2. The number of free minutes each month.
3. The fixed monthly fee in dollars, paid even with no calls.
4. The cost of $15$ minutes of calls.
5. The maximum monthly bill, in dollars.

**Correct:** 3
**Explain:** $15$ is the intercept: the value of $C$ at $x = 0$, the bill for a month with no calls. The **slope** $0.04$ is the cost per minute (option 1 describes the slope, not the intercept).

---

## Quadratic Functions

A **quadratic function** is $f(x) = ax^2 + bx + c$ with $a \neq 0$. Its graph is a **parabola**.

- If $a > 0$ it **opens upward** and the vertex is the lowest point; if $a < 0$ it **opens downward** and the vertex is the highest point.
- It is symmetric about a vertical line through the vertex, the **axis of symmetry**.

To sketch it, find three things:

1. **Vertex:** $x_v = -\dfrac{b}{2a}$ and $y_v = f(x_v)$.
2. **$x$-intercepts:** solve $ax^2 + bx + c = 0$ with the quadratic formula
$$x = \frac{-b \pm \sqrt{b^2 - 4ac}}{2a}.$$
If $b^2 - 4ac < 0$ there are none: the parabola does not reach the $x$-axis.
3. **$y$-intercept:** $f(0) = c$.

The graph of a **nonlinear** function is curved, so two points are not enough: we need at least three. More points make the sketch more accurate, but plotting too many makes it hard to keep the curve smooth. Vertex plus intercepts is the efficient choice.

---

## Worked Example: Sketching a Parabola

? Sketch the graph of $f(x) = 3x^2 + 2x - 1$.

**Step:** Here $a = 3$, $b = 2$, $c = -1$. Since $a > 0$ the parabola opens upward.

**Step:** **Vertex:** $x_v = -\frac{b}{2a} = -\frac{2}{6} = -\frac13$, and
$$y_v = f\!\left(-\tfrac13\right) = 3 \cdot \tfrac19 - \tfrac23 - 1 = \tfrac13 - \tfrac23 - 1 = -\tfrac43.$$

**Step:** **$x$-intercepts:** solve $3x^2 + 2x - 1 = 0$:
$$x = \frac{-2 \pm \sqrt{2^2 - 4 \cdot 3 \cdot (-1)}}{2 \cdot 3} = \frac{-2 \pm 4}{6},$$
so $x_1 = -1$ and $x_2 = \frac13$.

**Step:** **$y$-intercept:** $f(0) = -1$.

**Step:** Plot the vertex $\left(-\frac13, -\frac43\right)$, the points $(-1, 0)$, $\left(\frac13, 0\right)$ and $(0, -1)$, and draw a smooth U through them. Check the symmetry: the intercepts $-1$ and $\frac13$ are equally far ($\frac23$) from the axis $x = -\frac13$ ✓.

**Answer:** An upward parabola with vertex $\left(-\frac13, -\frac43\right)$, crossing the $x$-axis at $-1$ and $\frac13$ and the $y$-axis at $-1$.

---

## Check: Quadratic Functions

? Find the $y$-coordinate of the vertex of $f(x) = 2x^2 - 8x + 3$.

**Answer:** $-5$

**Explain:** $x_v = -\frac{b}{2a} = -\frac{-8}{4} = 2$. Then $y_v = f(2) = 2 \cdot 4 - 16 + 3 = -5$. Using $x_v = -2$ (dropping the minus sign in $-\frac{b}{2a}$) gives $27$.

---

## Check: Quadratic Functions

? Which description fits the graph of $f(x) = -x^2 + 4x + 5$?

1. Opens upward, vertex $(2, 9)$, $x$-intercepts $-1$ and $5$.
2. Opens downward, vertex $(2, 9)$, $x$-intercepts $-1$ and $5$.
3. Opens downward, vertex $(-2, -7)$, $x$-intercepts $1$ and $-5$.
4. Opens downward, vertex $(2, 9)$, no $x$-intercepts.
5. Opens upward, vertex $(-2, 1)$, $x$-intercepts $1$ and $-5$.

**Correct:** 2
**Explain:** $a = -1 < 0$, so it opens downward. $x_v = -\frac{4}{2(-1)} = 2$ and $f(2) = -4 + 8 + 5 = 9$. For the intercepts, $-x^2 + 4x + 5 = 0 \iff x^2 - 4x - 5 = 0 \iff (x - 5)(x + 1) = 0$, so $x = 5$ or $x = -1$. A downward parabola with its top above the axis must cross it, which rules out option 4.

---

## A Catalog of Basic Functions

Besides lines and parabolas, a few families come up again and again.

- **Polynomial:** $a_nx^n + \dots + a_1x + a_0$, such as $1 - 1.1t + 2.54t^2$ (degree $2$).
- **Power function:** $x^a$ with a **constant exponent**, such as $x^3$, $x^\pi$ or $\sqrt[4]{x} = x^{1/4}$ (a root).
- **Rational function:** a ratio of polynomials, such as $\frac{2x^3}{1 - x^2}$. The simplest is the **hyperbola** $f(x) = \frac1x$: domain $x \neq 0$, the graph has two branches, and it approaches the $y$-axis ($x = 0$) and the $x$-axis without touching them.
- **Exponential function:** $a^x$ with a **constant base**, such as $5^t$ or $\pi^x$ (Part 3).
- **Logarithmic function:** $\log_a x$ (Part 3).
- **Trigonometric functions:** $\sin x$ and $\cos x$ repeat every $2\pi$ and stay between $-1$ and $1$. $\tan x = \frac{\sin x}{\cos x}$ and $\cot x = \frac{\cos x}{\sin x}$ repeat every $\pi$ and have vertical asymptotes where their denominators are $0$.

The trap is $x^\pi$ against $\pi^x$: if the **variable is in the base**, it is a power function; if the **variable is in the exponent**, it is exponential.

---

## Check: A Catalog of Basic Functions

? Which of these is an **exponential** function?

1. $f(x) = x^5$
2. $f(x) = \sqrt[3]{x}$
3. $f(x) = \dfrac{x}{1 + x}$
4. $f(x) = 2^x$
5. $f(x) = x^2(2 - x^3)$

**Correct:** 4
**Explain:** In $2^x$ the variable is in the exponent and the base is constant: exponential. Option 1 is a power function (variable in the base), option 2 a root, option 3 rational, option 5 a polynomial of degree $5$.

---

## Increasing and Decreasing Functions

A function $f$ is **increasing** on an interval $I$ in its domain if, for all $x_1, x_2 \in I$,

$$x_1 < x_2 \implies f(x_1) \le f(x_2),$$

and **decreasing** on $I$ if $x_1 < x_2 \implies f(x_1) \ge f(x_2)$. (With strict $<$ and $>$ we say *strictly* increasing or decreasing.) A function that is increasing or decreasing on $I$ is called **monotone** there.

In words: moving right on the graph, an increasing function never goes down.

**Example 1.** $f(x) = 2x + 1$ is increasing on $\mathbb{R}$: the slope of the line is $2 > 0$.

**Example 2.** $g(x) = x^2$ is increasing on $(0, \infty)$, because $0 < x_1 < x_2 \implies x_1^2 < x_2^2$. It is decreasing on $(-\infty, 0)$, because $x_1 < x_2 < 0 \implies x_1^2 > x_2^2$. (For instance $-3 < -2$ but $9 > 4$.)

So whether a function is increasing depends on the **interval**. A parabola switches at its vertex.

---

## Check: Increasing and Decreasing

? On which interval is $f(x) = (x - 3)^2$ decreasing?

1. $(3, \infty)$
2. $(-3, \infty)$
3. $(-\infty, 3)$
4. $(-\infty, -3)$
5. $\mathbb{R}$

**Correct:** 3
**Explain:** This is $x^2$ moved $3$ units right: an upward parabola with vertex at $x = 3$. It falls to the left of the vertex, on $(-\infty, 3)$, and rises on $(3, \infty)$. Option 4 uses the wrong sign for the vertex.

---

## Check: Increasing and Decreasing

? Let $f(x) = \dfrac{1}{x}$. Which statement is true?

1. $f$ is decreasing on $(-\infty, 0) \cup (0, \infty)$.
2. $f$ is increasing on $(0, \infty)$.
3. $f$ is decreasing on $(0, \infty)$ and on $(-\infty, 0)$, but not on their union.
4. $f$ is increasing on $(-\infty, 0)$.
5. $f$ is neither increasing nor decreasing on any interval.

**Correct:** 3
**Explain:** On $(0, \infty)$, a bigger $x$ gives a smaller $\frac1x$; the same on $(-\infty, 0)$. But across the gap it fails: $-1 < 1$ and yet $f(-1) = -1 < f(1) = 1$, so $f$ is not decreasing on the union. Option 1 is the trap.

---

## Symmetry: Even and Odd Functions

A function is **symmetric about the $y$-axis** if

$$f(-x) = f(x) \quad \text{for all } x \text{ in its domain}.$$

Such a function is called **even**. The left half of its graph is the mirror image of the right half. Examples: $x^2$, $\lvert x \rvert$, $\cos x$, and the **standard normal density** of statistics (mean $\mu = 0$, standard deviation $\sigma = 1$):

$$f(z) = \frac{1}{\sqrt{2\pi}}\exp\!\left(-\frac{z^2}{2}\right), \qquad z \in \mathbb{R},$$

which is symmetric about $z = 0$, because $(-z)^2 = z^2$.

A function is **odd** if $f(-x) = -f(x)$ for all $x$. Its graph is **symmetric about the origin**: rotating it by $180°$ gives the same graph. Examples: $x$, $x^3$, $\frac1x$, $\sin x$.

**To test**, compute $f(-x)$ and simplify:

- $f(x) = x^4 - 2x^2$: $f(-x) = x^4 - 2x^2 = f(x)$, so **even**.
- $f(x) = x^3 + x$: $f(-x) = -x^3 - x = -f(x)$, so **odd**.
- $f(x) = x^2 + x$: $f(-x) = x^2 - x$, which is neither $f(x)$ nor $-f(x)$, so **neither**.

For polynomials: only even powers means even; only odd powers means odd. A constant term counts as an even power ($x^0$).

---

## Check: Even and Odd Functions

? Is $f(x) = x^2 + \cos x$ even, odd or neither?

1. Odd, because $\cos x$ is odd.
2. Neither, because it mixes a polynomial and a trigonometric function.
3. Odd, because $f(0) = 1$.
4. Neither, because $f(-x) = x^2 - \cos x$.
5. Even, because $f(-x) = (-x)^2 + \cos(-x) = x^2 + \cos x$.

**Correct:** 5
**Explain:** $(-x)^2 = x^2$ and $\cos(-x) = \cos x$ (cosine is even), so $f(-x) = f(x)$. A sum of even functions is even, whatever their types. Option 4 confuses $\cos(-x)$ with $-\cos x$.

---

## Check: Even and Odd Functions

? Is $f(x) = x^3 - 2$ even, odd or neither?

1. Even
2. Odd
3. Neither
4. Both even and odd
5. Odd for $x > 0$ and even for $x < 0$

**Correct:** 3
**Explain:** $f(-x) = -x^3 - 2$, while $f(x) = x^3 - 2$ and $-f(x) = -x^3 + 2$. It matches neither. The constant $-2$ is an even power ($x^0$) mixed with the odd power $x^3$. An odd function must have $f(0) = 0$, and here $f(0) = -2$.

---

## Check: Even and Odd Functions

? A function $f$ is odd and $f(3) = 7$. Find $f(-3)$.

**Answer:** $-7$

**Explain:** Odd means $f(-x) = -f(x)$, so $f(-3) = -f(3) = -7$. If $f$ were even, the answer would be $7$.

---

## Periodic Functions

A function is **periodic** with period $T > 0$ if

$$f(x + T) = f(x) \quad \text{for all } x.$$

The graph repeats itself every $T$ units. The smallest such $T$ is called **the** period.

**Examples.**

- $\sin x$ and $\cos x$ have period $2\pi$; $\tan x$ and $\cot x$ have period $\pi$.
- Seasonal demand for products like ice cream or holiday gifts repeats every year. With $t$ in months, $D(t + 12) \approx D(t)$, so $D$ is approximately periodic with period $12$ months.

**Changing the period.** For $b > 0$, $\sin(bx)$ completes one cycle when $bx$ runs through $2\pi$, that is when $x$ runs through $\frac{2\pi}{b}$:

$$\text{period of } \sin(bx) \text{ and } \cos(bx) = \frac{2\pi}{b}, \qquad \text{period of } \tan(bx) = \frac{\pi}{b}.$$

So $\sin(2x)$ repeats twice as often as $\sin x$ (period $\pi$), and $\sin\frac{x}{2}$ half as often (period $4\pi$). Part 4 explains this as a horizontal shrink or stretch.

---

## Check: Periodic Functions

? Find the period of $f(x) = \sin(3x)$.

**Answer:** $\frac{2\pi}{3}$

**Explain:** $\sin(bx)$ has period $\frac{2\pi}{b}$, here $\frac{2\pi}{3}$. Check: $f\!\left(x + \frac{2\pi}{3}\right) = \sin(3x + 2\pi) = \sin(3x)$ ✓. Answering $6\pi$ multiplies by $3$ instead of dividing.

---

## Check: Periodic Functions

? What is the period of $g(x) = \tan(2x)$?

1. $\dfrac{\pi}{2}$
2. $\pi$
3. $2\pi$
4. $4\pi$
5. $\dfrac{\pi}{4}$

**Correct:** 1
**Explain:** $\tan x$ has period $\pi$ (not $2\pi$), so $\tan(bx)$ has period $\frac{\pi}{b} = \frac{\pi}{2}$. Option 2 is the period of $\tan x$ itself, and it is also what the sine rule $\frac{2\pi}{b}$ gives by mistake. Option 4 multiplies by $2$ instead of dividing.

---

## Check: Last Questions

? A line passes through $(0, 4)$ and is parallel to $y = -3x + 1$. Find its $x$-intercept.

**Answer:** $\frac{4}{3}$

**Explain:** Parallel lines have equal slopes, so $m = -3$, and the $y$-intercept is $4$: $y = -3x + 4$. Setting $y = 0$ gives $3x = 4$, $x = \frac43$.

---

## Check: Last Questions

? Which function is **even**?

1. $f(x) = x^3 \cos x$
2. $f(x) = x \sin x$
3. $f(x) = x + \lvert x \rvert$
4. $f(x) = (x + 1)^2$
5. $f(x) = \sin x + 1$

**Correct:** 2
**Explain:** $f(-x) = (-x)\sin(-x) = (-x)(-\sin x) = x\sin x$: odd times odd is even. Option 1 is even times odd, so odd. Options 3, 4 and 5 are neither: for example $(x + 1)^2$ is $x^2$ shifted, and its axis is $x = -1$, not the $y$-axis.

---

## Check: Last Questions

? A taxi company charges a fixed amount plus a constant rate per km. A $4$ km ride costs $\$7.60$ and a $10$ km ride costs $\$15.40$. What is the fixed amount, in dollars?

**Answer:** $2.4$

**Explain:** Subtract $7.60 = 4m + b$ from $15.40 = 10m + b$: $7.80 = 6m$, so $m = 1.30$ per km. Then $b = 7.60 - 4(1.30) = 7.60 - 5.20 = 2.40$.

---

## Stewart Warm-up

The next checks are exercises from Stewart's *Calculus* (8th ed.), §1.1 and §1.2. Before each one, ask:

1. Is it a **linear model**? Define the variables, subtract the two data equations to get the slope.
2. Is it about **symmetry**? Compute $f(-x)$ and compare it with $f(x)$ and $-f(x)$.

---

## Check: Stewart Warm-up

? **From Stewart §1.2 #7(c).** Which line has slope $2$ and satisfies $f(2) = 1$? Enter the right-hand side of $y = mx + b$.

**Answer:** $2x - 3$

**Explain:** Point-slope form with slope $2$ through $(2, 1)$: $y = 2(x - 2) + 1 = 2x - 3$. Check: $2 \cdot 2 - 3 = 1$ ✓.

---

## Check: Stewart Warm-up

? **From Stewart §1.2 #18.** A furniture factory finds that it costs $\$2200$ to manufacture $100$ chairs in one day and $\$4800$ to produce $300$ chairs in one day. Assuming the relation is linear, express the cost $C$ as a function of the number $x$ of chairs produced.

**Answer:** $13x + 900$

**Explain:** Subtract $2200 = 100m + b$ from $4800 = 300m + b$: $2600 = 200m$, so $m = 13$. Then $b = 2200 - 1300 = 900$. So $C(x) = 13x + 900$. The slope $13$ is the cost of each extra chair; the intercept $\$900$ is the daily fixed cost, paid even when no chairs are made.

---

## Check: Stewart Warm-up

? **From Stewart §1.2 #20.** The monthly cost of driving a car depends on the distance driven. Lynn found that in May it cost her $\$380$ to drive $480$ mi and in June $\$460$ to drive $800$ mi. Assuming a linear relation, predict the cost, in dollars, of driving $1500$ mi per month.

**Answer:** $635$

**Explain:** Slope: $m = \frac{460 - 380}{800 - 480} = \frac{80}{320} = \frac14$ dollar per mile. Intercept: $b = 380 - \frac14 \cdot 480 = 380 - 120 = 260$. So $C = \frac14 d + 260$ and $C(1500) = 375 + 260 = 635$.

---

## Check: Stewart Warm-up

? **From Stewart §1.2 #17(c).** Crickets of a certain species chirp $113$ times per minute at $70\,°$F and $173$ times per minute at $80\,°$F. Assuming the temperature $T$ is a linear function of the number $N$ of chirps per minute, estimate the temperature when the crickets chirp $150$ times per minute. Round to one decimal place.

**Answer:** $\frac{457}{6}$

**Tolerance:** 0.06

**Explain:** Slope: $\frac{80 - 70}{173 - 113} = \frac{10}{60} = \frac16$ °F per chirp per minute. Point-slope form: $T = \frac16(N - 113) + 70 = \frac{N}{6} + \frac{307}{6}$. At $N = 150$: $T = \frac{150 + 307}{6} = \frac{457}{6} \approx 76.2\,°$F. Make sure $T$ is the output: modelling $N$ as a function of $T$ answers a different question.

---

## Check: Stewart Warm-up

? **From Stewart §1.1 #73.** Is $f(x) = \dfrac{x}{x^2 + 1}$ even, odd or neither?

1. Even
2. Neither
3. Even for $x > 0$ only
4. Odd
5. Both even and odd

**Correct:** 4
**Explain:** $f(-x) = \frac{-x}{(-x)^2 + 1} = \frac{-x}{x^2 + 1} = -f(x)$. The denominator is even, the numerator is odd, and odd divided by even is odd.

---

## Check: Stewart Warm-up

? **From Stewart §1.1 #80.** If $f$ is even and $g$ is odd, what can you say about the product $fg$?

1. $fg$ is always even.
2. $fg$ is always odd.
3. $fg$ is neither even nor odd in general.
4. $fg$ is even only if $f(0) = 0$.
5. $fg$ is always the zero function.

**Correct:** 2
**Explain:** $(fg)(-x) = f(-x)\,g(-x) = f(x)\cdot\big(-g(x)\big) = -(fg)(x)$. So the product is odd. The signs multiply like $+1$ (even) and $-1$ (odd): even·even and odd·odd are even, even·odd is odd. Option 3 is the rule for a **sum** of an even and an odd function.

---

## Wrap-Up

Your cheat sheet for this lesson:

- **Slope:** $m = \frac{y_2 - y_1}{x_2 - x_1}$; horizontal $0$, vertical undefined. Parallel lines have equal slopes.
- **Line forms:** $Ax + By = C$; $y = m(x - x_A) + y_A$; $y = mx + b$. Intercepts: set the other variable to $0$.
- **Modelling:** identify and define, solve ($m$, $b$ from two points: subtract the equations), predict, interpret (slope = rate, intercept = value at $0$).
- **Quadratic $ax^2 + bx + c$:** vertex $x = -\frac{b}{2a}$, up if $a > 0$; intercepts by the quadratic formula; $y$-intercept $c$.
- **Catalog:** variable in the base (power) vs in the exponent (exponential); $\frac1x$ has two branches; $\sin$, $\cos$ period $2\pi$, $\tan$, $\cot$ period $\pi$.
- **Increasing on $I$:** $x_1 < x_2 \Rightarrow f(x_1) \le f(x_2)$. Always name the interval.
- **Even:** $f(-x) = f(x)$, mirror in the $y$-axis. **Odd:** $f(-x) = -f(x)$, symmetric about the origin.
- **Periodic:** $f(x + T) = f(x)$. Period of $\sin(bx)$ is $\frac{2\pi}{b}$, of $\tan(bx)$ is $\frac{\pi}{b}$.

Next up: **Functions, Part 3: Exponentials and Logarithms.** You will model growth and decay with $a^x$ and $e^x$, and undo them with logarithms.

---

## Check: Final

? A company's profit is linear in the number of units sold. Selling $200$ units gives a profit of $\$1000$, and selling $500$ units gives $\$4600$. How many units must it sell to **break even** (profit $0$)?

1. $50$
2. $83$
3. $100$
4. $117$
5. $150$

**Correct:** 4
**Explain:** Slope: $m = \frac{4600 - 1000}{500 - 200} = \frac{3600}{300} = 12$ dollars per unit. Intercept: $b = 1000 - 12 \cdot 200 = -1400$, the fixed cost. Break even: $12x - 1400 = 0$, so $x = \frac{1400}{12} \approx 116.7$; the company must sell $117$ units. Option 2 ($\frac{1000}{12}$) forgets the intercept.
