:: id=arithmetic-series-sum-01 kp=arithmetic-series-sum d=1
? The arithmetic series below has $10$ terms. Find its sum.

$5 + 9 + 13 + \cdots + 41$

**Answer:** 230

**Solution:**
**Step:** We know the first term $a_1 = 5$, the last term $a_{10} = 41$ and the number of terms $N = 10$. That is exactly what the pairing formula $S_N = \frac{N}{2}(a_1 + a_N)$ needs.
**Step:** Substitute: $S_{10} = \dfrac{10}{2}\,(5 + 41)$. The first and last terms pair up to $46$, and so does every other pair.
**Step:** There are $\frac{10}{2} = 5$ pairs, so $S_{10} = 5 \cdot 46 = 230$.
**Step:** Sanity check: the average term is $\frac{5 + 41}{2} = 23$, and $10$ terms of that size give $230$.

---

:: id=arithmetic-series-sum-02 kp=arithmetic-series-sum d=1
? Find the sum of the first $8$ terms of the arithmetic series

$3 + 8 + 13 + \cdots$

**Answer:** 164

**Solution:**
**Step:** The list does not end, so we cannot use the last term. The cue is "first $N$ terms", so we use the form $S_N = \frac{N}{2}\bigl(2a_1 + (N-1)d\bigr)$.
**Step:** Read off the pieces: $a_1 = 3$, the difference is $d = 8 - 3 = 5$, and $N = 8$.
**Step:** Substitute: $S_8 = \dfrac{8}{2}\bigl(2 \cdot 3 + 7 \cdot 5\bigr) = 4\,(6 + 35) = 4 \cdot 41$.
**Step:** So $S_8 = 164$. Check with the last term: $a_8 = 3 + 7 \cdot 5 = 38$, and $\frac{8}{2}(3 + 38) = 164$.

---

:: id=arithmetic-series-sum-03 kp=arithmetic-series-sum d=1
? Find $\displaystyle\sum_{n=1}^{9} (-3n)$.

**Answer:** -135

**Solution:**
**Step:** The general term $-3n$ is linear in $n$, so the series is arithmetic. The sigma gives the number of terms directly: the index runs from $1$ to $9$, so $N = 9$.
**Step:** Find the first and last terms by substituting the two limits: $a_1 = -3(1) = -3$ and $a_9 = -3(9) = -27$.
**Step:** Apply the pairing formula: $S_9 = \dfrac{9}{2}\,(-3 + (-27)) = \dfrac92 \cdot (-30)$.
**Step:** So $S_9 = -135$. The answer is negative because every term is negative.

---

:: id=arithmetic-series-sum-04 kp=arithmetic-series-sum d=2
? Find the sum of the arithmetic series

$-12 - 9 - 6 - \cdots + 30$

**Answer:** 135

**Solution:**
**Step:** We are given the first term $-12$ and the last term $30$ but not the number of terms. We need $N$ first, and then the pairing formula.
**Step:** The difference is $d = -9 - (-12) = 3$, so $a_n = -12 + (n-1)(3) = 3n - 15$.
**Step:** Set the last term equal to $30$: $3N - 15 = 30$, so $3N = 45$ and $N = 15$.
**Step:** Now sum: $S_{15} = \dfrac{15}{2}\,(-12 + 30) = \dfrac{15}{2} \cdot 18 = 135$.
**Step:** Sanity check: the negative terms are cancelled by positive ones from the other end, so the total is the positive terms left over, which is plausible.

---

:: id=arithmetic-series-sum-05 kp=arithmetic-series-sum d=2
? Find the sum of the arithmetic series

$6 + 13 + 20 + \cdots + 104$

**Answer:** 825

**Solution:**
**Step:** The list gives the first term $6$ and the last term $104$ but not the number of terms, so we find $N$ before summing.
**Step:** The difference is $d = 13 - 6 = 7$, so $a_n = 6 + 7(n-1) = 7n - 1$. Setting $7N - 1 = 104$ gives $7N = 105$ and $N = 15$.
**Step:** Use the pairing formula: $S_{15} = \dfrac{15}{2}\,(6 + 104) = \dfrac{15}{2} \cdot 110$.
**Step:** Half of $110$ is $55$, so $S_{15} = 15 \cdot 55 = 825$.

---

:: id=arithmetic-series-sum-06 kp=arithmetic-series-sum d=2
? Find $\displaystyle\sum_{n=0}^{8} (4n - 6)$.

**Answer:** 90

**Solution:**
**Step:** The general term $4n - 6$ is linear, so the series is arithmetic. The index starts at $0$, so the number of terms is $8 - 0 + 1 = 9$, not $8$.
**Step:** Plug in the two limits to get the first and last terms: $a_0 = 4(0) - 6 = -6$ and $a_8 = 4(8) - 6 = 26$.
**Step:** Apply the pairing formula: $S = \dfrac{9}{2}\,(-6 + 26) = \dfrac92 \cdot 20$.
**Step:** So $S = 9 \cdot 10 = 90$. Check the count by listing the indices $0, 1, \ldots, 8$: that is nine values.

