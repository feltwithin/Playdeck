:: id=sigma-notation-01 kp=sigma-notation d=1
? The arithmetic series

$4 + 9 + 14 + 19 + 24$

is written $\displaystyle\sum_{n=1}^{5} a_n$. Give the general term $a_n$ as an expression in $n$.

**Answer:** 5n-1

**Solution:**
**Step:** We need the rule that produces each term from its position $n$. The terms rise by the same amount each time, so this is an arithmetic series and the rule is $a_n = a_1 + (n-1)d$.
**Step:** Read the two ingredients from the list: the first term is $a_1 = 4$, and the common difference is $d = 9 - 4 = 5$.
**Step:** Substitute and expand so that $n$ appears once: $a_n = 4 + (n-1)(5) = 4 + 5n - 5 = 5n - 1$.
**Step:** Check the ends of the list: $n = 1$ gives $5 - 1 = 4$, the first term, and $n = 5$ gives $25 - 1 = 24$, the last term.

---

:: id=sigma-notation-02 kp=sigma-notation d=1
? The arithmetic series

$-2 - 5 - 8 - 11 - 14 - 17$

is written $\displaystyle\sum_{n=1}^{6} a_n$. Give the general term $a_n$ as an expression in $n$.

**Answer:** 1-3n

**Solution:**
**Step:** The terms are going down by the same amount each step, so the series is arithmetic and the general term is $a_n = a_1 + (n-1)d$.
**Step:** The first term is $a_1 = -2$. The difference is the second term minus the first: $d = -5 - (-2) = -3$.
**Step:** Substitute and expand: $a_n = -2 + (n-1)(-3) = -2 - 3n + 3 = 1 - 3n$.
**Step:** Check both ends: $n = 1$ gives $1 - 3 = -2$ and $n = 6$ gives $1 - 18 = -17$, which match the first and last terms.

---

:: id=sigma-notation-03 kp=sigma-notation d=2
? The arithmetic series

$15 + 11 + 7 + 3 - 1 - 5 - 9$

is written $\displaystyle\sum_{n=1}^{7} a_n$. Give the general term $a_n$ as an expression in $n$.

**Answer:** 19-4n

**Solution:**
**Step:** The values drop by a fixed amount each time, so this is an arithmetic series and we use $a_n = a_1 + (n-1)d$.
**Step:** The first term is $a_1 = 15$ and the difference is $d = 11 - 15 = -4$. The difference is negative because the terms are decreasing.
**Step:** Substitute and expand: $a_n = 15 + (n-1)(-4) = 15 - 4n + 4 = 19 - 4n$.
**Step:** Check the last term: $n = 7$ gives $19 - 28 = -9$, which is the final number in the list. The sign change at the middle of the list also looks right, since $n = 4$ gives $3$ and $n = 5$ gives $-1$.

---

:: id=sigma-notation-04 kp=sigma-notation d=2
? The arithmetic series

$\dfrac12 + \dfrac52 + \dfrac92 + \dfrac{13}{2} + \dfrac{17}{2}$

is written $\displaystyle\sum_{n=1}^{5} a_n$. Give the general term $a_n$ as an expression in $n$.

**Answer:** 2n-\frac32

**Solution:**
**Step:** The fractions all share the denominator $2$, and the numerators rise by $4$ each time, so the series is arithmetic. We use $a_n = a_1 + (n-1)d$.
**Step:** The first term is $a_1 = \frac12$ and the difference is $d = \frac52 - \frac12 = 2$.
**Step:** Substitute: $a_n = \frac12 + (n-1)(2) = \frac12 + 2n - 2$. Combine the constants, $\frac12 - 2 = -\frac32$, to get $a_n = 2n - \frac32$.
**Step:** Check with the last term: $n = 5$ gives $10 - \frac32 = \frac{17}{2}$, as listed.

---

:: id=sigma-notation-05 kp=sigma-notation d=3
? The arithmetic series

$0.8 + 1.3 + 1.8 + 2.3 + 2.8$

