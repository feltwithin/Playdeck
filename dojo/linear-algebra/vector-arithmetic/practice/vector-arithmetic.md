:: id=vector-arithmetic-01 kp=vector-arithmetic d=2 section=vector-arithmetic-sec3
? **From Algebra Exercise Sheet "Vectors" #1(a).** Let $\vec a = \begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix}$ and $\vec b = \begin{pmatrix} 4 \\ 5 \\ 6 \end{pmatrix}$. Compute $3\vec a + 2\vec b$.

**Answer:** \begin{pmatrix} 11 \\ 16 \\ 21 \end{pmatrix}

**Solution:**
**Step:** Vectors are scaled and added one component at a time, and scalar multiples come before the sum. In general $k\vec a + l\vec b = (ka_1 + lb_1,\ ka_2 + lb_2,\ ka_3 + lb_3)$.
**Step:** Scale each vector separately. Here $3\vec a = (3, 6, 9)$ and $2\vec b = (8, 10, 12)$. Every one of the three components is multiplied, not only the first.
**Step:** Add matching components: $3 + 8 = 11$, $6 + 10 = 16$ and $9 + 12 = 21$.
**Step:** So $3\vec a + 2\vec b = \begin{pmatrix} 11 \\ 16 \\ 21 \end{pmatrix}$. As a check, the first component alone is $3 \cdot 1 + 2 \cdot 4 = 11$, which agrees.

---

:: id=vector-arithmetic-02 kp=vector-arithmetic d=2 section=vector-arithmetic-sec3
? **From Algebra Exercise Sheet "Vectors" #1(b).** Let $\vec a = \begin{pmatrix} 1 \\ 2 \\ 3 \end{pmatrix}$ and $\vec b = \begin{pmatrix} 4 \\ 5 \\ 6 \end{pmatrix}$. Compute $2\vec a - \vec b$.

**Answer:** \begin{pmatrix} -2 \\ -1 \\ 0 \end{pmatrix}

**Solution:**
**Step:** The rule is $k\vec a - \vec b = (ka_1 - b_1,\ ka_2 - b_2,\ ka_3 - b_3)$. We scale first, then subtract, always "first minus second".
**Step:** Scale: $2\vec a = (2, 4, 6)$. The vector $\vec b$ has no coefficient, which means it is multiplied by $1$ and stays $(4, 5, 6)$.
**Step:** Subtract position by position: $2 - 4 = -2$, $4 - 5 = -1$, $6 - 6 = 0$.
**Step:** So $2\vec a - \vec b = \begin{pmatrix} -2 \\ -1 \\ 0 \end{pmatrix}$. A zero is a perfectly good component, since the third entries of $2\vec a$ and $\vec b$ happen to cancel.

---

:: id=vector-arithmetic-03 kp=vector-arithmetic d=3 section=vector-arithmetic-sec3
? **From Algebra Exercise Sheet "Vectors" #5.** Let $\vec a = \begin{pmatrix} -2 \\ 3 \\ 1 \end{pmatrix}$, $\vec b = \begin{pmatrix} 0 \\ -1 \\ 4 \end{pmatrix}$ and $\vec c = \begin{pmatrix} 6 \\ -1 \\ 2 \end{pmatrix}$. Compute $\vec x = -2\vec a + 3\vec b + 5\vec c$.

**Answer:** \begin{pmatrix} 34 \\ -14 \\ 20 \end{pmatrix}

**Solution:**
**Step:** A combination of vectors is computed in two stages: scale each vector, then add matching components. The scalar in front of a vector multiplies all three of its components, and a negative scalar flips their signs.
**Step:** Scale the three vectors: $-2\vec a = (4, -6, -2)$, then $3\vec b = (0, -3, 12)$, then $5\vec c = (30, -5, 10)$.
**Step:** Add the first components: $4 + 0 + 30 = 34$. Add the second components: $-6 + (-3) + (-5) = -14$. Add the third components: $-2 + 12 + 10 = 20$.
**Step:** So $\vec x = \begin{pmatrix} 34 \\ -14 \\ 20 \end{pmatrix}$. Check the middle component directly: $-2 \cdot 3 + 3 \cdot (-1) + 5 \cdot (-1) = -6 - 3 - 5 = -14$.

---

