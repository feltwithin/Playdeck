:: id=compose-transformations-01 kp=compose-transformations d=1 section=composing-transformations-sec1
? A map rotates the plane by $90^\circ$ counterclockwise, and then stretches it by a factor of $3$ parallel to the $y$-axis. Find the images of the unit square's vertices $(1, 0)$, $(1, 1)$ and $(0, 1)$, as the columns of a $2 \times 3$ matrix.

Enter a $2 \times 3$ matrix.

**Answer:** \begin{pmatrix} 0 & -1 & -1 \\ 3 & 3 & 0 \end{pmatrix}

**Solution:**
**Step:** If $P$ is applied first and $Q$ second, the combined matrix is $QP$ (the first step on the right). Here $P = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$ is the rotation and $Q = \begin{bmatrix} 1 & 0 \\ 0 & 3 \end{bmatrix}$ is the stretch.
**Step:** The combined matrix is $QP = \begin{bmatrix} 1 & 0 \\ 0 & 3 \end{bmatrix}\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} 0 & -1 \\ 3 & 0 \end{bmatrix}$.
**Step:** The vertices as columns are $X = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \end{bmatrix}$, so the images are the columns of $QPX = \begin{bmatrix} 0 & -1 & -1 \\ 3 & 3 & 0 \end{bmatrix}$. Check one vertex: $(1, 1)$ rotates to $(-1, 1)$, and the stretch makes the $y$-entry $3$, giving $(-1, 3)$.

---

:: id=compose-transformations-02 kp=compose-transformations d=2 section=composing-transformations-sec1
? A map shears the plane with factor $3$ parallel to the $y$-axis, and then rotates it by $90^\circ$ counterclockwise. Find the images of the unit square's vertices $(1, 0)$, $(1, 1)$ and $(0, 1)$, as the columns of a $2 \times 3$ matrix.

Enter a $2 \times 3$ matrix.

**Answer:** \begin{pmatrix} -3 & -4 & -1 \\ 1 & 1 & 0 \end{pmatrix}

**Solution:**
**Step:** The shear is applied first and the rotation second, so the combined matrix is $QP$ with $P = \begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix}$ (the shear parallel to the $y$-axis lifts $\mathbf{i}$ to $(1, 3)$) and $Q = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$.
**Step:** $QP = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix} = \begin{bmatrix} -3 & -1 \\ 1 & 0 \end{bmatrix}$.
**Step:** Multiplying by $X = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \end{bmatrix}$ gives the columns $(-3, 1)$, $(-4, 1)$ and $(-1, 0)$. Check one vertex: $(1, 1)$ shears to $(1, 4)$, and a quarter turn counterclockwise sends $(x, y)$ to $(-y, x)$, giving $(-4, 1)$.

---

:: id=compose-transformations-03 kp=compose-transformations d=2 section=composing-transformations-sec1
? A map rotates the plane by $90^\circ$ counterclockwise, and then shears it with factor $2$ parallel to the $x$-axis. Find the images of the unit square's vertices $(1, 0)$, $(1, 1)$ and $(0, 1)$, as the columns of a $2 \times 3$ matrix.

Enter a $2 \times 3$ matrix.

**Answer:** \begin{pmatrix} 2 & 1 & -1 \\ 1 & 1 & 0 \end{pmatrix}

**Solution:**
**Step:** The rotation $P = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$ comes first and the shear $Q = \begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}$ second, so the combined matrix is $QP$.
**Step:** $QP = \begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} 2 & -1 \\ 1 & 0 \end{bmatrix}$.
**Step:** Multiplying by the vertex matrix $X = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \end{bmatrix}$ gives the columns $(2, 1)$, $(1, 1)$ and $(-1, 0)$. Check: $(1, 0)$ rotates to $(0, 1)$, and the shear adds $2$ times the $y$-entry to the $x$-entry, giving $(2, 1)$.

---

:: id=compose-transformations-04 kp=compose-transformations d=3 section=composing-transformations-sec1
? A map shears the plane with factor $2$ parallel to the $x$-axis, and then reflects it in the line $y = x$. Find the images of the unit square's vertices $(1, 0)$, $(1, 1)$ and $(0, 1)$, as the columns of a $2 \times 3$ matrix.

