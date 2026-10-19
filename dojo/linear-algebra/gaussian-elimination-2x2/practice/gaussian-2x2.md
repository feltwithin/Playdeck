:: id=gaussian-2x2-01 kp=gaussian-2x2 d=2 section=gaussian-2x2-sec2
? **From Algebra Midterm WS23/24.** Decide whether the statement is true or false: "The system $x - 2y = 5$, $2x - 3y = -3$ has a unique solution."

1. True: elimination leaves a pivot in both columns, and gives $y = -13$ and $x = -21$
2. True, because any system with two equations and two unknowns has a unique solution
3. False: elimination produces a row $0 = c$ with $c \neq 0$, so there is no solution
4. False: elimination produces a zero row, so there are infinitely many solutions
5. False, because the equations have different left-hand sides, so they contradict each other

**Correct:** 1

**Solution:**
**Step:** A $2 \times 2$ system has a unique solution exactly when Gaussian elimination gives a pivot in **both** columns of the coefficient part, so that back substitution fixes both $x$ and $y$. A zero row, or a row $0 = c$ with $c \neq 0$, would mean infinitely many solutions or none.
**Step:** The augmented matrix is $\left[\begin{array}{cc|c} 1 & -2 & 5 \\ 2 & -3 & -3 \end{array}\right]$. The first pivot is already $1$. Clear the $2$ with $R_2 := R_2 + (-2)R_1$: $-3 + 4 = 1$ and $-3 - 10 = -13$, giving $[0\ \ 1\ |\ -13]$.
**Step:** Row 2 already has leading entry $1$, so there are two pivots. Back substitution: $y = -13$, then $x - 2(-13) = 5$ gives $x = -21$. Check in the second equation: $2(-21) - 3(-13) = -42 + 39 = -3$ ✓.
**Step:** The statement is **true**. Option 2 is false in general (for example $x + y = 1$ and $2x + 2y = 3$ has no solution), and options 3 and 4 describe outcomes that did not happen. Option 5 is wrong because equations with different left-hand sides can still be consistent.

---

:: id=gaussian-2x2-02 kp=gaussian-2x2 d=2 section=gaussian-2x2-sec2
? **From Algebra Midterm WS23/24.** Solve the system $x - 2y = 5$, $2x - 3y = -3$ by Gaussian elimination. Enter the solution as a column vector $(x, y)$.

**Answer:** \begin{pmatrix} -21 \\ -13 \end{pmatrix}

**Solution:**
**Step:** Gaussian elimination turns the augmented matrix into row echelon form with leading entries $1$, and then back substitution finds the unknowns from the bottom row up. The augmented matrix is $\left[\begin{array}{cc|c} 1 & -2 & 5 \\ 2 & -3 & -3 \end{array}\right]$.
**Step:** The first pivot is already $1$. To clear the $2$ below it, use $R_2 := R_2 + (-2)R_1$. Column 2: $-3 + (-2)(-2) = 1$. After the bar: $-3 + (-2)(5) = -13$. The new row 2 is $[0\ \ 1\ |\ -13]$, which already has a leading $1$.
**Step:** Back substitution. The last row says $y = -13$. The first row says $x - 2y = 5$, so $x - 2(-13) = 5$ and $x = 5 - 26 = -21$.
**Step:** Check in both original equations: $-21 - 2(-13) = 5$ ✓ and $2(-21) - 3(-13) = -42 + 39 = -3$ ✓.

---

:: id=gaussian-2x2-03 kp=gaussian-2x2 d=1 section=gaussian-2x2-sec1
? Use the standard method of Gaussian elimination (leading entries equal to $1$) to reduce

$$M = \left[\begin{array}{cc|c} 4 & 8 & -4 \\ 1 & 3 & 5 \end{array}\right]$$

to row echelon form. Enter a $2 \times 3$ matrix.

**Answer:** \begin{pmatrix} 1 & 2 & -1 \\ 0 & 1 & 6 \end{pmatrix}

**Solution:**
**Step:** The method has three moves: make the first leading entry $1$ by scaling row 1, clear the entry below it with a multiple of row 1, then make the second leading entry $1$. Any move whose goal is already met can be skipped.
**Step:** The first pivot is $4$, so $R_1 := \tfrac14 R_1$ divides the whole first row by $4$, giving $[1\ \ 2\ |\ -1]$.
**Step:** The entry below is $1$, so $R_2 := R_2 + (-1)R_1$: column 2 becomes $3 - 2 = 1$ and the constant becomes $5 - (-1) = 6$, so row 2 is $[0\ \ 1\ |\ 6]$.
**Step:** The second leading entry is already $1$, so we are done: $\left[\begin{array}{cc|c} 1 & 2 & -1 \\ 0 & 1 & 6 \end{array}\right]$.

