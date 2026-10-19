---
topic: rotations
title: Rotations as linear transformations
order: 720
kps:
  - key: rotation-matrix
    title: "The rotation matrix: rotating vectors and triangles about the origin, and reading the angle and direction off a rotation matrix"
    prerequisites: [standard-matrix/standard-matrix, vector-components-2d/components-from-angle]
---

# Lesson: full
:: id=rotations-lesson minutes=28 title="Rotations as linear transformations"

## Where a rotation sends $\mathbf{i}$ and $\mathbf{j}$
:: role=tutorial kp=rotation-matrix

Turning the whole plane about the origin by an angle $\theta$ counterclockwise is a linear map: it keeps the origin fixed, and it turns a sum of vectors into the sum of the turned vectors. So it has a standard matrix, and the standard matrix is built from the images of $\mathbf{i}$ and $\mathbf{j}$.

![The vector i rotated by theta to i' = (cos theta, sin theta), and j rotated to j' = (-sin theta, cos theta)](https://posh-nightingale-269.convex.site/dojo/figures/7dae3514a88b3b6b.svg)

The vector $\mathbf{i} = (1, 0)$ has length $1$, so after turning by $\theta$ it is the point of the unit circle at angle $\theta$:

$$T(\mathbf{i}) = \begin{bmatrix} \cos\theta \\ \sin\theta \end{bmatrix}.$$

The vector $\mathbf{j}$ is $\mathbf{i}$ turned by another $90^\circ$, so its image is $T(\mathbf{i})$ turned by $90^\circ$, which swaps the entries and flips one sign:

$$T(\mathbf{j}) = \begin{bmatrix} -\sin\theta \\ \cos\theta \end{bmatrix}.$$

Putting these two columns side by side gives the **rotation matrix** for a counterclockwise turn by $\theta$:

$$R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}.$$

For a **clockwise** turn by $\theta$ we use the angle $-\theta$. Since $\cos(-\theta) = \cos\theta$ and $\sin(-\theta) = -\sin\theta$, this gives

$$R_{-\theta} = \begin{bmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta \end{bmatrix}.$$

Exact values you will need: for $\theta = 0^\circ, 30^\circ, 45^\circ, 60^\circ, 90^\circ$ (that is $0, \frac{\pi}{6}, \frac{\pi}{4}, \frac{\pi}{3}, \frac{\pi}{2}$), $\cos\theta$ is $1, \frac{\sqrt3}{2}, \frac{\sqrt2}{2}, \frac12, 0$ and $\sin\theta$ is $0, \frac12, \frac{\sqrt2}{2}, \frac{\sqrt3}{2}, 1$. Other angles follow by reflecting into the right quadrant and fixing the signs.

---

:: role=check kp=rotation-matrix id=rotations-check-0
? Write the matrix of the counterclockwise rotation by $90^\circ$ about the origin.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} 0 & -1 \\ 1 & 0 \end{pmatrix}

**Solution:**
**Step:** The matrix is $R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$. At $\theta = 90^\circ$ we have $\cos\theta = 0$ and $\sin\theta = 1$, so the matrix has rows $(0, -1)$ and $(1, 0)$. Check: $\mathbf{i} = (1, 0)$ goes to the first column $(0, 1)$, which is $\mathbf{i}$ turned a quarter turn to point up.

---

## Example: rotating a vector
:: role=example kp=rotation-matrix id=rotations-sec1

The vector $\mathbf{v} = (4, 2)$ is rotated $120^\circ$ counterclockwise about the origin. Find its image.

**Step 1: the matrix.** A counterclockwise turn by $\theta$ is multiplication by $R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$, and the image of $\mathbf{v}$ is $R_\theta\mathbf{v}$.

**Step 2: the angle.** $120^\circ$ is in the second quadrant, so the cosine is negative and the sine is positive: $\cos 120^\circ = -\tfrac12$ and $\sin 120^\circ = \tfrac{\sqrt3}{2}$.

**Step 3: fill in the matrix.**

$$R_{120^\circ} = \begin{bmatrix} -\tfrac12 & -\tfrac{\sqrt3}{2} \\ \tfrac{\sqrt3}{2} & -\tfrac12 \end{bmatrix}.$$

