---
topic: systems-with-a-parameter
title: Systems with a parameter
order: 200
kps:
  - key: parameter-systems
    title: "Deciding for which values of a parameter a linear system has no, one or infinitely many solutions, and solving it in each case"
    prerequisites: [gaussian-elimination-nxm/gaussian-nxm]
---

# Lesson: full
:: id=systems-with-a-parameter-lesson minutes=26 title="Systems with a parameter"

## A parameter on the right-hand side
:: role=tutorial kp=parameter-systems

In some systems a letter such as $a$ or $b$ stands for a number that we are free to choose. Then the question is not "what is the solution?" but "**for which values of the letter** does the system have no solution, one solution, or infinitely many?"

The method is the one you know: write the augmented matrix and eliminate, treating the letter as if it were a number. The only new idea is to **keep track of where the letter ends up**, and to ask when the final rows become impossible or empty.

Start with the easiest place for a letter: the right-hand side of an equation. Elimination never divides by it, so the left-hand side behaves as it would without a letter. If some equation turns out to be a combination of the others on the left, then its right-hand side must be the same combination, or the system is inconsistent. Elimination finds that value: the last row becomes $[0\ \ 0\ \ 0\ |\ (\text{something in } a)]$, and the system is consistent exactly when "something in $a$" equals $0$.

---

## Example: a parameter on the right
:: role=example kp=parameter-systems id=parameter-systems-sec1

For which value of $a$ does the system have a solution? Solve it for that value.

$$\begin{cases} x + y + z = 2 \\ 2x + y - z = 1 \\ 3x + 2y = a \end{cases}$$

**Step 1: eliminate.** The augmented matrix is $\left[\begin{array}{ccc|c} 1 & 1 & 1 & 2 \\ 2 & 1 & -1 & 1 \\ 3 & 2 & 0 & a \end{array}\right]$. Clear column 1: $R_2 := R_2 + (-2)R_1$ gives $[0\ \ -1\ \ -3\ |\ -3]$, and $R_3 := R_3 + (-3)R_1$ gives $[0\ \ -1\ \ -3\ |\ a - 6]$.

**Step 2: compare rows 2 and 3.** Their left-hand sides are now equal. $R_3 := R_3 + (-1)R_2$ gives $[0\ \ 0\ \ 0\ |\ a - 3]$.

**Step 3: decide.** The last row says $0 = a - 3$. It is true exactly when $a = 3$. For any other $a$ it is a false statement and the system has no solution. (The reason is visible in the original system: adding the first two equations gives $3x + 2y = 3$, so the third equation can only agree if $a = 3$.)

**Step 4: solve for $a = 3$.** The last row is a zero row. Scale $R_2 := -R_2$, giving $[0\ \ 1\ \ 3\ |\ 3]$. Then $R_1 := R_1 + (-1)R_2$ gives $[1\ \ 0\ \ -2\ |\ -1]$. The pivots are in columns $1$ and $2$, so $z$ is free: $x = -1 + 2z$ and $y = 3 - 3z$.

---

:: role=check kp=parameter-systems id=parameter-systems-lesson-check-1a
? For which value of $b$ does the system have a solution?

$$\begin{cases} x + 2y = 3 \\ 2x + 3y = 5 \\ 3x + 5y = b \end{cases}$$

**Answer:** 8

**Solution:**
**Step:** $R_2 := R_2 + (-2)R_1$ gives $[0\ \ -1\ |\ -1]$, and $R_3 := R_3 + (-3)R_1$ gives $[0\ \ -1\ |\ b - 9]$. Then $R_3 := R_3 + (-1)R_2$ gives $[0\ \ 0\ |\ b - 8]$.
**Step:** The last row says $0 = b - 8$, which is true only for $b = 8$. (Check: adding the first two equations gives $3x + 5y = 8$.)

---

:: role=check kp=parameter-systems id=parameter-systems-lesson-check-1b
? The system below has a solution only when $a = 6$. Solve it for $a = 6$. The variable $z$ is free. Write $x$ and $y$ in terms of $z$.

$$\begin{cases} x + y + z = 3 \\ 2x + y - z = 0 \\ y + 3z = a \end{cases}$$

**Input:** $x =$
**Answer:** -3+2z
**Input:** $y =$
**Answer:** 6-3z

**Solution:**
**Step:** With $a = 6$ the augmented matrix is $\left[\begin{array}{ccc|c} 1 & 1 & 1 & 3 \\ 2 & 1 & -1 & 0 \\ 0 & 1 & 3 & 6 \end{array}\right]$. $R_2 := R_2 + (-2)R_1$ gives $[0\ \ -1\ \ -3\ |\ -6]$, and $R_2 := -R_2$ gives $[0\ \ 1\ \ 3\ |\ 6]$. Now $R_3 := R_3 + (-1)R_2$ gives a zero row, so $z$ is free.
**Step:** Backward phase: $R_1 := R_1 + (-1)R_2$ gives $[1\ \ 0\ \ -2\ |\ -3]$. So $x = -3 + 2z$ and $y = 6 - 3z$.