is written $\displaystyle\sum_{n=1}^{5} a_n$. Give the general term $a_n$ as a fraction expression in $n$.

**Answer:** \frac{n}{2}+\frac{3}{10}

**Solution:**
**Step:** Each term is $0.5$ more than the one before, so the series is arithmetic and we use $a_n = a_1 + (n-1)d$.
**Step:** The first term is $a_1 = 0.8$ and the difference is $d = 1.3 - 0.8 = 0.5 = \frac12$.
**Step:** Substitute and expand: $a_n = 0.8 + (n-1)(0.5) = 0.8 + 0.5n - 0.5$. The constants combine to $0.3$, so $a_n = 0.5n + 0.3$.
**Step:** As fractions, $0.5 = \frac12$ and $0.3 = \frac{3}{10}$, so $a_n = \frac{n}{2} + \frac{3}{10}$.
**Step:** Check the ends: $n = 1$ gives $0.5 + 0.3 = 0.8$ and $n = 5$ gives $2.5 + 0.3 = 2.8$, both matching the list.

---

:: id=sigma-notation-06 kp=sigma-notation d=2
? The arithmetic series

$4 + 11 + 18 + \cdots + 144$

is written $\displaystyle\sum_{n=1}^{N} (7n - 3)$. Find $N$.

**Answer:** 21

**Solution:**
**Step:** The general term $7n - 3$ is given, so all that is missing is the upper limit $N$. The upper limit is the index of the last term of the list.
**Step:** The last term is $144$, so set the general term at $n = N$ equal to it: $7N - 3 = 144$.
**Step:** Add $3$ to both sides to get $7N = 147$, then divide by $7$ to get $N = 21$.
**Step:** Check the start of the list: $n = 1$ gives $7 - 3 = 4$, the first term, and $n = 2$ gives $11$, the second. So the formula really is the one for this series.

---

:: id=sigma-notation-07 kp=sigma-notation d=2
? The arithmetic series

$40 + 34 + 28 + \cdots - 32$

is written $\displaystyle\sum_{n=1}^{N} (46 - 6n)$. Find $N$.

**Answer:** 13

**Solution:**
**Step:** The general term $46 - 6n$ is given, so we only need the upper limit, which is the index of the last term, $-32$.
**Step:** Set the general term at $n = N$ equal to the last term: $46 - 6N = -32$.
**Step:** Subtract $46$ from both sides: $-6N = -78$. Dividing by $-6$ gives $N = 13$.
**Step:** Check the start: $n = 1$ gives $46 - 6 = 40$, the first term, and $n = 2$ gives $34$. Check the end: $n = 13$ gives $46 - 78 = -32$.

---

:: id=sigma-notation-08 kp=sigma-notation d=3
? The arithmetic series

$-17 - 12 - 7 - \cdots + 33 + 38$

is written $\displaystyle\sum_{n=1}^{N} a_n$. Give the general term $a_n$ as an expression in $n$.

**Answer:** 5n-22

**Solution:**
**Step:** Only the start of the list is needed to find the general term, because the pattern is fixed by the first term and the common difference. The middle and the end are hidden, but they follow the same pattern.
**Step:** The first term is $a_1 = -17$ and the difference is $d = -12 - (-17) = 5$.
**Step:** Substitute and expand: $a_n = -17 + (n-1)(5) = -17 + 5n - 5 = 5n - 22$.
**Step:** Check against the end of the list. If $a_N = 38$ then $5N - 22 = 38$, so $N = 12$, a whole number, which is what we need. The term before it is $n = 11$: $55 - 22 = 33$, the $33$ printed before $38$.

---

:: id=sigma-notation-09 kp=sigma-notation d=3
? The arithmetic series

$9 + 13 + 17 + \cdots + 85$

is written $\displaystyle\sum_{n=1}^{N} a_n$. Give the general term $a_n$ as an expression in $n$.

**Answer:** 4n+5

