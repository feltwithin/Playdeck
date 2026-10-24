## Welcome

In Part 1 you learned that every linear map $T : \mathbb{R}^n \to \mathbb{R}^m$ has a standard matrix, whose columns are the images of $\mathbf{e}_1, \dots, \mathbf{e}_n$. This lesson uses that rule to build the matrices of the geometric maps of the plane: **rotations**, **reflections**, **stretches** and **shears**. Then it shows how to do one map after another (**composition**): the matrix of the combined map is a **product** of matrices, in a definite order.

Dr. Tran's exams ask for a rotation matrix almost every year: "Let $T$ rotate the plane by $\pi/4$. Find $T(\mathbf{e}_1)$, $T(\mathbf{e}_2)$ and the matrix. Find $T^2(3\mathbf{e}_1 - 2\mathbf{e}_2)$."

This is Part 2 of the series **Linear Maps**. It assumes Part 1, matrix multiplication, and the exact values of $\sin$ and $\cos$ at $30^\circ$, $45^\circ$ and $60^\circ$ (recapped below).

You will learn to:

- write the matrix of a rotation by any angle, and rotate vectors and shapes,
- read the angle of rotation off a rotation matrix,
- write the matrices of reflections, scalings, stretches, shears and projections,
- find the matrix of a map made of several steps (right-to-left order),
- apply a map twice, and recognise $R_\alpha R_\beta = R_{\alpha + \beta}$.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| rotation (counterclockwise / clockwise) | phép quay (ngược / cùng chiều kim đồng hồ) |
| reflection | phép đối xứng (phản xạ) |
| scaling, stretch | phép vị tự, phép co giãn |
| shear | phép trượt |
| projection | phép chiếu |
| composition | phép hợp thành |
| unit circle | đường tròn đơn vị |

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears. Cards titled **Worked Example** reveal one step at a time: try the next step yourself before you reveal it.

---

## The Big Picture

Here is the whole lesson on one card. Each idea uses only the ideas above it.

1. **Rotation matrix.** Turning the plane by $\theta$ counterclockwise sends $\mathbf{e}_1 \mapsto (\cos\theta, \sin\theta)$ and $\mathbf{e}_2 \mapsto (-\sin\theta, \cos\theta)$. So $R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$. Clockwise: use $-\theta$.
2. **Reading the angle.** The first column of a rotation matrix is $(\cos\theta, \sin\theta)$: the signs give the quadrant.
3. **Other maps.** Reflections, scalings, stretches, shears and projections: find where $\mathbf{e}_1$ and $\mathbf{e}_2$ go, and write those as columns.
4. **Composition.** "First $P$, then $Q$" has matrix $QP$: the first step is on the **right**.
5. **Powers.** $T$ twice has matrix $A^2$. Two rotations add their angles: $R_\alpha R_\beta = R_{\alpha + \beta}$.

---

## The Rotation Matrix

Let $T$ turn the whole plane about the origin by an angle $\theta$, **counterclockwise**. Rotations are linear (they keep the origin, and a turned sum is the sum of the turned vectors), so $T$ has a standard matrix. We need $T(\mathbf{e}_1)$ and $T(\mathbf{e}_2)$.

- $\mathbf{e}_1 = (1, 0)$ has length $1$. Turned by $\theta$, it is the point of the unit circle at angle $\theta$: $T(\mathbf{e}_1) = (\cos\theta, \sin\theta)$.
- $\mathbf{e}_2$ is $\mathbf{e}_1$ turned by $90^\circ$. So $T(\mathbf{e}_2)$ is $T(\mathbf{e}_1)$ turned by $90^\circ$: swap the entries and change the sign of the new first entry, $T(\mathbf{e}_2) = (-\sin\theta, \cos\theta)$.

These are the columns of the **rotation matrix**:

$$R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}.$$

