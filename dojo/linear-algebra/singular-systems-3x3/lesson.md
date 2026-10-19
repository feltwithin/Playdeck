---
topic: singular-systems-3x3
title: Singular 3×3 systems
order: 160
kps:
  - key: singular-3x3
    title: "Solving a 3×3 system whose elimination leaves a zero row: a general solution with free variables, or no solution"
    prerequisites: [gaussian-elimination-3x3/gaussian-3x3, singular-systems-2x2/singular-2x2]
---

# Lesson: full
:: id=singular-systems-3x3-lesson minutes=26 title="Singular 3×3 systems"

## A zero row in a 3×3 system
:: role=tutorial kp=singular-3x3

Gaussian elimination on a $3 \times 3$ system does not always end with three pivots. When the equations depend on each other (the coefficient matrix is **singular**), one or two rows can turn into a row of zeros. Take

$$\left[\begin{array}{ccc|c} 1 & 1 & 1 & 4 \\ 2 & 3 & 1 & 9 \\ 3 & 4 & 2 & 13 \end{array}\right] \xrightarrow{R_2 := R_2 - 2R_1,\ R_3 := R_3 - 3R_1} \left[\begin{array}{ccc|c} 1 & 1 & 1 & 4 \\ 0 & 1 & -1 & 1 \\ 0 & 1 & -1 & 1 \end{array}\right] \xrightarrow{R_3 := R_3 - R_2} \left[\begin{array}{ccc|c} 1 & 1 & 1 & 4 \\ 0 & 1 & -1 & 1 \\ 0 & 0 & 0 & 0 \end{array}\right].$$

The last row says $0x + 0y + 0z = 0$. Every $x, y, z$ satisfies it, so it carries no information and we drop it. Only two equations are left for three unknowns.

The **pivots** are the leading $1$s: here columns $1$ and $2$. A variable whose column holds a pivot is a **basic variable** ($x$ and $y$). A variable whose column has no pivot is a **free variable** ($z$): it may be **any** number, and then the basic variables are forced. To find them, solve from the bottom row up, keeping $z$ as a symbol:

$$y - z = 1 \Rightarrow y = 1 + z, \qquad x + y + z = 4 \Rightarrow x = 4 - (1 + z) - z = 3 - 2z.$$

This is the **general solution**: $x = 3 - 2z$, $y = 1 + z$, $z$ any number. Each value of $z$ gives one solution, so there are infinitely many. For $z = 0$ we get $(3, 1, 0)$, and for $z = 1$ we get $(1, 2, 1)$. In vector form it is $\begin{bmatrix} x \\ y \\ z \end{bmatrix} = \begin{bmatrix} 3 \\ 1 \\ 0 \end{bmatrix} + z\begin{bmatrix} -2 \\ 1 \\ 1 \end{bmatrix}$, which is a straight line in space.

---

## Example: pivots in columns 1 and 3
:: role=example kp=singular-3x3 id=singular-3x3-sec1

Use Gaussian elimination to reduce $M = \left[\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\ 2 & 4 & 1 & 12 \\ -1 & -2 & 2 & -1 \end{array}\right]$ to row echelon form, then find the general solution of the system it represents.

**Step 1: column 1.** The pivot is already $1$. Clear below it with $R_2 := R_2 + (-2)R_1$ and $R_3 := R_3 + R_1$. Row 2 becomes $[0\ \ 0\ \ 3\ |\ 6]$ and row 3 becomes $[0\ \ 0\ \ 1\ |\ 2]$:

$$\left[\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\ 0 & 0 & 3 & 6 \\ 0 & 0 & 1 & 2 \end{array}\right]$$

**Step 2: column 2.** Below row 1, the entries of column 2 are both $0$. There is nothing to use as a pivot, so column 2 gets **no pivot**. We do not swap anything. We move on to the next column and look for row 2's pivot there.

**Step 3: column 3.** Row 2 has $3$ in column 3, so $R_2 := \dfrac13 R_2$ gives $[0\ \ 0\ \ 1\ |\ 2]$. Now rows 2 and 3 are identical, so $R_3 := R_3 + (-1)R_2$ gives a zero row:

$$\left[\begin{array}{ccc|c} 1 & 2 & -1 & 3 \\ 0 & 0 & 1 & 2 \\ 0 & 0 & 0 & 0 \end{array}\right]$$