:: id=vector-arithmetic-04 kp=vector-arithmetic d=4 section=vector-arithmetic-sec4
? **From Algebra Exercise Sheet "Vectors" #5.** Let $\vec a = \begin{pmatrix} -2 \\ 3 \\ 1 \end{pmatrix}$, $\vec b = \begin{pmatrix} 0 \\ -1 \\ 4 \end{pmatrix}$ and $\vec c = \begin{pmatrix} 6 \\ -1 \\ 2 \end{pmatrix}$. Compute $\vec y = 5(\vec b - 3\vec a) - 2\vec c$.

**Answer:** \begin{pmatrix} 18 \\ -48 \\ 1 \end{pmatrix}

**Solution:**
**Step:** The expression has a bracket, so we work from the inside out: first the scalar multiple $3\vec a$, then the difference inside the bracket, then the outer factor $5$, and last the subtraction of $2\vec c$.
**Step:** Inside the bracket: $3\vec a = (-6, 9, 3)$, so $\vec b - 3\vec a = (0 - (-6),\ -1 - 9,\ 4 - 3) = (6, -10, 1)$.
**Step:** Multiply the bracket by $5$. The factor reaches every component: $5(6, -10, 1) = (30, -50, 5)$.
**Step:** Compute $2\vec c = (12, -2, 4)$ and subtract it: $30 - 12 = 18$, then $-50 - (-2) = -48$, then $5 - 4 = 1$.
**Step:** So $\vec y = \begin{pmatrix} 18 \\ -48 \\ 1 \end{pmatrix}$. Check by expanding first: $5\vec b - 15\vec a - 2\vec c$ has third component $5 \cdot 4 - 15 \cdot 1 - 2 \cdot 2 = 1$, which agrees.

---

:: id=vector-arithmetic-05 kp=vector-arithmetic d=4 section=vector-arithmetic-sec4
? **From Algebra Exercise Sheet "Vectors" #5.** Let $\vec a = \begin{pmatrix} -2 \\ 3 \\ 1 \end{pmatrix}$, $\vec b = \begin{pmatrix} 0 \\ -1 \\ 4 \end{pmatrix}$ and $\vec c = \begin{pmatrix} 6 \\ -1 \\ 2 \end{pmatrix}$. Compute $\vec z = 3(\vec a + \vec b) - 5(\vec b - \vec c) + \vec a$.

**Answer:** \begin{pmatrix} 22 \\ 9 \\ 6 \end{pmatrix}

**Solution:**
**Step:** There are two brackets, each with its own factor, plus a loose $\vec a$. Evaluate each bracket as one vector, multiply it by its factor, and only then combine the three pieces.
**Step:** First bracket: $\vec a + \vec b = (-2, 2, 5)$, and $3(\vec a + \vec b) = (-6, 6, 15)$.
**Step:** Second bracket: $\vec b - \vec c = (0 - 6,\ -1 - (-1),\ 4 - 2) = (-6, 0, 2)$, and $5(\vec b - \vec c) = (-30, 0, 10)$.
**Step:** Combine, remembering that the minus sign before $5(\vec b - \vec c)$ applies to all of it: $(-6, 6, 15) - (-30, 0, 10) + (-2, 3, 1)$. The first component is $-6 + 30 - 2 = 22$, the second is $6 - 0 + 3 = 9$, the third is $15 - 10 + 1 = 6$.
**Step:** So $\vec z = \begin{pmatrix} 22 \\ 9 \\ 6 \end{pmatrix}$. A quick check on the first component after expanding: $3(-2 + 0) - 5(0 - 6) + (-2) = -6 + 30 - 2 = 22$.

---

:: id=vector-arithmetic-06 kp=vector-arithmetic d=1 section=vector-arithmetic-sec1
? Let $\vec a = \begin{pmatrix} 3 \\ -5 \\ 2 \end{pmatrix}$ and $\vec b = \begin{pmatrix} -6 \\ 8 \\ 1 \end{pmatrix}$. Find $\vec a + \vec b$.

**Answer:** \begin{pmatrix} -3 \\ 3 \\ 3 \end{pmatrix}

