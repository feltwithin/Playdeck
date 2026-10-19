---
topic: composing-transformations
title: Combining linear transformations
order: 730
kps:
  - key: compose-transformations
    title: "Combining rotations, reflections, stretches, scalings and shears: the matrix of the combined map and the image of a shape"
    prerequisites: [rotations/rotation-matrix, matrix-multiplication/multiply-matrices]
---

# Lesson: full
:: id=composing-transformations-lesson minutes=32 title="Combining linear transformations"

## The basic plane transformations
:: role=tutorial kp=compose-transformations

Every linear map of the plane has a standard matrix whose columns are the images of $\mathbf{i}$ and $\mathbf{j}$. Using this rule, the usual building blocks have these matrices:

**Rotation** by $\theta$ counterclockwise: $\begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$ (clockwise: use $-\theta$).

**Reflection in the $x$-axis:** $\begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$ (it keeps $\mathbf{i}$ and flips $\mathbf{j}$). **Reflection in the $y$-axis:** $\begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}$. **Reflection in the line $y = x$:** $\begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$ (it swaps $\mathbf{i}$ and $\mathbf{j}$).

**Scaling** by $k$ about the origin: $\begin{bmatrix} k & 0 \\ 0 & k \end{bmatrix}$. **Stretch** by $k$ parallel to the $x$-axis: $\begin{bmatrix} k & 0 \\ 0 & 1 \end{bmatrix}$, and parallel to the $y$-axis: $\begin{bmatrix} 1 & 0 \\ 0 & k \end{bmatrix}$.

**Shear** with factor $k$ parallel to the $x$-axis: $\begin{bmatrix} 1 & k \\ 0 & 1 \end{bmatrix}$ (it keeps $\mathbf{i}$ and slides $\mathbf{j}$ sideways to $(k, 1)$). Parallel to the $y$-axis: $\begin{bmatrix} 1 & 0 \\ k & 1 \end{bmatrix}$ (it keeps $\mathbf{j}$ and lifts $\mathbf{i}$ to $(1, k)$).

---

:: role=check kp=compose-transformations id=composing-transformations-check-0
? Write the matrix of the shear with factor $3$ parallel to the $y$-axis.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 1 & 0 \\ 3 & 1 \end{pmatrix}

**Solution:**
**Step:** A shear parallel to the $y$-axis keeps $\mathbf{j}$ fixed and lifts $\mathbf{i}$ by $k$ in the $y$-direction. So $T(\mathbf{i}) = (1, 3)$ and $T(\mathbf{j}) = (0, 1)$, and these columns give the matrix with rows $(1, 0)$ and $(3, 1)$.

---

## Doing one map after another
:: role=tutorial kp=compose-transformations

Suppose $P$ is applied first and $Q$ second. A vector $\mathbf{v}$ goes to $P\mathbf{v}$, and then to $Q(P\mathbf{v})$. By associativity of matrix multiplication, $Q(P\mathbf{v}) = (QP)\mathbf{v}$, so the single matrix

$$QP$$

does both steps at once. **The matrix of the step applied first is on the right.** Read the product from right to left, the way a function $Q(P(\mathbf{v}))$ is read: $P$ acts on $\mathbf{v}$ first. The order matters, because $QP$ and $PQ$ are usually different matrices. With three steps $P, Q, R$ in that order, the matrix is $RQP$.

---

:: role=check kp=compose-transformations id=composing-transformations-check-0b
? A map first rotates the plane by $90^\circ$ counterclockwise, and then reflects it in the $y$-axis. Find its matrix.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 0 & 1 \\ 1 & 0 \end{pmatrix}

**Solution:**
**Step:** The rotation first is $P = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$ and the reflection second is $Q = \begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}$, so the combined matrix is $QP$ with the first step on the right: $QP = \begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ 1 & 0 \end{bmatrix}$, which swaps the coordinates.

---