**Step 4: multiply.** The first entry is $-\tfrac12\cdot 4 - \tfrac{\sqrt3}{2}\cdot 2 = -2 - \sqrt3$. The second entry is $\tfrac{\sqrt3}{2}\cdot 4 - \tfrac12\cdot 2 = 2\sqrt3 - 1$. So the image is $\big(-2 - \sqrt3,\ 2\sqrt3 - 1\big)$.

**Step 5: a check.** The vector $(4, 2)$ points up and to the right, in the first quadrant, at about $27^\circ$. After turning by $120^\circ$ it should be near $147^\circ$, in the second quadrant: the $x$-entry $\approx -3.7$ is negative and the $y$-entry $\approx 2.5$ is positive. That matches.

---

:: role=check kp=rotation-matrix id=rotations-check-1a
? The vector $\mathbf{v} = (3, 1)$ is rotated $\dfrac{\pi}{6}$ radians counterclockwise about the origin. Find its image.

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} \frac{3\sqrt{3}-1}{2} \\ \frac{3+\sqrt{3}}{2} \end{pmatrix}

**Solution:**
**Step:** Use $R_\theta\mathbf{v}$ with $\cos\frac{\pi}{6} = \frac{\sqrt3}{2}$ and $\sin\frac{\pi}{6} = \frac12$. The first entry is $\frac{\sqrt3}{2}\cdot 3 - \frac12\cdot 1 = \frac{3\sqrt3 - 1}{2}$ and the second is $\frac12\cdot 3 + \frac{\sqrt3}{2}\cdot 1 = \frac{3 + \sqrt3}{2}$.

---

:: role=check kp=rotation-matrix id=rotations-check-1b
? The vector $\mathbf{v} = (-2, 2)$ is rotated $45^\circ$ **clockwise** about the origin. Find its image.

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} 0 \\ 2\sqrt{2} \end{pmatrix}

**Solution:**
**Step:** A clockwise turn by $45^\circ$ uses $R_{-45^\circ} = \frac{1}{\sqrt2}\begin{bmatrix} 1 & 1 \\ -1 & 1 \end{bmatrix}$. The first entry is $\frac{1}{\sqrt2}(-2 + 2) = 0$ and the second is $\frac{1}{\sqrt2}(2 + 2) = \frac{4}{\sqrt2} = 2\sqrt2$. Sanity check: $(-2, 2)$ lies at $135^\circ$, and turning it clockwise by $45^\circ$ puts it at $90^\circ$, straight up.

---

## Reading the angle off a matrix
:: role=tutorial kp=rotation-matrix

A matrix $A$ is a rotation matrix when it has the form $\begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$. To find the angle, compare entries. The **first column** is $(\cos\theta, \sin\theta)$, so the top-left entry is $\cos\theta$ and the bottom-left entry is $\sin\theta$ (the top-right entry must be $-\sin\theta$ as a consistency check).

Use the signs to find the quadrant: both positive means $0 < \theta < 90^\circ$, cosine negative and sine positive means $90^\circ < \theta < 180^\circ$, both negative means $180^\circ < \theta < 270^\circ$, and cosine positive with sine negative means $270^\circ < \theta < 360^\circ$. Then the exact values pin down the angle. A counterclockwise turn by $\theta$ is the same transformation as a clockwise turn by $360^\circ - \theta$, so there are two correct ways to say it.

---

## Example: which rotation is this matrix?
:: role=example kp=rotation-matrix id=rotations-sec2

Describe the transformation with matrix $A = \begin{bmatrix} -\tfrac{\sqrt3}{2} & \tfrac12 \\ -\tfrac12 & -\tfrac{\sqrt3}{2} \end{bmatrix}$.

**Step 1: compare with the form.** For a rotation $\begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$, the first column is $(\cos\theta, \sin\theta)$. Here the first column is $\left(-\tfrac{\sqrt3}{2},\ -\tfrac12\right)$, so $\cos\theta = -\tfrac{\sqrt3}{2}$ and $\sin\theta = -\tfrac12$.

**Step 2: consistency.** The top-right entry should be $-\sin\theta = \tfrac12$, and it is. The diagonal entries are both $\cos\theta$, and they agree. So $A$ really is a rotation matrix.

**Step 3: the quadrant.** Both cosine and sine are negative, so $\theta$ is in the third quadrant, between $180^\circ$ and $270^\circ$.

