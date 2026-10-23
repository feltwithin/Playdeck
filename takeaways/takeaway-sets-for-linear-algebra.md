## Welcome

Linear algebra talks about **sets of vectors** all the time: the span of some vectors, the solution set of a system, a subspace, a basis. Exam questions are written in set language, for example $W = \{(x, y, z) \in \mathbb{R}^3 : x + y - 2z = 0\}$. If you cannot read that line, you cannot start the question. This lesson teaches only the set language that linear algebra needs, and nothing more.

Read it before the series **Vector Spaces** (Parts 1 to 6). It assumes nothing except basic algebra.

You will learn to:

- read and write a set, and use $\in$ ("is an element of") and $\notin$,
- read **set-builder notation** in its two forms (a condition, or a formula with parameters),
- decide whether a vector is in a set given in either form,
- use **subset** $\subseteq$, **equal sets**, the **empty set**, **union** and **intersection**,
- read "**for all**" and "**there exists**", and disprove a statement with a **counterexample**,
- decide whether a set of vectors is **closed under addition** and **scalar multiplication**.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| set, element | tập hợp, phần tử |
| is in ($\in$), is not in ($\notin$) | thuộc, không thuộc |
| set-builder notation | cách viết tập hợp bằng tính chất đặc trưng |
| subset ($\subseteq$) | tập con |
| empty set ($\emptyset$) | tập rỗng |
| union ($\cup$), intersection ($\cap$) | hợp, giao |
| for all ($\forall$), there exists ($\exists$) | với mọi, tồn tại |
| counterexample | phản ví dụ |
| closed under addition | đóng với phép cộng |

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears. Cards titled **Worked Example** reveal one step at a time: try the next step yourself before you reveal it.

---

## The Big Picture

Here is the whole lesson on one card. Each idea uses only the ideas above it.

1. **Sets and elements.** A set is a collection of objects, its elements. $x \in A$ says "$x$ is an element of $A$".
2. **$\mathbb{R}^n$ is a set.** It is the set of all lists of $n$ real numbers. Linear algebra mostly studies sets inside $\mathbb{R}^n$.
3. **Set-builder notation.** A set is described by a **condition** its elements pass, or by a **formula** with free parameters. To test membership, check the condition, or find parameters that produce the vector.
4. **Subsets and equal sets.** $A \subseteq B$ says every element of $A$ is in $B$. Two sets are equal when each is a subset of the other.
5. **Empty set, union, intersection.** These build new sets from old ones. The solution set of a linear system is an intersection.
6. **For all / there exists.** A "for all" statement fails with **one** counterexample. A "there exists" statement holds with **one** example.
7. **Closed under addition and scaling.** These are "for all" statements about a set of vectors. They are the key test for subspaces later in the series.

---

## Sets and Elements

A **set** is a collection of objects. The objects are its **elements**. A short set is written by listing its elements inside braces $\{\ \}$:

$$A = \{1, 3, 5\}.$$

We write $3 \in A$ ("$3$ is an element of $A$", or "$3$ is in $A$") and $2 \notin A$ ("$2$ is not in $A$").

Two rules about braces:

- **Order does not matter.** $\{1, 3, 5\} = \{5, 1, 3\}$.
- **Repeats count once.** $\{1, 1, 3\} = \{1, 3\}$.

The elements can be vectors. $B = \{(1, 0), (0, 1)\}$ has exactly **two** elements, and each element is a vector in $\mathbb{R}^2$.

Do not confuse the two kinds of brackets. Round brackets make a vector, where order **does** matter: $(1, 2) \neq (2, 1)$. Braces make a set, where order does not matter: $\{1, 2\} = \{2, 1\}$.

---

## Check: Sets and Elements

? Let $A = \{(1, 2),\ (2, 1),\ (0, 0)\}$. Which statement is true?

1. $1 \in A$, because $1$ appears in $(1, 2)$.
2. $A$ has $6$ elements.
3. $(2, 1) \in A$
4. $(2, 1) \notin A$, because $(2, 1) = (1, 2)$ is already listed.
5. $(0, 0) \notin A$, because the zero vector does not count as an element.

**Correct:** 3

**Explain:** The elements of $A$ are the three vectors $(1, 2)$, $(2, 1)$ and $(0, 0)$, so $(2, 1) \in A$ and $A$ has $3$ elements, not $6$. The number $1$ is a component of an element, not an element itself, so $1 \notin A$. Inside round brackets order matters, so $(2, 1) \neq (1, 2)$: they are two different elements. The zero vector is an element like any other.

---

## Sets of Numbers and $\mathbb{R}^n$

Some sets have fixed names:

