---
topic: lines-and-linear-models
title: Lines and linear models
order: 130
kps:
  - key: lines-and-linear-models
    title: "Finding the equation of a line from two facts, and building a linear model from two data points"
    prerequisites: [functions-and-evaluation/evaluate-function]
---

# Lesson: full
:: id=lines-and-linear-models-lesson minutes=14 title="Lines and linear models"

## Slope and the three forms of a line
:: role=tutorial kp=lines-and-linear-models

The **slope** of the line through $(x_1, y_1)$ and $(x_2, y_2)$ is

$$m = \frac{\Delta y}{\Delta x} = \frac{y_2 - y_1}{x_2 - x_1}.$$

Any two points on the line give the same $m$. If $m > 0$ the line rises, if $m < 0$ it falls, $m = 0$ is horizontal, and a vertical line ($\Delta x = 0$) has no slope.

The same line can be written three ways:

- **standard form** $Ax + By = C$;
- **point-slope form**, slope $m$ through $(x_A, y_A)$: $y = m(x - x_A) + y_A$;
- **slope-intercept form** $y = mx + b$, where $b$ is the $y$-intercept.

Use point-slope form to **build** a line and slope-intercept form to **read** it. To find an intercept, set the other variable to $0$. **Parallel** lines have equal slopes.

---

## Example: the line through two points
:: role=example kp=lines-and-linear-models id=lines-and-linear-models-sec1

Find the line through $(-2, 1)$ and $(4, 10)$ in the form $y = mx + b$, and its $x$-intercept.

**Step 1: slope.** $m = \dfrac{10 - 1}{4 - (-2)} = \dfrac96 = \dfrac32$. Keep the same point first on top and bottom.

**Step 2: point-slope form.** With the point $(-2, 1)$: $y = \frac32(x + 2) + 1$.

**Step 3: expand.** $y = \frac32 x + 3 + 1 = \frac32 x + 4$.

**Step 4: check with the other point.** $x = 4$ gives $6 + 4 = 10$ ✓.

**Step 5: $x$-intercept.** Set $y = 0$: $\frac32 x = -4$, so $x = -\frac83$.

---

:: role=check kp=lines-and-linear-models id=lines-and-linear-models-check-1a
? Find the line through $(1, 2)$ and $(3, 8)$. Enter the right-hand side of $y = mx + b$.

**Answer:** 3x-1

**Solution:**
**Step:** The slope is $m = \frac{8 - 2}{3 - 1} = 3$. Point-slope form with $(1, 2)$: $y = 3(x - 1) + 2 = 3x - 1$. Check $(3, 8)$: $9 - 1 = 8$ ✓.

---

:: role=check kp=lines-and-linear-models id=lines-and-linear-models-check-1b
? A line passes through $(0, 4)$ and is parallel to $y = -3x + 1$. Find its $x$-intercept.

**Answer:** \frac{4}{3}

**Solution:**
**Step:** Parallel lines have equal slopes, so $m = -3$, and the $y$-intercept is $4$: $y = -3x + 4$. Setting $y = 0$ gives $3x = 4$, so $x = \frac43$.

---

## Linear models from two data points
:: role=tutorial kp=lines-and-linear-models

A **linear model** assumes one quantity changes at a **constant rate** with another. Four steps:

1. **Identify** the variables (input $x$, output $y$) and write $y = mx + b$.
2. **Solve** for $m$ and $b$ from the data. Two data points give two equations; **subtracting** them cancels $b$ and gives $m$.
3. **Predict** by substituting the new input.
4. **Interpret**: the slope $m$ is the rate (output units per input unit), the intercept $b$ is the output when the input is $0$.

Make sure the output is the quantity the question asks for: modelling $x$ in terms of $y$ answers a different question.

---

## Example: cost of production
:: role=example kp=lines-and-linear-models id=lines-and-linear-models-sec2

A workshop pays $\$1700$ to make $50$ tables in a month and $\$2900$ to make $130$. Assuming a linear relation, find the cost $C$ as a function of the number $x$ of tables, and interpret it.

**Step 1: identify.** Input $x$ = tables, output $C$ = cost in dollars. Model: $C = mx + b$.

**Step 2: write the data as equations.**

$$1700 = 50m + b, \qquad 2900 = 130m + b.$$

**Step 3: subtract.** The $b$'s cancel: $1200 = 80m$, so $m = 15$. Then $b = 1700 - 50 \cdot 15 = 950$. So $C = 15x + 950$.

**Step 4: interpret.** Each extra table costs $\$15$ (the slope), and $\$950$ is the fixed monthly cost, paid even when no tables are made (the intercept).

**Step 5: check.** $15 \cdot 130 + 950 = 1950 + 950 = 2900$ ✓.

---

:: role=check kp=lines-and-linear-models id=lines-and-linear-models-check-2a
? A phone plan costs $\$23$ in a month with $200$ minutes of calls and $\$35$ with $500$ minutes. Assuming a linear relation, what does a month with $350$ minutes cost, in dollars?

**Answer:** 29

**Solution:**
**Step:** Subtract $23 = 200m + b$ from $35 = 500m + b$: $12 = 300m$, so $m = 0.04$, and $b = 23 - 8 = 15$. Then $C(350) = 14 + 15 = 29$.

---

:: role=check kp=lines-and-linear-models id=lines-and-linear-models-check-2b
? For the plan above, $C = 0.04x + 15$ with $x$ in minutes. What does the $15$ mean?

1. The cost of each minute, in dollars.
2. The number of free minutes each month.
3. The fixed monthly fee in dollars, paid even with no calls.
4. The cost of $15$ minutes of calls.
5. The maximum monthly bill, in dollars.

**Correct:** 3

**Solution:**
**Step:** $15$ is the intercept, the value of $C$ at $x = 0$: the bill for a month with no calls. The slope $0.04$ is the cost per minute, which is what option 1 describes.

---

# Lesson: recap
:: id=lines-and-linear-models-recap minutes=3

## Method
:: role=tutorial kp=lines-and-linear-models

Slope $m = \frac{y_2 - y_1}{x_2 - x_1}$. Build with $y = m(x - x_A) + y_A$, read with $y = mx + b$. Intercepts: set the other variable to $0$. Parallel means equal slope.

Linear model from two data points: write both as $y = mx + b$, subtract to get $m$, back-substitute for $b$. Slope = rate, intercept = value at input $0$.

Example: $(2, 7)$ and $(6, 19)$ give $m = 3$ and $y = 3x + 1$.
