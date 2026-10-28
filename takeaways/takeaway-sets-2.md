## Welcome

**Sets: The Language of Linear Algebra** gave you the basics: elements, set-builder notation, subsets, union and intersection. Dr. Tran's course goes further. The first part of the lecture on **Relations** is a set theory review, and the exercise sheet "Relations" asks about complements, Cartesian products, cardinality and binary strings. This lesson teaches all of that review.

It is the second lesson on sets. It assumes the first one: you should know $\in$, $\subseteq$, $\cup$ and $\cap$.

You will learn to:

- find the **complement** of a set inside a **universal set**,
- find the **difference** and the **symmetric difference** of two sets,
- use **De Morgan's laws** and the **distributive laws**,
- count the elements of a set (its **cardinality**),
- build a **Cartesian product** $X \times Y$ and count its elements,
- list the **power set** of a set and count it ($2^n$ subsets),
- write a subset as a **binary string**, and do set operations bit by bit.

Words you will meet (English is the exam language; Vietnamese is for reference):

| English | Tiếng Việt |
|---|---|
| universal set | tập vũ trụ |
| complement | phần bù |
| difference | hiệu |
| symmetric difference | hiệu đối xứng |
| De Morgan's laws | luật De Morgan |
| cardinality | lực lượng (số phần tử) |
| ordered pair | cặp có thứ tự |
| Cartesian product | tích Descartes |
| power set | tập lũy thừa (tập các tập con) |
| binary string | xâu nhị phân |

Read each card, then test yourself on the checks. After you submit an answer, the explanation appears. Cards titled **Worked Example** reveal one step at a time: try the next step yourself before you reveal it.

---

## The Big Picture

Here is the whole lesson on one card. Each idea uses only the ideas above it.

1. **Universal set and complement.** Fix a universal set $U$ that holds everything you talk about. The complement $\overline{X}$ is everything in $U$ that is not in $X$.
2. **Difference.** $X \setminus Y$ keeps the elements of $X$ that are not in $Y$.
3. **Symmetric difference.** $X \oplus Y$ keeps the elements that are in exactly **one** of the two sets.
4. **Laws.** De Morgan's laws turn the complement of a union into an intersection of complements, and the other way round. The distributive laws mix $\cup$ and $\cap$. To prove two sets are equal, show two inclusions.
5. **Cardinality.** $|X|$ is the number of elements of $X$.
6. **Cartesian product.** $X \times Y$ is the set of all ordered pairs $(x, y)$ with $x \in X$ and $y \in Y$. It has $|X| \cdot |Y|$ elements. $\mathbb{R}^2 = \mathbb{R} \times \mathbb{R}$ is an example.
7. **Power set.** $\mathcal{P}(X)$ is the set of all subsets of $X$. A set with $n$ elements has $2^n$ subsets.
8. **Binary strings.** Inside a universal set of $n$ elements, each subset is a string of $n$ bits. Union is bitwise OR, intersection is bitwise AND, and complement flips every bit. This also explains the $2^n$.

---

## The Universal Set and the Complement

In a problem, all the sets you talk about are taken from one big set, the **universal set** $U$. For example, in a problem about digits, $U = \{0, 1, 2, \dots, 9\}$.

Let $X \subseteq U$. The **complement** of $X$, written $\overline{X}$, is the set of all elements of $U$ that are **not** in $X$:

$$\overline{X} = \{x \in U : x \notin X\}.$$

Some books write $X^c$ or $X'$. In a Venn diagram, $U$ is a rectangle, $X$ is a circle inside it, and $\overline{X}$ is everything in the rectangle outside the circle.

**Example.** Let $U = \{1, 2, 3, 4, 5, 6\}$ and $X = \{2, 3, 5\}$. Go through $U$ and keep what is not in $X$: $\overline{X} = \{1, 4, 6\}$.

The complement **depends on $U$**. For $X$ = the even natural numbers, with $U = \mathbb{N}$, the complement is the odd natural numbers. With $U = \mathbb{Z}$, the complement also contains $-1, -2, -3, \dots$

Two facts follow at once: $\overline{\overline{X}} = X$ (complementing twice gives $X$ back), and $X \cup \overline{X} = U$, $X \cap \overline{X} = \emptyset$.

---

## Check: The Complement

? Let $U = \{a, b, c, d, e, f, g, h\}$ be the universal set and let $X = \{b, c, f, h\}$. What is $\overline{X}$?

1. $\{b, c, f, h\}$
2. $\{a, d, e\}$
3. $\{a, d, e, g\}$
4. $\{a, b, c, d, e, f, g, h\}$
5. $\{a, d, g\}$