- $\mathbb{Z}$ is the set of all integers: $\{\dots, -2, -1, 0, 1, 2, \dots\}$.
- $\mathbb{R}$ is the set of all real numbers. "$c \in \mathbb{R}$" is short for "$c$ is a real number".
- $\mathbb{R}^n$ is the set of all vectors with $n$ real components. $\mathbb{R}^2$ is the plane, and $\mathbb{R}^3$ is space.

So $(2, -1, 0, 3) \in \mathbb{R}^4$, because it has $4$ real components. But $(2, -1, 0, 3) \notin \mathbb{R}^3$, because it has the wrong number of components.

Most sets in this course are sets of vectors **inside** some $\mathbb{R}^n$: a line or a plane through the origin, the solutions of a system, the span of some vectors. Later, the elements can also be matrices or polynomials. The set language stays the same.

---

## Check: Sets of Numbers and $\mathbb{R}^n$

? Which statement is true?

1. $(1, 0) \in \mathbb{R}^3$
2. $(2, -1, 0, 3) \in \mathbb{R}^4$
3. $(1, 2, 3) \in \mathbb{R}^2$
4. $\mathbb{R}^2$ has only finitely many elements.
5. $(1, 2)$ and $(2, 1)$ are the same element of $\mathbb{R}^2$.

**Correct:** 2

**Explain:** $(2, -1, 0, 3)$ is a list of $4$ real numbers, so it is in $\mathbb{R}^4$. The vector $(1, 0)$ has $2$ components, so it is in $\mathbb{R}^2$, not $\mathbb{R}^3$. The same reasoning rules out option 3. $\mathbb{R}^2$ has infinitely many elements, one for every point of the plane. In a vector, order matters, so $(1, 2) \neq (2, 1)$.

---

## Set-Builder Notation: A Condition

Most sets in linear algebra are too large to list. Instead, we give a **condition** that the elements pass:

$$\{\, x \in S : \text{condition on } x \,\}.$$

Read it as: "the set of all $x$ in $S$ such that the condition holds." The colon means "such that". Some books write a bar $\mid$ instead of the colon. It means the same.

**Example.** $W = \{(x, y, z) \in \mathbb{R}^3 : x + y - 2z = 0\}$ is the set of all vectors in $\mathbb{R}^3$ whose components satisfy $x + y - 2z = 0$.

To decide whether a vector is in $W$, put its components into the condition:

- $(3, 1, 2)$: $3 + 1 - 4 = 0$ ✓, so $(3, 1, 2) \in W$.
- $(1, 1, 0)$: $1 + 1 - 0 = 2 \neq 0$, so $(1, 1, 0) \notin W$.

A vector is in the set only if it passes **every** part of the condition. If the condition has two equations, both must hold.

---

## Worked Example: Membership by a Condition

? Let $W = \{(b_1, b_2, b_3) \in \mathbb{R}^3 : b_3 - b_2 + 3b_1 = 0\}$. Decide whether $\mathbf{u} = (1, 4, 1)$ and $\mathbf{v} = (2, 1, 5)$ are in $W$. Then find $k$ so that $(k, 2, 5) \in W$.

**Step:** Name the components. For any vector $(b_1, b_2, b_3)$, the condition is $b_3 - b_2 + 3b_1 = 0$. So use the **third** component, minus the **second**, plus $3$ times the **first**.

**Step:** Test $\mathbf{u} = (1, 4, 1)$: $1 - 4 + 3(1) = 0$ ✓. So $\mathbf{u} \in W$.

**Step:** Test $\mathbf{v} = (2, 1, 5)$: $5 - 1 + 3(2) = 10 \neq 0$. So $\mathbf{v} \notin W$.

**Step:** For $(k, 2, 5)$, the condition gives an equation for $k$: $5 - 2 + 3k = 0$.

**Step:** Solve it: $3k = -3$, so $k = -1$. Check: $(-1, 2, 5)$ gives $5 - 2 - 3 = 0$ ✓.

**Answer:** $\mathbf{u} \in W$, $\mathbf{v} \notin W$, and $k = -1$.

---

## Check: Membership by a Condition

? Let $W = \{(x, y, z) \in \mathbb{R}^3 : 2x - y + z = 4\}$. Find $k$ such that $(1, k, 3) \in W$.

**Answer:** $1$

**Explain:** Put $x = 1$, $y = k$, $z = 3$ into the condition: $2(1) - k + 3 = 4$, so $5 - k = 4$ and $k = 1$. Check: $2 - 1 + 3 = 4$ ✓.

---

## Check: Membership by a Condition

? How many elements does the set $\{x \in \mathbb{Z} : x^2 < 5\}$ have?

**Answer:** $5$

**Explain:** The elements must be integers whose square is less than $5$. Test them: $0^2 = 0$, $(\pm 1)^2 = 1$ and $(\pm 2)^2 = 4$ all pass, but $(\pm 3)^2 = 9$ fails. So the set is $\{-2, -1, 0, 1, 2\}$, with $5$ elements. If the set were $\{x \in \mathbb{R} : x^2 < 5\}$, it would have infinitely many elements. The part before the colon matters.