Enter a $2 \times 3$ matrix.

**Answer:** \begin{pmatrix} 0 & 1 & 1 \\ 1 & 3 & 2 \end{pmatrix}

**Solution:**
**Step:** For two steps the combined matrix is $QP$ with the first step $P$ on the right. The shear is $P = \begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}$, and the reflection in $y = x$, which swaps $\mathbf{i}$ and $\mathbf{j}$, is $Q = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$.
**Step:** Multiplying by $Q$ on the left swaps the two rows of $P$, so $QP = \begin{bmatrix} 0 & 1 \\ 1 & 2 \end{bmatrix}$.
**Step:** The vertex matrix is $X = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \end{bmatrix}$, so $QPX = \begin{bmatrix} 0 & 1 & 1 \\ 1 & 3 & 2 \end{bmatrix}$.
**Step:** Check one vertex: $(1, 1)$ is sheared to $(3, 1)$ and then reflected in $y = x$ by swapping the entries, giving $(1, 3)$. If we had put the reflection first, the answer would differ, because the order of the steps matters.

---

:: id=compose-transformations-05 kp=compose-transformations d=2 section=composing-transformations-sec2
? Find the matrix of the map that first rotates the plane by $\dfrac{\pi}{2}$ radians clockwise, and then stretches it by a factor of $5$ parallel to the $y$-axis.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 0 & 1 \\ -5 & 0 \end{pmatrix}

**Solution:**
**Step:** Name the steps in order: the rotation $P$ first and the stretch $Q$ second, so the combined matrix is $QP$.
**Step:** A clockwise quarter turn is $P = \begin{bmatrix} \cos\frac{\pi}{2} & \sin\frac{\pi}{2} \\ -\sin\frac{\pi}{2} & \cos\frac{\pi}{2} \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}$, and the stretch is $Q = \begin{bmatrix} 1 & 0 \\ 0 & 5 \end{bmatrix}$.
**Step:** $QP$ multiplies the second row of $P$ by $5$: $QP = \begin{bmatrix} 0 & 1 \\ -5 & 0 \end{bmatrix}$.

---

:: id=compose-transformations-06 kp=compose-transformations d=3 section=composing-transformations-sec2
? Find the matrix of the map that first rotates the plane by $\dfrac{\pi}{4}$ radians counterclockwise, and then stretches it by a factor of $2$ parallel to the $x$-axis.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} \sqrt{2} & -\sqrt{2} \\ \frac{\sqrt{2}}{2} & \frac{\sqrt{2}}{2} \end{pmatrix}

**Solution:**
**Step:** The rotation $P$ is applied first and the stretch $Q$ second, so the combined matrix is $QP$. We have $P = \begin{bmatrix} \cos\frac{\pi}{4} & -\sin\frac{\pi}{4} \\ \sin\frac{\pi}{4} & \cos\frac{\pi}{4} \end{bmatrix} = \frac{1}{\sqrt2}\begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}$ and $Q = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}$.
**Step:** A stretch parallel to the $x$-axis multiplies the **first row** of whatever is to its right by $2$, so $QP = \frac{1}{\sqrt2}\begin{bmatrix} 2 & -2 \\ 1 & 1 \end{bmatrix}$.
**Step:** Simplifying the entries, $\frac{2}{\sqrt2} = \sqrt2$ and $\frac{1}{\sqrt2} = \frac{\sqrt2}{2}$, so $QP = \begin{bmatrix} \sqrt2 & -\sqrt2 \\ \frac{\sqrt2}{2} & \frac{\sqrt2}{2} \end{bmatrix}$.
**Step:** Check: the first column of $QP$ is the image of $\mathbf{i}$. Rotating gives $\left(\frac{\sqrt2}{2}, \frac{\sqrt2}{2}\right)$, and doubling the $x$-entry gives $\left(\sqrt2, \frac{\sqrt2}{2}\right)$, which is the first column.

---

:: id=compose-transformations-07 kp=compose-transformations d=3 section=composing-transformations-sec2
? Find the matrix of the map that first rotates the plane by $\dfrac{\pi}{3}$ radians counterclockwise, and then applies a shear with factor $2$ parallel to the $y$-axis.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} \frac{1}{2} & -\frac{\sqrt{3}}{2} \\ 1+\frac{\sqrt{3}}{2} & \frac{1}{2}-\sqrt{3} \end{pmatrix}