**Clockwise** by $\theta$ means counterclockwise by $-\theta$. Since $\cos(-\theta) = \cos\theta$ and $\sin(-\theta) = -\sin\theta$: $R_{-\theta} = \begin{bmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta \end{bmatrix}$.

**Exact values:**

| $\theta$ | $0$ | $\frac{\pi}{6} = 30^\circ$ | $\frac{\pi}{4} = 45^\circ$ | $\frac{\pi}{3} = 60^\circ$ | $\frac{\pi}{2} = 90^\circ$ |
|---|---|---|---|---|---|
| $\cos\theta$ | $1$ | $\frac{\sqrt3}{2}$ | $\frac{\sqrt2}{2}$ | $\frac12$ | $0$ |
| $\sin\theta$ | $0$ | $\frac12$ | $\frac{\sqrt2}{2}$ | $\frac{\sqrt3}{2}$ | $1$ |

For other angles, use the reference angle and the quadrant signs. A $90^\circ$ counterclockwise turn is simply $(x, y) \mapsto (-y, x)$.

---

## Worked Example: Rotating a Vector

? Rotate $\mathbf{v} = (4, 2)$ by $120^\circ$ counterclockwise about the origin.

**Step:** The image is $R_{120^\circ}\mathbf{v}$. First the trigonometric values: $120^\circ$ is in the second quadrant, with reference angle $60^\circ$, so $\cos 120^\circ = -\tfrac12$ and $\sin 120^\circ = \tfrac{\sqrt3}{2}$.

**Step:** Fill in the matrix: $R_{120^\circ} = \begin{bmatrix} -\tfrac12 & -\tfrac{\sqrt3}{2} \\ \tfrac{\sqrt3}{2} & -\tfrac12 \end{bmatrix}$.

**Step:** First entry of $R\mathbf{v}$: $-\tfrac12 \cdot 4 - \tfrac{\sqrt3}{2} \cdot 2 = -2 - \sqrt3$.

**Step:** Second entry: $\tfrac{\sqrt3}{2} \cdot 4 - \tfrac12 \cdot 2 = 2\sqrt3 - 1$.

**Step:** Sanity check: $(4, 2)$ points at about $27^\circ$; after the turn it should point at about $147^\circ$, in the second quadrant. Indeed $-2 - \sqrt3 \approx -3.7 < 0$ and $2\sqrt3 - 1 \approx 2.5 > 0$ ✓. The length stays $\sqrt{20}$, as a rotation should keep it.

**Answer:** $R_{120^\circ}(4, 2) = \big(-2 - \sqrt3,\ 2\sqrt3 - 1\big)$.

---

## Check: The Rotation Matrix

? Rotate $(2, 2\sqrt3)$ by $60^\circ$ counterclockwise about the origin. Enter the image as a column vector.

**Answer:** $\begin{pmatrix} -2 \\ 2\sqrt{3} \end{pmatrix}$

**Explain:** $R_{60^\circ} = \begin{bmatrix} \tfrac12 & -\tfrac{\sqrt3}{2} \\ \tfrac{\sqrt3}{2} & \tfrac12 \end{bmatrix}$. First entry: $\tfrac12 \cdot 2 - \tfrac{\sqrt3}{2} \cdot 2\sqrt3 = 1 - 3 = -2$. Second: $\tfrac{\sqrt3}{2} \cdot 2 + \tfrac12 \cdot 2\sqrt3 = \sqrt3 + \sqrt3 = 2\sqrt3$. (The vector pointed at $60^\circ$ and now points at $120^\circ$; its length $4$ is unchanged.)

---

## Check: The Rotation Matrix

? Rotate $(4, -2)$ by $90^\circ$ counterclockwise. Enter the image as a column vector.

**Answer:** $\begin{pmatrix} 2 \\ 4 \end{pmatrix}$

**Explain:** $R_{90^\circ} = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$, so $(x, y) \mapsto (-y, x)$: $(4, -2) \mapsto (2, 4)$. Check with the dot product: $(4, -2) \cdot (2, 4) = 8 - 8 = 0$, so the two vectors are perpendicular ✓.

---

## Reading the Angle Off a Matrix

A matrix is a rotation matrix when it has the form $\begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$: equal diagonal entries, opposite off-diagonal entries, and first column of length $1$.

To find $\theta$:

1. Read the **first column**: top entry $= \cos\theta$, bottom entry $= \sin\theta$.
2. Use the signs to find the quadrant: $(+, +)$ first, $(-, +)$ second, $(-, -)$ third, $(+, -)$ fourth.
3. Use the exact values to get the reference angle, then place it in the quadrant.

A counterclockwise turn by $\theta$ is the same map as a clockwise turn by $360^\circ - \theta$, so both descriptions are correct.

**Example.** $\begin{bmatrix} -\tfrac{\sqrt3}{2} & \tfrac12 \\ -\tfrac12 & -\tfrac{\sqrt3}{2} \end{bmatrix}$: $\cos\theta = -\tfrac{\sqrt3}{2}$, $\sin\theta = -\tfrac12$, third quadrant, reference angle $30^\circ$. So $\theta = 210^\circ$ counterclockwise, or $150^\circ$ clockwise.

---

## Check: Reading the Angle

? Which transformation has the matrix $\begin{bmatrix} \tfrac12 & \tfrac{\sqrt3}{2} \\ -\tfrac{\sqrt3}{2} & \tfrac12 \end{bmatrix}$?

1. Rotation by $60^\circ$ counterclockwise
2. Rotation by $30^\circ$ clockwise
3. Rotation by $120^\circ$ counterclockwise
4. Rotation by $60^\circ$ clockwise
5. Reflection in the line $y = x$

**Correct:** 4

**Explain:** The first column is $(\cos\theta, \sin\theta) = \left(\tfrac12, -\tfrac{\sqrt3}{2}\right)$: cosine positive, sine negative, so the fourth quadrant, with reference angle $60^\circ$. So $\theta = -60^\circ$: a clockwise turn by $60^\circ$ (equivalently $300^\circ$ counterclockwise). Option 1 has the sign of $\sin$ the wrong way round. A reflection has determinant $-1$, but this matrix has determinant $\tfrac14 + \tfrac34 = 1$.

---

## Reflections, Scalings, Stretches, Shears and Projections

Every linear map has the images of the basis vectors as its columns. Ask "where do $\mathbf{e}_1$ and $\mathbf{e}_2$ go?" and the matrix writes itself.

| Map of $\mathbb{R}^2$ | $\mathbf{e}_1 \mapsto$ | $\mathbf{e}_2 \mapsto$ | Matrix |
|---|---|---|---|
| reflection in the $x$-axis | $(1, 0)$ | $(0, -1)$ | $\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$ |
| reflection in the $y$-axis | $(-1, 0)$ | $(0, 1)$ | $\begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}$ |
| reflection in $y = x$ | $(0, 1)$ | $(1, 0)$ | $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ |
| scaling by $k$ | $(k, 0)$ | $(0, k)$ | $\begin{bmatrix} k & 0 \\ 0 & k \end{bmatrix}$ |
| stretch by $k$ parallel to the $x$-axis | $(k, 0)$ | $(0, 1)$ | $\begin{bmatrix} k & 0 \\ 0 & 1 \end{bmatrix}$ |
| shear by $k$ parallel to the $x$-axis | $(1, 0)$ | $(k, 1)$ | $\begin{bmatrix} 1 & k \\ 0 & 1 \end{bmatrix}$ |
| projection onto the $x$-axis | $(1, 0)$ | $(0, 0)$ | $\begin{bmatrix} 1 & 0 \\ 0 & 0 \end{bmatrix}$ |

