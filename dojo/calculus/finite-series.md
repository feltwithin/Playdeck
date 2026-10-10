---
topic: finite-series
title: Finite Series and Sigma Notation
order: 20
kps:
  - key: sigma-notation
    title: Reading, writing and evaluating sigma notation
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
mistakes:
  off-by-one-terms: "Count the terms carefully: from index $a$ to index $b$ there are $b-a+1$ terms, not $b-a$."
  wrong-general-term: "Test your formula on the first one or two terms. It must reproduce them exactly."
  alternating-sign-slip: "Check the sign pattern: $(-1)^k$ and $(-1)^{k+1}$ start with opposite signs."
  constant-summed-once: "A constant added over $n$ terms contributes $n$ copies of itself, not one."
  product-of-sums: "The sum of products is not the product of the sums. Only sums and constant multiples split."
  ratio-power-slip: "In $a r^{n-1}$ the exponent is one less than the term number, and the sum formula uses $r^{n}$."
---

# Lesson: full
:: id=finite-series-lesson minutes=18 title="Finite series and sigma notation"

## Adding many terms with one symbol
:: role=tutorial

A **series** adds up the terms of a sequence. When the terms follow a rule, we compress the whole sum with the capital Greek letter sigma:

$$\sum_{k=m}^{n} a_k = a_m + a_{m+1} + \cdots + a_n.$$

The letter $k$ is the **index**. It starts at the **lower limit** $m$, goes up by one each step, and stops at the **upper limit** $n$. The number of terms is $n - m + 1$. Series with finitely many terms are called **finite series**. Later we let the upper limit grow without end, and these finite sums become the building blocks (the partial sums) of infinite series.

---

## Example: evaluating a sigma expression
:: role=example kp=sigma-notation

Evaluate $\displaystyle\sum_{k=2}^{5} (3k - 1)$.

Substitute $k = 2, 3, 4, 5$ in turn: the terms are $5,\ 8,\ 11,\ 14$. The sum is $5 + 8 + 11 + 14 = 38$. There are $5 - 2 + 1 = 4$ terms, matching what we listed.

---

:: role=check kp=sigma-notation id=sigma-notation-lesson-check-1
? Evaluate $\displaystyle\sum_{k=1}^{4} (k^2 + 2)$.

**Answer:** 38
**Explain:** The terms are $3, 6, 11, 18$ and they add to $38$.

---

:: role=check kp=sigma-notation id=sigma-notation-lesson-check-1b
? Evaluate $\displaystyle\sum_{k=0}^{3} (5 - 2k)$.

**Answer:** 8
**Explain:** The terms are $5, 3, 1, -1$, and they add to $8$.

---

## Example: writing a series in sigma notation
:: role=example kp=sigma-notation

Write $4 + 7 + 10 + 13 + 16$ in sigma notation starting at $k = 1$.

The terms rise by $3$ each time, so the general term is $3k + c$. At $k = 1$ we need $4$, which gives $c = 1$. The series is $\displaystyle\sum_{k=1}^{5} (3k + 1)$, and there are five terms, so the upper limit is $5$.

---

:: role=check kp=sigma-notation id=sigma-notation-lesson-check-2
? The series $9 + 13 + 17 + \cdots + 41$ is written $\displaystyle\sum_{k=1}^{N} (4k + 5)$. Find $N$.

**Answer:** 9
**Explain:** Solve $4N + 5 = 41$, so $N = 9$.

---

:: role=check kp=sigma-notation id=sigma-notation-lesson-check-2b
? The series $2 + 6 + 10 + \cdots + 50$ is written $\displaystyle\sum_{k=1}^{N} (4k - 2)$. Find $N$.

**Answer:** 13
**Explain:** Solve $4N - 2 = 50$, so $N = 13$.

---

## The sum of an arithmetic series
:: role=tutorial

In an arithmetic sequence each term is the previous one plus a fixed **common difference** $d$. Pair the first term with the last, the second with the second-to-last, and so on. Every pair has the same total, $a_1 + a_n$, and there are $n/2$ pairs:

$$S_n = \frac{n}{2}\,(a_1 + a_n) = \frac{n}{2}\,\bigl(2a_1 + (n-1)d\bigr).$$

---

## Example: arithmetic sum from first and last terms
:: role=example kp=arithmetic-series-sum

Find $6 + 11 + 16 + \cdots + 66$.

Common difference $5$. The $n$th term is $6 + 5(n-1) = 66$, so $n - 1 = 12$ and $n = 13$. Then $S_{13} = \frac{13}{2}(6 + 66) = \frac{13}{2}\cdot 72 = 468$.

---

:: role=check kp=arithmetic-series-sum id=arithmetic-series-sum-lesson-check-1
? Find $8 + 12 + 16 + \cdots + 52$.

**Answer:** 360
**Explain:** $n - 1 = (52-8)/4 = 11$, so $n = 12$ and $S_{12} = 6(8 + 52) = 360$.

---

:: role=check kp=arithmetic-series-sum id=arithmetic-series-sum-lesson-check-1b
? Find $3 + 7 + 11 + \cdots + 43$.