## Example: the image of the unit square
:: role=example kp=compose-transformations id=composing-transformations-sec1

A map rotates the plane by $90^\circ$ clockwise, and then stretches it by a factor of $3$ parallel to the $y$-axis. Find the images of the vertices $(1, 0)$, $(1, 1)$ and $(0, 1)$ of the unit square (the vertex $(0, 0)$ stays at the origin). Enter them as the columns of a $2 \times 3$ matrix.

**Step 1: the two matrices.** The rotation by $90^\circ$ clockwise is $P = \begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}$ (use $\theta = -90^\circ$). The stretch by $3$ parallel to the $y$-axis is $Q = \begin{bmatrix} 1 & 0 \\ 0 & 3 \end{bmatrix}$.

**Step 2: the combined matrix.** The rotation is applied first, so it goes on the right:

$$QP = \begin{bmatrix} 1 & 0 \\ 0 & 3 \end{bmatrix}\begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ -3 & 0 \end{bmatrix}.$$

**Step 3: apply it to all three vertices.** Put the vertices as the columns of $X = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \end{bmatrix}$ and multiply:

$$QPX = \begin{bmatrix} 0 & 1 \\ -3 & 0 \end{bmatrix}\begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \end{bmatrix} = \begin{bmatrix} 0 & 1 & 1 \\ -3 & -3 & 0 \end{bmatrix}.$$

**Step 4: a check by following one vertex.** $(1, 1)$ is first rotated clockwise to $(1, -1)$, and then the $y$-entry is stretched by $3$ to give $(1, -3)$. That is the second column.

---

:: role=check kp=compose-transformations id=composing-transformations-check-1a
? A map rotates the plane by $90^\circ$ counterclockwise, and then stretches it by a factor of $2$ parallel to the $x$-axis. Find the images of the unit square's vertices $(1, 0)$, $(1, 1)$ and $(0, 1)$, as the columns of a $2 \times 3$ matrix.

Enter a $2 \times 3$ matrix.

**Answer:** \begin{pmatrix} 0 & -2 & -2 \\ 1 & 1 & 0 \end{pmatrix}

**Solution:**
**Step:** With $P = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$ applied first and $Q = \begin{bmatrix} 2 & 0 \\ 0 & 1 \end{bmatrix}$ second, the combined matrix is $QP = \begin{bmatrix} 0 & -2 \\ 1 & 0 \end{bmatrix}$. Multiplying by $X = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \end{bmatrix}$ gives the columns $(0, 1)$, $(-2, 1)$ and $(-2, 0)$.

---

:: role=check kp=compose-transformations id=composing-transformations-check-1b
? A map shears the plane with factor $2$ parallel to the $x$-axis, and then rotates it by $90^\circ$ clockwise. Find the images of the unit square's vertices $(1, 0)$, $(1, 1)$ and $(0, 1)$, as the columns of a $2 \times 3$ matrix.

Enter a $2 \times 3$ matrix.

**Answer:** \begin{pmatrix} 0 & 1 & 1 \\ -1 & -3 & -2 \end{pmatrix}

**Solution:**
**Step:** The shear is applied first, $P = \begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}$, and the rotation second, $Q = \begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}$, so the combined matrix is $QP = \begin{bmatrix} 0 & 1 \\ -1 & -2 \end{bmatrix}$. Multiplying by $X = \begin{bmatrix} 1 & 1 & 0 \\ 0 & 1 & 1 \end{bmatrix}$ gives the columns $(0, -1)$, $(1, -3)$ and $(1, -2)$. For example, $(1, 1)$ shears to $(3, 1)$ and then rotates clockwise to $(1, -3)$.

---

## Example: the matrix of a two-step map
:: role=example kp=compose-transformations id=composing-transformations-sec2

Find the matrix of the map that first rotates the plane by $\dfrac{\pi}{3}$ radians clockwise, and then stretches it by a factor of $4$ parallel to the $y$-axis.

