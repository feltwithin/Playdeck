:: id=dot-product-components-01 kp=dot-product-components d=1 section=dot-product-components-sec1
? **From Algebra Exercise Sheet "Vectors" #8.** Let $\vec a = \begin{pmatrix} 2 \\ 1 \end{pmatrix}$ and $\vec b = \begin{pmatrix} -1 \\ 1 \end{pmatrix}$. Find $\vec a \cdot \vec b$.

**Answer:** -1

**Solution:**
**Step:** The dot product of two vectors given by components is the sum of the products of matching components: $\vec a\cdot\vec b = a_1b_1 + a_2b_2$. The result is a number.
**Step:** Substitute: $\vec a\cdot\vec b = 2\cdot(-1) + 1\cdot 1$.
**Step:** The products are $-2$ and $1$, so $\vec a \cdot \vec b = -2 + 1 = -1$. The negative sign tells us the angle between the vectors is more than $90^\circ$.

---

:: id=dot-product-components-02 kp=dot-product-components d=1 section=dot-product-components-sec1
? **From Algebra Exercise Sheet "Vectors" #8.** Let $\vec a = \begin{pmatrix} 2 \\ 1 \end{pmatrix}$ and $\vec c = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$. Find $\vec a \cdot \vec c$.

**Answer:** 2

**Solution:**
**Step:** For vectors in components, $\vec a\cdot\vec c = a_1c_1 + a_2c_2$: multiply matching components, then add.
**Step:** Substitute: $\vec a\cdot\vec c = 2\cdot 1 + 1\cdot 0 = 2 + 0$.
**Step:** So $\vec a\cdot\vec c = 2$. Notice that $\vec c = (1, 0)$ points along the $x$-axis, so the dot product simply picks out the $x$-component of $\vec a$.

---

:: id=dot-product-components-03 kp=dot-product-components d=1 section=dot-product-components-sec1
? **From Algebra Exercise Sheet "Vectors" #8.** Let $\vec b = \begin{pmatrix} -1 \\ 1 \end{pmatrix}$ and $\vec c = \begin{pmatrix} 1 \\ 0 \end{pmatrix}$. Find $\vec b \cdot \vec c$.

**Answer:** -1

**Solution:**
**Step:** Multiply matching components and add: $\vec b\cdot\vec c = b_1c_1 + b_2c_2$.
**Step:** Substitute: $\vec b\cdot\vec c = (-1)(1) + (1)(0) = -1 + 0$.
**Step:** So $\vec b\cdot\vec c = -1$. As in the previous item, dotting with $(1, 0)$ picks out the $x$-component, here $-1$.

---

:: id=dot-product-components-04 kp=dot-product-components d=1 section=dot-product-components-sec1
? Let $\vec a = \begin{pmatrix} -2 \\ 5 \\ 3 \end{pmatrix}$ and $\vec b = \begin{pmatrix} 4 \\ 0 \\ -1 \end{pmatrix}$. Find $\vec a \cdot \vec b$.

**Answer:** -11

**Solution:**
**Step:** For 3D vectors, $\vec a\cdot\vec b = a_1b_1 + a_2b_2 + a_3b_3$. We pair the first components, then the second, then the third, and add the three products.
**Step:** Substitute: $\vec a\cdot\vec b = (-2)(4) + (5)(0) + (3)(-1)$.
**Step:** The products are $-8$, $0$ and $-3$, so $\vec a\cdot\vec b = -8 + 0 - 3 = -11$. A zero component simply contributes nothing.

---

:: id=dot-product-components-05 kp=dot-product-components d=1 section=dot-product-components-sec1
? Let $\vec u = \langle -5, 3\rangle$ and $\vec v = \langle 4, 8\rangle$. Find $\vec u \cdot \vec v$.

**Answer:** 4

