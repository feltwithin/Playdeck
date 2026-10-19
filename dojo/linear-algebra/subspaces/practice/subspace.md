:: id=subspaces-01 kp=subspace d=1 section=subspace-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #37(a).** Let $S = \{(b_1, b_2, b_3) \in \mathbb{R}^3 : b_1 = 0\}$. Which statement is correct?

1. $S$ is a subspace: sums and multiples of vectors with $b_1 = 0$ again have $b_1 = 0$.
2. $S$ is not a subspace, because $\mathbf{0} \notin S$.
3. $S$ is not a subspace, because it is given by an equation and not as a span.
4. $S$ is a subspace, but only because $\mathbf{0} \in S$, and nothing else needs checking.
5. $S$ is not a subspace, because no vector of $S$ has all three entries nonzero.

**Correct:** 1

**Solution:**
**Step:** A set is a subspace if it is closed under addition and scalar multiplication. We first test the zero vector: $(0, 0, 0)$ has $b_1 = 0$, so $\mathbf{0} \in S$. That rules out option 2, but passing this test does not prove anything yet.
**Step:** Take $\mathbf{u} = (0, u_2, u_3)$ and $\mathbf{v} = (0, v_2, v_3)$ in $S$. Then $\mathbf{u} + \mathbf{v} = (0, u_2 + v_2, u_3 + v_3)$ and $c\mathbf{u} = (0, cu_2, cu_3)$. Both have first entry $0$, so both are in $S$.
**Step:** Both rules hold, so $S$ is a subspace (option 1). It is the plane $b_1 = 0$, which passes through the origin. Option 3 is wrong because many subspaces are written as equations. Option 4 treats the zero test as sufficient, but it is only necessary. Option 5 has no connection to the definition.

---

:: id=subspaces-02 kp=subspace d=1 section=subspace-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #37(b).** Let $S = \{(b_1, b_2, b_3) \in \mathbb{R}^3 : b_1 = 1\}$. Which statement is correct?

1. $S$ is a subspace, because $b_1 = 1$ is a linear equation.
2. $S$ is not a subspace, because $\mathbf{0} \notin S$.
3. $S$ is a subspace, because it is closed under scalar multiplication.
4. $S$ is not a subspace, because $S$ is a line.
5. $S$ is a subspace, because it contains $(1, 0, 0)$.

**Correct:** 2

**Solution:**
**Step:** Every subspace must contain the zero vector, since multiplying any vector by $c = 0$ gives $\mathbf{0}$. So we test $(0, 0, 0)$ first.
**Step:** The zero vector has $b_1 = 0$, but $S$ requires $b_1 = 1$. So $\mathbf{0} \notin S$, and $S$ is not a subspace (option 2).
**Step:** Option 1 confuses "linear" with "through the origin": the equation must have right side $0$. Option 3 is false for the same reason: $0 \cdot (1, 0, 0) = \mathbf{0}$ leaves $S$. Option 4 is wrong, because $b_1 = 1$ is a plane, parallel to the plane $b_1 = 0$. Option 5 only shows $S$ is non-empty.

---

:: id=subspaces-03 kp=subspace d=4 section=subspace-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #37(c).** Let $S = \{(b_1, b_2, b_3) \in \mathbb{R}^3 : b_2 b_3 = 0\}$. Which statement is correct?

1. $S$ is a subspace, because $\mathbf{0} \in S$.
2. $S$ is not a subspace, because $S$ is not closed under scalar multiplication.
3. $S$ is not a subspace: $(1, 1, 0)$ and $(1, 0, 1)$ are in $S$ but their sum is not.
4. $S$ is a subspace: it is the union of the planes $b_2 = 0$ and $b_3 = 0$.
5. $S$ is not a subspace, because $\mathbf{0} \notin S$.

**Correct:** 3

