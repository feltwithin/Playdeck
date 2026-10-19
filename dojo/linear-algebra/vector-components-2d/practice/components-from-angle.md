:: id=components-from-angle-01 kp=components-from-angle d=2 section=components-from-angle-sec2
? **From Algebra Exercise Sheet "Vectors" #7(a).** A force $\vec F_1$ has magnitude $4$ N and acts at an angle of $45^\circ$ to the positive $x$-axis. Find its components. Give exact values.

**Input:** $F_{1x} =$
**Answer:** 2\sqrt{2}
**Input:** $F_{1y} =$
**Answer:** 2\sqrt{2}

**Solution:**
**Step:** A vector of magnitude $|\vec F|$ at angle $\theta$ to the positive $x$-axis has components $F_x = |\vec F|\cos\theta$ and $F_y = |\vec F|\sin\theta$. These come from the right triangle whose hypotenuse is the force arrow.
**Step:** For $|\vec F_1| = 4$ and $\theta = 45^\circ$, both $\cos 45^\circ$ and $\sin 45^\circ$ equal $\dfrac{\sqrt2}{2}$.
**Step:** So $F_{1x} = 4 \cdot \dfrac{\sqrt2}{2} = 2\sqrt2$ and $F_{1y} = 2\sqrt2$. Check: at $45^\circ$ the two components are equal, and $\sqrt{8 + 8} = 4$ is the magnitude.

---

:: id=components-from-angle-02 kp=components-from-angle d=2 section=components-from-angle-sec2
? **From Algebra Exercise Sheet "Vectors" #7(a).** A force $\vec F_2$ has magnitude $3$ N and acts at an angle of $120^\circ$ to the positive $x$-axis. Find its components. Give exact values.

**Input:** $F_{2x} =$
**Answer:** -\frac{3}{2}
**Input:** $F_{2y} =$
**Answer:** \frac{3\sqrt{3}}{2}

**Solution:**
**Step:** The components of a vector at angle $\theta$ to the positive $x$-axis are $F_x = |\vec F|\cos\theta$ and $F_y = |\vec F|\sin\theta$, valid in every quadrant.
**Step:** $120^\circ$ is in the second quadrant, $60^\circ$ before the negative $x$-axis. So $\cos 120^\circ = -\dfrac12$ (negative: the force points left) and $\sin 120^\circ = \dfrac{\sqrt3}{2}$ (positive: it points up).
**Step:** $F_{2x} = 3 \cdot \left(-\dfrac12\right) = -\dfrac32$ and $F_{2y} = 3 \cdot \dfrac{\sqrt3}{2} = \dfrac{3\sqrt3}{2}$. Check: $\dfrac94 + \dfrac{27}{4} = 9$, which is $3^2$.

---

:: id=components-from-angle-03 kp=components-from-angle d=2 section=components-from-angle-sec2
? **From Algebra Exercise Sheet "Vectors" #7(a).** A force $\vec F_3$ has magnitude $2$ N and acts at an angle of $330^\circ$ to the positive $x$-axis. Find its components. Give exact values.

**Input:** $F_{3x} =$
**Answer:** \sqrt{3}
**Input:** $F_{3y} =$
**Answer:** -1

**Solution:**
**Step:** The components are $F_x = |\vec F|\cos\theta$ and $F_y = |\vec F|\sin\theta$. We evaluate the cosine and sine of the given angle, taking care with signs.
**Step:** $330^\circ$ is in the fourth quadrant, $30^\circ$ short of a full turn, so $\cos 330^\circ = \cos 30^\circ = \dfrac{\sqrt3}{2}$ (positive) and $\sin 330^\circ = -\sin 30^\circ = -\dfrac12$ (negative).
**Step:** $F_{3x} = 2 \cdot \dfrac{\sqrt3}{2} = \sqrt3$ and $F_{3y} = 2 \cdot \left(-\dfrac12\right) = -1$. The force points right and slightly down, as expected for $330^\circ$.

---

:: id=components-from-angle-04 kp=components-from-angle d=3 section=components-from-angle-sec2
? **From Algebra Exercise Sheet "Vectors" #7(b).** Three forces act on a point: $\vec F_1$ of $4$ N at $45^\circ$, $\vec F_2$ of $3$ N at $120^\circ$ and $\vec F_3$ of $2$ N at $330^\circ$, all measured from the positive $x$-axis. Find the components of the resulting force $\vec F = \vec F_1 + \vec F_2 + \vec F_3$. Round to $2$ decimal places.