The same idea works in $\mathbb{R}^3$. The **reflection through the $xy$-plane** keeps $\mathbf{e}_1$ and $\mathbf{e}_2$ and flips $\mathbf{e}_3$: matrix $\operatorname{diag}(1, 1, -1)$. The **projection of $\mathbb{R}^3$ onto the $xy$-plane**, seen as a map $\mathbb{R}^3 \to \mathbb{R}^2$, is $(x, y, z) \mapsto (x, y)$, with matrix $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix}$.

Determinants tell the types apart: rotations have $\det = 1$, reflections $\det = -1$, shears $\det = 1$ (they keep areas), and projections $\det = 0$ (they flatten).

---

## Check: Reflections, Stretches and Shears

? Which matrix is the shear that keeps $\mathbf{e}_2$ fixed and sends $\mathbf{e}_1$ to $(1, 3)$?

1. $\begin{bmatrix} 1 & 3 \\ 0 & 1 \end{bmatrix}$
2. $\begin{bmatrix} 3 & 0 \\ 0 & 1 \end{bmatrix}$
3. $\begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix}$
4. $\begin{bmatrix} 1 & 0 \\ 0 & 3 \end{bmatrix}$
5. $\begin{bmatrix} 0 & 1 \\ 1 & 3 \end{bmatrix}$

