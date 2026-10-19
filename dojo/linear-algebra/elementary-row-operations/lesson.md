---
topic: elementary-row-operations
title: Elementary row operations
order: 130
kps:
  - key: apply-row-operation
    title: "Applying an elementary row operation to a matrix or an augmented matrix"
    prerequisites: [augmented-matrices/augmented-matrix]
  - key: choose-row-operation
    title: "Finding the row operation that turns one matrix into another, or makes an entry zero"
    prerequisites: [apply-row-operation]
---

# Lesson: full
:: id=elementary-row-operations-lesson minutes=24 title="Elementary row operations"

## Three moves that keep the solutions
:: role=tutorial kp=apply-row-operation

To solve a system we want to make its augmented matrix simpler, step by step, without changing the answer. The moves that are allowed are called **elementary row operations**. After one of them, the new matrix describes a system with **exactly the same solutions** as the old one.

There are three kinds. Here $R_i$ means row $i$.

- **Swap two rows:** $R_i \leftrightarrow R_j$. The equations are the same, only listed in another order.
- **Scale a row:** $R_i := kR_i$ with $k \neq 0$. Every entry of row $i$ is multiplied by $k$. This is the same as multiplying both sides of one equation by $k$.
- **Add a multiple of one row to another:** $R_j := R_j + kR_i$ with $j \neq i$. Every entry of row $j$ gets $k$ times the matching entry of row $i$ added to it. Row $i$ itself does not change.

The symbol $:=$ reads "becomes": $R_2 := R_2 + (-4)R_1$ means "the new row 2 is the old row 2 plus $-4$ times row 1". The multiplier $k$ must not be $0$ in the scaling move, because multiplying an equation by $0$ throws its information away.

Work one entry at a time: new entry $=$ old entry of row $j$ $+\ k \cdot$ entry of row $i$ in the **same column**.

---

## Example: adding a multiple of a row
:: role=example kp=apply-row-operation id=apply-row-operation-sec1

What matrix results from the row operation $R_2 := R_2 + (-3)R_1$ on

$$A = \begin{bmatrix} 2 & 1 & -3 \\ 6 & 4 & 1 \\ -4 & 5 & 7 \end{bmatrix}?$$

**Step 1: read the operation.** It is the third kind: add a multiple of one row to another. Row 2 is the row that changes, and row 1 is only used. Each entry of row 2 becomes (old entry) $+ (-3) \cdot$ (entry above it in row 1).

**Step 2: work column by column.**

- Column 1: $6 + (-3)(2) = 0$.
- Column 2: $4 + (-3)(1) = 1$.
- Column 3: $1 + (-3)(-3) = 1 + 9 = 10$.

**Step 3: copy the rows that did not change.** Rows 1 and 3 stay as they were. Notice that row 1 was only read, never changed.

$$\begin{bmatrix} 2 & 1 & -3 \\ 0 & 1 & 10 \\ -4 & 5 & 7 \end{bmatrix}$$

The multiplier $-3$ was chosen to make the first entry of row 2 equal to $0$, which is what these moves are mostly used for.

---

:: role=check kp=apply-row-operation id=apply-row-operation-lesson-check-1a
? What matrix results from $R_3 := R_3 + (-4)R_1$ on

$$M = \begin{bmatrix} 1 & -2 & 5 \\ 3 & 0 & -1 \\ 4 & 6 & 2 \end{bmatrix}?$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 1 & -2 & 5 \\ 3 & 0 & -1 \\ 0 & 14 & -18 \end{pmatrix}

**Solution:**
**Step:** The operation $R_j := R_j + kR_i$ changes only row $j$. Here row 3 is replaced by row 3 plus $-4$ times row 1, and rows 1 and 2 stay the same.
**Step:** Column by column: $4 + (-4)(1) = 0$, then $6 + (-4)(-2) = 6 + 8 = 14$, then $2 + (-4)(5) = 2 - 20 = -18$. So the new row 3 is $[0\ \ 14\ \ -18]$.

---

:: role=check kp=apply-row-operation id=apply-row-operation-lesson-check-1b
? What matrix results from $R_1 := \dfrac14 R_1$ on

$$M = \begin{bmatrix} 4 & 8 & -12 \\ 3 & -1 & 5 \end{bmatrix}?$$

Enter a $2 \times 3$ matrix.

**Answer:** \begin{pmatrix} 1 & 2 & -3 \\ 3 & -1 & 5 \end{pmatrix}

**Solution:**
**Step:** The operation $R_i := kR_i$ multiplies every entry of row $i$ by $k$ and leaves the other rows alone. Here $k = \tfrac14$ and the row is row 1.
**Step:** Multiply each entry of row 1: $\tfrac14 \cdot 4 = 1$, $\tfrac14 \cdot 8 = 2$ and $\tfrac14 \cdot (-12) = -3$. Row 2 is unchanged.

