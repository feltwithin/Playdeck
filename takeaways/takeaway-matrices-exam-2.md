## Welcome

This is the second **exam set** for the Matrices lessons. It covers **inverses**: what they are, how to compute them by row reduction, how to solve systems and matrix equations with them, and how to prove facts about them. The questions come from Dr. Tran's sheets **"Matrices"** (#14, #15, #20, #25–#27) and **"Linear Algebra"** (#18–#22, #24–#26, #74), plus the past papers, each with a full worked solution.

**How the cards work.** Try each question on paper first. Then press **Reveal answer** to see the first step of the solution. If that was enough of a hint, go back to your own work. If not, press **Next step** for one more. **Show all** opens the full solution at once.

The set has four sections: facts about inverses (2 questions), computing inverses (7), solving with inverses (5) and matrix equations and proofs (4). Each section starts with a one-card reminder of the method.

Not in this set: "Linear Algebra" #23 and #31–#32 use determinants and cofactors, which this series does not cover. The Dojo Linear Algebra course has them.

---

## Section 1: Facts About Inverses

**The method.**

- $B$ is the **inverse** of a square matrix $A$ when $AB = I$ and $BA = I$. Then we write $B = A^{-1}$. To **prove** that a matrix is the inverse, multiply and show you get $I$.
- Rules: $(A^{-1})^{-1} = A$, $(A^T)^{-1} = (A^{-1})^T$ and $(AB)^{-1} = B^{-1}A^{-1}$ (**order reversed**).
- A square matrix is invertible exactly when row reduction gives a pivot in every row and column. A row of zeros, or a row that is a combination of other rows, means **not** invertible.

---

## Matrices #14 (also Linear Algebra #18)

? Let $A$ and $B$ be invertible $n \times n$ matrices. Show that (a) $A^T$ is invertible with $(A^T)^{-1} = (A^{-1})^T$, and (b) $(AB)^{-1} = B^{-1}A^{-1}$.

**Step:** (a) Guess the inverse $(A^{-1})^T$ and multiply. Use $(XY)^T = Y^TX^T$ backwards: $A^T(A^{-1})^T = (A^{-1}A)^T = I^T = I$.

**Step:** The other order: $(A^{-1})^TA^T = (AA^{-1})^T = I^T = I$. Both products are $I$, so $(A^{-1})^T$ is the inverse of $A^T$.

**Step:** (b) Multiply $AB$ by the guess $B^{-1}A^{-1}$. Brackets can move (multiplication is associative): $(AB)(B^{-1}A^{-1}) = A(BB^{-1})A^{-1} = AIA^{-1} = AA^{-1} = I$.

**Step:** The other order: $(B^{-1}A^{-1})(AB) = B^{-1}(A^{-1}A)B = B^{-1}B = I$.

**Answer:** Both guesses give $I$ in both orders, so they are the inverses. Note the reversed order in (b), like taking off socks and shoes.

---

## Matrices #15 (also Linear Algebra #20) and Final Exam WS20/21 Q1

? True or false? (a) A $4 \times 4$ matrix with a row of zeros is invertible. (b) If $A$ is invertible, then $A^{-1}$ is invertible. (c) If $A^T$ is invertible, then $A$ is invertible. (E20) The transpose of an invertible matrix is invertible.

**Step:** (a) If row $i$ of $A$ is zero, then row $i$ of $AB$ is zero for **every** $B$ (row $i$ of $AB$ is row $i$ of $A$ times $B$). So $AB = I$ is impossible. **False.**

**Step:** (b) $AA^{-1} = I$ and $A^{-1}A = I$ also say that $A$ is the inverse of $A^{-1}$. So $(A^{-1})^{-1} = A$. **True.**

**Step:** (E20) This is Matrices #14(a): $(A^T)^{-1} = (A^{-1})^T$. **True.**

**Step:** (c) Apply (E20) to the invertible matrix $A^T$: its transpose $(A^T)^T = A$ is invertible. **True.**

**Answer:** (a) false, (b) true, (c) true; E20 Q1 true.

---

## Section 2: Computing Inverses

**The method.**

1. Write $[A \mid I]$.
2. Row-reduce until the left half is $I$. Every row operation acts on the whole row, both halves.
3. The right half is now $A^{-1}$. If a zero row appears on the left, $A$ is **not** invertible.

Shortcuts: $\begin{bmatrix} a & b \\ c & d \end{bmatrix}^{-1} = \dfrac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$; a diagonal matrix inverts entry by entry; a block-diagonal matrix inverts block by block. Always check one row of $AA^{-1} = I$.

---

## Matrices #20

? Find the inverse of $A = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 2 & 3 \\ -1 & 0 & 2 \end{bmatrix}$.