**Correct:** 3

**Explain:** The columns are the images: the first column is $T(\mathbf{e}_1) = (1, 3)$ and the second is $T(\mathbf{e}_2) = (0, 1)$. This is a shear parallel to the $y$-axis. Option 1 is the shear that sends $\mathbf{e}_2$ to $(3, 1)$ instead. Options 2 and 4 are stretches.

---

## Check: Reflections, Stretches and Shears

? Enter the standard matrix of the reflection of $\mathbb{R}^3$ in the $yz$-plane (the plane $x = 0$).

**Answer:** $\begin{pmatrix} -1 & 0 & 0 \\ 0 & 1 & 0 \\ 0 & 0 & 1 \end{pmatrix}$

**Explain:** Points of the $yz$-plane stay put, so $\mathbf{e}_2$ and $\mathbf{e}_3$ are fixed. $\mathbf{e}_1$ is perpendicular to that plane, so it flips to $-\mathbf{e}_1$. The columns are $(-1, 0, 0)$, $(0, 1, 0)$, $(0, 0, 1)$: $(x, y, z) \mapsto (-x, y, z)$.

---

## Doing One Map After Another

Let $P$ act first and $Q$ second. A vector $\mathbf{v}$ goes to $P\mathbf{v}$, then to $Q(P\mathbf{v})$. Matrix multiplication is associative, so $Q(P\mathbf{v}) = (QP)\mathbf{v}$:

$$\text{first } P, \text{ then } Q \quad \Longrightarrow \quad \text{matrix } QP.$$

**The first step stands on the right**, next to $\mathbf{v}$, just as in the function notation $Q(P(\mathbf{v}))$. With three steps $P$, $Q$, $R$ in that order, the matrix is $RQP$.

The order matters, because in general $QP \neq PQ$. For example, "reflect in the $x$-axis, then rotate $90^\circ$ counterclockwise" is

$$R_{90^\circ}\,F_x = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix},$$

the reflection in $y = x$. In the other order, $F_x R_{90^\circ} = \begin{bmatrix} 0 & -1 \\ -1 & 0 \end{bmatrix}$, the reflection in $y = -x$: a different map.

**Images of a shape.** Put the corners of the shape as the columns of a matrix $X$. The image corners are the columns of $(QP)X$.

---

## Worked Example: The Image of the Unit Square

? A map first rotates the plane by $90^\circ$ clockwise, then stretches it by a factor $3$ parallel to the $y$-axis. Find its matrix and the images of the corners $(1, 0)$, $(1, 1)$, $(0, 1)$ of the unit square.

**Step:** The two matrices. The rotation by $90^\circ$ clockwise is $P = R_{-90^\circ} = \begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}$. The stretch is $Q = \begin{bmatrix} 1 & 0 \\ 0 & 3 \end{bmatrix}$.

**Step:** The rotation acts first, so it goes on the right: $QP = \begin{bmatrix} 1 & 0 \\ 0 & 3 \end{bmatrix}\begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ -3 & 0 \end{bmatrix}$.

