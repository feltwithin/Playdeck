:: id=parameter-systems-01 kp=parameter-systems d=3 section=parameter-systems-sec2
? **From Algebra Exercise Sheet "Linear Equation Systems" #6 (also "Linear Algebra" #6).** Consider the system

$$\begin{cases} x + 2y - 3z = 4 \\ 3x - y + 5z = 2 \\ 4x + y + (a^2 - 14)z = a + 2 \end{cases}$$

For which value of $a$ does the system have no solution?

**Answer:** -4

**Solution:**
**Step:** The letter $a$ is in a coefficient, so we eliminate with $a$ left in and look at the last equation. If it reads $(\text{coefficient})\cdot z = (\text{right side})$, there is no solution exactly when the coefficient is $0$ and the right side is not. The augmented matrix is $\left[\begin{array}{ccc|c} 1 & 2 & -3 & 4 \\ 3 & -1 & 5 & 2 \\ 4 & 1 & a^2 - 14 & a + 2 \end{array}\right]$.
**Step:** Clear column 1: $R_2 := R_2 + (-3)R_1$ gives $[0\ \ -7\ \ 14\ |\ -10]$, and $R_3 := R_3 + (-4)R_1$ gives $[0\ \ -7\ \ a^2 - 2\ |\ a - 14]$.
**Step:** The two pivots in column 2 are equal, so $R_3 := R_3 + (-1)R_2$ gives $[0\ \ 0\ \ a^2 - 16\ |\ a - 4]$. The last equation is $(a - 4)(a + 4)z = a - 4$.
**Step:** The coefficient is $0$ when $a = 4$ or $a = -4$. At $a = 4$ the right side is $a - 4 = 0$, so the equation is $0 = 0$ (infinitely many solutions). At $a = -4$ the right side is $-8$, so the equation is $0 = -8$, which is false.
**Step:** So the system has no solution exactly for $a = -4$.

---

:: id=parameter-systems-02 kp=parameter-systems d=3 section=parameter-systems-sec2
? **From Algebra Exercise Sheet "Linear Equation Systems" #6 (also "Linear Algebra" #6).** Consider the system

$$\begin{cases} x + 2y - 3z = 4 \\ 3x - y + 5z = 2 \\ 4x + y + (a^2 - 14)z = a + 2 \end{cases}$$

For which values of $a$ does the system have exactly one solution?

1. $a = 4$ only
2. $a = -4$ only
3. every $a$ except $4$ and $-4$
4. every $a$ except $4$
5. every $a$ except $-4$

**Correct:** 3

**Solution:**
**Step:** After elimination the last equation is $(a^2 - 16)z = a - 4$, and the first two pivots are in columns $1$ and $2$. The unknowns $x$ and $y$ have pivots whatever $a$ is, so uniqueness depends only on $z$.
**Step:** If $a^2 - 16 \ne 0$, we can divide and $z$ has exactly one value, and then $y$ and $x$ follow. So the solution is unique whenever $a \ne 4$ and $a \ne -4$.
**Step:** The two special values both fail. At $a = 4$ the equation is $0 = 0$ and $z$ is free, so there are infinitely many solutions. At $a = -4$ it is $0 = -8$, so there is none.
**Step:** Options 4 and 5 forget that each special value breaks uniqueness, and options 1 and 2 name the wrong cases. The answer is every $a$ except $4$ and $-4$.

---

:: id=parameter-systems-03 kp=parameter-systems d=3 section=parameter-systems-sec2
? **From Algebra Exercise Sheet "Linear Equation Systems" #6 (also "Linear Algebra" #6).** Consider the system

$$\begin{cases} x + 2y - 3z = 4 \\ 3x - y + 5z = 2 \\ 4x + y + (a^2 - 14)z = a + 2 \end{cases}$$

For which value of $a$ does the system have infinitely many solutions?

**Answer:** 4

**Solution:**
**Step:** Infinitely many solutions need a consistent system with a free variable. Elimination gives $[0\ \ 0\ \ a^2 - 16\ |\ a - 4]$ as the last row: $\left[\begin{array}{ccc|c} 1 & 2 & -3 & 4 \\ 0 & -7 & 14 & -10 \\ 0 & 0 & a^2 - 16 & a - 4 \end{array}\right]$.
**Step:** A free variable $z$ appears when the coefficient $a^2 - 16 = (a - 4)(a + 4)$ is $0$, which happens at $a = 4$ and $a = -4$.
**Step:** The system must also be consistent, so the right side $a - 4$ must be $0$ too. That happens only at $a = 4$. At $a = -4$ the right side is $-8$, which makes the system inconsistent.
**Step:** So the system has infinitely many solutions for $a = 4$ only.