**Step 4: the angle.** The reference angle with $\sin = \tfrac12$ is $30^\circ$. In the third quadrant, $\theta = 180^\circ + 30^\circ = 210^\circ = \tfrac{7\pi}{6}$.

**Step 5: say it both ways.** $A$ is a rotation of $\tfrac{7\pi}{6}$ radians counterclockwise about the origin, which is also a clockwise rotation of $360^\circ - 210^\circ = 150^\circ = \tfrac{5\pi}{6}$ radians.

---

:: role=check kp=rotation-matrix id=rotations-check-2a
? What is the geometric interpretation of the transformation with matrix $A = \begin{bmatrix} \tfrac12 & \tfrac{\sqrt3}{2} \\ -\tfrac{\sqrt3}{2} & \tfrac12 \end{bmatrix}$?

1. A rotation of $\dfrac{\pi}{3}$ radians counterclockwise about the origin.
2. A rotation of $\dfrac{\pi}{3}$ radians clockwise about the origin.
3. A rotation of $\dfrac{\pi}{6}$ radians clockwise about the origin.
4. A rotation of $\dfrac{2\pi}{3}$ radians clockwise about the origin.
5. A rotation of $\dfrac{2\pi}{3}$ radians counterclockwise about the origin.

**Correct:** 2

**Solution:**
**Step:** The first column is $(\cos\theta, \sin\theta) = \left(\tfrac12, -\tfrac{\sqrt3}{2}\right)$. Cosine is positive and sine is negative, so $\theta$ is in the fourth quadrant, with reference angle $60^\circ$: $\theta = -60^\circ$. A negative angle is a clockwise turn, so $A$ rotates by $\tfrac{\pi}{3}$ radians clockwise (equivalently $\tfrac{5\pi}{3}$ counterclockwise). The answer is option 2.

---

:: role=check kp=rotation-matrix id=rotations-check-2b
? What is the geometric interpretation of the transformation with matrix $A = \dfrac{1}{\sqrt2}\begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}$?

1. A rotation of $\dfrac{\pi}{4}$ radians clockwise about the origin.
2. A rotation of $\dfrac{\pi}{4}$ radians counterclockwise about the origin.
3. A rotation of $\dfrac{3\pi}{4}$ radians counterclockwise about the origin.
4. A rotation of $\dfrac{\pi}{2}$ radians counterclockwise about the origin.
5. A rotation of $\dfrac{3\pi}{4}$ radians clockwise about the origin.

**Correct:** 2

**Solution:**
**Step:** Here $\cos\theta = \tfrac{1}{\sqrt2}$ and $\sin\theta = \tfrac{1}{\sqrt2}$, both positive, so $\theta$ is in the first quadrant with $\theta = 45^\circ = \tfrac{\pi}{4}$. A positive angle is a counterclockwise turn, so the answer is option 2. The top-right entry $-\tfrac{1}{\sqrt2} = -\sin\theta$ confirms the form.

---

## Rotating a shape
:: role=tutorial kp=rotation-matrix

A shape is rotated by rotating each of its vertices, and each vertex is rotated by multiplying its position vector by $R_\theta$. To do all vertices at once, put the vertices as the columns of one matrix $X$. Then the image vertices are the columns of the product $R_\theta X$, because multiplying a matrix by $X$ multiplies $R_\theta$ by each column in turn.

---

## Example: rotating a triangle
:: role=example kp=rotation-matrix id=rotations-sec3

A triangle $S$ has vertices $(2, 0)$, $(0, 2)$ and $(2, 2)$. Which of the following are vertices of $S'$, the image of $S$ under a counterclockwise rotation of $\dfrac{\pi}{3}$ radians about the origin?

I. $(1, \sqrt3)$

II. $(-\sqrt3, 1)$

III. $(1 + \sqrt3, 1 - \sqrt3)$

**Step 1: the matrix.** For $\theta = \tfrac{\pi}{3}$, $\cos\theta = \tfrac12$ and $\sin\theta = \tfrac{\sqrt3}{2}$, so $R = \tfrac12\begin{bmatrix} 1 & -\sqrt3 \\ \sqrt3 & 1 \end{bmatrix}$.

**Step 2: collect the vertices.** $X = \begin{bmatrix} 2 & 0 & 2 \\ 0 & 2 & 2 \end{bmatrix}$, with one vertex per column.