**Solution:**
**Step:** The terms rise by a fixed amount, so the series is arithmetic. The general term needs only the first term and the difference, so we use the visible start of the list.
**Step:** The first term is $a_1 = 9$ and the difference is $d = 13 - 9 = 4$.
**Step:** Substitute and expand: $a_n = 9 + (n-1)(4) = 9 + 4n - 4 = 4n + 5$.
**Step:** Check that the list really ends at $85$: $4N + 5 = 85$ gives $N = 20$, a whole number. That confirms $85$ is a term of this series and not a slip.

---

:: id=sigma-notation-10 kp=sigma-notation d=4
? The arithmetic series

$-\dfrac72 - 3 - \dfrac52 - \cdots + \dfrac92$

is written $\displaystyle\sum_{n=1}^{N} \dfrac{n - 8}{2}$. Find $N$.

**Answer:** 17

**Solution:**
**Step:** Here the general term $\frac{n-8}{2}$ is given, and the missing piece is the upper limit $N$, the index of the last term $\frac92$.
**Step:** First confirm the formula against the list. At $n = 1$ it gives $\frac{1-8}{2} = -\frac72$, the first term, and at $n = 2$ it gives $\frac{2-8}{2} = -3$, the second. Good.
**Step:** Set the general term at $n = N$ equal to the last term: $\dfrac{N - 8}{2} = \dfrac92$.
**Step:** Multiply both sides by $2$ to get $N - 8 = 9$, so $N = 17$.
**Step:** Check by counting steps: the terms rise by $\frac12$ each time, from $-\frac72$ up to $\frac92$ is a total rise of $8$, which is $16$ steps of $\frac12$, so there are $16 + 1 = 17$ terms.

---

:: id=sigma-notation-11 kp=sigma-notation d=1
? An arithmetic series has $a_1 = 7$ and $a_4 = 22$. Its first $5$ terms are written $\displaystyle\sum_{n=1}^{5} a_n$. Give the general term $a_n$ as an expression in $n$.

**Answer:** 5n+2

**Solution:**
**Step:** The first term is given, so only the common difference is missing. Going from term $1$ to term $4$ is three steps of size $d$.
**Step:** Those three steps add $22 - 7 = 15$, so $d = \dfrac{22 - 7}{4 - 1} = \dfrac{15}{3} = 5$.
**Step:** Substitute into $a_n = a_1 + (n-1)d$: $a_n = 7 + (n-1)(5) = 7 + 5n - 5 = 5n + 2$.
**Step:** Check with the given fourth term: $n = 4$ gives $20 + 2 = 22$.

---

:: id=sigma-notation-12 kp=sigma-notation d=2
? An arithmetic series has $a_3 = 1$ and $a_8 = -14$. Its first $10$ terms are written $\displaystyle\sum_{n=1}^{10} a_n$. Give the general term $a_n$ as an expression in $n$.

**Answer:** 10-3n

**Solution:**
**Step:** We know two terms but neither is the first. Going from term $3$ to term $8$ is five steps of size $d$, and together they change the value by $-14 - 1 = -15$.
**Step:** So $d = \dfrac{a_8 - a_3}{8 - 3} = \dfrac{-15}{5} = -3$.
**Step:** Find the first term. Term $3$ is two steps after term $1$, so $a_3 = a_1 + 2d$, which gives $1 = a_1 - 6$ and $a_1 = 7$.
**Step:** Substitute: $a_n = 7 + (n-1)(-3) = 10 - 3n$. Check both given terms: $n = 3$ gives $1$ and $n = 8$ gives $-14$.

---

:: id=sigma-notation-13 kp=sigma-notation d=2
? An arithmetic series has $a_4 = 22$ and $a_9 = -3$. Its first $12$ terms are written $\displaystyle\sum_{n=1}^{12} a_n$. Give the general term $a_n$ as an expression in $n$.

**Answer:** 42-5n