**Correct:** 3

**Explain:** Go through $U$ letter by letter and keep the ones not in $X$: $a$ ✓, $b$ ✗, $c$ ✗, $d$ ✓, $e$ ✓, $f$ ✗, $g$ ✓, $h$ ✗. So $\overline{X} = \{a, d, e, g\}$. Options 2 and 5 each miss one letter. Option 1 is $X$ itself, and option 4 is all of $U$.

---

## Check: The Complement

? Let $U = \{1, 2, 3, \dots, 12\}$ and let $X$ be the set of elements of $U$ that are divisible by $3$. How many elements does $\overline{X}$ have?

**Answer:** $8$

**Explain:** $X = \{3, 6, 9, 12\}$ has $4$ elements. Every other element of $U$ is in $\overline{X}$, so $\overline{X}$ has $12 - 4 = 8$ elements: $\{1, 2, 4, 5, 7, 8, 10, 11\}$.

---

## The Difference of Two Sets

The **difference** $X \setminus Y$ (read "$X$ minus $Y$"; some books write $X - Y$) is the set of elements that are in $X$ but **not** in $Y$:

$$X \setminus Y = \{x : x \in X \text{ and } x \notin Y\}.$$

To find it, go through the elements of $X$ one by one. Keep an element if it is not in $Y$; remove it if it is in $Y$.

**Example.** Let $X = \{1, 2, 3, 5\}$ and $Y = \{1, 3, 4, 6\}$.

- $X \setminus Y$: from $X$, remove $1$ and $3$ (they are in $Y$). So $X \setminus Y = \{2, 5\}$.
- $Y \setminus X$: from $Y$, remove $1$ and $3$. So $Y \setminus X = \{4, 6\}$.

So the order matters: in general $X \setminus Y \neq Y \setminus X$.

The difference is a complement with a smaller universe: $X \setminus Y = X \cap \overline{Y}$. And the complement is a difference: $\overline{X} = U \setminus X$.

---

## Worked Example: Differences of Sets Given in Words

? Let $X$ be the set of positive multiples of $4$ that are at most $40$, and let $Y$ be the set of positive multiples of $6$ that are at most $40$. Find $X \setminus Y$ and $Y \setminus X$.

**Step:** List $X$. The positive multiples of $4$ up to $40$ are $X = \{4, 8, 12, 16, 20, 24, 28, 32, 36, 40\}$.

**Step:** List $Y$. The positive multiples of $6$ up to $40$ are $Y = \{6, 12, 18, 24, 30, 36\}$.

**Step:** Find the common elements. A number in both sets is a multiple of $4$ and of $6$, so a multiple of $12$: these are $12$, $24$ and $36$.

**Step:** $X \setminus Y$ is $X$ with the common elements removed: $\{4, 8, 16, 20, 28, 32, 40\}$.

**Step:** $Y \setminus X$ is $Y$ with the common elements removed: $\{6, 18, 30\}$.

**Answer:** $X \setminus Y = \{4, 8, 16, 20, 28, 32, 40\}$ and $Y \setminus X = \{6, 18, 30\}$.

---

## Check: The Difference

? Let $A = \{2, 4, 5, 7, 9, 11\}$ and $B = \{1, 2, 3, 4, 5\}$. What is $B \setminus A$?

1. $\{7, 9, 11\}$
2. $\{2, 4, 5\}$
3. $\{1, 3\}$
4. $\{1, 3, 7, 9, 11\}$
5. $\{1, 2, 3, 4, 5\}$

**Correct:** 3

**Explain:** $B \setminus A$ keeps the elements of $B$ that are not in $A$. From $B = \{1, 2, 3, 4, 5\}$, remove $2$, $4$ and $5$ (they are in $A$). That leaves $\{1, 3\}$. Option 1 is $A \setminus B$: the order matters. Option 2 is $A \cap B$, and option 4 is the elements in exactly one set.

---

## Check: The Difference

? Let $U = \mathbb{Z}$, $X = \{x \in \mathbb{Z} : -3 \leq x \leq 3\}$ and $Y = \{x \in \mathbb{Z} : x \geq 1\}$. How many elements does $X \setminus Y$ have?

**Answer:** $4$

**Explain:** $X = \{-3, -2, -1, 0, 1, 2, 3\}$. Remove the elements that are in $Y$, the integers $\geq 1$: that removes $1, 2, 3$. So $X \setminus Y = \{-3, -2, -1, 0\}$, with $4$ elements.

---

## The Symmetric Difference

