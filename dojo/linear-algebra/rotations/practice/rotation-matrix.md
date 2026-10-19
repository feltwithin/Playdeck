:: id=rotation-matrix-01 kp=rotation-matrix d=1 section=rotations-sec1
? The vector $\mathbf{v} = (2, 4)$ is rotated $\dfrac{\pi}{6}$ radians counterclockwise about the origin. Find the image of $\mathbf{v}$.

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} \sqrt{3}-2 \\ 1+2\sqrt{3} \end{pmatrix}

**Solution:**
**Step:** A counterclockwise rotation by $\theta$ is multiplication by $R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$. For $\theta = \frac{\pi}{6}$ we have $\cos\theta = \frac{\sqrt3}{2}$ and $\sin\theta = \frac12$.
**Step:** The first entry of $R_\theta\mathbf{v}$ is $\cos\theta\cdot 2 - \sin\theta\cdot 4 = \sqrt3 - 2$.
**Step:** The second entry is $\sin\theta\cdot 2 + \cos\theta\cdot 4 = 1 + 2\sqrt3$. So the image is $(\sqrt3 - 2,\ 1 + 2\sqrt3)$, about $(-0.27, 4.46)$: the vector turned a little more than it started, still pointing mostly up.

---

:: id=rotation-matrix-02 kp=rotation-matrix d=2 section=rotations-sec1
? The vector $\mathbf{v} = (3, -3)$ is rotated $\dfrac{\pi}{4}$ radians **clockwise** about the origin. Find the image of $\mathbf{v}$.

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} 0 \\ -3\sqrt{2} \end{pmatrix}

**Solution:**
**Step:** A clockwise turn by $\theta$ is the same as a counterclockwise turn by $-\theta$, so we use $R_{-\theta} = \begin{bmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta \end{bmatrix}$. With $\theta = \frac{\pi}{4}$, both $\cos\theta$ and $\sin\theta$ equal $\frac{1}{\sqrt2}$.
**Step:** The first entry is $\frac{1}{\sqrt2}\cdot 3 + \frac{1}{\sqrt2}\cdot(-3) = 0$.
**Step:** The second entry is $-\frac{1}{\sqrt2}\cdot 3 + \frac{1}{\sqrt2}\cdot(-3) = -\frac{6}{\sqrt2} = -3\sqrt2$. So the image is $(0, -3\sqrt2)$.
**Step:** Check: $(3, -3)$ points at $-45^\circ$ and has length $3\sqrt2$. Turning it clockwise by $45^\circ$ gives $-90^\circ$, straight down, with the same length. That is $(0, -3\sqrt2)$.

---

:: id=rotation-matrix-03 kp=rotation-matrix d=2 section=rotations-sec1
? The vector $\mathbf{v} = (-1, 3)$ is rotated $\dfrac{2\pi}{3}$ radians counterclockwise about the origin. Find the image of $\mathbf{v}$.

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} \frac{1-3\sqrt{3}}{2} \\ -\frac{3+\sqrt{3}}{2} \end{pmatrix}

**Solution:**
**Step:** The counterclockwise rotation matrix is $R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$. The angle $\frac{2\pi}{3} = 120^\circ$ is in the second quadrant, so $\cos\theta = -\frac12$ is negative and $\sin\theta = \frac{\sqrt3}{2}$ is positive.
**Step:** The first entry is $\cos\theta\cdot(-1) - \sin\theta\cdot 3 = \frac12 - \frac{3\sqrt3}{2} = \frac{1 - 3\sqrt3}{2}$.
**Step:** The second entry is $\sin\theta\cdot(-1) + \cos\theta\cdot 3 = -\frac{\sqrt3}{2} - \frac32 = -\frac{3 + \sqrt3}{2}$.
**Step:** The image is $\left(\frac{1 - 3\sqrt3}{2},\ -\frac{3 + \sqrt3}{2}\right) \approx (-2.1, -2.4)$. The original vector sat in the second quadrant at about $108^\circ$; adding $120^\circ$ gives about $228^\circ$, in the third quadrant, and both entries are indeed negative.

---

:: id=rotation-matrix-04 kp=rotation-matrix d=3 section=rotations-sec1
? The vector $\mathbf{v} = (2, -5)$ is rotated $\dfrac{3\pi}{4}$ radians **clockwise** about the origin. Find the image of $\mathbf{v}$.

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} -\frac{7\sqrt{2}}{2} \\ \frac{3\sqrt{2}}{2} \end{pmatrix}

