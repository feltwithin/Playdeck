:: id=apply-row-operation-01 kp=apply-row-operation d=1 section=apply-row-operation-sec1
? What matrix results from the row operation $R_1 \leftrightarrow R_3$ on

$$A = \begin{bmatrix} 2 & 5 & 1 \\ 0 & 3 & -4 \\ 6 & 1 & 7 \end{bmatrix}?$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 6 & 1 & 7 \\ 0 & 3 & -4 \\ 2 & 5 & 1 \end{pmatrix}

**Solution:**
**Step:** The operation $R_i \leftrightarrow R_j$ swaps two whole rows and changes nothing else. Here rows 1 and 3 trade places, and row 2 stays where it is.
**Step:** The old row 3, $[6\ \ 1\ \ 7]$, becomes the new row 1. The old row 1, $[2\ \ 5\ \ 1]$, becomes the new row 3.
**Step:** Write the three rows in their new order. No entry is recalculated, so the entries are the same numbers in the same rows as before the swap, only moved.

---

:: id=apply-row-operation-02 kp=apply-row-operation d=2 section=apply-row-operation-sec1
? What matrix results from the row operation $R_3 := R_3 + 3R_1$ on

$$M = \begin{bmatrix} 2 & -1 & 3 \\ 5 & 0 & 4 \\ -6 & 7 & 1 \end{bmatrix}?$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 2 & -1 & 3 \\ 5 & 0 & 4 \\ 0 & 4 & 10 \end{pmatrix}

**Solution:**
**Step:** The operation $R_j := R_j + kR_i$ replaces row $j$ by row $j$ plus $k$ times row $i$, entry by entry, and leaves every other row alone. Here $j = 3$, $i = 1$ and $k = 3$.
**Step:** Work down the columns of row 3. Column 1: $-6 + 3(2) = 0$. Column 2: $7 + 3(-1) = 4$. Column 3: $1 + 3(3) = 10$.
**Step:** Rows 1 and 2 are copied unchanged. In particular row 1 was only used to build the new row 3, so it stays $[2\ \ -1\ \ 3]$. The new row 3 is $[0\ \ 4\ \ 10]$.

---

:: id=apply-row-operation-03 kp=apply-row-operation d=1 section=apply-row-operation-sec2
? What augmented matrix results from the row operation $R_2 := 3R_2$ on

$$\left[\begin{array}{cc|c} 1 & 2 & 4 \\ 2 & -1 & 5 \\ 0 & 3 & 1 \end{array}\right]?$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} 1 & 2 & 4 \\ 6 & -3 & 15 \\ 0 & 3 & 1 \end{pmatrix}

**Solution:**
**Step:** The operation $R_i := kR_i$ multiplies every entry of row $i$ by the number $k$. In an augmented matrix "every entry" includes the one after the bar, because the whole equation is being multiplied by $k$.
**Step:** Here $k = 3$ and the row is row 2, which is $[2\ \ -1\ |\ 5]$. Multiplying each entry gives $3 \cdot 2 = 6$, $3 \cdot (-1) = -3$ and $3 \cdot 5 = 15$.
**Step:** Rows 1 and 3 are unchanged, so the result has the new row $[6\ \ -3\ |\ 15]$ in the middle. Forgetting to scale the $5$ would be a mistake.

---

:: id=apply-row-operation-04 kp=apply-row-operation d=2 section=apply-row-operation-sec2
? What augmented matrix results from the row operation $R_1 := R_1 + (-2)R_3$ on

$$\left[\begin{array}{cc|c} 1 & 3 & 2 \\ 4 & -2 & 5 \\ 2 & 0 & -1 \end{array}\right]?$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} -3 & 3 & 4 \\ 4 & -2 & 5 \\ 2 & 0 & -1 \end{pmatrix}

**Solution:**
**Step:** The operation $R_j := R_j + kR_i$ changes only row $j$. Here row 1 is the one that changes, row 3 is the helper row, and $k = -2$. The helper row is not changed.
**Step:** Add $-2$ times each entry of row 3 to the entry above it in row 1, including the entry after the bar: $1 + (-2)(2) = -3$, then $3 + (-2)(0) = 3$, then $2 + (-2)(-1) = 4$.
**Step:** Rows 2 and 3 stay as they were. The new row 1 is $[-3\ \ 3\ |\ 4]$.

---

:: id=apply-row-operation-05 kp=apply-row-operation d=1 section=apply-row-operation-sec2
? What augmented matrix results from the row operation $R_1 \leftrightarrow R_2$ on