**Answer:** 253
**Explain:** $n - 1 = (43 - 3)/4 = 10$, so $n = 11$ and $S = \tfrac{11}{2}(3 + 43) = 253$.

---

## The sum of a finite geometric series
:: role=tutorial

In a geometric sequence each term is the previous one times a fixed **common ratio** $r$. For $S_n = a + ar + \cdots + ar^{n-1}$, multiply by $r$ and subtract: almost every term cancels, leaving $S_n(1 - r) = a(1 - r^n)$. Hence, for $r \ne 1$,

$$S_n = \frac{a\,(1 - r^{n})}{1 - r}.$$

If $r = 1$ every term equals $a$, and $S_n = na$.

---

## Example: geometric sum
:: role=example kp=geometric-series-finite-sum

Find $5 + 10 + 20 + \cdots$ for $7$ terms.

Here $a = 5$, $r = 2$, $n = 7$: $S_7 = \dfrac{5(1 - 2^7)}{1 - 2} = \dfrac{5(-127)}{-1} = 635$.

---

:: role=check kp=geometric-series-finite-sum id=geometric-series-finite-sum-lesson-check-1
? Find $\displaystyle\sum_{k=0}^{4} 3\cdot 2^{k}$.

**Answer:** 93
**Explain:** $a = 3$, $r = 2$, five terms: $3(2^5 - 1)/(2-1) = 93$.

---

:: role=check kp=geometric-series-finite-sum id=geometric-series-finite-sum-lesson-check-1b
? Find $1 - 2 + 4 - 8 + 16 - 32$.

**Answer:** -21
**Explain:** $a = 1$, $r = -2$, $n = 6$: $\dfrac{1 - (-2)^6}{1 + 2} = \dfrac{-63}{3} = -21$.

---

## Splitting sums
:: role=tutorial

Three facts let us break a complicated sum into simple ones:

- **Constant multiple:** $\sum c\,a_k = c\sum a_k$.
- **Sum rule:** $\sum (a_k \pm b_k) = \sum a_k \pm \sum b_k$.
- **Constant terms:** $\sum_{k=m}^{n} c = (n - m + 1)\,c$.

Nothing similar holds for products or quotients: $\sum a_k b_k$ is generally not $\bigl(\sum a_k\bigr)\bigl(\sum b_k\bigr)$.

---

## Example: using the rules
:: role=example kp=finite-series-rules

Given $\sum_{k=1}^{10} a_k = 14$, find $\sum_{k=1}^{10} (3a_k - 2)$.

Split: $3\sum a_k - \sum 2 = 3(14) - 10(2) = 42 - 20 = 22$. The constant $2$ is added ten times.

---

:: role=check kp=finite-series-rules id=finite-series-rules-lesson-check-1
? Given $\sum_{k=1}^{6} a_k = 9$, find $\sum_{k=1}^{6} (4a_k + 5)$.

**Answer:** 66
**Explain:** $4(9) + 6(5) = 36 + 30 = 66$.

---

:: role=check kp=finite-series-rules id=finite-series-rules-lesson-check-1b
? Given $\sum_{k=1}^{8} a_k = 5$, find $\sum_{k=1}^{8} (2 - a_k)$.

**Answer:** 11
**Explain:** $\sum 2 = 16$ and we subtract $\sum a_k = 5$, giving $11$.

---

# Lesson: recap
:: id=finite-series-recap minutes=5

## Recap
:: role=tutorial

Sigma notation lists terms from the lower limit to the upper limit; the count is $n - m + 1$. Arithmetic sums pair first with last, $\tfrac{n}{2}(a_1 + a_n)$. Geometric sums are $\dfrac{a(1 - r^n)}{1 - r}$. Constants, constant multiples and sums split; products do not.

---

## Sigma notation
:: role=example kp=sigma-notation

$\sum_{k=0}^{3} (2k - 1) = -1 + 1 + 3 + 5 = 8$, four terms.

---

## Arithmetic sum
:: role=example kp=arithmetic-series-sum

$2 + 9 + 16 + \cdots + 58$: $n = 9$, $S = \tfrac{9}{2}(60) = 270$.

---

## Geometric sum
:: role=example kp=geometric-series-finite-sum

$1 - 3 + 9 - 27 + 81$: $r = -3$, $n = 5$, $S = \dfrac{1 - (-3)^5}{1 + 3} = 61$.

---

## Sum rules
:: role=example kp=finite-series-rules

$\sum_{k=1}^{5}(k + 4) = 15 + 5(4) = 35$.

---

# Practice

:: id=sigma-notation-01 kp=sigma-notation d=1
? Evaluate $\displaystyle\sum_{k=1}^{4} (2k + 1)$.

**Answer:** 24
**Explain:** The terms are $3, 5, 7, 9$, which add to $24$.

---

:: id=sigma-notation-02 kp=sigma-notation d=1
? Evaluate $\displaystyle\sum_{i=2}^{5} i^2$.

**Answer:** 54
**Explain:** $4 + 9 + 16 + 25 = 54$.

---

:: id=sigma-notation-03 kp=sigma-notation d=1
? How many terms does $\displaystyle\sum_{k=3}^{9} a_k$ have?