---

:: id=parameter-systems-04 kp=parameter-systems d=3 section=parameter-systems-sec1
? **From Algebra Exercise Sheet "Matrices" #23.** (In the sheet the unknowns are $x_1, x_2, x_3$. Here they are $x, y, z$.) For which value of $a$ does the system have a solution?

$$\begin{cases} x + 2y + 3z = 2 \\ x - 2y + z = 2 \\ x + 2z = a \end{cases}$$

**Answer:** 2

**Solution:**
**Step:** The letter $a$ is on the right-hand side, so elimination does not divide by it. The system is solvable only if the last row, after elimination, is not a false statement. The augmented matrix is $\left[\begin{array}{ccc|c} 1 & 2 & 3 & 2 \\ 1 & -2 & 1 & 2 \\ 1 & 0 & 2 & a \end{array}\right]$.
**Step:** Clear column 1: $R_2 := R_2 + (-1)R_1$ gives $[0\ \ -4\ \ -2\ |\ 0]$, and $R_3 := R_3 + (-1)R_1$ gives $[0\ \ -2\ \ -1\ |\ a - 2]$.
**Step:** Make the second pivot $1$ with $R_2 := -\tfrac14 R_2$, giving $\left[0\ \ 1\ \ \tfrac12\ |\ 0\right]$. Then $R_3 := R_3 + 2R_2$ gives $[0\ \ 0\ \ 0\ |\ a - 2]$.
**Step:** The last row says $0 = a - 2$. It is true only for $a = 2$, and then the system has solutions. For any other $a$ the system has none.

---

:: id=parameter-systems-05 kp=parameter-systems d=3 section=parameter-systems-sec1
? **From Algebra Exercise Sheet "Matrices" #23.** (In the sheet the unknowns are $x_1, x_2, x_3$. Here they are $x, y, z$.) The system

$$\begin{cases} x + 2y + 3z = 2 \\ x - 2y + z = 2 \\ x + 2z = a \end{cases}$$

has a solution only for $a = 2$. Solve it for $a = 2$. The variable $z$ is free. Write $x$ and $y$ in terms of $z$.

**Input:** $x =$
**Answer:** 2-2z
**Input:** $y =$
**Answer:** -\frac{1}{2}z

**Solution:**
**Step:** For $a = 2$ the elimination of the previous exercise gives the rows $[1\ \ 2\ \ 3\ |\ 2]$, $\left[0\ \ 1\ \ \tfrac12\ |\ 0\right]$ and a zero row. The pivots are in columns $1$ and $2$, so $z$ is free.
**Step:** Backward phase: clear above the second pivot with $R_1 := R_1 + (-2)R_2$, which gives $[1\ \ 0\ \ 2\ |\ 2]$. The RREF is $\left[\begin{array}{ccc|c} 1 & 0 & 2 & 2 \\ 0 & 1 & \tfrac12 & 0 \\ 0 & 0 & 0 & 0 \end{array}\right]$.
**Step:** Row 1 says $x + 2z = 2$, so $x = 2 - 2z$. Row 2 says $y + \tfrac12 z = 0$, so $y = -\tfrac12 z$.
**Step:** Check with $z = 2$: $(x, y, z) = (-2, -1, 2)$. Then $-2 - 2 + 6 = 2$, $-2 + 2 + 2 = 2$ and $-2 + 4 = 2$ ✓.

---

:: id=parameter-systems-06 kp=parameter-systems d=4 section=parameter-systems-sec3
? **From Algebra Exercise Sheet "Matrices" #24.** Solve the system for every value of $a$ with $a \ne 1$. Write $x$, $y$, $z$ as expressions in $a$.

$$\begin{cases} x - y + z = a \\ x + y + 3z = a + 2 \\ 2x - 2y + (a + 1)z = a + 1 \end{cases}$$

**Input:** $x =$
**Answer:** a+3
**Input:** $y =$
**Answer:** 2
**Input:** $z =$
**Answer:** -1

**Solution:**
**Step:** We eliminate with $a$ left in and stop where we would divide by an expression in $a$. The augmented matrix is $\left[\begin{array}{ccc|c} 1 & -1 & 1 & a \\ 1 & 1 & 3 & a + 2 \\ 2 & -2 & a + 1 & a + 1 \end{array}\right]$.
**Step:** Clear column 1: $R_2 := R_2 + (-1)R_1$ gives $[0\ \ 2\ \ 2\ |\ 2]$, and $R_3 := R_3 + (-2)R_1$ gives $[0\ \ 0\ \ a - 1\ |\ 1 - a]$. The third row already has $0$ in column 2, so we need no further step there.
**Step:** The second row, scaled by $\tfrac12$, says $y + z = 1$. The third row says $(a - 1)z = -(a - 1)$.
**Step:** Since $a \ne 1$, we may divide by $a - 1$: $z = -1$. Then $y = 1 - z = 2$, and the first equation gives $x = a + y - z = a + 2 + 1 = a + 3$.
**Step:** Check in the second equation: $(a + 3) + 2 + 3(-1) = a + 2$ ✓.