**Step:** Start from $\left[\begin{array}{ccc|ccc} 1 & 1 & 1 & 1 & 0 & 0 \\ 1 & 2 & 3 & 0 & 1 & 0 \\ -1 & 0 & 2 & 0 & 0 & 1 \end{array}\right]$.

**Step:** Column 1: $R_2 := R_2 - R_1$ gives $[0\ 1\ 2 \mid -1\ 1\ 0]$; $R_3 := R_3 + R_1$ gives $[0\ 1\ 3 \mid 1\ 0\ 1]$.

**Step:** Column 2: $R_3 := R_3 - R_2$ gives $[0\ 0\ 1 \mid 2\ {-1}\ 1]$.

**Step:** Clear above the pivots: $R_2 := R_2 - 2R_3$ gives $[0\ 1\ 0 \mid -5\ 3\ {-2}]$; $R_1 := R_1 - R_3$ gives $[1\ 1\ 0 \mid -1\ 1\ {-1}]$; then $R_1 := R_1 - R_2$ gives $[1\ 0\ 0 \mid 4\ {-2}\ 1]$.

**Step:** Check row 1 of $A$ times the columns of the answer: $(1, 1, 1) \cdot (4, -5, 2) = 1$ ✓, $(1, 1, 1) \cdot (-2, 3, -1) = 0$ ✓, $(1, 1, 1) \cdot (1, -2, 1) = 0$ ✓.

**Answer:** $A^{-1} = \begin{bmatrix} 4 & -2 & 1 \\ -5 & 3 & -2 \\ 2 & -1 & 1 \end{bmatrix}$

---

## Linear Algebra #19 (inverses)

? Find the inverses of $A_1 = \begin{bmatrix} 1 & 0 & 0 \\ 1 & 1 & 1 \\ 0 & 0 & 1 \end{bmatrix}$, $A_2 = \begin{bmatrix} 2 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 2 \end{bmatrix}$, $A_3 = \begin{bmatrix} 1 & 1 & 1 \\ 1 & 2 & 2 \\ 1 & 2 & 3 \end{bmatrix}$, $A_4 = \begin{bmatrix} 0 & 0 & 1 \\ 0 & 1 & 1 \\ 1 & 1 & 1 \end{bmatrix}$, $A_5 = \begin{bmatrix} \sqrt2 & 3\sqrt2 & 0 \\ -4\sqrt2 & \sqrt2 & 0 \\ 0 & 0 & 1 \end{bmatrix}$, $A_6 = \begin{bmatrix} \frac15 & \frac15 & -\frac25 \\ \frac15 & \frac15 & \frac1{10} \\ \frac15 & -\frac45 & \frac1{10} \end{bmatrix}$.

**Step:** $A_1$: in $[A_1 \mid I]$, the move $R_2 := R_2 - R_1 - R_3$ already gives $I$ on the left. The same move on $I$ gives $A_1^{-1} = \begin{bmatrix} 1 & 0 & 0 \\ -1 & 1 & -1 \\ 0 & 0 & 1 \end{bmatrix}$.