**Solution:**
**Step:** The steps in order are the rotation $P$ and then the shear $Q$, so the answer is $QP$. Here $P = \begin{bmatrix} \frac12 & -\frac{\sqrt3}{2} \\ \frac{\sqrt3}{2} & \frac12 \end{bmatrix}$ and the shear parallel to the $y$-axis with factor $2$ is $Q = \begin{bmatrix} 1 & 0 \\ 2 & 1 \end{bmatrix}$.
**Step:** The first row of $QP$ is the first row of $P$, because the first row of $Q$ is $(1, 0)$.
**Step:** The second row of $QP$ is $2\cdot$(first row of $P$) $+$ (second row of $P$), which is $\left(1 + \frac{\sqrt3}{2},\ -\sqrt3 + \frac12\right)$.
**Step:** So $QP = \begin{bmatrix} \frac12 & -\frac{\sqrt3}{2} \\ 1 + \frac{\sqrt3}{2} & \frac12 - \sqrt3 \end{bmatrix}$. As a check, $\det(QP) = \det Q\cdot\det P = 1\cdot 1 = 1$: here $\frac12\left(\frac12 - \sqrt3\right) + \frac{\sqrt3}{2}\left(1 + \frac{\sqrt3}{2}\right) = \frac14 - \frac{\sqrt3}{2} + \frac{\sqrt3}{2} + \frac34 = 1$.

---

:: id=compose-transformations-08 kp=compose-transformations d=4 section=composing-transformations-sec2
? Find the matrix of the map that first rotates the plane by $\dfrac{\pi}{6}$ radians clockwise, and then applies a shear with factor $4$ parallel to the $x$-axis.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} \frac{\sqrt{3}}{2}-2 & \frac{1}{2}+2\sqrt{3} \\ -\frac{1}{2} & \frac{\sqrt{3}}{2} \end{pmatrix}

**Solution:**
**Step:** The rotation $P$ is applied first and the shear $Q$ second, so we need $QP$. A clockwise turn by $\frac{\pi}{6}$ is $P = \begin{bmatrix} \cos\frac{\pi}{6} & \sin\frac{\pi}{6} \\ -\sin\frac{\pi}{6} & \cos\frac{\pi}{6} \end{bmatrix} = \begin{bmatrix} \frac{\sqrt3}{2} & \frac12 \\ -\frac12 & \frac{\sqrt3}{2} \end{bmatrix}$.
**Step:** The shear parallel to the $x$-axis with factor $4$ is $Q = \begin{bmatrix} 1 & 4 \\ 0 & 1 \end{bmatrix}$. Its second row is $(0, 1)$, so the second row of $QP$ is just the second row of $P$: $\left(-\frac12, \frac{\sqrt3}{2}\right)$.
**Step:** Its first row is $(1, 4)$, so the first row of $QP$ is $1\cdot$(first row of $P$) $+\,4\cdot$(second row of $P$) $= \left(\frac{\sqrt3}{2} - 2,\ \frac12 + 2\sqrt3\right)$.
**Step:** So $QP = \begin{bmatrix} \frac{\sqrt3}{2} - 2 & \frac12 + 2\sqrt3 \\ -\frac12 & \frac{\sqrt3}{2} \end{bmatrix}$. Check the first column against $\mathbf{i}$: rotating gives $\left(\frac{\sqrt3}{2}, -\frac12\right)$, and the shear adds $4$ times the $y$-entry to the $x$-entry, giving $\left(\frac{\sqrt3}{2} - 2, -\frac12\right)$.

---

:: id=compose-transformations-09 kp=compose-transformations d=2 section=composing-transformations-sec2
? Find the matrix of the map that first reflects the plane in the line $y = x$, and then applies a shear with factor $3$ parallel to the $y$-axis.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 0 & 1 \\ 1 & 3 \end{pmatrix}

**Solution:**
**Step:** The reflection $P = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ is first and the shear $Q = \begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix}$ is second, so the combined matrix is $QP$.
**Step:** $QP = \begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix}\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$. The first row is $(0, 1)$ and the second row is $3(0, 1) + (1, 0) = (1, 3)$.
**Step:** So $QP = \begin{bmatrix} 0 & 1 \\ 1 & 3 \end{bmatrix}$.

