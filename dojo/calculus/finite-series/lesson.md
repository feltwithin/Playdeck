---
topic: finite-series
title: Finite Series and Sigma Notation
order: 20
kps:
  - key: sigma-notation
    title: Writing arithmetic and geometric series in sigma notation
    prerequisites: []
  - key: arithmetic-series-sum
    title: Sum of an arithmetic series
    prerequisites: [sigma-notation]
  - key: geometric-series-finite-sum
    title: Sum of a finite geometric series
    prerequisites: [sigma-notation]
  - key: finite-series-rules
    title: Constant-multiple, sum and constant-term rules for finite sums
    prerequisites: [sigma-notation]
---

# Lesson: full
:: id=finite-series-lesson minutes=40 title="Finite series and sigma notation"

## Sequences, series and sigma notation
:: role=tutorial

A **sequence** is a list of numbers separated by commas. A **series** is what you get when you *add* the numbers in the list. So $4, 7, 10, 13$ is a sequence, and $4 + 7 + 10 + 13$ is a series. Keep the two words apart, because every question in this lesson is about a sum.

When the terms follow a rule, we squeeze the whole sum into one symbol, the capital Greek letter sigma:

$$\sum_{n=1}^{N} a_n = a_1 + a_2 + \cdots + a_N.$$

The letter $n$ is the **index**. It starts at the **lower limit** (here $1$), goes up by one each time, and stops at the **upper limit** (here $N$). The expression $a_n$ after the sigma is the **general term**: the recipe that gives the term for any index. Because the index runs through every whole number from the lower limit to the upper limit, the number of terms is

$$\text{upper limit} - \text{lower limit} + 1.$$

Writing a given list of terms in sigma notation always takes the same three decisions: find the pattern that gives the general term, choose where the index starts, and decide where it stops. We start with the two patterns that matter in this course, arithmetic and geometric.

---

## Writing an arithmetic series in sigma notation
:: role=tutorial

In an **arithmetic** series each term is the one before it plus a fixed number $d$, the **common difference**. You find it by subtracting any term from the next one: $d = a_2 - a_1$. Starting from the first term $a_1$, taking $n - 1$ steps of size $d$ lands on term $n$:

$$a_n = a_1 + (n-1)\,d.$$

To turn a list into sigma notation, follow this routine:

1. Read the first term $a_1$ and find $d = a_2 - a_1$.
2. Put them into $a_n = a_1 + (n-1)d$ and simplify, so that $n$ appears once.
3. Count the terms to get the upper limit $N$. If the list ends with a dots-and-last-term form, solve $a_n = (\text{last term})$ for $n$.
4. Write $\sum_{n=1}^{N} a_n$ and test it: $n = 1$ must give the first term and $n = N$ the last.

When you are told two terms that are not next to each other, say $a_p$ and $a_q$, then going from term $p$ to term $q$ adds $d$ exactly $q - p$ times. So $d = \dfrac{a_q - a_p}{q - p}$, and then the first term follows from $a_1 = a_p - (p-1)d$.

---

## Example: all the terms are listed
:: role=example kp=sigma-notation

Write $12 + 17 + 22 + 27 + 32 + 37$ in sigma notation.

The terms rise by the same amount each time, so the series is arithmetic. The first term is $a_1 = 12$, and the common difference comes from the first two terms:

$$d = a_2 - a_1 = 17 - 12 = 5.$$

Now build the general term from $a_n = a_1 + (n-1)d$ and expand the bracket so that $n$ appears only once:

$$a_n = 12 + (n-1)(5) = 12 + 5n - 5 = 5n + 7.$$

Six terms are listed, so the index runs from $1$ to $6$:

$$12 + 17 + 22 + 27 + 32 + 37 = \sum_{n=1}^{6} (5n + 7).$$

Check the ends. At $n = 1$ we get $5 + 7 = 12$, the first term, and at $n = 6$ we get $30 + 7 = 37$, the last. The recipe works.

---

:: role=check kp=sigma-notation id=sigma-notation-lesson-check-1
? The series

$-3 - 7 - 11 - 15 - 19$

is written $\displaystyle\sum_{n=1}^{5} a_n$. Give the general term $a_n$ as an expression in $n$.

**Answer:** -4n+1

**Solution:**
**Step:** The first term is $a_1 = -3$ and the difference is $d = -7 - (-3) = -4$, so the terms go down by $4$ each time. Then $a_n = -3 + (n-1)(-4) = -3 - 4n + 4 = -4n + 1$. Check: $n = 1$ gives $-3$ and $n = 5$ gives $-19$, the two ends of the list.

---

:: role=check kp=sigma-notation id=sigma-notation-lesson-check-1b
? The series

$20 + 26 + 32 + 38 + 44 + 50 + 56$

is written $\displaystyle\sum_{n=1}^{7} a_n$. Give the general term $a_n$ as an expression in $n$.

**Answer:** 6n+14

**Solution:**
**Step:** The first term is $a_1 = 20$ and $d = 26 - 20 = 6$. Then $a_n = 20 + (n-1)(6) = 20 + 6n - 6 = 6n + 14$. Check: $n = 1$ gives $20$ and $n = 7$ gives $42 + 14 = 56$, the last term shown.

---

## Example: the middle of the list is hidden
:: role=example kp=sigma-notation

Write $30 + 24 + 18 + \cdots - 36 - 42$ in sigma notation.

Only the beginning and the end are shown, so we first find the pattern from the visible start. The first term is $a_1 = 30$ and the difference is $d = 24 - 30 = -6$. The general term is

$$a_n = 30 + (n-1)(-6) = 30 - 6n + 6 = 36 - 6n.$$

We do not know how many terms there are, but we do know the last term is $-42$. The last term is the one whose index is the upper limit $N$, so set the general term equal to $-42$ and solve:

$$36 - 6N = -42 \quad\Longrightarrow\quad -6N = -78 \quad\Longrightarrow\quad N = 13.$$

So there are $13$ terms and

$$30 + 24 + 18 + \cdots - 36 - 42 = \sum_{n=1}^{13} (36 - 6n).$$

A quick check of the second-to-last term: $n = 12$ gives $36 - 72 = -36$, which is exactly the $-36$ printed just before $-42$.

---

:: role=check kp=sigma-notation id=sigma-notation-lesson-check-2
? The series

$7 + 10 + 13 + \cdots + 100$

is written $\displaystyle\sum_{n=1}^{N} (3n + 4)$. Find $N$.

**Answer:** 32

**Solution:**
**Step:** The last term is the term with index $N$, so set the general term equal to it: $3N + 4 = 100$. Subtract $4$ to get $3N = 96$, so $N = 32$. Check: $3(1) + 4 = 7$ is the first term, as the list says.

---

:: role=check kp=sigma-notation id=sigma-notation-lesson-check-2b
? The series

$-8 - 3 + 2 + \cdots + 52$

is written $\displaystyle\sum_{n=1}^{N} (5n - 13)$. Find $N$.

**Answer:** 13

**Solution:**
**Step:** Set the general term equal to the last term: $5N - 13 = 52$. Add $13$ to get $5N = 65$, so $N = 13$. Check: $n = 1$ gives $5 - 13 = -8$, the first term shown.

---

## Example: two terms are given
:: role=example kp=sigma-notation

An arithmetic series has $a_4 = 19$ and $a_9 = 44$. Write the sum of its first $8$ terms in sigma notation.

We are not told the first term or the difference, but two terms pin them down. Going from term $4$ to term $9$ is five steps, and together they add $44 - 19 = 25$, so one step is

$$d = \frac{a_9 - a_4}{9 - 4} = \frac{25}{5} = 5.$$

Next find the first term. Term $4$ is three steps after term $1$, so $a_4 = a_1 + 3d$:

$$19 = a_1 + 3(5) \quad\Longrightarrow\quad a_1 = 4.$$

The general term is $a_n = 4 + (n-1)(5) = 5n - 1$, and we want the first $8$ terms:

$$\sum_{n=1}^{8} (5n - 1).$$

Check with the two given terms: $n = 4$ gives $20 - 1 = 19$ and $n = 9$ gives $45 - 1 = 44$.

---

:: role=check kp=sigma-notation id=sigma-notation-lesson-check-3
? An arithmetic series has $a_3 = 2$ and $a_7 = -6$. Its first $9$ terms are written $\displaystyle\sum_{n=1}^{9} a_n$. Give the general term $a_n$ as an expression in $n$.

**Answer:** 8-2n

**Solution:**
**Step:** Four steps take us from term $3$ to term $7$ and the value drops by $8$, so $d = \frac{-6 - 2}{7 - 3} = -2$. Then $a_3 = a_1 + 2d$ gives $2 = a_1 - 4$, so $a_1 = 6$, and $a_n = 6 + (n-1)(-2) = 8 - 2n$. Check: $n = 3$ gives $2$ and $n = 7$ gives $-6$.

---

:: role=check kp=sigma-notation id=sigma-notation-lesson-check-3b
? An arithmetic series has $a_2 = 11$ and $a_6 = 27$. Its first $7$ terms are written $\displaystyle\sum_{n=1}^{7} a_n$. Give the general term $a_n$ as an expression in $n$.

**Answer:** 4n+3

**Solution:**
**Step:** From term $2$ to term $6$ is four steps adding $16$, so $d = \frac{27 - 11}{6 - 2} = 4$. Then $a_2 = a_1 + d$ gives $11 = a_1 + 4$, so $a_1 = 7$, and $a_n = 7 + (n-1)(4) = 4n + 3$. Check: $n = 2$ gives $11$ and $n = 6$ gives $27$.

---

## Writing a geometric series in sigma notation
:: role=tutorial

In a **geometric** series each term is the one before it *multiplied* by a fixed number $r$, the **common ratio**. You find it by dividing a term by the one before it: $r = \dfrac{a_2}{a_1}$. Taking $n - 1$ multiplications by $r$ from the first term gives

$$a_n = a_1\, r^{\,n-1}, \qquad\text{so}\qquad a_1 + a_1 r + \cdots + a_1 r^{\,N-1} = \sum_{n=1}^{N} a_1\, r^{\,n-1}.$$

The routine mirrors the arithmetic one: read $a_1$, compute $r = a_2/a_1$, write $a_1 r^{\,n-1}$, and find $N$. If the list ends with a last term, solve $a_1 r^{N-1} = (\text{last term})$ by writing both sides as powers of $r$ and comparing exponents.

Sometimes a series is wanted with the exponent on $n$ alone. Since $r^{\,n-1} = r^{-1}\, r^{\,n}$,

$$a_1\, r^{\,n-1} = \frac{a_1}{r}\; r^{\,n},$$

so the same series is $\sum c\, r^{\,n}$ with $c = a_1 / r$. A negative ratio simply puts a minus sign inside the power, and the signs of the terms alternate.

---

## Example: a basic geometric series
:: role=example kp=sigma-notation

Write $5 + 15 + 45 + 135 + 405$ in sigma notation.

Each term is three times the one before it, which marks the series as geometric. The first term is $a_1 = 5$, and the ratio is

$$r = \frac{a_2}{a_1} = \frac{15}{5} = 3.$$

There are five terms, so the general term is $a_n = 5 \cdot 3^{\,n-1}$ and the index runs from $1$ to $5$:

$$5 + 15 + 45 + 135 + 405 = \sum_{n=1}^{5} 5 \cdot 3^{\,n-1}.$$

Check: $n = 1$ gives $5 \cdot 3^0 = 5$, and $n = 5$ gives $5 \cdot 3^4 = 405$.

---

:: role=check kp=sigma-notation id=sigma-notation-lesson-check-4
? The series

$2 + 8 + 32 + 128 + 512 + 2048$

is written $\displaystyle\sum_{n=1}^{6} a_n$. Give the general term $a_n$ as an expression in $n$.

**Answer:** 2\cdot4^{n-1}

**Solution:**
**Step:** The first term is $a_1 = 2$ and the ratio is $r = \frac{8}{2} = 4$, so the general term is $a_n = 2 \cdot 4^{\,n-1}$. Check: $n = 6$ gives $2 \cdot 4^5 = 2048$, the last term shown.

---

:: role=check kp=sigma-notation id=sigma-notation-lesson-check-4b
? The series

$81 + 27 + 9 + 3 + 1$

is written $\displaystyle\sum_{n=1}^{5} a_n$. Give the general term $a_n$ as an expression in $n$.

**Answer:** 81\left(\frac13\right)^{n-1}

**Solution:**
**Step:** The first term is $a_1 = 81$ and the ratio is $r = \frac{27}{81} = \frac13$, so the general term is $a_n = 81\left(\frac13\right)^{n-1}$. Check: $n = 5$ gives $81 \cdot \frac{1}{81} = 1$, the last term.

---

## Example: putting the exponent on n alone
:: role=example kp=sigma-notation

Write $6 + 12 + 24 + 48 + 96$ in the form $\displaystyle\sum_{n=1}^{5} c \cdot r^{\,n}$.

The ratio is $r = \dfrac{12}{6} = 2$ and the first term is $a_1 = 6$, so the series is $\sum 6 \cdot 2^{\,n-1}$. To move the exponent from $n-1$ to $n$ we split off one factor of $2$ using the exponent rule $2^{\,n-1} = 2^{-1} \cdot 2^{\,n}$:

$$6 \cdot 2^{\,n-1} = 6 \cdot \frac12 \cdot 2^{\,n} = 3 \cdot 2^{\,n}.$$

This is the shortcut $c = a_1/r = 6/2 = 3$. So

$$6 + 12 + 24 + 48 + 96 = \sum_{n=1}^{5} 3 \cdot 2^{\,n}.$$

Check: $n = 1$ gives $3 \cdot 2 = 6$ and $n = 2$ gives $3 \cdot 4 = 12$.

---

:: role=check kp=sigma-notation id=sigma-notation-lesson-check-5
? The series

$10 + 20 + 40 + 80 + 160 + 320$

is written $\displaystyle\sum_{n=1}^{6} c \cdot 2^{\,n}$. Find $c$.

**Answer:** 5

**Solution:**
**Step:** The first term is $a_1 = 10$ and the ratio is $2$, so $c = \frac{a_1}{r} = \frac{10}{2} = 5$. Check: $n = 1$ gives $5 \cdot 2 = 10$, the first term, and $n = 2$ gives $5 \cdot 4 = 20$.

---

:: role=check kp=sigma-notation id=sigma-notation-lesson-check-5b
? The series

$4 + 12 + 36 + 108 + 324 + 972$

is written $\displaystyle\sum_{n=1}^{6} c \cdot 3^{\,n}$. Find $c$.

**Answer:** \frac43

**Solution:**
**Step:** The first term is $a_1 = 4$ and the ratio is $3$, so $c = \frac{a_1}{r} = \frac43$. Check: $n = 1$ gives $\frac43 \cdot 3 = 4$, the first term, and $n = 2$ gives $\frac43 \cdot 9 = 12$.

---

## Example: a negative ratio
:: role=example kp=sigma-notation

Write $2 - 10 + 50 - 250 + 1250$ in sigma notation.

The signs alternate, which is the sign that the ratio is negative. Divide the second term by the first:

$$r = \frac{a_2}{a_1} = \frac{-10}{2} = -5.$$

With $a_1 = 2$ and five terms, the general term is $a_n = 2\,(-5)^{\,n-1}$, so