**Solution:**
**Step:** For 2D vectors, $\vec u\cdot\vec v = u_1v_1 + u_2v_2$: multiply matching components and add.
**Step:** Substitute: $\vec u \cdot \vec v = (-5)(4) + (3)(8)$.
**Step:** The products are $-20$ and $24$, so $\vec u\cdot\vec v = -20 + 24 = 4$.

---

:: id=dot-product-components-06 kp=dot-product-components d=2 section=dot-product-components-sec1
? **From Algebra Practice Test WS19/20 Q1(a).** Find the inner (dot) product of $\vec a = (1, -3, 2, 9)$ and $\vec b = (2, -2, 1, 0)$.

**Answer:** 10

**Solution:**
**Step:** The inner product works for vectors with any number of components, as long as both have the same number: $\vec a\cdot\vec b = a_1b_1 + a_2b_2 + a_3b_3 + a_4b_4$. Both vectors here have $4$ components.
**Step:** Substitute: $\vec a\cdot\vec b = 1\cdot 2 + (-3)(-2) + 2\cdot 1 + 9\cdot 0$.
**Step:** The products are $2$, $6$, $2$ and $0$ (a negative times a negative is positive). So $\vec a\cdot\vec b = 2 + 6 + 2 + 0 = 10$.

---

:: id=dot-product-components-07 kp=dot-product-components d=2 section=dot-product-components-sec2
? **From Algebra Exercise Sheet "Vectors" #9.** Let $\vec a = \begin{pmatrix} -1 \\ 1 \\ 1 \end{pmatrix}$, $\vec b = \begin{pmatrix} 2 \\ 1 \\ 3 \end{pmatrix}$ and $\vec c = \begin{pmatrix} -1 \\ -1 \\ 1 \end{pmatrix}$. Which pairs of these vectors are orthogonal?

1. Only $\vec a$ and $\vec b$
2. Only $\vec a$ and $\vec c$
3. Only $\vec b$ and $\vec c$
4. $\vec a$ and $\vec b$, and also $\vec a$ and $\vec c$
5. None of the pairs

**Correct:** 3

**Solution:**
**Step:** Two vectors are orthogonal (perpendicular) exactly when their dot product is $0$. There are three pairs to test, so we compute three dot products.
**Step:** $\vec a$ and $\vec b$: $\vec a\cdot\vec b = (-1)(2) + (1)(1) + (1)(3) = -2 + 1 + 3 = 2 \neq 0$. Not orthogonal.
**Step:** $\vec a$ and $\vec c$: $\vec a\cdot\vec c = (-1)(-1) + (1)(-1) + (1)(1) = 1 - 1 + 1 = 1 \neq 0$. Not orthogonal.
**Step:** $\vec b$ and $\vec c$: $\vec b\cdot\vec c = (2)(-1) + (1)(-1) + (3)(1) = -2 - 1 + 3 = 0$. Orthogonal.
**Step:** Only the pair $\vec b, \vec c$ has dot product $0$, so the answer is option 3.

---

:: id=dot-product-components-08 kp=dot-product-components d=2 section=dot-product-components-sec2
? Let $\vec a = \begin{pmatrix} x \\ -8x \\ 4 \end{pmatrix}$ and $\vec b = \begin{pmatrix} x \\ 1 \\ 4 \end{pmatrix}$. Given that $\vec a \perp \vec b$, find $x$.

**Answer:** 4

**Solution:**
**Step:** Two vectors are perpendicular exactly when $\vec a\cdot\vec b = 0$. The unknown $x$ is in both vectors, so the dot product will be an expression in $x$.
**Step:** Compute it: $\vec a\cdot\vec b = x\cdot x + (-8x)(1) + 4\cdot 4 = x^2 - 8x + 16$.
**Step:** Set it to zero: $x^2 - 8x + 16 = 0$. This is a perfect square, $(x - 4)^2 = 0$, so there is a single solution, $x = 4$.
**Step:** Check: with $x = 4$, $\vec a = (4, -32, 4)$ and $\vec b = (4, 1, 4)$, and $16 - 32 + 16 = 0$.