**Solution:**
**Step:** Two non-adjacent terms are known. Going from term $4$ to term $9$ is five steps of size $d$, and the value falls from $22$ to $-3$, a change of $-25$.
**Step:** So $d = \dfrac{-3 - 22}{9 - 4} = \dfrac{-25}{5} = -5$.
**Step:** Term $4$ is three steps after term $1$, so $a_4 = a_1 + 3d$ gives $22 = a_1 - 15$ and $a_1 = 37$.
**Step:** Substitute: $a_n = 37 + (n-1)(-5) = 42 - 5n$. Check: $n = 4$ gives $22$ and $n = 9$ gives $-3$.

---

:: id=sigma-notation-14 kp=sigma-notation d=3
? An arithmetic series has $a_6 = -4$ and $a_{10} = -16$. Its first $14$ terms are written $\displaystyle\sum_{n=1}^{14} a_n$. Give the general term $a_n$ as an expression in $n$.

**Answer:** 14-3n

**Solution:**
**Step:** Two terms are known, and the common difference is the change between them divided by the number of steps. From term $6$ to term $10$ is four steps.
**Step:** The value changes by $-16 - (-4) = -12$, so $d = \dfrac{-12}{4} = -3$.
**Step:** To get back to the first term, step back five places from term $6$: $a_1 = a_6 - 5d = -4 + 15 = 11$.
**Step:** Substitute: $a_n = 11 + (n-1)(-3) = 14 - 3n$.
**Step:** Check both given terms: $n = 6$ gives $14 - 18 = -4$ and $n = 10$ gives $14 - 30 = -16$.

---

:: id=sigma-notation-15 kp=sigma-notation d=4
? An arithmetic series has $a_2 = 3$ and $a_6 = 8$. Its first $9$ terms are written $\displaystyle\sum_{n=1}^{9} a_n$. Give the general term $a_n$ as an expression in $n$.

**Answer:** \frac{5n}{4}+\frac12

**Solution:**
**Step:** Two terms are known, so we can find the difference by dividing the change by the number of steps. The difference will not be a whole number this time.
**Step:** From term $2$ to term $6$ is four steps and the value rises by $8 - 3 = 5$, so $d = \dfrac{5}{4}$.
**Step:** Term $2$ is one step after term $1$, so $a_1 = a_2 - d = 3 - \dfrac54 = \dfrac74$.
**Step:** Substitute and expand: $a_n = \dfrac74 + (n-1)\dfrac54 = \dfrac74 + \dfrac{5n}{4} - \dfrac54 = \dfrac{5n}{4} + \dfrac12$.
**Step:** Check both given terms: $n = 2$ gives $\frac{10}{4} + \frac12 = 3$ and $n = 6$ gives $\frac{30}{4} + \frac12 = 8$.

---

:: id=sigma-notation-16 kp=sigma-notation d=1
? The geometric series

$3 + 6 + 12 + 24 + 48$

is written $\displaystyle\sum_{n=1}^{5} a_n$. Give the general term $a_n$ as an expression in $n$.

**Answer:** 3\cdot2^{n-1}

**Solution:**
**Step:** Each term is twice the one before, so the series is geometric and the general term is $a_n = a_1 r^{\,n-1}$.
**Step:** The first term is $a_1 = 3$ and the common ratio is $r = \dfrac{6}{3} = 2$.
**Step:** Substitute: $a_n = 3 \cdot 2^{\,n-1}$.
**Step:** Check the last term: $n = 5$ gives $3 \cdot 2^4 = 48$, as listed.

---

:: id=sigma-notation-17 kp=sigma-notation d=1
? The geometric series

$2 + \dfrac23 + \dfrac29 + \dfrac{2}{27}$

is written $\displaystyle\sum_{n=1}^{4} a_n$. Give the general term $a_n$ as an expression in $n$.

**Answer:** 2\left(\frac13\right)^{n-1}

**Solution:**
**Step:** The terms shrink by the same factor each time, so the series is geometric and $a_n = a_1 r^{\,n-1}$.
**Step:** The first term is $a_1 = 2$ and the ratio is $r = \dfrac{2/3}{2} = \dfrac13$.
**Step:** Substitute: $a_n = 2\left(\dfrac13\right)^{n-1}$.
**Step:** Check the last term: $n = 4$ gives $2 \cdot \frac{1}{27} = \frac{2}{27}$, as listed.