---

:: id=arithmetic-series-sum-07 kp=arithmetic-series-sum d=2
? Find $\displaystyle\sum_{n=1}^{20} (2n + 1)$.

**Answer:** 440

**Solution:**
**Step:** The general term $2n + 1$ is linear in $n$, so the terms differ by the constant $2$ and the series is arithmetic. The index runs from $1$ to $20$, so $N = 20$.
**Step:** Substitute the limits: $a_1 = 2(1) + 1 = 3$ and $a_{20} = 2(20) + 1 = 41$.
**Step:** Apply the pairing formula: $S_{20} = \dfrac{20}{2}\,(3 + 41) = 10 \cdot 44$.
**Step:** So $S_{20} = 440$. Check: the average term is $\frac{3 + 41}{2} = 22$, and $20 \cdot 22 = 440$.

---

:: id=arithmetic-series-sum-08 kp=arithmetic-series-sum d=2
? Find the sum of the first $25$ terms of the arithmetic series

$1 + 4 + 7 + \cdots$

**Answer:** 925

**Solution:**
**Step:** The series continues forever and we are asked for the first $25$ terms, so we use $S_N = \frac{N}{2}\bigl(2a_1 + (N-1)d\bigr)$, which needs only the first term, the difference and $N$.
**Step:** Read the pieces: $a_1 = 1$, $d = 4 - 1 = 3$ and $N = 25$.
**Step:** Substitute: $S_{25} = \dfrac{25}{2}\bigl(2 \cdot 1 + 24 \cdot 3\bigr) = \dfrac{25}{2}\,(2 + 72) = \dfrac{25}{2} \cdot 74$.
**Step:** Half of $74$ is $37$, so $S_{25} = 25 \cdot 37 = 925$.

---

:: id=arithmetic-series-sum-09 kp=arithmetic-series-sum d=2
? Find the sum of the first $16$ terms of the arithmetic series

$\dfrac14 + \dfrac34 + \dfrac54 + \cdots$

**Answer:** 64

**Solution:**
**Step:** We have the first term and the number of terms, with no last term, so we use $S_N = \frac{N}{2}\bigl(2a_1 + (N-1)d\bigr)$.
**Step:** Read the pieces: $a_1 = \frac14$, the difference is $d = \frac34 - \frac14 = \frac12$, and $N = 16$.
**Step:** Substitute: $S_{16} = \dfrac{16}{2}\Bigl(2 \cdot \dfrac14 + 15 \cdot \dfrac12\Bigr) = 8\left(\dfrac12 + \dfrac{15}{2}\right) = 8 \cdot 8$.
**Step:** So $S_{16} = 64$. Check with the last term: $a_{16} = \frac14 + 15 \cdot \frac12 = \frac{31}{4}$, and $8\left(\frac14 + \frac{31}{4}\right) = 8 \cdot 8 = 64$.

---

:: id=arithmetic-series-sum-10 kp=arithmetic-series-sum d=2
? An arithmetic series has $a_4 = 17$ and $a_9 = 42$. Find the sum of its first $12$ terms.

**Answer:** 354

**Solution:**
**Step:** The sum formula needs $a_1$ and $d$, but we are given two terms from the middle. We first recover $a_1$ and $d$ from them.
**Step:** From term $4$ to term $9$ is five steps, adding $42 - 17 = 25$ in total, so $d = \dfrac{25}{5} = 5$.
**Step:** Term $4$ is three steps after term $1$, so $a_1 = a_4 - 3d = 17 - 15 = 2$.
**Step:** Now apply the formula with $N = 12$: $S_{12} = \dfrac{12}{2}\bigl(2 \cdot 2 + 11 \cdot 5\bigr) = 6\,(4 + 55) = 6 \cdot 59 = 354$.

---

:: id=arithmetic-series-sum-11 kp=arithmetic-series-sum d=2
? An arithmetic series has $a_1 = 10$ and $a_3 = 4$. Find the sum of its first $14$ terms.

**Answer:** -133

**Solution:**
**Step:** The first term is given, so only the difference is missing. Term $3$ is two steps after term $1$, so $a_3 = a_1 + 2d$.
**Step:** Substituting gives $4 = 10 + 2d$, so $2d = -6$ and $d = -3$.
**Step:** Apply $S_N = \frac{N}{2}\bigl(2a_1 + (N-1)d\bigr)$ with $N = 14$: $S_{14} = \dfrac{14}{2}\bigl(2 \cdot 10 + 13 \cdot (-3)\bigr) = 7\,(20 - 39)$.
**Step:** So $S_{14} = 7 \cdot (-19) = -133$. The sum is negative because the terms fall below zero after the fourth and the later negatives outweigh the early positives.