**Solution:**
**Step:** Clockwise by $\theta$ is counterclockwise by $-\theta$. We can use $R_{-\theta}$ directly, or put $-\frac{3\pi}{4}$ into $R_\theta$. At $-\frac{3\pi}{4}$ (that is $-135^\circ$) the cosine is $-\frac{1}{\sqrt2}$ and the sine is $-\frac{1}{\sqrt2}$, because the angle is in the third quadrant.
**Step:** So the matrix is $R = \frac{1}{\sqrt2}\begin{bmatrix} -1 & 1 \\ -1 & -1 \end{bmatrix}$. Its top row is $(\cos, -\sin) = (-\frac{1}{\sqrt2}, +\frac{1}{\sqrt2})$ and its bottom row is $(\sin, \cos) = (-\frac{1}{\sqrt2}, -\frac{1}{\sqrt2})$.
**Step:** The first entry is $\frac{1}{\sqrt2}\big(-1\cdot 2 + 1\cdot(-5)\big) = -\frac{7}{\sqrt2} = -\frac{7\sqrt2}{2}$.
**Step:** The second entry is $\frac{1}{\sqrt2}\big(-1\cdot 2 - 1\cdot(-5)\big) = \frac{3}{\sqrt2} = \frac{3\sqrt2}{2}$. So the image is $\left(-\frac{7\sqrt2}{2}, \frac{3\sqrt2}{2}\right)$. Check: the length is $\sqrt{\frac{49}{2} + \frac{9}{2}} = \sqrt{29}$, the same as $|\mathbf{v}| = \sqrt{4 + 25}$, as it must be for a rotation.

---

:: id=rotation-matrix-05 kp=rotation-matrix d=1 section=rotations-sec1
? **From Algebra Final Exam WS20/21 Q5(a).** Let $T$ be the rotation of the plane by $\dfrac{\pi}{4}$ radians counterclockwise about the origin. Find $T(\mathbf{e}_1)$, where $\mathbf{e}_1 = (1, 0)$.

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} \frac{\sqrt{2}}{2} \\ \frac{\sqrt{2}}{2} \end{pmatrix}

**Solution:**
**Step:** The vector $\mathbf{e}_1$ has length $1$ and lies along the positive $x$-axis. Rotating it counterclockwise by $\theta$ gives the point of the unit circle at angle $\theta$, namely $(\cos\theta, \sin\theta)$.
**Step:** For $\theta = \frac{\pi}{4}$, $\cos\theta = \sin\theta = \frac{\sqrt2}{2}$.
**Step:** So $T(\mathbf{e}_1) = \left(\frac{\sqrt2}{2}, \frac{\sqrt2}{2}\right)$, the unit vector pointing up and to the right at $45^\circ$.

---

:: id=rotation-matrix-06 kp=rotation-matrix d=1 section=rotations-sec1
? **From Algebra Final Exam WS20/21 Q5(a).** Let $T$ be the rotation of the plane by $\dfrac{\pi}{4}$ radians counterclockwise about the origin. Find $T(\mathbf{e}_2)$, where $\mathbf{e}_2 = (0, 1)$.

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} -\frac{\sqrt{2}}{2} \\ \frac{\sqrt{2}}{2} \end{pmatrix}

**Solution:**
**Step:** The vector $\mathbf{e}_2$ points along the positive $y$-axis, at angle $90^\circ$. Rotating it counterclockwise by $\theta$ moves it to angle $90^\circ + \theta$, which is $\big(\cos(90^\circ + \theta), \sin(90^\circ + \theta)\big) = (-\sin\theta, \cos\theta)$.
**Step:** For $\theta = \frac{\pi}{4}$ we get $\left(-\frac{\sqrt2}{2}, \frac{\sqrt2}{2}\right)$.
**Step:** This points up and to the left at $135^\circ$, which is where $90^\circ + 45^\circ$ puts it. It is perpendicular to $T(\mathbf{e}_1)$, as the image of two perpendicular vectors under a rotation must be.

---

:: id=rotation-matrix-07 kp=rotation-matrix d=2 section=rotations-sec1
? **From Algebra Final Exam WS20/21 Q5(b).** Let $T$ be the rotation of the plane by $\dfrac{\pi}{4}$ radians counterclockwise about the origin. Find the standard matrix of $T$.