---

## A parameter in the coefficients: three cases
:: role=tutorial kp=parameter-systems

When the letter sits in a **coefficient**, elimination can leave an equation of the form

$$(\text{expression in } a)\cdot z = (\text{expression in } a).$$

We may divide by the expression in front of $z$ only if it is not $0$. So there are three cases, and each needs its own conclusion:

- **the coefficient is not $0$:** divide, and $z$ has one value. If the other unknowns have pivots, the solution is **unique**.
- **the coefficient is $0$ and the right-hand side is not $0$:** the equation says $0 = c$ with $c \ne 0$, so there is **no solution**.
- **the coefficient is $0$ and the right-hand side is $0$:** the equation says $0 = 0$, so $z$ is free and there are **infinitely many** solutions.

To find the special values, factor the coefficient and set it equal to $0$. Then test each such value in the right-hand side. Every other value of $a$ falls in the first case.

---

## Example: three cases for $a$
:: role=example kp=parameter-systems id=parameter-systems-sec2

For which values of $a$ does the system have no solution, exactly one solution, and infinitely many solutions?

$$\begin{cases} x + y + z = 2 \\ 2x + 3y + z = 5 \\ 3x + 4y + (a^2 - 2)z = a + 5 \end{cases}$$

**Step 1: eliminate.** Clear column 1: $R_2 := R_2 + (-2)R_1$ gives $[0\ \ 1\ \ -1\ |\ 1]$, and $R_3 := R_3 + (-3)R_1$ gives $[0\ \ 1\ \ a^2 - 5\ |\ a - 1]$. The second pivot is already $1$. Clear below it: $R_3 := R_3 + (-1)R_2$ gives $[0\ \ 0\ \ a^2 - 4\ |\ a - 2]$.

**Step 2: read the last equation.** It says $(a^2 - 4)z = a - 2$, that is, $(a - 2)(a + 2)z = a - 2$.

**Step 3: find the special values.** The coefficient $(a-2)(a+2)$ is $0$ when $a = 2$ or $a = -2$. All other values of $a$ are the first case, so there the system has a **unique** solution.

**Step 4: test $a = 2$.** The equation is $0 \cdot z = 0$, which is always true. So $z$ is free and there are **infinitely many** solutions.

**Step 5: test $a = -2$.** The equation is $0 \cdot z = -4$, which is false. So there is **no solution**.

**Step 6: summarise.** No solution for $a = -2$; infinitely many for $a = 2$; exactly one for every $a \ne \pm 2$.

---

:: role=check kp=parameter-systems id=parameter-systems-lesson-check-2a
? For which value of $a$ does the system have no solution?

$$\begin{cases} x + 2y + z = 4 \\ 2x + 3y + z = 5 \\ 3x + 5y + (a^2 - 7)z = a + 6 \end{cases}$$

**Answer:** -3

**Solution:**
**Step:** Add the first two equations: $3x + 5y + 2z = 9$. So $R_3 := R_3 + (-1)R_1 + (-1)R_2$ gives $[0\ \ 0\ \ a^2 - 9\ |\ a - 3]$. The last equation is $(a - 3)(a + 3)z = a - 3$.
**Step:** The coefficient is $0$ at $a = 3$ and $a = -3$. At $a = 3$ the right-hand side is $0$, so the equation is $0 = 0$ (infinitely many solutions). At $a = -3$ it is $0 \cdot z = -6$, which is false. So there is no solution for $a = -3$.

---

:: role=check kp=parameter-systems id=parameter-systems-lesson-check-2b
? For which value of $a$ does the system have infinitely many solutions?

$$\begin{cases} x - y + z = 2 \\ 2x + y + z = 3 \\ 3x + (a^2 - 23)z = a \end{cases}$$

**Answer:** 5

**Solution:**
**Step:** Add the first two equations: $3x + 0y + 2z = 5$. So $R_3 := R_3 + (-1)R_1 + (-1)R_2$ gives $[0\ \ 0\ \ a^2 - 25\ |\ a - 5]$. The last equation is $(a - 5)(a + 5)z = a - 5$.
**Step:** The coefficient is $0$ at $a = 5$ and $a = -5$. At $a = 5$ the right-hand side is $0$, so the equation is $0 = 0$ and $z$ is free: infinitely many solutions. At $a = -5$ the right-hand side is $-10$, so there is no solution. The answer is $a = 5$.

---

## Solving in every case
:: role=tutorial kp=parameter-systems

Sometimes the question is "solve the system for every value of $a$". Then the three cases become three answers:

1. the **generic** case, where nothing special happens: solve, and write the unknowns as expressions in $a$;
2. each **special** value: substitute it and solve the simpler system, which may have free variables or no solution.