---

## Set-Builder Notation: A Formula with Parameters

The second form gives a **formula** for the elements. The letters after the colon are **parameters**: they can be any real numbers.

$$W = \{\, (6a - b,\ a + b,\ -7a) \;:\; a, b \in \mathbb{R} \,\}.$$

Read it as: "all vectors of the form $(6a - b,\ a + b,\ -7a)$, where $a$ and $b$ are any real numbers." Each choice of $a$ and $b$ gives one element:

- $a = 1$, $b = 0$ gives $(6, 1, -7) \in W$.
- $a = 0$, $b = 1$ gives $(-1, 1, 0) \in W$.

To decide whether a given vector is in $W$, you must **find** values of $a$ and $b$ that produce it. Set the formula equal to the vector, one equation per component. That is a linear system in $a$ and $b$. If it has a solution, the vector is in $W$. If not, it is not.

You can also **split the formula by parameter**. Collect the $a$ terms and the $b$ terms:

$$(6a - b,\ a + b,\ -7a) = a\,(6, 1, -7) + b\,(-1, 1, 0).$$

So $W$ is all combinations $a\,(6, 1, -7) + b\,(-1, 1, 0)$. You will use this split often in the series.

---

## Worked Example: Membership by a Formula

? Let $W = \{(6a - b,\ a + b,\ -7a) : a, b \in \mathbb{R}\}$. Is $(13, 1, -14)$ in $W$? Is $(0, 3, 7)$ in $W$?

**Step:** For $(13, 1, -14)$, set the formula equal to the vector, one equation per component:

$$6a - b = 13, \qquad a + b = 1, \qquad -7a = -14.$$

**Step:** Start with the simplest equation. The third gives $a = 2$. Then the second gives $b = 1 - 2 = -1$.

**Step:** Check the equation you did not use. The first needs $6(2) - (-1) = 13$ ✓. So $a = 2$, $b = -1$ produce the vector, and $(13, 1, -14) \in W$.

**Step:** For $(0, 3, 7)$, the equations are $6a - b = 0$, $a + b = 3$ and $-7a = 7$. The third gives $a = -1$, and the first gives $b = 6a = -6$.

**Step:** Check the second: $a + b = -1 + (-6) = -7$, but it must be $3$. It fails, and no other $a$, $b$ are possible.

**Answer:** $(13, 1, -14) \in W$ (with $a = 2$, $b = -1$), but $(0, 3, 7) \notin W$.

---

## Check: Membership by a Formula

? Let $W = \{(a + 2b,\ a - b,\ 3b) : a, b \in \mathbb{R}\}$. The vector $(7, 1, k)$ is in $W$. Find $k$.

**Answer:** $6$

**Explain:** The first two components give $a + 2b = 7$ and $a - b = 1$. Subtract the second from the first: $3b = 6$, so $b = 2$ and $a = 3$. The third component is $3b$, so $k = 3(2) = 6$.

---

## Check: Membership by a Formula

? Let $W = \{(t,\ 2t,\ t - 1) : t \in \mathbb{R}\}$. Which vector is in $W$?

1. $(0, 0, 0)$
2. $(1, 2, 1)$
3. $(2, 4, 3)$
4. $(3, 6, 2)$
5. $(-1, -2, 0)$

**Correct:** 4

**Explain:** With $t = 3$ the formula gives $(3, 6, 2)$. For each other option, the first component fixes $t$, and then another component fails. Option 1 needs $t = 0$, which gives $(0, 0, -1)$. Option 2 needs $t = 1$, which gives $(1, 2, 0)$. Option 3 needs $t = 2$, which gives $(2, 4, 1)$. Option 5 needs $t = -1$, which gives $(-1, -2, -2)$. Note that the zero vector is **not** in $W$. This fact will matter when you study subspaces.

---

## Subsets and Equal Sets

$A$ is a **subset** of $B$, written $A \subseteq B$, if **every** element of $A$ is also an element of $B$. For example, $\{1, 3\} \subseteq \{1, 2, 3\}$. Every set is a subset of itself.

Do not mix up $\in$ and $\subseteq$. The symbol $\in$ connects an **element** to a set: $1 \in \{1, 2\}$. The symbol $\subseteq$ connects a **set** to a set: $\{1\} \subseteq \{1, 2\}$.

How to show each kind of statement:

- **$A \subseteq B$.** Take an **arbitrary** element of $A$. Use letters, not special numbers. Show that it passes the condition of $B$.
- **$A \not\subseteq B$.** Give **one** element of $A$ that is not in $B$. This is a **counterexample**.
- **$A = B$.** Show both $A \subseteq B$ and $B \subseteq A$.

