:: id=free-variables-and-inconsistency-01 kp=free-variables-and-inconsistency d=3 section=free-variables-and-inconsistency-sec1
? **From Algebra Exercise Sheet "Linear Equation Systems" #2(a) (also "Linear Algebra" #2(a)).** The system

$$\begin{cases} x_1 - 7x_2 + 2x_3 - 5x_4 + 8x_5 = 10 \\ x_2 - 3x_3 + 3x_4 + x_5 = -5 \\ x_4 - x_5 = 4 \end{cases}$$

is in row echelon form, with free variables $x_3$ and $x_5$. Find the solution with $x_3 = 0$ and $x_5 = 0$. Enter it as a column vector $(x_1, \dots, x_5)$.

**Answer:** \begin{pmatrix} -89 \\ -17 \\ 0 \\ 4 \\ 0 \end{pmatrix}

**Solution:**
**Step:** The leading entries are in columns $1$, $2$ and $4$, so $x_3$ and $x_5$ are the free variables. We are told to give them the value $0$, and then back substitution gives a single solution.
**Step:** The last equation is $x_4 - x_5 = 4$. With $x_5 = 0$ it gives $x_4 = 4$.
**Step:** The middle equation is $x_2 - 3x_3 + 3x_4 + x_5 = -5$. With $x_3 = 0$, $x_4 = 4$, $x_5 = 0$ it becomes $x_2 + 12 = -5$, so $x_2 = -17$.
**Step:** The first equation is $x_1 - 7x_2 + 2x_3 - 5x_4 + 8x_5 = 10$. It becomes $x_1 + 119 - 20 = 10$, so $x_1 + 99 = 10$ and $x_1 = -89$.
**Step:** The solution is $(-89, -17, 0, 4, 0)$. This is the particular solution that appears in the general solution when all the parameters are $0$.

---

:: id=free-variables-and-inconsistency-02 kp=free-variables-and-inconsistency d=3 section=free-variables-and-inconsistency-sec1
? **From Algebra Exercise Sheet "Linear Equation Systems" #2(a) (also "Linear Algebra" #2(a)).** The same system

$$\begin{cases} x_1 - 7x_2 + 2x_3 - 5x_4 + 8x_5 = 10 \\ x_2 - 3x_3 + 3x_4 + x_5 = -5 \\ x_4 - x_5 = 4 \end{cases}$$

has the free variables $x_3$ and $x_5$. Find the solution with $x_3 = 1$ and $x_5 = 2$. Enter it as a column vector $(x_1, \dots, x_5)$.

**Answer:** \begin{pmatrix} -132 \\ -22 \\ 1 \\ 6 \\ 2 \end{pmatrix}

**Solution:**
**Step:** A free variable can take any value, and the other variables are then fixed by back substitution. Here $x_3 = 1$ and $x_5 = 2$ are given, and we find $x_4, x_2, x_1$ in that order.
**Step:** Last equation: $x_4 - x_5 = 4$, so $x_4 = 4 + 2 = 6$.
**Step:** Middle equation: $x_2 - 3(1) + 3(6) + 2 = -5$, so $x_2 + 17 = -5$ and $x_2 = -22$.
**Step:** First equation: $x_1 - 7(-22) + 2(1) - 5(6) + 8(2) = 10$. The numbers add up to $154 + 2 - 30 + 16 = 142$, so $x_1 + 142 = 10$ and $x_1 = -132$.
**Step:** The solution is $(-132, -22, 1, 6, 2)$. Check in the last equation: $6 - 2 = 4$ ✓.

---

:: id=free-variables-and-inconsistency-03 kp=free-variables-and-inconsistency d=4 section=free-variables-and-inconsistency-sec1
? **From Algebra Exercise Sheet "Linear Equation Systems" #2(a) (also "Linear Algebra" #2(a)).** Which of these is the general solution of

$$\begin{cases} x_1 - 7x_2 + 2x_3 - 5x_4 + 8x_5 = 10 \\ x_2 - 3x_3 + 3x_4 + x_5 = -5 \\ x_4 - x_5 = 4 \end{cases}$$