---

:: id=parameter-systems-07 kp=parameter-systems d=4 section=parameter-systems-sec3
? **From Algebra Exercise Sheet "Matrices" #24.** For $a = 1$ the system

$$\begin{cases} x - y + z = a \\ x + y + 3z = a + 2 \\ 2x - 2y + (a + 1)z = a + 1 \end{cases}$$

has infinitely many solutions. Find them. The variable $z$ is free. Write $x$ and $y$ in terms of $z$.

**Input:** $x =$
**Answer:** 2-2z
**Input:** $y =$
**Answer:** 1-z

**Solution:**
**Step:** Substitute $a = 1$ into the system: $x - y + z = 1$, $x + y + 3z = 3$, $2x - 2y + 2z = 2$. Its augmented matrix is $\left[\begin{array}{ccc|c} 1 & -1 & 1 & 1 \\ 1 & 1 & 3 & 3 \\ 2 & -2 & 2 & 2 \end{array}\right]$.
**Step:** Clear column 1: $R_2 := R_2 + (-1)R_1$ gives $[0\ \ 2\ \ 2\ |\ 2]$, and $R_3 := R_3 + (-2)R_1$ gives $[0\ \ 0\ \ 0\ |\ 0]$. The third equation was twice the first, which is why the general-$a$ coefficient $a - 1$ vanished.
**Step:** Scale $R_2 := \tfrac12 R_2$ to get $[0\ \ 1\ \ 1\ |\ 1]$. Backward phase: $R_1 := R_1 + R_2$ gives $[1\ \ 0\ \ 2\ |\ 2]$. The pivots are in columns $1$ and $2$, so $z$ is free.
**Step:** Row 1 says $x + 2z = 2$, so $x = 2 - 2z$. Row 2 says $y + z = 1$, so $y = 1 - z$.
**Step:** Check with $z = 0$: $(2, 1, 0)$ gives $2 - 1 = 1$, $2 + 1 = 3$ and $4 - 2 = 2$ ✓.

---

:: id=parameter-systems-08 kp=parameter-systems d=2 section=parameter-systems-sec1
? For which value of $b$ does the system have a solution?

$$\begin{cases} x - y = 1 \\ 2x + y = 5 \\ 3x = b \end{cases}$$

**Answer:** 6

**Solution:**
**Step:** The letter $b$ is on the right, so elimination will end in a row $0 = (\text{something in } b)$, and the system is solvable when that something is $0$. The augmented matrix is $\left[\begin{array}{cc|c} 1 & -1 & 1 \\ 2 & 1 & 5 \\ 3 & 0 & b \end{array}\right]$.
**Step:** Clear column 1: $R_2 := R_2 + (-2)R_1$ gives $[0\ \ 3\ |\ 3]$, and $R_3 := R_3 + (-3)R_1$ gives $[0\ \ 3\ |\ b - 3]$. Scale $R_2 := \tfrac13 R_2$ to get $[0\ \ 1\ |\ 1]$.
**Step:** $R_3 := R_3 + (-3)R_2$ gives $[0\ \ 0\ |\ b - 6]$. The last row says $0 = b - 6$, so we need $b = 6$.
**Step:** Check: the first two equations give $x = 2$, $y = 1$, and then $3x = 6$ ✓.

---

:: id=parameter-systems-09 kp=parameter-systems d=2 section=parameter-systems-sec2
? For which value of $a$ does the system have no solution?

$$\begin{cases} x + y + 2z = 1 \\ x - y + z = 2 \\ 2x + (a^2 + 2)z = a + 2 \end{cases}$$

**Answer:** -1

**Solution:**
**Step:** After elimination the last equation is $(\text{coefficient})\cdot z = (\text{right side})$. There is no solution exactly when the coefficient is $0$ and the right side is not. Adding the first two equations gives $2x + 3z = 3$.
**Step:** So $R_3 := R_3 + (-1)R_1 + (-1)R_2$ turns the last row into $[0\ \ 0\ \ a^2 - 1\ |\ a - 1]$. The last equation is $(a - 1)(a + 1)z = a - 1$.
**Step:** The coefficient is $0$ at $a = 1$ and $a = -1$. At $a = 1$ the right side is $0$, so the equation is $0 = 0$. At $a = -1$ it is $0 \cdot z = -2$, which is false.
**Step:** So the system has no solution for $a = -1$.