Equal sets can look very different on paper. The next example shows one line written in both set-builder forms.

---

## Worked Example: Two Descriptions of One Set

? Let $A = \{(t, 2t) : t \in \mathbb{R}\}$ and $B = \{(x, y) \in \mathbb{R}^2 : y = 2x\}$. Show that $A = B$.

**Step:** First show $A \subseteq B$. Take an arbitrary element of $A$. It has the form $(t, 2t)$ for some real number $t$.

**Step:** Test it against the condition of $B$, $y = 2x$. Here $x = t$ and $y = 2t$, and indeed $2t = 2 \cdot t$ ✓. So every element of $A$ is in $B$: $A \subseteq B$.

**Step:** Now show $B \subseteq A$. Take an arbitrary element $(x, y)$ of $B$. It passes the condition, so $y = 2x$.

**Step:** So $(x, y) = (x, 2x)$. This is the formula of $A$ with $t = x$. So every element of $B$ is in $A$: $B \subseteq A$.

**Step:** Both inclusions hold, so $A = B$. Both sets describe the same line through the origin.

**Answer:** $A \subseteq B$ and $B \subseteq A$, so $A = B$.

---

## Check: Subsets and Equal Sets

? Let $A = \{(x, y, z) \in \mathbb{R}^3 : x = y = z\}$ and $B = \{(x, y, z) \in \mathbb{R}^3 : x + y - 2z = 0\}$. Which statement is true?

1. $A = B$
2. $B \subseteq A$, but $A \neq B$
3. Neither set is a subset of the other.
4. $A$ and $B$ have no element in common.
5. $A \subseteq B$, but $A \neq B$

**Correct:** 5

**Explain:** An arbitrary element of $A$ is $(x, x, x)$. It passes the condition of $B$: $x + x - 2x = 0$ ✓. So $A \subseteq B$. But $(2, 0, 1) \in B$, because $2 + 0 - 2 = 0$, while $(2, 0, 1) \notin A$, because its components are not equal. This one counterexample shows $B \not\subseteq A$, so $A \neq B$.

---

## Check: $\in$ or $\subseteq$?

? Let $S = \{(1, 0),\ (0, 1)\}$. Which statement is true?

1. $(1, 0) \in S$
2. $\{(1, 0)\} \in S$
3. $(1, 0) \subseteq S$
4. $S \subseteq \{(1, 0)\}$
5. $S$ has $4$ elements.

**Correct:** 1

**Explain:** The vector $(1, 0)$ is one of the two elements of $S$, so $(1, 0) \in S$. Option 2 is false: the elements of $S$ are vectors, not sets, so the set $\{(1, 0)\}$ is not an element (it is a **subset**). Option 3 uses $\subseteq$ between a vector and a set, which has no meaning. Option 4 is false because $(0, 1) \in S$ but $(0, 1) \notin \{(1, 0)\}$. $S$ has $2$ elements.

---

## Empty Set, Union and Intersection

The **empty set** $\emptyset$ is the set with no elements. For example, the solution set of an inconsistent system is $\emptyset$.

For two sets $A$ and $B$:

- The **union** $A \cup B$ is the set of elements in $A$ **or** in $B$ (or in both).
- The **intersection** $A \cap B$ is the set of elements in $A$ **and** in $B$.

**Example.** For $A = \{1, 2, 3\}$ and $B = \{2, 3, 4\}$: $A \cup B = \{1, 2, 3, 4\}$ and $A \cap B = \{2, 3\}$.

Intersection is the important one for linear algebra. Let each set be given by a condition. An element of $A \cap B$ must pass **both** conditions. So you find $A \cap B$ by solving the conditions **together**, as a system.

This also works the other way. The solution set of a linear system is the intersection of the solution sets of its equations. Each equation alone describes a line (in $\mathbb{R}^2$) or a plane (in $\mathbb{R}^3$), and the system asks for the points on all of them.

---

## Worked Example: Intersecting Two Planes

? Let $P_1 = \{(x, y, z) \in \mathbb{R}^3 : x + y + z = 0\}$ and $P_2 = \{(x, y, z) \in \mathbb{R}^3 : x - y + 2z = 0\}$. Describe $P_1 \cap P_2$.

**Step:** An element of $P_1 \cap P_2$ passes both conditions. So solve the system

$$x + y + z = 0, \qquad x - y + 2z = 0.$$

**Step:** Subtract the second equation from the first: $2y - z = 0$, so $z = 2y$.

**Step:** Put $z = 2y$ in the first equation: $x + y + 2y = 0$, so $x = -3y$.

**Step:** Nothing fixes $y$: it can be any real number. Call it $t$. Then $x = -3t$, $y = t$ and $z = 2t$.