**Solution:**
**Step:** The zero vector has $b_2 b_3 = 0 \cdot 0 = 0$, so $\mathbf{0} \in S$. That rules out option 5, and it cannot decide the question alone, so option 1 is not justified.
**Step:** Scalar multiples are fine: if $b_2 b_3 = 0$ then $(cb_2)(cb_3) = c^2 b_2 b_3 = 0$. So $S$ is closed under scalar multiplication, and option 2 is false.
**Step:** Addition is where it breaks. $(1, 1, 0)$ has $b_2 b_3 = 1 \cdot 0 = 0$ and $(1, 0, 1)$ has $0 \cdot 1 = 0$, so both are in $S$. Their sum is $(2, 1, 1)$, with $b_2 b_3 = 1 \neq 0$, so the sum is not in $S$.
**Step:** One failure is enough, so $S$ is not a subspace: option 3. Option 4 describes $S$ correctly as a union of two planes, but a union of two subspaces is generally not closed under addition, as the counterexample shows.

---

:: id=subspaces-04 kp=subspace d=2 section=subspace-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #37(d).** Let $S$ be the set of all linear combinations of $(1, 1, 0)$ and $(2, 0, 1)$. Which statement is correct?

1. $S$ is a subspace of $\mathbb{R}^3$, because it is the span of two vectors.
2. $S$ is not a subspace, because it does not contain $(1, 0, 0)$.
3. $S$ is not a subspace, because the two vectors are different.
4. $S$ is a subspace of $\mathbb{R}^3$ only if the two vectors are independent.
5. $S$ is not a subspace, because $S$ is defined by a formula and not an equation.

**Correct:** 1

**Solution:**
**Step:** The set is $\{x(1, 1, 0) + y(2, 0, 1) : x, y \in \mathbb{R}\}$, that is, $\operatorname{Span}\{(1, 1, 0), (2, 0, 1)\}$. We check the two rules on general vectors.
**Step:** Two members are $x\mathbf{a} + y\mathbf{b}$ and $x'\mathbf{a} + y'\mathbf{b}$, with $\mathbf{a} = (1, 1, 0)$ and $\mathbf{b} = (2, 0, 1)$. Their sum is $(x + x')\mathbf{a} + (y + y')\mathbf{b}$, again a combination. A multiple $c(x\mathbf{a} + y\mathbf{b}) = (cx)\mathbf{a} + (cy)\mathbf{b}$ is a combination too.
**Step:** So the span is a subspace (option 1). In fact every span is. Option 4 is wrong because independence is not needed. Option 2 is true as a fact about $S$ but irrelevant: a subspace need not contain a given vector. Options 3 and 5 invent conditions that the definition does not have.

---

:: id=subspaces-05 kp=subspace d=2 section=subspace-sec4
? **From Algebra Exercise Sheet "Linear Algebra" #37(e).** Let $S = \{(b_1, b_2, b_3) \in \mathbb{R}^3 : b_3 - b_2 + 3b_1 = 0\}$. Which statement is correct?

1. $S$ is not a subspace, because $\mathbf{0} \notin S$.
2. $S$ is not a subspace, because the equation has three terms.
3. $S$ is a subspace, because it is a plane through the origin.
4. $S$ is not a subspace, because $S$ is closed under addition only.
5. $S$ is a subspace, because it contains $(1, 3, 0)$.

**Correct:** 3

**Solution:**
**Step:** Test the zero vector: $0 - 0 + 3(0) = 0$, so $(0, 0, 0)$ satisfies the equation and $\mathbf{0} \in S$. That rules out option 1.
**Step:** If $\mathbf{u}$ and $\mathbf{v}$ satisfy $b_3 - b_2 + 3b_1 = 0$, then $\mathbf{u} + \mathbf{v}$ gives $(u_3 + v_3) - (u_2 + v_2) + 3(u_1 + v_1) = 0 + 0 = 0$. A multiple $c\mathbf{u}$ gives $c \cdot 0 = 0$. So $S$ is closed under both operations, which rules out option 4.
**Step:** $S$ is a subspace. It is a plane, because it is one linear equation in $\mathbb{R}^3$, and it goes through the origin (option 3). Option 5 is true as a fact about one vector but proves nothing, and option 2 has no basis in the definition.

---

:: id=subspaces-06 kp=subspace d=3 section=subspace-sec4
? **From Algebra Exercise Sheet "Vector Spaces" #1(a) (also "Linear Algebra" #39).** Let $W = \{(6a - b,\ a + b,\ -7a) : a, b \in \mathbb{R}\}$. Which argument shows that $W$ is closed under addition?

