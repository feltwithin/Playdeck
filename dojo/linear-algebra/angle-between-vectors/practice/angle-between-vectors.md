:: id=angle-between-vectors-01 kp=angle-between-vectors d=1 section=angle-between-vectors-sec1
? Find the angle between $\vec a = (1, 4, 2)$ and $\vec b = (3, 1, 2)$. Round to the nearest degree.

**Answer:** 50
**Tolerance:** 0.5

**Solution:**
**Step:** The angle between two vectors satisfies
$$\cos\theta = \frac{\vec a\cdot\vec b}{|\vec a|\,|\vec b|},$$
where $\vec a\cdot\vec b$ is the sum of the products of matching components and $|\vec a|$, $|\vec b|$ are the lengths. We compute these three numbers, then undo the cosine.
**Step:** The dot product is $\vec a\cdot\vec b = 1\cdot 3 + 4\cdot 1 + 2\cdot 2 = 3 + 4 + 4 = 11$.
**Step:** The lengths are $|\vec a| = \sqrt{1 + 16 + 4} = \sqrt{21}$ and $|\vec b| = \sqrt{9 + 1 + 4} = \sqrt{14}$.
**Step:** $\cos\theta = \dfrac{11}{\sqrt{21}\sqrt{14}} = \dfrac{11}{\sqrt{294}} \approx 0.6415$, so $\theta = \arccos(0.6415) \approx 50.1^\circ$. To the nearest degree that is $50^\circ$.
**Step:** The dot product is positive, so the angle should be acute, and it is.

---

:: id=angle-between-vectors-02 kp=angle-between-vectors d=1 section=angle-between-vectors-sec1
? Find the angle between $\vec a = \begin{pmatrix} 3 \\ 5 \end{pmatrix}$ and $\vec b = \begin{pmatrix} 7 \\ -2 \end{pmatrix}$. Round to $1$ decimal place.

**Answer:** 75
**Tolerance:** 0.05

**Solution:**
**Step:** The angle comes from $\cos\theta = \dfrac{\vec a\cdot\vec b}{|\vec a||\vec b|}$. In 2D each sum has two terms.
**Step:** The dot product is $3\cdot 7 + 5\cdot(-2) = 21 - 10 = 11$.
**Step:** The lengths are $|\vec a| = \sqrt{9 + 25} = \sqrt{34}$ and $|\vec b| = \sqrt{49 + 4} = \sqrt{53}$.
**Step:** $\cos\theta = \dfrac{11}{\sqrt{34}\sqrt{53}} = \dfrac{11}{\sqrt{1802}} \approx 0.2591$, so $\theta = \arccos(0.2591) \approx 75.0^\circ$.
**Step:** Check: the dot product is positive, so the angle is acute.

---

:: id=angle-between-vectors-03 kp=angle-between-vectors d=2 section=angle-between-vectors-sec1
? Find the angle between $\vec a = (2, -3, 1)$ and $\vec b = (-1, 4, 2)$. Round to $1$ decimal place.

**Answer:** 134.4
**Tolerance:** 0.05

**Solution:**
**Step:** Use $\cos\theta = \dfrac{\vec a\cdot\vec b}{|\vec a||\vec b|}$: a dot product, two lengths, then $\arccos$.
**Step:** The dot product is $2(-1) + (-3)(4) + 1\cdot 2 = -2 - 12 + 2 = -12$.
**Step:** The lengths are $|\vec a| = \sqrt{4 + 9 + 1} = \sqrt{14}$ and $|\vec b| = \sqrt{1 + 16 + 4} = \sqrt{21}$.
**Step:** $\cos\theta = \dfrac{-12}{\sqrt{14}\sqrt{21}} = \dfrac{-12}{\sqrt{294}} \approx -0.6999$. The cosine is negative, so we expect an obtuse angle.
**Step:** $\theta = \arccos(-0.6999) \approx 134.4^\circ$. Your calculator gives an angle between $0^\circ$ and $180^\circ$ directly, which is exactly the range we want, so there is nothing more to adjust.

---

:: id=angle-between-vectors-04 kp=angle-between-vectors d=2 section=angle-between-vectors-sec1
? Find the angle between $\vec a = (3, 3, 0)$ and $\vec b = (1, 0, 0)$, in degrees.

**Answer:** 45

**Solution:**
**Step:** Use $\cos\theta = \dfrac{\vec a\cdot\vec b}{|\vec a||\vec b|}$.
**Step:** The dot product is $3\cdot 1 + 3\cdot 0 + 0\cdot 0 = 3$. The lengths are $|\vec a| = \sqrt{9 + 9 + 0} = 3\sqrt2$ and $|\vec b| = 1$.
**Step:** $\cos\theta = \dfrac{3}{3\sqrt2\cdot 1} = \dfrac{1}{\sqrt2}$, a standard value, so $\theta = 45^\circ$ exactly.
**Step:** Sanity check: $\vec b$ points along the $x$-axis, and $\vec a = (3, 3, 0)$ lies halfway between the $x$- and $y$-axes, so $45^\circ$ makes sense.