**Step:** Check with $t = 1$: $(-3, 1, 2)$ gives $-3 + 1 + 2 = 0$ ✓ and $-3 - 1 + 4 = 0$ ✓.

**Answer:** $P_1 \cap P_2 = \{(-3t,\ t,\ 2t) : t \in \mathbb{R}\}$, a line through the origin.

---

## Check: Union and Intersection

? Let $A = \{(x, y) \in \mathbb{R}^2 : x + y = 5\}$ and $B = \{(x, y) \in \mathbb{R}^2 : x - y = 1\}$. What is $A \cap B$?

1. $\{(2, 3)\}$
2. $\emptyset$
3. $\{(3, 2)\}$
4. $\{(3, 2),\ (2, 3)\}$
5. $\mathbb{R}^2$

**Correct:** 3

**Explain:** An element of $A \cap B$ passes both conditions: $x + y = 5$ and $x - y = 1$. Add them: $2x = 6$, so $x = 3$ and $y = 2$. So the intersection has exactly one element, $(3, 2)$. Option 1 swaps the components: $(2, 3)$ gives $x - y = -1$, so it is in $A$ but not in $B$.

---

## Check: Union and Intersection

? Let $A = \{(x, y) \in \mathbb{R}^2 : y = x\}$ and $B = \{(x, y) \in \mathbb{R}^2 : y = -x\}$. Which vector is in $A \cup B$ but **not** in $A \cap B$?

1. $(0, 0)$
2. $(1, 2)$
3. $(2, 1)$
4. $(2, -2)$
5. $(1, -2)$

**Correct:** 4

**Explain:** $(2, -2)$ passes $y = -x$, so it is in $B$ and therefore in $A \cup B$. It fails $y = x$, so it is not in $A$, and not in $A \cap B$. The zero vector passes both conditions, so it is in $A \cap B$ (in fact $A \cap B = \{(0, 0)\}$). Options 2, 3 and 5 pass neither condition, so they are not even in $A \cup B$.

---

## For All and There Exists

Definitions in linear algebra use two phrases again and again.

- **"For all"** (also "for every", symbol $\forall$). "For all $x \in A$, $x$ has property $P$" is true only if **every** element of $A$ has the property.
- **"There exists"** (symbol $\exists$). "There exists $x \in A$ with property $P$" is true if **at least one** element has it.

This gives the rules for proving and disproving:

| Statement | To show it is true | To show it is false |
|---|---|---|
| for all $x$, $P(x)$ | an argument for an arbitrary $x$ | **one** counterexample |
| there exists $x$ with $P(x)$ | **one** example | an argument for every $x$ |

One example never proves a "for all" statement. **Negation** swaps the two phrases: "not (for all $x$, $P$)" means "there exists $x$ with not $P$".

**Example.** "For all $(x, y) \in \mathbb{R}^2$, $x + y \geq 0$" is false. One counterexample is enough: $(-1, 0)$.

Order matters when both phrases appear. "For all $x$ there exists $y$ with $x + y = 0$" is true: choose $y = -x$, a different $y$ for each $x$. "There exists $y$ such that for all $x$, $x + y = 0$" is false: no **single** $y$ works for every $x$.

---

## Check: For All and There Exists

? Which statement is true?

1. For all $x \in \mathbb{R}$, $x^2 > 0$.
2. For all $x \in \mathbb{R}$, there exists $y \in \mathbb{R}$ with $x + y = 0$.
3. There exists $x \in \mathbb{R}$ with $x^2 = -1$.
4. There exists $y \in \mathbb{R}$ such that for all $x \in \mathbb{R}$, $x + y = 0$.
5. For all $(x, y) \in \mathbb{R}^2$, $xy \geq 0$.

**Correct:** 2

**Explain:** For each $x$ you may choose $y = -x$, so option 2 is true. Option 1 fails for the counterexample $x = 0$. Option 3 is false because a real square is never negative. Option 4 asks for one $y$ that works for every $x$: $y = 0$ fails at $x = 1$, and any other $y$ fails at $x = 0$. Option 5 fails for $(1, -1)$.

---

## Check: Negating a Statement

? Which statement is the negation of: "For every $\mathbf{b} \in \mathbb{R}^3$, the system $A\mathbf{x} = \mathbf{b}$ has a solution"?

1. For every $\mathbf{b} \in \mathbb{R}^3$, the system $A\mathbf{x} = \mathbf{b}$ has no solution.
2. There exists $\mathbf{b} \in \mathbb{R}^3$ such that $A\mathbf{x} = \mathbf{b}$ has a solution.
3. For every $\mathbf{b} \in \mathbb{R}^3$, the system $A\mathbf{x} = \mathbf{b}$ has more than one solution.
4. There is no $\mathbf{b} \in \mathbb{R}^3$ for which $A\mathbf{x} = \mathbf{b}$ has no solution.
5. There exists $\mathbf{b} \in \mathbb{R}^3$ such that $A\mathbf{x} = \mathbf{b}$ has no solution.