**Step 1: name the steps in order.** $P$ is the rotation (first) and $Q$ is the stretch (second), and the combined matrix is $QP$.

**Step 2: the rotation matrix.** A clockwise turn by $\tfrac{\pi}{3}$ is $R_{-\pi/3} = \begin{bmatrix} \cos\tfrac{\pi}{3} & \sin\tfrac{\pi}{3} \\ -\sin\tfrac{\pi}{3} & \cos\tfrac{\pi}{3} \end{bmatrix}$, so $P = \begin{bmatrix} \tfrac12 & \tfrac{\sqrt3}{2} \\ -\tfrac{\sqrt3}{2} & \tfrac12 \end{bmatrix}$.

**Step 3: the stretch matrix.** $Q = \begin{bmatrix} 1 & 0 \\ 0 & 4 \end{bmatrix}$.

**Step 4: multiply.** Multiplying by $Q$ on the left multiplies the second row of $P$ by $4$ and leaves the first row alone:

$$QP = \begin{bmatrix} \tfrac12 & \tfrac{\sqrt3}{2} \\ -2\sqrt3 & 2 \end{bmatrix}.$$

**Step 5: a check.** The first column of $QP$ is the image of $\mathbf{i}$. Rotating $\mathbf{i}$ clockwise by $60^\circ$ gives $\big(\tfrac12, -\tfrac{\sqrt3}{2}\big)$, and the stretch multiplies the $y$-entry by $4$, giving $\big(\tfrac12, -2\sqrt3\big)$. That is the first column.

---

:: role=check kp=compose-transformations id=composing-transformations-check-2a
? Find the matrix of the map that first rotates the plane by $\dfrac{\pi}{6}$ radians counterclockwise, and then stretches it by a factor of $5$ parallel to the $x$-axis.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} \frac{5\sqrt{3}}{2} & -\frac{5}{2} \\ \frac{1}{2} & \frac{\sqrt{3}}{2} \end{pmatrix}

**Solution:**
**Step:** The rotation is $P = \begin{bmatrix} \tfrac{\sqrt3}{2} & -\tfrac12 \\ \tfrac12 & \tfrac{\sqrt3}{2} \end{bmatrix}$ and the stretch is $Q = \begin{bmatrix} 5 & 0 \\ 0 & 1 \end{bmatrix}$. The product $QP$ multiplies the **first** row of $P$ by $5$ and leaves the second alone, so $QP = \begin{bmatrix} \tfrac{5\sqrt3}{2} & -\tfrac52 \\ \tfrac12 & \tfrac{\sqrt3}{2} \end{bmatrix}$.

---

:: role=check kp=compose-transformations id=composing-transformations-check-2b
? Find the matrix of the map that first shears the plane with factor $2$ parallel to the $x$-axis, and then reflects it in the $y$-axis.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} -1 & -2 \\ 0 & 1 \end{pmatrix}

**Solution:**
**Step:** The shear is first, $P = \begin{bmatrix} 1 & 2 \\ 0 & 1 \end{bmatrix}$, and the reflection is second, $Q = \begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}$. Then $QP$ flips the sign of the first row of $P$, giving $\begin{bmatrix} -1 & -2 \\ 0 & 1 \end{bmatrix}$.

---

## Example: three steps and an unknown entry
:: role=example kp=compose-transformations id=composing-transformations-sec3

The matrix $\begin{bmatrix} 0 & a \\ b & 0 \end{bmatrix}$ represents the map that rotates the plane by $\dfrac{\pi}{2}$ radians clockwise, then stretches it by a factor of $2$ parallel to the $y$-axis, and finally reflects it in the $y$-axis. Find $a + b$.

**Step 1: the order.** With $P$ the rotation, $Q$ the stretch and $R$ the reflection, in that order, the combined matrix is $RQP$.

**Step 2: the three matrices.** $P = \begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix}$, $Q = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}$ and $R = \begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}$.