**Step:** Put the corners in the columns of $X = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \end{bmatrix}$ and multiply: $QPX = \begin{bmatrix} 0 & 1 & 1 \\ -3 & -3 & 0 \end{bmatrix}$.

**Step:** Check one corner step by step: $(1, 1)$ is rotated clockwise to $(1, -1)$, then its $y$-entry is tripled: $(1, -3)$. That is the second column ✓.

**Step:** The corner $(0, 0)$ stays at the origin, as for every linear map.

**Answer:** Matrix $\begin{bmatrix} 0 & 1 \\ -3 & 0 \end{bmatrix}$; the corners go to $(0, -3)$, $(1, -3)$, $(1, 0)$.

---

## Check: Composition

? The matrix $\begin{bmatrix} 0 & a \\ b & 0 \end{bmatrix}$ represents the map that first rotates the plane by $90^\circ$ counterclockwise, then stretches it by a factor $3$ parallel to the $x$-axis, and finally reflects it in the $x$-axis. Find $a + b$.

**Answer:** $-4$

**Explain:** In order: $P = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$, $Q = \begin{bmatrix} 3 & 0 \\ 0 & 1 \end{bmatrix}$, $R = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$. The matrix is $RQP$. First $QP = \begin{bmatrix} 0 & -3 \\ 1 & 0 \end{bmatrix}$, then $RQP = \begin{bmatrix} 0 & -3 \\ -1 & 0 \end{bmatrix}$. So $a = -3$, $b = -1$ and $a + b = -4$. Check: $\mathbf{e}_1 \to (0, 1) \to (0, 1) \to (0, -1)$, the first column ✓.

---

## Check: Composition

? Let $P$ be the reflection in the $x$-axis and $Q$ the rotation by $90^\circ$ counterclockwise. Which statement is true?

1. "First $P$, then $Q$" has matrix $PQ$.
2. $QP = PQ$, so the order does not matter.
3. "First $P$, then $Q$" is the reflection in the line $y = x$.
4. "First $P$, then $Q$" is the rotation by $90^\circ$ clockwise.
5. "First $P$, then $Q$" has determinant $1$.

**Correct:** 3

**Explain:** The matrix is $QP$ (first step on the right), and $QP = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$, which swaps the coordinates: the reflection in $y = x$. Its determinant is $\det Q \cdot \det P = 1 \cdot (-1) = -1$, so it is a reflection, not a rotation. $PQ = \begin{bmatrix} 0 & -1 \\ -1 & 0 \end{bmatrix}$ is different.

---

## Applying a Map Twice

If $T$ has matrix $A$, then $T(T(\mathbf{v})) = A(A\mathbf{v}) = A^2\mathbf{v}$: the map $T^2 = T \circ T$ has matrix $A^2$. In the same way $T^k$ has matrix $A^k$.

For rotations there is a shortcut. Turning by $\beta$ and then by $\alpha$ turns by $\alpha + \beta$:

$$R_\alpha R_\beta = R_{\alpha + \beta}, \qquad (R_\theta)^k = R_{k\theta}.$$

So applying a rotation by $\tfrac{\pi}{6}$ twice is the rotation by $\tfrac{\pi}{3}$, and four times $\tfrac{\pi}{4}$ is a half turn: $(R_{\pi/4})^4 = R_\pi = -I$.

**Maps that are not linear** have no matrix. To apply them twice, substitute: if $T(\mathbf{v}) = \mathbf{v} + (1, 1)$, then $T(T(\mathbf{v})) = (\mathbf{v} + (1, 1)) + (1, 1) = \mathbf{v} + (2, 2)$.

---

## Worked Example: A Rotation Applied Twice

? Let $T$ rotate the plane by $\tfrac{\pi}{3}$ counterclockwise. Find the matrix of $T^2$ and describe $T^2$.