**Correct:** 5

**Explain:** "Not (for all $\mathbf{b}$, $P$)" is "there exists $\mathbf{b}$ with not $P$". So the negation is: some $\mathbf{b}$ gives a system with no solution. Option 1 is too strong: one bad $\mathbf{b}$ is enough to break the statement, not all of them. Option 4 says the same as the original statement.

---

## Closed Under Addition and Scalar Multiplication

Let $W$ be a set of vectors in $\mathbb{R}^n$.

- $W$ is **closed under addition** if for all $\mathbf{u}, \mathbf{v} \in W$, the sum $\mathbf{u} + \mathbf{v}$ is also in $W$.
- $W$ is **closed under scalar multiplication** if for all $\mathbf{u} \in W$ and all $c \in \mathbb{R}$, the vector $c\mathbf{u}$ is also in $W$.

In words: you cannot leave $W$ by adding two of its vectors, or by scaling one of them.

Both are "for all" statements, so the rules from the last card apply:

- **To prove closure,** take arbitrary $\mathbf{u} = (u_1, u_2, \dots)$ and $\mathbf{v} = (v_1, v_2, \dots)$ in $W$. Use letters. Compute $\mathbf{u} + \mathbf{v}$ and show it passes the condition of $W$.
- **To disprove closure,** give one counterexample with numbers: two vectors **in** $W$ whose sum is not in $W$.

A set that contains $\mathbf{0}$ and is closed under both operations is called a **subspace**. Subspaces are the subject of Vector Spaces, Part 3.

---

## Worked Example: Closed or Not?

? Let $W_1 = \{(b_1, b_2, b_3) \in \mathbb{R}^3 : b_1 = 0\}$ and $W_2 = \{(b_1, b_2, b_3) \in \mathbb{R}^3 : b_1 = 1\}$. Is each set closed under addition?

**Step:** For $W_1$, take arbitrary elements. Each has first component $0$, so $\mathbf{u} = (0, u_2, u_3)$ and $\mathbf{v} = (0, v_2, v_3)$.

**Step:** Add them: $\mathbf{u} + \mathbf{v} = (0,\ u_2 + v_2,\ u_3 + v_3)$. Its first component is $0 + 0 = 0$, so it passes the condition. $W_1$ is closed under addition.

**Step:** For $W_2$, the same idea fails: $1 + 1 = 2$, not $1$. So look for a counterexample. Choose two vectors in $W_2$, for example $\mathbf{u} = \mathbf{v} = (1, 0, 0)$.

**Step:** Their sum is $(2, 0, 0)$. Its first component is $2 \neq 1$, so $(2, 0, 0) \notin W_2$.

**Step:** Check that the counterexample is legal: both vectors you added really are in $W_2$ (first component $1$) ✓.

**Answer:** $W_1$ is closed under addition. $W_2$ is not: $(1, 0, 0) + (1, 0, 0) = (2, 0, 0) \notin W_2$.

---

## Check: Closed or Not?

? Let $Q = \{(x, y) \in \mathbb{R}^2 : x \geq 0 \text{ and } y \geq 0\}$. Which statement is true?

1. $Q$ is closed under addition, but not under scalar multiplication.
2. $Q$ is closed under both addition and scalar multiplication.
3. $Q$ is closed under scalar multiplication, but not under addition.
4. $Q$ is closed under neither operation.
5. $Q$ is not closed under addition, because $(1, 0) + (0, 1) = (1, 1) \notin Q$.

**Correct:** 1

**Explain:** If $x, y \geq 0$ and $x', y' \geq 0$, then $x + x' \geq 0$ and $y + y' \geq 0$, so sums stay in $Q$. But scaling by a negative number leaves $Q$: $(1, 1) \in Q$, while $(-1)(1, 1) = (-1, -1) \notin Q$. That one counterexample breaks scalar closure. Option 5 is wrong: $(1, 1)$ has both components $\geq 0$, so it is in $Q$.

---

## Check: Closed or Not?

? Let $W = \{(x, y) \in \mathbb{R}^2 : y = x^2\}$. Which is a valid counterexample showing that $W$ is **not** closed under scalar multiplication?

1. $0 \cdot (1, 1) = (0, 0)$, which is not in $W$.
2. $1 \cdot (2, 4) = (2, 4)$, which is in $W$.
3. $(1, 1) \notin W$
4. $2 \cdot (1, 1) = (2, 2)$, which is not in $W$.
5. $(2, 3) \notin W$, and $(2, 3)$ is a multiple of a vector.

**Correct:** 4