**Step:** $A_2$ (also LA #74): row reduction gives the pivots $2, \tfrac32, \tfrac43$, and $A_2^{-1} = \tfrac14\begin{bmatrix} 3 & 2 & 1 \\ 2 & 4 & 2 \\ 1 & 2 & 3 \end{bmatrix}$. Check: $(2, -1, 0) \cdot \tfrac14(3, 2, 1) = \tfrac14(6 - 2) = 1$ ✓.

**Step:** $A_3$: $R_3 := R_3 - R_2$, then $R_2 := R_2 - R_1$ give $\begin{bmatrix} 1 & 1 & 1 \\ 0 & 1 & 1 \\ 0 & 0 & 1 \end{bmatrix}$; clearing upwards gives $A_3^{-1} = \begin{bmatrix} 2 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 1 \end{bmatrix}$.

**Step:** $A_4$: swap $R_1 \leftrightarrow R_3$, then clear: $A_4^{-1} = \begin{bmatrix} 0 & -1 & 1 \\ -1 & 1 & 0 \\ 1 & 0 & 0 \end{bmatrix}$. Check: $(0, 0, 1) \cdot (0, -1, 1) = 1$ ✓ for entry $(1,1)$ of $A_4A_4^{-1}$.

**Step:** $A_5$ is block-diagonal: a $2 \times 2$ block and the entry $1$. For the block, $ad - bc = 2 + 24 = 26$, so its inverse is $\tfrac{1}{26}\begin{bmatrix} \sqrt2 & -3\sqrt2 \\ 4\sqrt2 & \sqrt2 \end{bmatrix}$. The $1$ stays $1$.

**Step:** $A_6$: multiply by $10$ first to clear fractions, $A_6 = \tfrac1{10}M$ with $M = \begin{bmatrix} 2 & 2 & -4 \\ 2 & 2 & 1 \\ 2 & -8 & 1 \end{bmatrix}$. Then $A_6^{-1} = 10M^{-1} = \begin{bmatrix} 1 & 3 & 1 \\ 0 & 1 & -1 \\ -2 & 2 & 0 \end{bmatrix}$. Check: row 1 of $A_6$ times column 1: $\tfrac15 + 0 + \tfrac45 = 1$ ✓.

**Answer:** The six inverses above. ($A_5^{-1} = \begin{bmatrix} \frac{\sqrt2}{26} & -\frac{3\sqrt2}{26} & 0 \\ \frac{2\sqrt2}{13} & \frac{\sqrt2}{26} & 0 \\ 0 & 0 & 1 \end{bmatrix}$.)

---

## Final Exam WS20/21 Q4(a), (b)

? Let $A = \begin{bmatrix} 2 & 1 & 2 \\ 0 & 3 & -1 \\ 4 & 1 & 1 \end{bmatrix}$. (a) Prove that $A$ is invertible. (b) Find $A^{-1}$.

**Step:** (a) Reduce. $R_3 := R_3 - 2R_1$ gives $[0\ \ {-1}\ \ {-3}]$. Then $R_3 := R_3 + \tfrac13R_2$ gives $[0\ \ 0\ \ {-\tfrac{10}{3}}]$.

**Step:** The pivots $2$, $3$ and $-\tfrac{10}{3}$ are all non-zero, so $A$ is invertible. (Their product is $\det A = -20 \ne 0$.)

**Step:** (b) Do the same moves on $[A \mid I]$. Row 3 becomes $[0\ 0\ {-\tfrac{10}{3}} \mid -2\ \ \tfrac13\ \ 1]$; times $-\tfrac{3}{10}$: $[0\ 0\ 1 \mid \tfrac35\ \ {-\tfrac1{10}}\ \ {-\tfrac{3}{10}}]$.

**Step:** $R_2 := (R_2 + R_3)/3$ gives $[0\ 1\ 0 \mid \tfrac15\ \ \tfrac{3}{10}\ \ {-\tfrac1{10}}]$.

**Step:** $R_1 := (R_1 - 2R_3 - R_2)/2$ gives $[1\ 0\ 0 \mid -\tfrac15\ \ {-\tfrac1{20}}\ \ \tfrac{7}{20}]$.

**Answer:** $A^{-1} = \begin{bmatrix} -\frac15 & -\frac1{20} & \frac7{20} \\ \frac15 & \frac3{10} & -\frac1{10} \\ \frac35 & -\frac1{10} & -\frac3{10} \end{bmatrix} = \frac{1}{20}\begin{bmatrix} -4 & -1 & 7 \\ 4 & 6 & -2 \\ 12 & -2 & -6 \end{bmatrix}$

---

## Midterm WS23/24: A Related Inverse

? Find the inverse of $A = \begin{bmatrix} -2 & 1 & 0 \\ 1 & -2 & 1 \\ 0 & 1 & -2 \end{bmatrix}$.

**Step:** Notice that $A = -A_2$, where $A_2 = \begin{bmatrix} 2 & -1 & 0 \\ -1 & 2 & -1 \\ 0 & -1 & 2 \end{bmatrix}$ is the matrix of LA #19 and LA #74.

**Step:** For a scalar, $(kA_2)^{-1} = \tfrac1k A_2^{-1}$, because $(kA_2)(\tfrac1kA_2^{-1}) = I$. With $k = -1$: $A^{-1} = -A_2^{-1}$.

**Step:** $A_2^{-1} = \tfrac14\begin{bmatrix} 3 & 2 & 1 \\ 2 & 4 & 2 \\ 1 & 2 & 3 \end{bmatrix}$, so change every sign.

**Answer:** $A^{-1} = -\dfrac14\begin{bmatrix} 3 & 2 & 1 \\ 2 & 4 & 2 \\ 1 & 2 & 3 \end{bmatrix}$

---

## Matrices #25(a)

? Find the inverse of $A = \begin{bmatrix} 2 & -1 & 0 & 0 \\ -1 & 2 & -1 & 0 \\ 0 & -1 & 2 & -1 \\ 0 & 0 & -1 & 2 \end{bmatrix}$.

**Step:** Eliminate down the diagonal. $R_2 := R_2 + \tfrac12R_1$ gives the pivot $\tfrac32$; $R_3 := R_3 + \tfrac23R_2$ gives $\tfrac43$; $R_4 := R_4 + \tfrac34R_3$ gives $\tfrac54$.

**Step:** All four pivots are non-zero, so $A$ is invertible. Their product, $2 \cdot \tfrac32 \cdot \tfrac43 \cdot \tfrac54 = 5$, explains the factor $\tfrac15$ in the answer.

**Step:** Clearing upwards on $[A \mid I]$ (the same moves on the right half) gives the answer below.

**Step:** Check: row 1 of $A$ times column 1 of the answer: $\tfrac15(2 \cdot 4 - 1 \cdot 3) = 1$ ✓; row 2 times column 1: $\tfrac15(-4 + 6 - 2) = 0$ ✓.

**Answer:** $A^{-1} = \dfrac15\begin{bmatrix} 4 & 3 & 2 & 1 \\ 3 & 6 & 4 & 2 \\ 2 & 4 & 6 & 3 \\ 1 & 2 & 3 & 4 \end{bmatrix}$

---

## Matrices #27

? Which matrices are regular (invertible)? Find the inverse where it exists. (a) $\begin{bmatrix} 1 & 2 & 3 & 4 \\ 0 & 1 & 2 & 3 \\ 0 & 0 & 1 & 2 \\ 0 & 0 & 0 & 1 \end{bmatrix}$ (b) $\operatorname{diag}(2, 4, 8, 16, 32)$ (c) $\begin{bmatrix} 1 & 1 & -1 \\ 1 & -1 & 1 \\ -1 & 1 & 0 \end{bmatrix}$ (d) $\begin{bmatrix} 1 & -1 & -3 \\ 2 & -2 & -6 \\ 2 & 1 & -3 \end{bmatrix}$ (e) $\begin{bmatrix} 1 & 2 & 4 & 8 \\ 0 & 1 & 2 & 4 \\ 0 & 0 & 1 & 2 \\ 0 & 0 & 0 & 1 \end{bmatrix}$ (f) the $4 \times 4$ matrix of ones with $0$ on the diagonal from row 2 on.

**Step:** (a) Upper triangular with $1$s on the diagonal: invertible. Clearing upwards gives $\begin{bmatrix} 1 & -2 & 1 & 0 \\ 0 & 1 & -2 & 1 \\ 0 & 0 & 1 & -2 \\ 0 & 0 & 0 & 1 \end{bmatrix}$. (e) The same way: $\begin{bmatrix} 1 & -2 & 0 & 0 \\ 0 & 1 & -2 & 0 \\ 0 & 0 & 1 & -2 \\ 0 & 0 & 0 & 1 \end{bmatrix}$.

**Step:** (b) A diagonal matrix inverts entry by entry: $\operatorname{diag}\left(\tfrac12, \tfrac14, \tfrac18, \tfrac1{16}, \tfrac1{32}\right)$.

**Step:** (c) Row reduction gives three pivots, and $[A \mid I]$ ends with $\begin{bmatrix} \frac12 & \frac12 & 0 \\ \frac12 & \frac12 & 1 \\ 0 & 1 & 1 \end{bmatrix}$. Check: $(1, 1, -1) \cdot (\tfrac12, \tfrac12, 0) = 1$ ✓.

**Step:** (d) Row 2 is $2 \times$ row 1, so $R_2 := R_2 - 2R_1$ gives a zero row. **Not regular.**

**Step:** (f) $A = \begin{bmatrix} 1 & 1 & 1 & 1 \\ 1 & 0 & 1 & 1 \\ 1 & 1 & 0 & 1 \\ 1 & 1 & 1 & 0 \end{bmatrix}$. Row reduction gives $A^{-1} = \begin{bmatrix} -2 & 1 & 1 & 1 \\ 1 & -1 & 0 & 0 \\ 1 & 0 & -1 & 0 \\ 1 & 0 & 0 & -1 \end{bmatrix}$. Check: row 2 of $A$ times column 2: $1 + 0 + 0 + 0 = 1$ ✓.

**Answer:** (d) is not regular; the others are, with the inverses above. (For general $n$, (f) has first row and column $(2 - n, 1, \dots, 1)$ and $-1$ elsewhere on the diagonal.)

---

## Linear Algebra #22

? Find the inverses of (a) $\begin{bmatrix} 0 & 0 & 0 & 1 \\ 0 & 0 & 2 & 0 \\ 0 & 3 & 0 & 0 \\ 4 & 0 & 0 & 0 \end{bmatrix}$, (b) $\begin{bmatrix} a & b & 0 & 0 \\ c & d & 0 & 0 \\ 0 & 0 & a & b \\ 0 & 0 & c & d \end{bmatrix}$ ($ad - bc \ne 0$), (c) $\begin{bmatrix} k & 0 & 0 & 0 \\ 1 & k & 0 & 0 \\ 0 & 1 & k & 0 \\ 0 & 0 & 1 & k \end{bmatrix}$ ($k \ne 0$).

**Step:** (a) This matrix sends $x_4 \mapsto$ row 1, $2x_3 \mapsto$ row 2, and so on: it reverses and scales. The inverse undoes it: $\begin{bmatrix} 0 & 0 & 0 & \frac14 \\ 0 & 0 & \frac13 & 0 \\ 0 & \frac12 & 0 & 0 \\ 1 & 0 & 0 & 0 \end{bmatrix}$. Check: row 1 times column 1 is $1 \cdot 1 = 1$ ✓.

**Step:** (b) Block-diagonal with two copies of $M = \begin{bmatrix} a & b \\ c & d \end{bmatrix}$. Invert each block: $\begin{bmatrix} M^{-1} & 0 \\ 0 & M^{-1} \end{bmatrix}$ with $M^{-1} = \tfrac{1}{ad - bc}\begin{bmatrix} d & -b \\ -c & a \end{bmatrix}$.

**Step:** (c) Forward substitution in $[A \mid I]$: divide row 1 by $k$, then remove it from row 2, and so on down. Each step down multiplies by $-\tfrac1k$.

**Answer:** (a), (b) as above; (c) $\begin{bmatrix} \frac1k & 0 & 0 & 0 \\ -\frac1{k^2} & \frac1k & 0 & 0 \\ \frac1{k^3} & -\frac1{k^2} & \frac1k & 0 \\ -\frac1{k^4} & \frac1{k^3} & -\frac1{k^2} & \frac1k \end{bmatrix}$.

---

## Section 3: Solving With Inverses

**The method.** If $A$ is invertible, then $A\mathbf{x} = \mathbf{b}$ has exactly one solution:

$$\mathbf{x} = A^{-1}\mathbf{b}.$$

Multiply both sides by $A^{-1}$ **on the left**, since $A^{-1}A = I$. If $A^{-1}$ is given, the solution is one matrix–vector product. If several systems share the same $A$, invert once and reuse it. For a triangular $A$, plain substitution is faster than inverting.

---

## Midterm WS23/24: Given Inverses

? (i) $A^{-1} = \begin{bmatrix} -1 & 2 \\ 3 & 4 \end{bmatrix}$; solve $A\mathbf{x} = \begin{bmatrix} -2 \\ \lambda \end{bmatrix}$. (ii) $A^{-1} = \begin{bmatrix} 4 & 3 \\ 2 & 1 \end{bmatrix}$; solve $A\mathbf{x} = \begin{bmatrix} -15 \\ 10 \end{bmatrix}$ and $A\mathbf{x} + \begin{bmatrix} -2 \\ 3 \end{bmatrix} = \begin{bmatrix} -4 \\ 6 \end{bmatrix}$.

**Step:** (i) $\mathbf{x} = A^{-1}\mathbf{b} = \begin{bmatrix} -1 & 2 \\ 3 & 4 \end{bmatrix}\begin{bmatrix} -2 \\ \lambda \end{bmatrix} = \begin{bmatrix} 2 + 2\lambda \\ -6 + 4\lambda \end{bmatrix}$. You never need $A$ itself.

**Step:** (ii) $\mathbf{x} = \begin{bmatrix} 4 & 3 \\ 2 & 1 \end{bmatrix}\begin{bmatrix} -15 \\ 10 \end{bmatrix} = \begin{bmatrix} -60 + 30 \\ -30 + 10 \end{bmatrix} = \begin{bmatrix} -30 \\ -20 \end{bmatrix}$.

**Step:** For the last equation, first move the constant vector: $A\mathbf{x} = \begin{bmatrix} -4 + 2 \\ 6 - 3 \end{bmatrix} = \begin{bmatrix} -2 \\ 3 \end{bmatrix}$.

**Step:** Then $\mathbf{x} = \begin{bmatrix} 4 & 3 \\ 2 & 1 \end{bmatrix}\begin{bmatrix} -2 \\ 3 \end{bmatrix} = \begin{bmatrix} 1 \\ -1 \end{bmatrix}$.

**Answer:** (i) $(2 + 2\lambda,\ -6 + 4\lambda)$; (ii) $(-30, -20)$ and $(1, -1)$.

---

## Matrices #20, Linear Algebra #19 and #74 (solving)

? Solve (M #20) $A\mathbf{x} = (1, 2, 3)^T$ with $A$ from Matrices #20; (LA #19) $A_i\mathbf{x} = (-1, 2, 7)^T$ for $A_1, \dots, A_6$; (LA #74) $A_2\mathbf{x} = (0, 1, 2)^T$.

**Step:** (M #20) $A^{-1}(1, 2, 3)$: rows $(4, -2, 1)$, $(-5, 3, -2)$, $(2, -1, 1)$ give $4 - 4 + 3 = 3$, $-5 + 6 - 6 = -5$ and $2 - 2 + 3 = 3$. So $\mathbf{x} = (3, -5, 3)$.

**Step:** (LA #19) Multiply each inverse by $\mathbf{b} = (-1, 2, 7)$: $A_1^{-1}\mathbf{b} = (-1, -4, 7)$, $A_2^{-1}\mathbf{b} = \tfrac14(8, 20, 24) = (2, 5, 6)$, $A_3^{-1}\mathbf{b} = (-4, -2, 5)$.

**Step:** $A_4^{-1}\mathbf{b} = (5, 3, -1)$, $A_5^{-1}\mathbf{b} = \left(-\tfrac{7\sqrt2}{26}, -\tfrac{\sqrt2}{13}, 7\right)$ and $A_6^{-1}\mathbf{b} = (12, -5, 6)$.

**Step:** (LA #74) $A_2^{-1}(0, 1, 2) = \tfrac14(0 + 2 + 2,\ 0 + 4 + 4,\ 0 + 2 + 6) = (1, 2, 2)$. Check: $A_2(1, 2, 2) = (2 - 2,\ -1 + 4 - 2,\ -2 + 4) = (0, 1, 2)$ ✓.

**Answer:** M #20: $(3, -5, 3)$. LA #19: as above. LA #74: $(1, 2, 2)$.

---

## Final Exam WS20/21 Q4(c) and Midterm WS23/24

? (E20) Solve $A\mathbf{x} = (1, 2, 1)^T$ with $A$ from E20 Q4. (MT23) With the same $A$, find $y$ in $A(x, y, z)^T = (1, 3, 1)^T$. (MT23) With $A = \begin{bmatrix} -2 & 1 & 0 \\ 1 & -2 & 1 \\ 0 & 1 & -2 \end{bmatrix}$, solve $A\mathbf{x} = (1, 2, 4)^T$. (In the exam the $4$ was a digit of your student ID.)

**Step:** (E20) $\mathbf{x} = A^{-1}(1, 2, 1) = \tfrac1{20}(-4 - 2 + 7,\ 4 + 12 - 2,\ 12 - 4 - 6) = \tfrac1{20}(1, 14, 2) = \left(\tfrac1{20}, \tfrac7{10}, \tfrac1{10}\right)$.

**Step:** (MT23, $y$) Look before computing: $(1, 3, 1)$ is exactly **column 2** of $A$. Since $A\mathbf{e}_2$ is column 2, the solution is $\mathbf{x} = \mathbf{e}_2 = (0, 1, 0)$, so $y = 1$.

**Step:** (MT23, $3 \times 3$) $A^{-1} = -\tfrac14\begin{bmatrix} 3 & 2 & 1 \\ 2 & 4 & 2 \\ 1 & 2 & 3 \end{bmatrix}$, so $\mathbf{x} = -\tfrac14(3 + 4 + 4,\ 2 + 8 + 8,\ 1 + 4 + 12) = -\tfrac14(11, 18, 17)$.

**Step:** Check the first equation: $-2\left(-\tfrac{11}{4}\right) + \left(-\tfrac{18}{4}\right) = \tfrac{22 - 18}{4} = 1$ ✓.

**Answer:** E20: $\left(\tfrac1{20}, \tfrac7{10}, \tfrac1{10}\right)$; MT23: $y = 1$; MT23: $\left(-\tfrac{11}{4}, -\tfrac92, -\tfrac{17}{4}\right)$.

---

## Matrices #25(b), (c)

? With $A$ from Matrices #25(a), solve $A\mathbf{x} = (3, 0, 3, 0)^T$ and $A\mathbf{x} = (10, 5, -5, -5)^T$.

**Step:** Use $A^{-1} = \tfrac15\begin{bmatrix} 4 & 3 & 2 & 1 \\ 3 & 6 & 4 & 2 \\ 2 & 4 & 6 & 3 \\ 1 & 2 & 3 & 4 \end{bmatrix}$ for both right sides.

**Step:** For $(3, 0, 3, 0)$ only columns 1 and 3 count: $\tfrac15\big(3(4, 3, 2, 1) + 3(2, 4, 6, 3)\big) = \tfrac15(18, 21, 24, 12)$.

**Step:** For $(10, 5, -5, -5)$: $\tfrac15\big(10(4, 3, 2, 1) + 5(3, 6, 4, 2) - 5(2, 4, 6, 3) - 5(1, 2, 3, 4)\big) = \tfrac15(40, 30, -5, -15) = (8, 6, -1, -3)$.

**Step:** Check the second in row 1 of $A$: $2(8) - 6 = 10$ ✓.

**Answer:** $\left(\tfrac{18}{5}, \tfrac{21}{5}, \tfrac{24}{5}, \tfrac{12}{5}\right)$ and $(8, 6, -1, -3)$.

---

## Midterm WS23/24: A Triangular System

? Let $A = \begin{bmatrix} k & 0 & 0 & 0 \\ 1 & k & 0 & 0 \\ 0 & 1 & k & 0 \\ 0 & 0 & 1 & k \end{bmatrix}$ with $k = 2$. (In the exam, $k$ was the number of letters in your first name.) Solve $A\mathbf{x} = (4, 0, 2, 0)^T$ by row reduction.

**Step:** $A$ is lower triangular, so solve from the top down (forward substitution). Row 1: $2x_1 = 4$, so $x_1 = 2$.

**Step:** Row 2: $x_1 + 2x_2 = 0$, so $x_2 = -1$.

**Step:** Row 3: $x_2 + 2x_3 = 2$, so $x_3 = \tfrac32$.

**Step:** Row 4: $x_3 + 2x_4 = 0$, so $x_4 = -\tfrac34$.

**Answer:** $\mathbf{x} = \left(2, -1, \tfrac32, -\tfrac34\right)$

---

## Section 4: Matrix Equations and Proofs

**The method.**

- To free $X$, multiply by an inverse on the **same side** as the matrix you remove: $AX = B \Rightarrow X = A^{-1}B$, but $XA = B \Rightarrow X = BA^{-1}$. Never write $\tfrac{B}{A}$.
- Move constant matrices first, as with numbers: $AX + B = C \Rightarrow AX = C - B$.
- To prove "$M$ is invertible", find a matrix $N$ with $MN = I$ (for square matrices, one side is enough). A product of invertible matrices is invertible.

---

## Matrices #26

? Let $A = \begin{bmatrix} 1 & 2 & 1 \\ 4 & 3 & 2 \\ 1 & 3 & -1 \end{bmatrix}$ and $B = \begin{bmatrix} 1 & 2 & 3 \\ 4 & 2 & 6 \\ 7 & 8 & 9 \end{bmatrix}$. (a) Find $A^{-1}$ and $B^{-1}$. (b) Find $X$ with (i) $A + X = B$ (ii) $AX = B$ (iii) $XA = B$ (iv) $AX + B = 2A$ (v) $AXB = B$ (vi) $AXB + A = B$.

**Step:** (a) Row reduction of $[A \mid I]$ and $[B \mid I]$ gives $A^{-1} = \tfrac1{12}\begin{bmatrix} -9 & 5 & 1 \\ 6 & -2 & 2 \\ 9 & -1 & -5 \end{bmatrix}$ and $B^{-1} = \tfrac16\begin{bmatrix} -5 & 1 & 1 \\ 1 & -2 & 1 \\ 3 & 1 & -1 \end{bmatrix}$. Check: $(1, 2, 1) \cdot \tfrac1{12}(-9, 6, 9) = \tfrac{12}{12} = 1$ ✓.

**Step:** (i) $X = B - A = \begin{bmatrix} 0 & 0 & 2 \\ 0 & -1 & 4 \\ 6 & 5 & 10 \end{bmatrix}$. (ii) $X = A^{-1}B = \begin{bmatrix} \frac32 & 0 & 1 \\ 1 & 2 & 2 \\ -\frac52 & -2 & -2 \end{bmatrix}$.

**Step:** (iii) $X = BA^{-1} = \begin{bmatrix} \frac52 & -\frac16 & -\frac56 \\ \frac52 & \frac56 & -\frac{11}6 \\ \frac{11}2 & \frac56 & -\frac{11}6 \end{bmatrix}$. Different from (ii): the side matters.

**Step:** (iv) $AX = 2A - B$, so $X = 2I - A^{-1}B = \begin{bmatrix} \frac12 & 0 & -1 \\ -1 & 0 & -2 \\ \frac52 & 2 & 4 \end{bmatrix}$. (v) Remove $A$ on the left and $B$ on the right: $X = A^{-1}BB^{-1} = A^{-1}$.

**Step:** (vi) $AXB = B - A$, so $X = A^{-1}(B - A)B^{-1} = A^{-1} - B^{-1} = \begin{bmatrix} \frac1{12} & \frac14 & -\frac1{12} \\ \frac13 & \frac16 & 0 \\ \frac14 & -\frac14 & -\frac14 \end{bmatrix}$.

**Answer:** As above. The formulas: (i) $B - A$, (ii) $A^{-1}B$, (iii) $BA^{-1}$, (iv) $2I - A^{-1}B$, (v) $A^{-1}$, (vi) $A^{-1} - B^{-1}$.

---

## Linear Algebra #21

? A $3 \times 3$ matrix $A$ has row 1 + row 2 = row 3. (a) Why can $A\mathbf{x} = (1, 0, 0)^T$ have no solution? (b) Which $\mathbf{b}$ might allow a solution? (c) What happens to row 3 in elimination?

**Step:** (a) Equation 3 is (row 3)$\,\cdot\,\mathbf{x}$ = (row 1)$\,\cdot\,\mathbf{x}$ + (row 2)$\,\cdot\,\mathbf{x}$. With $\mathbf{b} = (1, 0, 0)$ that says $0 = 1 + 0$. Contradiction.

**Step:** (b) By the same reason, any solvable right side must satisfy $b_3 = b_1 + b_2$. For example $(1, 0, 1)$.

**Step:** (c) $R_3 := R_3 - R_1 - R_2$ turns row 3 into a **zero row**. So there is no third pivot.

**Answer:** (a) it would need $0 = 1$; (b) only $\mathbf{b}$ with $b_3 = b_1 + b_2$; (c) row 3 becomes zero, so $A$ is not invertible.

---

## Linear Algebra #24

? Find $2 \times 2$ examples: (a) $A$, $B$ invertible but $A + B$ not; (b) $A$, $B$ not invertible but $A + B$ invertible; (c) $A$, $B$, $A + B$ all invertible. (d) If $A$, $B$, $A + B$ are invertible, show that $C = A^{-1} + B^{-1}$ is invertible with $C^{-1} = B(A + B)^{-1}A$.

**Step:** (a) $A = I$, $B = -I$: both invertible, but $A + B = 0$. (b) $A = \begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$, $B = \begin{bmatrix} 0 & 0 \\ 0 & 1 \end{bmatrix}$: each has a zero row, but $A + B = I$. (c) $A = B = I$: $A + B = 2I$.

**Step:** (d) Factor: $A^{-1}(A + B)B^{-1} = (I + A^{-1}B)B^{-1} = B^{-1} + A^{-1} = C$.

**Step:** So $C$ is a product of three invertible matrices, and its inverse is the product of their inverses in reverse order: $C^{-1} = (B^{-1})^{-1}(A + B)^{-1}(A^{-1})^{-1} = B(A + B)^{-1}A$.

**Answer:** The examples above; (d) $C = A^{-1}(A + B)B^{-1}$, so $C^{-1} = B(A + B)^{-1}A$.

---

## Linear Algebra #25 and #26

? (#25) Show that $A^2 = 0$ is possible for $A \ne 0$, but $A^TA = 0$ only for $A = 0$. (#26) The inverse of $A^2$ is $B$. Show that $A$ is invertible with $A^{-1} = AB$.

**Step:** (#25) $A = \begin{bmatrix} 0 & 1 \\ 0 & 0 \end{bmatrix} \ne 0$ has $A^2 = 0$.

**Step:** The diagonal entry $(j, j)$ of $A^TA$ is (column $j$ of $A$) $\cdot$ (column $j$ of $A$) $= |\text{column } j|^2$. If $A^TA = 0$, every column has length $0$, so every column is zero: $A = 0$.

**Step:** (#26) $B$ is the inverse of $A^2$, so $A^2B = I$. Regroup: $A(AB) = I$.

**Step:** For square matrices, one product equal to $I$ is enough. So $A$ is invertible and $A^{-1} = AB$. (Check with $A = \begin{bmatrix} 2 & 1 \\ 1 & 1 \end{bmatrix}$: $B = (A^2)^{-1} = \begin{bmatrix} 2 & -3 \\ -3 & 5 \end{bmatrix}$ and $AB = \begin{bmatrix} 1 & -1 \\ -1 & 2 \end{bmatrix} = A^{-1}$ ✓.)

**Answer:** #25: the example, and the diagonal of $A^TA$ holds the squared column lengths. #26: $A(AB) = I$, so $A^{-1} = AB$.

---

## Wrap-Up

The patterns of this set:

- **Prove an inverse:** multiply and get $I$. $(AB)^{-1} = B^{-1}A^{-1}$, $(A^T)^{-1} = (A^{-1})^T$, $(kA)^{-1} = \tfrac1kA^{-1}$.
- **Not invertible:** a zero row, or a row that is a combination of others (it becomes a zero row in elimination).
- **Compute:** $[A \mid I] \to [I \mid A^{-1}]$. Shortcuts: $2 \times 2$ formula, diagonal, block-diagonal, triangular. Check one row of $AA^{-1}$.
- **Solve:** $\mathbf{x} = A^{-1}\mathbf{b}$. Look first: a right side equal to a column of $A$ gives a unit vector.
- **Matrix equations:** cancel on the same side; $AX = B \Rightarrow X = A^{-1}B$, $XA = B \Rightarrow X = BA^{-1}$.
- **Proofs:** factor the expression into invertible pieces, then reverse the order to invert.

This is the last exam set of the series. Good luck in the exam!