**Step:** $T$ has matrix $A = \begin{bmatrix} \tfrac12 & -\tfrac{\sqrt3}{2} \\ \tfrac{\sqrt3}{2} & \tfrac12 \end{bmatrix}$, and $T^2$ has matrix $A^2$.

**Step:** Top row of $A^2$: $\tfrac12 \cdot \tfrac12 + \left(-\tfrac{\sqrt3}{2}\right) \cdot \tfrac{\sqrt3}{2} = \tfrac14 - \tfrac34 = -\tfrac12$, and $\tfrac12 \cdot \left(-\tfrac{\sqrt3}{2}\right) + \left(-\tfrac{\sqrt3}{2}\right) \cdot \tfrac12 = -\tfrac{\sqrt3}{2}$.

**Step:** In the same way the bottom row is $\left(\tfrac{\sqrt3}{2}, -\tfrac12\right)$. So $A^2 = \begin{bmatrix} -\tfrac12 & -\tfrac{\sqrt3}{2} \\ \tfrac{\sqrt3}{2} & -\tfrac12 \end{bmatrix}$.

**Step:** Read the angle: $\cos\theta = -\tfrac12$, $\sin\theta = \tfrac{\sqrt3}{2}$, second quadrant, so $\theta = \tfrac{2\pi}{3}$.

**Step:** This agrees with the shortcut $R_{\pi/3}R_{\pi/3} = R_{2\pi/3}$.

**Answer:** $T^2$ is the rotation by $\tfrac{2\pi}{3}$ counterclockwise, with matrix $\begin{bmatrix} -\tfrac12 & -\tfrac{\sqrt3}{2} \\ \tfrac{\sqrt3}{2} & -\tfrac12 \end{bmatrix}$.

---

## Check: Applying a Map Twice

? Let $T$ rotate the plane by $\tfrac{\pi}{4}$ counterclockwise. Find $T^4(3, 1)$, that is, $T$ applied four times, as a column vector.

**Answer:** $\begin{pmatrix} -3 \\ -1 \end{pmatrix}$

**Explain:** Four turns by $\tfrac{\pi}{4}$ make one turn by $\pi$: $(R_{\pi/4})^4 = R_\pi = \begin{bmatrix} -1 & 0 \\ 0 & -1 \end{bmatrix} = -I$. So $T^4(3, 1) = (-3, -1)$. No square roots are needed.

---

## Exam Warm-up

The next checks are from Dr. Tran's exercise sheet "Linear Maps", the final exam WS20/21 and the midterm.

1. Rotation by $\varphi$: columns $(\cos\varphi, \sin\varphi)$ and $(-\sin\varphi, \cos\varphi)$.
2. For $T^2$ of a rotation, double the angle before you compute anything.
3. In compositions, the first step goes on the right.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Linear Maps" #3(d).** Which is the standard matrix of the rotation of the plane by the angle $\varphi$ (counterclockwise)?

1. $\begin{bmatrix} \cos\varphi & \sin\varphi \\ -\sin\varphi & \cos\varphi \end{bmatrix}$
2. $\begin{bmatrix} \sin\varphi & -\cos\varphi \\ \cos\varphi & \sin\varphi \end{bmatrix}$
3. $\begin{bmatrix} \cos\varphi & -\sin\varphi \\ \sin\varphi & \cos\varphi \end{bmatrix}$
4. $\begin{bmatrix} \cos\varphi & \sin\varphi \\ \sin\varphi & -\cos\varphi \end{bmatrix}$
5. $\begin{bmatrix} \cos\varphi & 0 \\ 0 & \sin\varphi \end{bmatrix}$

**Correct:** 3

