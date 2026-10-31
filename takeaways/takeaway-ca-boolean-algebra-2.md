## Welcome

You can write the same Boolean function in many ways that are all equal. This lesson gives two **standard forms** that everyone uses: the sum of products (SOP) and the product of sums (POS). It also gives the **canonical** forms, built from minterms and maxterms, which you can read straight off a truth table. It follows Lecture 3, pages 17–29.

This is Part 2 of a two-part series. It assumes Part 1 (the laws, DeMorgan and the complement).

You will learn to:

- recognise **literals**, product terms and sum terms,
- tell whether an expression is in **SOP** form, **POS** form, both or neither,
- write the **minterm** $m_i$ and the **maxterm** $M_i$ of a row,
- read a function off its truth table as $\sum m(\ldots)$ and as $\prod M(\ldots)$,
- convert between $\sum m$ and $\prod M$, and expand an expression into canonical form.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| product term, sum term | tích, tổng (số hạng) |
| sum of products (SOP) | tổng các tích |
| product of sums (POS) | tích các tổng |
| minterm, maxterm | tiểu hạng (minterm), đại hạng (maxterm) |
| canonical form | dạng chính tắc |

---

## The Big Picture

1. **Literal:** a variable or its complement, like $x$ or $y'$.
2. **SOP:** an OR of AND-terms, like $xy' + x'z$. **POS:** an AND of OR-terms, like $(x + y)(x' + z)$.
3. **Minterm $m_i$:** a product of **all** the variables that is $1$ in row $i$ only. **Maxterm $M_i$:** a sum of all the variables that is $0$ in row $i$ only. $M_i = m_i'$.
4. **Canonical SOP:** $F = \sum m(\text{rows where } F = 1)$. **Canonical POS:** $F = \prod M(\text{rows where } F = 0)$.
5. **The two lists share nothing.** Together they hold every row number exactly once.

---

## Literals, SOP and POS

A **literal** is one variable, plain or complemented: $x$, $x'$, $y$, $y'$, … (Lec 3 p.18).

- A **product term** is an AND of literals: $x y' z$, $w'x$, or a single literal such as $y$.
- A **sum term** is an OR of literals: $x + y' + z$, $w' + x$, or a single literal.

The number of literals measures the size of a circuit. $xy' + x'z$ has $4$ literals. A literal counts again each time it appears.

Lec 3 pp.18–19 define two **standard forms**:

- **Sum of products (SOP):** product terms joined by OR. Example: $F = x'y + xy' + xyz$.
- **Product of sums (POS):** sum terms joined by AND. Example: $F = (x + y')(x' + y)(x' + z')$.

Some expressions fit **neither** form. A bracket inside a term, or a bar over a group, breaks the pattern until you expand it. For example, $x(y + z)$ is a POS (the sum terms $x$ and $y + z$, ANDed) but not an SOP. Expanding it gives the SOP $xy + xz$.

Some expressions fit **both** forms. A single product term such as $xyz'$ is an SOP with one term. It is also a POS of three one-literal sum terms. A single sum term such as $x' + y + z$ is both, too.

---

## Check: SOP or POS?

? From Lec 3 p.20: classify each expression.

**Choose:**
| expression | form |
|---|---|
| $X'Y + XY' + XYZ$ | [[SOP {correct} / POS / both / neither]] |
| $(X + Y')(X' + Y)(X' + Z')$ | [[SOP / POS {correct} / both / neither]] |
| $X' + Y + Z$ | [[SOP / POS / both {correct} / neither]] |
| $XYZ'$ | [[SOP / POS / both {correct} / neither]] |
| $W X' Y + V(XZ + W')$ | [[SOP / POS / both / neither {correct}]] |

**Explain:** For each one, look at the operation on the outside first, then at what it joins.

1. $X'Y + XY' + XYZ$: OR on the outside, joining AND-terms. **SOP.**
2. $(X + Y')(X' + Y)(X' + Z')$: AND on the outside, joining OR-terms. **POS.**
3. $X' + Y + Z$: an OR of single literals, so an SOP. It is also one sum term, so a POS. **Both.**
4. $XYZ'$: one product term, so an SOP. It is also an AND of single literals, so a POS. **Both.**
5. $W X' Y + V(XZ + W')$: the second term has a bracket inside it. **Neither** until you expand it.