**Step 4: basic and free variables.** The pivots are in columns $1$ and $3$, so $x$ and $z$ are basic and $y$ is free.

**Step 5: back substitution.** The second row says $z = 2$. The first row says $x + 2y - z = 3$, so $x = 3 - 2y + 2 = 5 - 2y$. The general solution is

$$x = 5 - 2y, \qquad z = 2, \qquad y \text{ any number.}$$

**Step 6: check.** Take $y = 1$, so $(x, y, z) = (3, 1, 2)$. In the original equations: $3 + 2 - 2 = 3$ ✓, $6 + 4 + 2 = 12$ ✓ and $-3 - 2 + 4 = -1$ ✓.

---

:: role=check kp=singular-3x3 id=singular-3x3-lesson-check-1a
? Reduce $\left[\begin{array}{ccc|c} 1 & -1 & 2 & 3 \\ 2 & -1 & 5 & 4 \\ 3 & -2 & 7 & 7 \end{array}\right]$ to row echelon form. The variable $z$ is free. Write $x$ and $y$ in terms of $z$.

**Input:** $x =$
**Answer:** 1-3z
**Input:** $y =$
**Answer:** -2-z

**Solution:**
**Step:** Clear column 1: $R_2 := R_2 + (-2)R_1$ gives $[0\ \ 1\ \ 1\ |\ -2]$, and $R_3 := R_3 + (-3)R_1$ gives $[0\ \ 1\ \ 1\ |\ -2]$. The two rows are equal, so $R_3 := R_3 + (-1)R_2$ gives $[0\ \ 0\ \ 0\ |\ 0]$.
**Step:** The pivots are in columns $1$ and $2$, so $z$ is free. From row 2, $y + z = -2$, so $y = -2 - z$. From row 1, $x - y + 2z = 3$, so $x = 3 + y - 2z = 3 + (-2 - z) - 2z = 1 - 3z$.

---

:: role=check kp=singular-3x3 id=singular-3x3-lesson-check-1b
? Reduce $\left[\begin{array}{ccc|c} 1 & 3 & 2 & 1 \\ 2 & 6 & 5 & 5 \\ -1 & -3 & 0 & 5 \end{array}\right]$ to row echelon form. The variable $y$ is free. Write $x$ and $z$ in terms of $y$.

**Input:** $x =$
**Answer:** -5-3y
**Input:** $z =$
**Answer:** 3

**Solution:**
**Step:** Clear column 1: $R_2 := R_2 + (-2)R_1$ gives $[0\ \ 0\ \ 1\ |\ 3]$, and $R_3 := R_3 + R_1$ gives $[0\ \ 0\ \ 2\ |\ 6]$. Column 2 has no pivot. In column 3, row 2 already has a $1$, and $R_3 := R_3 + (-2)R_2$ gives the zero row $[0\ \ 0\ \ 0\ |\ 0]$.
**Step:** The pivots are in columns $1$ and $3$, so $y$ is free. Row 2 says $z = 3$, which does not involve $y$ at all. Row 1 says $x + 3y + 2z = 1$, so $x = 1 - 3y - 6 = -5 - 3y$.

---

## Two zero rows: a plane of solutions
:: role=tutorial kp=singular-3x3

The three equations can be even more dependent. If rows 2 and 3 are both multiples of row 1, elimination leaves **two** zero rows and only **one** pivot. Then there is one basic variable and **two** free variables, and the solutions fill a plane instead of a line. For example, if one row remains, $x + y + 3z = 1$, then $y$ and $z$ can be anything, and

$$x = 1 - y - 3z.$$

The basic variable is the one in the pivot column. Each free variable picks its own value. We write the answer as the basic variable in terms of the free ones.

---

## Example: one pivot, two free variables
:: role=example kp=singular-3x3 id=singular-3x3-sec2

Reduce $M = \left[\begin{array}{ccc|c} 2 & -4 & 6 & 8 \\ -3 & 6 & -9 & -12 \\ 1 & -2 & 3 & 4 \end{array}\right]$ to row echelon form and find the general solution.

**Step 1: make the pivot 1.** $R_1 := \dfrac12 R_1$ gives $[1\ \ -2\ \ 3\ |\ 4]$. Notice that the other two rows are multiples of this one: row 2 is $-3$ times it, and row 3 is equal to it.