**Answer:** 7
**Explain:** The count is $9 - 3 + 1 = 7$.

---

:: id=sigma-notation-04 kp=sigma-notation d=2
? Evaluate $\displaystyle\sum_{n=0}^{4} 3^{n}$.

**Answer:** 121
**Explain:** $1 + 3 + 9 + 27 + 81 = 121$. The index starts at $0$, so there are five terms.

---

:: id=sigma-notation-05 kp=sigma-notation d=2
? Evaluate $\displaystyle\sum_{k=1}^{5} (-1)^k\, k$.

**Answer:** -3
**Explain:** $-1 + 2 - 3 + 4 - 5 = -3$.

---

:: id=sigma-notation-06 kp=sigma-notation d=2
? Evaluate $\displaystyle\sum_{k=1}^{6} \frac{1}{k(k+1)}$. Give an exact fraction.

**Answer:** \frac{6}{7}
**Explain:** The terms are $\tfrac12, \tfrac16, \tfrac1{12}, \tfrac1{20}, \tfrac1{30}, \tfrac1{42}$. Their sum is $\tfrac{6}{7}$.

---

:: id=sigma-notation-07 kp=sigma-notation d=2
? The series $5 + 8 + 11 + \cdots + 32$ is written $\displaystyle\sum_{k=1}^{N} (3k + 2)$. Find $N$.

**Answer:** 10
**Explain:** Solve $3N + 2 = 32$ to get $N = 10$.

---

:: id=sigma-notation-08 kp=sigma-notation d=2
? Which expression equals $3 + 6 + 9 + 12 + 15$?

1. $\displaystyle\sum_{k=1}^{5} 3k$
2. $\displaystyle\sum_{k=1}^{5} (k + 3)$ {mistake=wrong-general-term}
3. $\displaystyle\sum_{k=1}^{4} 3k$ {mistake=off-by-one-terms}
4. $\displaystyle\sum_{k=1}^{5} 3^k$ {mistake=wrong-general-term}
5. $\displaystyle\sum_{k=2}^{6} 3k$ {mistake=off-by-one-terms}

**Correct:** 1
**Explain:** The $k$th term is $3k$, and $k$ runs from $1$ to $5$. Option 2 gives $4, 5, 6, 7, 8$; option 3 stops at $12$; option 5 gives $6 + 9 + 12 + 15 + 18$.

---

:: id=sigma-notation-09 kp=sigma-notation d=3
? Evaluate $\displaystyle\sum_{k=2}^{6} (k^2 - k)$.

**Answer:** 70
**Explain:** The terms are $2, 6, 12, 20, 30$.
**Solution:**
**Step:** Substitute $k = 2, 3, 4, 5, 6$ into $k^2 - k$.
**Step:** The values are $2, 6, 12, 20, 30$.
**Step:** Add them: $70$.

---

:: id=sigma-notation-10 kp=sigma-notation d=3
? The sum $\displaystyle\sum_{k=1}^{8} (2k - 1)$ is rewritten as $\displaystyle\sum_{j=0}^{M} (2j + 1)$. Find $M$.

**Answer:** 7
**Explain:** Set $j = k - 1$. Then $2k - 1 = 2j + 1$, and $k$ from $1$ to $8$ becomes $j$ from $0$ to $7$.
**Solution:**
**Step:** Let $j = k - 1$, so $k = j + 1$.
**Step:** Then $2k - 1 = 2(j+1) - 1 = 2j + 1$.
**Step:** The limits shift down by one: $0$ to $7$, so $M = 7$.

---

:: id=sigma-notation-11 kp=sigma-notation d=3
? Evaluate $\displaystyle\sum_{k=2}^{6} (-1)^k\, k^2$.

**Answer:** 22
**Explain:** The signs start $+$ at $k = 2$: $4 - 9 + 16 - 25 + 36 = 22$.
**Solution:**
**Step:** $(-1)^2 = +1$, so the first term is $+4$.
**Step:** The terms alternate: $+4, -9, +16, -25, +36$.
**Step:** The total is $22$.

---

:: id=sigma-notation-12 kp=sigma-notation d=3
? Evaluate $\displaystyle\sum_{k=0}^{4} k!$.

**Answer:** 34
**Explain:** $1 + 1 + 2 + 6 + 24 = 34$, remembering $0! = 1$.
**Solution:**
**Step:** The terms are $0!, 1!, 2!, 3!, 4!$.
**Step:** $0! = 1$ and $1! = 1$.
**Step:** $1 + 1 + 2 + 6 + 24 = 34$.

---

:: id=sigma-notation-13 kp=sigma-notation d=4
? Evaluate the double sum $\displaystyle\sum_{k=1}^{4}\sum_{j=1}^{k} j$.

**Answer:** 20
**Explain:** The inner sum for each $k$ is $1, 3, 6, 10$.
**Solution:**
**Step:** For fixed $k$, the inner sum is $1 + 2 + \cdots + k$.
**Step:** For $k = 1, 2, 3, 4$ these are $1, 3, 6, 10$.
**Step:** Add: $20$.

---