in the variables $x_1, \dots, x_5$, where $x_3$ and $x_5$ are free?

1. $(-89, -17, 0, 4, 0) + x_3(-19, -3, 1, 0, 0) + x_5(31, 4, 0, 1, 1)$
2. $(-89, -17, 0, 4, 0) + x_3(19, 3, 1, 0, 0) + x_5(-31, -4, 0, 0, 1)$
3. $(-89, -17, 0, 4, 0) + x_3(19, 3, 1, 0, 0) + x_5(-31, -4, 0, 1, 1)$
4. $(89, 17, 0, -4, 0) + x_3(19, 3, 1, 0, 0) + x_5(-31, -4, 0, 1, 1)$
5. $(-89, -17, 0, 4, 0) + x_3(19, 3, 0, 0, 0) + x_5(-31, -4, 0, 1, 1)$

**Correct:** 3

**Solution:**
**Step:** Give the free variables parameters, $x_3 = s$ and $x_5 = t$, and back-substitute. The result is a particular solution plus $s$ times one direction vector plus $t$ times another.
**Step:** Last equation: $x_4 = 4 + t$.
**Step:** Middle equation: $x_2 = -5 + 3s - 3x_4 - t = -5 + 3s - 12 - 3t - t = -17 + 3s - 4t$.
**Step:** First equation: $x_1 = 10 + 7x_2 - 2s + 5x_4 - 8t = 10 - 119 + 21s - 28t - 2s + 20 + 5t - 8t = -89 + 19s - 31t$.
**Step:** Write the five components as a vector and split by the parameters: $(-89, -17, 0, 4, 0) + s(19, 3, 1, 0, 0) + t(-31, -4, 0, 1, 1)$. The $x_3$ and $x_5$ positions contain $s$ and $t$ themselves, which is why the direction vectors have a $1$ there.
**Step:** The wrong options show typical slips: flipped signs of the directions (1), a forgotten $x_4$ component for $t$ (2), a flipped particular solution (4), and a missing entry in a direction vector (5). Check: setting $s = t = 0$ gives $(-89, -17, 0, 4, 0)$, which satisfies the third equation ($4 - 0 = 4$).

---

:: id=free-variables-and-inconsistency-04 kp=free-variables-and-inconsistency d=2 section=free-variables-and-inconsistency-sec1
? **From Algebra Exercise Sheet "Linear Equation Systems" #2(b) (also "Linear Algebra" #2(b)).** The system

$$\begin{cases} x_1 - 2x_2 - x_3 + 3x_4 = 0 \\ x_3 + x_4 = 3 \\ x_4 = 5 \end{cases}$$

has the free variable $x_2$ (column 2 has no leading entry). Find the solution with $x_2 = 0$. Enter it as a column vector $(x_1, \dots, x_4)$.

**Answer:** \begin{pmatrix} -17 \\ 0 \\ -2 \\ 5 \end{pmatrix}

**Solution:**
**Step:** The leading entries are in columns $1$, $3$ and $4$, so $x_2$ is free. We choose $x_2 = 0$ and back-substitute.
**Step:** The last equation gives $x_4 = 5$. The middle equation $x_3 + x_4 = 3$ gives $x_3 = 3 - 5 = -2$.
**Step:** The first equation becomes $x_1 - 0 - (-2) + 3(5) = 0$, which is $x_1 + 2 + 15 = 0$, so $x_1 = -17$.
**Step:** The solution is $(-17, 0, -2, 5)$. Check in the first equation: $-17 + 2 + 15 = 0$ ✓.

---

:: id=free-variables-and-inconsistency-05 kp=free-variables-and-inconsistency d=2 section=free-variables-and-inconsistency-sec1
? **From Algebra Exercise Sheet "Linear Equation Systems" #2(b) (also "Linear Algebra" #2(b)).** The same system

$$\begin{cases} x_1 - 2x_2 - x_3 + 3x_4 = 0 \\ x_3 + x_4 = 3 \\ x_4 = 5 \end{cases}$$

has the free variable $x_2$. Find the solution with $x_2 = 3$. Enter it as a column vector $(x_1, \dots, x_4)$.

