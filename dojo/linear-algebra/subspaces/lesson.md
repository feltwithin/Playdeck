---
topic: subspaces
title: Subspaces of n-dimensional space
order: 540
kps:
  - key: subspace
    title: "Deciding whether a line, a plane or a set described by a condition is a subspace of R^n"
    prerequisites: [span/span]
---

# Lesson: full
:: id=subspaces-lesson minutes=20 title="Subspaces of n-dimensional space"

## What makes a set a subspace
:: role=tutorial kp=subspace

A span such as $\operatorname{Span}\{\mathbf{a}_1, \mathbf{a}_2\}$ has a pleasant property: add two of its vectors, or stretch one, and you stay inside it. A **subspace** of $\mathbb{R}^n$ is any set $H \subseteq \mathbb{R}^n$ with exactly that property. It must satisfy two rules:

- **Closed under addition:** if $\mathbf{u}$ and $\mathbf{v}$ are in $H$, then $\mathbf{u} + \mathbf{v}$ is in $H$.
- **Closed under scalar multiplication:** if $\mathbf{u}$ is in $H$ and $c$ is any real number, then $c\mathbf{u}$ is in $H$.

The second rule allows $c = 0$, and $0 \cdot \mathbf{u} = \mathbf{0}$. So **every subspace contains the zero vector**. This gives a fast first test: if $\mathbf{0} \notin H$, then $H$ is **not** a subspace, and we are done.

How we show the two rules depends on the answer:

- To **prove** a set is a subspace, take *general* vectors of the set and show the sum and every multiple still obey the set's description.
- To **disprove** it, one *specific* failure is enough: the zero vector is missing, or two named vectors whose sum leaves the set, or one vector and a scalar whose multiple leaves it.

For instance, take the line $y = 2x$ in $\mathbb{R}^2$. Its vectors look like $(x, 2x)$. Two of them add to $(x + x', 2x + 2x') = (x + x',\ 2(x + x'))$, which still has $y = 2 \cdot x$. A multiple $c(x, 2x) = (cx, 2 \cdot cx)$ also stays on the line. So the line is a subspace.

---

## Example: a line in the plane
:: role=example kp=subspace id=subspace-sec1

Let $L$ be the line $y = 4x + 6$ in $\mathbb{R}^2$. Which statements are true?

I. $L$ contains the zero vector.

II. $L$ is closed under addition.

III. $L$ is closed under scalar multiplication.

IV. $L$ is **not** a subspace of $\mathbb{R}^2$.

**Step 1: test the zero vector first.** The zero vector is $(0, 0)$. Put $x = 0$ into the equation: $y = 4(0) + 6 = 6$, but we need $y = 0$. So $\mathbf{0} \notin L$ and statement I is **false**.

**Step 2: use that for statement III.** If $L$ were closed under scalar multiplication, taking $c = 0$ would put $\mathbf{0}$ in $L$. It does not, so statement III is **false**.

**Step 3: find a counterexample for statement II.** Two points on $L$: $(0, 6)$ since $4(0) + 6 = 6$, and $(1, 10)$ since $4(1) + 6 = 10$. Their sum is $(1, 16)$. On $L$, $x = 1$ requires $y = 10$, not $16$. The sum leaves $L$, so statement II is **false**.

**Step 4: conclude.** A subspace must pass both rules and $L$ fails both, so statement IV is **true**. The answer is "IV only".

---

:: role=check kp=subspace id=subspace-check-1a
? Let $L$ be the line $x = 3y$ in $\mathbb{R}^2$. Which statements are true?

I. $L$ contains the zero vector.

II. $L$ is closed under addition.

III. $L$ is closed under scalar multiplication.

IV. $L$ is **not** a subspace of $\mathbb{R}^2$.

1. IV only
2. I, II and III only
3. I and III only
4. II only
5. I and IV only

**Correct:** 2

