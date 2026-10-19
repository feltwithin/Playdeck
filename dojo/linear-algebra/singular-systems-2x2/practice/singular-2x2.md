:: id=singular-2x2-01 kp=singular-2x2 d=2 section=singular-2x2-sec3
? **From Algebra Final Exam WS22/23 Q1.** Decide whether the statement is true or false: "The system $2x - y = 0$, $10x - 5y = 0$ is inconsistent."

1. True, because both right-hand sides are $0$
2. True, because the coefficient matrix is singular
3. False: elimination leaves a row $[0\ \ 0\ |\ 0]$, so there are infinitely many solutions
4. False: the only solution is $x = 0$, $y = 0$
5. True, because elimination leaves a row of zeros

**Correct:** 3

**Solution:**
**Step:** A system is **inconsistent** when it has no solution, which happens exactly when elimination produces a row $[0\ \ 0\ |\ c]$ with $c \neq 0$. A zero row $[0\ \ 0\ |\ 0]$ is harmless: it means a free variable and infinitely many solutions.
**Step:** The augmented matrix is $\left[\begin{array}{cc|c} 2 & -1 & 0 \\ 10 & -5 & 0 \end{array}\right]$. $R_1 := \tfrac12 R_1$ gives $\left[1\ \ -\tfrac12\ \middle|\ 0\right]$. Then $R_2 := R_2 + (-10)R_1$ gives $10 - 10 = 0$, $-5 + 5 = 0$ and $0 + 0 = 0$, so row 2 is $[0\ \ 0\ |\ 0]$.
**Step:** The right-hand side of the zero row is $0$, not a nonzero number, so there is no contradiction. The system is consistent, with $y$ free and $x = \tfrac12 y$, so the statement is **false**.
**Step:** The wrong options fail in turn. A singular coefficient matrix only rules out a unique solution (option 2). A homogeneous system, with all right-hand sides $0$, always has the solution $(0, 0)$, so it can never be inconsistent (option 1), but $(0, 0)$ is not the only solution here, for example $(1, 2)$ also works (option 4). A zero row alone does not mean inconsistency (option 5).

---

:: id=singular-2x2-02 kp=singular-2x2 d=1 section=singular-2x2-sec1
? The augmented matrix of a system in $x, y$ has been reduced to

$$\left[\begin{array}{cc|c} 1 & 3 & -4 \\ 0 & 0 & 0 \end{array}\right].$$

Find the general solution, writing $x$ in terms of $y$.

**Answer:** -4-3y

**Solution:**
**Step:** The last row $[0\ \ 0\ |\ 0]$ says $0 = 0$, which is true for all $x$ and $y$, so we drop it. There is only one pivot, in the $x$ column, so $x$ is the basic variable and $y$ is the free variable.
**Step:** The remaining equation is $x + 3y = -4$. Solve for the basic variable by moving the free-variable term across: $x = -4 - 3y$.
**Step:** The solution is $x = -4 - 3y$ with $y$ any number. Check with $y = 1$: $x = -7$, and $-7 + 3(1) = -4$ ✓.

---

:: id=singular-2x2-03 kp=singular-2x2 d=2 section=singular-2x2-sec1
? Use the standard method of Gaussian elimination to reduce

$$M = \left[\begin{array}{cc|c} 1 & -2 & 4 \\ -3 & 6 & -12 \end{array}\right]$$

to row echelon form, and find the general solution of the system it represents. Write $x$ in terms of $y$.

**Answer:** 4+2y

**Solution:**
**Step:** Gaussian elimination makes the first pivot $1$ and clears the entry below it. If the second row becomes all zeros, the variable without a pivot is free, and the general solution comes from the first row.
**Step:** The first pivot is already $1$. Clear the $-3$ with $R_2 := R_2 + 3R_1$: column 2 becomes $6 + 3(-2) = 0$ and the constant becomes $-12 + 3(4) = 0$. The matrix is $\left[\begin{array}{cc|c} 1 & -2 & 4 \\ 0 & 0 & 0 \end{array}\right]$.
**Step:** The zero row is dropped. The first row says $x - 2y = 4$, so $x$ is basic and $y$ is free: $x = 4 + 2y$.
**Step:** Check with $y = 0$: $x = 4$, and $4 - 0 = 4$ ✓ and $-3(4) + 6(0) = -12$ ✓.