---

:: id=parameter-systems-10 kp=parameter-systems d=3 section=parameter-systems-sec2
? For which value of $a$ does the system have infinitely many solutions?

$$\begin{cases} x + 2y - z = 3 \\ 2x + 3y + z = 4 \\ 3x + 5y + (a^2 - 4)z = a + 5 \end{cases}$$

**Answer:** 2

**Solution:**
**Step:** Infinitely many solutions need a free variable and a consistent system. Adding the first two equations gives $3x + 5y + 0z = 7$, so the third equation is that sum plus a change in the $z$-term and on the right.
**Step:** $R_3 := R_3 + (-1)R_1 + (-1)R_2$ gives $[0\ \ 0\ \ a^2 - 4\ |\ a - 2]$. The last equation is $(a - 2)(a + 2)z = a - 2$.
**Step:** The coefficient is $0$ at $a = 2$ and $a = -2$. At $a = 2$ the equation is $0 = 0$, so $z$ is free: infinitely many solutions. At $a = -2$ it is $0 = -4$, so there is no solution.
**Step:** For every other $a$ the solution is unique. So the answer is $a = 2$.

---

:: id=parameter-systems-11 kp=parameter-systems d=3 section=parameter-systems-sec3
? Solve the system for every $a \ne 1$. Write $x$, $y$, $z$ as expressions in $a$.

$$\begin{cases} x + y + z = 2a \\ x - y + z = 0 \\ 2x + (a + 1)z = 3a - 1 \end{cases}$$

**Input:** $x =$
**Answer:** a-1
**Input:** $y =$
**Answer:** a
**Input:** $z =$
**Answer:** 1

**Solution:**
**Step:** We eliminate with $a$ left in. The augmented matrix is $\left[\begin{array}{ccc|c} 1 & 1 & 1 & 2a \\ 1 & -1 & 1 & 0 \\ 2 & 0 & a + 1 & 3a - 1 \end{array}\right]$.
**Step:** Clear column 1: $R_2 := R_2 + (-1)R_1$ gives $[0\ \ -2\ \ 0\ |\ -2a]$, and $R_3 := R_3 + (-2)R_1$ gives $[0\ \ -2\ \ a - 1\ |\ -a - 1]$. Scale $R_2 := -\tfrac12 R_2$ to get $[0\ \ 1\ \ 0\ |\ a]$, so $y = a$.
**Step:** Clear below it: $R_3 := R_3 + 2R_2$ gives $[0\ \ 0\ \ a - 1\ |\ a - 1]$. The last equation is $(a - 1)z = a - 1$.
**Step:** Since $a \ne 1$, divide: $z = 1$. The first equation then says $x + a + 1 = 2a$, so $x = a - 1$.
**Step:** Check in the third equation: $2(a - 1) + (a + 1)(1) = 3a - 1$ ✓.

---

:: id=parameter-systems-12 kp=parameter-systems d=2 section=parameter-systems-sec1
? The system

$$\begin{cases} x - y + 2z = 1 \\ 2x + y + z = 5 \\ 3x + 3z = a \end{cases}$$

has a solution only for $a = 6$. Solve it for $a = 6$. The variable $z$ is free. Write $x$ and $y$ in terms of $z$.

**Input:** $x =$
**Answer:** 2-z
**Input:** $y =$
**Answer:** 1+z

**Solution:**
**Step:** For $a = 6$ the augmented matrix is $\left[\begin{array}{ccc|c} 1 & -1 & 2 & 1 \\ 2 & 1 & 1 & 5 \\ 3 & 0 & 3 & 6 \end{array}\right]$. The first pivot is $1$. Clear column 1: $R_2 := R_2 + (-2)R_1$ gives $[0\ \ 3\ \ -3\ |\ 3]$, and $R_3 := R_3 + (-3)R_1$ gives $[0\ \ 3\ \ -3\ |\ 3]$.
**Step:** Scale $R_2 := \tfrac13 R_2$ to get $[0\ \ 1\ \ -1\ |\ 1]$. Then $R_3 := R_3 + (-3)R_2$ gives a zero row, which is why $a = 6$ is the value that makes the system consistent. The pivots are in columns $1$ and $2$, so $z$ is free.
**Step:** Backward phase: $R_1 := R_1 + R_2$ gives $[1\ \ 0\ \ 1\ |\ 2]$. So $x = 2 - z$, and row 2 gives $y = 1 + z$.
**Step:** Check with $z = 1$: $(1, 2, 1)$ gives $1 - 2 + 2 = 1$, $2 + 2 + 1 = 5$ and $3 + 3 = 6$ ✓.