$$2 - 10 + 50 - 250 + 1250 = \sum_{n=1}^{5} 2\,(-5)^{\,n-1}.$$

The brackets around $-5$ matter, because $(-5)^{\,n-1}$ is what flips the sign each step. Check $n = 2$: $2 \cdot (-5)^1 = -10$, and $n = 3$: $2 \cdot 25 = 50$.

If the exponent is wanted on $n$ alone, the constant is $c = \dfrac{a_1}{r} = \dfrac{2}{-5} = -\dfrac25$, so the same series is $\displaystyle\sum_{n=1}^{5} \left(-\dfrac25\right)(-5)^{\,n}$. Check $n = 1$: $-\frac25 \cdot (-5) = 2$, the first term.

---

:: role=check kp=sigma-notation id=sigma-notation-lesson-check-6
? The series

$7 - 14 + 28 - 56 + 112$

is written $\displaystyle\sum_{n=1}^{5} c\,(-2)^{n}$. Find $c$.

**Answer:** -\frac72

**Solution:**
**Step:** The first term is $a_1 = 7$ and the ratio is $r = \frac{-14}{7} = -2$, so $c = \frac{a_1}{r} = \frac{7}{-2} = -\frac72$. Check: $n = 1$ gives $-\frac72 \cdot (-2) = 7$ and $n = 2$ gives $-\frac72 \cdot 4 = -14$, matching the alternating signs.

---

:: role=check kp=sigma-notation id=sigma-notation-lesson-check-6b
? The series

$1 - \dfrac13 + \dfrac19 - \dfrac1{27}$

is written $\displaystyle\sum_{n=1}^{4} c \left(-\dfrac13\right)^{n}$. Find $c$.

**Answer:** -3

**Solution:**
**Step:** The first term is $a_1 = 1$ and the ratio is $r = -\frac13$, so $c = \frac{a_1}{r} = \frac{1}{-1/3} = -3$. Check: $n = 1$ gives $-3 \cdot \left(-\frac13\right) = 1$, and $n = 2$ gives $-3 \cdot \frac19 = -\frac13$.

---

## Example: finding how many terms there are
:: role=example kp=sigma-notation

Write $2 + 6 + 18 + \cdots + 1458$ in sigma notation.

The first term is $a_1 = 2$ and the ratio is $r = \dfrac{6}{2} = 3$. The list ends at $1458$ without saying how many terms there are, so use the last term to find the upper limit. The last term is the term with index $N$, so

$$2 \cdot 3^{\,N-1} = 1458 \quad\Longrightarrow\quad 3^{\,N-1} = 729.$$

Now write $729$ as a power of $3$: $3 \cdot 3 \cdot 3 \cdot 3 \cdot 3 \cdot 3 = 729$, so $729 = 3^6$. Comparing exponents, $N - 1 = 6$, so $N = 7$. The series is

$$2 + 6 + 18 + \cdots + 1458 = \sum_{n=1}^{7} 2 \cdot 3^{\,n-1}.$$

Check by listing: $2, 6, 18, 54, 162, 486, 1458$ is seven terms.

---

:: role=check kp=sigma-notation id=sigma-notation-lesson-check-7
? The series

$5 + 10 + 20 + \cdots + 640$

is written $\displaystyle\sum_{n=1}^{N} 5 \cdot 2^{\,n-1}$. Find $N$.

**Answer:** 8

**Solution:**
**Step:** The last term has index $N$, so $5 \cdot 2^{\,N-1} = 640$, which gives $2^{\,N-1} = 128$. Since $128 = 2^7$, we have $N - 1 = 7$ and $N = 8$. Check: listing $5, 10, 20, 40, 80, 160, 320, 640$ gives eight terms.

---

:: role=check kp=sigma-notation id=sigma-notation-lesson-check-7b
? The series

$729 + 243 + 81 + \cdots + 3$

is written $\displaystyle\sum_{n=1}^{N} 729 \left(\dfrac13\right)^{n-1}$. Find $N$.

**Answer:** 6

**Solution:**
**Step:** The last term has index $N$, so $729\left(\frac13\right)^{N-1} = 3$, which gives $\left(\frac13\right)^{N-1} = \frac{3}{729} = \frac{1}{243}$. Since $243 = 3^5$, we get $N - 1 = 5$ and $N = 6$. Check: $729, 243, 81, 27, 9, 3$ is six terms.

---

## The sum of an arithmetic series
:: role=tutorial

Adding a long arithmetic series term by term is slow. There is a faster way, and it comes from pairing. Take $2 + 4 + 6 + \cdots + 20$ and pair the first term with the last, the second with the second-last, and so on:

$$2 + 20 = 22,\quad 4 + 18 = 22,\quad 6 + 16 = 22,\quad 8 + 14 = 22,\quad 10 + 12 = 22.$$

Every pair gives the same total, because moving one step inward raises one end by $d$ and lowers the other by $d$. There are $10$ terms, hence $5$ pairs, and the sum is $5 \cdot 22 = 110$. In general, for $N$ terms,

$$S_N = \frac{N}{2}\,(a_1 + a_N).$$

This needs the first term, the last term and the number of terms. If the last term is not known, substitute $a_N = a_1 + (N-1)d$ and you get the second form, which needs only $a_1$, $d$ and $N$:

$$S_N = \frac{N}{2}\,\bigl(2a_1 + (N-1)\,d\bigr).$$

Why it works: write the sum forwards and then backwards and add the two rows. Each column adds up to $2a_1 + (N-1)d$ and there are $N$ columns, so $2S_N = N\,(2a_1 + (N-1)d)$.

---

## Example: from the first and last terms
:: role=example kp=arithmetic-series-sum

Find $3 + 8 + 13 + \cdots + 98$.

We have the first term $a_1 = 3$ and the last term $98$, so the form $S_N = \frac{N}{2}(a_1 + a_N)$ is the natural one. It also needs $N$, which the list does not give, so find it from the general term. The difference is $d = 8 - 3 = 5$, so

$$a_n = 3 + (n-1)(5) = 5n - 2.$$

Set the last term equal to $98$: $5N - 2 = 98$, so $5N = 100$ and $N = 20$. Now substitute:

$$S_{20} = \frac{20}{2}\,(3 + 98) = 10 \cdot 101 = 1010.$$

Sanity check: the average term is $\frac{3 + 98}{2} = 50.5$, and $20$ terms of that size give $20 \cdot 50.5 = 1010$.

---

:: role=check kp=arithmetic-series-sum id=arithmetic-series-sum-lesson-check-1
? Find the sum

$10 + 17 + 24 + \cdots + 143$

**Answer:** 1530

**Solution:**
**Step:** The difference is $d = 7$, so $a_n = 10 + 7(n-1) = 7n + 3$. Setting $7N + 3 = 143$ gives $N = 20$, and $S_{20} = \frac{20}{2}(10 + 143) = 10 \cdot 153 = 1530$.

---

:: role=check kp=arithmetic-series-sum id=arithmetic-series-sum-lesson-check-1b
? Find the sum

$-9 - 5 - 1 + \cdots + 31$

**Answer:** 121

**Solution:**
**Step:** The difference is $d = 4$, so $a_n = -9 + 4(n-1) = 4n - 13$. Setting $4N - 13 = 31$ gives $N = 11$, and $S_{11} = \frac{11}{2}(-9 + 31) = \frac{11}{2} \cdot 22 = 121$.

---

## Example: a series given in sigma notation
:: role=example kp=arithmetic-series-sum

Find $\displaystyle\sum_{n=1}^{18} (4n - 3)$.

The general term is linear in $n$, so the terms differ by the constant $4$ and the series is arithmetic. Sigma notation hands us everything the pairing formula needs. There are $N = 18$ terms. The first and last terms come from plugging in the two limits:

$$a_1 = 4(1) - 3 = 1, \qquad a_{18} = 4(18) - 3 = 69.$$

Then

$$S_{18} = \frac{18}{2}\,(1 + 69) = 9 \cdot 70 = 630.$$

A warning for series that start at $0$: the count is then upper $-$ lower $+ 1$, so $\sum_{n=0}^{10}$ has $11$ terms, not $10$.

---

:: role=check kp=arithmetic-series-sum id=arithmetic-series-sum-lesson-check-2
? Find $\displaystyle\sum_{n=1}^{15} (7n + 2)$.

**Answer:** 870

**Solution:**
**Step:** There are $15$ terms. The first is $7(1) + 2 = 9$ and the last is $7(15) + 2 = 107$, so $S_{15} = \frac{15}{2}(9 + 107) = \frac{15}{2} \cdot 116 = 870$.

---

:: role=check kp=arithmetic-series-sum id=arithmetic-series-sum-lesson-check-2b
? Find $\displaystyle\sum_{n=0}^{12} (5n - 8)$.

**Answer:** 286

**Solution:**
**Step:** The index starts at $0$, so there are $12 - 0 + 1 = 13$ terms. The first is $5(0) - 8 = -8$ and the last is $5(12) - 8 = 52$, so $S = \frac{13}{2}(-8 + 52) = \frac{13}{2} \cdot 44 = 286$.

---

## Example: the first term and the number of terms
:: role=example kp=arithmetic-series-sum

Find the sum of the first $25$ terms of $4 + 9 + 14 + \cdots$.

The list never reaches an end, so we do not know the last term. This is the cue for the second form of the formula, which needs only $a_1$, $d$ and $N$. Read them off:

$$a_1 = 4, \qquad d = 9 - 4 = 5, \qquad N = 25.$$

Substitute and work from the inside out:

$$S_{25} = \frac{25}{2}\,\bigl(2 \cdot 4 + (25 - 1)\cdot 5\bigr) = \frac{25}{2}\,(8 + 120) = \frac{25}{2} \cdot 128 = 1600.$$

Check with the first form: the last term is $a_{25} = 4 + 24 \cdot 5 = 124$, and $\frac{25}{2}(4 + 124) = 1600$ as well.

---

:: role=check kp=arithmetic-series-sum id=arithmetic-series-sum-lesson-check-3
? Find the sum of the first $12$ terms of

$6 + 10 + 14 + \cdots$

**Answer:** 336

**Solution:**
**Step:** Here $a_1 = 6$, $d = 4$ and $N = 12$, so $S_{12} = \frac{12}{2}\bigl(2 \cdot 6 + 11 \cdot 4\bigr) = 6\,(12 + 44) = 6 \cdot 56 = 336$.

---

:: role=check kp=arithmetic-series-sum id=arithmetic-series-sum-lesson-check-3b
? Find the sum of the first $20$ terms of

$\dfrac32 + \dfrac72 + \dfrac{11}2 + \cdots$

**Answer:** 410

**Solution:**
**Step:** Here $a_1 = \frac32$, $d = \frac72 - \frac32 = 2$ and $N = 20$, so $S_{20} = \frac{20}{2}\bigl(2 \cdot \frac32 + 19 \cdot 2\bigr) = 10\,(3 + 38) = 410$.

---

## Example: two terms are given
:: role=example kp=arithmetic-series-sum

An arithmetic series has $a_2 = 11$ and $a_7 = 36$. Find the sum of its first $9$ terms.

The second form of the formula needs $a_1$ and $d$, and we only have two terms in the middle, so first recover those two numbers. Going from term $2$ to term $7$ is five steps that add $25$ in total:

$$d = \frac{a_7 - a_2}{7 - 2} = \frac{36 - 11}{5} = 5.$$

Term $2$ is one step after term $1$, so $a_1 = a_2 - d = 11 - 5 = 6$. Now apply the formula with $N = 9$:

$$S_9 = \frac{9}{2}\,\bigl(2 \cdot 6 + 8 \cdot 5\bigr) = \frac{9}{2}\,(12 + 40) = \frac92 \cdot 52 = 234.$$

---

:: role=check kp=arithmetic-series-sum id=arithmetic-series-sum-lesson-check-4
? An arithmetic series has $a_3 = 5$ and $a_6 = 17$. Find the sum of its first $10$ terms.

**Answer:** 150

**Solution:**
**Step:** Three steps take us from term $3$ to term $6$ and add $12$, so $d = 4$. Then $a_1 = a_3 - 2d = 5 - 8 = -3$, and $S_{10} = \frac{10}{2}\bigl(2(-3) + 9 \cdot 4\bigr) = 5\,(-6 + 36) = 150$.

---

:: role=check kp=arithmetic-series-sum id=arithmetic-series-sum-lesson-check-4b
? An arithmetic series has $a_4 = -1$ and $a_9 = -11$. Find the sum of its first $12$ terms.

**Answer:** -72

**Solution:**
**Step:** Five steps take us from term $4$ to term $9$ and change the value by $-10$, so $d = -2$. Then $a_1 = a_4 - 3d = -1 + 6 = 5$, and $S_{12} = \frac{12}{2}\bigl(2 \cdot 5 + 11(-2)\bigr) = 6\,(10 - 22) = -72$.

---

## The sum of a finite geometric series
:: role=tutorial

For a geometric series with first term $a_1$ and ratio $r$, the sum of the first $N$ terms is

$$S_N = a_1 + a_1 r + a_1 r^2 + \cdots + a_1 r^{\,N-1}.$$

There is a neat trick to collapse it. Multiply the whole sum by $r$: every term slides one place to the right, and you get $r S_N = a_1 r + a_1 r^2 + \cdots + a_1 r^{\,N}$. Now subtract the two lines. Everything cancels except the first term of the top line and the last term of the bottom line:

$$S_N - r S_N = a_1 - a_1 r^{\,N}.$$

Factor both sides, $S_N (1 - r) = a_1 (1 - r^{\,N})$, and divide by $1 - r$:

$$S_N = a_1\,\frac{1 - r^{\,N}}{1 - r}, \qquad r \ne 1.$$

(If $r = 1$ every term equals $a_1$, so $S_N = N a_1$.) To use it you need $a_1$, $r$ and $N$. Find $r$ by dividing two consecutive terms. If the last term is given instead of $N$, solve $a_1 r^{N-1} = (\text{last term})$ for $N$, as in the sigma-notation examples. For a sum written in sigma notation, read $a_1$ from the first index and $N$ by counting.

---

## Example: the first N terms of a geometric series
:: role=example kp=geometric-series-finite-sum

Find the sum of the first $7$ terms of $4 + 12 + 36 + \cdots$.

This is a geometric series, and we are told the number of terms, so the formula $S_N = a_1\frac{1 - r^N}{1 - r}$ applies directly. The first term is $a_1 = 4$ and the ratio comes from the first two terms:

$$r = \frac{12}{4} = 3.$$

Substitute $a_1 = 4$, $r = 3$ and $N = 7$:

$$S_7 = 4 \cdot \frac{1 - 3^7}{1 - 3} = 4 \cdot \frac{1 - 2187}{-2} = 4 \cdot \frac{-2186}{-2} = 4 \cdot 1093 = 4372.$$

Notice that the two negatives cancel, so the result is positive, as it must be for a sum of positive terms.

---

:: role=check kp=geometric-series-finite-sum id=geometric-series-finite-sum-lesson-check-1
? Find the sum of the first $6$ terms of

$7 + 14 + 28 + \cdots$

**Answer:** 441

**Solution:**
**Step:** Here $a_1 = 7$, $r = 2$ and $N = 6$, so $S_6 = 7 \cdot \frac{1 - 2^6}{1 - 2} = 7 \cdot \frac{-63}{-1} = 441$.