$$\left[\begin{array}{ccc|c} 0 & 1 & -2 & 4 \\ 3 & 0 & 1 & 2 \\ 1 & 5 & 0 & -3 \end{array}\right]?$$

Enter a $3 \times 4$ matrix.

**Answer:** \begin{pmatrix} 3 & 0 & 1 & 2 \\ 0 & 1 & -2 & 4 \\ 1 & 5 & 0 & -3 \end{pmatrix}

**Solution:**
**Step:** A swap exchanges two entire rows, and in an augmented matrix the entry after the bar travels with its row, because it is part of the same equation.
**Step:** The old row 2, $[3\ \ 0\ \ 1\ |\ 2]$, becomes row 1, and the old row 1, $[0\ \ 1\ \ -2\ |\ 4]$, becomes row 2.
**Step:** Row 3 is untouched. Check that each constant stayed with its own row: $2$ is still next to $3, 0, 1$, and $4$ is still next to $0, 1, -2$.

---

:: id=apply-row-operation-06 kp=apply-row-operation d=2 section=apply-row-operation-sec2
? What augmented matrix results from the row operation $R_1 := \dfrac12 R_1$ on

$$\left[\begin{array}{cc|c} 4 & 6 & -8 \\ 3 & -1 & 2 \end{array}\right]?$$

Enter a $2 \times 3$ matrix.

**Answer:** \begin{pmatrix} 2 & 3 & -4 \\ 3 & -1 & 2 \end{pmatrix}

**Solution:**
**Step:** The operation $R_i := kR_i$ multiplies every entry of row $i$ by $k$, here $k = \tfrac12$, which is the same as halving each entry. Row 2 is not affected.
**Step:** Halve each entry of row 1, including the one after the bar: $\tfrac12 \cdot 4 = 2$, $\tfrac12 \cdot 6 = 3$ and $\tfrac12 \cdot (-8) = -4$.
**Step:** The new row 1 is $[2\ \ 3\ |\ -4]$ and row 2 stays $[3\ \ -1\ |\ 2]$. Multiplying by $\tfrac12$ is allowed because $\tfrac12 \neq 0$.

---

:: id=apply-row-operation-07 kp=apply-row-operation d=3 section=apply-row-operation-sec1
? What matrix results from the row operation $R_2 := R_2 + \left(-\dfrac12\right)R_1$ on

$$M = \begin{bmatrix} 4 & -2 & 6 \\ 1 & 5 & 3 \end{bmatrix}?$$

Enter a $2 \times 3$ matrix.

**Answer:** \begin{pmatrix} 4 & -2 & 6 \\ -1 & 6 & 0 \end{pmatrix}

**Solution:**
**Step:** The operation $R_j := R_j + kR_i$ adds $k$ times row $i$ to row $j$, entry by entry, and changes only row $j$. Here $j = 2$, $i = 1$ and $k = -\tfrac12$, so we add minus half of row 1 to row 2.
**Step:** First find $-\tfrac12$ times row 1: $-\tfrac12 \cdot 4 = -2$, $-\tfrac12 \cdot (-2) = 1$ and $-\tfrac12 \cdot 6 = -3$. That is the row $[-2\ \ 1\ \ -3]$.
**Step:** Add it to row 2, $[1\ \ 5\ \ 3]$, entry by entry: $1 + (-2) = -1$, $5 + 1 = 6$, $3 + (-3) = 0$. Row 1 is copied unchanged.
**Step:** Sanity check: the multiple of row 1 that was added is half its size and has the opposite sign, so the result in row 2 is small, and the last entry cancelled to $0$, which matches $3 + (-3)$.

---

:: id=apply-row-operation-08 kp=apply-row-operation d=3 section=apply-row-operation-sec2
? What augmented matrix results from the row operation $R_2 := R_2 + \dfrac32 R_1$ on

$$\left[\begin{array}{ccc|c} 2 & -1 & 0 & 4 \\ -3 & 2 & 5 & -1 \\ 1 & 4 & -2 & 0 \end{array}\right]?$$

Enter a $3 \times 4$ matrix.

**Answer:** \begin{pmatrix} 2 & -1 & 0 & 4 \\ 0 & \frac{1}{2} & 5 & 5 \\ 1 & 4 & -2 & 0 \end{pmatrix}