---

:: id=sigma-notation-18 kp=sigma-notation d=2
? The geometric series

$5 + 20 + 80 + 320 + 1280$

is written $\displaystyle\sum_{n=1}^{5} c \cdot 4^{\,n}$. Find $c$.

**Answer:** \frac54

**Solution:**
**Step:** The exponent is on $n$ alone, not on $n - 1$, so the number $c$ is not the first term. We convert using $a_1 r^{\,n-1} = \dfrac{a_1}{r}\, r^{\,n}$.
**Step:** The first term is $a_1 = 5$ and the ratio is $r = \dfrac{20}{5} = 4$.
**Step:** So $c = \dfrac{a_1}{r} = \dfrac54$.
**Step:** Check: at $n = 1$ the formula gives $\frac54 \cdot 4 = 5$, the first term, and at $n = 2$ it gives $\frac54 \cdot 16 = 20$, the second.

---

:: id=sigma-notation-19 kp=sigma-notation d=2
? The geometric series

$12 + 6 + 3 + \dfrac32 + \dfrac34$

is written $\displaystyle\sum_{n=1}^{5} c \left(\dfrac12\right)^{n}$. Find $c$.

**Answer:** 24

**Solution:**
**Step:** The exponent sits on $n$ alone, so we use $a_1 r^{\,n-1} = \dfrac{a_1}{r}\, r^{\,n}$ to find the constant $c$.
**Step:** The first term is $a_1 = 12$ and the ratio is $r = \dfrac{6}{12} = \dfrac12$.
**Step:** So $c = \dfrac{a_1}{r} = \dfrac{12}{1/2} = 24$, because dividing by $\frac12$ doubles the number.
**Step:** Check: at $n = 1$ the formula gives $24 \cdot \frac12 = 12$, and at $n = 2$ it gives $24 \cdot \frac14 = 6$.

---

:: id=sigma-notation-20 kp=sigma-notation d=2
? The geometric series

$4 - 12 + 36 - 108 + 324$

is written $\displaystyle\sum_{n=1}^{5} c\,(-3)^{n}$. Find $c$.

**Answer:** -\frac43

**Solution:**
**Step:** The signs alternate, so the common ratio is negative, and the exponent sits on $n$ alone, so $c$ is not the first term. We convert with $a_1 r^{\,n-1} = \dfrac{a_1}{r}\, r^{\,n}$.
**Step:** The first term is $a_1 = 4$ and the ratio is $r = \dfrac{-12}{4} = -3$.
**Step:** So $c = \dfrac{a_1}{r} = \dfrac{4}{-3} = -\dfrac43$.
**Step:** Check the signs: $n = 1$ gives $-\frac43 \cdot (-3) = 4$, $n = 2$ gives $-\frac43 \cdot 9 = -12$ and $n = 3$ gives $-\frac43 \cdot (-27) = 36$.

---

:: id=sigma-notation-21 kp=sigma-notation d=3
? The geometric series

$-5 + \dfrac52 - \dfrac54 + \dfrac58$

is written $\displaystyle\sum_{n=1}^{4} c \left(-\dfrac12\right)^{n}$. Find $c$.

**Answer:** 10

**Solution:**
**Step:** The exponent is on $n$ alone, so $c$ is the first term divided by the ratio: $c = \dfrac{a_1}{r}$.
**Step:** The first term is $a_1 = -5$ and the ratio is $r = \dfrac{5/2}{-5} = -\dfrac12$.
**Step:** Divide: $c = \dfrac{-5}{-1/2} = 10$. Dividing by $-\frac12$ multiplies by $-2$, and a negative times a negative is positive.
**Step:** Check: at $n = 1$ the formula gives $10 \cdot \left(-\frac12\right) = -5$, and at $n = 2$ it gives $10 \cdot \frac14 = \frac52$, matching the first two terms.

---

:: id=sigma-notation-22 kp=sigma-notation d=3
? The geometric series

$7 + 14 + 28 + \cdots + 1792$