:: id=sigma-notation-14 kp=sigma-notation d=4
? Evaluate $\displaystyle\sum_{k=-2}^{3} k^2$.

**Answer:** 19
**Explain:** $4 + 1 + 0 + 1 + 4 + 9 = 19$.
**Solution:**
**Step:** The index runs through $-2, -1, 0, 1, 2, 3$: six terms.
**Step:** Squares: $4, 1, 0, 1, 4, 9$.
**Step:** Total $19$.

---

:: id=sigma-notation-15 kp=sigma-notation d=4
? Evaluate $\displaystyle\sum_{k=1}^{7} (-1)^{k+1}(2k - 1)$.

**Answer:** 7
**Explain:** $1 - 3 + 5 - 7 + 9 - 11 + 13 = 7$.
**Solution:**
**Step:** $(-1)^{k+1}$ is $+1$ when $k = 1$, so the first term is $+1$.
**Step:** The terms are $1, -3, 5, -7, 9, -11, 13$.
**Step:** Group in pairs: $(1-3) + (5-7) + (9-11) + 13 = -6 + 13 = 7$.

---

:: id=sigma-notation-16 kp=sigma-notation d=5
? Evaluate $\displaystyle\sum_{k=1}^{10} \bigl(k^2 - (k-1)^2\bigr)$.

**Answer:** 100
**Explain:** Consecutive terms cancel: the sum collapses to $10^2 - 0^2 = 100$.
**Solution:**
**Step:** Write the first terms: $(1 - 0) + (4 - 1) + (9 - 4) + \cdots$.
**Step:** Each square appears once with $+$ and once with $-$, except the last and the first.
**Step:** What remains is $10^2 - 0^2 = 100$.

---

:: id=arithmetic-series-sum-01 kp=arithmetic-series-sum d=1
? Find $2 + 4 + 6 + \cdots + 20$.

**Answer:** 110
**Explain:** There are $10$ terms: $\tfrac{10}{2}(2 + 20) = 110$.

---

:: id=arithmetic-series-sum-02 kp=arithmetic-series-sum d=1
? Evaluate $\displaystyle\sum_{k=1}^{10} k$.

**Answer:** 55
**Explain:** $\tfrac{10}{2}(1 + 10) = 55$.

---

:: id=arithmetic-series-sum-03 kp=arithmetic-series-sum d=1
? An arithmetic series has $9$ terms, first term $5$ and last term $41$. Find its sum.

**Answer:** 207
**Explain:** $\tfrac{9}{2}(5 + 41) = 207$.

---

:: id=arithmetic-series-sum-04 kp=arithmetic-series-sum d=2
? An arithmetic series has first term $3$, common difference $4$ and $12$ terms. Find its sum.

**Answer:** 300
**Explain:** $\tfrac{12}{2}\bigl(2\cdot 3 + 11\cdot 4\bigr) = 6 \cdot 50 = 300$.

---

:: id=arithmetic-series-sum-05 kp=arithmetic-series-sum d=2
? Find $7 + 10 + 13 + \cdots + 49$.

**Answer:** 420
**Explain:** The number of terms is $(49 - 7)/3 + 1 = 15$, so $S = \tfrac{15}{2}(7 + 49) = 420$.

---

:: id=arithmetic-series-sum-06 kp=arithmetic-series-sum d=2
? Evaluate $\displaystyle\sum_{k=1}^{20} (3k - 2)$.

**Answer:** 590
**Explain:** First term $1$, last term $58$: $\tfrac{20}{2}(1 + 58) = 590$.

---

:: id=arithmetic-series-sum-07 kp=arithmetic-series-sum d=2
? A theatre has $18$ rows. Row $1$ has $14$ seats and each row has $2$ more seats than the one before. How many seats are there in total?

**Answer:** 558
**Explain:** The last row has $14 + 17\cdot 2 = 48$ seats, so the total is $\tfrac{18}{2}(14 + 48) = 558$.

---

:: id=arithmetic-series-sum-08 kp=arithmetic-series-sum d=3
? Find the sum of all multiples of $4$ from $4$ to $100$.

**Answer:** 1300
**Explain:** There are $25$ terms, so $\tfrac{25}{2}(4 + 100) = 1300$.
**Solution:**
**Step:** The terms are $4\cdot 1, 4\cdot 2, \dots, 4\cdot 25$.
**Step:** That is $25$ terms with first $4$ and last $100$.
**Step:** $S = \tfrac{25}{2}(104) = 1300$.

---

:: id=arithmetic-series-sum-09 kp=arithmetic-series-sum d=3
? An arithmetic sequence has $a_5 = 11$ and $a_9 = 27$. Find $S_{10}$, the total of its opening ten terms.

**Answer:** 130
**Explain:** $4d = 16$, so $d = 4$ and $a_1 = -5$. Then $a_{10} = 31$ and $S_{10} = 5(-5 + 31) = 130$.
**Solution:**
**Step:** From $a_9 - a_5 = 4d = 16$ we get $d = 4$.
**Step:** $a_1 = a_5 - 4d = 11 - 16 = -5$ and $a_{10} = -5 + 9\cdot 4 = 31$.
**Step:** $S_{10} = \tfrac{10}{2}(-5 + 31) = 130$.