**Solution:**
**Step:** The zero vector $(0, 0)$ satisfies $x = 3y$ because $0 = 3(0)$, so statement I is true.
**Step:** The vectors of $L$ have the form $(3y, y)$. Adding two of them gives $(3y + 3y', y + y') = (3(y + y'),\ y + y')$, which is again of the form $(3y'', y'')$. A multiple $c(3y, y) = (3cy, cy)$ also keeps the form. So statements II and III are true.
**Step:** Both rules hold, so $L$ is a subspace and statement IV is false. The true statements are I, II and III, which is option 2.

---

:: role=check kp=subspace id=subspace-check-1b
? Let $L$ be the line $y = 7 - x$ in $\mathbb{R}^2$. Which statements are true?

I. $L$ contains the zero vector.

II. $L$ is closed under addition.

III. $L$ is closed under scalar multiplication.

IV. $L$ is **not** a subspace of $\mathbb{R}^2$.

1. I and III only
2. II and IV only
3. IV only
4. I, II and III only
5. III only

**Correct:** 3

**Solution:**
**Step:** Test the zero vector: $x = 0$ gives $y = 7 - 0 = 7$, not $0$. So $\mathbf{0} \notin L$ and statement I is false. Then scalar multiplication by $c = 0$ leaves $L$, so statement III is false.
**Step:** For statement II pick $(7, 0)$ and $(0, 7)$, both on $L$. Their sum $(7, 7)$ would need $y = 7 - 7 = 0$, but $y = 7$. The sum is outside $L$, so statement II is false.
**Step:** Since the rules fail, $L$ is not a subspace and statement IV is the only true one: option 3.

---

## Lines in three dimensions
:: role=tutorial kp=subspace

A line in $\mathbb{R}^3$ is usually given by two points $P$ and $Q$ on it. Its direction is $\mathbf{d} = Q - P$, and every point of the line is $\mathbf{r} = P + t\mathbf{d}$ with $t \in \mathbb{R}$.

The zero vector lies on the line exactly when some $t$ makes $P + t\mathbf{d} = \mathbf{0}$, and that is the question to ask. A line through the origin is $\{t\mathbf{d}\}$, the span of one vector, so it is a subspace. A line that misses the origin fails at once.

So for lines (and later for planes) the whole job is one test: **does it pass through the origin?**

---

## Example: a line in space
:: role=example kp=subspace id=subspace-sec2

Let $L$ be the line in $\mathbb{R}^3$ through $(1, 2, -1)$ and $(3, 6, -3)$. Which statements are true?

I. $L$ contains the zero vector.

II. $L$ is closed under addition.

III. $L$ is closed under scalar multiplication.

IV. $L$ is **not** a subspace of $\mathbb{R}^3$.

**Step 1: write the line.** The direction is $\mathbf{d} = (3, 6, -3) - (1, 2, -1) = (2, 4, -2)$, so $\mathbf{r} = (1, 2, -1) + t(2, 4, -2)$.

**Step 2: ask whether the origin is on it.** We need $1 + 2t = 0$, $2 + 4t = 0$ and $-1 - 2t = 0$. All three equations say $t = -\tfrac12$, so they agree. At $t = -\tfrac12$ the point is $\mathbf{0}$, and statement I is **true**.

**Step 3: rewrite the line through the origin.** Since $(1, 2, -1)$ and $(2, 4, -2)$ are parallel, the line is $\{s(1, 2, -1) : s \in \mathbb{R}\}$, the span of one vector. Adding two such vectors gives $(s + s')(1, 2, -1)$, and a multiple gives $(cs)(1, 2, -1)$. Statements II and III are **true**.

**Step 4: conclude.** $L$ is a subspace, so statement IV is **false**. The answer is "I, II and III only".

---

:: role=check kp=subspace id=subspace-check-2a
? Let $L$ be the line in $\mathbb{R}^3$ through $(1, 0, 2)$ and $(2, 1, 0)$. Which statements are true?

I. $L$ contains the zero vector.

II. $L$ is closed under addition.

III. $L$ is closed under scalar multiplication.

IV. $L$ is **not** a subspace of $\mathbb{R}^3$.

1. I, II and III only
2. IV only
3. I only
4. II and III only
5. I and IV only

**Correct:** 2

**Solution:**
**Step:** The direction is $\mathbf{d} = (2, 1, 0) - (1, 0, 2) = (1, 1, -2)$, so the points of the line are $(1 + t,\ t,\ 2 - 2t)$.
**Step:** For the origin we need $1 + t = 0$, $t = 0$ and $2 - 2t = 0$. The first equation forces $t = -1$ but the second forces $t = 0$, so there is no such $t$. The origin is not on $L$.
**Step:** Without the zero vector the line cannot be closed under scalar multiplication or addition, so $L$ is not a subspace. Only statement IV is true: option 2.

---

:: role=check kp=subspace id=subspace-check-2b
? Let $L$ be the line in $\mathbb{R}^3$ through $(2, -4, 6)$ and $(-1, 2, -3)$. Which statements are true?

I. $L$ contains the zero vector.

II. $L$ is closed under addition.

III. $L$ is closed under scalar multiplication.

IV. $L$ is **not** a subspace of $\mathbb{R}^3$.

1. IV only
2. I only
3. II and III only
4. I, II and III only
5. All the statements are true

**Correct:** 4

**Solution:**
**Step:** The direction is $\mathbf{d} = (-1, 2, -3) - (2, -4, 6) = (-3, 6, -9)$, and the line is $(2, -4, 6) + t(-3, 6, -9)$.
**Step:** The two given points are parallel: $(-1, 2, -3) = -\tfrac12(2, -4, 6)$. So the line is the line through the origin with direction $(2, -4, 6)$. Concretely, $t = \tfrac23$ gives $(2 - 2, -4 + 4, 6 - 6) = \mathbf{0}$.
**Step:** A line through the origin is the span of one vector, so it is closed under both operations and is a subspace. Statements I, II and III are true and IV is false: option 4.

---

## Planes through and off the origin
:: role=tutorial kp=subspace

A plane in $\mathbb{R}^3$ is often given by an equation $ax + by + cz = d$. The origin $(0, 0, 0)$ satisfies it exactly when $d = 0$. So the zero-vector test reads off the right-hand side at a glance.

- If $d \neq 0$, the plane misses the origin and is **not** a subspace.
- If $d = 0$, take vectors $\mathbf{u}$ and $\mathbf{v}$ with $a u_1 + b u_2 + c u_3 = 0$ and $a v_1 + b v_2 + c v_3 = 0$. Adding the two equations shows $\mathbf{u} + \mathbf{v}$ satisfies the same equation, and multiplying one by $c'$ shows $c'\mathbf{u}$ does too. So the plane is a subspace.

When $d \neq 0$ and the problem wants the failure of statement II, pick two easy points on the plane (set two coordinates to $0$ and solve for the third) and check their sum.

---

## Example: a plane in space
:: role=example kp=subspace id=subspace-sec3

Let $\Pi$ be the plane $2x - y + 5z = 7$ in $\mathbb{R}^3$. Which statements are true?

I. $\Pi$ contains the zero vector.

II. $\Pi$ is closed under addition.

III. $\Pi$ is closed under scalar multiplication.

IV. $\Pi$ is **not** a subspace of $\mathbb{R}^3$.

**Step 1: the origin test.** At $(0, 0, 0)$ the left side is $2(0) - 0 + 5(0) = 0$, but the right side is $7$. So $\mathbf{0} \notin \Pi$, and statement I is **false**. Then taking $c = 0$ shows statement III is **false**.

**Step 2: find two easy points for statement II.** With $x = z = 0$ the equation gives $-y = 7$, so $\mathbf{a} = (0, -7, 0)$ is on $\Pi$. With $x = 1$ and $z = 0$ we get $2 - y = 7$, so $y = -5$ and $\mathbf{b} = (1, -5, 0)$ is on $\Pi$.

**Step 3: add them.** $\mathbf{a} + \mathbf{b} = (1, -12, 0)$. Substitute into the left side: $2(1) - (-12) + 5(0) = 14$, which is not $7$. The sum is off the plane, so statement II is **false**.

**Step 4: conclude.** $\Pi$ fails both rules, so statement IV is **true**. The answer is "IV only".

---

:: role=check kp=subspace id=subspace-check-3a
? Let $\Pi$ be the plane $3x + z = 2y$ in $\mathbb{R}^3$. Which statements are true?

I. $\Pi$ contains the zero vector.

II. $\Pi$ is closed under addition.

III. $\Pi$ is closed under scalar multiplication.

IV. $\Pi$ is **not** a subspace of $\mathbb{R}^3$.

1. IV only
2. I only
3. I, II and III only
4. II and III only
5. I and IV only

**Correct:** 3

**Solution:**
**Step:** Move everything to one side: $3x - 2y + z = 0$. The right-hand side is $0$, so $(0, 0, 0)$ satisfies the equation and statement I is true.
**Step:** If $\mathbf{u}$ and $\mathbf{v}$ both satisfy $3x - 2y + z = 0$, then $3(u_1 + v_1) - 2(u_2 + v_2) + (u_3 + v_3) = 0 + 0 = 0$, so the sum is on the plane. Likewise $3(cu_1) - 2(cu_2) + cu_3 = c \cdot 0 = 0$. Statements II and III are true.
**Step:** The plane passes both rules, so it is a subspace and statement IV is false. The answer is option 3.

---

:: role=check kp=subspace id=subspace-check-3b
? Let $\Pi$ be the plane $x + 3y - z = 4$ in $\mathbb{R}^3$. Which statements are true?

I. $\Pi$ contains the zero vector.

II. $\Pi$ is closed under addition.

III. $\Pi$ is closed under scalar multiplication.

IV. $\Pi$ is **not** a subspace of $\mathbb{R}^3$.

1. II only
2. III only
3. I and III only
4. IV only
5. I, II and III only

**Correct:** 4

**Solution:**
**Step:** The origin gives $0 + 0 - 0 = 0 \neq 4$, so statement I is false. Therefore the set cannot be closed under scalar multiplication (use $c = 0$), and statement III is false.
**Step:** For statement II take $(4, 0, 0)$ and $(0, 0, -4)$. Both lie on $\Pi$: $4 + 0 - 0 = 4$ and $0 + 0 + 4 = 4$. Their sum is $(4, 0, -4)$, and $4 + 0 + 4 = 8 \neq 4$. So statement II is false.
**Step:** The set fails both rules, so only statement IV is true: option 4.

---

## Sets given by a rule or a formula
:: role=tutorial kp=subspace

Lines and planes are special. In general a set is described by a *rule* ("all vectors with $b_1 = 0$") or by a *formula* ("all vectors $(2a + b,\ a - b,\ 3a)$ with $a, b$ real"). The same two rules decide it.

- A set written with free parameters, like $\{(2a + b,\ a - b,\ 3a)\}$, is always a **span**: pull out each parameter, $a(2, 1, 3) + b(1, -1, 0)$. A span is closed under both operations, so the set is a subspace.
- A set cut out by **linear equations equal to $0$** (like $b_3 - b_2 + 3b_1 = 0$) is a subspace, as with planes through the origin.
- A condition that is **not linear** (like $b_2 b_3 = 0$) or that has a **nonzero right side** (like $b_1 = 1$) needs a hunt for a counterexample.

---

## Example: a set given by a formula
:: role=example kp=subspace id=subspace-sec4

Is $W = \{(2a + b,\ a - b,\ 3a) : a, b \in \mathbb{R}\}$ a subspace of $\mathbb{R}^3$? If so, give a spanning set.

**Step 1: split off the parameters.** $(2a + b,\ a - b,\ 3a) = a(2, 1, 3) + b(1, -1, 0)$. So $W = \operatorname{Span}\{(2, 1, 3), (1, -1, 0)\}$.

**Step 2: check the two rules on general vectors.** Two vectors of $W$ are $\mathbf{u} = (2a + b,\ a - b,\ 3a)$ and $\mathbf{v} = (2a' + b',\ a' - b',\ 3a')$. Their sum is $(2(a + a') + (b + b'),\ (a + a') - (b + b'),\ 3(a + a'))$, which is the formula with parameters $a + a'$ and $b + b'$. So $\mathbf{u} + \mathbf{v} \in W$. For a scalar $c$, $c\mathbf{u}$ uses the parameters $ca$ and $cb$, so $c\mathbf{u} \in W$.

**Step 3: conclude.** $W$ is a subspace of $\mathbb{R}^3$, and $\{(2, 1, 3), (1, -1, 0)\}$ is a spanning set. The zero vector is there too: $a = b = 0$.

---

:: role=check kp=subspace id=subspace-check-4a
? Let $S = \{(b_1, b_2, b_3) \in \mathbb{R}^3 : b_2 b_3 = 0\}$. Which statement is correct?

1. $S$ is a subspace: $\mathbf{0} \in S$ and the equation is satisfied by sums and multiples.
2. $S$ is a subspace, because $b_2 b_3 = 0$ is an equation equal to $0$.
3. $S$ is not a subspace: $\mathbf{0} \notin S$.
4. $S$ is not a subspace: $(0, 1, 0)$ and $(0, 0, 1)$ are in $S$ but their sum is not.
5. $S$ is not a subspace: $(1, 1, 0)$ is in $S$ but $2 \cdot (1, 1, 0)$ is not.

**Correct:** 4

**Solution:**
**Step:** $\mathbf{0} = (0, 0, 0)$ has $b_2 b_3 = 0$, so $\mathbf{0} \in S$. That rules out option 3, but it does not decide the question: passing the zero test is only necessary.
**Step:** Try sums. $(0, 1, 0)$ has $b_2 b_3 = 1 \cdot 0 = 0$, and $(0, 0, 1)$ has $0 \cdot 1 = 0$, so both are in $S$. Their sum $(0, 1, 1)$ has $b_2 b_3 = 1 \neq 0$, so it is not in $S$. $S$ is not closed under addition: option 4.
**Step:** Option 5 is false: scalar multiples stay in $S$, because $(cb_2)(cb_3) = c^2 b_2 b_3 = 0$. Option 2 mistakes "right side zero" for "linear". Option 1 claims what we just disproved.

---

:: role=check kp=subspace id=subspace-check-4b
? Let $W = \{(a + 3b,\ 2a,\ a - b) : a, b \in \mathbb{R}\}$. Which statement is correct?

1. $W$ is a subspace, and $\{(1, 2, 1), (3, 0, -1)\}$ spans it.
2. $W$ is a subspace, and $\{(1, 2, 1), (1, 0, -1)\}$ spans it.
3. $W$ is not a subspace, because it has no equation.
4. $W$ is not a subspace, because the sum of two vectors of $W$ uses $a + a'$.
5. $W$ is a subspace only when $a = b$.

**Correct:** 1

**Solution:**
**Step:** Pull out the parameters: $(a + 3b,\ 2a,\ a - b) = a(1, 2, 1) + b(3, 0, -1)$. So $W = \operatorname{Span}\{(1, 2, 1), (3, 0, -1)\}$.
**Step:** A span is closed under addition and scalar multiplication, so $W$ is a subspace, and the two vectors are a spanning set: option 1. Option 2 has the wrong coefficient of $b$ in the first entry ($1$ instead of $3$).
**Step:** Option 3 is wrong, because a set built from parameters needs no equation. Option 4 describes exactly why $W$ *is* closed. Option 5 would shrink $W$ to a single line and has no basis in the definition.

---

# Lesson: recap
:: id=subspaces-recap minutes=4 title="Recap: subspaces"

## Subspaces in one minute
:: role=tutorial kp=subspace

A set $H \subseteq \mathbb{R}^n$ is a subspace when it is closed under addition and under scalar multiplication, which forces $\mathbf{0} \in H$. Always test the zero vector first: if it is missing, the set is not a subspace. A line or a plane is a subspace exactly when it passes through the origin (for a plane $ax + by + cz = d$, when $d = 0$). To disprove closure, give one explicit counterexample. A set given by free parameters is a span, so it is a subspace; so is a set cut out by linear equations equal to $0$. A nonlinear condition needs a counterexample.

**Fresh example.** Is the plane $x - 2y + 4z = 0$ a subspace of $\mathbb{R}^3$? The origin satisfies $0 = 0$, and sums and multiples of solutions are again solutions, so yes.