**Step 3: multiply.** $RX = \tfrac12\begin{bmatrix} 2 & -2\sqrt3 & 2 - 2\sqrt3 \\ 2\sqrt3 & 2 & 2\sqrt3 + 2 \end{bmatrix} = \begin{bmatrix} 1 & -\sqrt3 & 1 - \sqrt3 \\ \sqrt3 & 1 & 1 + \sqrt3 \end{bmatrix}$. So the vertices of $S'$ are $(1, \sqrt3)$, $(-\sqrt3, 1)$ and $(1 - \sqrt3, 1 + \sqrt3)$.

**Step 4: test each statement.** I is a vertex, and II is a vertex. III has the entries of the third vertex in the wrong order and with the wrong signs: $(1 + \sqrt3, 1 - \sqrt3)$ is not among them.

**Step 5: answer.** Only I and II are vertices, so the answer is "I and II only".

---

:: role=check kp=rotation-matrix id=rotations-check-3a
? A triangle $S$ has vertices $(2, 0)$, $(0, 2)$ and $(2, 2)$. Which of the following are vertices of $S'$, the image of $S$ under a counterclockwise rotation of $45^\circ$ about the origin?

I. $(0, 2\sqrt2)$

II. $(\sqrt2, -\sqrt2)$

III. $(-\sqrt2, \sqrt2)$

1. I, II and III
2. III only
3. I only
4. I and III only
5. II only

**Correct:** 4

**Solution:**
**Step:** With $R = \tfrac{1}{\sqrt2}\begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}$, the vertex $(2, 0)$ goes to $(\sqrt2, \sqrt2)$, the vertex $(0, 2)$ goes to $(-\sqrt2, \sqrt2)$ and the vertex $(2, 2)$ goes to $(0, 2\sqrt2)$. So I and III are vertices and II ($\sqrt2$ and $-\sqrt2$ the wrong way round) is not. The answer is "I and III only" (option 4).

---

:: role=check kp=rotation-matrix id=rotations-check-3b
? A triangle $S$ has vertices $(0, 0)$, $(2, 0)$ and $(0, 2)$. Which of the following are vertices of $S'$, the image of $S$ under a **clockwise** rotation of $\dfrac{2\pi}{3}$ radians about the origin?

I. $(-1, -\sqrt3)$

II. $(\sqrt3, -1)$

III. $(-\sqrt3, 1)$

1. I only
2. II and III only
3. I and II only
4. III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** A clockwise turn by $\tfrac{2\pi}{3}$ uses $R_{-\theta} = \begin{bmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta \end{bmatrix}$ with $\cos\theta = -\tfrac12$ and $\sin\theta = \tfrac{\sqrt3}{2}$, i.e. $\begin{bmatrix} -\tfrac12 & \tfrac{\sqrt3}{2} \\ -\tfrac{\sqrt3}{2} & -\tfrac12 \end{bmatrix}$. The vertex $(2, 0)$ goes to $(-1, -\sqrt3)$, the vertex $(0, 2)$ goes to $(\sqrt3, -1)$, and the origin stays at the origin. So I and II are vertices and III is not (option 3).

---

# Lesson: recap
:: id=rotations-recap minutes=4 title="Recap: rotations"

## Rotations in one minute
:: role=tutorial kp=rotation-matrix

Counterclockwise by $\theta$: $R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$ (columns $T(\mathbf{i}) = (\cos\theta, \sin\theta)$ and $T(\mathbf{j}) = (-\sin\theta, \cos\theta)$). Clockwise by $\theta$: replace $\theta$ by $-\theta$. To rotate a vector or the vertices of a shape, multiply by $R_\theta$. To read a rotation off a matrix, take $\cos\theta$ and $\sin\theta$ from the first column, find the quadrant from the signs, then the angle, and remember that $\theta$ ccw equals $360^\circ - \theta$ cw.

**Fresh example.** Rotating $(0, 3)$ by $90^\circ$ counterclockwise: $R_{90^\circ}\begin{bmatrix} 0 \\ 3 \end{bmatrix} = \begin{bmatrix} 0 & -1 \\ 1 & 0 \end{bmatrix}\begin{bmatrix} 0 \\ 3 \end{bmatrix} = \begin{bmatrix} -3 \\ 0 \end{bmatrix}$.