---

:: id=dot-product-components-09 kp=dot-product-components d=2 section=dot-product-components-sec2
? Let $\vec u = \begin{pmatrix} x \\ -3 \end{pmatrix}$ and $\vec v = \begin{pmatrix} x \\ 12 \end{pmatrix}$. Given that $\vec u \perp \vec v$ and $x > 0$, find $x$.

**Answer:** 6

**Solution:**
**Step:** Perpendicular vectors have dot product $0$, so we set $\vec u\cdot\vec v = 0$.
**Step:** $\vec u\cdot\vec v = x\cdot x + (-3)(12) = x^2 - 36$.
**Step:** $x^2 - 36 = 0$ gives $x^2 = 36$, so $x = 6$ or $x = -6$.
**Step:** The condition $x > 0$ rules out $-6$, so $x = 6$. (Both values really do make the vectors perpendicular. The extra condition is what chooses one.)

---

:: id=dot-product-components-10 kp=dot-product-components d=3 section=dot-product-components-sec1
? **From Algebra Exercise Sheet "Vectors" #13(a).** Let $\vec a = (1, 2, 3)$ and $\vec b = (2, 1, -1)$. Compute $|\vec a + \vec b|^2 - |\vec a - \vec b|^2$. (The exercise asks to show that this always equals $4\,\vec a\cdot\vec b$; here we check it for these vectors.)

**Answer:** 4

**Solution:**
**Step:** Plan: build $\vec a + \vec b$ and $\vec a - \vec b$ by adding and subtracting components, then find each squared length as the sum of squared components: $|\vec v|^2 = v_1^2 + v_2^2 + v_3^2$.
**Step:** $\vec a + \vec b = (3, 3, 2)$, so $|\vec a + \vec b|^2 = 9 + 9 + 4 = 22$.
**Step:** $\vec a - \vec b = (-1, 1, 4)$, so $|\vec a - \vec b|^2 = 1 + 1 + 16 = 18$.
**Step:** The difference is $22 - 18 = 4$.
**Step:** Check with the identity: $\vec a\cdot\vec b = 2 + 2 - 3 = 1$, and $4\,\vec a\cdot\vec b = 4$. It matches.

---

:: id=dot-product-components-11 kp=dot-product-components d=3 section=dot-product-components-sec1
? **From Algebra Exercise Sheet "Vectors" #13(a).** Which argument correctly shows that $|\vec a + \vec b|^2 - |\vec a - \vec b|^2 = 4\,\vec a\cdot\vec b$ for all vectors?

1. Expand $|\vec a + \vec b|^2 = |\vec a|^2 + 2\,\vec a\cdot\vec b + |\vec b|^2$ and $|\vec a - \vec b|^2 = |\vec a|^2 - 2\,\vec a\cdot\vec b + |\vec b|^2$. Subtracting, the $|\vec a|^2$ and $|\vec b|^2$ terms cancel and $4\,\vec a\cdot\vec b$ is left.
2. Expand $|\vec a + \vec b|^2 = |\vec a|^2 + |\vec b|^2$ and $|\vec a - \vec b|^2 = |\vec a|^2 - |\vec b|^2$. Subtracting leaves $2|\vec b|^2$, which equals $4\,\vec a\cdot\vec b$.
3. Expand $|\vec a + \vec b|^2 = |\vec a|^2 + 2\,\vec a\cdot\vec b + |\vec b|^2$ and $|\vec a - \vec b|^2 = |\vec a|^2 - 2\,\vec a\cdot\vec b + |\vec b|^2$. Subtracting, the $|\vec a|^2$ and $|\vec b|^2$ terms cancel and $2\,\vec a\cdot\vec b$ is left.
4. Expand $|\vec a + \vec b|^2 = |\vec a|^2 + 2\,\vec a\cdot\vec b + |\vec b|^2$ and $|\vec a - \vec b|^2 = |\vec a|^2 - 2\,\vec a\cdot\vec b + |\vec b|^2$. Adding them, the $\vec a\cdot\vec b$ terms cancel, which gives the identity.
5. Use $|\vec a + \vec b| = |\vec a| + |\vec b|$ and $|\vec a - \vec b| = |\vec a| - |\vec b|$, then subtract the squares to get $4|\vec a||\vec b|$.

