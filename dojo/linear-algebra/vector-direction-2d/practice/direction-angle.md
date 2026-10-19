:: id=direction-angle-01 kp=direction-angle d=1 section=direction-angle-sec1
? **From Algebra Exercise Sheet "Vectors" #6.** Let $\vec a = \begin{pmatrix} 1 \\ -2 \end{pmatrix}$. Find the norm (length) $|\vec a|$.

**Answer:** \sqrt{5}

**Solution:**
**Step:** The norm of a 2D vector is the length of the arrow. The right triangle with legs $|a_x|$ and $|a_y|$ has the arrow as its hypotenuse, so Pythagoras gives
$$|\vec a| = \sqrt{a_x^2 + a_y^2}.$$
**Step:** Substitute $a_x = 1$ and $a_y = -2$. Squaring removes the minus sign: $|\vec a| = \sqrt{1^2 + (-2)^2} = \sqrt{1 + 4}$.
**Step:** So $|\vec a| = \sqrt5 \approx 2.24$. The number $5$ has no square factor, so the root stays as it is. Check: the arrow runs $1$ and drops $2$, so its length must be more than $2$ and less than $1 + 2 = 3$.

---

:: id=direction-angle-02 kp=direction-angle d=2 section=direction-angle-sec3
? **From Algebra Exercise Sheet "Vectors" #6.** Let $\vec a = \begin{pmatrix} 1 \\ -2 \end{pmatrix}$. Find the angle $\varphi$ that $\vec a$ makes with the positive $x$-axis, measured counterclockwise between $0^\circ$ and $360^\circ$. Round to $1$ decimal place.

**Answer:** 296.6
**Tolerance:** 0.05

**Solution:**
**Step:** The angle $\varphi$ from the positive $x$-axis satisfies $\tan\varphi = \dfrac{a_y}{a_x}$. Because $\arctan$ only returns angles between $-90^\circ$ and $90^\circ$, we must then correct for the quadrant.
**Step:** Here $a_x = 1 > 0$ and $a_y = -2 < 0$, so the vector points right and down: the **fourth quadrant**. The tangent is $\tan\varphi = \dfrac{-2}{1} = -2$.
**Step:** The calculator gives $\arctan(-2) \approx -63.4^\circ$, which is the right direction but measured clockwise. In the fourth quadrant we add $360^\circ$:
$$\varphi \approx -63.4^\circ + 360^\circ = 296.6^\circ.$$
**Step:** Check: $296.6^\circ$ lies between $270^\circ$ and $360^\circ$, the range of the fourth quadrant.

---

:: id=direction-angle-03 kp=direction-angle d=1 section=direction-angle-sec1
? **From Algebra Exercise Sheet "Vectors" #6.** Let $\vec b = \begin{pmatrix} -3 \\ 4 \end{pmatrix}$. Find the norm (length) $|\vec b|$.

**Answer:** 5

**Solution:**
**Step:** The length of a 2D vector comes from Pythagoras: the components are the legs of a right triangle and the arrow is its hypotenuse, so
$$|\vec b| = \sqrt{b_x^2 + b_y^2}.$$
**Step:** Substitute $b_x = -3$ and $b_y = 4$. The square of $-3$ is $+9$, so $|\vec b| = \sqrt{9 + 16} = \sqrt{25}$.
**Step:** So $|\vec b| = 5$. This is the well-known $3$-$4$-$5$ right triangle, which is a good sign that the arithmetic is right.

---

:: id=direction-angle-04 kp=direction-angle d=2 section=direction-angle-sec2
? **From Algebra Exercise Sheet "Vectors" #6.** Let $\vec b = \begin{pmatrix} -3 \\ 4 \end{pmatrix}$. Find the angle $\varphi$ that $\vec b$ makes with the positive $x$-axis, measured counterclockwise between $0^\circ$ and $360^\circ$. Round to $1$ decimal place.

**Answer:** 126.9
**Tolerance:** 0.05