Do the elimination once with $a$ left in, stop where a factor of $a$ would be divided by, and then treat the cases one at a time. Never divide by an expression in $a$ before you have checked when it is $0$.

---

## Example: solve for every $a$
:: role=example kp=parameter-systems id=parameter-systems-sec3

Solve the system for every value of $a$.

$$\begin{cases} x + y + z = a + 2 \\ x - y + z = a \\ 2x + az = 3a \end{cases}$$

**Step 1: eliminate.** Clear column 1: $R_2 := R_2 + (-1)R_1$ gives $[0\ \ -2\ \ 0\ |\ -2]$, and $R_3 := R_3 + (-2)R_1$ gives $[0\ \ -2\ \ a - 2\ |\ a - 4]$. Scale $R_2 := -\tfrac12 R_2$ to get $[0\ \ 1\ \ 0\ |\ 1]$, and clear below it: $R_3 := R_3 + 2R_2$ gives $[0\ \ 0\ \ a - 2\ |\ a - 2]$.

**Step 2: the critical equation.** The last row says $(a - 2)z = a - 2$. We may divide by $a - 2$ only when $a \ne 2$, so $a = 2$ is the special value.

**Step 3: the generic case $a \ne 2$.** Divide: $z = 1$. The second row gives $y = 1$. The first equation then says $x + 1 + 1 = a + 2$, so $x = a$. The solution is $(x, y, z) = (a, 1, 1)$.

**Step 4: the special case $a = 2$.** The last row is $0 = 0$, so $z$ is free. The second row still gives $y = 1$, and the first equation reads $x + 1 + z = 4$, so $x = 3 - z$. The solutions are $(3 - z,\ 1,\ z)$ for any $z$.

**Step 5: check.** For $a = 0$ (generic), $(0, 1, 1)$ works in all three equations: $0 + 1 + 1 = 2$, $0 - 1 + 1 = 0$, $0 + 0 = 0$ ✓.

---

:: role=check kp=parameter-systems id=parameter-systems-lesson-check-3a
? Consider the system below. For $a \ne 3$ the solution is unique. Find $x$ as an expression in $a$.

$$\begin{cases} x + 2y + z = a + 1 \\ x + y + z = a - 1 \\ 2x + 3y + (a - 1)z = 3a - 3 \end{cases}$$

**Answer:** a-4

**Solution:**
**Step:** $R_2 := R_2 + (-1)R_1$ gives $[0\ \ -1\ \ 0\ |\ -2]$, so $y = 2$. $R_3 := R_3 + (-2)R_1$ gives $[0\ \ -1\ \ a - 3\ |\ a - 5]$, and adding the new row 2 to it gives $[0\ \ 0\ \ a - 3\ |\ a - 3]$.
**Step:** For $a \ne 3$ we divide by $a - 3$ and get $z = 1$. The first equation then says $x + 2(2) + 1 = a + 1$, so $x = a - 4$.

---

:: role=check kp=parameter-systems id=parameter-systems-lesson-check-3b
? For the same system with $a = 3$, find the general solution. The variable $z$ is free. Write $x$ and $y$ in terms of $z$.

$$\begin{cases} x + 2y + z = a + 1 \\ x + y + z = a - 1 \\ 2x + 3y + (a - 1)z = 3a - 3 \end{cases}$$

**Input:** $x =$
**Answer:** -z
**Input:** $y =$
**Answer:** 2

**Solution:**
**Step:** With $a = 3$ the system is $x + 2y + z = 4$, $x + y + z = 2$, $2x + 3y + 2z = 6$. The elimination from the previous check gives $y = 2$, and the last row becomes $0 = 0$, so $z$ is free.
**Step:** Put $y = 2$ in the first equation: $x + 4 + z = 4$, so $x = -z$. The solutions are $(-z,\ 2,\ z)$. Check in the third equation: $-2z + 6 + 2z = 6$ ✓.

---

# Lesson: recap
:: id=systems-with-a-parameter-recap minutes=5 title="Recap: systems with a parameter"

## Parameters in one minute
:: role=tutorial kp=parameter-systems

Eliminate with the letter left in. The system is decided by the last non-trivial equation, $(\text{coefficient})\cdot z = (\text{right side})$. A coefficient that is not $0$ gives a unique solution. A coefficient equal to $0$ gives no solution if the right side is not $0$, and infinitely many solutions if it is $0$. Find the special values by factoring the coefficient, test each one in the right side, and solve the generic case with the letter still in the answer.

**Fresh example.** $x + y = 1$, $2x + ay = b$. $R_2 := R_2 + (-2)R_1$ gives $[0\ \ a - 2\ |\ b - 2]$. If $a \ne 2$ the solution is unique. If $a = 2$ and $b = 2$ there are infinitely many solutions, and if $a = 2$ and $b \ne 2$ there is none.