is written $\displaystyle\sum_{n=1}^{N} 7 \cdot 2^{\,n-1}$. Find $N$.

**Answer:** 9

**Solution:**
**Step:** The last term has index $N$, so we solve for $N$ by setting the general term equal to $1792$: $7 \cdot 2^{\,N-1} = 1792$.
**Step:** Divide both sides by $7$: $2^{\,N-1} = 256$.
**Step:** Write $256$ as a power of $2$ by doubling: $2, 4, 8, 16, 32, 64, 128, 256$ is eight doublings, so $256 = 2^8$.
**Step:** Comparing exponents gives $N - 1 = 8$, so $N = 9$.
**Step:** Check by listing: $7, 14, 28, 56, 112, 224, 448, 896, 1792$ is nine terms.

---

:: id=sigma-notation-23 kp=sigma-notation d=4
? The geometric series

$2048 + 512 + 128 + \cdots + 2$

is written $\displaystyle\sum_{n=1}^{N} 2048 \left(\dfrac14\right)^{n-1}$. Find $N$.

**Answer:** 6

**Solution:**
**Step:** The terms shrink, so the ratio is a fraction. The last term has index $N$, giving the equation $2048\left(\frac14\right)^{N-1} = 2$.
**Step:** Divide by $2048$: $\left(\dfrac14\right)^{N-1} = \dfrac{2}{2048} = \dfrac{1}{1024}$.
**Step:** Write $1024$ as a power of $4$: $4, 16, 64, 256, 1024$ is five multiplications, so $1024 = 4^5$ and $\dfrac{1}{1024} = \left(\dfrac14\right)^5$.
**Step:** Comparing exponents gives $N - 1 = 5$, so $N = 6$.
**Step:** Check by listing: $2048, 512, 128, 32, 8, 2$ is six terms, ending at $2$.

---

:: id=sigma-notation-24 kp=sigma-notation d=4
? The geometric series

$\dfrac1{16} + \dfrac18 + \dfrac14 + \cdots + 8$

is written $\displaystyle\sum_{n=1}^{N} \dfrac1{16} \cdot 2^{\,n-1}$. Find $N$.

**Answer:** 8

**Solution:**
**Step:** The ratio is $r = \dfrac{1/8}{1/16} = 2$, and the last term has index $N$, so we solve $\dfrac{1}{16} \cdot 2^{\,N-1} = 8$.
**Step:** Multiply both sides by $16$: $2^{\,N-1} = 128$.
**Step:** Write $128$ as a power of $2$: it is $2^7$, because $2^7 = 128$.
**Step:** Comparing exponents gives $N - 1 = 7$, so $N = 8$.
**Step:** Check by listing: $\frac1{16}, \frac18, \frac14, \frac12, 1, 2, 4, 8$ is eight terms.

---

:: id=sigma-notation-25 kp=sigma-notation d=5
? The geometric series

$-1458 + 486 - 162 + \cdots - 2$

is written $\displaystyle\sum_{n=1}^{N} (-1458)\left(-\dfrac13\right)^{n-1}$. Find $N$.

**Answer:** 7

**Solution:**
**Step:** The signs alternate, so the ratio is negative: $r = \dfrac{486}{-1458} = -\dfrac13$. The last term has index $N$, so we set $(-1458)\left(-\frac13\right)^{N-1} = -2$.
**Step:** Divide both sides by $-1458$. The two negatives cancel, so $\left(-\dfrac13\right)^{N-1} = \dfrac{-2}{-1458} = \dfrac{1}{729}$.
**Step:** Now $729 = 3^6$, so the right side is $\left(\frac13\right)^6$ and we need $\left(-\frac13\right)^{N-1} = \left(\frac13\right)^6$.
**Step:** The magnitudes agree when $N - 1 = 6$. The sign must also be positive, which needs an even exponent, and $6$ is even, so $N - 1 = 6$ is consistent and $N = 7$.
**Step:** Check by listing: $-1458, 486, -162, 54, -18, 6, -2$ is seven terms, ending at $-2$ with the alternating signs we expected.