---

## Row operations on an augmented matrix
:: role=tutorial kp=apply-row-operation

An augmented matrix is an ordinary matrix with one extra column, the right-hand sides. The bar is only a reminder, and **a row operation acts on the whole row, including the entry after the bar**. That is what keeps the system's solutions unchanged: multiplying an equation by $k$ means multiplying both of its sides.

So $R_2 := 2R_2$ on $\left[\begin{array}{cc|c} 1 & 3 & 4 \\ 5 & -1 & 2 \end{array}\right]$ gives $\left[\begin{array}{cc|c} 1 & 3 & 4 \\ 10 & -2 & 4 \end{array}\right]$: the $2$ after the bar is doubled too. The most common slip is to leave the last column untouched.

Swapping rows is used to put a convenient number, such as a nonzero entry or a $1$, in a position where the next step needs it.

---

## Example: swapping rows of an augmented matrix
:: role=example kp=apply-row-operation id=apply-row-operation-sec2

What augmented matrix results from $R_1 \leftrightarrow R_3$ on

$$\left[\begin{array}{ccc|c} 0 & 2 & 5 & 3 \\ 4 & 1 & -2 & 7 \\ 1 & 0 & 6 & -1 \end{array}\right]?$$

**Step 1: read the operation.** $R_1 \leftrightarrow R_3$ is a swap. Row 1 and row 3 exchange places, completely, including the entry after the bar. Row 2 is not touched.

**Step 2: move the rows.** The old row 3, $[1\ \ 0\ \ 6\ |\ -1]$, becomes the new row 1. The old row 1, $[0\ \ 2\ \ 5\ |\ 3]$, becomes the new row 3.

$$\left[\begin{array}{ccc|c} 1 & 0 & 6 & -1 \\ 4 & 1 & -2 & 7 \\ 0 & 2 & 5 & 3 \end{array}\right]$$

**Step 3: see why we might do it.** The top-left entry went from $0$ to $1$, a number we can use to clear the entries below it. That is the usual reason for a swap.

---

:: role=check kp=apply-row-operation id=apply-row-operation-lesson-check-2a
? What augmented matrix results from $R_2 := R_2 + (-2)R_1$ on

$$\left[\begin{array}{cc|c} 2 & -1 & 3 \\ 4 & 5 & -2 \\ 1 & 1 & 0 \end{array}\right]?$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 2 & -1 & 3 \\ 0 & 7 & -8 \\ 1 & 1 & 0 \end{pmatrix}

**Solution:**
**Step:** Row 2 gets $-2$ times row 1 added to it, entry by entry, **including the entry after the bar**. Rows 1 and 3 stay as they are.
**Step:** $4 + (-2)(2) = 0$, then $5 + (-2)(-1) = 7$, then $-2 + (-2)(3) = -8$. The new row 2 is $[0\ \ 7\ |\ -8]$.

---

:: role=check kp=apply-row-operation id=apply-row-operation-lesson-check-2b
? What augmented matrix results from $R_3 := \dfrac14 R_3$ on

$$\left[\begin{array}{ccc|c} 1 & 0 & 2 & 5 \\ 0 & 1 & -3 & 2 \\ 0 & 0 & 4 & -8 \end{array}\right]?$$

Enter a $3 \times 4$ matrix.

**Answer:** \begin{pmatrix} 1 & 0 & 2 & 5 \\ 0 & 1 & -3 & 2 \\ 0 & 0 & 1 & -2 \end{pmatrix}

**Solution:**
**Step:** Scaling multiplies every entry of row 3 by $\tfrac14$, and that includes the $-8$ after the bar: $\tfrac14 \cdot 0 = 0$, $\tfrac14 \cdot 0 = 0$, $\tfrac14 \cdot 4 = 1$ and $\tfrac14 \cdot (-8) = -2$.
**Step:** Rows 1 and 2 are unchanged. The new third equation reads $z = -2$, the same equation as $4z = -8$, only simpler.

---

## Which operation was used?
:: role=tutorial kp=choose-row-operation

Often we are told the result and must name the operation. Compare the two matrices row by row.

- **Only one row differs.** Then the operation changed that row (scaling, or adding a multiple of another row).
- **Two rows have traded places.** That is a swap of those two rows.
- **The changed row is a multiple of the old one** (every entry multiplied by the same number): a scaling, $R_i := kR_i$.
- **Otherwise** the new row is the old row plus a multiple of another row: $R_j := R_j + kR_i$. Pick a column where the numbers make $k$ easy to see, solve (new entry) $=$ (old entry) $+\ k \cdot$ (entry of row $i$), then confirm the other columns.