---

:: id=arithmetic-series-sum-10 kp=arithmetic-series-sum d=3
? An arithmetic series has first term $4$ and $S_{10} = 175$. Find the common difference.

**Answer:** 3
**Explain:** $175 = 5(8 + 9d)$ gives $8 + 9d = 35$, so $d = 3$.
**Solution:**
**Step:** Use $S_n = \tfrac{n}{2}(2a_1 + (n-1)d)$ with $n = 10$.
**Step:** $175 = 5(8 + 9d)$, so $8 + 9d = 35$.
**Step:** $d = 3$.

---

:: id=arithmetic-series-sum-11 kp=arithmetic-series-sum d=3
? Evaluate $\displaystyle\sum_{k=5}^{30} (2k + 1)$.

**Answer:** 936
**Explain:** The index starts at $5$, so there are $26$ terms from $11$ to $61$: $13 \cdot 72 = 936$.
**Solution:**
**Step:** Number of terms: $30 - 5 + 1 = 26$.
**Step:** First term $2(5) + 1 = 11$; last term $2(30) + 1 = 61$.
**Step:** $S = \tfrac{26}{2}(11 + 61) = 936$.

---

:: id=arithmetic-series-sum-12 kp=arithmetic-series-sum d=4
? The series $2 + 5 + 8 + \cdots$ has $S_n = \tfrac{n(3n+1)}{2}$. How many terms are needed for the sum to be $610$?

**Answer:** 20
**Explain:** Solve $n(3n+1) = 1220$; $n = 20$ works since $20 \cdot 61 = 1220$.
**Solution:**
**Step:** $a = 2$, $d = 3$, so $S_n = \tfrac{n}{2}(4 + 3(n-1)) = \tfrac{n(3n+1)}{2}$.
**Step:** Set $\tfrac{n(3n+1)}{2} = 610$, so $3n^2 + n - 1220 = 0$.
**Step:** $(n - 20)(3n + 61) = 0$ and $n$ is positive, so $n = 20$.

---

:: id=arithmetic-series-sum-13 kp=arithmetic-series-sum d=4
? An arithmetic sequence has $a_4 = 17$ and $S_6 = 90$. Find $S_{10}$.

**Answer:** 230
**Explain:** $a_1 + 3d = 17$ and $2a_1 + 5d = 30$ give $d = 4$, $a_1 = 5$. Then $S_{10} = 5(10 + 36) = 230$.
**Solution:**
**Step:** $a_4 = a_1 + 3d = 17$ and $S_6 = 3(2a_1 + 5d) = 90$, so $2a_1 + 5d = 30$.
**Step:** Substitute $a_1 = 17 - 3d$: $34 - 6d + 5d = 30$, so $d = 4$ and $a_1 = 5$.
**Step:** $S_{10} = \tfrac{10}{2}(2\cdot 5 + 9\cdot 4) = 230$.

---

:: id=arithmetic-series-sum-14 kp=arithmetic-series-sum d=4
? Find the sum of all three-digit numbers divisible by $7$.

**Answer:** 70336
**Explain:** They run from $105$ to $994$, which is $128$ terms, so $S = 64(105 + 994) = 70336$.
**Solution:**
**Step:** The smallest is $7 \cdot 15 = 105$ and the largest is $7 \cdot 142 = 994$.
**Step:** The count is $142 - 15 + 1 = 128$.
**Step:** $S = \tfrac{128}{2}(105 + 994) = 70336$.

---

:: id=arithmetic-series-sum-15 kp=arithmetic-series-sum d=4
? Find the sum of the integers from $1$ to $200$ that are **not** divisible by $5$.

**Answer:** 16000
**Explain:** Total $20100$, minus the multiples of $5$ ($5 + 10 + \cdots + 200 = 4100$).
**Solution:**
**Step:** All integers: $\tfrac{200}{2}(201) = 20100$.
**Step:** Multiples of $5$: $40$ terms from $5$ to $200$, sum $20(205) = 4100$.
**Step:** Subtract: $20100 - 4100 = 16000$.

---

:: id=arithmetic-series-sum-16 kp=arithmetic-series-sum d=5
? A sequence has running total $S_n = 3n^2 + 2n$ after $n$ terms. Find its $20$th term.

**Answer:** 119
**Explain:** $a_{20} = S_{20} - S_{19} = 1240 - 1121 = 119$.
**Solution:**
**Step:** The $n$th term is the difference $S_n - S_{n-1}$.
**Step:** $S_{20} = 3(400) + 40 = 1240$ and $S_{19} = 3(361) + 38 = 1121$.
**Step:** $a_{20} = 1240 - 1121 = 119$.

---

:: id=geometric-series-finite-sum-01 kp=geometric-series-finite-sum d=1
? Find $1 + 2 + 4 + 8 + 16 + 32$.

**Answer:** 63
**Explain:** $a = 1$, $r = 2$, six terms: $2^6 - 1 = 63$.

---

:: id=geometric-series-finite-sum-02 kp=geometric-series-finite-sum d=1
? Evaluate $\displaystyle\sum_{k=0}^{4} 3^{k}$.