**Correct:** 1

**Solution:**
**Step:** The key fact is that a squared length is a dot product with itself, $|\vec v|^2 = \vec v\cdot\vec v$, and the dot product expands like ordinary brackets. So $|\vec a + \vec b|^2 = (\vec a + \vec b)\cdot(\vec a + \vec b) = |\vec a|^2 + 2\,\vec a\cdot\vec b + |\vec b|^2$, and replacing $\vec b$ by $-\vec b$ gives $|\vec a - \vec b|^2 = |\vec a|^2 - 2\,\vec a\cdot\vec b + |\vec b|^2$.
**Step:** Subtract the second from the first. The $|\vec a|^2$ terms cancel and the $|\vec b|^2$ terms cancel, which removes everything except the middle terms.
**Step:** The middle terms give $2\,\vec a\cdot\vec b - (-2\,\vec a\cdot\vec b) = 4\,\vec a\cdot\vec b$, because subtracting a negative adds. That is option 1.
**Step:** Why the others fail. Option 2 drops the middle term, which is exactly the part that matters. Option 3 has the right expansions but a wrong subtraction: it forgets that subtracting $-2\,\vec a\cdot\vec b$ doubles the term. Option 4 adds instead of subtracting, and adding cancels the dot-product terms, so it cannot give $4\,\vec a\cdot\vec b$. Option 5 uses $|\vec a + \vec b| = |\vec a| + |\vec b|$, which is false in general (lengths do not add).

---

:: id=dot-product-components-12 kp=dot-product-components d=3 section=dot-product-components-sec1
? **From Algebra Exercise Sheet "Vectors" #13(b).** Let $\vec a = (1, 2, 3)$ and $\vec b = (2, 1, -1)$. Compute $|\vec a + \vec b|^2 + |\vec a - \vec b|^2$. (The exercise asks to show that this always equals $2|\vec a|^2 + 2|\vec b|^2$; here we check it for these vectors.)

**Answer:** 40

**Solution:**
**Step:** Plan: find $\vec a + \vec b$ and $\vec a - \vec b$ by adding and subtracting components, then add up the squares of the components of each.
**Step:** $\vec a + \vec b = (3, 3, 2)$ has $|\vec a + \vec b|^2 = 9 + 9 + 4 = 22$, and $\vec a - \vec b = (-1, 1, 4)$ has $|\vec a - \vec b|^2 = 1 + 1 + 16 = 18$.
**Step:** The sum is $22 + 18 = 40$.
**Step:** Check with the identity: $|\vec a|^2 = 1 + 4 + 9 = 14$ and $|\vec b|^2 = 4 + 1 + 1 = 6$, so $2|\vec a|^2 + 2|\vec b|^2 = 28 + 12 = 40$. It matches.

---

:: id=dot-product-components-13 kp=dot-product-components d=3 section=dot-product-components-sec1
? **From Algebra Exercise Sheet "Vectors" #13(b).** Which argument correctly shows that $|\vec a + \vec b|^2 + |\vec a - \vec b|^2 = 2|\vec a|^2 + 2|\vec b|^2$ for all vectors?

