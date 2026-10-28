---
topic: product-notation
title: Product notation
order: 414
kps:
  - key: product-notation
    title: "Product notation ∏: evaluating, writing and simplifying products over an index"
    prerequisites: []
---

# Lesson: full
:: id=product-notation-lesson minutes=15 title="Product notation"

## Sigma for sums, pi for products
:: role=tutorial kp=product-notation

You already know sigma notation. The symbol $\sum$ adds up the terms of a sequence, so
$$\sum_{i=1}^{3} (4i + 1) = 5 + 9 + 13 = 27.$$

Product notation works the same way, but it **multiplies**. It uses the capital Greek letter pi, $\prod$:
$$\prod_{i=1}^{3} (4i + 1) = 5 \cdot 9 \cdot 13 = 585.$$

The expression has three parts:

- the **index** $i$ is a counter that runs through whole numbers;
- the numbers under and over the symbol give the **first** and **last** value of the index, both included;
- the **general term** on the right, here $4i + 1$, is the factor we write for each value of the index.

To expand a product, substitute each value of the index into the general term, in order, and put a multiplication sign between the results.

In statistics we will meet products when we write down the chance of seeing a whole sample of independent observations: one factor for each observation.

---

:: role=check kp=product-notation id=product-notation-lesson-check-0
? Evaluate $\displaystyle\prod_{i=1}^{4} (i + 1)$.

**Answer:** 120

**Solution:**
**Step:** The product runs over $i = 1, 2, 3, 4$, and the general term is $i + 1$. Substituting each value gives the factors $2$, $3$, $4$ and $5$.
**Step:** Multiply them: $2 \cdot 3 \cdot 4 \cdot 5 = 6 \cdot 20 = 120$.

---

## Example: evaluating a product
:: role=example kp=product-notation id=product-notation-sec1

Evaluate $\displaystyle\prod_{k=1}^{4} \dfrac{k + 1}{2k + 1}$.

**Step 1: read the notation.** The index is $k$, it runs from $1$ to $4$, and the general term is the fraction $\dfrac{k+1}{2k+1}$. So there are four factors, one for each value of $k$.

**Step 2: substitute each value of the index.** We replace $k$ by $1, 2, 3, 4$ in turn and multiply:
$$\prod_{k=1}^{4} \frac{k+1}{2k+1} = \frac{2}{3} \cdot \frac{3}{5} \cdot \frac{4}{7} \cdot \frac{5}{9}.$$

**Step 3: look for cancellation before multiplying.** The numerator of the first fraction is $2$ and its denominator is $3$. The numerator of the second fraction is $3$, so a $3$ cancels. The $5$ in the last numerator cancels the $5$ in the second denominator. After cancelling, we multiply what is left:
$$\frac{2}{\cancel{3}} \cdot \frac{\cancel{3}}{\cancel{5}} \cdot \frac{4}{7} \cdot \frac{\cancel{5}}{9} = \frac{2 \cdot 4}{7 \cdot 9} = \frac{8}{63}.$$

**Step 4: sanity check.** The four factors are about $0.67$, $0.6$, $0.57$ and $0.56$, all below $1$, so the product must be small. Four numbers near $0.6$ multiply to about $0.6^4 \approx 0.13$, and $\dfrac{8}{63} \approx 0.127$. This matches.

---

:: role=check kp=product-notation id=product-notation-lesson-check-1
? Evaluate $\displaystyle\prod_{i=1}^{4} (3i - 2)$.

**Answer:** 280

**Solution:**
**Step:** The general term is $3i - 2$. For $i = 1, 2, 3, 4$ it gives $1$, $4$, $7$ and $10$.
**Step:** Multiply: $1 \cdot 4 \cdot 7 \cdot 10 = 28 \cdot 10 = 280$.

---

:: role=check kp=product-notation id=product-notation-lesson-check-1b
? Evaluate $\displaystyle\prod_{k=1}^{3} \dfrac{k + 2}{k}$.

**Answer:** 10

**Solution:**
**Step:** Substitute $k = 1, 2, 3$ into $\dfrac{k+2}{k}$ to get $\dfrac{3}{1} \cdot \dfrac{4}{2} \cdot \dfrac{5}{3}$.
**Step:** The $3$ in the first numerator cancels the $3$ in the last denominator, leaving $\dfrac{4 \cdot 5}{1 \cdot 2} = \dfrac{20}{2} = 10$.