**Answer:** 121
**Explain:** $\dfrac{3^5 - 1}{3 - 1} = 121$.

---

:: id=geometric-series-finite-sum-03 kp=geometric-series-finite-sum d=2
? Add up eight terms of $5 + 10 + 20 + \cdots$.

**Answer:** 1275
**Explain:** $5\,(2^8 - 1) = 5 \cdot 255 = 1275$.

---

:: id=geometric-series-finite-sum-04 kp=geometric-series-finite-sum d=2
? A geometric series has first term $4$, common ratio $\tfrac12$ and $5$ terms. Find its sum. Give an exact fraction.

**Answer:** \frac{31}{4}
**Explain:** $\dfrac{4\bigl(1 - (1/2)^5\bigr)}{1/2} = 8 \cdot \tfrac{31}{32} = \tfrac{31}{4}$.

---

:: id=geometric-series-finite-sum-05 kp=geometric-series-finite-sum d=2
? Find $2 - 6 + 18 - 54 + 162$.

**Answer:** 122
**Explain:** $r = -3$ and $n = 5$: $\dfrac{2(1 - (-3)^5)}{1 + 3} = \dfrac{2 \cdot 244}{4} = 122$.

---

:: id=geometric-series-finite-sum-06 kp=geometric-series-finite-sum d=2
? Evaluate $\displaystyle\sum_{k=1}^{6} 2\cdot 3^{k-1}$.

**Answer:** 728
**Explain:** First term $2$, ratio $3$, six terms: $2 \cdot \dfrac{3^6 - 1}{2} = 728$.

---

:: id=geometric-series-finite-sum-07 kp=geometric-series-finite-sum d=3
? A geometric series has first term $6$, last term $1458$ and common ratio $3$. Find its sum.

**Answer:** 2184
**Explain:** Use $S = \dfrac{rl - a}{r - 1} = \dfrac{3 \cdot 1458 - 6}{2} = 2184$.
**Solution:**
**Step:** Multiplying the series by $r$ shifts every term one place, so $S\,r - S = r\,l - a$ where $l$ is the last term.
**Step:** $2S = 4374 - 6 = 4368$.
**Step:** $S = 2184$.

---

:: id=geometric-series-finite-sum-08 kp=geometric-series-finite-sum d=3
? A geometric sequence has $a_2 = 12$ and $a_5 = 96$. Find $S_7$.

**Answer:** 762
**Explain:** $r^3 = 8$ so $r = 2$, $a_1 = 6$, and $S_7 = 6(2^7 - 1) = 762$.
**Solution:**
**Step:** $a_5 / a_2 = r^3 = 8$, so $r = 2$.
**Step:** $a_1 = 12 / 2 = 6$.
**Step:** $S_7 = 6(127) = 762$.

---

:: id=geometric-series-finite-sum-09 kp=geometric-series-finite-sum d=3
? Evaluate $\displaystyle\sum_{k=3}^{8} 2^{k}$.

**Answer:** 504
**Explain:** The first term is $2^3 = 8$, ratio $2$, six terms: $8\,(2^6 - 1) = 504$.
**Solution:**
**Step:** The index starts at $3$, so the first term is $8$, not $2$ or $1$.
**Step:** The number of terms is $8 - 3 + 1 = 6$.
**Step:** $S = 8 \cdot \dfrac{2^6 - 1}{2 - 1} = 504$.

---

:: id=geometric-series-finite-sum-10 kp=geometric-series-finite-sum d=3
? Evaluate $\displaystyle\sum_{k=0}^{5} 8\left(-\tfrac12\right)^{k}$. Give an exact fraction.

**Answer:** \frac{21}{4}
**Explain:** $\dfrac{8\bigl(1 - (-1/2)^6\bigr)}{1 + 1/2} = \dfrac{8 \cdot 63/64}{3/2} = \tfrac{21}{4}$.
**Solution:**
**Step:** $a = 8$, $r = -\tfrac12$, six terms ($k = 0$ to $5$).
**Step:** $r^6 = \tfrac{1}{64}$, so $1 - r^6 = \tfrac{63}{64}$ and $1 - r = \tfrac32$.
**Step:** $S = 8 \cdot \tfrac{63}{64} \cdot \tfrac23 = \tfrac{21}{4}$.

---

:: id=geometric-series-finite-sum-11 kp=geometric-series-finite-sum d=4
? A savings plan puts away \$100 on day $1$ and doubles the amount every day. What is the total after $12$ days, in dollars?

**Answer:** 409500
**Explain:** $100\,(2^{12} - 1) = 100 \cdot 4095 = 409500$.
**Solution:**
**Step:** The daily amounts form a geometric sequence with $a = 100$, $r = 2$.
**Step:** Twelve days means $n = 12$.
**Step:** $S_{12} = 100(4096 - 1) = 409500$.

---

:: id=geometric-series-finite-sum-12 kp=geometric-series-finite-sum d=4
? Find the smallest $n$ for which $1 + 2 + 4 + \cdots + 2^{n-1}$ exceeds $1000$.

