:: id=linear-combinations-01 kp=linear-combination d=1 section=linear-combination-sec1
? Find $l$ if $5\mathbf{a}_1 + l\,\mathbf{a}_2 = \mathbf{b}$, where

$$\mathbf{a}_1 = \begin{pmatrix} 2 \\ -1 \\ 0 \\ 3 \end{pmatrix}, \quad \mathbf{a}_2 = \begin{pmatrix} 0 \\ 4 \\ -3 \\ 1 \end{pmatrix}, \quad \mathbf{b} = \begin{pmatrix} 10 \\ 3 \\ -6 \\ 17 \end{pmatrix}.$$

**Answer:** 2

**Solution:**
**Step:** A linear combination is a sum of scaled vectors, and two vectors are equal exactly when all their components are equal. So we isolate the term with the unknown, $l\,\mathbf{a}_2 = \mathbf{b} - 5\mathbf{a}_1$, and then compare components.
**Step:** Compute $5\mathbf{a}_1 = (10, -5, 0, 15)$, so $\mathbf{b} - 5\mathbf{a}_1 = (10 - 10,\ 3 + 5,\ -6 - 0,\ 17 - 15) = (0, 8, -6, 2)$.
**Step:** Now $l\,\mathbf{a}_2 = (0, 4l, -3l, l)$ must equal $(0, 8, -6, 2)$. The second component gives $4l = 8$, the third $-3l = -6$ and the fourth $l = 2$. All of them say $l = 2$, and the first component $0 = 0$ agrees.

---

:: id=linear-combinations-02 kp=linear-combination d=1 section=linear-combination-sec1
? Find $q$ if $3\mathbf{a}_1 + q\,\mathbf{a}_2 = \mathbf{b}$, where $\mathbf{a}_1 = \begin{pmatrix} 1 \\ -3 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} -5 \\ 2 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} 13 \\ -13 \end{pmatrix}$.

**Answer:** -2

**Solution:**
**Step:** The vector equation holds when it holds in every component. We isolate the unknown term by subtracting the known part: $q\,\mathbf{a}_2 = \mathbf{b} - 3\mathbf{a}_1$.
**Step:** Compute $3\mathbf{a}_1 = (3, -9)$, so $\mathbf{b} - 3\mathbf{a}_1 = (13 - 3,\ -13 + 9) = (10, -4)$.
**Step:** Then $q\,\mathbf{a}_2 = (-5q, 2q)$ must equal $(10, -4)$. The first component gives $-5q = 10$, so $q = -2$. The second gives $2q = -4$, which also says $q = -2$, so the answer is consistent.

---

:: id=linear-combinations-03 kp=linear-combination d=2 section=linear-combination-sec1
? Find $s$ if $2\mathbf{a}_1 + s\,\mathbf{a}_2 = \mathbf{b}$, where

$$\mathbf{a}_1 = \begin{pmatrix} 1 \\ -3 \\ 2 \end{pmatrix}, \quad \mathbf{a}_2 = \begin{pmatrix} 4 \\ 6 \\ -2 \end{pmatrix}, \quad \mathbf{b} = \begin{pmatrix} 0 \\ -9 \\ 5 \end{pmatrix}.$$

**Answer:** -\frac{1}{2}

**Solution:**
**Step:** To find one unknown coefficient, isolate its term and compare components. Subtracting $2\mathbf{a}_1$ from both sides gives $s\,\mathbf{a}_2 = \mathbf{b} - 2\mathbf{a}_1$.
**Step:** Since $2\mathbf{a}_1 = (2, -6, 4)$, we get $\mathbf{b} - 2\mathbf{a}_1 = (0 - 2,\ -9 + 6,\ 5 - 4) = (-2, -3, 1)$.
**Step:** The equation $s(4, 6, -2) = (-2, -3, 1)$ says $4s = -2$, $6s = -3$ and $-2s = 1$. Every one of them gives $s = -\tfrac12$, so the answer need not be a whole number.

---