**Answer:** \begin{pmatrix} -11 \\ 3 \\ -2 \\ 5 \end{pmatrix}

**Solution:**
**Step:** The free variable $x_2$ is given the value $3$. The last two equations do not contain $x_2$, so they give the same $x_4$ and $x_3$ as before.
**Step:** $x_4 = 5$ and $x_3 = 3 - 5 = -2$.
**Step:** The first equation becomes $x_1 - 2(3) - (-2) + 3(5) = 0$. The numbers combine to $-6 + 2 + 15 = 11$, so $x_1 + 11 = 0$ and $x_1 = -11$.
**Step:** The solution is $(-11, 3, -2, 5)$. Compared with the solution for $x_2 = 0$, $x_1$ changed by $-17 \to -11$, which is $+2 \cdot 3$: each unit of $x_2$ moves $x_1$ by $2$.

---

:: id=free-variables-and-inconsistency-06 kp=free-variables-and-inconsistency d=3 section=free-variables-and-inconsistency-sec1
? **From Algebra Exercise Sheet "Linear Equation Systems" #2(b) (also "Linear Algebra" #2(b)).** Which of these is the general solution of

$$\begin{cases} x_1 - 2x_2 - x_3 + 3x_4 = 0 \\ x_3 + x_4 = 3 \\ x_4 = 5 \end{cases}$$

where $x_2$ is free?

1. $(17, 0, 2, -5) + x_2(2, 1, 0, 0)$
2. $(-17, 0, -2, 5) + x_2(-2, 1, 0, 0)$
3. $(-17, 0, -2, 5) + x_2(2, 1, 1, 0)$
4. $(-17, 0, -2, 5)$ only, a single solution
5. $(-17, 0, -2, 5) + x_2(2, 1, 0, 0)$

**Correct:** 5

**Solution:**
**Step:** Let $x_2 = t$ and back-substitute. Rows 2 and 3 do not involve $x_2$, so $x_4 = 5$ and $x_3 = 3 - 5 = -2$ for every $t$.
**Step:** Row 1 gives $x_1 = 2x_2 + x_3 - 3x_4 = 2t - 2 - 15 = -17 + 2t$.
**Step:** As a vector, $(x_1, x_2, x_3, x_4) = (-17 + 2t,\ t,\ -2,\ 5) = (-17, 0, -2, 5) + t(2, 1, 0, 0)$.
**Step:** Option 4 forgets the free variable. Option 2 has the wrong sign on $t$ (row 1 gives $+2t$), option 1 negates the particular solution, and option 3 puts a $1$ in the $x_3$ position, but $x_3$ does not depend on $x_2$.

---

:: id=free-variables-and-inconsistency-07 kp=free-variables-and-inconsistency d=2 section=free-variables-and-inconsistency-sec2
? **From Algebra Exercise Sheet "Linear Equation Systems" #3(a).** What can you say about the solutions of the system with augmented matrix

$$\left[\begin{array}{ccc|c} 1 & 0 & 1 & 0 \\ 0 & 1 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{array}\right]?$$

1. A unique solution, found by back substitution
2. Infinitely many solutions with one free variable
3. $x_1 = x_2 = x_3 = 0$ is the only solution
4. No solution, because the last row reads $0 = 1$
5. Infinitely many solutions with two free variables

**Correct:** 4

**Solution:**
**Step:** Read every row as an equation. Row 3 has the coefficient part $0, 0, 0$ and the constant $1$, so it says $0x_1 + 0x_2 + 0x_3 = 1$, that is $0 = 1$.
**Step:** That is false whatever values the variables take, and a solution must satisfy every equation, so the system has **no solution** (it is inconsistent).
**Step:** Rows 1 and 2 alone would leave $x_3$ free, which is the temptation in options 2 and 3, but the contradiction in row 3 overrides them.

---

:: id=free-variables-and-inconsistency-08 kp=free-variables-and-inconsistency d=3 section=free-variables-and-inconsistency-sec1
? **From Algebra Exercise Sheet "Linear Equation Systems" #3(b).** The system with augmented matrix