---

:: id=angle-between-vectors-05 kp=angle-between-vectors d=2 section=angle-between-vectors-sec2
? **From Algebra Exercise Sheet "Vectors" #15.** Let $A = (1, 1, 1)$, $B = (2, 2, 1)$ and $C = (2, 1, 2)$. Find the angle $\angle(A, B, C)$ at $B$, in degrees.

**Answer:** 60

**Solution:**
**Step:** The angle at $B$ is the angle between the two sides that leave $B$, the vectors $\overrightarrow{BA}$ and $\overrightarrow{BC}$. Each is "head minus tail", and the angle comes from $\cos\theta = \dfrac{\overrightarrow{BA}\cdot\overrightarrow{BC}}{|\overrightarrow{BA}||\overrightarrow{BC}|}$.
**Step:** $\overrightarrow{BA} = A - B = (1-2,\ 1-2,\ 1-1) = (-1, -1, 0)$ and $\overrightarrow{BC} = C - B = (2-2,\ 1-2,\ 2-1) = (0, -1, 1)$.
**Step:** The dot product is $0 + 1 + 0 = 1$. Both lengths are $\sqrt{1 + 1 + 0} = \sqrt2$.
**Step:** $\cos\theta = \dfrac{1}{\sqrt2\sqrt2} = \dfrac12$, so $\theta = 60^\circ$ exactly.

---

:: id=angle-between-vectors-06 kp=angle-between-vectors d=2 section=angle-between-vectors-sec2
? Find $\angle BAC$ for $A(1, 2, 0)$, $B(3, 2, 1)$ and $C(1, 4, 1)$. Round to the nearest degree.

**Answer:** 78
**Tolerance:** 0.5

**Solution:**
**Step:** The angle is at $A$, the middle letter. So we need the vectors $\overrightarrow{AB}$ and $\overrightarrow{AC}$, each as head minus tail, then $\cos\theta = \dfrac{\overrightarrow{AB}\cdot\overrightarrow{AC}}{|\overrightarrow{AB}||\overrightarrow{AC}|}$.
**Step:** $\overrightarrow{AB} = (3-1,\ 2-2,\ 1-0) = (2, 0, 1)$ and $\overrightarrow{AC} = (1-1,\ 4-2,\ 1-0) = (0, 2, 1)$.
**Step:** The dot product is $0 + 0 + 1 = 1$. Both lengths are $\sqrt{4 + 0 + 1} = \sqrt5$.
**Step:** $\cos\theta = \dfrac{1}{\sqrt5\sqrt5} = \dfrac15 = 0.2$, so $\theta = \arccos(0.2) \approx 78.5^\circ$, which is $78^\circ$ to the nearest degree.

---

:: id=angle-between-vectors-07 kp=angle-between-vectors d=2 section=angle-between-vectors-sec2
? Find $\angle QPR$ for $P(2, 1, 3)$, $Q(3, 2, 2)$ and $R(4, 0, 4)$, in degrees.

**Answer:** 90

**Solution:**
**Step:** The middle letter is $P$, so the angle is at $P$, between $\overrightarrow{PQ}$ and $\overrightarrow{PR}$.
**Step:** $\overrightarrow{PQ} = (3-2,\ 2-1,\ 2-3) = (1, 1, -1)$ and $\overrightarrow{PR} = (4-2,\ 0-1,\ 4-3) = (2, -1, 1)$.
**Step:** The dot product is $2 - 1 - 1 = 0$. Since neither vector is zero, $\cos\theta = \dfrac{0}{|\overrightarrow{PQ}||\overrightarrow{PR}|} = 0$.
**Step:** So $\theta = 90^\circ$: the triangle has a right angle at $P$. A dot product of $0$ is a quick test for that, with no need for the lengths.

---

:: id=angle-between-vectors-08 kp=angle-between-vectors d=3 section=angle-between-vectors-sec2
? Find $\angle ABC$ for $A(2, 3, -1)$, $B(0, 1, 1)$ and $C(4, 1, 3)$. Round to $1$ decimal place.

**Answer:** 75
**Tolerance:** 0.05

**Solution:**
**Step:** This time the middle letter is $B$, so the angle is at $B$. We need $\overrightarrow{BA}$ and $\overrightarrow{BC}$. The common mistake is to use $A$ as the corner out of habit.
**Step:** $\overrightarrow{BA} = (2-0,\ 3-1,\ -1-1) = (2, 2, -2)$ and $\overrightarrow{BC} = (4-0,\ 1-1,\ 3-1) = (4, 0, 2)$.
**Step:** The dot product is $8 + 0 - 4 = 4$. The lengths are $|\overrightarrow{BA}| = \sqrt{4 + 4 + 4} = \sqrt{12}$ and $|\overrightarrow{BC}| = \sqrt{16 + 0 + 4} = \sqrt{20}$.
**Step:** $\cos\theta = \dfrac{4}{\sqrt{12}\sqrt{20}} = \dfrac{4}{\sqrt{240}} \approx 0.2582$, so $\theta = \arccos(0.2582) \approx 75.0^\circ$.