1. Expand both squares. $|\vec a + \vec b|^2 = |\vec a|^2 + 2\,\vec a\cdot\vec b + |\vec b|^2$ and $|\vec a - \vec b|^2 = |\vec a|^2 - 2\,\vec a\cdot\vec b + |\vec b|^2$. Subtracting, the squares cancel and $4\,\vec a\cdot\vec b$ is left.
2. Expand both squares as in option 1. Adding them, the terms $+2\,\vec a\cdot\vec b$ and $-2\,\vec a\cdot\vec b$ cancel, and $2|\vec a|^2 + 2|\vec b|^2$ is left.
3. Expand both squares as in option 1. Adding them, the terms $+2\,\vec a\cdot\vec b$ and $-2\,\vec a\cdot\vec b$ add to $4\,\vec a\cdot\vec b$, giving $2|\vec a|^2 + 2|\vec b|^2 + 4\,\vec a\cdot\vec b$.
4. Use $|\vec a \pm \vec b|^2 = |\vec a|^2 \pm |\vec b|^2$. Adding the two gives $2|\vec a|^2$, and $|\vec b|^2$ appears as a remainder.
5. The identity holds only when $\vec a \perp \vec b$, because then $\vec a\cdot\vec b = 0$ removes the middle terms.

**Correct:** 2

**Solution:**
**Step:** Use $|\vec v|^2 = \vec v\cdot\vec v$ and expand like brackets. $|\vec a + \vec b|^2 = |\vec a|^2 + 2\,\vec a\cdot\vec b + |\vec b|^2$, and $|\vec a - \vec b|^2 = |\vec a|^2 - 2\,\vec a\cdot\vec b + |\vec b|^2$.
**Step:** Now **add** the two. The terms $+2\,\vec a\cdot\vec b$ and $-2\,\vec a\cdot\vec b$ cancel, because they have opposite signs.
**Step:** What is left is each square twice: $2|\vec a|^2 + 2|\vec b|^2$. That is option 2.
**Step:** Why the others fail. Option 1 subtracts, which is the identity of the previous part, not this one. Option 3 miscounts the signs: the two middle terms have opposite signs, so they cancel, not double. Option 4 invents $|\vec a \pm \vec b|^2 = |\vec a|^2 \pm |\vec b|^2$, which loses the middle term. Option 5 is false: the identity (the parallelogram law) holds for all vectors, and for perpendicular vectors it is the extra fact that both $|\vec a \pm \vec b|^2$ are equal.

---

:: id=dot-product-components-14 kp=dot-product-components d=5 section=dot-product-components-sec2
? **From Algebra Exercise Sheet "Vectors" #14.** Find $a$, $b$, $c$ such that the three vectors $(a, -3, 2)$, $(1, b, -4)$ and $(-2, 1, c)$ are pairwise orthogonal, that is,

$$(a,-3,2)\cdot(1,b,-4) = (a,-3,2)\cdot(-2,1,c) = (1,b,-4)\cdot(-2,1,c) = 0.$$

Give each as a fraction.

**Input:** $a =$
**Answer:** -\frac{32}{11}
**Input:** $b =$
**Answer:** -\frac{40}{11}
**Input:** $c =$
**Answer:** -\frac{31}{22}

**Solution:**
**Step:** Orthogonal vectors have dot product $0$, so each of the three pairs gives one linear equation in the unknowns $a$, $b$, $c$.
**Step:** First pair: $(a,-3,2)\cdot(1,b,-4) = a - 3b - 8 = 0$, so $a = 3b + 8$.
**Step:** Second pair: $(a,-3,2)\cdot(-2,1,c) = -2a - 3 + 2c = 0$.
**Step:** Third pair: $(1,b,-4)\cdot(-2,1,c) = -2 + b - 4c = 0$, so $b = 4c + 2$.
**Step:** Express everything in terms of $c$. From the third equation $b = 4c + 2$. Then the first gives $a = 3(4c + 2) + 8 = 12c + 14$.
**Step:** Substitute into the second equation: $-2(12c + 14) - 3 + 2c = -24c - 28 - 3 + 2c = -22c - 31 = 0$, so $c = -\dfrac{31}{22}$.
**Step:** Back-substitute: $b = 4\left(-\dfrac{31}{22}\right) + 2 = -\dfrac{62}{11} + \dfrac{22}{11} = -\dfrac{40}{11}$ and $a = 3\left(-\dfrac{40}{11}\right) + 8 = -\dfrac{120}{11} + \dfrac{88}{11} = -\dfrac{32}{11}$.
**Step:** Check all three equations. $a - 3b - 8 = -\dfrac{32}{11} + \dfrac{120}{11} - \dfrac{88}{11} = 0$. $-2a - 3 + 2c = \dfrac{64}{11} - 3 - \dfrac{31}{11} = \dfrac{33}{11} - 3 = 0$. $-2 + b - 4c = -2 - \dfrac{40}{11} + \dfrac{62}{11} = -2 + 2 = 0$.