---

:: id=compose-transformations-10 kp=compose-transformations d=2 section=composing-transformations-sec3
? The matrix $\begin{bmatrix} 0 & a \\ b & 0 \end{bmatrix}$ represents the map that rotates the plane by $\dfrac{\pi}{2}$ radians clockwise, then stretches it by a factor of $5$ parallel to the $x$-axis, and finally reflects it in the $x$-axis. Find $a + b$.

**Answer:** 6

**Solution:**
**Step:** With three steps $P, Q, R$ applied in that order, the combined matrix is $RQP$. We build each matrix and multiply from the right: first $QP$, then $R(QP)$.
**Step:** $P = \begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}$ (clockwise quarter turn), $Q = \begin{bmatrix} 5 & 0 \\ 0 & 1 \end{bmatrix}$ and $R = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$.
**Step:** $QP$ multiplies the first row of $P$ by $5$: $QP = \begin{bmatrix} 0 & 5 \\ -1 & 0 \end{bmatrix}$. Then $R(QP)$ flips the sign of the second row: $RQP = \begin{bmatrix} 0 & 5 \\ 1 & 0 \end{bmatrix}$.
**Step:** So $a = 5$ and $b = 1$, and $a + b = 6$.

---

:: id=compose-transformations-11 kp=compose-transformations d=3 section=composing-transformations-sec3
? The matrix $\dfrac{1}{\sqrt2}\begin{bmatrix} 4 & a \\ b & 1 \end{bmatrix}$ represents the map that rotates the plane by $\dfrac{\pi}{4}$ radians clockwise, then applies a shear with factor $5$ parallel to the $x$-axis, and finally reflects the result in the $y$-axis. Find $a + b$.

**Answer:** -7

**Solution:**
**Step:** The three steps in order are the rotation $P$, the shear $Q$ and the reflection $R$, so the combined matrix is $RQP$. We multiply from the right, starting with $QP$.
**Step:** $P = \frac{1}{\sqrt2}\begin{bmatrix} 1 & 1 \\ -1 & 1 \end{bmatrix}$ (clockwise by $\frac{\pi}{4}$), $Q = \begin{bmatrix} 1 & 5 \\ 0 & 1 \end{bmatrix}$ and $R = \begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}$.
**Step:** The first row of $QP$ is (first row of $P$) $+\,5\cdot$(second row of $P$) $= \frac{1}{\sqrt2}(1 - 5,\ 1 + 5) = \frac{1}{\sqrt2}(-4, 6)$, and its second row is that of $P$, $\frac{1}{\sqrt2}(-1, 1)$.
**Step:** The reflection in the $y$-axis flips the sign of the first row: $RQP = \frac{1}{\sqrt2}\begin{bmatrix} 4 & -6 \\ -1 & 1 \end{bmatrix}$. This matches the given form, with $a = -6$ and $b = -1$.
**Step:** The entries $4$ and $1$ in the given matrix agree with ours, which confirms the order of the steps. So $a + b = -6 + (-1) = -7$.

---

:: id=compose-transformations-12 kp=compose-transformations d=4 section=composing-transformations-sec3
? The matrix $\begin{bmatrix} a & 2\sqrt3 \\ b & 2 \end{bmatrix}$ represents the map that rotates the plane by $\dfrac{\pi}{3}$ radians counterclockwise, then scales it by a factor of $4$ about the origin, and finally reflects the result in the $y$-axis. Find $a + b$.

**Answer:** 2\sqrt{3}-2

**Solution:**
**Step:** The three steps in order are the rotation $P$, the scaling $Q$ and the reflection $R$, so the combined matrix is $RQP$.
**Step:** $P = \begin{bmatrix} \frac12 & -\frac{\sqrt3}{2} \\ \frac{\sqrt3}{2} & \frac12 \end{bmatrix}$, $Q = 4I$ and $R = \begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}$. Scaling by $4$ simply multiplies every entry by $4$, so $QP = \begin{bmatrix} 2 & -2\sqrt3 \\ 2\sqrt3 & 2 \end{bmatrix}$.
**Step:** The reflection in the $y$-axis flips the sign of the first row, so $RQP = \begin{bmatrix} -2 & 2\sqrt3 \\ 2\sqrt3 & 2 \end{bmatrix}$.
**Step:** Comparing with the given form, $a = -2$ and $b = 2\sqrt3$. The entries $2\sqrt3$ in the top right and $2$ in the bottom right agree with the given matrix, which confirms the order of the steps. So $a + b = 2\sqrt3 - 2$.