---

:: id=gaussian-2x2-04 kp=gaussian-2x2 d=1 section=gaussian-2x2-sec1
? Use the standard method of Gaussian elimination to reduce $M = \left[\begin{array}{cc|c} 1 & 5 & 4 \\ 3 & 16 & 13 \end{array}\right]$ to row echelon form, then solve the system it represents. Enter the solution as a column vector $(x, y)$.

**Answer:** \begin{pmatrix} -1 \\ 1 \end{pmatrix}

**Solution:**
**Step:** Gaussian elimination reduces the matrix to row echelon form with leading $1$s, and back substitution then reads off $y$ from the last row and finds $x$ from the first.
**Step:** The first pivot is already $1$, so we only need to clear the $3$. Use $R_2 := R_2 + (-3)R_1$: column 2 becomes $16 + (-3)(5) = 1$ and the constant becomes $13 + (-3)(4) = 1$. The matrix is $\left[\begin{array}{cc|c} 1 & 5 & 4 \\ 0 & 1 & 1 \end{array}\right]$.
**Step:** The second leading entry is already $1$. The system is $x + 5y = 4$ and $y = 1$. Back substitution: $x + 5(1) = 4$, so $x = -1$.
**Step:** Check in the original system: $-1 + 5 = 4$ ✓ and $3(-1) + 16(1) = 13$ ✓.

---

:: id=gaussian-2x2-05 kp=gaussian-2x2 d=2 section=gaussian-2x2-sec2
? Consider the system

$$\begin{cases} 2x + 3y = 1 \\ 4x - y = 9 \end{cases}$$

Use the standard method of Gaussian elimination to reduce its augmented matrix to row echelon form (leading entries equal to $1$). Enter a $2 \times 3$ matrix.

**Answer:** \begin{pmatrix} 1 & \frac{3}{2} & \frac{1}{2} \\ 0 & 1 & -1 \end{pmatrix}

**Solution:**
**Step:** Write the coefficients left of the bar and the right-hand sides right of it: $\left[\begin{array}{cc|c} 2 & 3 & 1 \\ 4 & -1 & 9 \end{array}\right]$. Then apply the three moves of Gaussian elimination.
**Step:** The first pivot is $2$, so $R_1 := \tfrac12 R_1$ gives $\left[1\ \ \tfrac32\ \middle|\ \tfrac12\right]$. Fractions are normal here; do not avoid them.
**Step:** Clear the $4$ with $R_2 := R_2 + (-4)R_1$. Column 2: $-1 + (-4)\cdot\tfrac32 = -1 - 6 = -7$. After the bar: $9 + (-4)\cdot\tfrac12 = 9 - 2 = 7$. So row 2 is $[0\ \ -7\ |\ 7]$.
**Step:** Make the second pivot $1$ with $R_2 := -\tfrac17 R_2$, giving $[0\ \ 1\ |\ -1]$.
**Step:** The result is $\left[\begin{array}{cc|c} 1 & \tfrac32 & \tfrac12 \\ 0 & 1 & -1 \end{array}\right]$. Check by back substitution: $y = -1$ and $x + \tfrac32(-1) = \tfrac12$ gives $x = 2$, and $2(2) + 3(-1) = 1$ ✓.

---

:: id=gaussian-2x2-06 kp=gaussian-2x2 d=1 section=gaussian-2x2-sec2
? Solve the system by Gaussian elimination and enter the solution as a column vector $(x, y)$:

$$\begin{cases} x - 2y = -3 \\ 3x - 5y = -5 \end{cases}$$

**Answer:** \begin{pmatrix} 5 \\ 4 \end{pmatrix}

**Solution:**
**Step:** Gaussian elimination brings the augmented matrix $\left[\begin{array}{cc|c} 1 & -2 & -3 \\ 3 & -5 & -5 \end{array}\right]$ to row echelon form, and then we back-substitute.
**Step:** The first pivot is $1$. Clear the $3$ below it with $R_2 := R_2 + (-3)R_1$: column 2 becomes $-5 + (-3)(-2) = 1$ and the constant becomes $-5 + (-3)(-3) = 4$, so row 2 is $[0\ \ 1\ |\ 4]$.
**Step:** The bottom row says $y = 4$. The top row says $x - 2y = -3$, so $x - 8 = -3$ and $x = 5$.
**Step:** Check: $5 - 2(4) = -3$ ✓ and $3(5) - 5(4) = -5$ ✓.