**Step 2: clear below.** $R_2 := R_2 + 3R_1$ gives $[0\ \ 0\ \ 0\ |\ 0]$, because $-3 + 3 = 0$, $6 - 6 = 0$, $-9 + 9 = 0$ and $-12 + 12 = 0$. $R_3 := R_3 + (-1)R_1$ gives $[0\ \ 0\ \ 0\ |\ 0]$ too:

$$\left[\begin{array}{ccc|c} 1 & -2 & 3 & 4 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{array}\right]$$

**Step 3: variables.** There is one pivot, in column $1$. So $x$ is basic, and $y$ and $z$ are both free.

**Step 4: solve.** The one equation is $x - 2y + 3z = 4$, so

$$x = 4 + 2y - 3z, \qquad y, z \text{ any numbers.}$$

**Step 5: check.** Take $y = 1$ and $z = 1$: then $x = 4 + 2 - 3 = 3$. In the original equations: $6 - 4 + 6 = 8$ ✓, $-9 + 6 - 9 = -12$ ✓ and $3 - 2 + 3 = 4$ ✓.

---

:: role=check kp=singular-3x3 id=singular-3x3-lesson-check-2a
? The augmented matrix of a system in $x, y, z$ has been reduced to

$$\left[\begin{array}{ccc|c} 1 & 3 & -2 & 5 \\ 0 & 0 & 0 & 0 \\ 0 & 0 & 0 & 0 \end{array}\right].$$

The variables $y$ and $z$ are free. Write $x$ in terms of $y$ and $z$.

**Answer:** 5-3y+2z

**Solution:**
**Step:** The zero rows are dropped. The only equation is $x + 3y - 2z = 5$, with $x$ basic.
**Step:** Move the free-variable terms to the other side: $x = 5 - 3y + 2z$, where $y$ and $z$ can be any numbers.

---

:: role=check kp=singular-3x3 id=singular-3x3-lesson-check-2b
? Use the standard method of Gaussian elimination on $\left[\begin{array}{ccc|c} 1 & -1 & 4 & 2 \\ -3 & 3 & -12 & -6 \\ 2 & -2 & 8 & 4 \end{array}\right]$. The variables $y$ and $z$ are free. Write $x$ in terms of $y$ and $z$.

**Answer:** 2+y-4z

**Solution:**
**Step:** The first pivot is already $1$. $R_2 := R_2 + 3R_1$ gives $[0\ \ 0\ \ 0\ |\ 0]$, and $R_3 := R_3 + (-2)R_1$ gives $[0\ \ 0\ \ 0\ |\ 0]$. Both zero rows are dropped.
**Step:** The remaining equation is $x - y + 4z = 2$, so $x = 2 + y - 4z$ with $y$ and $z$ free.

---

## A row that says 0 = c
:: role=tutorial kp=singular-3x3

As with $2 \times 2$ systems, a zero row can also be **contradictory**. If elimination leaves a row $[0\ \ 0\ \ 0\ |\ c]$ with $c \neq 0$, it says $0 = c$, which no $x, y, z$ can satisfy. The system has **no solution**: it is **inconsistent**. The other rows do not matter once one row is false.

So the last row, and the pivots, tell you which of the three cases you are in:

- **Three pivots:** exactly one solution.
- **Fewer than three pivots, and no row $[0\ \ 0\ \ 0\ |\ c]$ with $c \ne 0$:** infinitely many solutions. The number of free variables is $3$ minus the number of pivots.
- **A row $[0\ \ 0\ \ 0\ |\ c]$ with $c \neq 0$:** no solution.

A linear system never has exactly two solutions, or exactly five.

---

## Example: a system with no solution
:: role=example kp=singular-3x3 id=singular-3x3-sec3

Use Gaussian elimination to find the general solution of the system with augmented matrix $M = \left[\begin{array}{ccc|c} 1 & 1 & 2 & 3 \\ 1 & 2 & 3 & 5 \\ 2 & 3 & 5 & 9 \end{array}\right]$, if there is one.

**Step 1: column 1.** The pivot is $1$. $R_2 := R_2 + (-1)R_1$ gives $[0\ \ 1\ \ 1\ |\ 2]$, and $R_3 := R_3 + (-2)R_1$ gives $[0\ \ 1\ \ 1\ |\ 3]$.