---

## Minterms and Maxterms

With $n$ variables, a truth table has $2^n$ rows. Each row has its own **minterm** and its own **maxterm** (Lec 3 pp.21–22).

- **Minterm $m_i$:** the AND of **all** $n$ variables that is $1$ in row $i$ only. Write a variable plain where the row has a $1$, and primed where it has a $0$.
- **Maxterm $M_i$:** the OR of all $n$ variables that is $0$ in row $i$ only. Write a variable plain where the row has a $0$, and primed where it has a $1$.

| row $xyz$ | $i$ | minterm $m_i$ | maxterm $M_i$ |
|---|---|---|---|
| 000 | 0 | $x'y'z'$ | $x + y + z$ |
| 001 | 1 | $x'y'z$ | $x + y + z'$ |
| 010 | 2 | $x'yz'$ | $x + y' + z$ |
| 011 | 3 | $x'yz$ | $x + y' + z'$ |
| 100 | 4 | $xy'z'$ | $x' + y + z$ |
| 101 | 5 | $xy'z$ | $x' + y + z'$ |
| 110 | 6 | $xyz'$ | $x' + y' + z$ |
| 111 | 7 | $xyz$ | $x' + y' + z'$ |

The row number $i$ is the row read as a binary number, with the first variable as the most significant bit. So row $110$ is $i = 6$.

The rules are opposites. A minterm primes the **0s**; a maxterm primes the **1s**. By DeMorgan, each maxterm is the complement of its minterm: $M_i = m_i'$. For example, $m_2' = (x'yz')' = x + y' + z = M_2$ (p.22).

---

## Check: Write a Minterm

? With variables $w, x, y, z$ (in that order), which product is the minterm $m_{11}$?

1. $w' x y' z'$
2. $w x' y z$
3. $w x y' z'$
4. $w + x' + y + z$
5. $w x' y' z$

**Correct:** 2

**Explain:** Turn the number into a row, then write each bit as a literal.

1. Convert to binary: $11 = 8 + 2 + 1 = (1011)_2$.
2. Read the row: $w = 1$, $x = 0$, $y = 1$, $z = 1$.
3. A minterm writes a $1$ plain and a $0$ primed: $w\,x'\,y\,z$.