---

:: id=singular-2x2-04 kp=singular-2x2 d=2 section=singular-2x2-sec2
? Use Gaussian elimination on the augmented matrix of

$$\begin{cases} 5x + 10y = 15 \\ 2x + 4y = 6 \end{cases}$$

The system has infinitely many solutions. Write the general solution with $x$ in terms of $y$.

**Answer:** 3-2y

**Solution:**
**Step:** The augmented matrix is $\left[\begin{array}{cc|c} 5 & 10 & 15 \\ 2 & 4 & 6 \end{array}\right]$. We reduce it and look at what is left in row 2.
**Step:** $R_1 := \tfrac15 R_1$ gives $[1\ \ 2\ |\ 3]$. Then $R_2 := R_2 + (-2)R_1$ gives $2 - 2 = 0$, $4 - 4 = 0$ and $6 - 6 = 0$, so row 2 is $[0\ \ 0\ |\ 0]$. The two equations were multiples of each other, which is why they carry only one equation's worth of information.
**Step:** The remaining equation is $x + 2y = 3$. With $y$ free, $x = 3 - 2y$.
**Step:** Check with $y = 1$: $x = 1$, and $5(1) + 10(1) = 15$ ✓ and $2(1) + 4(1) = 6$ ✓.

---

:: id=singular-2x2-05 kp=singular-2x2 d=1 section=singular-2x2-sec2
? Use Gaussian elimination to reduce the augmented matrix of

$$\begin{cases} x - 6y = 2 \\ -4x + 24y = -10 \end{cases}$$

What can you say about the solutions of the system?

1. There is exactly one solution
2. There is no solution
3. $x = 2 + 6y$, with $y$ any number
4. $x = -2 + 6y$, with $y$ any number
5. $x = 2 - 6y$, with $y$ any number

**Correct:** 2

**Solution:**
**Step:** After elimination, a row $[0\ \ 0\ |\ c]$ with $c \ne 0$ means no solution, and a row $[0\ \ 0\ |\ 0]$ means infinitely many. The augmented matrix is $\left[\begin{array}{cc|c} 1 & -6 & 2 \\ -4 & 24 & -10 \end{array}\right]$.
**Step:** The first pivot is already $1$. Clear the $-4$ with $R_2 := R_2 + 4R_1$: column 2 becomes $24 + 4(-6) = 0$ and the constant becomes $-10 + 4(2) = -2$. Row 2 is $[0\ \ 0\ |\ -2]$.
**Step:** That row says $0 = -2$, which is false. So the system has **no solution**. Options 3 to 5 would be the general solution if the constant had come out as $0$, which is a trap for anyone who drops the row without reading its right-hand side.

---

:: id=singular-2x2-06 kp=singular-2x2 d=3 section=singular-2x2-sec2
? Use Gaussian elimination to reduce the augmented matrix of

$$\begin{cases} 2x - 4y = 6 \\ -3x + 6y = -9 \end{cases}$$

The system has infinitely many solutions. Write $x$ in terms of $y$.

**Answer:** 3+2y

**Solution:**
**Step:** The augmented matrix is $\left[\begin{array}{cc|c} 2 & -4 & 6 \\ -3 & 6 & -9 \end{array}\right]$. The two equations look different, but the second is $-\tfrac32$ times the first, so we expect a zero row.
**Step:** $R_1 := \tfrac12 R_1$ gives $[1\ \ -2\ |\ 3]$. Then $R_2 := R_2 + 3R_1$: $-3 + 3 = 0$, $6 + 3(-2) = 0$ and $-9 + 3(3) = 0$. Row 2 is $[0\ \ 0\ |\ 0]$.
**Step:** The remaining equation is $x - 2y = 3$, so $x$ is basic and $y$ is free: $x = 3 + 2y$.
**Step:** Check with $y = 2$: $x = 7$, and $2(7) - 4(2) = 6$ ✓ and $-3(7) + 6(2) = -9$ ✓. The sign of the $2y$ term follows from moving $-2y$ to the other side.