---

:: id=arithmetic-series-sum-12 kp=arithmetic-series-sum d=3
? Find the sum of the arithmetic series

$50 + 45 + 40 + \cdots - 20$

**Answer:** 225

**Solution:**
**Step:** The series is decreasing and we are given the first and last terms but not the count. We find $N$, and then use $S_N = \frac{N}{2}(a_1 + a_N)$.
**Step:** The difference is $d = 45 - 50 = -5$, so $a_n = 50 + (n-1)(-5) = 55 - 5n$.
**Step:** Set the last term equal to $-20$: $55 - 5N = -20$, so $5N = 75$ and $N = 15$.
**Step:** Apply the pairing formula: $S_{15} = \dfrac{15}{2}\,(50 + (-20)) = \dfrac{15}{2} \cdot 30 = 225$.
**Step:** Sanity check: the average term is $\frac{50 - 20}{2} = 15$, and $15$ terms give $15 \cdot 15 = 225$.

---

:: id=arithmetic-series-sum-13 kp=arithmetic-series-sum d=3
? Find $\displaystyle\sum_{n=0}^{14} (3n - 20)$.

**Answer:** 15

**Solution:**
**Step:** The general term is linear, so this is an arithmetic series. It starts at $n = 0$, so the number of terms is $14 - 0 + 1 = 15$.
**Step:** Substitute the limits to get the first and last terms: $a_0 = -20$ and $a_{14} = 3(14) - 20 = 22$.
**Step:** Apply the pairing formula: $S = \dfrac{15}{2}\,(-20 + 22) = \dfrac{15}{2} \cdot 2$.
**Step:** So $S = 15$. The small result is believable, since the large negative terms at the start are almost cancelled by the large positive terms at the end.

---

:: id=arithmetic-series-sum-14 kp=arithmetic-series-sum d=3
? Find $\displaystyle\sum_{n=1}^{30} \left(\dfrac{n}{2} - 3\right)$. Give an exact fraction.

**Answer:** \frac{285}{2}

**Solution:**
**Step:** The general term $\frac{n}{2} - 3$ is linear in $n$, so the series is arithmetic. The index runs from $1$ to $30$, so $N = 30$.
**Step:** Substitute the limits to get the first and last terms: $a_1 = \frac12 - 3 = -\frac52$ and $a_{30} = 15 - 3 = 12$.
**Step:** Apply the pairing formula: $S_{30} = \dfrac{30}{2}\left(-\dfrac52 + 12\right) = 15 \cdot \dfrac{19}{2}$.
**Step:** So $S_{30} = \dfrac{285}{2}$. Check as a decimal: $15 \cdot 9.5 = 142.5$, which is $\frac{285}{2}$.

---

:: id=arithmetic-series-sum-15 kp=arithmetic-series-sum d=3
? An arithmetic series has $a_3 = -2$ and $a_{11} = 22$. Find the sum of its first $15$ terms.

**Answer:** 195

**Solution:**
**Step:** We need $a_1$ and $d$ to use the sum formula, and the two given terms supply them. From term $3$ to term $11$ is eight steps.
**Step:** The value rises by $22 - (-2) = 24$ over eight steps, so $d = \dfrac{24}{8} = 3$.
**Step:** Term $3$ is two steps after term $1$, so $a_1 = a_3 - 2d = -2 - 6 = -8$.
**Step:** Apply the formula with $N = 15$: $S_{15} = \dfrac{15}{2}\bigl(2(-8) + 14 \cdot 3\bigr) = \dfrac{15}{2}\,(-16 + 42) = \dfrac{15}{2} \cdot 26$.
**Step:** So $S_{15} = 15 \cdot 13 = 195$.

---

:: id=arithmetic-series-sum-16 kp=arithmetic-series-sum d=3
? Find the sum of the first $40$ terms of the arithmetic series

$-7 - \dfrac{11}{2} - 4 - \cdots$

**Answer:** 890

**Solution:**
**Step:** The series is given with no last term and we want the first $40$ terms, so we use $S_N = \frac{N}{2}\bigl(2a_1 + (N-1)d\bigr)$.
**Step:** The first term is $a_1 = -7$ and the difference is $d = -\frac{11}{2} - (-7) = \frac32$. The terms are rising by $1.5$ each step.
**Step:** Substitute with $N = 40$: $S_{40} = \dfrac{40}{2}\Bigl(2(-7) + 39 \cdot \dfrac32\Bigr) = 20\left(-14 + \dfrac{117}{2}\right)$.
**Step:** Combine inside the bracket: $-14 + \frac{117}{2} = \frac{89}{2}$. So $S_{40} = 20 \cdot \frac{89}{2} = 890$.
**Step:** Check with the last term: $a_{40} = -7 + 39 \cdot \frac32 = \frac{103}{2}$, and $20\left(-7 + \frac{103}{2}\right) = 20 \cdot \frac{89}{2} = 890$.