**Explain:** $(1, 1) \in W$ because $1 = 1^2$. But $2 \cdot (1, 1) = (2, 2)$, and $2 \neq 2^2 = 4$, so $(2, 2) \notin W$. A vector in $W$ was scaled and left $W$: that is a valid counterexample. Option 1 is wrong because $(0, 0) \in W$ ($0 = 0^2$). Option 2 shows a case that works, which proves nothing. Option 3 is false: $(1, 1)$ is in $W$.

---

## Exam Warm-up

The next checks use sets from Dr. Tran's exercise sheets. The full exercises ask "is $W$ a subspace?", which you will answer in Vector Spaces, Part 3. Here you practise the set-language part of those exercises:

1. Read the set: is it given by a **condition** or by a **formula**?
2. Test membership: check the condition, or solve for the parameters.
3. For closure, prove with **arbitrary** vectors, or disprove with **one** counterexample.

---

## Check: Exam Warm-up

? **Adapted from Algebra Exercise Sheet "Linear Algebra" #37(b).** Let $W = \{(b_1, b_2, b_3) \in \mathbb{R}^3 : b_1 = 1\}$. Which statement is true?

1. $W$ is closed under addition, because $(1, 0, 0) + (1, 2, 3)$ has first component $1 + 1$.
2. $W$ is not closed under addition: $(1, 0, 0)$ and $(1, 0, 0)$ are in $W$, but their sum $(2, 0, 0)$ is not.
3. $W$ is closed under scalar multiplication, because $c\,(1, b_2, b_3) = (1, cb_2, cb_3)$.
4. $W$ is not closed under addition, because $(0, 1, 0) + (0, 0, 1) = (0, 1, 1) \notin W$.
5. $W$ contains the zero vector.

**Correct:** 2

**Explain:** Both vectors in option 2 have first component $1$, so they are in $W$, and their sum has first component $2$, so it is not. That is a legal counterexample. Option 3 scales wrongly: $c\,(1, b_2, b_3) = (c, cb_2, cb_3)$, and $c \neq 1$ in general. Option 4 adds vectors that are **not** in $W$, so it proves nothing. The zero vector has first component $0$, so it is not in $W$.

---

## Check: Exam Warm-up

? **Adapted from Algebra Exercise Sheet "Linear Algebra" #37(c).** Let $W = \{(b_1, b_2, b_3) \in \mathbb{R}^3 : b_2 b_3 = 0\}$. Which statement is true?

1. $W$ is closed under both addition and scalar multiplication.
2. $W$ is closed under addition, but not under scalar multiplication.
3. $W$ is closed under scalar multiplication, but not under addition.
4. $W$ is closed under neither operation.
5. $W$ is not closed under scalar multiplication, because $0 \cdot \mathbf{u} = \mathbf{0}$ is not in $W$.

**Correct:** 3

**Explain:** Scaling: if $b_2 b_3 = 0$, then $(cb_2)(cb_3) = c^2 b_2 b_3 = 0$, so $c\mathbf{u} \in W$ for every $c$. Addition fails: $(0, 1, 0)$ and $(0, 0, 1)$ are in $W$ (each has a zero in position 2 or 3), but their sum $(0, 1, 1)$ has $1 \cdot 1 = 1 \neq 0$. Option 5 is wrong: $\mathbf{0}$ has $b_2 b_3 = 0$, so $\mathbf{0} \in W$.

---

## Check: Exam Warm-up

? **Adapted from Algebra Exercise Sheet "Linear Algebra" #37(e).** Let $W = \{(b_1, b_2, b_3) \in \mathbb{R}^3 : b_3 - b_2 + 3b_1 = 0\}$, and let $\mathbf{u}, \mathbf{v} \in W$. Which line proves that $\mathbf{u} + \mathbf{v} \in W$?

1. $(u_3 + v_3) - (u_2 + v_2) + 3(u_1 + v_1) = (u_3 - u_2 + 3u_1) + (v_3 - v_2 + 3v_1) = 0 + 0 = 0$.
2. $(1, 1, -2) \in W$ and $(1, 1, -2) + (1, 1, -2) = (2, 2, -4) \in W$, so $W$ is closed under addition.
3. $(u_3 + v_3) - (u_2 + v_2) + 3(u_1 + v_1) = 0$, because $\mathbf{u} + \mathbf{v} = \mathbf{0}$.
4. $\mathbf{0} \in W$, so $W$ is closed under addition.
5. $\mathbf{u} + \mathbf{v} \in W$, because $\mathbf{u}$ and $\mathbf{v}$ are both vectors of $\mathbb{R}^3$.

**Correct:** 1