Enter a $2 \times 2$ matrix.

**Answer:** \begin{pmatrix} \frac{\sqrt{2}}{2} & -\frac{\sqrt{2}}{2} \\ \frac{\sqrt{2}}{2} & \frac{\sqrt{2}}{2} \end{pmatrix}

**Solution:**
**Step:** The standard matrix has columns $T(\mathbf{e}_1)$ and $T(\mathbf{e}_2)$. For a counterclockwise rotation by $\theta$ these are $(\cos\theta, \sin\theta)$ and $(-\sin\theta, \cos\theta)$, which gives $R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$.
**Step:** With $\cos\frac{\pi}{4} = \sin\frac{\pi}{4} = \frac{\sqrt2}{2}$, the first column is $\left(\frac{\sqrt2}{2}, \frac{\sqrt2}{2}\right)$ and the second is $\left(-\frac{\sqrt2}{2}, \frac{\sqrt2}{2}\right)$.
**Step:** So the matrix has rows $\left(\frac{\sqrt2}{2}, -\frac{\sqrt2}{2}\right)$ and $\left(\frac{\sqrt2}{2}, \frac{\sqrt2}{2}\right)$. Check: its determinant is $\frac12 + \frac12 = 1$, as for every rotation.

---

:: id=rotation-matrix-08 kp=rotation-matrix d=1 section=rotations-sec1
? **From Algebra Midterm WS23/24.** Let $T$ be the rotation of the plane by $\dfrac{\pi}{6}$ radians counterclockwise about the origin. Find $T(\mathbf{e}_1)$.

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} \frac{\sqrt{3}}{2} \\ \frac{1}{2} \end{pmatrix}

**Solution:**
**Step:** Rotating $\mathbf{e}_1 = (1, 0)$ counterclockwise by $\theta$ gives the unit-circle point $(\cos\theta, \sin\theta)$.
**Step:** For $\theta = \frac{\pi}{6} = 30^\circ$, $\cos\theta = \frac{\sqrt3}{2}$ and $\sin\theta = \frac12$.
**Step:** So $T(\mathbf{e}_1) = \left(\frac{\sqrt3}{2}, \frac12\right)$, a unit vector only a little above the $x$-axis.

---

:: id=rotation-matrix-09 kp=rotation-matrix d=1 section=rotations-sec1
? **From Algebra Midterm WS23/24.** Let $T$ be the rotation of the plane by $\dfrac{\pi}{6}$ radians counterclockwise about the origin. Find $T(\mathbf{e}_2)$.

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} -\frac{1}{2} \\ \frac{\sqrt{3}}{2} \end{pmatrix}

**Solution:**
**Step:** Rotating $\mathbf{e}_2 = (0, 1)$ counterclockwise by $\theta$ gives $(-\sin\theta, \cos\theta)$, because $\mathbf{e}_2$ is $\mathbf{e}_1$ turned by $90^\circ$ and the same turn is applied to its image.
**Step:** For $\theta = \frac{\pi}{6}$, $\sin\theta = \frac12$ and $\cos\theta = \frac{\sqrt3}{2}$.
**Step:** So $T(\mathbf{e}_2) = \left(-\frac12, \frac{\sqrt3}{2}\right)$, pointing at $90^\circ + 30^\circ = 120^\circ$, slightly to the left of straight up.

---

:: id=rotation-matrix-10 kp=rotation-matrix d=2 section=rotations-sec1
? **From Algebra Exercise Sheet "Linear Maps" #3(d).** Which matrix is the standard matrix of the rotation of the plane by an angle $\varphi$ counterclockwise about the origin?

1. $\begin{bmatrix} \sin\varphi & -\cos\varphi \\ \cos\varphi & \sin\varphi \end{bmatrix}$
2. $\begin{bmatrix} \cos\varphi & \sin\varphi \\ \sin\varphi & -\cos\varphi \end{bmatrix}$
3. $\begin{bmatrix} \cos\varphi & \sin\varphi \\ -\sin\varphi & \cos\varphi \end{bmatrix}$
4. $\begin{bmatrix} \cos\varphi & -\sin\varphi \\ \sin\varphi & \cos\varphi \end{bmatrix}$
5. $\begin{bmatrix} \cos\varphi & -\sin\varphi \\ -\sin\varphi & \cos\varphi \end{bmatrix}$

**Correct:** 4