---

:: id=singular-2x2-07 kp=singular-2x2 d=3 section=singular-2x2-sec1
? Use Gaussian elimination to reduce the augmented matrix of

$$\begin{cases} 4x + 6y = 10 \\ 6x + 9y = 15 \end{cases}$$

The system has infinitely many solutions. Write $x$ in terms of $y$.

**Answer:** \frac{5}{2}-\frac{3}{2}y

**Solution:**
**Step:** The augmented matrix is $\left[\begin{array}{cc|c} 4 & 6 & 10 \\ 6 & 9 & 15 \end{array}\right]$. The standard method makes the first pivot $1$ and clears the entry below it.
**Step:** $R_1 := \tfrac14 R_1$ gives $\left[1\ \ \tfrac32\ \middle|\ \tfrac52\right]$. Then $R_2 := R_2 + (-6)R_1$: $6 - 6 = 0$, $9 - 6 \cdot \tfrac32 = 0$ and $15 - 6 \cdot \tfrac52 = 0$. So row 2 is $[0\ \ 0\ |\ 0]$.
**Step:** The remaining equation is $x + \tfrac32 y = \tfrac52$, with $y$ free. Solving for the basic variable gives $x = \tfrac52 - \tfrac32 y$.
**Step:** Check with $y = 1$: $x = 1$, and $4(1) + 6(1) = 10$ ✓ and $6(1) + 9(1) = 15$ ✓. Fractions are normal here because the pivot $4$ does not divide the other entries.

---

:: id=singular-2x2-08 kp=singular-2x2 d=4 section=singular-2x2-sec1
? Reduce

$$M = \left[\begin{array}{cc|c} -3 & 12 & -6 \\ 2 & -8 & 4 \end{array}\right]$$

to row echelon form with the standard method, and find the general solution of the system it represents. Write $x$ in terms of $y$.

**Answer:** 2+4y

**Solution:**
**Step:** The first pivot is $-3$, so scale first: $R_1 := -\tfrac13 R_1$ multiplies every entry by $-\tfrac13$, giving $[1\ \ -4\ |\ 2]$. The signs flip, which is the common place to slip.
**Step:** Clear the $2$ with $R_2 := R_2 + (-2)R_1$: column 2 becomes $-8 + (-2)(-4) = 0$ and the constant becomes $4 + (-2)(2) = 0$. Row 2 is $[0\ \ 0\ |\ 0]$.
**Step:** The matrix is $\left[\begin{array}{cc|c} 1 & -4 & 2 \\ 0 & 0 & 0 \end{array}\right]$. The zero row is dropped, and $x - 4y = 2$ gives $x = 2 + 4y$ with $y$ free.
**Step:** Check with $y = 1$: $x = 6$, and $-3(6) + 12(1) = -6$ ✓ and $2(6) - 8(1) = 4$ ✓.

---

:: id=singular-2x2-09 kp=singular-2x2 d=4 section=singular-2x2-sec2
? Use Gaussian elimination to reduce the augmented matrix of

$$\begin{cases} 6x - 4y = 10 \\ 9x - 6y = 14 \end{cases}$$

What can you say about the solutions of the system?

1. There is exactly one solution
2. There is no solution
3. There are infinitely many solutions, with $y$ free
4. There are infinitely many solutions, with $x$ free
5. There are exactly two solutions

**Correct:** 2

