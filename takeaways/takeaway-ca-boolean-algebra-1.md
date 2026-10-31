## Welcome

Digital circuits compute with only two values, 0 and 1. **Boolean algebra** is the algebra of those two values. It lets you write what a circuit does as a formula, prove two formulas equal, and **simplify** a formula so that the circuit needs fewer gates. This lesson follows Lecture 3 (Boolean Algebra), pages 4–16, and the algebraic simplification in Lecture 5, pages 5–8.

This is Part 1 of a two-part series. Part 2 covers standard forms (SOP, POS, minterms and maxterms).

You will learn to:

- evaluate AND, OR and NOT, and fill in a **truth table**,
- use the **precedence** rule NOT, then AND, then OR,
- state the **laws** and **theorems** of Boolean algebra, and form the **dual** of a statement,
- prove an identity by truth table and by algebra,
- use **DeMorgan's theorem** to find the **complement** of a function,
- **simplify** an expression step by step.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| Boolean algebra | đại số Boole |
| AND, OR, NOT (complement) | VÀ, HOẶC, KHÔNG (phần bù) |
| truth table | bảng chân trị |
| literal | biến (dạng thường hoặc bù) |
| identity, theorem, law | đồng nhất thức, định lý, luật |
| duality, dual | tính đối ngẫu, đối ngẫu |
| absorption | luật hấp thụ |
| consensus | định lý đồng thuận |

---

## The Big Picture

1. **Three operations.** AND ($\cdot$) is 1 only when both inputs are 1. OR ($+$) is 1 when at least one input is 1. NOT ($'$) flips the value.
2. **Truth tables.** List every input combination ($2^n$ rows for $n$ variables) and the output for each. Two expressions are equal exactly when their truth tables are equal.
3. **Laws and theorems.** Rules such as $x + x' = 1$ and $x + xy = x$ let you rewrite an expression without a truth table.
4. **Duality.** Swap $+ \leftrightarrow \cdot$ and $0 \leftrightarrow 1$ in a true statement and you get another true statement.
5. **DeMorgan.** $(x + y)' = x'y'$ and $(xy)' = x' + y'$. This is how you complement a whole function.
6. **Simplify.** Use the laws to cut the number of literals, so the circuit gets smaller.

---

## AND, OR and NOT

A **digital** signal takes only separate values; an **analog** one varies smoothly (Lec 3 pp.4–5). Digital circuits use two values, **0** and **1**. In a **combinational** circuit the output depends only on the inputs right now; in a **sequential** circuit it also depends on past inputs (memory) (p.6). Lectures 3–7 are about combinational circuits.

The three basic operations (Lec 3 p.7):

| $x$ | $y$ | $x \cdot y$ (AND) | $x + y$ (OR) | $x'$ (NOT) |
|---|---|---|---|---|
| 0 | 0 | 0 | 0 | 1 |
| 0 | 1 | 0 | 1 | 1 |
| 1 | 0 | 0 | 1 | 0 |
| 1 | 1 | 1 | 1 | 0 |

- **AND** is $1$ only when **all** inputs are $1$. We write $x \cdot y$, or just $xy$.
- **OR** is $1$ when **at least one** input is $1$. Note that $1 + 1 = 1$: this is not ordinary addition.
- **NOT** (the **complement**) flips the value. We write $x'$. It is also written $\overline{x}$.

**Precedence** (Lec 3 p.9): NOT first, then AND, then OR, unless brackets say otherwise. So $x + y'z$ means $x + ((y')\cdot z)$.

A **truth table** lists all $2^n$ input combinations for $n$ variables in counting order ($000, 001, \dots, 111$), with the output for each.

---

## Check: Evaluate an Expression

? Evaluate $F = x + y'z$ when $x = 0$, $y = 0$, $z = 1$.

**Answer:** 1

**Explain:** Work in precedence order: NOT, then AND, then OR.

1. NOT first: $y = 0$, so $y' = 1$.
2. AND next: $y'z = 1 \cdot 1 = 1$.
3. OR last: $F = x + y'z = 0 + 1 = 1$.

So $F = 1$.

---

## Check: A Truth Table

? From Lec 3 p.10: fill in the truth table of $F = x \cdot (y + z)$. Work in two columns: first $G = y + z$ (the bracket), then $F = x \cdot G$. Tap a cell to switch it between 0 and 1.