**Solution:**
**Step:** The standard matrix has columns $T(\mathbf{i})$ and $T(\mathbf{j})$. Turning $\mathbf{i}$ counterclockwise by $\varphi$ gives $(\cos\varphi, \sin\varphi)$, so the first column is $(\cos\varphi, \sin\varphi)$. Turning $\mathbf{j}$ by the same angle gives $(-\sin\varphi, \cos\varphi)$, the second column.
**Step:** That is option 4. Check with $\varphi = 0$: it becomes the identity, as it should for no rotation.
**Step:** Option 3 is the clockwise rotation (first column $(\cos\varphi, -\sin\varphi)$). Option 2 has determinant $-1$ and is a reflection, option 1 has the sine and cosine swapped (at $\varphi = 0$ it is not the identity), and option 5 has a first column $(\cos\varphi, -\sin\varphi)$ and a second column $(-\sin\varphi, \cos\varphi)$ that do not form a rotation for $\varphi \ne 0$.

---

:: id=rotation-matrix-11 kp=rotation-matrix d=3 section=rotations-sec1
? **From Algebra Midterm WS23/24.** Let $T$ be the rotation of the plane by $\dfrac{\pi}{6}$ radians counterclockwise about the origin. Find $T(3, -2)$.

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} \frac{3\sqrt{3}}{2}+1 \\ \frac{3}{2}-\sqrt{3} \end{pmatrix}

**Solution:**
**Step:** The image of $\mathbf{v}$ is $R_\theta\mathbf{v}$ with $R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$. At $\theta = \frac{\pi}{6}$, $R = \begin{bmatrix} \frac{\sqrt3}{2} & -\frac12 \\ \frac12 & \frac{\sqrt3}{2} \end{bmatrix}$ (the columns are the answers $T(\mathbf{e}_1)$ and $T(\mathbf{e}_2)$ we found above).
**Step:** The first entry is $\frac{\sqrt3}{2}\cdot 3 - \frac12\cdot(-2) = \frac{3\sqrt3}{2} + 1$.
**Step:** The second entry is $\frac12\cdot 3 + \frac{\sqrt3}{2}\cdot(-2) = \frac32 - \sqrt3$.
**Step:** So $T(3, -2) = \left(\frac{3\sqrt3}{2} + 1,\ \frac32 - \sqrt3\right) \approx (3.6, -0.2)$. Check: the original vector has length $\sqrt{13} \approx 3.61$ and the image has length $\sqrt{3.6^2 + 0.2^2} \approx 3.61$. A rotation never changes lengths.

---

:: id=rotation-matrix-12 kp=rotation-matrix d=2 section=rotations-sec1
? **From Algebra Midterm WS23/24.** Find the image of the vector $(-2, 3)$ under the rotation of the plane by $45^\circ$ counterclockwise about the origin.

Enter a $2 \times 1$ matrix.

**Answer:** \begin{pmatrix} -\frac{5\sqrt{2}}{2} \\ \frac{\sqrt{2}}{2} \end{pmatrix}

**Solution:**
**Step:** The image is $R_\theta\mathbf{v}$ with $R_\theta = \begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$. At $45^\circ$, $R = \frac{1}{\sqrt2}\begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}$.
**Step:** The first entry is $\frac{1}{\sqrt2}\big(1\cdot(-2) - 1\cdot 3\big) = -\frac{5}{\sqrt2} = -\frac{5\sqrt2}{2}$.
**Step:** The second entry is $\frac{1}{\sqrt2}\big(1\cdot(-2) + 1\cdot 3\big) = \frac{1}{\sqrt2} = \frac{\sqrt2}{2}$. So the image is $\left(-\frac{5\sqrt2}{2}, \frac{\sqrt2}{2}\right)$.

---

:: id=rotation-matrix-13 kp=rotation-matrix d=1 section=rotations-sec2
? What is the geometric interpretation of the transformation represented by the matrix $A = \begin{bmatrix} \tfrac{\sqrt3}{2} & -\tfrac12 \\ \tfrac12 & \tfrac{\sqrt3}{2} \end{bmatrix}$?

1. A rotation of $\dfrac{\pi}{6}$ radians clockwise about the origin.
2. A rotation of $\dfrac{\pi}{3}$ radians counterclockwise about the origin.
3. A rotation of $\dfrac{\pi}{6}$ radians counterclockwise about the origin.
4. A rotation of $\dfrac{\pi}{3}$ radians clockwise about the origin.
5. A rotation of $\dfrac{5\pi}{6}$ radians counterclockwise about the origin.