**Step 3: multiply the first two.** $QP = \begin{bmatrix} 1 & 0 \\ 0 & 2 \end{bmatrix}\begin{bmatrix} 0 & 1 \\ -1 & 0 \end{bmatrix} = \begin{bmatrix} 0 & 1 \\ -2 & 0 \end{bmatrix}$.

**Step 4: multiply by the last.** $R(QP) = \begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}\begin{bmatrix} 0 & 1 \\ -2 & 0 \end{bmatrix} = \begin{bmatrix} 0 & -1 \\ -2 & 0 \end{bmatrix}$.

**Step 5: read off $a$ and $b$.** Comparing with $\begin{bmatrix} 0 & a \\ b & 0 \end{bmatrix}$, $a = -1$ and $b = -2$, so $a + b = -3$.

---

:: role=check kp=compose-transformations id=composing-transformations-check-3a
? The matrix $\begin{bmatrix} 0 & a \\ b & 0 \end{bmatrix}$ represents the map that rotates the plane by $\dfrac{\pi}{2}$ radians counterclockwise, then stretches it by a factor of $3$ parallel to the $x$-axis, and finally reflects it in the $x$-axis. Find $a + b$.

**Answer:** -4

**Solution:**
**Step:** The matrices in order are $P = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}$, $Q = \begin{bmatrix} 3 & 0 \\ 0 & 1 \end{bmatrix}$ and $R = \begin{bmatrix} 1 & 0 \\ 0 & -1 \end{bmatrix}$. Then $QP = \begin{bmatrix} 0 & -3 \\ 1 & 0 \end{bmatrix}$ and $RQP = \begin{bmatrix} 0 & -3 \\ -1 & 0 \end{bmatrix}$, so $a = -3$, $b = -1$ and $a + b = -4$.

---

:: role=check kp=compose-transformations id=composing-transformations-check-3b
? The matrix $\dfrac{1}{\sqrt2}\begin{bmatrix} a & 1 \\ b & -2 \end{bmatrix}$ represents the map that rotates the plane by $\dfrac{\pi}{4}$ radians counterclockwise, then shears it with factor $3$ parallel to the $y$-axis, and finally reflects it in the $y$-axis. Find $a + b$.

**Answer:** 3

**Solution:**
**Step:** With $P = \frac{1}{\sqrt2}\begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}$, $Q = \begin{bmatrix} 1 & 0 \\ 3 & 1 \end{bmatrix}$ and $R = \begin{bmatrix} -1 & 0 \\ 0 & 1 \end{bmatrix}$: $QP = \frac{1}{\sqrt2}\begin{bmatrix} 1 & -1 \\ 4 & -2 \end{bmatrix}$ and $RQP = \frac{1}{\sqrt2}\begin{bmatrix} -1 & 1 \\ 4 & -2 \end{bmatrix}$. This matches the given form with $a = -1$ and $b = 4$, so $a + b = 3$.

---

## Applying a map twice
:: role=tutorial kp=compose-transformations

A map can be combined with itself. If $T$ has standard matrix $A$, then $T(T(\mathbf{v})) = A(A\mathbf{v}) = A^2\mathbf{v}$, so $T^2$ has the matrix $A^2$. Two rotations by the same angle combine to a rotation by twice the angle, and in general $R_\alpha R_\beta = R_{\alpha + \beta}$. If $T$ is not linear (for instance it adds a constant), it has no matrix, and we simply substitute the output of the first application into the formula a second time.

---

## Example: a map applied twice
:: role=example kp=compose-transformations id=composing-transformations-sec4

Let $T$ be the rotation of the plane by $\dfrac{\pi}{3}$ radians counterclockwise. Find the matrix of $T^2$ and describe it.

**Step 1: the matrix of $T$.** $A = \begin{bmatrix} \tfrac12 & -\tfrac{\sqrt3}{2} \\ \tfrac{\sqrt3}{2} & \tfrac12 \end{bmatrix}$, and the matrix of $T^2$ is $A^2$.