**Solution:**
**Step:** The angle $\varphi$ from the positive $x$-axis satisfies $\tan\varphi = \dfrac{b_y}{b_x}$, and $\arctan$ gives an angle between $-90^\circ$ and $90^\circ$ that may need a correction for the quadrant.
**Step:** Here $b_x = -3 < 0$ and $b_y = 4 > 0$, so $\vec b$ points left and up: the **second quadrant**, where $\varphi$ is between $90^\circ$ and $180^\circ$. The tangent is $\tan\varphi = \dfrac{4}{-3} = -\dfrac43$.
**Step:** $\arctan\!\left(-\tfrac43\right) \approx -53.1^\circ$, which points the wrong way. Add $180^\circ$ for the second quadrant:
$$\varphi \approx -53.1^\circ + 180^\circ = 126.9^\circ.$$
**Step:** Check: $126.9^\circ$ is between $90^\circ$ and $180^\circ$ as required.

---

:: id=direction-angle-05 kp=direction-angle d=1 section=direction-angle-sec1
? Find the angle that the vector $\vec a = \begin{pmatrix} 6 \\ 2 \end{pmatrix}$ makes with the positive $x$-axis, in degrees. Round to $1$ decimal place.

**Answer:** 18.4
**Tolerance:** 0.05

**Solution:**
**Step:** The angle $\theta$ from the positive $x$-axis satisfies $\tan\theta = \dfrac{a_y}{a_x}$, the opposite side over the adjacent side in the right triangle under the vector.
**Step:** Both components are positive, so $\vec a$ is in the first quadrant and $\arctan$ needs no correction. Here $\tan\theta = \dfrac26 = \dfrac13$.
**Step:** $\theta = \arctan\!\left(\tfrac13\right) \approx 18.4^\circ$. Check: the vector is long and flat, so a small angle is expected.

---

:: id=direction-angle-06 kp=direction-angle d=1 section=direction-angle-sec1
? Find the angle that the vector $\vec u = \begin{pmatrix} 1 \\ \sqrt3 \end{pmatrix}$ makes with the positive $x$-axis, in degrees.

**Answer:** 60
**Tolerance:** 0.05

**Solution:**
**Step:** The angle with the positive $x$-axis satisfies $\tan\theta = \dfrac{u_y}{u_x}$. Both components are positive, so $\vec u$ is in the first quadrant and $\theta = \arctan\!\left(\dfrac{u_y}{u_x}\right)$.
**Step:** Here $\tan\theta = \dfrac{\sqrt3}{1} = \sqrt3$. This is the tangent of the standard angle $60^\circ$ (the $30^\circ$-$60^\circ$-$90^\circ$ triangle has legs $1$ and $\sqrt3$).
**Step:** So $\theta = 60^\circ$ exactly.

---

:: id=direction-angle-07 kp=direction-angle d=2 section=direction-angle-sec2
? Find the angle that the vector $\vec a = \begin{pmatrix} -4 \\ -3 \end{pmatrix}$ makes with the positive $x$-axis, in degrees, between $0^\circ$ and $360^\circ$. Round to $1$ decimal place.

**Answer:** 216.9
**Tolerance:** 0.05

**Solution:**
**Step:** The angle satisfies $\tan\theta = \dfrac{a_y}{a_x}$, and for a vector in the second or third quadrant we must add $180^\circ$ to the calculator's $\arctan$, because $\arctan$ only returns angles between $-90^\circ$ and $90^\circ$.
**Step:** Both components are negative, so $\vec a$ is in the **third quadrant** and $\theta$ lies between $180^\circ$ and $270^\circ$. The tangent is $\dfrac{-3}{-4} = \dfrac34$, which is positive: the two minus signs cancel.
**Step:** $\arctan\!\left(\tfrac34\right) \approx 36.9^\circ$ is a first-quadrant angle, the exact opposite direction. Add $180^\circ$: $\theta \approx 216.9^\circ$.
**Step:** Check: $216.9^\circ$ is between $180^\circ$ and $270^\circ$.

---

:: id=direction-angle-08 kp=direction-angle d=2 section=direction-angle-sec2
? Find the angle that the vector $\vec a = \begin{pmatrix} -2 \\ 5 \end{pmatrix}$ makes with the positive $x$-axis, in degrees. Round to $1$ decimal place.

**Answer:** 111.8
**Tolerance:** 0.05