---

## Example: from one matrix to another
:: role=example kp=choose-row-operation id=choose-row-operation-sec3

Which elementary row operation transforms $A$ into $B$?

$$A = \begin{bmatrix} 3 & 1 & -2 \\ 5 & 4 & 0 \\ 1 & -1 & 2 \end{bmatrix}, \qquad B = \begin{bmatrix} 3 & 1 & -2 \\ 5 & 4 & 0 \\ 7 & 1 & -2 \end{bmatrix}$$

**Step 1: find the row that changed.** Rows 1 and 2 are identical in $A$ and $B$. Only row 3 changed, from $[1\ \ -1\ \ 2]$ to $[7\ \ 1\ \ -2]$.

**Step 2: rule out the other kinds.** It is not a swap, since $[7\ \ 1\ \ -2]$ is not one of the old rows. It is not a scaling either: $7 \div 1 = 7$ but $1 \div (-1) = -1$, so the entries were not multiplied by one number.

**Step 3: find the multiple.** So row 3 had a multiple of another row added to it. Try row 1, which is $[3\ \ 1\ \ -2]$. In column 1 the entry went from $1$ to $7$, so $1 + k \cdot 3 = 7$, which gives $k = 2$.

**Step 4: confirm the other columns.** Column 2: $-1 + 2 \cdot 1 = 1$ ✓. Column 3: $2 + 2 \cdot (-2) = -2$ ✓. The operation is

$$R_3 := R_3 + 2R_1.$$

---

:: role=check kp=choose-row-operation id=choose-row-operation-lesson-check-3a
? Which operation transforms $X$ into $Y$?

$$X = \begin{bmatrix} 1 & 4 & -2 \\ 0 & 3 & 5 \\ 2 & -1 & 6 \end{bmatrix}, \qquad Y = \begin{bmatrix} 1 & 4 & -2 \\ 0 & 3 & 5 \\ 0 & -9 & 10 \end{bmatrix}$$

1. $R_3 := R_3 + 2R_1$
2. $R_3 := R_3 + (-2)R_1$
3. $R_3 := (-2)R_3$
4. $R_1 \leftrightarrow R_3$
5. $R_2 := R_2 + (-2)R_1$

**Correct:** 2

**Solution:**
**Step:** Only row 3 changed, from $[2\ \ -1\ \ 6]$ to $[0\ \ -9\ \ 10]$, so the operation is not a swap and is not about rows 1 or 2. The new row 3 is not a multiple of the old one ($0 \div 2 = 0$ but $-9 \div (-1) = 9$), so it is an addition of a multiple of another row.
**Step:** Column 1: $2 + k \cdot 1 = 0$ gives $k = -2$. Check the other columns with row 1: $-1 + (-2)(4) = -9$ ✓ and $6 + (-2)(-2) = 10$ ✓. So $R_3 := R_3 + (-2)R_1$. Option 1 has the wrong sign for $k$.

---

:: role=check kp=choose-row-operation id=choose-row-operation-lesson-check-3b
? Which operation transforms $X$ into $Y$?

$$X = \begin{bmatrix} 4 & 0 & 1 \\ 2 & 7 & 3 \\ 5 & -1 & 6 \end{bmatrix}, \qquad Y = \begin{bmatrix} 2 & 7 & 3 \\ 4 & 0 & 1 \\ 5 & -1 & 6 \end{bmatrix}$$

1. $R_1 \leftrightarrow R_3$
2. $R_1 := R_1 + R_2$
3. $R_2 := \dfrac12 R_2$
4. $R_1 \leftrightarrow R_2$
5. $R_2 := R_2 + (-2)R_1$

**Correct:** 4

**Solution:**
**Step:** Row 3 is the same in both matrices. The old row 1 $[4\ \ 0\ \ 1]$ now appears as row 2, and the old row 2 $[2\ \ 7\ \ 3]$ appears as row 1. Two rows have traded places without changing, which is exactly a swap of rows 1 and 2.
**Step:** No addition or scaling is needed, since every entry of every row is unchanged. So the operation is $R_1 \leftrightarrow R_2$.

---

## Making an entry zero
:: role=tutorial kp=choose-row-operation

Row operations are mostly used to create zeros. To make the entry in row $j$, column $c$ equal to $0$, add a multiple of another row $i$ to row $j$, choosing $k$ so that the entries in column $c$ cancel:

$$a_{jc} + k\,a_{ic} = 0 \quad\Longrightarrow\quad k = -\frac{a_{jc}}{a_{ic}}.$$

Here $a_{jc}$ is the entry to be cleared and $a_{ic}$ is the entry of row $i$ in the same column, the one we cancel it with. It must not be $0$.