**Input:** $F_x =$
**Answer:** 3.06
**Input:** $F_y =$
**Answer:** 4.43
**Tolerance:** 0.01

**Solution:**
**Step:** Forces add like vectors: the resultant's components are the sums of the components. First we need each force's components, $F_x = |\vec F|\cos\theta$ and $F_y = |\vec F|\sin\theta$.
**Step:** $\vec F_1 = (2\sqrt2,\ 2\sqrt2) \approx (2.83,\ 2.83)$, $\vec F_2 = \left(-\tfrac32,\ \tfrac{3\sqrt3}{2}\right) \approx (-1.50,\ 2.60)$, and $\vec F_3 = (\sqrt3,\ -1) \approx (1.73,\ -1)$.
**Step:** Add the $x$-components: $2.83 - 1.50 + 1.73 \approx 3.06$.
**Step:** Add the $y$-components: $2.83 + 2.60 - 1 \approx 4.43$.
**Step:** So $\vec F \approx (3.06,\ 4.43)$. Check: the large positive $F_y$ comes from the two forces pointing up ($F_1$ and $F_2$), and the smaller $F_3$ pulls down only a little.

---

:: id=components-from-angle-05 kp=components-from-angle d=4 section=components-from-angle-sec2
? **From Algebra Exercise Sheet "Vectors" #7(c).** The resulting force of the three forces $\vec F_1$ ($4$ N at $45^\circ$), $\vec F_2$ ($3$ N at $120^\circ$) and $\vec F_3$ ($2$ N at $330^\circ$) is $\vec F = (3.06,\ 4.43)$ (rounded). Find its magnitude $|\vec F|$ in newtons. Round to $2$ decimal places.

**Answer:** 5.38
**Tolerance:** 0.01

**Solution:**
**Step:** The magnitude of a 2D vector is the hypotenuse of the right triangle formed by its components: $|\vec F| = \sqrt{F_x^2 + F_y^2}$.
**Step:** Substitute the components of the resultant. Using the exact sums, $F_x = 2\sqrt2 - \tfrac32 + \sqrt3 \approx 3.0605$ and $F_y = 2\sqrt2 + \tfrac{3\sqrt3}{2} - 1 \approx 4.4265$. (The rounded $3.06$ and $4.43$ give the same answer to $2$ decimal places.)
**Step:** $F_x^2 + F_y^2 \approx 9.367 + 19.594 = 28.96$, so $|\vec F| \approx \sqrt{28.96} \approx 5.38$ N.
**Step:** Check: $5.38$ N is more than the biggest single force ($4$ N) and less than $4 + 3 + 2 = 9$ N, the most they could ever add up to. The forces point in different directions and partly cancel (for example $\vec F_2$ pulls left), so a value in between is sensible.

---

:: id=components-from-angle-06 kp=components-from-angle d=4 section=components-from-angle-sec2
? **From Algebra Exercise Sheet "Vectors" #7(d).** The resulting force of the three forces $\vec F_1$ ($4$ N at $45^\circ$), $\vec F_2$ ($3$ N at $120^\circ$) and $\vec F_3$ ($2$ N at $330^\circ$) is $\vec F = (3.06,\ 4.43)$ (rounded). Find the angle that $\vec F$ makes with the positive $x$-axis, in degrees. Round to $1$ decimal place.

**Answer:** 55.3
**Tolerance:** 0.05

**Solution:**
**Step:** The angle of a vector with the positive $x$-axis satisfies $\tan\theta = \dfrac{F_y}{F_x}$. This is the inverse of the lesson's formulas, $F_x = |\vec F|\cos\theta$ and $F_y = |\vec F|\sin\theta$: dividing the second by the first leaves $\tan\theta$.
**Step:** Both components are positive, so $\vec F$ is in the first quadrant and no correction of $\arctan$ is needed. $\tan\theta = \dfrac{4.4265}{3.0605} \approx 1.446$.
**Step:** $\theta = \arctan(1.446) \approx 55.3^\circ$.
**Step:** Check by rebuilding: $5.38\cos 55.3^\circ \approx 3.06$ and $5.38\sin 55.3^\circ \approx 4.42$, which are the components we started from.