**Answer:** 10
**Explain:** The sum is $2^n - 1$, which first exceeds $1000$ when $2^n = 1024$, so $n = 10$.
**Solution:**
**Step:** $S_n = 2^n - 1$.
**Step:** $2^9 - 1 = 511$ is too small.
**Step:** $2^{10} - 1 = 1023 > 1000$, so $n = 10$.

---

:: id=geometric-series-finite-sum-13 kp=geometric-series-finite-sum d=4
? A geometric series has first term $3$ and common ratio $3$. Its running total after $n$ terms is $29523$. Find $n$.

**Answer:** 9
**Explain:** $S_n = 3(3^n - 1)/2 = 29523$ gives $3^n = 19683 = 3^9$.
**Solution:**
**Step:** $S_n = \dfrac{3(3^n - 1)}{2} = 29523$.
**Step:** $3^n - 1 = 19682$, so $3^n = 19683$.
**Step:** $19683 = 3^9$, so $n = 9$.

---

:: id=geometric-series-finite-sum-14 kp=geometric-series-finite-sum d=4
? Evaluate $\displaystyle\sum_{k=0}^{5} \bigl(2^{k} + 3k\bigr)$.

**Answer:** 108
**Explain:** Geometric part $63$ plus arithmetic part $3(0 + 1 + 2 + 3 + 4 + 5) = 45$.
**Solution:**
**Step:** Split the sum: $\sum 2^k + 3\sum k$.
**Step:** $\sum_{k=0}^{5} 2^k = 63$ and $\sum_{k=0}^{5} k = 15$.
**Step:** $63 + 45 = 108$.

---

:: id=geometric-series-finite-sum-15 kp=geometric-series-finite-sum d=5
? A geometric sequence has a positive ratio. Its running total is $12$ after two terms and $60$ after four terms. Find the running total after six terms.

**Answer:** 252
**Explain:** $S_4 = S_2(1 + r^2)$ gives $r = 2$, then $a = 4$ and $S_6 = 4 \cdot 63 = 252$.
**Solution:**
**Step:** The last two of four terms equal $r^2$ times the first two, so $S_4 = S_2(1 + r^2)$.
**Step:** $60 = 12(1 + r^2)$ gives $r^2 = 4$ and $r = 2$ (positive).
**Step:** $a(1 + 2) = 12$ gives $a = 4$; $S_6 = 4(2^6 - 1) = 252$.

---

:: id=finite-series-rules-01 kp=finite-series-rules d=1
? Evaluate $\displaystyle\sum_{k=1}^{10} 4$.

**Answer:** 40
**Explain:** Ten copies of $4$.

---

:: id=finite-series-rules-02 kp=finite-series-rules d=1
? Given $\displaystyle\sum_{k=1}^{5} k = 15$, evaluate $\displaystyle\sum_{k=1}^{5} 3k$.

**Answer:** 45
**Explain:** Pull out the constant: $3 \cdot 15 = 45$.

---

:: id=finite-series-rules-03 kp=finite-series-rules d=1
? Given $\displaystyle\sum_{k=1}^{8} a_k = 20$, evaluate $\displaystyle\sum_{k=1}^{8} 5a_k$.

**Answer:** 100
**Explain:** $5 \cdot 20 = 100$.

---

:: id=finite-series-rules-04 kp=finite-series-rules d=2
? Evaluate $\displaystyle\sum_{k=3}^{10} 7$.

**Answer:** 56
**Explain:** The index runs over $10 - 3 + 1 = 8$ values, so the sum is $8 \cdot 7 = 56$.

---

:: id=finite-series-rules-05 kp=finite-series-rules d=2
? Given $\displaystyle\sum_{k=1}^{6} a_k = 12$ and $\displaystyle\sum_{k=1}^{6} b_k = 5$, evaluate $\displaystyle\sum_{k=1}^{6} (2a_k - 3b_k)$.

**Answer:** 9
**Explain:** $2(12) - 3(5) = 9$.

---

:: id=finite-series-rules-06 kp=finite-series-rules d=2
? Evaluate $\displaystyle\sum_{k=1}^{20} (k + 4)$.

**Answer:** 290
**Explain:** $\sum k = 210$ and $\sum 4 = 80$, total $290$.

---

:: id=finite-series-rules-07 kp=finite-series-rules d=2
? Given $\displaystyle\sum_{k=1}^{10} k^2 = 385$, evaluate $\displaystyle\sum_{k=1}^{10} 2k^2$.

**Answer:** 770
**Explain:** $2 \cdot 385 = 770$.

---

:: id=finite-series-rules-08 kp=finite-series-rules d=3
? Evaluate $\displaystyle\sum_{k=1}^{12} (3k^2 - 2k + 1)$, given $\sum_{k=1}^{12} k^2 = 650$ and $\sum_{k=1}^{12} k = 78$.

**Answer:** 1806
**Explain:** $3(650) - 2(78) + 12 = 1950 - 156 + 12 = 1806$.
**Solution:**
**Step:** Split into three sums and pull out constants.
**Step:** $3\sum k^2 = 1950$ and $2\sum k = 156$.
**Step:** The constant $1$ over $12$ terms is $12$, so $1950 - 156 + 12 = 1806$.

---