**Explain:** The columns are $T(\mathbf{e}_1) = (\cos\varphi, \sin\varphi)$ and $T(\mathbf{e}_2) = (-\sin\varphi, \cos\varphi)$. Option 1 is the clockwise rotation (its rows are option 3's columns). Option 4 has determinant $-1$: it is a reflection.

---

## Check: Exam Warm-up

? **From Algebra Final Exam WS20/21 Q5(a), (b).** Let $T$ rotate the plane by $\tfrac{\pi}{4}$ counterclockwise. Enter the standard matrix of $T$.

**Answer:** $\begin{pmatrix} \frac{\sqrt{2}}{2} & -\frac{\sqrt{2}}{2} \\ \frac{\sqrt{2}}{2} & \frac{\sqrt{2}}{2} \end{pmatrix}$

**Explain:** $T(\mathbf{e}_1) = (\cos\tfrac{\pi}{4}, \sin\tfrac{\pi}{4}) = \left(\tfrac{\sqrt2}{2}, \tfrac{\sqrt2}{2}\right)$ and $T(\mathbf{e}_2) = (-\sin\tfrac{\pi}{4}, \cos\tfrac{\pi}{4}) = \left(-\tfrac{\sqrt2}{2}, \tfrac{\sqrt2}{2}\right)$. These are the columns.

---

## Check: Exam Warm-up

? **From Algebra Final Exam WS20/21 Q5(c).** With $T$ the rotation by $\tfrac{\pi}{4}$, compute $T^2(3\mathbf{e}_1 - 2\mathbf{e}_2)$ as a column vector.

**Answer:** $\begin{pmatrix} 2 \\ 3 \end{pmatrix}$

**Explain:** $T^2 = R_{\pi/4}R_{\pi/4} = R_{\pi/2}$, the $90^\circ$ turn $(x, y) \mapsto (-y, x)$. And $3\mathbf{e}_1 - 2\mathbf{e}_2 = (3, -2)$. So $T^2(3, -2) = (2, 3)$. No $\sqrt2$ appears if you double the angle first.

---

## Check: Exam Warm-up

? **From Algebra Midterm WS23/24.** Let $T$ rotate the plane by $\tfrac{\pi}{6}$ counterclockwise. Find $T(3, -2)$ as a column vector.

**Answer:** $\begin{pmatrix} \frac{3\sqrt{3}}{2} + 1 \\ \frac{3}{2} - \sqrt{3} \end{pmatrix}$

**Explain:** $R_{\pi/6} = \begin{bmatrix} \tfrac{\sqrt3}{2} & -\tfrac12 \\ \tfrac12 & \tfrac{\sqrt3}{2} \end{bmatrix}$. First entry: $\tfrac{\sqrt3}{2} \cdot 3 - \tfrac12 \cdot (-2) = \tfrac{3\sqrt3}{2} + 1$. Second: $\tfrac12 \cdot 3 + \tfrac{\sqrt3}{2} \cdot (-2) = \tfrac32 - \sqrt3$.

---

## Check: Exam Warm-up

? **From Algebra Midterm WS23/24.** Find the image of $(-2, 3)$ under the rotation by $45^\circ$ counterclockwise, as a column vector.

**Answer:** $\begin{pmatrix} -\frac{5\sqrt{2}}{2} \\ \frac{\sqrt{2}}{2} \end{pmatrix}$

**Explain:** $R_{45^\circ} = \tfrac{\sqrt2}{2}\begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}$. Then $R(-2, 3) = \tfrac{\sqrt2}{2}(-2 - 3,\ -2 + 3) = \tfrac{\sqrt2}{2}(-5, 1) = \left(-\tfrac{5\sqrt2}{2}, \tfrac{\sqrt2}{2}\right)$.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Linear Maps" #6 (also "Linear Algebra" #64).** Find $T(T(\mathbf{v}))$ for (a) $T(\mathbf{v}) = -\mathbf{v}$, (b) $T(\mathbf{v}) = \mathbf{v} + (1, 1)$, (c) $T$ = rotation by $90^\circ$.