$$\left[\begin{array}{cccc|c} 1 & -2 & -1 & 3 & 0 \\ 0 & 0 & 3 & 1 & 3 \\ 0 & 0 & 0 & 0 & 0 \end{array}\right]$$

has the free variables $x_2$ and $x_4$. Find the solution with $x_2 = 0$ and $x_4 = 0$. Enter it as a column vector $(x_1, \dots, x_4)$.

**Answer:** \begin{pmatrix} 1 \\ 0 \\ 1 \\ 0 \end{pmatrix}

**Solution:**
**Step:** The leading entries are in columns $1$ and $3$, so $x_2$ and $x_4$ are free. The last row $[0, 0, 0, 0 \mid 0]$ says $0 = 0$, which is always true, so the system is consistent and has infinitely many solutions.
**Step:** Row 2 reads $3x_3 + x_4 = 3$. With $x_4 = 0$ this is $3x_3 = 3$, so $x_3 = 1$.
**Step:** Row 1 reads $x_1 - 2x_2 - x_3 + 3x_4 = 0$. With $x_2 = 0$, $x_3 = 1$, $x_4 = 0$ it is $x_1 - 1 = 0$, so $x_1 = 1$.
**Step:** The solution is $(1, 0, 1, 0)$. Check in row 2: $3 \cdot 1 + 0 = 3$ ✓.

---

:: id=free-variables-and-inconsistency-09 kp=free-variables-and-inconsistency d=3 section=free-variables-and-inconsistency-sec1
? **From Algebra Exercise Sheet "Linear Equation Systems" #3(b).** The system with augmented matrix

$$\left[\begin{array}{cccc|c} 1 & -2 & -1 & 3 & 0 \\ 0 & 0 & 3 & 1 & 3 \\ 0 & 0 & 0 & 0 & 0 \end{array}\right]$$

has the free variables $x_2$ and $x_4$. Find the solution with $x_2 = 3$ and $x_4 = 3$. Enter it as a column vector $(x_1, \dots, x_4)$.

**Answer:** \begin{pmatrix} -3 \\ 3 \\ 0 \\ 3 \end{pmatrix}

**Solution:**
**Step:** Both free variables are given: $x_2 = 3$ and $x_4 = 3$. We use back substitution for $x_3$ and then $x_1$.
**Step:** Row 2: $3x_3 + x_4 = 3$ becomes $3x_3 + 3 = 3$, so $3x_3 = 0$ and $x_3 = 0$.
**Step:** Row 1: $x_1 - 2x_2 - x_3 + 3x_4 = 0$ becomes $x_1 - 6 - 0 + 9 = 0$, so $x_1 + 3 = 0$ and $x_1 = -3$.
**Step:** The solution is $(-3, 3, 0, 3)$. Check in row 1: $-3 - 6 - 0 + 9 = 0$ ✓.

---

:: id=free-variables-and-inconsistency-10 kp=free-variables-and-inconsistency d=4 section=free-variables-and-inconsistency-sec1
? **From Algebra Exercise Sheet "Linear Equation Systems" #3(b).** Which of these is the general solution of the system with augmented matrix

$$\left[\begin{array}{cccc|c} 1 & -2 & -1 & 3 & 0 \\ 0 & 0 & 3 & 1 & 3 \\ 0 & 0 & 0 & 0 & 0 \end{array}\right],$$

where $x_2$ and $x_4$ are free?

1. $(1, 0, 1, 0) + x_2(2, 1, 0, 0) + x_4\left(\tfrac{10}{3}, 0, \tfrac13, 1\right)$
2. $(1, 0, 1, 0) + x_2(2, 1, 0, 0) + x_4\left(-\tfrac{10}{3}, 0, -\tfrac13, 1\right)$
3. $(1, 0, 1, 0) + x_2(-2, 1, 0, 0) + x_4\left(-\tfrac{10}{3}, 0, -\tfrac13, 1\right)$
4. $(0, 0, 0, 0) + x_2(2, 1, 0, 0) + x_4\left(-\tfrac{10}{3}, 0, -\tfrac13, 1\right)$
5. $(1, 0, 1, 0) + x_2(2, 1, 0, 0) + x_4\left(-\tfrac{10}{3}, 0, \tfrac13, 1\right)$