The **symmetric difference** $X \oplus Y$ (some books write $X \,\Delta\, Y$) is the set of elements that are in **exactly one** of the two sets: in $X$ but not $Y$, or in $Y$ but not $X$.

$$X \oplus Y = (X \setminus Y) \cup (Y \setminus X).$$

There is a second formula. Take everything in either set, then remove what is in both:

$$X \oplus Y = (X \cup Y) \setminus (X \cap Y).$$

In a Venn diagram, $X \oplus Y$ is the two circles with their overlap cut out.

**Example.** With $X = \{1, 2, 3, 5\}$ and $Y = \{1, 3, 4, 6\}$ from the last card:

- First formula: $X \setminus Y = \{2, 5\}$ and $Y \setminus X = \{4, 6\}$, so $X \oplus Y = \{2, 4, 5, 6\}$.
- Second formula: $X \cup Y = \{1, 2, 3, 4, 5, 6\}$ and $X \cap Y = \{1, 3\}$, so again $X \oplus Y = \{2, 4, 5, 6\}$.

Unlike the difference, the symmetric difference does not depend on the order: $X \oplus Y = Y \oplus X$.

---

## Check: The Symmetric Difference

? Let $X = \{a, b, c, d\}$ and $Y = \{c, d, e\}$. What is $X \oplus Y$?

1. $\{a, b, e\}$
2. $\{c, d\}$
3. $\{a, b\}$
4. $\{a, b, c, d, e\}$
5. $\{e\}$

**Correct:** 1

**Explain:** $X \setminus Y = \{a, b\}$ and $Y \setminus X = \{e\}$, so $X \oplus Y = \{a, b, e\}$. Check with the second formula: $X \cup Y = \{a, b, c, d, e\}$, minus $X \cap Y = \{c, d\}$, gives $\{a, b, e\}$ ✓. Option 3 is only $X \setminus Y$, and option 2 is the intersection.

---

## Check: The Symmetric Difference

? Let $X$ and $Y$ be finite sets with $|X| = 7$, $|Y| = 5$ and $|X \cap Y| = 3$. How many elements does $X \oplus Y$ have?

**Answer:** $6$

**Explain:** $X \setminus Y$ is $X$ without the $3$ common elements, so it has $7 - 3 = 4$ elements. $Y \setminus X$ has $5 - 3 = 2$. These two pieces share nothing, so $|X \oplus Y| = 4 + 2 = 6$.

---

## De Morgan's Laws and the Distributive Laws

**De Morgan's laws.** For $X, Y \subseteq U$:

$$\overline{X \cup Y} = \overline{X} \cap \overline{Y}, \qquad \overline{X \cap Y} = \overline{X} \cup \overline{Y}.$$

In words: "not (in $X$ or in $Y$)" means "not in $X$ **and** not in $Y$". And "not (in both)" means "not in $X$ **or** not in $Y$". The complement swaps $\cup$ and $\cap$.

**Distributive laws.** For any sets $X, Y, Z$:

$$X \cup (Y \cap Z) = (X \cup Y) \cap (X \cup Z), \qquad X \cap (Y \cup Z) = (X \cap Y) \cup (X \cap Z).$$

**Associative laws.** Brackets do not matter inside one kind of operation: $X \cup (Y \cup Z) = (X \cup Y) \cup Z$, and the same for $\cap$.

**How to prove two sets are equal.** As in the first sets lesson, show two inclusions. Take an arbitrary element of the left side and show it is in the right side. Then do the same the other way.

---

## Worked Example: Proving a De Morgan Law

? Prove that $\overline{X \cup Y} = \overline{X} \cap \overline{Y}$ for all sets $X, Y \subseteq U$.

**Step:** First show $\overline{X \cup Y} \subseteq \overline{X} \cap \overline{Y}$. Take an arbitrary $x \in \overline{X \cup Y}$. Then $x \in U$ and $x \notin X \cup Y$.

**Step:** "$x$ is not in $X \cup Y$" means $x$ is not in $X$ and $x$ is not in $Y$. (If it were in one of them, it would be in the union.)

**Step:** So $x \in \overline{X}$ and $x \in \overline{Y}$, which means $x \in \overline{X} \cap \overline{Y}$. The first inclusion holds.

**Step:** Now show $\overline{X} \cap \overline{Y} \subseteq \overline{X \cup Y}$. Take an arbitrary $x \in \overline{X} \cap \overline{Y}$. Then $x \notin X$ and $x \notin Y$.

**Step:** An element of $X \cup Y$ is in $X$ or in $Y$, and $x$ is in neither. So $x \notin X \cup Y$, which means $x \in \overline{X \cup Y}$.