:: id=linear-combinations-04 kp=linear-combination d=3 section=linear-combination-sec1
? Find $k$ if $2\mathbf{a}_1 + k\,\mathbf{a}_2 = \mathbf{b}$, where

$$\mathbf{a}_1 = \begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix}, \quad \mathbf{a}_2 = \begin{pmatrix} 2 \\ -1 \\ 0 \end{pmatrix}, \quad \mathbf{b} = \begin{pmatrix} 4 \\ 3 \\ 5 \end{pmatrix}.$$

1. $k = 1$
2. $k = -1$
3. $k = 2$
4. $k = \tfrac12$
5. No value of $k$ works

**Correct:** 5

**Solution:**
**Step:** One unknown coefficient is found by isolating its term: $k\,\mathbf{a}_2 = \mathbf{b} - 2\mathbf{a}_1 = (4, 3, 5) - (2, 4, 6) = (2, -1, -1)$. A solution exists only if all three components give the same $k$.
**Step:** Compare with $k\,\mathbf{a}_2 = (2k, -k, 0)$. The first component gives $2k = 2$, so $k = 1$. The second gives $-k = -1$, so $k = 1$ again.
**Step:** The third component gives $0 = -1$, which is false for every $k$, because $\mathbf{a}_2$ has third entry $0$ and so $k\,\mathbf{a}_2$ always does. This is the trap: checking only the first rows would lead to $k = 1$ (option 1).
**Step:** So no $k$ works, and the answer is option 5. In general, if the components disagree, the vector $\mathbf{b} - 2\mathbf{a}_1$ is not parallel to $\mathbf{a}_2$.

---

:: id=linear-combinations-05 kp=linear-combination d=1 section=linear-combination-sec2
? Find the value of $x_1 + x_2$ given that $3\mathbf{a} - 4\mathbf{x} = \mathbf{b}$, where

$$\mathbf{a} = \begin{pmatrix} 2 \\ -1 \\ 5 \\ 0 \end{pmatrix}, \quad \mathbf{x} = \begin{pmatrix} x_1 \\ x_2 \\ x_3 \\ x_4 \end{pmatrix}, \quad \mathbf{b} = \begin{pmatrix} 2 \\ -11 \\ 27 \\ -16 \end{pmatrix}.$$

**Answer:** 3

**Solution:**
**Step:** Vector equations can be rearranged like equations with numbers, using only addition, subtraction and scaling. To isolate $\mathbf{x}$, add $4\mathbf{x}$ and subtract $\mathbf{b}$ on both sides: $4\mathbf{x} = 3\mathbf{a} - \mathbf{b}$, so $\mathbf{x} = \tfrac14(3\mathbf{a} - \mathbf{b})$.
**Step:** Compute $3\mathbf{a} = (6, -3, 15, 0)$, so $3\mathbf{a} - \mathbf{b} = (6 - 2,\ -3 + 11,\ 15 - 27,\ 0 + 16) = (4, 8, -12, 16)$.
**Step:** Divide every component by $4$: $\mathbf{x} = (1, 2, -3, 4)$.
**Step:** The question asks only for $x_1 + x_2 = 1 + 2 = 3$. As a check, $3\mathbf{a} - 4\mathbf{x} = (6, -3, 15, 0) - (4, 8, -12, 16) = (2, -11, 27, -16) = \mathbf{b}$ ✓.

---

:: id=linear-combinations-06 kp=linear-combination d=2 section=linear-combination-sec2
? Find $\mathbf{x}$ if $5\mathbf{a} + 4\mathbf{x} = \mathbf{b}$, where $\mathbf{a} = \begin{pmatrix} 2 \\ -1 \\ 3 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} -2 \\ 3 \\ 19 \end{pmatrix}$.

**Answer:** \begin{pmatrix} -3 \\ 2 \\ 1 \end{pmatrix}