**TruthTable:** x, y, z -> G, F
**Answer:** G = y + z
**Answer:** F = x(y + z)

**Explain:** Do the bracket first, then the AND.

1. $G = y + z$ is $0$ only when $y = z = 0$: rows $000$ and $100$. Every other row has $G = 1$.
2. $F = x \cdot G$ is $1$ only when $x = 1$ **and** $G = 1$.
3. Rows $000$ to $011$ have $x = 0$, so $F = 0$ there.
4. Rows $100$ to $111$ have $x = 1$, so $F$ copies $G$: $0, 1, 1, 1$.

So $F = 1$ in rows $101$, $110$ and $111$.

---

## The Laws of Boolean Algebra

Lec 3 p.8 lists the basic laws. Each comes in a pair:

| law | (a) | (b) |
|---|---|---|
| identity | $x + 0 = x$ | $x \cdot 1 = x$ |
| complement | $x + x' = 1$ | $x \cdot x' = 0$ |
| commutative | $x + y = y + x$ | $xy = yx$ |
| associative | $x + (y + z) = (x + y) + z$ | $x(yz) = (xy)z$ |
| distributive | $x(y + z) = xy + xz$ | $x + yz = (x + y)(x + z)$ |

The second distributive law, $x + yz = (x + y)(x + z)$, has **no** counterpart in ordinary algebra. It is true in Boolean algebra, and you will use it often.

---

## Check: Which Law?

? Which law does the step $(a + b)(a + c) = a + bc$ use?

1. Commutative
2. Associative
3. Distributive, OR over AND
4. Complement
5. Identity

**Correct:** 3

**Explain:** Match the step against the laws table.

1. The shape $(a + b)(a + c)$ has the same variable $a$ ORed into both brackets.
2. The second distributive law is $x + yz = (x + y)(x + z)$.
3. Put $x = a$, $y = b$, $z = c$: it reads $a + bc = (a + b)(a + c)$, which is our step read right to left.
4. Here OR distributes over AND. Ordinary algebra has no such rule, which is why it is easy to miss.

Commutative and associative only reorder or regroup; they never turn a product of sums into a sum.

---

## Proof by Truth Table

Two expressions are **equal** when they give the same output for **every** input combination. So you can prove an identity by building both truth tables and comparing them, row by row (Lec 3 p.11).

With $n$ variables there are $2^n$ rows, so this works well up to 3 or 4 variables. For more variables, an algebraic proof is quicker.

---

## Worked Example: Proof by Truth Table

? From Lec 3 p.11: prove $x(y + z) = xy + xz$ by truth table.

**Step:** List the 8 rows $xyz = 000, 001, \dots, 111$, with columns for $y + z$, $x(y + z)$, $xy$, $xz$ and $xy + xz$.

**Step:** Rows with $x = 0$: both $x(y+z)$ and $xy + xz$ are $0$, since every term contains $x$.

**Step:** Rows with $x = 1$: $x(y + z) = y + z$, and $xy + xz = y + z$ too. In rows $100, 101, 110, 111$ both columns read $0, 1, 1, 1$.

**Step:** The columns for $x(y + z)$ and $xy + xz$ agree in all 8 rows.

**Answer:** The two expressions are equal, so the distributive law holds.

---

## Duality

The **dual** of a Boolean statement is made by swapping (Lec 3 p.12):

- every $+$ with $\cdot$ and every $\cdot$ with $+$;
- every $0$ with $1$ and every $1$ with $0$.

Variables and their complements stay as they are.

**The duality principle:** if a statement is true, its dual is also true. This is why every law in the table comes in a pair: (b) is the dual of (a).

**Examples (p.12).**

- The dual of $a + (b \cdot c) = (a + b)(a + c)$ is $a \cdot (b + c) = ab + ac$.
- The dual of $x + 1 = 1$ is $x \cdot 0 = 0$.

When you take a dual, keep the original grouping by adding brackets: the dual of $x + yz$ is $x(y + z)$, not $xy + z$.

---

## Check: Form the Dual

? What is the dual of $x + x'y = x + y$?