**Solution:**
**Step:** The angle $\theta$ satisfies $\tan\theta = \dfrac{a_y}{a_x}$. In the second and third quadrants the correct angle is $\arctan\!\left(\dfrac{a_y}{a_x}\right) + 180^\circ$.
**Step:** The vector points left ($-2$) and up ($5$): the **second quadrant**, so $\theta$ is between $90^\circ$ and $180^\circ$. The tangent is $\dfrac{5}{-2} = -2.5$.
**Step:** $\arctan(-2.5) \approx -68.2^\circ$. Adding $180^\circ$ gives $\theta \approx 111.8^\circ$.
**Step:** Check: $111.8^\circ$ is just past $90^\circ$, and the vector is steep, so it leans only a little to the left of vertical.

---

:: id=direction-angle-09 kp=direction-angle d=2 section=direction-angle-sec3
? Find the angle that the vector $\vec v = \begin{pmatrix} 2 \\ -3 \end{pmatrix}$ makes with the positive $x$-axis, in degrees, between $0^\circ$ and $360^\circ$. Round to $1$ decimal place.

**Answer:** 303.7
**Tolerance:** 0.05

**Solution:**
**Step:** The angle $\theta$ satisfies $\tan\theta = \dfrac{v_y}{v_x}$. A fourth-quadrant vector has a negative calculator angle, so we add $360^\circ$ to express it between $270^\circ$ and $360^\circ$.
**Step:** $v_x = 2 > 0$ and $v_y = -3 < 0$, so $\vec v$ points right and down: the **fourth quadrant**. $\tan\theta = \dfrac{-3}{2} = -1.5$.
**Step:** $\arctan(-1.5) \approx -56.3^\circ$. Add $360^\circ$: $\theta \approx 303.7^\circ$.
**Step:** Check: $303.7^\circ$ lies between $270^\circ$ and $360^\circ$, and $360^\circ - 303.7^\circ = 56.3^\circ$ is how far below the $x$-axis the arrow points.

---

:: id=direction-angle-10 kp=direction-angle d=2 section=direction-angle-sec3
? Find the angle that the vector $\vec a = \begin{pmatrix} 2 \\ -7 \end{pmatrix}$ makes with the positive $x$-axis, in degrees, between $0^\circ$ and $360^\circ$. Round to $1$ decimal place.

**Answer:** 285.9
**Tolerance:** 0.05

**Solution:**
**Step:** The angle satisfies $\tan\theta = \dfrac{a_y}{a_x}$. For a vector in the fourth quadrant ($a_x > 0$, $a_y < 0$) the correct angle is $\arctan\!\left(\dfrac{a_y}{a_x}\right) + 360^\circ$.
**Step:** Here $\tan\theta = \dfrac{-7}{2} = -3.5$ and $\arctan(-3.5) \approx -74.1^\circ$.
**Step:** Add $360^\circ$: $\theta \approx 285.9^\circ$. Check: the vector is steep and points down, so an angle a little above $270^\circ$ (straight down) makes sense.

---

:: id=direction-angle-11 kp=direction-angle d=3 section=direction-angle-sec4
? Find the smallest angle that the vector $\vec a = \begin{pmatrix} -1 \\ -\sqrt3 \end{pmatrix}$ makes with the positive $y$-axis, in degrees.

**Answer:** 150
**Tolerance:** 0.05

**Solution:**
**Step:** First find the angle $\theta$ from the positive $x$-axis, then compare it with the $y$-axis at $90^\circ$. The gap is $|\theta - 90^\circ|$, and if it is more than $180^\circ$ the smallest angle is $360^\circ$ minus the gap.
**Step:** Both components are negative: the third quadrant. $\tan\theta = \dfrac{-\sqrt3}{-1} = \sqrt3$, so the calculator gives $60^\circ$, and adding $180^\circ$ gives $\theta = 240^\circ$.
**Step:** The gap to the $y$-axis is $|240^\circ - 90^\circ| = 150^\circ$. That is not more than $180^\circ$, so it is already the smallest angle.
**Step:** Check with a picture: turning counterclockwise from the positive $y$-axis, the negative $x$-axis is $90^\circ$ away, and the vector sits $60^\circ$ further round (at $240^\circ$ instead of $180^\circ$). So the angle is $90^\circ + 60^\circ = 150^\circ$.

---