---

:: role=check kp=geometric-series-finite-sum id=geometric-series-finite-sum-lesson-check-1b
? Find the sum of the first $5$ terms of

$2 + 10 + 50 + \cdots$

**Answer:** 1562

**Solution:**
**Step:** Here $a_1 = 2$, $r = 5$ and $N = 5$, so $S_5 = 2 \cdot \frac{1 - 5^5}{1 - 5} = 2 \cdot \frac{-3124}{-4} = 2 \cdot 781 = 1562$.

---

## Example: a negative common ratio
:: role=example kp=geometric-series-finite-sum

Find the sum of the first $8$ terms of $5 - 10 + 20 - 40 + \cdots$.

The signs alternate, so the ratio is negative: $r = \dfrac{-10}{5} = -2$. The first term is $a_1 = 5$ and $N = 8$. Take care to keep the brackets when raising a negative number to a power:

$$S_8 = 5 \cdot \frac{1 - (-2)^8}{1 - (-2)} = 5 \cdot \frac{1 - 256}{3} = 5 \cdot \frac{-255}{3} = 5 \cdot (-85) = -425.$$

Because $N = 8$ is even, $(-2)^8$ is positive. Sanity check on the sign: the terms pair up as $(5 - 10) + (20 - 40) + \cdots$ and every pair is negative, so a negative total is what we expect.

---

:: role=check kp=geometric-series-finite-sum id=geometric-series-finite-sum-lesson-check-2
? Find the sum of the first $6$ terms of

$9 - 18 + 36 - \cdots$

**Answer:** -189

**Solution:**
**Step:** Here $a_1 = 9$ and $r = -2$, so $S_6 = 9 \cdot \frac{1 - (-2)^6}{1 + 2} = 9 \cdot \frac{1 - 64}{3} = 3 \cdot (-63) = -189$.

---

:: role=check kp=geometric-series-finite-sum id=geometric-series-finite-sum-lesson-check-2b
? Find the sum of the first $5$ terms of

$6 - 3 + \dfrac32 - \cdots$

Give an exact fraction.

**Answer:** \frac{33}{8}

**Solution:**
**Step:** Here $a_1 = 6$ and $r = -\frac12$, so $S_5 = 6 \cdot \frac{1 - \left(-\frac12\right)^5}{1 + \frac12} = 6 \cdot \frac{1 + \frac{1}{32}}{\frac32} = 4 \cdot \frac{33}{32} = \frac{33}{8}$.

---

## Example: the last term is given instead of N
:: role=example kp=geometric-series-finite-sum

Find $2 + 10 + 50 + \cdots + 31250$.

The formula needs the number of terms, and the list gives the last term instead, so we first recover $N$. The first term is $a_1 = 2$ and the ratio is $r = \frac{10}{2} = 5$. The last term is $a_N = a_1 r^{\,N-1}$, hence

$$2 \cdot 5^{\,N-1} = 31250 \quad\Longrightarrow\quad 5^{\,N-1} = 15625.$$

Write $15625$ as a power of $5$ by multiplying up: $5, 25, 125, 625, 3125, 15625$, which is $5^6$. So $N - 1 = 6$ and $N = 7$. Now use the formula:

$$S_7 = 2 \cdot \frac{1 - 5^7}{1 - 5} = 2 \cdot \frac{1 - 78125}{-4} = 2 \cdot \frac{78124}{4} = 2 \cdot 19531 = 39062.$$

---

:: role=check kp=geometric-series-finite-sum id=geometric-series-finite-sum-lesson-check-3
? Find the sum

$3 + 6 + 12 + \cdots + 768$

**Answer:** 1533

**Solution:**
**Step:** Here $a_1 = 3$ and $r = 2$. From $3 \cdot 2^{\,N-1} = 768$ we get $2^{\,N-1} = 256 = 2^8$, so $N = 9$. Then $S_9 = 3 \cdot \frac{1 - 2^9}{1 - 2} = 3 \cdot 511 = 1533$.

---

:: role=check kp=geometric-series-finite-sum id=geometric-series-finite-sum-lesson-check-3b
? Find the sum

$1 + 4 + 16 + \cdots + 4096$

**Answer:** 5461

**Solution:**
**Step:** Here $a_1 = 1$ and $r = 4$. Since $4096 = 4^6$ and $a_N = 4^{\,N-1}$, we get $N - 1 = 6$ and $N = 7$. Then $S_7 = \frac{1 - 4^7}{1 - 4} = \frac{-16383}{-3} = 5461$.

---

## Example: two consecutive terms are given
:: role=example kp=geometric-series-finite-sum

The third term of a geometric series is $18$ and the fourth term is $54$. Find the sum of its first $5$ terms.

Two terms side by side reveal the ratio directly: $r = \dfrac{a_4}{a_3} = \dfrac{54}{18} = 3$. The formula also needs the first term, and we recover it by stepping back from term $3$. Since $a_3 = a_1 r^{2}$,

$$18 = a_1 \cdot 3^2 = 9\,a_1 \quad\Longrightarrow\quad a_1 = 2.$$

Now apply the formula with $a_1 = 2$, $r = 3$, $N = 5$:

$$S_5 = 2 \cdot \frac{1 - 3^5}{1 - 3} = 2 \cdot \frac{-242}{-2} = 242.$$

Check by listing: $2, 6, 18, 54, 162$ adds to $242$, and the third and fourth terms match the problem.

---

:: role=check kp=geometric-series-finite-sum id=geometric-series-finite-sum-lesson-check-4
? The second term of a geometric series is $12$ and the third term is $48$. Find the sum of its first $4$ terms.

**Answer:** 255

**Solution:**
**Step:** The ratio is $r = \frac{48}{12} = 4$. Since $a_2 = a_1 r$, we get $12 = 4a_1$ and $a_1 = 3$. Then $S_4 = 3 \cdot \frac{1 - 4^4}{1 - 4} = 3 \cdot \frac{-255}{-3} = 255$.

---

:: role=check kp=geometric-series-finite-sum id=geometric-series-finite-sum-lesson-check-4b
? The fourth term of a geometric series is $40$ and the fifth term is $20$. Find the sum of its first $6$ terms.

**Answer:** 630

**Solution:**
**Step:** The ratio is $r = \frac{20}{40} = \frac12$. Since $a_4 = a_1 r^3$, we get $40 = \frac{a_1}{8}$ and $a_1 = 320$. Then $S_6 = 320 \cdot \frac{1 - \left(\frac12\right)^6}{\frac12} = 640 \cdot \frac{63}{64} = 630$.

---

## Example: a geometric series in sigma notation
:: role=example kp=geometric-series-finite-sum

Evaluate $\displaystyle\sum_{n=1}^{6} 5 \cdot 2^{\,n-1}$.

The general term has the form $a_1 r^{\,n-1}$, which is the signature of a geometric series, so we can read everything off the sigma. The number in front is the first term $a_1 = 5$, the base of the power is the ratio $r = 2$, and the index runs from $1$ to $6$, so $N = 6$. Then

$$S_6 = 5 \cdot \frac{1 - 2^6}{1 - 2} = 5 \cdot \frac{-63}{-1} = 315.$$

Check by adding: $5 + 10 + 20 + 40 + 80 + 160 = 315$.

---

:: role=check kp=geometric-series-finite-sum id=geometric-series-finite-sum-lesson-check-5
? Evaluate $\displaystyle\sum_{n=1}^{5} 4 \cdot 3^{\,n-1}$.

**Answer:** 484

**Solution:**
**Step:** Read $a_1 = 4$, $r = 3$ and $N = 5$ from the sigma. Then $S_5 = 4 \cdot \frac{1 - 3^5}{1 - 3} = 4 \cdot \frac{-242}{-2} = 4 \cdot 121 = 484$.