The other two kinds can not do this job. Scaling cannot, since $k = 0$ is not allowed and no other $k$ turns a nonzero number into $0$. A swap can, only if a row that already has a $0$ there happens to be available.

---

## Example: making a chosen entry zero
:: role=example kp=choose-row-operation id=choose-row-operation-sec4

Which row operation makes $a_{31} = 0$ in

$$A = \begin{bmatrix} 2 & -1 & 4 \\ 3 & 0 & 5 \\ -6 & 7 & 1 \end{bmatrix}?$$

**Step 1: locate the entry.** $a_{31}$ is the entry in row 3, column 1, and it is $-6$. We need to cancel it, so we add a multiple of another row to row 3.

**Step 2: pick the helper row.** Row 1 has $2$ in column 1, and row 2 has $3$ there. Either would work. Take row 1 and use the formula $k = -\dfrac{a_{31}}{a_{11}}$:

$$k = -\frac{-6}{2} = 3.$$

**Step 3: check the entry.** The new $a_{31}$ is $-6 + 3 \cdot 2 = 0$ ✓. So the operation is $R_3 := R_3 + 3R_1$.

**Step 4: see what else moves.** The rest of row 3 changes too: it becomes $[0\ \ 7 + 3(-1)\ \ 1 + 3 \cdot 4] = [0\ \ 4\ \ 13]$. We only asked for the entry, but the whole row is changed.

---

:: role=check kp=choose-row-operation id=choose-row-operation-lesson-check-4a
? Which operation makes $a_{21} = 0$ in

$$X = \begin{bmatrix} 1 & -2 & 4 \\ -3 & 5 & 0 \\ 2 & 1 & 7 \end{bmatrix}?$$

1. $R_2 := R_2 + (-3)R_1$
2. $R_2 := R_2 + 3R_1$
3. $R_2 := 0 \cdot R_2$
4. $R_2 := R_2 + 3R_3$
5. $R_2 \leftrightarrow R_3$

**Correct:** 2

**Solution:**
**Step:** The entry to clear is $a_{21} = -3$, and row 1 has $a_{11} = 1$ above it. The formula gives $k = -\dfrac{-3}{1} = 3$, so $R_2 := R_2 + 3R_1$. Check: $-3 + 3 \cdot 1 = 0$ ✓.
**Step:** Option 1 has the wrong sign ($-3 + (-3) = -6$). Option 3 multiplies by $0$, which is not allowed. Option 4 gives $-3 + 6 = 3$, and option 5 puts $2$ in that place.

---

:: role=check kp=choose-row-operation id=choose-row-operation-lesson-check-4b
? The operation $R_3 := R_3 + kR_1$ makes $a_{31} = 0$ in

$$C = \begin{bmatrix} 2 & 5 & -1 \\ 7 & 4 & 3 \\ 4 & -1 & 6 \end{bmatrix}.$$

Find $k$.

**Answer:** -2

**Solution:**
**Step:** The entry to clear is $a_{31} = 4$ and the entry to cancel it with is $a_{11} = 2$, both in column 1. The condition is $4 + k \cdot 2 = 0$, that is $k = -\dfrac{a_{31}}{a_{11}}$.
**Step:** $k = -\dfrac42 = -2$. Check: $4 + (-2)(2) = 0$ ✓.

---

# Lesson: recap
:: id=elementary-row-operations-recap minutes=5 title="Recap: elementary row operations"

## Applying a row operation in one minute
:: role=tutorial kp=apply-row-operation

The three operations are $R_i \leftrightarrow R_j$ (swap), $R_i := kR_i$ with $k \ne 0$ (scale) and $R_j := R_j + kR_i$ (add a multiple of another row). Each acts on whole rows, including the column after the bar, and none changes the solutions of the system.

**Fresh example.** $R_2 := R_2 + (-2)R_1$ on $\left[\begin{array}{cc|c} 1 & 3 & 4 \\ 2 & 5 & 9 \end{array}\right]$ gives $\left[\begin{array}{cc|c} 1 & 3 & 4 \\ 0 & -1 & 1 \end{array}\right]$.

---

## Choosing a row operation in one minute
:: role=tutorial kp=choose-row-operation

Compare the matrices row by row. Two rows traded places: swap. One row is a multiple of the old one: scale. Otherwise a multiple of another row was added. To make $a_{jc}$ zero with row $i$ use $R_j := R_j + kR_i$ with $k = -a_{jc}/a_{ic}$.

**Fresh example.** To clear $a_{21} = 6$ with $a_{11} = 4$ we need $k = -\tfrac64 = -\tfrac32$, so $R_2 := R_2 + \left(-\tfrac32\right)R_1$.