**Solution:**
**Step:** We isolate $\mathbf{x}$ the way we would isolate $x$ in $5a + 4x = b$: subtract $5\mathbf{a}$ from both sides, then divide by $4$. This gives $\mathbf{x} = \tfrac14(\mathbf{b} - 5\mathbf{a})$.
**Step:** Scale first: $5\mathbf{a} = (10, -5, 15)$. Then subtract component by component: $\mathbf{b} - 5\mathbf{a} = (-2 - 10,\ 3 + 5,\ 19 - 15) = (-12, 8, 4)$.
**Step:** Divide every component by $4$: $\mathbf{x} = (-3, 2, 1)$.
**Step:** Check by substituting back: $5\mathbf{a} + 4\mathbf{x} = (10, -5, 15) + (-12, 8, 4) = (-2, 3, 19) = \mathbf{b}$ ✓.

---

:: id=linear-combinations-07 kp=linear-combination d=4 section=linear-combination-sec2
? Find $\mathbf{x}$ if $4\mathbf{a} + 6\mathbf{x} = \mathbf{b}$, where $\mathbf{a} = \begin{pmatrix} 1 \\ 2 \\ -3 \\ 5 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} 4 \\ -5 \\ 0 \\ 7 \end{pmatrix}$.

**Answer:** \begin{pmatrix} 0 \\ -\frac{13}{6} \\ 2 \\ -\frac{13}{6} \end{pmatrix}

**Solution:**
**Step:** Treat the vector equation like $4a + 6x = b$ with numbers: subtract $4\mathbf{a}$ from both sides and divide by $6$, so $\mathbf{x} = \tfrac16(\mathbf{b} - 4\mathbf{a})$. The answer is allowed to contain fractions.
**Step:** Compute $4\mathbf{a} = (4, 8, -12, 20)$, then $\mathbf{b} - 4\mathbf{a} = (4 - 4,\ -5 - 8,\ 0 + 12,\ 7 - 20) = (0, -13, 12, -13)$.
**Step:** Divide each component by $6$: $\mathbf{x} = \left(0, -\tfrac{13}{6}, 2, -\tfrac{13}{6}\right)$. Do not simplify $-\tfrac{13}{6}$ further: $13$ and $6$ have no common factor.
**Step:** Check the second component: $4(2) + 6\left(-\tfrac{13}{6}\right) = 8 - 13 = -5$ ✓, matching $b_2$. The first component works because $4 + 0 = 4$.

---

:: id=linear-combinations-08 kp=linear-combination d=2 section=linear-combination-sec3
? Let $\mathbf{c}_1 = \begin{pmatrix} 3 \\ 1 \\ -2 \end{pmatrix}$, $\mathbf{c}_2 = \begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}$ and $\mathbf{d} = \begin{pmatrix} 3 \\ 2 \\ -7 \end{pmatrix}$. If $x_1\mathbf{c}_1 + x_2\mathbf{c}_2 = \mathbf{d}$, find $x_1 + x_2$.

**Answer:** -1

**Solution:**
**Step:** The vector equation holds component by component, so it is the system $3x_1 + x_2 = 3$, then $x_1 = 2$, then $-2x_1 + x_2 = -7$. Three equations, two unknowns.
**Step:** The second equation already says $x_1 = 2$. Put that in the first: $6 + x_2 = 3$, so $x_2 = -3$.
**Step:** The third equation must also hold, because there are more equations than unknowns: $-2(2) + (-3) = -7$ ✓. So the solution is $x_1 = 2$ and $x_2 = -3$, and $x_1 + x_2 = -1$.

---

:: id=linear-combinations-09 kp=linear-combination d=3 section=linear-combination-sec3
? Let $\mathbf{c}_1 = \begin{pmatrix} 1 \\ 2 \\ 1 \end{pmatrix}$, $\mathbf{c}_2 = \begin{pmatrix} 2 \\ -1 \\ 3 \end{pmatrix}$ and $\mathbf{d} = \begin{pmatrix} 5 \\ 0 \\ 6 \end{pmatrix}$. If $x_1\mathbf{c}_1 + x_2\mathbf{c}_2 = \mathbf{d}$, what is $x_1 + x_2$?