1. $x(x' + y) = xy$
2. $x' + xy' = x' + y'$
3. $x \cdot x'y = xy$
4. $x(x' + y) = x + y$
5. $x' (x + y') = x'y'$

**Correct:** 1

**Explain:** Swap $+ \leftrightarrow \cdot$ on both sides; keep every literal as it is.

1. Left side: $x + x'y$ is "$x$ OR ($x'$ AND $y$)". Swapping gives "$x$ AND ($x'$ OR $y$)" $= x(x' + y)$. The brackets keep the original grouping.
2. Right side: $x + y$ becomes $x \cdot y = xy$.
3. So the dual is $x(x' + y) = xy$, option 1. It is the absorption variant (b), as expected.

Option 2 complements the variables: that is the complement, not the dual. Option 4 forgot to swap the right side.

---

## Theorems

Lec 3 pp.13–14 add these theorems. Each can be proved from the laws, and each has a dual:

| theorem | (a) | (b) (dual) |
|---|---|---|
| idempotency | $x + x = x$ | $x \cdot x = x$ |
| null (zero and one) | $x + 1 = 1$ | $x \cdot 0 = 0$ |
| involution | $(x')' = x$ | |
| absorption | $x + xy = x$ | $x(x + y) = x$ |
| absorption variant | $x + x'y = x + y$ | $x(x' + y) = xy$ |
| DeMorgan | $(x + y)' = x'y'$ | $(xy)' = x' + y'$ |
| consensus | $xy + x'z + yz = xy + x'z$ | $(x + y)(x' + z)(y + z) = (x + y)(x' + z)$ |

**Absorption** says a term that contains another term is redundant: $x + xy = x$, because whenever $xy = 1$, already $x = 1$.

**Consensus** says the term $yz$ is redundant: if $yz = 1$, then either $x = 1$ (so $xy = 1$) or $x = 0$ (so $x'z = 1$).

---

## Check: Absorption

? Simplify $F = ab + ab'c + a$ to as few literals as possible.

**Logic:** a, b, c minimal sop
**Answer:** a

**Explain:** Look for a term that contains another whole term.

1. The term $a$ is on its own, and $ab$ and $ab'c$ both contain $a$.
2. Absorption: $x + xy = x$. With $x = a$: $a + ab = a$.
3. Again with $x = a$, $y = b'c$: $a + ab'c = a$.
4. So $F = a$, one literal.

Reason in words: whenever $ab = 1$ or $ab'c = 1$, already $a = 1$, so those terms never add anything.

---

## Check: The Absorption Variant

? Simplify $F = x' + xy$ to as few literals as possible.

**Logic:** x, y minimal sop
**Answer:** x' + y

**Explain:** Use the absorption variant $x + x'y = x + y$.

1. Our expression has $x'$ alone and $x$ inside the product: the roles of $x$ and $x'$ are swapped.
2. So write the variant with $x'$ in place of $x$: $x' + xy = x' + y$.
3. Check $x = 0$: left $= 1 + 0 = 1$, right $= 1 + y = 1$.
4. Check $x = 1$: left $= 0 + y = y$, right $= 0 + y = y$.

So $F = x' + y$.

---

## DeMorgan's Theorem

**DeMorgan's theorem** (Lec 3 p.14) tells you how to complement an AND or an OR:

$$(x + y)' = x' \cdot y', \qquad (x \cdot y)' = x' + y'.$$

In words: to complement, **complement each literal and swap AND with OR**. It extends to any number of variables:

$$(x + y + z)' = x'y'z', \qquad (xyz)' = x' + y' + z'.$$

The bar of a complement covers a whole group. $(xy)'$ is **not** $x'y'$: for $x = 1$, $y = 0$, $(xy)' = 1$ but $x'y' = 0$.

---

## Check: DeMorgan

? Which expression equals $(a'b + c)'$?

1. $(a + b')c'$
2. $ab' + c'$
3. $(a + b')\,c$
4. $a'b\,c'$
5. $a + b' + c'$

**Correct:** 1

**Explain:** Apply DeMorgan from the outside in.

1. The outer operation is OR: $(P + c)'$ with $P = a'b$.
2. DeMorgan: $(P + c)' = P' \cdot c' = (a'b)' \, c'$.
3. Inside, $(a'b)'$ is a complemented AND: $(a'b)' = a'' + b' = a + b'$.
4. So $(a'b + c)' = (a + b')c'$, option 1.

Option 3 forgot to complement $c$. Option 4 complemented only the outer OR and left $a'b$ alone.

---

## The Complement of a Function

The **complement** $F'$ of a function is $1$ exactly where $F$ is $0$ (Lec 3 p.16). To find it algebraically, apply DeMorgan's theorem to the whole expression. That is the same as taking the **dual** and **complementing every literal**.

**Example (p.16).** $F_1 = x y z'$. Then

$$F_1' = (x y z')' = x' + y' + (z')' = x' + y' + z.$$

**A second example.** $F = x(y'z' + yz)$. Step by step:

$$F' = x' + (y'z' + yz)' = x' + (y'z')'(yz)' = x' + (y + z)(y' + z').$$

---

## Check: Complement a Function

? Find the complement of $F = x' y z' + x' y' z$. Type any expression equal to $F'$.

**Logic:** x, y, z
**Answer:** (x + y' + z)(x + y + z')

**Explain:** DeMorgan twice: once on the OR, then on each AND.

1. $F$ is an OR of two terms, so $F' = (x'yz')' \cdot (x'y'z)'$.
2. First term: complement each literal and swap AND for OR: $(x'yz')' = x + y' + z$.
3. Second term: $(x'y'z)' = x + y + z'$.
4. So $F' = (x + y' + z)(x + y + z')$.

Shortcut: the complement is the dual with every literal complemented. Any expression equal to this is accepted.

---

## Algebraic Proofs

You can prove an identity by turning one side into the other using the laws, naming a law at each step (Lec 3 p.15).

**Example: absorption $x + xy = x$.**

| step | law used |
|---|---|
| $x + xy = x \cdot 1 + xy$ | identity |
| $= x(1 + y)$ | distributive |
| $= x \cdot 1$ | null ($1 + y = 1$) |
| $= x$ | identity |

The same skill, used without a target, **simplifies** an expression.

---

## Why Simplify?

Each literal in an expression is a wire into a gate, and each term is a gate (Lec 5 p.4). Fewer literals means fewer and smaller gates: the circuit is cheaper, smaller and faster.

There are three ways to simplify:

1. **algebra**, using the laws (this lesson);
2. **Karnaugh maps** (the K-map lessons);
3. the Quine–McCluskey (tabulation) method, which the lectures **do not** cover.

Algebra works for any expression, but you have to spot which law to use. A K-map makes the spotting mechanical.

---

## Worked Example: Simplify by Algebra

? From Lec 5 p.6: simplify $F = (x + y)(x + y')(x' + z)$.

**Step:** Combine the first two factors with the distributive law $(x + y)(x + y') = x + yy'$.

**Step:** Complement law: $yy' = 0$, so $x + yy' = x + 0 = x$.

**Step:** Now $F = x(x' + z)$. Distribute: $F = xx' + xz$.

**Step:** Complement law again: $xx' = 0$, so $F = 0 + xz = xz$.

**Answer:** $F = xz$, down from 6 literals to 2.

---

## Check: Simplify by Algebra

? From Lec 5 p.7: simplify $F = x'y(z + y'x) + y'z$ to a minimal sum of products.

**Logic:** x, y, z minimal sop
**Answer:** x'z + y'z

**Explain:** Expand, cancel, factor, then use the absorption variant.

1. Distribute $x'y$ into the bracket: $F = x'yz + x'y\,y'x + y'z$.
2. The middle term contains $y\,y' = 0$, so it is $0$: $F = x'yz + y'z$.
3. Both terms contain $z$. Factor it out: $F = z(x'y + y')$.
4. Absorption variant with $y'$ in the role of $x$: $y' + yx' = y' + x'$.
5. So $F = z(x' + y')$. Multiply out: $F = x'z + y'z$.

Four literals, down from seven.

---

## Check: Simplify by Algebra

? From Lec 5 p.8: simplify $F(a, b, c, d) = abc + abd + a'bc' + cd + bd'$ to a minimal sum of products.

**Logic:** a, b, c, d minimal sop
**Answer:** b + cd

**Explain:** Pair terms that share $b$, simplify each pair, and finish with the absorption variant.

1. $abd + bd' = b(ad + d')$. Absorption variant: $d' + da = d' + a$. So $abd + bd' = ab + bd'$.
2. Now $F = abc + ab + a'bc' + cd + bd'$. The term $abc$ contains $ab$, so absorption removes it.
3. $ab + a'bc' = b(a + a'c') = b(a + c')$ by the absorption variant $= ab + bc'$.
4. Now $F = ab + bc' + bd' + cd = b(a + c' + d') + cd$.
5. DeMorgan: $c' + d' = (cd)'$. So $F = b\,(a + (cd)') + cd$.
6. Multiply out: $F = ab + b(cd)' + cd$. Absorption variant with $y = cd$: $cd + b\,(cd)' = cd + b$.
7. So $F = ab + b + cd$, and $b$ absorbs $ab$: $F = b + cd$.

Three literals, down from thirteen.

---

## Check: The Consensus Theorem

? Simplify $F = AB + A'C + BC$ to a minimal sum of products.

**Logic:** A, B, C minimal sop
**Answer:** AB + A'C

**Explain:** Spot the consensus pattern: a variable plain in one term, complemented in another.

1. $A$ appears as $A$ in $AB$ and as $A'$ in $A'C$.
2. The consensus of $AB$ and $A'C$ is the product of what is left: $B \cdot C = BC$.
3. $BC$ is already in $F$, so the consensus theorem $xy + x'z + yz = xy + x'z$ removes it.
4. So $F = AB + A'C$.

Why $BC$ adds nothing: when $BC = 1$, either $A = 1$ (then $AB = 1$) or $A = 0$ (then $A'C = 1$).

---

## Exam Warm-up

? Simplify $F = (A + B)'(A' + B')$ to as few literals as possible.

**Logic:** A, B minimal sop
**Answer:** A'B'

**Explain:** DeMorgan first, then absorption.

1. DeMorgan: $(A + B)' = A'B'$. So $F = A'B'(A' + B')$.
2. Distribute: $F = A'B'A' + A'B'B'$.
3. Idempotency ($xx = x$): both terms are $A'B'$. So $F = A'B' + A'B' = A'B'$.
4. Check with one row: $F = 1$ only when $A = B = 0$, and so is $A'B'$.

So $F = A'B'$.

---

## Exam Warm-up

? Which identity is **false**?

1. $x + x = x$
2. $x + 1 = 1$
3. $x + yz = (x + y)(x + z)$
4. $(xy)' = x'y'$
5. $x(x + y) = x$

**Correct:** 4

**Explain:** Name each identity; the one you can't name, test with numbers.

1. $x + x = x$ is idempotency. True.
2. $x + 1 = 1$ is the null law. True.
3. $x + yz = (x + y)(x + z)$ is the second distributive law. True.
4. $x(x + y) = x$ is absorption. True.
5. $(xy)' = x'y'$: DeMorgan says $(xy)' = x' + y'$. Test $x = 1$, $y = 0$: $(xy)' = 1$ but $x'y' = 0$. False.

So option 4 is the false one. The bar over a product does not split onto each letter.

---

## Wrap-Up

| Rule | (a) | (b) dual |
|---|---|---|
| identity / null | $x + 0 = x$, $x + 1 = 1$ | $x1 = x$, $x0 = 0$ |
| complement | $x + x' = 1$ | $xx' = 0$ |
| idempotency | $x + x = x$ | $xx = x$ |
| distributive | $x(y + z) = xy + xz$ | $x + yz = (x + y)(x + z)$ |
| absorption | $x + xy = x$ | $x(x + y) = x$ |
| absorption variant | $x + x'y = x + y$ | $x(x' + y) = xy$ |
| DeMorgan | $(x + y)' = x'y'$ | $(xy)' = x' + y'$ |
| consensus | $xy + x'z + yz = xy + x'z$ | $(x+y)(x'+z)(y+z) = (x+y)(x'+z)$ |

- Precedence: NOT, then AND, then OR.
- **Dual:** swap $+ \leftrightarrow \cdot$ and $0 \leftrightarrow 1$; keep the literals.
- **Complement of $F$:** DeMorgan over the whole expression (the dual with every literal complemented).

Next up: **Boolean Algebra, Part 2**, on SOP and POS forms, minterms and maxterms.

---

## Final Check

? Simplify $F = xy + xy' + x'y$ to as few literals as possible.

**Logic:** x, y minimal sop
**Answer:** x + y

**Explain:** Combine a pair, then use the absorption variant.

1. $xy + xy'$ share $x$: $x(y + y') = x \cdot 1 = x$.
2. Now $F = x + x'y$.
3. Absorption variant: $x + x'y = x + y$.

So $F = x + y$: it is $0$ only when $x = y = 0$, which matches the original three terms.