---

:: id=components-from-angle-07 kp=components-from-angle d=1 section=components-from-angle-sec1
? The vector $\vec a$ makes the angle $\theta = 133^\circ$ with the positive $x$-axis, as in the picture, and $|\vec a| = 2$. Let $X$ be the foot of the perpendicular from the head $A$ to the $x$-axis. Find the length of $XA$. Round to $1$ decimal place.

![Vector a from the origin to A in the second quadrant at angle theta from the positive x-axis, with the foot X on the negative x-axis](https://posh-nightingale-269.convex.site/dojo/figures/55ab78d9ebfebaee.svg)

**Answer:** 1.5
**Tolerance:** 0.05

**Solution:**
**Step:** In the right triangle $OXA$ the hypotenuse is $OA = |\vec a| = 2$. We need the angle of the triangle at $O$. The angle $\theta = 133^\circ$ is measured from the positive $x$-axis, and the triangle lies on the negative side, so its angle at $O$ is $180^\circ - 133^\circ = 47^\circ$.
**Step:** $XA$ is the side opposite that $47^\circ$ angle, so $XA = OA\sin 47^\circ$.
**Step:** $XA = 2\sin 47^\circ \approx 2 \cdot 0.731 \approx 1.5$.
**Step:** Check: $a_y = 2\sin 133^\circ$ gives the same value, because $\sin 133^\circ = \sin 47^\circ$.

---

:: id=components-from-angle-08 kp=components-from-angle d=1 section=components-from-angle-sec1
? The vector $\vec a$ makes the angle $\theta = 225^\circ$ with the positive $x$-axis and $|\vec a| = 4$. Let $X$ be the foot of the perpendicular from the head of $\vec a$ to the $x$-axis. Find the length of $OX$.

**Answer:** 2\sqrt{2}

**Solution:**
**Step:** The right triangle $OXA$ has hypotenuse $OA = |\vec a| = 4$. Its angle at $O$ is the gap between the arrow and the nearest part of the $x$-axis. Here $225^\circ$ is $45^\circ$ past the negative $x$-axis, since $225^\circ - 180^\circ = 45^\circ$.
**Step:** $OX$ is adjacent to that $45^\circ$ angle, so $OX = OA\cos 45^\circ = 4 \cdot \dfrac{\sqrt2}{2} = 2\sqrt2$.
**Step:** Check: with $45^\circ$ the two legs are equal, and $\sqrt{8 + 8} = 4$ is the hypotenuse. So $2\sqrt2 \approx 2.83$ is right.

---

:: id=components-from-angle-09 kp=components-from-angle d=1 section=components-from-angle-sec2
? Find the components of the vector $\vec a$ that makes the angle $\theta = -30^\circ$ with the positive $x$-axis and has $|\vec a| = 8$. Give exact values.

**Input:** $a_x =$
**Answer:** 4\sqrt{3}
**Input:** $a_y =$
**Answer:** -4

**Solution:**
**Step:** The components are $a_x = |\vec a|\cos\theta$ and $a_y = |\vec a|\sin\theta$. A negative angle means we turn clockwise from the $x$-axis, so the vector points right and down.
**Step:** $\cos(-30^\circ) = \dfrac{\sqrt3}{2}$ and $\sin(-30^\circ) = -\dfrac12$. The cosine does not change with the sign of the angle, but the sine does.
**Step:** $a_x = 8 \cdot \dfrac{\sqrt3}{2} = 4\sqrt3$ and $a_y = 8 \cdot \left(-\dfrac12\right) = -4$. Check: $48 + 16 = 64 = 8^2$.

---

:: id=components-from-angle-10 kp=components-from-angle d=2 section=components-from-angle-sec2
? Find the components of the vector $\vec a$ that makes the angle $\theta = 110^\circ$ with the positive $x$-axis and has $|\vec a| = 7$. Round to $1$ decimal place.

**Input:** $a_x =$
**Answer:** -2.4
**Input:** $a_y =$
**Answer:** 6.6
**Tolerance:** 0.05

**Solution:**
**Step:** For a vector at angle $\theta$ to the positive $x$-axis, $a_x = |\vec a|\cos\theta$ and $a_y = |\vec a|\sin\theta$.
**Step:** $110^\circ$ is just past vertical, in the second quadrant, so we expect $a_x$ slightly negative and $a_y$ close to $7$.
**Step:** $a_x = 7\cos 110^\circ \approx 7 \cdot (-0.342) \approx -2.4$ and $a_y = 7\sin 110^\circ \approx 7 \cdot 0.940 \approx 6.6$. Both match what we expected.

---

:: id=components-from-angle-11 kp=components-from-angle d=3 section=components-from-angle-sec3
? Find the components of the vector $\vec a$ that makes the angle $\dfrac{\pi}{9}$ with the positive $y$-axis, pointing up and to the left, with $|\vec a| = 15$. Round to $1$ decimal place.

**Input:** $a_x =$
**Answer:** -5.1
**Input:** $a_y =$
**Answer:** 14.1
**Tolerance:** 0.05

**Solution:**
**Step:** The component formulas use the angle from the positive $x$-axis, so we first convert. Up and to the left means turning counterclockwise from the $y$-axis, so $\theta = \dfrac\pi2 + \dfrac\pi9 = \dfrac{11\pi}{18}$, which is $110^\circ$.
**Step:** Apply $a_x = |\vec a|\cos\theta$ and $a_y = |\vec a|\sin\theta$ (calculator in radian mode for $\frac{11\pi}{18}$): $a_x = 15\cos 110^\circ \approx -5.1$.
**Step:** $a_y = 15\sin 110^\circ \approx 14.1$.
**Step:** Check: the vector is only $20^\circ$ from the $y$-axis, so $a_y$ should be close to $15$ and $a_x$ small. And $\sqrt{5.1^2 + 14.1^2} \approx 15.0$.

---

:: id=components-from-angle-12 kp=components-from-angle d=2 section=components-from-angle-sec3
? Find the components of the vector $\vec a$ that makes the angle $\dfrac{\pi}{3}$ with the positive $y$-axis, pointing up and to the left, with $|\vec a| = 18$. Give exact values.

**Input:** $a_x =$
**Answer:** -9\sqrt{3}
**Input:** $a_y =$
**Answer:** 9

**Solution:**
**Step:** Convert the angle to one from the positive $x$-axis. The vector is up and to the left, so $\theta = \dfrac\pi2 + \dfrac\pi3 = \dfrac{5\pi}{6}$ ($150^\circ$).
**Step:** Use $a_x = |\vec a|\cos\theta$ and $a_y = |\vec a|\sin\theta$. At $150^\circ$, $\cos = -\dfrac{\sqrt3}{2}$ and $\sin = \dfrac12$.
**Step:** $a_x = 18 \cdot \left(-\dfrac{\sqrt3}{2}\right) = -9\sqrt3$ and $a_y = 18 \cdot \dfrac12 = 9$. Check: the vector is $60^\circ$ from vertical, so it leans more than it rises, and $|a_x| \approx 15.6 > a_y = 9$.

---

:: id=components-from-angle-13 kp=components-from-angle d=4 section=components-from-angle-sec3
? The vector $\vec a$ makes the angle $\dfrac{2\pi}{3}$ with the positive $y$-axis and points to the right and down, with $|\vec a| = 12$. Find its components. Give exact values.

**Input:** $a_x =$
**Answer:** 6\sqrt{3}
**Input:** $a_y =$
**Answer:** -6

**Solution:**
**Step:** The component formulas need the angle from the positive $x$-axis, so we convert first. The vector points to the right of the $y$-axis, so we turn **clockwise** from it: $\theta = \dfrac\pi2 - \dfrac{2\pi}{3} = -\dfrac\pi6$ (that is, $-30^\circ$).
**Step:** A negative angle is fine for the formulas. $a_x = |\vec a|\cos\theta$ gives $a_x = 12\cos\!\left(-\dfrac\pi6\right) = 12 \cdot \dfrac{\sqrt3}{2} = 6\sqrt3$.
**Step:** $a_y = 12\sin\!\left(-\dfrac\pi6\right) = 12 \cdot \left(-\dfrac12\right) = -6$.
**Step:** Check with a picture: from the $y$-axis, $120^\circ$ clockwise goes $90^\circ$ to the positive $x$-axis and $30^\circ$ more below it. So the vector points $30^\circ$ below the $x$-axis: right and down, matching $a_x > 0$ and $a_y < 0$.