---

:: id=gaussian-2x2-07 kp=gaussian-2x2 d=2 section=gaussian-2x2-sec2
? Solve the system by Gaussian elimination and enter the solution as a column vector $(x, y)$:

$$\begin{cases} 6x + 4y = 2 \\ 9x - 3y = -15 \end{cases}$$

**Answer:** \begin{pmatrix} -1 \\ 2 \end{pmatrix}

**Solution:**
**Step:** The augmented matrix is $\left[\begin{array}{cc|c} 6 & 4 & 2 \\ 9 & -3 & -15 \end{array}\right]$. Gaussian elimination makes each leading entry $1$ and each entry below a leading $1$ equal to $0$.
**Step:** The first pivot is $6$, so $R_1 := \tfrac16 R_1$ gives $\left[1\ \ \tfrac23\ \middle|\ \tfrac13\right]$.
**Step:** Clear the $9$ with $R_2 := R_2 + (-9)R_1$. Column 2: $-3 + (-9)\cdot\tfrac23 = -3 - 6 = -9$. After the bar: $-15 + (-9)\cdot\tfrac13 = -15 - 3 = -18$. Row 2 is $[0\ \ -9\ |\ -18]$.
**Step:** $R_2 := -\tfrac19 R_2$ gives $[0\ \ 1\ |\ 2]$, so $y = 2$. Back substitution into $x + \tfrac23 y = \tfrac13$ gives $x + \tfrac43 = \tfrac13$, so $x = -1$.
**Step:** Check in the original system: $6(-1) + 4(2) = 2$ ✓ and $9(-1) - 3(2) = -15$ ✓.

---

:: id=gaussian-2x2-08 kp=gaussian-2x2 d=3 section=gaussian-2x2-sec2
? Solve the system by Gaussian elimination and enter the solution as a column vector $(x, y)$:

$$\begin{cases} 4x - 2y = 10 \\ 3x + 5y = 1 \end{cases}$$

**Answer:** \begin{pmatrix} 2 \\ -1 \end{pmatrix}

**Solution:**
**Step:** The augmented matrix is $\left[\begin{array}{cc|c} 4 & -2 & 10 \\ 3 & 5 & 1 \end{array}\right]$. We reduce it to row echelon form with leading $1$s and then back-substitute.
**Step:** The first pivot is $4$, so $R_1 := \tfrac14 R_1$ gives $\left[1\ \ -\tfrac12\ \middle|\ \tfrac52\right]$.
**Step:** Clear the $3$ with $R_2 := R_2 + (-3)R_1$. Column 2: $5 + (-3)(-\tfrac12) = 5 + \tfrac32 = \tfrac{13}{2}$. After the bar: $1 + (-3)\cdot\tfrac52 = 1 - \tfrac{15}{2} = -\tfrac{13}{2}$. Row 2 is $\left[0\ \ \tfrac{13}{2}\ \middle|\ -\tfrac{13}{2}\right]$.
**Step:** Make the second pivot $1$ with $R_2 := \tfrac{2}{13}R_2$, giving $[0\ \ 1\ |\ -1]$. So $y = -1$.
**Step:** Back substitution: $x - \tfrac12(-1) = \tfrac52$, so $x + \tfrac12 = \tfrac52$ and $x = 2$.
**Step:** Check: $4(2) - 2(-1) = 10$ ✓ and $3(2) + 5(-1) = 1$ ✓. Note that the two entries in row 2 came out as $\tfrac{13}{2}$ and $-\tfrac{13}{2}$, equal in size, which made $y$ a whole number.

---

:: id=gaussian-2x2-09 kp=gaussian-2x2 d=4 section=gaussian-2x2-sec2
? Solve the system by Gaussian elimination and enter the solution as a column vector $(x, y)$:

$$\begin{cases} -2x + 6y = -4 \\ 3x - 4y = 7 \end{cases}$$

**Answer:** \begin{pmatrix} \frac{13}{5} \\ \frac{1}{5} \end{pmatrix}