**Solution:**
**Step:** The operation $R_j := R_j + kR_i$ changes only row $j$. Here row 2 gets $k = \tfrac32$ times row 1 added to it. The entry after the bar takes part like every other entry.
**Step:** Compute $\tfrac32$ times row 1, $[2\ \ -1\ \ 0\ |\ 4]$: it is $[3\ \ -\tfrac32\ \ 0\ |\ 6]$.
**Step:** Add this to row 2, $[-3\ \ 2\ \ 5\ |\ -1]$: $-3 + 3 = 0$, $2 - \tfrac32 = \tfrac12$, $5 + 0 = 5$ and $-1 + 6 = 5$.
**Step:** The new row 2 is $[0\ \ \tfrac12\ \ 5\ |\ 5]$, and rows 1 and 3 are unchanged. The multiplier $\tfrac32$ was chosen so that the first entry cancels, which is a good check: $-3 + \tfrac32 \cdot 2 = 0$.

---

:: id=apply-row-operation-09 kp=apply-row-operation d=4 section=apply-row-operation-sec1
? What matrix results from the row operation $R_3 := R_3 + (-3)R_1$ on

$$M = \begin{bmatrix} \frac12 & 3 & -1 \\ 4 & -2 & 5 \\ \frac32 & 0 & 7 \end{bmatrix}?$$

Enter a $3 \times 3$ matrix.

**Answer:** \begin{pmatrix} \frac{1}{2} & 3 & -1 \\ 4 & -2 & 5 \\ 0 & -9 & 10 \end{pmatrix}

**Solution:**
**Step:** The operation $R_j := R_j + kR_i$ adds $k$ times row $i$ to row $j$ and changes only row $j$. Here the new row 3 is the old row 3 plus $-3$ times row 1, with the fractions handled like any other numbers.
**Step:** Compute $-3$ times row 1: $-3 \cdot \tfrac12 = -\tfrac32$, $-3 \cdot 3 = -9$ and $-3 \cdot (-1) = 3$. That row is $[-\tfrac32\ \ -9\ \ 3]$.
**Step:** Add it to row 3, $[\tfrac32\ \ 0\ \ 7]$: $\tfrac32 - \tfrac32 = 0$, $0 + (-9) = -9$ and $7 + 3 = 10$.
**Step:** The new row 3 is $[0\ \ -9\ \ 10]$, and rows 1 and 2 are copied unchanged. The first entry cancelling to $0$ shows that $-3$ was the multiplier that clears it.
**Step:** Be careful with the sign in the last column: $-3 \cdot (-1) = +3$, not $-3$, so the entry is $7 + 3 = 10$.

---

:: id=apply-row-operation-10 kp=apply-row-operation d=4 section=apply-row-operation-sec2
? What augmented matrix results from the row operation $R_3 := R_3 + (-4)R_1$ on

$$\left[\begin{array}{cccc|c} 1 & -2 & 0 & 3 & 4 \\ 0 & 2 & -1 & 5 & -3 \\ 4 & 1 & -6 & 2 & 7 \\ -2 & 3 & 1 & -1 & 0 \end{array}\right]?$$

Enter a $4 \times 5$ matrix.

**Answer:** \begin{pmatrix} 1 & -2 & 0 & 3 & 4 \\ 0 & 2 & -1 & 5 & -3 \\ 0 & 9 & -6 & -10 & -9 \\ -2 & 3 & 1 & -1 & 0 \end{pmatrix}

**Solution:**
**Step:** The operation $R_j := R_j + kR_i$ changes only row $j$. Here the new row 3 is row 3 plus $-4$ times row 1. There are four variables, so each row has five entries, and all five must be updated, the one after the bar included.
**Step:** Compute $-4$ times row 1, $[1\ \ -2\ \ 0\ \ 3\ |\ 4]$: it is $[-4\ \ 8\ \ 0\ \ -12\ |\ -16]$.
**Step:** Add it to row 3, $[4\ \ 1\ \ -6\ \ 2\ |\ 7]$, entry by entry: $4 - 4 = 0$, $1 + 8 = 9$, $-6 + 0 = -6$, $2 - 12 = -10$ and $7 - 16 = -9$.
**Step:** The new row 3 is $[0\ \ 9\ \ -6\ \ -10\ |\ -9]$. Rows 1, 2 and 4 are unchanged, and row 1, the helper row, is not altered by being used.
**Step:** Check: the first entry became $0$, which is what the multiplier $-4$ is designed to do since the old entry was $4$ and row 1 starts with $1$.