1. $3$
2. $1$
3. $-1$
4. $5$
5. No solution

**Correct:** 5

**Solution:**
**Step:** Comparing components gives $x_1 + 2x_2 = 5$, then $2x_1 - x_2 = 0$, then $x_1 + 3x_2 = 6$. A vector equation with more equations than unknowns has a solution only if all the equations are consistent.
**Step:** From the second equation, $x_2 = 2x_1$. Substituting into the first gives $x_1 + 4x_1 = 5$, so $x_1 = 1$ and $x_2 = 2$. Using only these two equations, $x_1 + x_2 = 3$ (option 1), which is the trap.
**Step:** Now test the third equation: $x_1 + 3x_2 = 1 + 6 = 7$, but the right side is $6$. The equations contradict each other, so there are no such $x_1, x_2$.
**Step:** So $\mathbf{d}$ is not a linear combination of $\mathbf{c}_1$ and $\mathbf{c}_2$, and the answer is option 5.

---

:: id=linear-combinations-10 kp=linear-combination d=3 section=linear-combination-sec3
? Let $\mathbf{c}_1 = \begin{pmatrix} 1 \\ -2 \\ 0 \\ 3 \end{pmatrix}$, $\mathbf{c}_2 = \begin{pmatrix} 2 \\ 1 \\ -1 \\ 0 \end{pmatrix}$ and $\mathbf{d} = \begin{pmatrix} 4 \\ 7 \\ -3 \\ -6 \end{pmatrix}$. If $x_1\mathbf{c}_1 + x_2\mathbf{c}_2 = \mathbf{d}$, find $x_1 + x_2$.

**Answer:** 1

**Solution:**
**Step:** The components give four equations in two unknowns: $x_1 + 2x_2 = 4$, then $-2x_1 + x_2 = 7$, then $-x_2 = -3$, then $3x_1 = -6$. The last two are the easiest, because each has one unknown.
**Step:** The third equation gives $x_2 = 3$, and the fourth gives $x_1 = -2$.
**Step:** The other two equations must agree. The first: $-2 + 2(3) = 4$ ✓. The second: $-2(-2) + 3 = 7$ ✓. All four equations hold, so the solution is genuine.
**Step:** Therefore $x_1 + x_2 = -2 + 3 = 1$. In vector form, $-2\mathbf{c}_1 + 3\mathbf{c}_2 = \mathbf{d}$.

---

:: id=linear-combinations-11 kp=linear-combination d=3 section=linear-combination-sec4
? Let $\mathbf{a}_1 = \begin{pmatrix} 1 \\ 2 \\ 0 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 0 \\ 1 \\ 1 \end{pmatrix}$, $\mathbf{a}_3 = \begin{pmatrix} 1 \\ 0 \\ -1 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} 4 \\ 4 \\ -3 \end{pmatrix}$. If $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + x_3\mathbf{a}_3 = \mathbf{b}$, find $x_1 + x_2 + x_3$.

**Answer:** 2

**Solution:**
**Step:** With three unknown coefficients we write the system component by component, or equivalently the augmented matrix whose columns are $\mathbf{a}_1, \mathbf{a}_2, \mathbf{a}_3$ and $\mathbf{b}$:
$$\left[\begin{array}{ccc|c} 1 & 0 & 1 & 4 \\ 2 & 1 & 0 & 4 \\ 0 & 1 & -1 & -3 \end{array}\right]$$
**Step:** Clear the entry below the first pivot with $R_2 := R_2 - 2R_1$, which gives the row $[0\ \ 1\ \ -2 \mid -4]$. Then clear below the second pivot with $R_3 := R_3 - R_2$, which gives $[0\ \ 0\ \ 1 \mid 1]$.
**Step:** Back-substitute. The last row says $x_3 = 1$. The second row says $x_2 - 2x_3 = -4$, so $x_2 = -4 + 2 = -2$. The first row says $x_1 + x_3 = 4$, so $x_1 = 3$.
**Step:** So $x_1 + x_2 + x_3 = 3 - 2 + 1 = 2$. Check in the third original equation: $x_2 - x_3 = -2 - 1 = -3$ ✓.