**Correct:** 2

**Solution:**
**Step:** Put $x_2 = s$ and $x_4 = t$ and back-substitute. The zero row $0 = 0$ gives no condition.
**Step:** Row 2: $3x_3 + t = 3$, so $x_3 = 1 - \dfrac t3$.
**Step:** Row 1: $x_1 = 2x_2 + x_3 - 3x_4 = 2s + 1 - \dfrac t3 - 3t = 1 + 2s - \dfrac{10}{3}t$, because $\dfrac13 + 3 = \dfrac{10}{3}$.
**Step:** As a vector, $(x_1, x_2, x_3, x_4) = \left(1 + 2s - \tfrac{10}{3}t,\ s,\ 1 - \tfrac t3,\ t\right) = (1, 0, 1, 0) + s(2, 1, 0, 0) + t\left(-\tfrac{10}{3}, 0, -\tfrac13, 1\right)$.
**Step:** Check with $s = t = 3$: the vector is $(1 + 6 - 10, 3, 0, 3) = (-3, 3, 0, 3)$, which matches the solution found for these values.
**Step:** The other options each break one sign (1 flips $t$'s direction in two places, 5 and 3 flip one entry, 4 drops the particular solution).

---

:: id=free-variables-and-inconsistency-11 kp=free-variables-and-inconsistency d=2 section=free-variables-and-inconsistency-sec2
? **From Algebra Exercise Sheet "Linear Equation Systems" #3(c).** What can you say about the solutions of the system with augmented matrix

$$\left[\begin{array}{ccc|c} 0 & 0 & 0 & 0 \\ 1 & 2 & 0 & 0 \\ 0 & 0 & 1 & 0 \\ 0 & 0 & 0 & 1 \end{array}\right]?$$

1. $x_1 = x_2 = x_3 = 0$ is the only solution
2. A unique solution, found by back substitution
3. Infinitely many solutions with one free variable
4. Infinitely many solutions with two free variables
5. No solution, because the last row reads $0 = 1$

**Correct:** 5

**Solution:**
**Step:** Check every row for a contradiction. Row 1 reads $0 = 0$, which is harmless. Rows 2 and 3 read $x_1 + 2x_2 = 0$ and $x_3 = 0$.
**Step:** Row 4 has the coefficients $0, 0, 0$ and the constant $1$, so it says $0 = 1$. This is false for all values of the variables.
**Step:** So the system has no solution, even though rows 2 and 3 alone would have a free variable and many solutions. The contradictory row wins. The matrix is not in row echelon form, but we do not need it to be: any row can be read as an equation.

---

:: id=free-variables-and-inconsistency-12 kp=free-variables-and-inconsistency d=2 section=free-variables-and-inconsistency-sec2
? **From Algebra Exercise Sheet "Linear Equation Systems" #3(d).** What can you say about the solutions of the system with augmented matrix

$$\left[\begin{array}{cccc|c} 1 & 1 & 0 & 1 & 1 \\ 0 & 2 & 0 & 2 & 2 \\ 0 & 0 & 0 & 3 & 3 \\ 0 & 0 & 0 & 0 & 4 \end{array}\right]?$$

1. No solution, because the last row reads $0 = 4$
2. A unique solution, found by back substitution
3. Infinitely many solutions with one free variable, $x_3$
4. Infinitely many solutions with two free variables
5. $x_1 = x_2 = x_3 = x_4 = 0$ is the only solution

**Correct:** 1

**Solution:**
**Step:** In a system in row echelon form, first look for a row whose coefficient part is all zeros. Row 4 has the coefficients $0, 0, 0, 0$ and the constant $4$, so it says $0 = 4$.
**Step:** That equation is false for every choice of the variables, so the system is **inconsistent**: there is no solution.
**Step:** The first three rows alone would give $x_4 = 1$, $x_2 = 0$, $x_1 = 0$ and a free $x_3$, which is the trap in option 3. A solution of the whole system must satisfy all four rows, and row 4 cannot be satisfied.

---