**Solution:**
**Step:** The left-hand sides $6x - 4y$ and $9x - 6y$ are multiples of each other (the second is $\tfrac32$ times the first), so the system is singular. Elimination will leave a zero-coefficient row, and its right-hand side decides between no solution and infinitely many.
**Step:** $R_1 := \tfrac16 R_1$ gives $\left[1\ \ -\tfrac23\ \middle|\ \tfrac53\right]$. Then $R_2 := R_2 + (-9)R_1$: column 2 becomes $-6 + (-9)\left(-\tfrac23\right) = 0$, and the constant becomes $14 + (-9)\cdot\tfrac53 = 14 - 15 = -1$.
**Step:** Row 2 is $[0\ \ 0\ |\ -1]$, which says $0 = -1$. That is false, so the system has **no solution**.
**Step:** Sanity check by comparing the equations. If the first equation $6x - 4y = 10$ held, then multiplying by $\tfrac32$ would give $9x - 6y = 15$, not $14$. The two equations contradict each other (they describe parallel lines), so no $(x, y)$ satisfies both. A near miss such as $14$ versus $15$ is what makes this item hard.

---

:: id=singular-2x2-10 kp=singular-2x2 d=5 section=singular-2x2-sec2
? Use Gaussian elimination to reduce the augmented matrix of

$$\begin{cases} 0x + 2y = 6 \\ 0x + 5y = 15 \end{cases}$$

What is the set of solutions?

1. There is no solution
2. Exactly one solution: $x = 0$, $y = 3$
3. Infinitely many solutions: $y = 3$ and $x$ can be any number
4. Infinitely many solutions: $x = 3$ and $y$ can be any number
5. Infinitely many solutions: $x = 3 + y$

**Correct:** 3

**Solution:**
**Step:** The augmented matrix is $\left[\begin{array}{cc|c} 0 & 2 & 6 \\ 0 & 5 & 15 \end{array}\right]$. The whole first column is $0$, so no row operation can put a pivot there. The first pivot therefore moves to the second column, and $x$ will be a free variable.
**Step:** Make that pivot $1$ with $R_1 := \tfrac12 R_1$, giving $[0\ \ 1\ |\ 3]$. Clear below it with $R_2 := R_2 + (-5)R_1$: $5 - 5 = 0$ and $15 - 15 = 0$. Row 2 is $[0\ \ 0\ |\ 0]$, which is dropped.
**Step:** The one remaining equation is $y = 3$. The variable $x$ appears in no equation with a nonzero coefficient, so it is free. The solutions are all pairs $(x, 3)$: $y = 3$ with $x$ any number.
**Step:** Check with $x = 7$: $0(7) + 2(3) = 6$ ✓ and $0(7) + 5(3) = 15$ ✓. Any other value of $x$ works equally well, because $x$ is multiplied by $0$.
**Step:** Now the wrong options. Option 2 forgets that $x$ is free, and option 1 would need a row $[0\ \ 0\ |\ c]$ with $c \ne 0$, but the second row became all zeros. Options 4 and 5 invent a relation between $x$ and $y$ that is not in the system.

---

:: id=singular-2x2-11 kp=singular-2x2 d=3 section=singular-2x2-sec1
? Use Gaussian elimination to reduce the augmented matrix of

$$\begin{cases} 2x - y = 0 \\ 10x - 5y = 0 \end{cases}$$

The system has infinitely many solutions. Write $x$ in terms of $y$.

**Answer:** \frac{1}{2}y

**Solution:**
**Step:** The augmented matrix is $\left[\begin{array}{cc|c} 2 & -1 & 0 \\ 10 & -5 & 0 \end{array}\right]$, and all right-hand sides are $0$, so the system is homogeneous. A homogeneous system always has the solution $(0, 0)$, and here it has more.
**Step:** $R_1 := \tfrac12 R_1$ gives $\left[1\ \ -\tfrac12\ \middle|\ 0\right]$. Then $R_2 := R_2 + (-10)R_1$ gives $[0\ \ 0\ |\ 0]$, which is dropped.
**Step:** The remaining equation is $x - \tfrac12 y = 0$, with $y$ free, so $x = \tfrac12 y$.
**Step:** Check with $y = 2$: $x = 1$, and $2(1) - 2 = 0$ ✓ and $10(1) - 5(2) = 0$ ✓. Setting $y = 0$ gives the solution $(0, 0)$, which is just one of infinitely many.