---

:: id=dot-product-components-15 kp=dot-product-components d=3 section=dot-product-components-sec2
? **From Algebra Midterm WS23/24.** Find $\lambda$ so that the vectors $(2\lambda, 1, -\lambda, -1)$ and $(1, 2, 3, 4)$ are perpendicular.

**Answer:** -2

**Solution:**
**Step:** Perpendicular vectors have dot product $0$, and the dot product works for vectors with $4$ components in the same way as with $2$ or $3$.
**Step:** Compute: $(2\lambda, 1, -\lambda, -1)\cdot(1, 2, 3, 4) = 2\lambda\cdot 1 + 1\cdot 2 + (-\lambda)\cdot 3 + (-1)\cdot 4 = 2\lambda + 2 - 3\lambda - 4$.
**Step:** Collect terms: $-\lambda - 2$. Setting this equal to $0$ gives $\lambda = -2$.
**Step:** Check: the first vector is $(-4, 1, 2, -1)$ and $-4 + 2 + 6 - 4 = 0$.

---

:: id=dot-product-components-16 kp=dot-product-components d=3 section=dot-product-components-sec2
? **From Algebra Midterm WS23/24.** Find $\lambda$ so that the vectors $(1, 2, 3, 4)$ and $(1-\lambda, 2-\lambda, 3-\lambda, 4-\lambda)$ are perpendicular.

**Answer:** 3

**Solution:**
**Step:** Perpendicular vectors have dot product $0$. Here the unknown $\lambda$ sits in every component of the second vector.
**Step:** Compute: $1(1-\lambda) + 2(2-\lambda) + 3(3-\lambda) + 4(4-\lambda) = (1 + 4 + 9 + 16) - \lambda(1 + 2 + 3 + 4) = 30 - 10\lambda$.
**Step:** Setting $30 - 10\lambda = 0$ gives $\lambda = 3$.
**Step:** Check: the second vector is $(-2, -1, 0, 1)$ and $-2 - 2 + 0 + 4 = 0$.

---

:: id=dot-product-components-17 kp=dot-product-components d=4 section=dot-product-components-sec2
? Let $\vec u = \begin{pmatrix} x \\ 2 \\ -1 \end{pmatrix}$ and $\vec v = \begin{pmatrix} x - 5 \\ 3 \\ 0 \end{pmatrix}$. Given that $\vec u \perp \vec v$, find both values of $x$.

**Input:** $x =$
**Answer:** 2
**Input:** $x =$
**Answer:** 3
**Order:** any

**Solution:**
**Step:** Perpendicular means $\vec u\cdot\vec v = 0$. The unknown appears in both vectors, so expect a quadratic in $x$, which can have two solutions.
**Step:** Compute: $\vec u\cdot\vec v = x(x - 5) + 2\cdot 3 + (-1)\cdot 0 = x^2 - 5x + 6$.
**Step:** Set it to $0$ and factor: $x^2 - 5x + 6 = (x - 2)(x - 3) = 0$, so $x = 2$ or $x = 3$.
**Step:** Check both. For $x = 2$: $\vec u = (2, 2, -1)$, $\vec v = (-3, 3, 0)$, and $-6 + 6 + 0 = 0$. For $x = 3$: $\vec u = (3, 2, -1)$, $\vec v = (-2, 3, 0)$, and $-6 + 6 + 0 = 0$.