1. Two vectors of $W$ have parameters $(a, b)$ and $(a', b')$. Their sum has the same shape with parameters $a + a'$ and $b + b'$.
2. The zero vector is in $W$ (take $a = b = 0$), so the sum of two vectors is in $W$.
3. Take $a = b = 1$ to get $(5, 2, -7)$. Doubling it gives a vector of the same shape.
4. The sum of two vectors of $W$ has first entry $6a - b + 6a' - b'$, which is not of the form $6a - b$.
5. $W$ has three coordinates and two parameters, so any sum lands in $W$ automatically.

**Correct:** 1

**Solution:**
**Step:** To show closure under addition we need a statement about *every* pair of vectors, so we write general ones with their own parameters: $\mathbf{u} = (6a - b,\ a + b,\ -7a)$ and $\mathbf{v} = (6a' - b',\ a' + b',\ -7a')$.
**Step:** Add them entry by entry and collect the parameters: $(6(a + a') - (b + b'),\ (a + a') + (b + b'),\ -7(a + a'))$.
**Step:** This is exactly the formula for $W$ with parameters $A = a + a'$ and $B = b + b'$, so $\mathbf{u} + \mathbf{v} \in W$. That is option 1, an argument about general vectors.
**Step:** Option 2 only checks the zero vector. Option 3 tests one example, and examples never prove closure. Option 4 is false: the entry factors as $6(a + a') - (b + b')$. Option 5 is not an argument, because many sets with two parameters are not closed.

---

:: id=subspaces-07 kp=subspace d=3 section=subspace-sec4
? **From Algebra Exercise Sheet "Vector Spaces" #1(b) (also "Linear Algebra" #39).** The set $W = \{(6a - b,\ a + b,\ -7a) : a, b \in \mathbb{R}\}$ is a subspace of $\mathbb{R}^3$. Which set spans $W$?

1. $\{(6, 1, -7),\ (-1, 1, 0)\}$
2. $\{(6, 1, 7),\ (1, 1, 0)\}$
3. $\{(6, -1, -7),\ (1, 1, 0)\}$
4. $\{(6, 1, -7),\ (1, 1, 0)\}$
5. $\{(6a, a, -7a),\ (-b, b, 0)\}$

**Correct:** 1

**Solution:**
**Step:** A vector of $W$ depends on two parameters. To find a spanning set, we separate the parts that carry $a$ and the parts that carry $b$.
**Step:** The $a$ part is $(6a,\ a,\ -7a) = a(6, 1, -7)$. The $b$ part is $(-b,\ b,\ 0) = b(-1, 1, 0)$.
**Step:** Put them together: $(6a - b,\ a + b,\ -7a) = a(6, 1, -7) + b(-1, 1, 0)$.
**Step:** Hence $W = \operatorname{Span}\{(6, 1, -7), (-1, 1, 0)\}$, option 1. Each wrong option changes one entry: option 2 flips the sign of $-7$, option 3 flips the sign of $1$, option 4 uses $(1, 1, 0)$ instead of $(-1, 1, 0)$. Option 5 still contains the parameters, so it is not a list of fixed vectors.

---

:: id=subspaces-08 kp=subspace d=3 section=subspace-sec4
? **From Algebra Exercise Sheet "Vector Spaces" #8(a) (also "Linear Algebra" #53(a)).** Let $H = \{(s, s, 0) : s \in \mathbb{R}\}$ and $V = \operatorname{Span}\{(1, 0, 0), (0, 1, 0)\}$. Which statement shows that $H$ is a subspace of $V$?

1. Every $(s, s, 0)$ equals $s(1, 0, 0) + s(0, 1, 0)$, so $H \subseteq V$, and $H$ is closed under addition and scalar multiplication because $(s, s, 0) + (t, t, 0) = (s + t, s + t, 0)$ and $c(s, s, 0) = (cs, cs, 0)$.
2. $H$ and $V$ both have a $0$ in the third entry.
3. $H$ contains $(1, 1, 0)$, which is not in $V$.
4. $H$ is a subspace of $V$ because $H$ has fewer vectors than $V$.
5. $V$ is a subspace of $H$, because $V$ is closed under addition.

**Correct:** 1

**Solution:**
**Step:** "Subspace of $V$" means two things: $H$ lies inside $V$, and $H$ is itself closed under the two operations. We must show both.
**Step:** Inside: $(s, s, 0) = s(1, 0, 0) + s(0, 1, 0)$, which is a combination of the two spanning vectors of $V$. So $H \subseteq V$.
**Step:** Closed: $(s, s, 0) + (t, t, 0) = (s + t, s + t, 0)$ and $c(s, s, 0) = (cs, cs, 0)$ both have the shape $(r, r, 0)$. That is option 1.
**Step:** Option 2 is a coincidence of coordinates, not a proof. Option 3 is false, since $(1, 1, 0)$ is in $V$. Option 4 mistakes size for structure: a subset can be smaller and still fail the rules. Option 5 reverses the containment.

---

:: id=subspaces-09 kp=subspace d=3 section=subspace-sec4
? **From Algebra Final Exam WS20/21 Q3(b).** Let $W$ be the set of solutions $(x, y, z, t)$ of the homogeneous system

$$x + 2y - z + 2t = 0, \quad 2x + 4y + z - 2t = 0, \quad 3x + 6y + 2z - 6t = 0.$$

Which argument shows that $W$ is a subspace of $\mathbb{R}^4$?

1. Write the system as $A\mathbf{x} = \mathbf{0}$. If $A\mathbf{u} = \mathbf{0}$ and $A\mathbf{v} = \mathbf{0}$, then $A(\mathbf{u} + \mathbf{v}) = A\mathbf{u} + A\mathbf{v} = \mathbf{0}$ and $A(c\mathbf{u}) = cA\mathbf{u} = \mathbf{0}$.
2. $A\mathbf{x} = \mathbf{0}$ has the solution $\mathbf{x} = \mathbf{0}$, so $W$ is a subspace.
3. The system has three equations and four unknowns, so $W$ has dimension one.
4. If $A\mathbf{u} = \mathbf{0}$ and $A\mathbf{v} = \mathbf{0}$, then $A(\mathbf{u}\mathbf{v}) = \mathbf{0}$.
5. The coefficient matrix is not square, so $W$ cannot be a subspace.

**Correct:** 1

**Solution:**
**Step:** Write the three equations as one matrix equation $A\mathbf{x} = \mathbf{0}$, where $A$ is the $3 \times 4$ coefficient matrix. Then $W = \{\mathbf{x} \in \mathbb{R}^4 : A\mathbf{x} = \mathbf{0}\}$.
**Step:** Closure under addition: if $\mathbf{u}, \mathbf{v} \in W$ then $A(\mathbf{u} + \mathbf{v}) = A\mathbf{u} + A\mathbf{v} = \mathbf{0} + \mathbf{0} = \mathbf{0}$, so $\mathbf{u} + \mathbf{v} \in W$.
**Step:** Closure under scalars: $A(c\mathbf{u}) = c(A\mathbf{u}) = c\mathbf{0} = \mathbf{0}$, so $c\mathbf{u} \in W$. That is option 1.
**Step:** Option 2 only checks the zero vector. Option 3 is a claim about size, not about closure (and it need not hold). Option 4 multiplies vectors, which is not an operation of the space. Option 5 is false: a non-square matrix still has a solution set closed under both operations.

---

:: id=subspaces-10 kp=subspace d=1 section=subspace-sec1
? Let $L$ be the line $x = -4y$ in $\mathbb{R}^2$. Which statements are true?

I. $L$ contains the zero vector.

II. $L$ is closed under addition.

III. $L$ is closed under scalar multiplication.

IV. $L$ is **not** a subspace of $\mathbb{R}^2$.

1. II and III only
2. IV only
3. I only
4. I, II and III only
5. III only

**Correct:** 4

**Solution:**
**Step:** The line $x = -4y$ has vectors of the form $(-4y, y)$. Put $y = 0$: $(0, 0)$ is on the line, so statement I is true.
**Step:** Adding $(-4y, y)$ and $(-4y', y')$ gives $(-4(y + y'),\ y + y')$, which still has $x = -4y$, so statement II is true. Multiplying by $c$ gives $(-4cy, cy)$, still on the line, so statement III is true.
**Step:** With both rules satisfied, $L$ is a subspace and statement IV is false. The true statements are I, II and III: option 4. Options that include IV contradict the fact that $L$ passes both rules.

---

:: id=subspaces-11 kp=subspace d=2 section=subspace-sec1
? Let $L$ be the line $y = 6 - 5x$ in $\mathbb{R}^2$. Which statements are true?

I. $L$ contains the zero vector.

II. $L$ is closed under addition.

III. $L$ is closed under scalar multiplication.

IV. $L$ is **not** a subspace of $\mathbb{R}^2$.

1. II only
2. I and II only
3. III only
4. IV only
5. II and III only

**Correct:** 4

**Solution:**
**Step:** Test the origin: $x = 0$ gives $y = 6 - 5(0) = 6$, not $0$. So $\mathbf{0} \notin L$, statement I is false, and with $c = 0$ statement III is false too.
**Step:** For statement II choose $(0, 6)$ and $(1, 1)$, both on $L$ ($6 - 5 = 1$). Their sum $(1, 7)$ would need $y = 6 - 5 = 1$, but $y = 7$. The sum leaves $L$, so statement II is false.
**Step:** The line fails both rules, so it is not a subspace and only statement IV is true: option 4.

---

:: id=subspaces-12 kp=subspace d=1 section=subspace-sec2
? Let $L$ be the line in $\mathbb{R}^3$ through $(0, 0, 0)$ and $(2, -1, 3)$. Which statements are true?

I. $L$ contains the zero vector.

II. $L$ is closed under addition.

III. $L$ is closed under scalar multiplication.

IV. $L$ is **not** a subspace of $\mathbb{R}^3$.

1. IV only
2. II and IV only
3. I and III only
4. I, II and III only
5. III only

**Correct:** 4

**Solution:**
**Step:** The line passes through $(0, 0, 0)$, so the zero vector is on it and statement I is true. Its direction is $(2, -1, 3)$, so the line is $\{t(2, -1, 3) : t \in \mathbb{R}\}$.
**Step:** This is the span of one vector. Two members add to $(t + t')(2, -1, 3)$ and a multiple is $(ct)(2, -1, 3)$, both again on the line. So statements II and III are true.
**Step:** The set is a subspace, so statement IV is false. The true statements are I, II and III: option 4. Option 3 is tempting, but it skips closure under addition, which also holds.

---

:: id=subspaces-13 kp=subspace d=2 section=subspace-sec2
? Let $L$ be the line in $\mathbb{R}^3$ through $(4, 1, 2)$ and $(6, 2, 5)$. Which statements are true?

I. $L$ contains the zero vector.

II. $L$ is closed under addition.

III. $L$ is closed under scalar multiplication.

IV. $L$ is **not** a subspace of $\mathbb{R}^3$.

1. I and III only
2. I, II and III only
3. IV only
4. All the statements are true
5. I only

**Correct:** 3

**Solution:**
**Step:** The direction is $(6, 2, 5) - (4, 1, 2) = (2, 1, 3)$, so the points of the line are $(4 + 2t,\ 1 + t,\ 2 + 3t)$.
**Step:** For the origin we need $4 + 2t = 0$, $1 + t = 0$ and $2 + 3t = 0$. The first gives $t = -2$, the second $t = -1$ and the third $t = -\tfrac23$. No single $t$ works, so $\mathbf{0} \notin L$ and statement I is false.
**Step:** Without the zero vector the line is not closed under scalar multiplication, so statement III is false. The sum of the two given points, $(10, 3, 7)$, would need $t = 3$ from the first entry and $t = 2$ from the second, so statement II is false as well.
**Step:** So only statement IV is true: option 3.

---

:: id=subspaces-14 kp=subspace d=2 section=subspace-sec3
? Let $\Pi$ be the plane $y = 2x - z$ in $\mathbb{R}^3$. Which statements are true?

I. $\Pi$ contains the zero vector.

II. $\Pi$ is closed under addition.

III. $\Pi$ is closed under scalar multiplication.

IV. $\Pi$ is **not** a subspace of $\mathbb{R}^3$.

1. III only
2. I only
3. II only
4. I and IV only
5. I, II and III only

**Correct:** 5

**Solution:**
**Step:** Rewrite the equation as $2x - y - z = 0$. The right side is $0$, so $(0, 0, 0)$ satisfies it and statement I is true.
**Step:** If $\mathbf{u}$ and $\mathbf{v}$ satisfy $2x - y - z = 0$, then the sum gives $2(u_1 + v_1) - (u_2 + v_2) - (u_3 + v_3) = 0 + 0 = 0$. A multiple $c\mathbf{u}$ gives $c \cdot 0 = 0$. So statements II and III are true.
**Step:** The plane is a subspace, so statement IV is false. The true statements are I, II and III: option 5.

---

:: id=subspaces-15 kp=subspace d=3 section=subspace-sec3
? Let $\Pi$ be the plane $x - 4y + z = 6$ in $\mathbb{R}^3$. Which statements are true?

I. $\Pi$ contains the zero vector.

II. $\Pi$ is closed under addition.

III. $\Pi$ is closed under scalar multiplication.

IV. $\Pi$ is **not** a subspace of $\mathbb{R}^3$.

1. II only
2. I and II only
3. I and III only
4. III only
5. IV only

**Correct:** 5

**Solution:**
**Step:** Test the origin: $0 - 4(0) + 0 = 0$, but the plane needs $6$. So $\mathbf{0} \notin \Pi$ and statement I is false.
**Step:** Statement III is false, because multiplying any vector of $\Pi$ by $c = 0$ gives $\mathbf{0}$, which is not in $\Pi$.
**Step:** For statement II choose two easy points: $(6, 0, 0)$ and $(0, 0, 6)$ are both on $\Pi$ ($6 = 6$ and $6 = 6$). Their sum $(6, 0, 6)$ gives $6 - 0 + 6 = 12 \neq 6$, so the sum is not on $\Pi$ and statement II is false.
**Step:** $\Pi$ fails both rules, so statement IV is the only true one: option 5.

---

:: id=subspaces-16 kp=subspace d=4 section=subspace-sec4
? Let $Q = \{(x, y) \in \mathbb{R}^2 : x \ge 0 \text{ and } y \ge 0\}$, the first quadrant. Which statements are true?

I. $Q$ contains the zero vector.

II. $Q$ is closed under addition.

III. $Q$ is closed under scalar multiplication.

IV. $Q$ is **not** a subspace of $\mathbb{R}^2$.

1. I and II only
2. I, II and IV only
3. III only
4. I, II and III only
5. IV only

**Correct:** 2

**Solution:**
**Step:** The zero vector $(0, 0)$ has $x \ge 0$ and $y \ge 0$, so $\mathbf{0} \in Q$ and statement I is true.
**Step:** Add $(x, y)$ and $(x', y')$ from $Q$: the sum $(x + x', y + y')$ has both entries $\ge 0$, because a sum of non-negative numbers is non-negative. So $Q$ is closed under addition and statement II is true.
**Step:** Scalar multiplication fails for negative scalars. Take $(1, 1) \in Q$ and $c = -1$: $-1 \cdot (1, 1) = (-1, -1)$, which has negative entries and is not in $Q$. So statement III is false.
**Step:** A subspace needs both rules, so $Q$ is not a subspace and statement IV is true. The true statements are I, II and IV: option 2. This set shows that the zero vector and closure under addition together are still not enough.

---

:: id=subspaces-17 kp=subspace d=4 section=subspace-sec4
? Let $D = \{(x, y) \in \mathbb{R}^2 : |x| = |y|\}$, the two diagonal lines through the origin. Which statements are true?

I. $D$ contains the zero vector.

II. $D$ is closed under addition.

III. $D$ is closed under scalar multiplication.

IV. $D$ is **not** a subspace of $\mathbb{R}^2$.

1. I, II and III only
2. I and III only
3. I, III and IV only
4. IV only
5. II and IV only

**Correct:** 3

**Solution:**
**Step:** The zero vector has $|0| = |0|$, so it is in $D$ and statement I is true.
**Step:** For a scalar $c$ and $(x, y) \in D$, the vector $(cx, cy)$ has $|cx| = |c||x| = |c||y| = |cy|$. So $D$ is closed under scalar multiplication and statement III is true.
**Step:** Addition fails. The vectors $(1, 1)$ and $(1, -1)$ are both in $D$, since $|1| = |1|$ and $|1| = |-1|$. Their sum is $(2, 0)$, with $|2| \neq |0|$, so it is not in $D$. Statement II is false.
**Step:** Since closure under addition fails, $D$ is not a subspace, so statement IV is true. The true statements are I, III and IV: option 3. Each diagonal is a subspace by itself, but their union is not.