---

:: id=compose-transformations-13 kp=compose-transformations d=4 section=composing-transformations-sec3
? The matrix $\begin{bmatrix} a & 2\sqrt3 - \frac12 \\ 1 & b \end{bmatrix}$ represents the map that rotates the plane by $\dfrac{\pi}{6}$ radians counterclockwise, then stretches it by a factor of $2$ parallel to the $y$-axis, and finally applies a shear with factor $2$ parallel to the $x$-axis. Find $a + b$.

**Answer:** 2+\frac{3\sqrt{3}}{2}

**Solution:**
**Step:** The steps in order are the rotation $P$, the stretch $Q$ and the shear $R$, so the combined matrix is $RQP$, computed from the right.
**Step:** $P = \begin{bmatrix} \frac{\sqrt3}{2} & -\frac12 \\ \frac12 & \frac{\sqrt3}{2} \end{bmatrix}$ and $Q = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}$. The stretch doubles the second row: $QP = \begin{bmatrix} \frac{\sqrt3}{2} & -\frac12 \\ 1 & \sqrt3 \end{bmatrix}$.
**Step:** The shear is $R = \begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}$, so $RQP$ has first row (first row of $QP$) $+\,2\cdot$(second row of $QP$) $= \left(\frac{\sqrt3}{2} + 2,\ -\frac12 + 2\sqrt3\right)$ and second row $(1, \sqrt3)$.
**Step:** The given matrix has top-right entry $2\sqrt3 - \frac12$ and bottom-left entry $1$, which agree. So $a = 2 + \frac{\sqrt3}{2}$ and $b = \sqrt3$, and $a + b = 2 + \frac{3\sqrt3}{2}$.

---

:: id=compose-transformations-14 kp=compose-transformations d=1 section=composing-transformations-sec4
? **From Algebra Exercise Sheet "Linear Maps" #6(a).** Let $T(\mathbf{v}) = -\mathbf{v}$ for $\mathbf{v} = (x, y)$. Write $T(T(\mathbf{v})) = (u, w)$ and give $u$ and $w$ in terms of $x$ and $y$.

**Input:** $u =$
**Answer:** x
**Input:** $w =$
**Answer:** y

**Solution:**
**Step:** $T(T(\mathbf{v}))$ means we apply $T$ twice: first to $\mathbf{v}$, and then to the result.
**Step:** The first application gives $T(x, y) = (-x, -y)$. The second application replaces the input by $(-x, -y)$, so $T(-x, -y) = (-(-x), -(-y)) = (x, y)$.
**Step:** So $(u, w) = (x, y)$: two sign flips cancel. In matrix form, $(-I)^2 = I$.

---

:: id=compose-transformations-15 kp=compose-transformations d=3 section=composing-transformations-sec4
? **From Algebra Exercise Sheet "Linear Maps" #6(b).** Let $T(\mathbf{v}) = \mathbf{v} + (1, 1)$ for $\mathbf{v} = (x, y)$. Write $T(T(\mathbf{v})) = (u, w)$ and give $u$ and $w$ in terms of $x$ and $y$.

**Input:** $u =$
**Answer:** x+2
**Input:** $w =$
**Answer:** y+2

**Solution:**
**Step:** To apply $T$ twice, we put the output of the first application into the formula a second time. This $T$ adds a constant, so it is not linear and has no standard matrix; substituting is the only way.
**Step:** The first application gives $T(x, y) = (x + 1, y + 1)$.
**Step:** The second application adds $(1, 1)$ to that: $T(x + 1, y + 1) = (x + 2, y + 2)$. So $u = x + 2$ and $w = y + 2$.
**Step:** Check with $\mathbf{v} = (0, 0)$: $T(0, 0) = (1, 1)$ and $T(1, 1) = (2, 2)$, which agrees with the formula. The map is a translation, and two translations by $(1, 1)$ make one by $(2, 2)$.