---

:: role=check kp=geometric-series-finite-sum id=geometric-series-finite-sum-lesson-check-5b
? Evaluate $\displaystyle\sum_{n=1}^{4} 27 \left(\dfrac23\right)^{n-1}$.

**Answer:** 65

**Solution:**
**Step:** Read $a_1 = 27$, $r = \frac23$ and $N = 4$. Then $S_4 = 27 \cdot \frac{1 - \left(\frac23\right)^4}{\frac13} = 81 \cdot \frac{65}{81} = 65$. Check: $27 + 18 + 12 + 8 = 65$.

---

## Example: the exponent is n instead of n minus 1
:: role=example kp=geometric-series-finite-sum

Evaluate $\displaystyle\sum_{n=1}^{6} 2 \cdot 5^{\,n}$.

The exponent is $n$, not $n - 1$, so the number in front is *not* the first term. This is the trap. The first term is what the general term gives at $n = 1$:

$$a_1 = 2 \cdot 5^1 = 10.$$

The ratio is still the base of the power, $r = 5$, and $N = 6$. Now use the formula with the true first term:

$$S_6 = 10 \cdot \frac{1 - 5^6}{1 - 5} = 10 \cdot \frac{1 - 15625}{-4} = 10 \cdot \frac{15624}{4} = 10 \cdot 3906 = 39060.$$

---

:: role=check kp=geometric-series-finite-sum id=geometric-series-finite-sum-lesson-check-6
? Evaluate $\displaystyle\sum_{n=1}^{4} 3 \cdot 4^{\,n}$.

**Answer:** 1020

**Solution:**
**Step:** The first term is $a_1 = 3 \cdot 4 = 12$, the ratio is $4$ and $N = 4$. Then $S_4 = 12 \cdot \frac{1 - 4^4}{1 - 4} = 12 \cdot \frac{-255}{-3} = 12 \cdot 85 = 1020$.

---

:: role=check kp=geometric-series-finite-sum id=geometric-series-finite-sum-lesson-check-6b
? Evaluate $\displaystyle\sum_{n=1}^{4} \dfrac12 \cdot 6^{\,n}$.

**Answer:** 777

**Solution:**
**Step:** The first term is $a_1 = \frac12 \cdot 6 = 3$, the ratio is $6$ and $N = 4$. Then $S_4 = 3 \cdot \frac{1 - 6^4}{1 - 6} = 3 \cdot \frac{-1295}{-5} = 3 \cdot 259 = 777$.

---

## Example: a ratio hiding in a denominator
:: role=example kp=geometric-series-finite-sum

Evaluate $\displaystyle\sum_{n=1}^{4} \dfrac{18}{3^{\,n-1}}$.

A power in the denominator is a negative power in disguise. Use $\dfrac{1}{3^{\,n-1}} = \left(\dfrac13\right)^{n-1}$ to rewrite the general term:

$$\frac{18}{3^{\,n-1}} = 18 \left(\frac13\right)^{n-1}.$$

Now it has the standard form: $a_1 = 18$, $r = \frac13$, $N = 4$. The ratio is a fraction below $1$, so the terms shrink. Then

$$S_4 = 18 \cdot \frac{1 - \left(\frac13\right)^4}{1 - \frac13} = 18 \cdot \frac{\frac{80}{81}}{\frac23} = 18 \cdot \frac{80}{81} \cdot \frac32 = \frac{80}{3}.$$

Check by adding: $18 + 6 + 2 + \frac23 = \frac{80}{3}$.

---

:: role=check kp=geometric-series-finite-sum id=geometric-series-finite-sum-lesson-check-7
? Evaluate $\displaystyle\sum_{n=1}^{5} \dfrac{32}{2^{\,n-1}}$.

**Answer:** 62

**Solution:**
**Step:** Rewrite as $32\left(\frac12\right)^{n-1}$, so $a_1 = 32$, $r = \frac12$, $N = 5$. Then $S_5 = 32 \cdot \frac{1 - \frac{1}{32}}{\frac12} = 64 \cdot \frac{31}{32} = 62$.

---

:: role=check kp=geometric-series-finite-sum id=geometric-series-finite-sum-lesson-check-7b
? Evaluate $\displaystyle\sum_{n=1}^{3} \dfrac{25}{5^{\,n}}$. Give an exact fraction.

**Answer:** \frac{31}{5}

**Solution:**
**Step:** Rewrite as $25\left(\frac15\right)^n$. The first term is $a_1 = 25 \cdot \frac15 = 5$, the ratio is $\frac15$ and $N = 3$, so $S_3 = 5 \cdot \frac{1 - \frac{1}{125}}{\frac45} = \frac{25}{4} \cdot \frac{124}{125} = \frac{31}{5}$.

---

## Example: the index starts at zero
:: role=example kp=geometric-series-finite-sum

Evaluate $\displaystyle\sum_{n=0}^{3} 12 \cdot 2^{\,n-1}$.

When the index starts at $0$ the first term is the one at $n = 0$, not at $n = 1$. So the first term is

$$a_0 = 12 \cdot 2^{-1} = 6,$$

the ratio is $r = 2$, and the number of terms is upper $-$ lower $+ 1 = 3 - 0 + 1 = 4$. The formula works for any starting index as long as we feed it the first term that really is there and the true count:

$$S = 6 \cdot \frac{1 - 2^4}{1 - 2} = 6 \cdot \frac{-15}{-1} = 90.$$

Check by listing the four terms: $n = 0, 1, 2, 3$ give $6, 12, 24, 48$, and $6 + 12 + 24 + 48 = 90$.

---

:: role=check kp=geometric-series-finite-sum id=geometric-series-finite-sum-lesson-check-8
? Evaluate $\displaystyle\sum_{n=0}^{5} 3 \cdot 2^{\,n-1}$. Give an exact fraction.

**Answer:** \frac{189}{2}

**Solution:**
**Step:** The first term is $a_0 = 3 \cdot 2^{-1} = \frac32$, the ratio is $2$, and there are $5 - 0 + 1 = 6$ terms. So $S = \frac32 \cdot \frac{1 - 2^6}{1 - 2} = \frac32 \cdot 63 = \frac{189}{2}$.

---

:: role=check kp=geometric-series-finite-sum id=geometric-series-finite-sum-lesson-check-8b
? Evaluate $\displaystyle\sum_{n=0}^{3} 20 \left(\dfrac12\right)^{n-1}$.

**Answer:** 75

**Solution:**
**Step:** The first term is $a_0 = 20 \cdot \left(\frac12\right)^{-1} = 40$, the ratio is $\frac12$, and there are $4$ terms. So $S = 40 \cdot \frac{1 - \frac{1}{16}}{\frac12} = 80 \cdot \frac{15}{16} = 75$. Check: $40 + 20 + 10 + 5 = 75$.

---

## A formula for the sum of the first N terms
:: role=tutorial

Sometimes the question does not give $N$ at all. It asks for the sum of the first $N$ terms *as a formula in $N$*. The method is the same: find $a_1$ and $r$, substitute them into $S_N = a_1\frac{1 - r^N}{1 - r}$, and simplify, leaving $N$ as a symbol. The only extra work is tidying the constants.

For instance, with $a_1 = 2$ and $r = 3$:

$$S_N = 2 \cdot \frac{1 - 3^{N}}{1 - 3} = 2 \cdot \frac{1 - 3^N}{-2} = 3^N - 1.$$

The $-2$ in the denominator cancels the $2$ in front and flips the signs inside the bracket, which is why $1 - 3^N$ becomes $3^N - 1$. Any expression equal to this is correct, and the neatest form is usually the one with a positive leading term.

---