**Step 2: column 2.** Row 2 already has a pivot $1$. Clear the $1$ below it with $R_3 := R_3 + (-1)R_2$: column 2 becomes $0$, column 3 becomes $1 - 1 = 0$, and the constant becomes $3 - 2 = 1$:

$$\left[\begin{array}{ccc|c} 1 & 1 & 2 & 3 \\ 0 & 1 & 1 & 2 \\ 0 & 0 & 0 & 1 \end{array}\right]$$

**Step 3: read the last row.** It says $0x + 0y + 0z = 1$, that is $0 = 1$. That is false for every $x, y, z$. Do not scale this row: its constant $1$ is not a pivot, since the zeros come first.

**Step 4: conclude.** The system is inconsistent, so it has **no solution**. The warning sign is that the left side of a row collapsed to zeros while its right side did not. Rows 1 and 2 on their own would have left a free variable, but a contradiction beats everything.

---

:: role=check kp=singular-3x3 id=singular-3x3-lesson-check-3a
? Use Gaussian elimination to reduce $\left[\begin{array}{ccc|c} 1 & 2 & -3 & 1 \\ 2 & 5 & -4 & 3 \\ 3 & 7 & -7 & 5 \end{array}\right]$. What does the system have?

1. Exactly one solution
2. No solution
3. Infinitely many solutions, with one free variable
4. Infinitely many solutions, with two free variables
5. Exactly two solutions

**Correct:** 2

**Solution:**
**Step:** $R_2 := R_2 + (-2)R_1$ gives $[0\ \ 1\ \ 2\ |\ 1]$ and $R_3 := R_3 + (-3)R_1$ gives $[0\ \ 1\ \ 2\ |\ 2]$. Then $R_3 := R_3 + (-1)R_2$ gives $[0\ \ 0\ \ 0\ |\ 1]$.
**Step:** The last row says $0 = 1$, which is false, so there is no solution. A linear system never has exactly two solutions, so option 5 is impossible.

---

:: role=check kp=singular-3x3 id=singular-3x3-lesson-check-3b
? Use Gaussian elimination to reduce $\left[\begin{array}{ccc|c} 1 & -1 & 1 & 2 \\ 2 & -1 & 3 & 5 \\ 1 & 1 & 3 & 4 \end{array}\right]$. What does the system have?

1. Exactly one solution
2. No solution
3. Infinitely many solutions, with one free variable
4. Infinitely many solutions, with two free variables
5. Exactly two solutions

**Correct:** 3

**Solution:**
**Step:** $R_2 := R_2 + (-2)R_1$ gives $[0\ \ 1\ \ 1\ |\ 1]$, and $R_3 := R_3 + (-1)R_1$ gives $[0\ \ 2\ \ 2\ |\ 2]$. Then $R_3 := R_3 + (-2)R_2$ gives $[0\ \ 0\ \ 0\ |\ 0]$.
**Step:** The last row is $0 = 0$, which is true, so there is no contradiction. There are two pivots, in columns $1$ and $2$, so $z$ is the one free variable and there are infinitely many solutions. A zero row is not the same as an inconsistent system: look at the right-hand side.

---

# Lesson: recap
:: id=singular-systems-3x3-recap minutes=5 title="Recap: singular 3×3 systems"

## Singular systems in one minute
:: role=tutorial kp=singular-3x3

Reduce with Gaussian elimination. A row $[0\ \ 0\ \ 0\ |\ c]$ with $c \neq 0$ means no solution. Otherwise drop the zero rows. Variables in pivot columns are basic and the others are free, and the number of free variables is $3$ minus the number of pivots. Solve for each basic variable in terms of the free ones, from the bottom row up.

**Fresh example.** $\left[\begin{array}{ccc|c} 1 & 1 & 2 & 3 \\ 2 & 2 & 5 & 8 \\ 3 & 3 & 7 & 11 \end{array}\right]$ reduces to $\left[\begin{array}{ccc|c} 1 & 1 & 2 & 3 \\ 0 & 0 & 1 & 2 \\ 0 & 0 & 0 & 0 \end{array}\right]$, so $y$ is free, $z = 2$ and $x = 3 - y - 4 = -1 - y$. Changing the last $11$ to $12$ would give a bottom row $[0\ \ 0\ \ 0\ |\ 1]$ and no solution.