**Correct:** 3

**Solution:**
**Step:** A rotation matrix has the form $\begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$, so the first column of $A$ gives $\cos\theta = \frac{\sqrt3}{2}$ and $\sin\theta = \frac12$.
**Step:** Both are positive, so $\theta$ is in the first quadrant, and the values $\frac{\sqrt3}{2}$ and $\frac12$ belong to $30^\circ = \frac{\pi}{6}$. The top-right entry $-\frac12 = -\sin\theta$ confirms the form.
**Step:** A positive angle is a counterclockwise turn, so $A$ rotates by $\frac{\pi}{6}$ radians counterclockwise (option 3). Option 2 would need a cosine of $\frac12$, and option 1 would need a negative sine.

---

:: id=rotation-matrix-14 kp=rotation-matrix d=2 section=rotations-sec2
? What is the geometric interpretation of the transformation represented by the matrix $A = \dfrac{1}{\sqrt2}\begin{bmatrix} 1 & 1 \\ -1 & 1 \end{bmatrix}$?

1. A rotation of $\dfrac{\pi}{4}$ radians counterclockwise about the origin.
2. A rotation of $\dfrac{\pi}{4}$ radians clockwise about the origin.
3. A rotation of $\dfrac{3\pi}{4}$ radians clockwise about the origin.
4. A rotation of $\dfrac{7\pi}{4}$ radians clockwise about the origin.
5. A rotation of $\dfrac{\pi}{2}$ radians clockwise about the origin.

**Correct:** 2

**Solution:**
**Step:** Compare with $\begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$. The first column of $A$ is $\frac{1}{\sqrt2}(1, -1)$, so $\cos\theta = \frac{1}{\sqrt2}$ and $\sin\theta = -\frac{1}{\sqrt2}$.
**Step:** Cosine positive and sine negative puts $\theta$ in the fourth quadrant, with reference angle $45^\circ$. So $\theta = -45^\circ$, or $315^\circ$ counterclockwise. The top-right entry is $\frac{1}{\sqrt2} = -\sin\theta$, which agrees.
**Step:** A turn by $-45^\circ$ is a clockwise turn by $\frac{\pi}{4}$ (option 2). Option 1 has the wrong direction. Option 4 is a clockwise turn by $315^\circ$, which would be $45^\circ$ counterclockwise.

---

:: id=rotation-matrix-15 kp=rotation-matrix d=3 section=rotations-sec2
? What is the geometric interpretation of the transformation represented by the matrix $A = \begin{bmatrix} -\tfrac12 & -\tfrac{\sqrt3}{2} \\ \tfrac{\sqrt3}{2} & -\tfrac12 \end{bmatrix}$?

1. A rotation of $\dfrac{\pi}{3}$ radians counterclockwise about the origin.
2. A rotation of $\dfrac{2\pi}{3}$ radians clockwise about the origin.
3. A rotation of $\dfrac{2\pi}{3}$ radians counterclockwise about the origin.
4. A rotation of $\dfrac{\pi}{3}$ radians clockwise about the origin.
5. A rotation of $\dfrac{4\pi}{3}$ radians counterclockwise about the origin.

**Correct:** 3

**Solution:**
**Step:** A rotation matrix is $\begin{bmatrix} \cos\theta & -\sin\theta \\ \sin\theta & \cos\theta \end{bmatrix}$, so the first column of $A$ gives $\cos\theta = -\frac12$ and $\sin\theta = \frac{\sqrt3}{2}$.
**Step:** Cosine negative and sine positive puts $\theta$ in the second quadrant. The reference angle with $\cos = \frac12$ is $60^\circ$, so $\theta = 180^\circ - 60^\circ = 120^\circ = \frac{2\pi}{3}$.
**Step:** The top-right entry $-\frac{\sqrt3}{2} = -\sin\theta$, which agrees. The angle is positive, so the turn is counterclockwise by $\frac{2\pi}{3}$ (option 3).
**Step:** A common slip is to stop at the reference angle $\frac{\pi}{3}$ (options 1 and 4). The signs say the angle is in the second quadrant, so $60^\circ$ is not enough.

---