**Solution:**
**Step:** The sum of two vectors adds the components in matching positions: $\vec a + \vec b = (a_1 + b_1,\ a_2 + b_2,\ a_3 + b_3)$. The $x$-parts go together, the $y$-parts together and the $z$-parts together.
**Step:** Add the first components: $3 + (-6) = -3$. Add the second: $-5 + 8 = 3$. Add the third: $2 + 1 = 3$.
**Step:** So $\vec a + \vec b = \begin{pmatrix} -3 \\ 3 \\ 3 \end{pmatrix}$. Adding a negative number moves left on the number line, which is why the first entry went below zero.

---

:: id=vector-arithmetic-07 kp=vector-arithmetic d=1 section=vector-arithmetic-sec1
? Let $\vec a = \langle -4, 6, 0\rangle$ and $\vec b = \langle 1, -2, 9\rangle$. Find $\vec a - \vec b$ and write it as a column vector.

**Answer:** \begin{pmatrix} -5 \\ 8 \\ -9 \end{pmatrix}

**Solution:**
**Step:** Angle brackets list the same three components as a column, so the rule is unchanged: $\vec a - \vec b = (a_1 - b_1,\ a_2 - b_2,\ a_3 - b_3)$, with $\vec b$ taken away from $\vec a$.
**Step:** First components: $-4 - 1 = -5$. Second components: $6 - (-2) = 8$, because subtracting a negative adds. Third components: $0 - 9 = -9$.
**Step:** Written as a column, $\vec a - \vec b = \begin{pmatrix} -5 \\ 8 \\ -9 \end{pmatrix}$. Swapping the order would flip every sign, so keep "first minus second".

---

:: id=vector-arithmetic-08 kp=vector-arithmetic d=1 section=vector-arithmetic-sec2
? Let $\vec v = \begin{pmatrix} 12 \\ -8 \\ 20 \end{pmatrix}$. Find $\tfrac14 \vec v$.

**Answer:** \begin{pmatrix} 3 \\ -2 \\ 5 \end{pmatrix}

**Solution:**
**Step:** A scalar multiple multiplies every component: $k\vec v = (kv_1,\ kv_2,\ kv_3)$. Here $k = \tfrac14$, so each component is divided by $4$.
**Step:** $\tfrac14 \cdot 12 = 3$, then $\tfrac14 \cdot (-8) = -2$, then $\tfrac14 \cdot 20 = 5$.
**Step:** So $\tfrac14\vec v = \begin{pmatrix} 3 \\ -2 \\ 5 \end{pmatrix}$. It points the same way as $\vec v$ but is a quarter as long. Multiplying it by $4$ gives $\vec v$ back.

---

:: id=vector-arithmetic-09 kp=vector-arithmetic d=1 section=vector-arithmetic-sec2
? Let $\vec a = \begin{pmatrix} 3 \\ 0 \\ -5 \end{pmatrix}$. Find $-4\vec a$.

**Answer:** \begin{pmatrix} -12 \\ 0 \\ 20 \end{pmatrix}

**Solution:**
**Step:** The scalar $-4$ multiplies each component of $\vec a$: $-4\vec a = (-4a_1,\ -4a_2,\ -4a_3)$. A negative scalar also reverses the direction of the arrow.
**Step:** $-4 \cdot 3 = -12$, then $-4 \cdot 0 = 0$, then $-4 \cdot (-5) = 20$. A negative times a negative is positive.
**Step:** So $-4\vec a = \begin{pmatrix} -12 \\ 0 \\ 20 \end{pmatrix}$. Each non-zero sign flipped, as expected for a reversed arrow.

---

:: id=vector-arithmetic-10 kp=vector-arithmetic d=2 section=vector-arithmetic-sec3
? Let $\vec a = \begin{pmatrix} 2 \\ -1 \\ 0 \end{pmatrix}$ and $\vec b = \begin{pmatrix} -3 \\ 4 \\ 5 \end{pmatrix}$. Find $6\vec a + 3\vec b$.

**Answer:** \begin{pmatrix} 3 \\ 6 \\ 15 \end{pmatrix}