1. (a) $\mathbf{v}$; (b) $\mathbf{v} + (2, 2)$; (c) $-\mathbf{v}$
2. (a) $-\mathbf{v}$; (b) $\mathbf{v} + (1, 1)$; (c) $\mathbf{v}$
3. (a) $\mathbf{v}$; (b) $\mathbf{v} + (1, 1)$; (c) $-\mathbf{v}$
4. (a) $\mathbf{v}$; (b) $2\mathbf{v} + (2, 2)$; (c) $\mathbf{v}$
5. (a) $-\mathbf{v}$; (b) $\mathbf{v} + (2, 2)$; (c) $-\mathbf{v}$

**Correct:** 1

**Explain:** (a) $T(-\mathbf{v}) = -(-\mathbf{v}) = \mathbf{v}$. (b) $T$ is not linear, so substitute: $T(\mathbf{v} + (1, 1)) = \mathbf{v} + (1, 1) + (1, 1) = \mathbf{v} + (2, 2)$. (c) Two $90^\circ$ turns make a half turn, $R_{180^\circ} = -I$, so $T(T(\mathbf{v})) = -\mathbf{v}$.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Linear Maps" #3(a).** Enter the standard matrix of the projection of $\mathbb{R}^3$ onto the $xy$-plane, as a map $\mathbb{R}^3 \to \mathbb{R}^2$, $(x, y, z) \mapsto (x, y)$.

**Answer:** $\begin{pmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \end{pmatrix}$

**Explain:** $\mathbf{e}_1 \mapsto (1, 0)$, $\mathbf{e}_2 \mapsto (0, 1)$, $\mathbf{e}_3 \mapsto (0, 0)$: these are the three columns of a $2 \times 3$ matrix. (Seen as a map $\mathbb{R}^3 \to \mathbb{R}^3$, $(x, y, z) \mapsto (x, y, 0)$, it would be $\operatorname{diag}(1, 1, 0)$; and #3(b), the reflection through the $xy$-plane, is $\operatorname{diag}(1, 1, -1)$.)

---

## Wrap-Up

Your cheat sheet for this lesson:

- **Rotation** by $\theta$ counterclockwise: $R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$; clockwise: use $-\theta$. $90^\circ$: $(x, y) \mapsto (-y, x)$.
- **Angle from a matrix:** first column $= (\cos\theta, \sin\theta)$; signs give the quadrant.
- **Other maps:** columns $=$ images of $\mathbf{e}_1, \mathbf{e}_2$ (and $\mathbf{e}_3$). Reflections in the axes: $\operatorname{diag}(1, -1)$, $\operatorname{diag}(-1, 1)$; in $y = x$: swap. Shear: $\begin{bmatrix} 1 & k \\ 0 & 1 \end{bmatrix}$ or $\begin{bmatrix} 1 & 0 \\ k & 1 \end{bmatrix}$. Projection onto the $xy$-plane: $\begin{bmatrix} 1 & 0 & 0 \\ 0 & 1 & 0 \end{bmatrix}$.
- **Determinants:** rotation $1$, reflection $-1$, shear $1$, projection $0$.
- **Composition:** first $P$, then $Q$ $\Rightarrow$ $QP$. Three steps: $RQP$. Order matters.
- **Powers:** $T^k \leftrightarrow A^k$; $R_\alpha R_\beta = R_{\alpha + \beta}$. Non-linear maps: substitute.

Next up: **Linear Maps, Part 3: Kernel, Image and Rank–Nullity.**

---

## Check: Final

? A map first rotates the plane by $90^\circ$ counterclockwise, then reflects it in the $y$-axis. Which single transformation is it?

1. Rotation by $90^\circ$ clockwise
2. Reflection in the line $y = -x$
3. Reflection in the $x$-axis
4. Rotation by $180^\circ$
5. Reflection in the line $y = x$

**Correct:** 5

**Explain:** First $P = R_{90^\circ} = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$, then $Q = \begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}$. The matrix is $QP = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$, which swaps $x$ and $y$: the reflection in $y = x$. Check with $\mathbf{e}_1$: rotated to $(0, 1)$, then reflected in the $y$-axis it stays $(0, 1)$ ✓. Option 2 is the answer for the opposite order, $PQ$.