:: id=rotation-matrix-16 kp=rotation-matrix d=4 section=rotations-sec2
? What is the geometric interpretation of the transformation represented by the matrix $A = \dfrac12\begin{bmatrix} -1 & \sqrt3 \\ -\sqrt3 & -1 \end{bmatrix}$?

1. A rotation of $\dfrac{\pi}{3}$ radians counterclockwise about the origin.
2. A rotation of $\dfrac{2\pi}{3}$ radians counterclockwise about the origin.
3. A rotation of $\dfrac{4\pi}{3}$ radians clockwise about the origin.
4. A rotation of $\dfrac{2\pi}{3}$ radians clockwise about the origin.
5. A rotation of $\dfrac{\pi}{3}$ radians clockwise about the origin.

**Correct:** 4

**Solution:**
**Step:** The first column of $A$ is $\left(-\frac12, -\frac{\sqrt3}{2}\right)$, so $\cos\theta = -\frac12$ and $\sin\theta = -\frac{\sqrt3}{2}$. The top-right entry $\frac{\sqrt3}{2}$ equals $-\sin\theta$, so $A$ has the rotation form.
**Step:** Both signs are negative, so $\theta$ is in the third quadrant, between $180^\circ$ and $270^\circ$. The reference angle with $\cos = \frac12$ is $60^\circ$, so $\theta = 180^\circ + 60^\circ = 240^\circ = \frac{4\pi}{3}$ counterclockwise.
**Step:** The same transformation is a clockwise turn by $360^\circ - 240^\circ = 120^\circ = \frac{2\pi}{3}$. That is option 4.
**Step:** Options 2 and 3 are the traps: $\frac{2\pi}{3}$ counterclockwise would have $\sin\theta > 0$, and $\frac{4\pi}{3}$ clockwise would be $\frac{2\pi}{3}$ counterclockwise. The signs of the matrix fix the direction.

---

:: id=rotation-matrix-17 kp=rotation-matrix d=2 section=rotations-sec3
? A triangle $S$ has vertices $(3, 0)$, $(0, 3)$ and $(3, 3)$. Which of the following are vertices of $S'$, the image of $S$ under a counterclockwise rotation of $60^\circ$ about the origin?

I. $\left(\dfrac32, -\dfrac{3\sqrt3}{2}\right)$

II. $\left(-\dfrac{3\sqrt3}{2}, -\dfrac32\right)$

III. $\left(\dfrac{3 - 3\sqrt3}{2}, \dfrac{3 + 3\sqrt3}{2}\right)$

1. I only
2. III only
3. II only
4. I and II only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** Rotate each vertex by multiplying by $R = \begin{bmatrix} \cos 60^\circ & -\sin 60^\circ \\ \sin 60^\circ & \cos 60^\circ \end{bmatrix} = \frac12\begin{bmatrix} 1 & -\sqrt3 \\ \sqrt3 & 1 \end{bmatrix}$.
**Step:** The vertex $(3, 0)$ goes to $\frac12(3, 3\sqrt3) = \left(\frac32, \frac{3\sqrt3}{2}\right)$. Statement I has the same entries but a negative second entry, so I is false.
**Step:** The vertex $(0, 3)$ goes to $\frac12(-3\sqrt3, 3) = \left(-\frac{3\sqrt3}{2}, \frac32\right)$. Statement II has a negative second entry, so II is false.
**Step:** The vertex $(3, 3)$ goes to $\frac12(3 - 3\sqrt3,\ 3\sqrt3 + 3) = \left(\frac{3 - 3\sqrt3}{2}, \frac{3 + 3\sqrt3}{2}\right)$, which is statement III. So only III is a vertex, option 2.

---

:: id=rotation-matrix-18 kp=rotation-matrix d=2 section=rotations-sec3
? A triangle $S$ has vertices $(4, 0)$, $(0, 4)$ and $(4, 4)$. Which of the following are vertices of $S'$, the image of $S$ under a counterclockwise rotation of $45^\circ$ about the origin?

I. $\left(2\sqrt2, 2\sqrt2\right)$

II. $\left(0, 4\sqrt2\right)$

III. $\left(-2\sqrt2, -2\sqrt2\right)$

1. III only
2. I, II and III
3. I only
4. I and II only
5. II only

**Correct:** 4