---

## From a list of factors to product notation
:: role=tutorial kp=product-notation

Often we go the other way: we are given a list of factors and want to compress it. Three questions find the notation:

1. **What is the pattern in the factors?** Find a rule in the index that produces every factor. That rule is the general term.
2. **Where does it start and end?** Choose the index so that the first factor comes from the first value and the last factor from the last value.
3. **Does the general term reproduce every factor, including the last one?** Substitute the first and last index values back in to check.

The choice of index is not unique. $2 \cdot 3 \cdot 4 \cdot 5$ can be written $\displaystyle\prod_{i=2}^{5} i$ or $\displaystyle\prod_{i=1}^{4} (i+1)$. Both are correct, as long as the general term and the limits agree with each other.

---

## Example: writing a product in product notation
:: role=example kp=product-notation id=product-notation-sec2

Write $(5 + 2^2)(5 + 3^2)(5 + 4^2) \cdots (5 + 10^2)$ using product notation.

**Step 1: find the pattern.** In every factor the number $5$ is added to the square of a whole number. The squared number is $2, 3, 4, \dots, 10$. So if the index is $i$, the general term is $5 + i^2$.

**Step 2: choose the limits.** The first factor uses $i = 2$ and the last uses $i = 10$. So the index runs from $2$ to $10$.

**Step 3: write it.**
$$(5 + 2^2)(5 + 3^2)\cdots(5 + 10^2) = \prod_{i=2}^{10} (5 + i^2).$$

**Step 4: check.** Putting $i = 2$ in $5 + i^2$ gives $5 + 2^2$, the first factor. Putting $i = 10$ gives $5 + 10^2$, the last. The general term does not contain the number $10$ by itself, because the last value belongs in the upper limit, not in the term.

---

:: role=check kp=product-notation id=product-notation-lesson-check-2
? Write the product $7 \cdot 10 \cdot 13 \cdots 31$ in product notation with the index $k$ starting at $1$. Fill in the upper limit and the general term.

**Template:** $7 \cdot 10 \cdot 13 \cdots 31 = \displaystyle\prod_{k=1}^{\blank{9}} \left(\blank{3k+4}\right)$

**Solution:**
**Step:** The factors go up by $3$ each time, so the general term has the form $3k + c$. Since $k = 1$ must give $7$, we need $3 + c = 7$, so $c = 4$ and the term is $3k + 4$.
**Step:** The last factor is $31$. Solving $3k + 4 = 31$ gives $k = 9$, so the upper limit is $9$.

---

:: role=check kp=product-notation id=product-notation-lesson-check-2b
? $\displaystyle\prod_{j=4}^{n} (2j - 3)$ equals which product?

1. $5 \cdot 7 \cdot 9 \cdots (2n - 3)$
2. $4 \cdot 5 \cdot 6 \cdots n$
3. $1 \cdot 3 \cdot 5 \cdots (2n - 3)$
4. $5 \cdot 7 \cdot 9 \cdots (2n + 3)$
5. $8 \cdot 10 \cdot 12 \cdots 2n$

**Correct:** 1

**Solution:**
**Step:** Expand by substituting the first values of the index. At $j = 4$ the term is $2(4) - 3 = 5$, and at $j = 5$ it is $2(5) - 3 = 7$, so the list starts $5 \cdot 7 \cdot 9 \cdots$.
**Step:** The index stops at $j = n$, so the last factor is $2n - 3$. The product is $5 \cdot 7 \cdot 9 \cdots (2n - 3)$, option 1.

---

## Products that collapse
:: role=tutorial kp=product-notation

When the upper limit is a letter such as $m$, we cannot multiply out numbers. Instead we write the first few factors and the last few, and look at what cancels. This works when the general term is a fraction, because the numerators of later factors often equal the denominators of earlier ones. Such a product is called **telescoping**, like a telescope that folds into itself.

The method:

1. Write the first three or four factors, then $\cdots$, then the last two or three factors.
2. Cross out every number or expression that appears both as a numerator and as a denominator.
3. Multiply the few factors that are left over.

To be safe, test your answer with a small value of the upper limit, where you can multiply everything out.

---