**Solution:**
**Step:** The augmented matrix is $\left[\begin{array}{cc|c} -2 & 6 & -4 \\ 3 & -4 & 7 \end{array}\right]$. We use the three moves of Gaussian elimination and then back-substitute. Not every system has integer solutions, so expect fractions.
**Step:** The first pivot is $-2$, so $R_1 := -\tfrac12 R_1$ gives $[1\ \ -3\ |\ 2]$.
**Step:** Clear the $3$ with $R_2 := R_2 + (-3)R_1$. Column 2: $-4 + (-3)(-3) = 5$. After the bar: $7 + (-3)(2) = 1$. Row 2 is $[0\ \ 5\ |\ 1]$.
**Step:** $R_2 := \tfrac15 R_2$ gives $\left[0\ \ 1\ \middle|\ \tfrac15\right]$, so $y = \tfrac15$.
**Step:** Back substitution into $x - 3y = 2$: $x - \tfrac35 = 2$, so $x = 2 + \tfrac35 = \tfrac{13}{5}$.
**Step:** Check in the second original equation: $3 \cdot \tfrac{13}{5} - 4 \cdot \tfrac15 = \tfrac{39 - 4}{5} = 7$ ✓. A fraction as an answer is not a sign of a mistake, since the check works.

---

:: id=gaussian-2x2-10 kp=gaussian-2x2 d=4 section=gaussian-2x2-sec2
? Solve the system by Gaussian elimination and enter the solution as a column vector $(x, y)$:

$$\begin{cases} 3x + 2y = 7 \\ 5x - 4y = 3 \end{cases}$$

**Answer:** \begin{pmatrix} \frac{17}{11} \\ \frac{13}{11} \end{pmatrix}

**Solution:**
**Step:** The augmented matrix is $\left[\begin{array}{cc|c} 3 & 2 & 7 \\ 5 & -4 & 3 \end{array}\right]$. Neither pivot is $1$, so the scaling moves do real work here.
**Step:** $R_1 := \tfrac13 R_1$ gives $\left[1\ \ \tfrac23\ \middle|\ \tfrac73\right]$.
**Step:** Clear the $5$ with $R_2 := R_2 + (-5)R_1$. Column 2: $-4 - \tfrac{10}{3} = -\tfrac{22}{3}$. After the bar: $3 - \tfrac{35}{3} = -\tfrac{26}{3}$. Row 2 is $\left[0\ \ -\tfrac{22}{3}\ \middle|\ -\tfrac{26}{3}\right]$.
**Step:** $R_2 := -\tfrac{3}{22}R_2$ gives $\left[0\ \ 1\ \middle|\ \tfrac{13}{11}\right]$, because $\left(-\tfrac3{22}\right)\left(-\tfrac{26}{3}\right) = \tfrac{26}{22} = \tfrac{13}{11}$. So $y = \tfrac{13}{11}$.
**Step:** Back substitution into $x + \tfrac23 y = \tfrac73$: $x = \tfrac73 - \tfrac23 \cdot \tfrac{13}{11} = \tfrac{77}{33} - \tfrac{26}{33} = \tfrac{51}{33} = \tfrac{17}{11}$.
**Step:** Check in the first original equation: $3 \cdot \tfrac{17}{11} + 2 \cdot \tfrac{13}{11} = \tfrac{51 + 26}{11} = 7$ ✓.

---

:: id=gaussian-2x2-11 kp=gaussian-2x2 d=5 section=gaussian-2x2-sec3
? Solve the system by Gaussian elimination and enter the solution as a column vector $(x, y)$:

$$\begin{cases} 3y = 12 \\ 4x - 5y = -3 \end{cases}$$

**Answer:** \begin{pmatrix} \frac{17}{4} \\ 4 \end{pmatrix}

**Solution:**
**Step:** Write the augmented matrix. The first equation has no $x$, so its coefficient is $0$: $\left[\begin{array}{cc|c} 0 & 3 & 12 \\ 4 & -5 & -3 \end{array}\right]$.
**Step:** The first pivot would be $0$, and scaling can never turn $0$ into $1$. So swap the rows first, $R_1 \leftrightarrow R_2$: $\left[\begin{array}{cc|c} 4 & -5 & -3 \\ 0 & 3 & 12 \end{array}\right]$. The entry below the new pivot is already $0$, so no clearing is needed.
**Step:** Make the first pivot $1$ with $R_1 := \tfrac14 R_1$, giving $\left[1\ \ -\tfrac54\ \middle|\ -\tfrac34\right]$. Make the second pivot $1$ with $R_2 := \tfrac13 R_2$, giving $[0\ \ 1\ |\ 4]$.
**Step:** Back substitution: $y = 4$, and then $x - \tfrac54(4) = -\tfrac34$, that is $x - 5 = -\tfrac34$, so $x = \tfrac{17}{4}$.
**Step:** Check in the original equations: $3(4) = 12$ ✓ and $4 \cdot \tfrac{17}{4} - 5(4) = 17 - 20 = -3$ ✓.