## Example: a formula from the first term and the ratio
:: role=example kp=geometric-series-finite-sum

A geometric series has first term $4$ and common ratio $5$. Find the sum of its first $N$ terms as an expression in $N$.

Put $a_1 = 4$ and $r = 5$ into $S_N = a_1\dfrac{1 - r^N}{1 - r}$, keeping $N$ as it is:

$$S_N = 4 \cdot \frac{1 - 5^N}{1 - 5} = 4 \cdot \frac{1 - 5^N}{-4}.$$

The $4$ in front cancels the $-4$ below, leaving a $-1$ that flips the bracket:

$$S_N = -\left(1 - 5^N\right) = 5^N - 1.$$

Check with $N = 1$: the sum of the first term alone should be $4$, and $5^1 - 1 = 4$. With $N = 2$ the sum should be $4 + 20 = 24$, and $5^2 - 1 = 24$.

---

:: role=check kp=geometric-series-finite-sum id=geometric-series-finite-sum-lesson-check-9
? A geometric series has first term $-6$ and common ratio $3$. Find the sum of its first $N$ terms as an expression in $N$.

**Answer:** 3\left(1-3^N\right)

**Solution:**
**Step:** Substitute $a_1 = -6$ and $r = 3$: $S_N = -6 \cdot \frac{1 - 3^N}{1 - 3} = -6 \cdot \frac{1 - 3^N}{-2} = 3\left(1 - 3^N\right)$. Check with $N = 1$: $3(1 - 3) = -6$, the first term.

---

:: role=check kp=geometric-series-finite-sum id=geometric-series-finite-sum-lesson-check-9b
? A geometric series has first term $9$ and common ratio $\dfrac13$. Find the sum of its first $N$ terms as an expression in $N$.

**Answer:** \frac{27}{2}\left(1-\left(\frac13\right)^N\right)

**Solution:**
**Step:** Substitute $a_1 = 9$ and $r = \frac13$: $S_N = 9 \cdot \frac{1 - \left(\frac13\right)^N}{\frac23} = \frac{27}{2}\left(1 - \left(\frac13\right)^N\right)$. Check with $N = 1$: $\frac{27}{2} \cdot \frac23 = 9$, the first term.

---

## Example: a formula from the first few terms
:: role=example kp=geometric-series-finite-sum

Find the sum of the first $N$ terms of $7 + 14 + 28 + \cdots$ as an expression in $N$.

We were given a list, so we have to find the ratio ourselves: $r = \dfrac{14}{7} = 2$. The first term is $a_1 = 7$. Then

$$S_N = 7 \cdot \frac{1 - 2^N}{1 - 2} = 7 \cdot \frac{1 - 2^N}{-1} = 7\left(2^N - 1\right).$$

Check with $N = 3$: $7 + 14 + 28 = 49$, and $7\,(2^3 - 1) = 7 \cdot 7 = 49$.

---

:: role=check kp=geometric-series-finite-sum id=geometric-series-finite-sum-lesson-check-10
? Find the sum of the first $N$ terms of

$1 + 5 + 25 + \cdots$

as an expression in $N$.

**Answer:** \frac{5^N-1}{4}

**Solution:**
**Step:** Here $a_1 = 1$ and $r = 5$, so $S_N = \frac{1 - 5^N}{1 - 5} = \frac{1 - 5^N}{-4} = \frac{5^N - 1}{4}$. Check with $N = 2$: $1 + 5 = 6$ and $\frac{25 - 1}{4} = 6$.

---

:: role=check kp=geometric-series-finite-sum id=geometric-series-finite-sum-lesson-check-10b
? Find the sum of the first $N$ terms of

$18 + 6 + 2 + \cdots$

as an expression in $N$.

**Answer:** 27\left(1-\left(\frac13\right)^N\right)

**Solution:**
**Step:** Here $a_1 = 18$ and $r = \frac13$, so $S_N = 18 \cdot \frac{1 - \left(\frac13\right)^N}{\frac23} = 27\left(1 - \left(\frac13\right)^N\right)$. Check with $N = 2$: $18 + 6 = 24$ and $27\left(1 - \frac19\right) = 24$.

---

## Example: a formula from one term and the ratio
:: role=example kp=geometric-series-finite-sum

A geometric series has third term $20$ and common ratio $2$. Find the sum of its first $N$ terms as an expression in $N$.

We know the ratio but not the first term, so recover $a_1$ from the third term, using $a_3 = a_1 r^{2}$:

$$20 = a_1 \cdot 2^2 = 4\,a_1 \quad\Longrightarrow\quad a_1 = 5.$$

Now substitute $a_1 = 5$ and $r = 2$:

$$S_N = 5 \cdot \frac{1 - 2^N}{1 - 2} = 5\left(2^N - 1\right).$$

Check with $N = 3$: the terms are $5, 10, 20$ (the third is $20$, as given), and $5\,(8 - 1) = 35 = 5 + 10 + 20$.

---

:: role=check kp=geometric-series-finite-sum id=geometric-series-finite-sum-lesson-check-11
? A geometric series has fourth term $54$ and common ratio $3$. Find the sum of its first $N$ terms as an expression in $N$.

**Answer:** 3^N-1

**Solution:**
**Step:** From $a_4 = a_1 r^3$ we get $54 = 27\,a_1$, so $a_1 = 2$. Then $S_N = 2 \cdot \frac{1 - 3^N}{1 - 3} = 3^N - 1$. Check with $N = 2$: $2 + 6 = 8$ and $3^2 - 1 = 8$.

---

:: role=check kp=geometric-series-finite-sum id=geometric-series-finite-sum-lesson-check-11b
? A geometric series has third term $45$ and common ratio $3$. Find the sum of its first $N$ terms as an expression in $N$.

**Answer:** \frac{5\left(3^N-1\right)}{2}

**Solution:**
**Step:** From $a_3 = a_1 r^2$ we get $45 = 9a_1$, so $a_1 = 5$. Then $S_N = 5 \cdot \frac{1 - 3^N}{1 - 3} = \frac{5\,(3^N - 1)}{2}$. Check with $N = 2$: $5 + 15 = 20$ and $\frac{5 \cdot 8}{2} = 20$.

---

## Properties of finite sums
:: role=tutorial

Sigma notation obeys a few rules that let us break an unfamiliar sum into pieces we know. Suppose $\sum_{i=1}^{10} a_i = 25$ and we want $\sum_{i=1}^{10} 2a_i$. Expand and factor out the $2$:

$$2a_1 + 2a_2 + \cdots + 2a_{10} = 2\,(a_1 + a_2 + \cdots + a_{10}) = 2 \cdot 25 = 50.$$

That is the **constant multiple rule**: a constant factor can be pulled outside the sum,

$$\sum_{i=1}^{n} c\,a_i = c \sum_{i=1}^{n} a_i.$$

A sum of identical terms, a **constant**, is just counting. Adding $1$ to itself $n$ times gives $n$, so

$$\sum_{i=1}^{n} 1 = n, \qquad\text{and so}\qquad \sum_{i=1}^{n} c = c \sum_{i=1}^{n} 1 = c\,n.$$

Finally, the **sum rule** says a sum of two sequences can be added term by term and regrouped:

$$\sum_{i=1}^{n} (a_i + b_i) = \sum_{i=1}^{n} a_i + \sum_{i=1}^{n} b_i.$$

Subtraction works the same way, since $a_i - b_i = a_i + (-1)\,b_i$. Put the three rules together to split any expression of the form $p\,a_i + q\,b_i + k$ into three known pieces. They do **not** extend to products: $\sum a_i b_i$ is not $\left(\sum a_i\right)\left(\sum b_i\right)$.

---

## Example: the constant multiple rule
:: role=example kp=finite-series-rules