**Explain:** Option 1 uses arbitrary $\mathbf{u}$ and $\mathbf{v}$: it regroups the condition for $\mathbf{u} + \mathbf{v}$ into the condition for $\mathbf{u}$ plus the condition for $\mathbf{v}$, and each is $0$ because $\mathbf{u}, \mathbf{v} \in W$. Option 2 checks one example, and one example never proves a "for all" statement. Option 3 assumes something false: $\mathbf{u} + \mathbf{v}$ need not be $\mathbf{0}$. Options 4 and 5 do not use the condition of $W$ at all.

---

## Check: Exam Warm-up

? **Adapted from Algebra Exercise Sheet "Vector Spaces" #1 (also "Linear Algebra" #39).** Let $W = \{(6a - b,\ a + b,\ -7a) : a, b \in \mathbb{R}\}$. The vector $(13, 1, k)$ is in $W$. Find $k$.

**Answer:** $-14$

**Explain:** The first two components give $6a - b = 13$ and $a + b = 1$. Add them: $7a = 14$, so $a = 2$ and $b = -1$. The third component of the formula is $-7a$, so $k = -7(2) = -14$.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Vector Spaces" #1(b) (also "Linear Algebra" #39).** Let $W = \{(6a - b,\ a + b,\ -7a) : a, b \in \mathbb{R}\}$. Which vectors $\mathbf{u}$ and $\mathbf{v}$ give $W = \{a\mathbf{u} + b\mathbf{v} : a, b \in \mathbb{R}\}$?

1. $\mathbf{u} = (6, 1, -7)$ and $\mathbf{v} = (-1, 1, -7)$
2. $\mathbf{u} = (6, 1, 0)$ and $\mathbf{v} = (-1, 1, -7)$
3. $\mathbf{u} = (6a, a, -7a)$ and $\mathbf{v} = (-b, b, 0)$
4. $\mathbf{u} = (5, 2, -7)$ and $\mathbf{v} = (0, 0, 0)$
5. $\mathbf{u} = (6, 1, -7)$ and $\mathbf{v} = (-1, 1, 0)$

**Correct:** 5

**Explain:** Split the formula by parameter. The $a$ terms are $(6a, a, -7a) = a\,(6, 1, -7)$, and the $b$ terms are $(-b, b, 0) = b\,(-1, 1, 0)$. So $(6a - b, a + b, -7a) = a\,(6, 1, -7) + b\,(-1, 1, 0)$. Option 3 still contains the parameters, so its "vectors" change with $a$ and $b$. Option 4 is just the element for $a = b = 1$, plus the zero vector. Options 1 and 2 put the $-7$ in the wrong vector: there is no $-7b$ term.

---

## Wrap-Up

Your cheat sheet for this lesson:

- **Set, element:** $x \in A$ means "$x$ is an element of $A$". In braces, order and repeats do not matter; in a vector $( \ )$, order matters.
- **$\mathbb{R}^n$:** the set of all vectors with $n$ real components.
- **Condition form** $\{x \in S : \text{condition}\}$: $x$ is in the set when it passes the condition (every part of it).
- **Formula form** $\{(\text{formula in } a, b) : a, b \in \mathbb{R}\}$: a vector is in the set when you can **solve** for parameters that produce it. Split by parameter: $(6a - b, a + b, -7a) = a(6, 1, -7) + b(-1, 1, 0)$.
- **Subset:** $A \subseteq B$ = every element of $A$ is in $B$. Prove with an arbitrary element; disprove with one counterexample. $A = B$ = both inclusions.
- **$\emptyset$, $\cup$, $\cap$:** no elements; "or"; "and". An intersection of condition sets = solve the conditions together.
- **For all / there exists:** "for all" fails with one counterexample; "there exists" holds with one example. Negation swaps them.
- **Closed under addition / scalar multiplication:** sums / multiples of vectors in $W$ stay in $W$. Prove with letters, disprove with numbers (both vectors must be **in** $W$).

Next up: **Vector Spaces, Part 1: Linear Combinations and Span.** The span is a set in formula form, and you will test membership in it exactly as you did here.

---

## Check: Final

? Let $W = \{(a,\ a + b,\ b) : a, b \in \mathbb{R}\}$. Which statement is true?

1. $(1, 3, 1) \in W$
2. $\mathbf{0} \notin W$
3. $W$ is not closed under addition.
4. $W \subseteq \{(x, y, z) \in \mathbb{R}^3 : y = x + z\}$
5. $W = \emptyset$

**Correct:** 4

**Explain:** An arbitrary element of $W$ is $(a, a + b, b)$. Its middle component equals the sum of the other two, so it passes $y = x + z$. That proves option 4. Option 1 is false: $1 + 1 = 2 \neq 3$. With $a = b = 0$ you get $\mathbf{0} \in W$, so options 2 and 5 are false. Sums stay in $W$: $(a, a + b, b) + (a', a' + b', b')$ has the same form with parameters $a + a'$ and $b + b'$.