**Answer:** Both inclusions hold, so $\overline{X \cup Y} = \overline{X} \cap \overline{Y}$.

---

## Check: De Morgan's Laws

? Let $U = \{1, 2, \dots, 8\}$, $X = \{1, 2, 3, 4\}$ and $Y = \{3, 4, 5, 6\}$. What is $\overline{X \cap Y}$?

1. $\{3, 4\}$
2. $\{7, 8\}$
3. $\{1, 2, 5, 6\}$
4. $\{1, 2, 5, 6, 7, 8\}$
5. $\{5, 6, 7, 8\}$

**Correct:** 4

**Explain:** $X \cap Y = \{3, 4\}$, and its complement in $U$ is $\{1, 2, 5, 6, 7, 8\}$. De Morgan agrees: $\overline{X} = \{5, 6, 7, 8\}$ and $\overline{Y} = \{1, 2, 7, 8\}$, and their **union** is $\{1, 2, 5, 6, 7, 8\}$. Option 2 is $\overline{X} \cap \overline{Y}$, which equals $\overline{X \cup Y}$, the other law. Option 3 forgets that $7, 8 \in U$ count too.

---

## Check: The Laws of Sets

? Which equation is **not** true for all sets $X, Y, Z \subseteq U$?

1. $\overline{X \cup Y} = \overline{X} \cap \overline{Y}$
2. $X \cap (Y \cup Z) = (X \cap Y) \cup (X \cap Z)$
3. $\overline{\overline{X}} = X$
4. $\overline{X \cap Y} = \overline{X} \cap \overline{Y}$
5. $X \setminus Y = X \cap \overline{Y}$

**Correct:** 4

**Explain:** De Morgan says $\overline{X \cap Y} = \overline{X} \cup \overline{Y}$: the complement swaps $\cap$ into $\cup$. A counterexample to option 4: $U = \{1, 2\}$, $X = \{1\}$, $Y = \{2\}$. Then $X \cap Y = \emptyset$, so the left side is $U = \{1, 2\}$, but $\overline{X} \cap \overline{Y} = \{2\} \cap \{1\} = \emptyset$. The other four are laws from the cards.

---

## Cardinality

The **cardinality** of a finite set $X$, written $|X|$, is the number of elements of $X$. Count each element once:

- $|\{a, b, c\}| = 3$.
- $|\{5, 5, 6, 7, 7\}| = 3$, because repeats count once.
- $|\emptyset| = 0$. The empty set is the only set with $0$ elements.

**Elements can be sets.** In $Z = \{1, \{2, 3\}, \emptyset\}$, the elements are $1$, the set $\{2, 3\}$ and the set $\emptyset$. So $|Z| = 3$. The inner braces make one element, however many things are inside them.

A set is **finite** if its cardinality is a natural number. Otherwise it is **infinite**, and Dr. Tran writes $|X| = +\infty$. For example, $\mathbb{N}$, $\mathbb{Z}$ and $\mathbb{R}$ are infinite.

**Long lists.** For a set like $\{7, 11, 15, \dots, 199\}$ the elements go up by a fixed step, $4$. Count the steps: $(199 - 7)/4 = 48$ steps, so there are $48 + 1 = 49$ elements. Do not forget the $+1$ for the first element.

---

## Check: Cardinality

? What is $|X|$ for $X = \{\emptyset,\ \{1, 2\},\ 3,\ \{3\},\ 3\}$?

**Answer:** $4$

**Explain:** List the different elements: $\emptyset$, the set $\{1, 2\}$, the number $3$ and the set $\{3\}$. The second $3$ is a repeat, so it counts once. The number $3$ and the set $\{3\}$ are different elements. So $|X| = 4$.

---

## Check: Cardinality

? Let $X = \{5, 8, 11, \dots, 302\}$, where the elements go up by $3$. What is $|X|$?

**Answer:** $100$

**Explain:** From $5$ to $302$ is $302 - 5 = 297$, which is $297 / 3 = 99$ steps of $3$. The number of elements is one more than the number of steps: $99 + 1 = 100$.

---

## The Cartesian Product

An **ordered pair** $(x, y)$ has a first component $x$ and a second component $y$. Order matters: $(1, 2) \neq (2, 1)$. Two pairs are equal only when both components are equal.

The **Cartesian product** of sets $X$ and $Y$ is the set of all ordered pairs with first component from $X$ and second component from $Y$:

$$X \times Y = \{(x, y) : x \in X \text{ and } y \in Y\}.$$

**Example.** Let $X = \{a, b, c\}$ and $Y = \{1, 2\}$. Pair each element of $X$ with each element of $Y$:

$$X \times Y = \{(a, 1), (a, 2), (b, 1), (b, 2), (c, 1), (c, 2)\}.$$

Facts to remember:

- **Count:** $|X \times Y| = |X| \cdot |Y|$. Here $3 \cdot 2 = 6$.
- **Order matters:** $Y \times X = \{(1, a), (2, a), \dots\}$ is a different set from $X \times Y$ (unless $X = Y$ or one set is empty).
- **Empty set:** $X \times \emptyset = \emptyset$, because there is no second component to choose.
- **Squares:** $X \times X$ is also written $X^2$. So $\mathbb{R}^2 = \mathbb{R} \times \mathbb{R}$ is the plane, and $\mathbb{Z} \times \mathbb{Z}$ is the set of all points with integer coordinates.

---

## Worked Example: Building a Cartesian Product

? Let $X = \{0, 1\}$ and $Y = \{1, 2, 3\}$. List $X \times Y$, find $|X \times Y|$, and decide whether $(3, 1) \in X \times Y$.

**Step:** Take the first element of $X$, which is $0$, and pair it with each element of $Y$: $(0, 1)$, $(0, 2)$, $(0, 3)$.

**Step:** Take the next element of $X$, which is $1$, and pair it with each element of $Y$: $(1, 1)$, $(1, 2)$, $(1, 3)$.

**Step:** Collect the pairs: $X \times Y = \{(0, 1), (0, 2), (0, 3), (1, 1), (1, 2), (1, 3)\}$. That is $6$ pairs, and indeed $|X| \cdot |Y| = 2 \cdot 3 = 6$.

**Step:** For $(3, 1)$, test each component. The first component must be in $X$, but $3 \notin X$. So $(3, 1) \notin X \times Y$, even though $(1, 3)$ is in it.

**Answer:** $X \times Y$ has the $6$ pairs listed, and $(3, 1) \notin X \times Y$.

---

## Check: The Cartesian Product

? Let $A = \{-1, 1\}$ and $C = A \times \{0, 1\}$. Which statements are true?

I. $(1, 0) \in C$
II. $(0, -1) \in C$
III. $|C| = 4$

1. I only
2. II only
3. I and II only
4. II and III only
5. I and III only

**Correct:** 5

**Explain:** $C = \{(-1, 0), (-1, 1), (1, 0), (1, 1)\}$. So $(1, 0) \in C$ (I is true), and $|C| = 2 \cdot 2 = 4$ (III is true). In $(0, -1)$, the first component $0$ is not in $A$, so II is false. The pair $(-1, 0)$ is in $C$, but order matters.

---

## Check: The Cartesian Product