---

:: id=compose-transformations-16 kp=compose-transformations d=2 section=composing-transformations-sec4
? **From Algebra Exercise Sheet "Linear Maps" #6(c).** Let $T$ be the rotation of the plane by $90^\circ$ counterclockwise about the origin, and let $\mathbf{v} = (x, y)$. Write $T(T(\mathbf{v})) = (u, w)$ and give $u$ and $w$ in terms of $x$ and $y$.

**Input:** $u =$
**Answer:** -x
**Input:** $w =$
**Answer:** -y

**Solution:**
**Step:** The matrix of $T$ is $A = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$, and applying $T$ twice multiplies by $A^2$.
**Step:** $A^2 = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} -1 & 0 \\ 0 & -1 \end{bmatrix}$.
**Step:** So $T(T(\mathbf{v})) = A^2\mathbf{v} = (-x, -y)$, that is $u = -x$ and $w = -y$. Two quarter turns make a half turn, which sends every vector to its negative.

---

:: id=compose-transformations-17 kp=compose-transformations d=3 section=composing-transformations-sec4
? **From Algebra Final Exam WS20/21 Q5(c).** Let $T$ be the rotation of the plane by $\dfrac{\pi}{4}$ radians counterclockwise about the origin. Find $T^2(3\mathbf{e}_1 - 2\mathbf{e}_2)$.

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} 2 \\ 3 \end{pmatrix}

**Solution:**
**Step:** Applying $T$ twice is the same as one rotation by twice the angle, since $R_\alpha R_\beta = R_{\alpha + \beta}$. So $T^2$ is the rotation by $\frac{\pi}{2}$, with matrix $\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$.
**Step:** The input vector is $3\mathbf{e}_1 - 2\mathbf{e}_2 = (3, -2)$.
**Step:** The image is $\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 3 \\ -2 \end{bmatrix} = \begin{bmatrix} 0\cdot 3 + (-1)(-2) \\ 1\cdot 3 + 0\cdot(-2) \end{bmatrix} = \begin{bmatrix} 2 \\ 3 \end{bmatrix}$.
**Step:** Check: $(3, -2)$ lies in the fourth quadrant and a quarter turn counterclockwise should bring it to the first quadrant, and $(2, 3)$ is there. The length is $\sqrt{13}$ before and after.

---

:: id=compose-transformations-18 kp=compose-transformations d=3 section=composing-transformations-sec4
? **From Algebra Midterm WS23/24.** Let $T$ be the rotation of the plane by $\dfrac{\pi}{6}$ radians counterclockwise about the origin. Is $T^2$ a rotation? Which statement is correct?

1. No, $T^2$ is a reflection, because applying $T$ twice reverses orientation.
2. Yes, $T^2$ is the rotation by $\dfrac{\pi}{3}$ radians counterclockwise.
3. Yes, $T^2$ is the rotation by $\dfrac{\pi}{12}$ radians counterclockwise.
4. No, the product of two rotation matrices is never a rotation matrix.
5. Yes, $T^2$ is the rotation by $\dfrac{\pi}{36}$ radians counterclockwise.

**Correct:** 2

**Solution:**
**Step:** $T^2$ has the matrix $R_{\pi/6}^2$, and rotating by an angle $\beta$ after rotating by an angle $\alpha$ is the rotation by $\alpha + \beta$, because $R_\alpha R_\beta = R_{\alpha + \beta}$. So $T^2$ is a rotation.
**Step:** Here $\alpha = \beta = \frac{\pi}{6}$, so $T^2$ is the rotation by $\frac{\pi}{6} + \frac{\pi}{6} = \frac{\pi}{3}$ counterclockwise (option 2). We can confirm with the matrix: $R_{\pi/6}^2$ has top-left entry $\cos^2\frac{\pi}{6} - \sin^2\frac{\pi}{6} = \frac34 - \frac14 = \frac12 = \cos\frac{\pi}{3}$.
**Step:** Options 3 and 5 fail because angles add; they are not halved or multiplied together.
**Step:** Options 1 and 4 fail because every rotation matrix has determinant $+1$, and so does a product of two of them. A reflection has determinant $-1$, so the product cannot be a reflection, and it is a rotation matrix.