---

:: id=angle-between-vectors-09 kp=angle-between-vectors d=2 section=angle-between-vectors-sec3
? Let $\vec a = (2t, 1)$ and $\vec b = (3, t)$, and suppose $\vec a\cdot\vec b = 14$. Find the angle between $\vec a$ and $\vec b$, to $1$ decimal place.

**Answer:** 19.7
**Tolerance:** 0.05

**Solution:**
**Step:** The vectors contain the unknown $t$, but the dot product is given. Write the dot product with components, in terms of $t$, and set it equal to the given value to find $t$.
**Step:** $\vec a\cdot\vec b = (2t)(3) + (1)(t) = 7t$. Setting $7t = 14$ gives $t = 2$.
**Step:** Now $\vec a = (4, 1)$ and $\vec b = (3, 2)$, and the dot product is $12 + 2 = 14$ ✓. The lengths are $|\vec a| = \sqrt{17}$ and $|\vec b| = \sqrt{13}$.
**Step:** $\cos\theta = \dfrac{14}{\sqrt{17}\sqrt{13}} = \dfrac{14}{\sqrt{221}} \approx 0.9417$, so $\theta = \arccos(0.9417) \approx 19.7^\circ$.

---

:: id=angle-between-vectors-10 kp=angle-between-vectors d=4 section=angle-between-vectors-sec3
? Consider the points $A(t, 1, 0)$, $B(2t, 2, 1)$ and $C(3, t^2 + 1, -2)$. Given that $\overrightarrow{AB}\cdot\overrightarrow{AC} = 7$, find $\angle BAC$ to $1$ decimal place.

**Answer:** 76.8
**Tolerance:** 0.05

**Solution:**
**Step:** The points contain $t$, but the dot product $\overrightarrow{AB}\cdot\overrightarrow{AC}$ is given. First build the two vectors in terms of $t$ (head minus tail), then use the given dot product to find $t$.
**Step:** $\overrightarrow{AB} = (2t - t,\ 2 - 1,\ 1 - 0) = (t, 1, 1)$ and $\overrightarrow{AC} = (3 - t,\ t^2 + 1 - 1,\ -2 - 0) = (3 - t, t^2, -2)$.
**Step:** The dot product is $t(3 - t) + t^2 - 2 = 3t - t^2 + t^2 - 2 = 3t - 2$. The $t^2$ terms cancel, which leaves a linear equation.
**Step:** Setting $3t - 2 = 7$ gives $t = 3$. Then $\overrightarrow{AB} = (3, 1, 1)$ and $\overrightarrow{AC} = (0, 9, -2)$, and the dot product is $0 + 9 - 2 = 7$ ✓.
**Step:** The lengths are $|\overrightarrow{AB}| = \sqrt{9 + 1 + 1} = \sqrt{11}$ and $|\overrightarrow{AC}| = \sqrt{0 + 81 + 4} = \sqrt{85}$.
**Step:** $\cos\theta = \dfrac{7}{\sqrt{11}\sqrt{85}} = \dfrac{7}{\sqrt{935}} \approx 0.2289$, so $\theta = \arccos(0.2289) \approx 76.8^\circ$.

---

:: id=angle-between-vectors-11 kp=angle-between-vectors d=4 section=angle-between-vectors-sec3
? Let $\vec a = (t, t + 1, 2)$ and $\vec b = (t, 1, -3)$, with $t > 0$, and suppose $\vec a\cdot\vec b = 1$. Find the angle between $\vec a$ and $\vec b$ to $1$ decimal place.

**Answer:** 86.3
**Tolerance:** 0.05

**Solution:**
**Step:** Write the dot product in terms of $t$ and set it equal to the given value. This time $t$ appears in both vectors, so $t^2$ will appear.
**Step:** $\vec a\cdot\vec b = t\cdot t + (t + 1)(1) + 2(-3) = t^2 + t + 1 - 6 = t^2 + t - 5$.
**Step:** Setting $t^2 + t - 5 = 1$ gives $t^2 + t - 6 = 0$, which factors as $(t + 3)(t - 2) = 0$. So $t = -3$ or $t = 2$. The condition $t > 0$ picks $t = 2$.
**Step:** Then $\vec a = (2, 3, 2)$ and $\vec b = (2, 1, -3)$. Check: $4 + 3 - 6 = 1$ ✓. The lengths are $|\vec a| = \sqrt{4 + 9 + 4} = \sqrt{17}$ and $|\vec b| = \sqrt{4 + 1 + 9} = \sqrt{14}$.
**Step:** $\cos\theta = \dfrac{1}{\sqrt{17}\sqrt{14}} = \dfrac{1}{\sqrt{238}} \approx 0.0648$, so $\theta = \arccos(0.0648) \approx 86.3^\circ$. The dot product is small and positive, so the angle is just under $90^\circ$.