:: id=direction-angle-12 kp=direction-angle d=3 section=direction-angle-sec4
? Find the smallest angle that the vector $\vec a = \begin{pmatrix} -1 \\ -4 \end{pmatrix}$ makes with the positive $y$-axis, in degrees. Round to $2$ decimal places.

**Answer:** 165.96
**Tolerance:** 0.005

**Solution:**
**Step:** Plan: find $\theta$ from the positive $x$-axis, take the gap $|\theta - 90^\circ|$ to the $y$-axis, and use $360^\circ$ minus the gap when it exceeds $180^\circ$.
**Step:** Both components are negative: the third quadrant. $\tan\theta = \dfrac{-4}{-1} = 4$, so $\arctan 4 \approx 75.96^\circ$, and adding $180^\circ$ gives $\theta \approx 255.96^\circ$.
**Step:** The gap is $|255.96^\circ - 90^\circ| = 165.96^\circ$, which is less than $180^\circ$, so it is the smallest angle.
**Step:** Check: the vector points almost straight down, which is almost opposite the positive $y$-axis ($180^\circ$ away). An angle just under $180^\circ$ is right. It is $14.04^\circ$ short, matching $\arctan\!\left(\tfrac14\right) \approx 14.04^\circ$.

---

:: id=direction-angle-13 kp=direction-angle d=4 section=direction-angle-sec4
? Let $P = (1, 2)$ and $Q = (-3, -4)$. Find the smallest angle that the vector $\overrightarrow{PQ}$ makes with the positive $y$-axis, in degrees. Round to $1$ decimal place.

**Answer:** 146.3
**Tolerance:** 0.05

**Solution:**
**Step:** The vector $\overrightarrow{PQ}$ has components "head minus tail", and then we need its angle with the $y$-axis: find $\theta$ from the $x$-axis, take the gap $|\theta - 90^\circ|$, and use $360^\circ$ minus it if it exceeds $180^\circ$.
**Step:** Components: $\overrightarrow{PQ} = (-3 - 1,\ -4 - 2) = (-4, -6)$. Both are negative: the third quadrant.
**Step:** $\tan\theta = \dfrac{-6}{-4} = 1.5$, so $\arctan(1.5) \approx 56.3^\circ$, and adding $180^\circ$ gives $\theta \approx 236.3^\circ$.
**Step:** The gap to the $y$-axis is $|236.3^\circ - 90^\circ| = 146.3^\circ$. It is less than $180^\circ$, so this is the smallest angle.
**Step:** Check: the vector points down and left, so it is more than $90^\circ$ from the positive $y$-axis. And $146.3^\circ = 90^\circ + 56.3^\circ$: a quarter turn plus the $56.3^\circ$ the vector sits past the negative $x$-axis.

---

:: id=direction-angle-14 kp=direction-angle d=4 section=direction-angle-sec2
? Let $\vec a = \begin{pmatrix} 2 \\ -1 \end{pmatrix}$ and $\vec b = \begin{pmatrix} 3 \\ 4 \end{pmatrix}$. Find the angle that $2\vec a - 3\vec b$ makes with the positive $x$-axis, in degrees, between $0^\circ$ and $360^\circ$. Round to $1$ decimal place.

**Answer:** 250.3
**Tolerance:** 0.05

**Solution:**
**Step:** The direction of a vector comes from its components, so we first need $2\vec a - 3\vec b$ as a single vector. Scale each vector, then subtract component by component.
**Step:** $2\vec a = (4, -2)$ and $3\vec b = (9, 12)$, so $2\vec a - 3\vec b = (4 - 9,\ -2 - 12) = (-5, -14)$.
**Step:** Both components are negative: the third quadrant, so $\theta$ lies between $180^\circ$ and $270^\circ$. $\tan\theta = \dfrac{-14}{-5} = 2.8$.
**Step:** $\arctan(2.8) \approx 70.3^\circ$ is a first-quadrant angle. Add $180^\circ$: $\theta \approx 250.3^\circ$.
**Step:** Check: the vector is long in the downward direction, so an angle a bit short of $270^\circ$ (straight down) makes sense. A common mistake is to find the angle of $\vec a$ and $\vec b$ separately and combine them, but angles do not combine like components.