---

:: id=linear-combinations-12 kp=linear-combination d=4 section=linear-combination-sec4
? Let $\mathbf{a}_1 = \begin{pmatrix} 1 \\ 1 \\ 0 \\ 2 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 0 \\ 1 \\ 1 \\ -1 \end{pmatrix}$, $\mathbf{a}_3 = \begin{pmatrix} 2 \\ 0 \\ 1 \\ 1 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} 7 \\ -1 \\ 1 \\ 7 \end{pmatrix}$. If $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + x_3\mathbf{a}_3 = \mathbf{b}$, find $x_1 + x_2 + x_3$.

**Answer:** 2

**Solution:**
**Step:** Comparing components gives four equations in three unknowns: $x_1 + 2x_3 = 7$, then $x_1 + x_2 = -1$, then $x_2 + x_3 = 1$, then $2x_1 - x_2 + x_3 = 7$. With more equations than unknowns we must check that the extra one holds.
**Step:** Subtract the first equation from the second: $x_2 - 2x_3 = -8$. Subtract this from the third equation $x_2 + x_3 = 1$: $3x_3 = 9$, so $x_3 = 3$.
**Step:** Then $x_2 = 1 - 3 = -2$ from the third equation, and $x_1 = 7 - 2(3) = 1$ from the first.
**Step:** Test the fourth equation: $2(1) - (-2) + 3 = 7$ ✓. The system is consistent, so $x_1 + x_2 + x_3 = 1 - 2 + 3 = 2$. In vector form, $\mathbf{a}_1 - 2\mathbf{a}_2 + 3\mathbf{a}_3 = \mathbf{b}$.

---

:: id=linear-combinations-13 kp=linear-combination d=3 section=linear-combination-sec4
? Let $\mathbf{a}_1 = \begin{pmatrix} 1 \\ 0 \\ 1 \end{pmatrix}$, $\mathbf{a}_2 = \begin{pmatrix} 1 \\ 1 \\ 0 \end{pmatrix}$, $\mathbf{a}_3 = \begin{pmatrix} 2 \\ 1 \\ 1 \end{pmatrix}$ and $\mathbf{b} = \begin{pmatrix} 3 \\ 1 \\ 1 \end{pmatrix}$. If $x_1\mathbf{a}_1 + x_2\mathbf{a}_2 + x_3\mathbf{a}_3 = \mathbf{b}$, what is $x_1 + x_2 + x_3$?

1. $2$
2. $3$
3. $0$
4. $4$
5. No solution

**Correct:** 5

**Solution:**
**Step:** The augmented matrix has the vectors as columns and $\mathbf{b}$ as the last column. Row-reducing it tells us whether a solution exists: a row $[0\ 0\ 0 \mid c]$ with $c \ne 0$ means none does.
$$\left[\begin{array}{ccc|c} 1 & 1 & 2 & 3 \\ 0 & 1 & 1 & 1 \\ 1 & 0 & 1 & 1 \end{array}\right]$$
**Step:** Clear below the first pivot with $R_3 := R_3 - R_1$: row 3 becomes $[0\ \ -1\ \ -1 \mid -2]$. Then use $R_3 := R_3 + R_2$: row 3 becomes $[0\ \ 0\ \ 0 \mid -1]$.
**Step:** That row says $0 = -1$, which is impossible, so the system has no solution. The reason is visible from the vectors: $\mathbf{a}_3 = \mathbf{a}_1 + \mathbf{a}_2$, so the third vector adds nothing, and every combination has the form $(p + q,\ q,\ p)$ whose first entry equals the second plus the third. But $\mathbf{b}$ has $3 \ne 1 + 1$.
**Step:** So $\mathbf{b}$ is not a linear combination of the three vectors, and the answer is option 5.