---

:: id=arithmetic-series-sum-17 kp=arithmetic-series-sum d=4
? Find the sum of the arithmetic series

$\dfrac53 + \dfrac83 + \dfrac{11}{3} + \cdots + \dfrac{74}{3}$

**Answer:** 316

**Solution:**
**Step:** The first and last terms are given but not the count. We find $N$ from the last term, then use $S_N = \frac{N}{2}(a_1 + a_N)$.
**Step:** The difference is $d = \frac83 - \frac53 = 1$, so $a_n = \frac53 + (n-1) = n + \frac23$.
**Step:** Set the last term equal to $\frac{74}{3}$: $N + \frac23 = \frac{74}{3}$, so $N = \frac{72}{3} = 24$.
**Step:** Apply the pairing formula: $S_{24} = \dfrac{24}{2}\left(\dfrac53 + \dfrac{74}{3}\right) = 12 \cdot \dfrac{79}{3}$.
**Step:** Simplify: $12 \cdot \frac{79}{3} = 4 \cdot 79 = 316$.

---

:: id=arithmetic-series-sum-18 kp=arithmetic-series-sum d=4
? An arithmetic series has $a_2 = 11$ and $a_5 = -1$. Find the sum of its first $21$ terms.

**Answer:** -525

**Solution:**
**Step:** The sum formula needs the first term and the difference, so we recover them from the two given terms. From term $2$ to term $5$ is three steps.
**Step:** The value changes by $-1 - 11 = -12$ over three steps, so $d = \dfrac{-12}{3} = -4$.
**Step:** Term $2$ is one step after term $1$, so $a_1 = a_2 - d = 11 + 4 = 15$.
**Step:** Apply the formula with $N = 21$: $S_{21} = \dfrac{21}{2}\bigl(2 \cdot 15 + 20 \cdot (-4)\bigr) = \dfrac{21}{2}\,(30 - 80)$.
**Step:** So $S_{21} = \dfrac{21}{2} \cdot (-50) = -525$. The sum is negative because after the first four terms the series keeps falling.

---

:: id=arithmetic-series-sum-19 kp=arithmetic-series-sum d=4
? Find $\displaystyle\sum_{n=0}^{24} \left(\dfrac{3n}{2} + 1\right)$.

**Answer:** 475

**Solution:**
**Step:** The general term is linear, so this is an arithmetic series. The index starts at $0$, so the number of terms is $24 - 0 + 1 = 25$.
**Step:** Substitute the limits to get the first and last terms: $a_0 = 1$ and $a_{24} = \frac{3 \cdot 24}{2} + 1 = 37$.
**Step:** Apply the pairing formula: $S = \dfrac{25}{2}\,(1 + 37) = \dfrac{25}{2} \cdot 38$.
**Step:** Half of $38$ is $19$, so $S = 25 \cdot 19 = 475$.
**Step:** The common trap is to use $24$ as the count. Listing the indices $0, 1, \ldots, 24$ shows there are $25$ of them.

---

:: id=arithmetic-series-sum-20 kp=arithmetic-series-sum d=5
? An arithmetic series has $a_5 = 7$ and $a_{13} = -3$. Find the sum of its first $18$ terms. Give an exact fraction.

**Answer:** \frac{99}{4}

**Solution:**
**Step:** The two given terms are far apart, so the common difference will be a fraction. From term $5$ to term $13$ is eight steps.
**Step:** The value changes by $-3 - 7 = -10$ over eight steps, so $d = \dfrac{-10}{8} = -\dfrac54$.
**Step:** Term $5$ is four steps after term $1$, so $a_1 = a_5 - 4d = 7 + 5 = 12$.
**Step:** Apply $S_N = \frac{N}{2}\bigl(2a_1 + (N-1)d\bigr)$ with $N = 18$: $S_{18} = 9\Bigl(24 + 17 \cdot \bigl(-\tfrac54\bigr)\Bigr) = 9\left(24 - \dfrac{85}{4}\right)$.
**Step:** Simplify the bracket: $24 - \frac{85}{4} = \frac{96 - 85}{4} = \frac{11}{4}$. So $S_{18} = 9 \cdot \frac{11}{4} = \frac{99}{4}$.
**Step:** Check with the last term: $a_{18} = 12 + 17\left(-\frac54\right) = -\frac{37}{4}$, and $9\left(12 - \frac{37}{4}\right) = 9 \cdot \frac{11}{4} = \frac{99}{4}$.