## Example: simplifying a product
:: role=example kp=product-notation id=product-notation-sec3

Express $\displaystyle\prod_{k=2}^{m} \dfrac{k + 3}{k + 1}$ as a function of $m$ only.

**Step 1: write the first and last factors.** The first value is $k = 2$ and the last is $k = m$, so
$$\prod_{k=2}^{m} \frac{k+3}{k+1} = \frac{5}{3} \cdot \frac{6}{4} \cdot \frac{7}{5} \cdot \frac{8}{6} \cdots \frac{m+2}{m} \cdot \frac{m+3}{m+1}.$$

**Step 2: see what cancels.** The numerators are $5, 6, 7, 8, \dots, m+3$. The denominators are $3, 4, 5, 6, \dots, m+1$. Every number from $5$ up to $m + 1$ appears in both lists, so those cancel. The numerators $m + 2$ and $m + 3$ and the denominators $3$ and $4$ have no partner.

**Step 3: multiply what is left.**
$$\prod_{k=2}^{m} \frac{k+3}{k+1} = \frac{(m+2)(m+3)}{3 \cdot 4} = \frac{(m+2)(m+3)}{12}.$$

**Step 4: test a small case.** For $m = 2$ the product has one factor, $\dfrac{5}{3}$. The formula gives $\dfrac{4 \cdot 5}{12} = \dfrac{5}{3}$. They agree.

---

:: role=check kp=product-notation id=product-notation-lesson-check-3
? Express $\displaystyle\prod_{k=1}^{n} \dfrac{k + 2}{k}$ as a function of $n$ only.

**Answer:** \frac{(n+1)(n+2)}{2}

**Solution:**
**Step:** Write the factors: $\dfrac{3}{1} \cdot \dfrac{4}{2} \cdot \dfrac{5}{3} \cdots \dfrac{n+1}{n-1} \cdot \dfrac{n+2}{n}$. The numerators are $3, 4, \dots, n+2$ and the denominators are $1, 2, \dots, n$.
**Step:** The numbers $3$ to $n$ cancel. The leftovers are the numerators $n + 1$, $n + 2$ and the denominators $1$, $2$, so the product is $\dfrac{(n+1)(n+2)}{2}$. Check with $n = 1$: the product is $3$, and the formula gives $\dfrac{2 \cdot 3}{2} = 3$.

---

:: role=check kp=product-notation id=product-notation-lesson-check-3b
? Express $\displaystyle\prod_{k=2}^{n} \dfrac{k - 1}{k + 1}$ as a function of $n$ only.

**Answer:** \frac{2}{n(n+1)}

**Solution:**
**Step:** The factors are $\dfrac{1}{3} \cdot \dfrac{2}{4} \cdot \dfrac{3}{5} \cdots \dfrac{n-2}{n} \cdot \dfrac{n-1}{n+1}$. The numerators are $1, 2, \dots, n-1$ and the denominators are $3, 4, \dots, n+1$.
**Step:** The numbers $3$ to $n - 1$ cancel. What remains is $1 \cdot 2$ on top and $n(n+1)$ on the bottom, so the product is $\dfrac{2}{n(n+1)}$. Check with $n = 3$: $\dfrac13 \cdot \dfrac24 = \dfrac16$, and the formula gives $\dfrac{2}{12} = \dfrac16$.

---

# Lesson: recap
:: id=product-notation-recap minutes=3 title="Product notation: recap"

## Product notation
:: role=tutorial kp=product-notation

$$\prod_{i=a}^{b} f(i) = f(a) \cdot f(a+1) \cdots f(b).$$

The index runs from $a$ to $b$ inclusive, and the general term $f(i)$ gives one factor per value. To **evaluate**, substitute each index value and multiply, cancelling fractions first. To **write** a list of factors, find the rule for the factors and choose limits that give the first and last one. To **simplify** a product with a letter as upper limit, write the first and last few factors, cancel what appears in both a numerator and a denominator, and test with a small case.

**Example.** $\displaystyle\prod_{k=1}^{m} \frac{k}{k+2} = \frac{1}{3} \cdot \frac{2}{4} \cdot \frac{3}{5} \cdots \frac{m}{m+2} = \frac{1 \cdot 2}{(m+1)(m+2)} = \frac{2}{(m+1)(m+2)}$.