**Step 2: multiply.** The top-left entry is $\tfrac12\cdot\tfrac12 + \left(-\tfrac{\sqrt3}{2}\right)\tfrac{\sqrt3}{2} = \tfrac14 - \tfrac34 = -\tfrac12$. The top-right entry is $\tfrac12\left(-\tfrac{\sqrt3}{2}\right) + \left(-\tfrac{\sqrt3}{2}\right)\tfrac12 = -\tfrac{\sqrt3}{2}$. In the same way the bottom row is $\left(\tfrac{\sqrt3}{2}, -\tfrac12\right)$.

**Step 3: the result.**

$$A^2 = \begin{bmatrix} -\tfrac12 & -\tfrac{\sqrt3}{2} \\ \tfrac{\sqrt3}{2} & -\tfrac12 \end{bmatrix}.$$

**Step 4: describe it.** Here $\cos\theta = -\tfrac12$ and $\sin\theta = \tfrac{\sqrt3}{2}$, which is $\theta = \tfrac{2\pi}{3}$. So $T^2$ is the rotation by $\tfrac{2\pi}{3}$ radians counterclockwise, twice the angle of $T$, as expected.

---

:: role=check kp=compose-transformations id=composing-transformations-check-4a
? Let $T$ be the rotation of the plane by $90^\circ$ counterclockwise about the origin. Find $T(T(\mathbf{v}))$ for $\mathbf{v} = (2, 5)$.

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} -2 \\ -5 \end{pmatrix}

**Solution:**
**Step:** Two quarter turns make a half turn, so $T^2$ is the rotation by $180^\circ$, which sends every vector to its negative. Using matrices, $\begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}^2 = \begin{bmatrix} -1 & 0 \\ 0 & -1 \end{bmatrix}$, so $T(T(2, 5)) = (-2, -5)$.

---

:: role=check kp=compose-transformations id=composing-transformations-check-4b
? Let $T$ be the rotation of the plane by $\dfrac{\pi}{4}$ radians counterclockwise. Find the standard matrix of $T^2$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}

**Solution:**
**Step:** Two rotations by $\tfrac{\pi}{4}$ combine into one rotation by $\tfrac{\pi}{2}$, because $R_\alpha R_\beta = R_{\alpha + \beta}$. The matrix of the rotation by $\tfrac{\pi}{2}$ has $\cos = 0$ and $\sin = 1$, so it has rows $(0, -1)$ and $(1, 0)$.

---

# Lesson: recap
:: id=composing-transformations-recap minutes=4 title="Recap: combining linear transformations"

## Combining maps in one minute
:: role=tutorial kp=compose-transformations

Basic matrices: rotation $R_\theta$, reflections $\operatorname{diag}(1,-1)$ ($x$-axis), $\operatorname{diag}(-1,1)$ ($y$-axis) and $\begin{bmatrix} 0&1\\1&0 \end{bmatrix}$ ($y = x$), scaling $kI$, stretches $\operatorname{diag}(k,1)$ and $\operatorname{diag}(1,k)$, shears $\begin{bmatrix} 1&k\\0&1 \end{bmatrix}$ and $\begin{bmatrix} 1&0\\k&1 \end{bmatrix}$. If $P$ is applied first, then $Q$, then $R$, the combined matrix is $RQP$ (first step on the right). The image of a shape is $RQP$ times the matrix of its vertices. Applying $T$ twice has matrix $A^2$, and $R_\alpha R_\beta = R_{\alpha+\beta}$.

**Fresh example.** Reflect in the $x$-axis, then stretch by $2$ parallel to the $x$-axis: $\begin{bmatrix} 2&0\\0&1 \end{bmatrix}\begin{bmatrix} 1&0\\0&-1 \end{bmatrix} = \begin{bmatrix} 2&0\\0&-1 \end{bmatrix}$.