Given $\displaystyle\sum_{i=1}^{14} a_i = 6$, find $\displaystyle\sum_{i=1}^{14} (-5a_i)$.

The number $-5$ multiplies every term, so the constant multiple rule lets us pull it out in front of the sum:

$$\sum_{i=1}^{14} (-5a_i) = -5 \sum_{i=1}^{14} a_i.$$

The remaining sum is the one we were given, which equals $6$:

$$-5 \cdot 6 = -30.$$

The limits $1$ to $14$ are the same on both sides, which is what allows us to reuse the given value.

---

:: role=check kp=finite-series-rules id=finite-series-rules-lesson-check-1
? Given that

$\displaystyle\sum_{i=1}^{20} a_i = -8$

find $\displaystyle\sum_{i=1}^{20} 3a_i$.

**Answer:** -24

**Solution:**
**Step:** Pull the constant $3$ out of the sum: $\sum 3a_i = 3\sum a_i = 3 \cdot (-8) = -24$. The limits match the given sum, so the given value applies unchanged.

---

:: role=check kp=finite-series-rules id=finite-series-rules-lesson-check-1b
? Given that

$\displaystyle\sum_{i=1}^{9} a_i = 12$

find $\displaystyle\sum_{i=1}^{9} \dfrac{a_i}{4}$.

**Answer:** 3

**Solution:**
**Step:** Dividing by $4$ is multiplying by the constant $\frac14$, so $\sum \frac{a_i}{4} = \frac14 \sum a_i = \frac14 \cdot 12 = 3$.

---

## Example: a sum of constants
:: role=example kp=finite-series-rules

Evaluate $\displaystyle\sum_{i=1}^{60} \dfrac25$.

There is no $i$ in the general term, so every term equals $\frac25$ and the sum just counts how many terms there are. Use the constant multiple rule to pull $\frac25$ out, and then the rule $\sum 1 = n$:

$$\sum_{i=1}^{60} \frac25 = \frac25 \sum_{i=1}^{60} 1 = \frac25 \cdot 60 = 24.$$

In words: sixty copies of $\frac25$ make $\frac{2 \cdot 60}{5} = 24$.

---

:: role=check kp=finite-series-rules id=finite-series-rules-lesson-check-2
? Evaluate $\displaystyle\sum_{i=1}^{25} 8$.

**Answer:** 200

**Solution:**
**Step:** Every one of the $25$ terms is $8$, so $\sum_{i=1}^{25} 8 = 8 \sum_{i=1}^{25} 1 = 8 \cdot 25 = 200$.

---

:: role=check kp=finite-series-rules id=finite-series-rules-lesson-check-2b
? Evaluate $\displaystyle\sum_{i=1}^{90} \dfrac16$.

**Answer:** 15

**Solution:**
**Step:** Every one of the $90$ terms is $\frac16$, so the sum is $\frac16 \sum_{i=1}^{90} 1 = \frac16 \cdot 90 = 15$.

---

## Example: combining the rules
:: role=example kp=finite-series-rules

Given $\displaystyle\sum_{i=1}^{16} s_i = -4$ and $\displaystyle\sum_{i=1}^{16} t_i = 5$, find $\displaystyle\sum_{i=1}^{16} (7s_i + 3t_i + 2)$.

The expression is a sum of three kinds of piece, so split it with the sum rule into one sum for each piece:

$$\sum_{i=1}^{16} (7s_i + 3t_i + 2) = \sum_{i=1}^{16} 7s_i + \sum_{i=1}^{16} 3t_i + \sum_{i=1}^{16} 2.$$

Pull the constants out of the first two sums, and count the last one with $\sum 1 = n$:

$$= 7 \sum s_i + 3 \sum t_i + 2 \cdot 16.$$

Now substitute the given values:

$$= 7(-4) + 3(5) + 32 = -28 + 15 + 32 = 19.$$

The easy slip is to forget that the constant $2$ is added once for every term, which is $16$ times, not once.

---

:: role=check kp=finite-series-rules id=finite-series-rules-lesson-check-3
? Given that

$\displaystyle\sum_{i=1}^{10} a_i = 6$

and

$\displaystyle\sum_{i=1}^{10} b_i = -3$

find $\displaystyle\sum_{i=1}^{10} (4a_i + 5b_i + 3)$.

**Answer:** 39

**Solution:**
**Step:** Split into three sums: $4\sum a_i + 5\sum b_i + 3\sum 1 = 4(6) + 5(-3) + 3(10) = 24 - 15 + 30 = 39$. The constant $3$ is counted once per term, so it contributes $3 \cdot 10$.

---

:: role=check kp=finite-series-rules id=finite-series-rules-lesson-check-3b
? Given that

$\displaystyle\sum_{i=1}^{30} a_i = -10$

and

$\displaystyle\sum_{i=1}^{30} b_i = 4$

find $\displaystyle\sum_{i=1}^{30} (a_i - 6b_i + 2)$.

**Answer:** 26

**Solution:**
**Step:** Treat $a_i - 6b_i + 2$ as $a_i + (-6)b_i + 2$ and split: $\sum a_i - 6\sum b_i + 2 \cdot 30 = -10 - 24 + 60 = 26$.

---

# Lesson: recap
:: id=finite-series-recap minutes=8

## Sigma notation
:: role=example kp=sigma-notation

**Method:** for a series written as a list, read $a_1$ and the step ($d = a_2 - a_1$ or $r = a_2/a_1$), build $a_n = a_1 + (n-1)d$ or $a_n = a_1 r^{\,n-1}$, and find $N$ from the count or by setting $a_N$ equal to the last term. Two given terms of an arithmetic series give $d = \frac{a_q - a_p}{q - p}$.

**Example:** $64 + 32 + 16 + \cdots + 1$ has $a_1 = 64$, $r = \frac12$, and $64 \left(\frac12\right)^{N-1} = 1$ gives $N - 1 = 6$, so it is $\displaystyle\sum_{n=1}^{7} 64\left(\tfrac12\right)^{n-1}$.

---

## Arithmetic sum
:: role=example kp=arithmetic-series-sum

**Method:** $S_N = \frac{N}{2}(a_1 + a_N)$ when you have the last term, and $S_N = \frac{N}{2}\bigl(2a_1 + (N-1)d\bigr)$ when you have $a_1$, $d$ and $N$. Find missing pieces from $a_n = a_1 + (n-1)d$.

**Example:** $13 + 19 + 25 + \cdots$ for $10$ terms has $a_1 = 13$, $d = 6$, so $S_{10} = 5\,(26 + 54) = 400$.

---

## Geometric sum
:: role=example kp=geometric-series-finite-sum

**Method:** $S_N = a_1\dfrac{1 - r^N}{1 - r}$. Get $r$ from two consecutive terms, $N$ from the count of the index range (upper $-$ lower $+ 1$) or from the last term, and $a_1$ as the term at the first index.

**Example:** $\displaystyle\sum_{n=1}^{4} 6\left(-\tfrac13\right)^{n-1}$ has $a_1 = 6$, $r = -\frac13$, so $S_4 = 6\cdot\dfrac{1 - \frac{1}{81}}{\frac43} = 6 \cdot \dfrac{80}{81} \cdot \dfrac34 = \dfrac{40}{9}$. Check: $6 - 2 + \frac23 - \frac29 = \frac{40}{9}$.

---

## Sum rules
:: role=example kp=finite-series-rules

**Method:** $\sum c\,a_i = c\sum a_i$, $\sum (a_i + b_i) = \sum a_i + \sum b_i$ and $\sum_{i=1}^{n} c = cn$. Split first, then substitute.

**Example:** with $\sum_{i=1}^{12} a_i = 5$, $\sum_{i=1}^{12} (2a_i - 3) = 2(5) - 3(12) = -26$.