**Solution:**
**Step:** Scalar multiples come first and the sum comes second: $6\vec a + 3\vec b = (6a_1 + 3b_1,\ 6a_2 + 3b_2,\ 6a_3 + 3b_3)$.
**Step:** Scale the vectors: $6\vec a = (12, -6, 0)$ and $3\vec b = (-9, 12, 15)$.
**Step:** Add matching components: $12 + (-9) = 3$, then $-6 + 12 = 6$, then $0 + 15 = 15$.
**Step:** So $6\vec a + 3\vec b = \begin{pmatrix} 3 \\ 6 \\ 15 \end{pmatrix}$. A zero component in $\vec a$ stays zero after scaling, so the last entry comes only from $\vec b$.

---

:: id=vector-arithmetic-11 kp=vector-arithmetic d=2 section=vector-arithmetic-sec3
? Let $\vec a = \langle -2, 1, 4\rangle$ and $\vec b = \langle 7, 0, -3\rangle$. Find $3\vec a + \vec b$ and write it as a column vector.

**Answer:** \begin{pmatrix} 1 \\ 3 \\ 9 \end{pmatrix}

**Solution:**
**Step:** Only $\vec a$ has a coefficient. The rule is $3\vec a + \vec b = (3a_1 + b_1,\ 3a_2 + b_2,\ 3a_3 + b_3)$, so first scale and then add.
**Step:** Scale: $3\vec a = \langle -6, 3, 12\rangle$.
**Step:** Add $\vec b = \langle 7, 0, -3\rangle$ position by position: $-6 + 7 = 1$, then $3 + 0 = 3$, then $12 + (-3) = 9$.
**Step:** As a column, $3\vec a + \vec b = \begin{pmatrix} 1 \\ 3 \\ 9 \end{pmatrix}$. Check the third component alone: $3 \cdot 4 - 3 = 9$.

---

:: id=vector-arithmetic-12 kp=vector-arithmetic d=3 section=vector-arithmetic-sec4
? Let $\vec a = \langle 0, 4, -1\rangle$, $\vec b = \langle 2, -3, 5\rangle$ and $\vec c = \langle 6, 1, -2\rangle$. Find $\vec a - (\vec b - \vec c)$ and write it as a column vector.

**Answer:** \begin{pmatrix} 4 \\ 8 \\ -8 \end{pmatrix}

**Solution:**
**Step:** Brackets are evaluated first. The bracket $\vec b - \vec c$ is a single vector, which we then subtract from $\vec a$. Equivalently, the minus sign before the bracket flips both signs inside: $\vec a - \vec b + \vec c$.
**Step:** The bracket: $\vec b - \vec c = (2 - 6,\ -3 - 1,\ 5 - (-2)) = (-4, -4, 7)$.
**Step:** The outer subtraction: $\vec a - (-4, -4, 7) = (0 - (-4),\ 4 - (-4),\ -1 - 7) = (4, 8, -8)$.
**Step:** Check with the flipped form $\vec a - \vec b + \vec c$ in the second component: $4 - (-3) + 1 = 8$. It matches, so the answer is $\begin{pmatrix} 4 \\ 8 \\ -8 \end{pmatrix}$.

---

:: id=vector-arithmetic-13 kp=vector-arithmetic d=3 section=vector-arithmetic-sec4
? Let $\vec a = \begin{pmatrix} 2 \\ -3 \\ 1 \end{pmatrix}$, $\vec b = \begin{pmatrix} 4 \\ 0 \\ -6 \end{pmatrix}$ and $\vec c = \begin{pmatrix} -1 \\ 5 \\ 2 \end{pmatrix}$. Find $\vec a - (\vec b + \vec c)$.

**Answer:** \begin{pmatrix} -1 \\ -8 \\ 5 \end{pmatrix}

**Solution:**
**Step:** The bracket is a sum this time. We add $\vec b + \vec c$ first, and then subtract the whole result from $\vec a$. The minus sign applies to both $\vec b$ and $\vec c$, so the final answer is $\vec a - \vec b - \vec c$.
**Step:** The bracket: $\vec b + \vec c = (4 + (-1),\ 0 + 5,\ -6 + 2) = (3, 5, -4)$.
**Step:** Subtract from $\vec a$: $2 - 3 = -1$, then $-3 - 5 = -8$, then $1 - (-4) = 5$.
**Step:** So the result is $\begin{pmatrix} -1 \\ -8 \\ 5 \end{pmatrix}$. Check the first component with the expanded form $\vec a - \vec b - \vec c$: $2 - 4 - (-1) = -1$.