? Let $|X| = 4$ and $|Y| = 6$. How many elements does $X \times Y \times X$ have? (It is the set of all triples $(x, y, x')$ with $x, x' \in X$ and $y \in Y$.)

**Answer:** $96$

**Explain:** Each triple is built from three independent choices: $4$ choices for the first component, $6$ for the second and $4$ for the third. So there are $4 \cdot 6 \cdot 4 = 96$ triples. In the same way, $\mathbb{R}^3 = \mathbb{R} \times \mathbb{R} \times \mathbb{R}$ is the set of all triples of real numbers.

---

## The Power Set

The **power set** of $X$, written $\mathcal{P}(X)$ or $2^X$, is the set of **all subsets** of $X$. Its elements are sets.

**Example.** For $X = \{a, b\}$, the subsets are $\emptyset$, $\{a\}$, $\{b\}$ and $\{a, b\}$. So

$$\mathcal{P}(X) = \{\emptyset, \{a\}, \{b\}, \{a, b\}\}, \qquad |\mathcal{P}(X)| = 4.$$

Do not forget the two "extreme" subsets: $\emptyset$ is a subset of every set, and $X$ is a subset of itself.

**How to list all subsets.** Go through the elements one at a time. For each element there are two choices: put it in the subset, or leave it out. With $n$ elements that is $2 \cdot 2 \cdots 2 = 2^n$ choices in total, and each choice gives a different subset.

**Theorem.** If $|X| = n$, then $|\mathcal{P}(X)| = 2^n$.

Be careful with $\in$ and $\subseteq$ here. For $X = \{a, b\}$: $\{a\} \in \mathcal{P}(X)$, because $\{a\}$ is a subset of $X$. But $a \notin \mathcal{P}(X)$, because the elements of $\mathcal{P}(X)$ are sets, not letters.

---

## Worked Example: Listing a Power Set

? Let $X = \{1, 2, 3\}$. List $\mathcal{P}(X)$ and check its size.

**Step:** Start with the subset with no elements: $\emptyset$.

**Step:** List the subsets with one element: $\{1\}$, $\{2\}$, $\{3\}$.

**Step:** List the subsets with two elements. Leave out one element each time: $\{1, 2\}$, $\{1, 3\}$, $\{2, 3\}$.

**Step:** List the subsets with three elements: only $X = \{1, 2, 3\}$ itself.

**Step:** Count: $1 + 3 + 3 + 1 = 8$. The theorem predicts $2^3 = 8$ ✓.

**Answer:** $\mathcal{P}(X) = \{\emptyset, \{1\}, \{2\}, \{3\}, \{1, 2\}, \{1, 3\}, \{2, 3\}, \{1, 2, 3\}\}$, with $8$ elements.

---

## Check: The Power Set

? Let $X = \{p, q, r, s, t\}$. How many subsets of $X$ are there?

**Answer:** $32$

**Explain:** $|X| = 5$, so $|\mathcal{P}(X)| = 2^5 = 32$. This count includes $\emptyset$ and $X$ itself. A common slip is $2 \cdot 5 = 10$: each element doubles the count, it does not add $2$.

---

## Check: The Power Set

? Let $X = \{1, 2\}$. Which statement is true?

1. $1 \in \mathcal{P}(X)$
2. $\emptyset \notin \mathcal{P}(X)$
3. $\{1, 2\} \notin \mathcal{P}(X)$
4. $\{\{1\}, \{2\}\} \subseteq \mathcal{P}(X)$
5. $|\mathcal{P}(X)| = 3$

**Correct:** 4

**Explain:** $\mathcal{P}(X) = \{\emptyset, \{1\}, \{2\}, \{1, 2\}\}$. The set $\{\{1\}, \{2\}\}$ has two elements, $\{1\}$ and $\{2\}$, and both are elements of $\mathcal{P}(X)$. So it is a subset of $\mathcal{P}(X)$. Option 1 is false: the elements of $\mathcal{P}(X)$ are sets, and $1$ is a number. $\emptyset$ and $X = \{1, 2\}$ are both subsets of $X$, so options 2 and 3 are false. $|\mathcal{P}(X)| = 2^2 = 4$.

---

## Sets as Binary Strings

A **binary string** of length $n$ is a list of $n$ bits, each $0$ or $1$, such as $01101$. There are $2^n$ binary strings of length $n$, because each bit has $2$ choices.

Let the universal set have $n$ elements in a fixed order, $U = \{u_1, u_2, \dots, u_n\}$. A subset $X \subseteq U$ is written as the binary string $x_1 x_2 \dots x_n$ with

$$x_i = 1 \text{ if } u_i \in X, \qquad x_i = 0 \text{ if } u_i \notin X.$$

**Example.** $U = \{1, 3, 5, 7, 9\}$ in this order. The subset $X = \{3, 5\}$ is $01100$: the 2nd and 3rd elements of $U$ are in, the rest are out. Reading back, $10101$ is $\{1, 5, 9\}$.

Each subset gives exactly one string and each string gives exactly one subset. That is why $|\mathcal{P}(U)| = 2^n$: there are $2^n$ strings.

**Set operations bit by bit.** Work position by position:

| Set | Bit $i$ |
|---|---|
| $X \cup Y$ | $1$ if $x_i = 1$ **or** $y_i = 1$ (OR) |
| $X \cap Y$ | $1$ if $x_i = 1$ **and** $y_i = 1$ (AND) |
| $\overline{X}$ | flip: $1 - x_i$ |
| $X \oplus Y$ | $1$ if exactly one of $x_i, y_i$ is $1$ (XOR) |

---

## Worked Example: Union and Intersection as Bit Strings

? Let $U = \{1, 3, 5, 7, 9\}$ in this order, $X = \{1, 5, 9\}$ and $Y = \{1, 3, 9\}$. Find the binary strings of $X \cup Y$, $X \cap Y$ and $\overline{X}$.

**Step:** Write $X$ as a string. Of $1, 3, 5, 7, 9$, the elements $1, 5, 9$ are in $X$: $x = 10101$.

**Step:** Write $Y$ as a string. The elements $1, 3, 9$ are in $Y$: $y = 11001$.

**Step:** Union: put a $1$ wherever **either** string has a $1$. $10101$ OR $11001$ $= 11101$, which is $\{1, 3, 5, 9\}$.

**Step:** Intersection: put a $1$ only where **both** strings have a $1$. $10101$ AND $11001$ $= 10001$, which is $\{1, 9\}$.

**Step:** Complement: flip every bit of $x = 10101$ to get $01010$, which is $\{3, 7\}$.

**Answer:** $X \cup Y \to 11101$, $X \cap Y \to 10001$, $\overline{X} \to 01010$.

---

## Check: Sets as Binary Strings

? Let $U = \{a, b, c, d, e, f\}$ in this order. Which set has the binary string $011010$?

1. $\{b, c, e\}$
2. $\{a, d, f\}$
3. $\{b, c, d\}$
4. $\{a, b, d\}$
5. $\{c, d, f\}$

**Correct:** 1

**Explain:** The $1$s are in positions $2$, $3$ and $5$. The 2nd, 3rd and 5th elements of $U$ are $b$, $c$ and $e$. Option 2 reads the $0$s instead of the $1$s (it is the complement).

---

## Check: Sets as Binary Strings

? Two subsets of a universal set with $6$ ordered elements have the strings $x = 110100$ and $y = 011110$. What is the string of $X \oplus Y$?

1. $111110$
2. $010100$
3. $101010$
4. $001011$
5. $100010$

**Correct:** 3

**Explain:** $X \oplus Y$ has a $1$ where exactly one string has a $1$. Position by position: $(1,0) \to 1$, $(1,1) \to 0$, $(0,1) \to 1$, $(1,1) \to 0$, $(0,1) \to 1$, $(0,0) \to 0$. So $101010$. Option 1 is the union (OR), and option 2 is the intersection (AND).

---

## Exam Warm-up

The next checks come from Dr. Tran's exercise sheet "Relations". They are the set-theory questions on that sheet. Two tips:

1. A set described in words: **list** it first, then count or combine.
2. For binary strings, write the universal set in order and number its positions before you start.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Relations" #1.** Let $\mathbb{Z}$ be the set of all integers. Which description of $\mathbb{Z} \times \mathbb{Z}$ is correct?

1. The set of all integers that are products $m \cdot n$ of two integers.
2. The set of all ordered pairs $(m, n)$ of integers.
3. The set of all sets $\{m, n\}$ of two integers.
4. The set of all integers, since $\mathbb{Z} \times \mathbb{Z} = \mathbb{Z}$.
5. The set of all ordered pairs $(m, n)$ of integers with $m \leq n$.

**Correct:** 2

**Explain:** By definition, $\mathbb{Z} \times \mathbb{Z} = \{(m, n) : m \in \mathbb{Z},\ n \in \mathbb{Z}\}$: all ordered pairs of integers, the integer points of the plane. The "$\times$" is not multiplication of numbers (option 1). The elements are ordered pairs, so $(1, 2)$ and $(2, 1)$ are different elements, unlike the set $\{1, 2\}$ in option 3. There is no condition like $m \leq n$.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Relations" #9(a).** Let $A$ be the set of all positive integers that are divisible by $2$ and do not exceed $30$. Find $|A|$.

**Answer:** $15$

**Explain:** $A = \{2, 4, 6, \dots, 30\}$. From $2$ to $30$ in steps of $2$ is $(30 - 2)/2 = 14$ steps, so there are $14 + 1 = 15$ elements. Another way: $A = \{2k : k = 1, 2, \dots, 15\}$.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Relations" #9(b).** Let $B$ be the set of all positive integers divisible by $6$ and not exceeding $30$, and let $C$ be the set of all positive integers divisible by $8$ and not exceeding $30$. What are $B \cup C$ and $B \cap C$?

1. $B \cup C = \{6, 8, 12, 16, 18, 24, 30\}$ and $B \cap C = \{24\}$
2. $B \cup C = \{6, 8, 12, 16, 18, 30\}$ and $B \cap C = \emptyset$
3. $B \cup C = \{6, 8, 12, 16, 18, 24, 30\}$ and $B \cap C = \{48\}$
4. $B \cup C = \{6, 12, 18, 24, 30\}$ and $B \cap C = \{8, 16, 24\}$
5. $B \cup C = \{6, 8, 12, 16, 18, 24, 24, 30\}$ and $B \cap C = \{24\}$

**Correct:** 1

**Explain:** $B = \{6, 12, 18, 24, 30\}$ and $C = \{8, 16, 24\}$. The union collects all of them, writing $24$ once: $\{6, 8, 12, 16, 18, 24, 30\}$. The only common element is $24$ (the only multiple of $24$ up to $30$). $48$ is a common multiple, but it exceeds $30$. Option 5 lists $24$ twice; that is the same set as option 1, but a set is written without repeats.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Relations" #9(b).** Use $A = \{2, 4, 6, \dots, 30\}$ from #9(a) as the universal set, in increasing order. Let $B$ be the positive integers divisible by $6$ and not exceeding $30$. What is the binary string of $\overline{B}$?

1. $001001001001001$
2. $110110110110110$
3. $101101101101101$
4. $000001000001000$
5. $11011011011011$

**Correct:** 2

**Explain:** $A$ has $15$ elements, so every string has $15$ bits. Position $i$ stands for the number $2i$. The elements of $B$ are $6, 12, 18, 24, 30$, at positions $3, 6, 9, 12, 15$. So $B$ is $001001001001001$ (option 1). The complement flips every bit: $110110110110110$. Option 5 has only $14$ bits.

---

## Check: Exam Warm-up

? **From Algebra Exercise Sheet "Relations" #2.** Let $|A| = m$ and $|B| = n$. A relation from $A$ to $B$ is any subset of $A \times B$. How many relations from $A$ to $B$ are there? (Type an expression in $m$ and $n$.)

**Answer:** $2^{mn}$

**Explain:** The relations from $A$ to $B$ are exactly the subsets of $A \times B$, so they are the elements of $\mathcal{P}(A \times B)$. First, $|A \times B| = |A| \cdot |B| = mn$. A set with $mn$ elements has $2^{mn}$ subsets. So there are $2^{mn}$ relations. For example, with $m = 2$ and $n = 3$ there are $2^6 = 64$.

---

## Check: Exam Warm-up

? **Adapted from Algebra Exercise Sheet "Relations" #12.** Let $A = \{1, 2\}$ and let $2^A$ be its power set. How many elements does $2^A \times 2^A$ have?

**Answer:** $16$

**Explain:** $2^A = \mathcal{P}(A) = \{\emptyset, \{1\}, \{2\}, \{1, 2\}\}$ has $2^2 = 4$ elements. A Cartesian product multiplies the sizes: $|2^A \times 2^A| = 4 \cdot 4 = 16$. (Exercise #12 then looks at the pairs $(B, C)$ in this product with $B \subseteq C$. That part belongs to relations, which this series does not cover.)

---

## Wrap-Up

Your cheat sheet for this lesson:

- **Complement:** $\overline{X} = \{x \in U : x \notin X\}$. It depends on $U$. $\overline{\overline{X}} = X$.
- **Difference:** $X \setminus Y$ = in $X$, not in $Y$. Order matters. $X \setminus Y = X \cap \overline{Y}$.
- **Symmetric difference:** $X \oplus Y = (X \setminus Y) \cup (Y \setminus X) = (X \cup Y) \setminus (X \cap Y)$: in exactly one set.
- **De Morgan:** $\overline{X \cup Y} = \overline{X} \cap \overline{Y}$ and $\overline{X \cap Y} = \overline{X} \cup \overline{Y}$.
- **Distributive:** $X \cup (Y \cap Z) = (X \cup Y) \cap (X \cup Z)$ and $X \cap (Y \cup Z) = (X \cap Y) \cup (X \cap Z)$.
- **Equal sets:** prove two inclusions with an arbitrary element.
- **Cardinality:** $|X|$ = number of different elements. A set inside braces is one element. A list from $a$ to $b$ in steps of $d$ has $(b - a)/d + 1$ elements.
- **Cartesian product:** $X \times Y = \{(x, y) : x \in X, y \in Y\}$, $|X \times Y| = |X| \cdot |Y|$. Order matters in pairs.
- **Power set:** $\mathcal{P}(X) = 2^X$ = all subsets, including $\emptyset$ and $X$. $|\mathcal{P}(X)| = 2^{|X|}$.
- **Binary strings:** bit $i$ is $1$ when $u_i \in X$. $\cup$ = OR, $\cap$ = AND, complement = flip, $\oplus$ = XOR.

This completes the set theory of the course. For linear algebra, go on with **Vector Spaces, Part 1**, or with the series **Determinants**.

---

## Check: Final

? Let $U = \{1, 2, 3, 4, 5, 6\}$, $X = \{1, 2, 3\}$ and $Y = \{2, 4\}$. How many elements does $\mathcal{P}(\overline{X \cup Y})$ have?

**Answer:** $4$

**Explain:** First $X \cup Y = \{1, 2, 3, 4\}$. Its complement in $U$ is $\{5, 6\}$, with $2$ elements. (De Morgan gives the same: $\overline{X} \cap \overline{Y} = \{4, 5, 6\} \cap \{1, 3, 5, 6\} = \{5, 6\}$.) A set with $2$ elements has $2^2 = 4$ subsets: $\emptyset$, $\{5\}$, $\{6\}$, $\{5, 6\}$.