**Solution:**
**Step:** The rotation matrix at $45^\circ$ is $R = \frac{1}{\sqrt2}\begin{bmatrix} 1 & -1 \\ 1 & 1 \end{bmatrix}$. We apply it to each vertex and compare with the statements.
**Step:** $(4, 0)$ goes to $\frac{1}{\sqrt2}(4, 4) = (2\sqrt2, 2\sqrt2)$, so I is a vertex. $(0, 4)$ goes to $\frac{1}{\sqrt2}(-4, 4) = (-2\sqrt2, 2\sqrt2)$, which is not among the statements.
**Step:** $(4, 4)$ goes to $\frac{1}{\sqrt2}(0, 8) = (0, 4\sqrt2)$, so II is a vertex.
**Step:** Statement III, $(-2\sqrt2, -2\sqrt2)$, is not among the three images, since its entries are both negative while all three images have a nonnegative $y$-entry. So III is false, and the answer is "I and II only", option 4.

---

:: id=rotation-matrix-19 kp=rotation-matrix d=3 section=rotations-sec3
? A triangle $S$ has vertices $(0, 0)$, $(4, 0)$ and $(0, 2)$. Which of the following are vertices of $S'$, the image of $S$ under a **clockwise** rotation of $\dfrac{2\pi}{3}$ radians about the origin?

I. $\left(-2, -2\sqrt3\right)$

II. $\left(-\sqrt3, -1\right)$

III. $\left(\sqrt3, -1\right)$

1. II only
2. I, II and III
3. I and III only
4. III only
5. I only

**Correct:** 3

**Solution:**
**Step:** A clockwise turn by $\theta$ uses $R_{-\theta} = \begin{bmatrix} \cos\theta & \sin\theta \\ -\sin\theta & \cos\theta \end{bmatrix}$. For $\theta = \frac{2\pi}{3}$ we have $\cos\theta = -\frac12$ and $\sin\theta = \frac{\sqrt3}{2}$, so the matrix is $\frac12\begin{bmatrix} -1 & \sqrt3 \\ -\sqrt3 & -1 \end{bmatrix}$.
**Step:** The vertex $(0, 0)$ stays at the origin, since a rotation about the origin does not move it.
**Step:** The vertex $(4, 0)$ goes to $\frac12(-4, -4\sqrt3) = (-2, -2\sqrt3)$, so I is a vertex. The vertex $(0, 2)$ goes to $\frac12(2\sqrt3, -2) = (\sqrt3, -1)$, so III is a vertex.
**Step:** Statement II, $(-\sqrt3, -1)$, differs from the true image $(\sqrt3, -1)$ in the sign of the first entry. That is the answer you would get by turning the other way. So the answer is "I and III only", option 3.

---

:: id=rotation-matrix-20 kp=rotation-matrix d=4 section=rotations-sec3
? A triangle $S$ has vertices $(2, 0)$, $(0, 4)$ and $(2, 4)$. Which of the following are vertices of $S'$, the image of $S$ under a counterclockwise rotation of $\dfrac{\pi}{6}$ radians about the origin?

I. $\left(\sqrt3, 1\right)$

II. $\left(2, 2\sqrt3\right)$

III. $\left(\sqrt3 - 2, 1 + 2\sqrt3\right)$

1. I only
2. I, II and III
3. II and III only
4. I and III only
5. III only

**Correct:** 4

**Solution:**
**Step:** For a counterclockwise turn by $\frac{\pi}{6}$, $R = \begin{bmatrix} \frac{\sqrt3}{2} & -\frac12 \\ \frac12 & \frac{\sqrt3}{2} \end{bmatrix}$. We place the vertices as columns of $X = \begin{bmatrix} 2 & 0 & 2 \\ 0 & 4 & 4 \end{bmatrix}$ and compute $RX$.
**Step:** The first column of $RX$ is $R(2, 0) = (\sqrt3, 1)$. The second is $R(0, 4) = \left(-2, 2\sqrt3\right)$, and the third is $R(2, 4) = \left(\sqrt3 - 2,\ 1 + 2\sqrt3\right)$.
**Step:** So I is a vertex and III is a vertex. Statement II, $(2, 2\sqrt3)$, has the right second entry for $R(0, 4)$ but the wrong sign on the first entry, so it is not a vertex.
**Step:** Check with lengths, which a rotation keeps: $|(2, 4)| = \sqrt{20}$ and $|(\sqrt3 - 2,\ 1 + 2\sqrt3)| = \sqrt{(7 - 4\sqrt3) + (13 + 4\sqrt3)} = \sqrt{20}$. The answer is "I and III only", option 4.