:: id=finite-series-rules-09 kp=finite-series-rules d=3
? Evaluate $\displaystyle\sum_{k=1}^{6} (2^k - 5)$.

**Answer:** 96
**Explain:** $\sum 2^k = 126$ and $\sum 5 = 30$, so $126 - 30 = 96$.
**Solution:**
**Step:** $\sum_{k=1}^{6} 2^k = 2(2^6 - 1) = 126$.
**Step:** $\sum_{k=1}^{6} 5 = 30$.
**Step:** $126 - 30 = 96$.

---

:: id=finite-series-rules-10 kp=finite-series-rules d=3
? Given $\displaystyle\sum_{k=1}^{9} a_k = 30$ and $\displaystyle\sum_{k=1}^{9} (a_k + c) = 57$, find the constant $c$.

**Answer:** 3
**Explain:** The second sum is $30 + 9c = 57$, so $c = 3$.
**Solution:**
**Step:** $\sum (a_k + c) = \sum a_k + 9c$.
**Step:** $30 + 9c = 57$.
**Step:** $c = 3$.

---

:: id=finite-series-rules-11 kp=finite-series-rules d=3
? Given $\displaystyle\sum_{k=1}^{20} a_k = 50$ and $\displaystyle\sum_{k=1}^{10} a_k = 18$, find $\displaystyle\sum_{k=11}^{20} a_k$.

**Answer:** 32
**Explain:** Subtract the first ten terms from all twenty: $50 - 18 = 32$.
**Solution:**
**Step:** The terms $k = 1$ to $20$ split into $k = 1$ to $10$ and $k = 11$ to $20$.
**Step:** So $\sum_{11}^{20} = 50 - 18$.
**Step:** $32$.

---

:: id=finite-series-rules-12 kp=finite-series-rules d=3
? Which statement is true for all sequences $a_k$ and $b_k$?

1. $\displaystyle\sum_{k=1}^{n} a_k b_k = \Bigl(\sum a_k\Bigr)\Bigl(\sum b_k\Bigr)$ {mistake=product-of-sums}
2. $\displaystyle\sum_{k=1}^{n} (a_k + b_k) = \sum a_k + \sum b_k$
3. $\displaystyle\sum_{k=1}^{n} (a_k + 3) = \sum a_k + 3$ {mistake=constant-summed-once}
4. $\displaystyle\sum_{k=1}^{n} a_k^2 = \Bigl(\sum a_k\Bigr)^2$ {mistake=product-of-sums}
5. $\displaystyle\sum_{k=1}^{n} \frac{a_k}{b_k} = \frac{\sum a_k}{\sum b_k}$ {mistake=product-of-sums}

**Correct:** 2
**Explain:** Only sums and constant multiples split. Option 3 forgets that $3$ is added $n$ times, giving $\sum a_k + 3n$.

---

:: id=finite-series-rules-13 kp=finite-series-rules d=4
? Given $\displaystyle\sum_{k=1}^{10} (2a_k + 3) = 100$, find $\displaystyle\sum_{k=1}^{10} a_k$.

**Answer:** 35
**Explain:** $2\sum a_k + 30 = 100$, so $\sum a_k = 35$.
**Solution:**
**Step:** Split: $2\sum a_k + 10 \cdot 3 = 100$.
**Step:** $2\sum a_k = 70$.
**Step:** $\sum a_k = 35$.

---

:: id=finite-series-rules-14 kp=finite-series-rules d=4
? Evaluate $\displaystyle\sum_{k=2}^{5} k^2 - \sum_{k=1}^{4} k^2$.

**Answer:** 24
**Explain:** The terms $k = 2, 3, 4$ cancel, leaving $5^2 - 1^2 = 24$.
**Solution:**
**Step:** Both sums contain $2^2 + 3^2 + 4^2$.
**Step:** The first sum has an extra $5^2$ and the second an extra $1^2$.
**Step:** $25 - 1 = 24$.

---

:: id=finite-series-rules-15 kp=finite-series-rules d=4
? A sequence has running total $S_n = n^2 + 2n$ after $n$ terms. Evaluate $\displaystyle\sum_{k=1}^{10} (a_k + 1)$.

**Answer:** 130
**Explain:** $\sum a_k = S_{10} = 120$ and the constant adds $10$.
**Solution:**
**Step:** $\sum_{k=1}^{10} a_k = S_{10} = 100 + 20 = 120$.
**Step:** $\sum_{k=1}^{10} 1 = 10$.
**Step:** $120 + 10 = 130$.

---

:: id=finite-series-rules-16 kp=finite-series-rules d=5
? Find the positive integer $n$ with $\displaystyle\sum_{k=1}^{n} (2k + 1) = 399$.

**Answer:** 19
**Explain:** $\sum (2k+1) = n(n+1) + n = n^2 + 2n$, and $n^2 + 2n = 399$ gives $n = 19$.
**Solution:**
**Step:** Split: $2\sum k + n = n(n+1) + n = n^2 + 2n$.
**Step:** $n^2 + 2n - 399 = 0$, so $(n - 19)(n + 21) = 0$.
**Step:** $n$ is positive, so $n = 19$.