So $m_{11} = w x' y z$, option 2. Option 4 is a sum, so it can't be a minterm. (The maxterm $M_{11}$ would be $w' + x + y' + z'$.)

---

## Check: Write a Maxterm

? With variables $x, y, z$, which sum is the maxterm $M_6$?

1. $x + y + z'$
2. $x y z'$
3. $x' + y + z$
4. $x' + y' + z$
5. $x + y' + z'$

**Correct:** 4

**Explain:** Turn the number into a row, then write each bit with the maxterm rule.

1. Convert to binary: $6 = (110)_2$.
2. Read the row: $x = 1$, $y = 1$, $z = 0$.
3. A maxterm writes a $1$ **primed** and a $0$ plain: $x' + y' + z$.
4. Check: $x' + y' + z = 0$ needs $x = 1$, $y = 1$, $z = 0$. That is row 6 and no other row.

So $M_6 = x' + y' + z$, option 4. Option 1 uses the minterm rule by mistake (it is $M_1$). Option 2 is a product, so it can't be a maxterm.

---

## Canonical Forms

You can read any function off its truth table in two ways (Lec 3 pp.23–26).

**Canonical SOP (sum of minterms).** OR together the minterms of the rows where $F = 1$:

$$F = \sum m(\text{rows with } F = 1).$$

**Canonical POS (product of maxterms).** AND together the maxterms of the rows where $F = 0$:

$$F = \prod M(\text{rows with } F = 0).$$

Why this works: each minterm switches on exactly one row, so their OR is $1$ in exactly the listed rows. Each maxterm switches off exactly one row, so their AND is $0$ in exactly the listed rows.

**Example (Lec 3 p.24).** Here is the function $F_2$:

| $xyz$ | 000 | 001 | 010 | 011 | 100 | 101 | 110 | 111 |
|---|---|---|---|---|---|---|---|---|
| $F_2$ | 0 | 1 | 0 | 0 | 1 | 1 | 1 | 1 |

$F_2 = 1$ in rows $1, 4, 5, 6, 7$, and $0$ in rows $0, 2, 3$. So

$$F_2 = \sum m(1, 4, 5, 6, 7) = \prod M(0, 2, 3) = (x + y + z)(x + y' + z)(x + y' + z').$$

The two lists split the row numbers $0$–$7$ between them.

---

## Check: Read the Canonical Form

? From Lec 3 p.24: the function $F_3$ has the column $0, 1, 0, 1, 1, 1, 0, 0$ for rows $000$ to $111$. Which line is correct?

1. $F_3 = \sum m(0, 2, 6, 7) = \prod M(1, 3, 4, 5)$
2. $F_3 = \sum m(1, 3, 4, 5) = \prod M(1, 3, 4, 5)$
3. $F_3 = \sum m(1, 3, 4, 5) = \prod M(0, 2, 6, 7)$
4. $F_3 = \sum m(2, 4, 5, 6) = \prod M(0, 1, 3, 7)$
5. $F_3 = \sum m(1, 3, 4, 5) = \prod M(0, 1, 2, 3)$

**Correct:** 3

**Explain:** Number the rows $0$ to $7$, then sort them into 1s and 0s.

1. The column is $0, 1, 0, 1, 1, 1, 0, 0$ for rows $0, 1, 2, 3, 4, 5, 6, 7$.
2. The 1s are in rows $1, 3, 4, 5$. So $F_3 = \sum m(1, 3, 4, 5)$.
3. The 0s are in rows $0, 2, 6, 7$. So $F_3 = \prod M(0, 2, 6, 7)$.

So option 3 is correct. Option 1 swaps the two lists. Option 2 puts the same rows in both lists, which can never happen: a row can't be both $1$ and $0$.

---

## Converting Between Σm and ΠM

$\sum m$ lists the rows where $F = 1$, and $\prod M$ lists the rows where $F = 0$. So to convert from one to the other, **take the missing numbers** (Lec 3 p.26):

$$F(x, y, z) = \sum m(1, 4, 5, 6, 7) \iff F = \prod M(0, 2, 3).$$

The complement $F'$ is $1$ exactly where $F$ is $0$. So it keeps the same numbers but swaps $\sum$ and $\prod$:

$$F' = \sum m(0, 2, 3) = \prod M(1, 4, 5, 6, 7).$$

This is DeMorgan at work: $F' = (m_1 + m_4 + \ldots)' = m_1' m_4' \cdots = M_1 M_4 \cdots$.

| you have | you want | what to do |
|---|---|---|
| $F = \sum m(L)$ | $F = \prod M(\ldots)$ | take the numbers **missing** from $L$ |
| $F = \sum m(L)$ | $F' = \prod M(\ldots)$ | keep $L$, write $\prod M(L)$ |
| $F = \sum m(L)$ | $F' = \sum m(\ldots)$ | take the numbers **missing** from $L$ |

---

## Check: Σm to ΠM

? $F(A, B, C, D) = \sum m(0, 1, 2, 3, 5, 7, 8, 9, 10, 11)$. Which is $F$ as a product of maxterms?

1. $\prod M(4, 5, 6, 12, 13, 14, 15)$
2. $\prod M(0, 1, 2, 3, 5, 7, 8, 9, 10, 11)$
3. $\prod M(4, 6, 12, 14)$
4. $\prod M(1, 3, 5, 7, 9, 11)$
5. $\prod M(4, 6, 12, 13, 14, 15)$

**Correct:** 5

**Explain:** $\prod M$ lists the rows that are **missing** from $\sum m$.

1. Four variables give $2^4 = 16$ rows, numbered $0$ to $15$.
2. Cross off the listed rows: $0, 1, 2, 3, 5, 7, 8, 9, 10, 11$.
3. The rows left are $4, 6, 12, 13, 14, 15$.

So $F = \prod M(4, 6, 12, 13, 14, 15)$, option 5. Option 1 wrongly includes $5$, which is in the $\sum m$ list. Option 2 copies the list unchanged; that would be $F'$, not $F$.

---

## Check: The Complement as a Sum

? $F(x, y, z) = \prod M(0, 3, 5)$. Which is $F'$?

1. $\sum m(1, 2, 4, 6, 7)$
2. $\sum m(0, 3, 5)$
3. $\prod M(1, 2, 4, 6, 7)$
4. $\sum m(0, 1, 2, 3, 4, 5, 6, 7)$
5. $\prod M(0, 3, 5)$

**Correct:** 2

**Explain:** Read what the maxterm list says about $F$, then flip it.

1. $F = \prod M(0, 3, 5)$ means $F = 0$ in rows $0, 3, 5$.
2. $F'$ is $1$ exactly where $F$ is $0$: rows $0, 3, 5$.
3. A list of rows where a function is $1$ is a sum of minterms.

So $F' = \sum m(0, 3, 5)$, option 2. Option 1 is $F$ itself, written as a sum of minterms. Option 5 is also $F$, copied from the question.

---

## Expanding to Canonical Form

To turn an SOP into a sum of minterms **without** a truth table, give every term all the variables. If a term is missing a variable $v$, multiply it by $(v + v')$, which equals $1$, and expand (Lec 3 p.29).

**Example.** $F = x + y'z$ with variables $x, y, z$.

- $y'z$ is missing $x$: $y'z(x + x') = xy'z + x'y'z = m_5 + m_1$.
- $x$ is missing $y$ and $z$: $x(y + y')(z + z') = xyz + xyz' + xy'z + xy'z' = m_7 + m_6 + m_5 + m_4$.

$m_5$ appears twice; keep it once. So $F = \sum m(1, 4, 5, 6, 7)$. This is the function $F_2$ from before.

**A quicker way** to list the rows of one product term: fix the variables it contains, and let the missing variables take every value. For $y'z$, fix $y = 0$ and $z = 1$. The rows are $x01$ with $x = 0$ or $1$: $001 = 1$ and $101 = 5$.

---

## Check: Fill In the Table

? From Lec 3 p.29: fill in the truth table of $F_3 = x'y'z + x'yz + xy'$ and $F_4 = xy' + x'z$.

**TruthTable:** x, y, z -> F3, F4
**Answer:** F3 = x'y'z + x'yz + xy'
**Answer:** F4 = xy' + x'z

**Explain:** Find the rows of each term with the quick way, then put a 1 in those rows.

1. In $F_3$, $x'y'z$ is row $001 = 1$.
2. $x'yz$ is row $011 = 3$.
3. $xy'$ fixes $x = 1$, $y = 0$: rows $100, 101 = 4, 5$.
4. So $F_3 = 1$ in rows $1, 3, 4, 5$.
5. In $F_4$, $xy'$ is rows $4, 5$, as above.
6. $x'z$ fixes $x = 0$, $z = 1$: rows $001, 011 = 1, 3$.
7. So $F_4 = 1$ in rows $1, 3, 4, 5$ too.

The two columns are equal, so $F_3 = F_4$. The shorter $F_4$ is a simpler way to write $F_3$.

---

## Check: Expand to Minterms

? Fill in the truth table of $F(A, B, C) = AB' + BC'$. (Expand each term by letting its missing variable take both values.)

**TruthTable:** A, B, C -> F
**Answer:** F = m(2, 4, 5, 6)

**Explain:** Fix the variables in each term; let the missing one take both values.

1. $AB'$ fixes $A = 1$, $B = 0$. $C$ is free: rows $100$ and $101$, which are $4$ and $5$.
2. $BC'$ fixes $B = 1$, $C = 0$. $A$ is free: rows $010$ and $110$, which are $2$ and $6$.
3. Put a 1 in rows $2, 4, 5, 6$ and a 0 everywhere else.

So $F = \sum m(2, 4, 5, 6) = \prod M(0, 1, 3, 7)$.

---

## Canonical Is Not Minimal

The canonical forms are unique and easy to read off a table. But they are usually **long**. $F_2 = \sum m(1, 4, 5, 6, 7)$ has 5 terms and 15 literals. The equal expression $x + y'z$ has only 3 literals.

So the usual workflow is:

1. Read the canonical form off the truth table.
2. **Simplify** it, by algebra (Part 1) or with a Karnaugh map (the next lessons).

The forms matter for building circuits. An SOP becomes AND gates that feed one OR gate. A POS becomes OR gates that feed one AND gate. Both are **two-level** circuits: a signal passes through at most two gates (not counting NOT gates on the inputs).

---

## Exam Warm-up

? Fill in the truth table of $F(x, y, z) = (x + y)(x' + z)$.

**TruthTable:** x, y, z -> F
**Answer:** F = (x + y)(x' + z)

**Explain:** It's a POS, so find the 0s: the product is $0$ when any one bracket is $0$.

1. $(x + y) = 0$ needs $x = 0$, $y = 0$. $z$ is free: rows $000, 001$, which are $0$ and $1$.
2. $(x' + z) = 0$ needs $x = 1$, $z = 0$. $y$ is free: rows $100, 110$, which are $4$ and $6$.
3. Put a 0 in rows $0, 1, 4, 6$ and a 1 everywhere else.

So $F = \prod M(0, 1, 4, 6) = \sum m(2, 3, 5, 7)$.

---

## Exam Warm-up

? $F(A, B, C) = \sum m(0, 2, 3, 5, 6, 7)$. Which statement is **true**?

1. $F = \prod M(0, 2, 3, 5, 6, 7)$.
2. $F' = \sum m(0, 2, 3, 5, 6, 7)$.
3. $F = \prod M(1, 4)$ and $F' = \prod M(1, 4)$.
4. $F = \prod M(1, 4)$ and $F' = A'B'C + AB'C'$.
5. $F = (A + B + C')(A + B' + C)$.

**Correct:** 4

**Explain:** Find the missing rows first. Every true statement uses them.

1. Rows $0$–$7$ minus the list $0, 2, 3, 5, 6, 7$ leaves rows $1$ and $4$.
2. So $F = 0$ in rows $1, 4$: $F = \prod M(1, 4)$.
3. $F'$ is $1$ in those rows: $F' = m_1 + m_4$.
4. $m_1$ is row $001$: $A'B'C$. $m_4$ is row $100$: $AB'C'$.

So $F' = A'B'C + AB'C'$, and option 4 is true. Option 3 gives $F$ and $F'$ the same expression, which is impossible. Option 5 is $M_1 M_2$: row $2$ is wrong; it should be $M_1 M_4$.

---

## Wrap-Up

| Idea | Rule |
|---|---|
| SOP | OR of product terms |
| POS | AND of sum terms |
| minterm $m_i$ | all variables ANDed; $1$ plain, $0$ primed; $1$ only in row $i$ |
| maxterm $M_i$ | all variables ORed; $0$ plain, $1$ primed; $0$ only in row $i$ |
| $M_i$ vs $m_i$ | $M_i = m_i'$ |
| canonical SOP | $F = \sum m(\text{rows with } F = 1)$ |
| canonical POS | $F = \prod M(\text{rows with } F = 0)$ |
| convert | take the missing row numbers |
| complement | $F' = \sum m(\text{rows with } F = 0)$ |
| expand a term | let its missing variables take every value |

Next up: **Logic Gates and Circuits**, which builds these expressions as circuits.

---

## Final Check

? $F(w, x, y, z) = \sum m(1, 5, 9, 13)$. Simplify it to as few literals as possible.

**Logic:** w, x, y, z minimal sop
**Answer:** y'z

**Explain:** Write the rows in binary and look for the bits that never change.

1. $1 = 0001$, $5 = 0101$, $9 = 1001$, $13 = 1101$.
2. In all four rows, $y = 0$ and $z = 1$.
3. $w$ and $x$ take all four combinations, $00, 01, 10, 11$, so they don't matter.

So $F = y'z$: two literals, down from sixteen.
