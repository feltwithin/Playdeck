:: id=geometric-series-finite-sum-01 kp=geometric-series-finite-sum d=1
? Find the sum of the first $5$ terms of the geometric series

$4 + 8 + 16 + \cdots$

**Answer:** 124

**Solution:**
**Step:** The question asks for the sum of the first $N$ terms of a geometric series, so we use $S_N = a_1\dfrac{1 - r^N}{1 - r}$, which needs $a_1$, $r$ and $N$.
**Step:** The first term is $a_1 = 4$, the ratio is $r = \dfrac84 = 2$, and $N = 5$.
**Step:** Substitute: $S_5 = 4 \cdot \dfrac{1 - 2^5}{1 - 2} = 4 \cdot \dfrac{1 - 32}{-1} = 4 \cdot \dfrac{-31}{-1} = 4 \cdot 31$.
**Step:** So $S_5 = 124$. Check by adding: $4 + 8 + 16 + 32 + 64 = 124$.

---

:: id=geometric-series-finite-sum-02 kp=geometric-series-finite-sum d=1
? Find the sum of the first $6$ terms of the geometric series

$3 + 12 + 48 + \cdots$

**Answer:** 4095

**Solution:**
**Step:** We want a sum of the first $N$ terms of a geometric series, so we use $S_N = a_1\dfrac{1 - r^N}{1 - r}$.
**Step:** The first term is $a_1 = 3$, the ratio is $r = \dfrac{12}{3} = 4$, and $N = 6$.
**Step:** Substitute: $S_6 = 3 \cdot \dfrac{1 - 4^6}{1 - 4} = 3 \cdot \dfrac{1 - 4096}{-3} = 3 \cdot \dfrac{-4095}{-3}$.
**Step:** The $3$ cancels the $-3$ and the two negatives cancel, so $S_6 = 4095$.

---

:: id=geometric-series-finite-sum-03 kp=geometric-series-finite-sum d=1
? Find the sum of the first $5$ terms of the geometric series

$16 - 8 + 4 - \cdots$

**Answer:** 11

**Solution:**
**Step:** The signs alternate, so the ratio is negative. We still use $S_N = a_1\dfrac{1 - r^N}{1 - r}$.
**Step:** The first term is $a_1 = 16$ and the ratio is $r = \dfrac{-8}{16} = -\dfrac12$. We have $N = 5$.
**Step:** Substitute, keeping the brackets round the negative ratio: $S_5 = 16 \cdot \dfrac{1 - \left(-\frac12\right)^5}{1 + \frac12} = 16 \cdot \dfrac{1 + \frac{1}{32}}{\frac32}$.
**Step:** Simplify: $16 \cdot \dfrac{33}{32} \cdot \dfrac23 = \dfrac{33}{2} \cdot \dfrac23 = 11$. Check by adding: $16 - 8 + 4 - 2 + 1 = 11$.

---

:: id=geometric-series-finite-sum-04 kp=geometric-series-finite-sum d=2
? The sum of the first $8$ terms of the geometric series $3 + 6 + 12 + \cdots$ equals $k\,(1 - 2^8)$. Find $k$.

**Answer:** -3

**Solution:**
**Step:** The sum has the form $S_8 = a_1\dfrac{1 - r^8}{1 - r}$, and the problem has pulled out the factor $(1 - 2^8)$. So $k$ is whatever multiplies $(1 - 2^8)$ in the formula.
**Step:** The first term is $a_1 = 3$ and the ratio is $r = 2$.
**Step:** Substitute: $S_8 = 3 \cdot \dfrac{1 - 2^8}{1 - 2} = \dfrac{3}{-1}\,(1 - 2^8) = -3\,(1 - 2^8)$.
**Step:** Comparing with $k\,(1 - 2^8)$ gives $k = -3$. In general, $k = \dfrac{a_1}{1 - r}$.

---

:: id=geometric-series-finite-sum-05 kp=geometric-series-finite-sum d=2
? The sum of the first $6$ terms of the geometric series $4 - 20 + 100 - \cdots$ equals $k\,(1 - 5^6)$. Find $k$.

**Answer:** \frac23

**Solution:**
**Step:** The sum is $S_6 = a_1\dfrac{1 - r^6}{1 - r}$, and the problem asks us to write it as $k\,(1 - 5^6)$, so $k$ is the factor in front of $(1 - 5^6)$.
**Step:** The first term is $a_1 = 4$ and the ratio is $r = \dfrac{-20}{4} = -5$.
**Step:** Substitute: $S_6 = 4 \cdot \dfrac{1 - (-5)^6}{1 - (-5)} = \dfrac{4}{6}\,\bigl(1 - (-5)^6\bigr)$.
**Step:** The exponent $6$ is even, so $(-5)^6 = 5^6$ and $S_6 = \dfrac46\,(1 - 5^6)$. Hence $k = \dfrac46 = \dfrac23$.

---

:: id=geometric-series-finite-sum-06 kp=geometric-series-finite-sum d=2
? Find $\displaystyle\sum_{n=1}^{6} 2 \cdot 3^{\,n-1}$.

**Answer:** 728

**Solution:**
**Step:** The general term has the form $a_1 r^{\,n-1}$, so this is a geometric series and we can read the parameters from the sigma.
**Step:** The number in front is the first term, $a_1 = 2$. The base of the power is the ratio, $r = 3$. The index runs from $1$ to $6$, so $N = 6$.
**Step:** Substitute: $S_6 = 2 \cdot \dfrac{1 - 3^6}{1 - 3} = 2 \cdot \dfrac{1 - 729}{-2} = 2 \cdot \dfrac{-728}{-2}$.
**Step:** So $S_6 = 728$. Check by adding the terms: $2 + 6 + 18 + 54 + 162 + 486 = 728$.

---

:: id=geometric-series-finite-sum-07 kp=geometric-series-finite-sum d=2
? Find $\displaystyle\sum_{n=1}^{4} \dfrac{1}{3^{\,n-1}}$. Give an exact fraction.

**Answer:** \frac{40}{27}

**Solution:**
**Step:** A power in the denominator can be written as a power with a fractional base: $\dfrac{1}{3^{\,n-1}} = \left(\dfrac13\right)^{n-1}$. So the series is geometric with $a_1 = 1$ and $r = \frac13$.
**Step:** The index runs from $1$ to $4$, so $N = 4$.
**Step:** Substitute: $S_4 = 1 \cdot \dfrac{1 - \left(\frac13\right)^4}{1 - \frac13} = \dfrac{\frac{80}{81}}{\frac23}$.
**Step:** Dividing by $\frac23$ multiplies by $\frac32$: $S_4 = \dfrac{80}{81} \cdot \dfrac32 = \dfrac{40}{27}$. Check by adding: $1 + \frac13 + \frac19 + \frac1{27} = \frac{27 + 9 + 3 + 1}{27} = \frac{40}{27}$.

---

:: id=geometric-series-finite-sum-08 kp=geometric-series-finite-sum d=2
? A geometric series has first term $3$ and common ratio $5$. Find the sum of its first $N$ terms as an expression in $N$.

**Answer:** \frac34\left(5^N-1\right)

**Solution:**
**Step:** The sum of the first $N$ terms is $S_N = a_1\dfrac{1 - r^N}{1 - r}$, and we keep $N$ as a symbol instead of choosing a number.
**Step:** Substitute $a_1 = 3$ and $r = 5$: $S_N = 3 \cdot \dfrac{1 - 5^N}{1 - 5} = \dfrac{3\,(1 - 5^N)}{-4}$.
**Step:** The minus sign in the denominator flips the bracket: $\dfrac{3\,(1 - 5^N)}{-4} = \dfrac{3}{4}\,(5^N - 1)$.
**Step:** Check with $N = 2$: the sum should be $3 + 15 = 18$, and $\frac34(25 - 1) = 18$.

---

:: id=geometric-series-finite-sum-09 kp=geometric-series-finite-sum d=2
? Find the sum of the first $N$ terms of the geometric series

$3 + 21 + 147 + \cdots$

as an expression in $N$.

**Answer:** \frac{7^N-1}{2}

**Solution:**
**Step:** We are given a list, so we have to find the ratio ourselves before we can use $S_N = a_1\dfrac{1 - r^N}{1 - r}$.
**Step:** The first term is $a_1 = 3$ and the ratio is $r = \dfrac{21}{3} = 7$.
**Step:** Substitute: $S_N = 3 \cdot \dfrac{1 - 7^N}{1 - 7} = \dfrac{3\,(1 - 7^N)}{-6} = \dfrac{7^N - 1}{2}$.
**Step:** Check with $N = 3$: $3 + 21 + 147 = 171$, and $\frac{343 - 1}{2} = 171$.

---

:: id=geometric-series-finite-sum-10 kp=geometric-series-finite-sum d=3
? Find the sum of the geometric series

$3 + 12 + 48 + \cdots + 3072$

**Answer:** 4095

**Solution:**
**Step:** The list ends at a last term, not at a number of terms, so we first need $N$. The first term is $a_1 = 3$ and the ratio is $r = \dfrac{12}{3} = 4$.
**Step:** The last term has index $N$, so $3 \cdot 4^{\,N-1} = 3072$. Dividing by $3$ gives $4^{\,N-1} = 1024$.
**Step:** Multiply up to write $1024$ as a power of $4$: $4, 16, 64, 256, 1024$ takes five steps, so $1024 = 4^5$ and $N - 1 = 5$, giving $N = 6$.
**Step:** Substitute: $S_6 = 3 \cdot \dfrac{1 - 4^6}{1 - 4} = 3 \cdot \dfrac{-4095}{-3} = 4095$.

---

:: id=geometric-series-finite-sum-11 kp=geometric-series-finite-sum d=3
? Find the sum of the geometric series

$2 + 6 + 18 + \cdots + 4374$

**Answer:** 6560

**Solution:**
**Step:** The series ends at the last term $4374$ and gives no count, so we first work out $N$. The first term is $a_1 = 2$ and the ratio is $r = 3$.
**Step:** The last term has index $N$: $2 \cdot 3^{\,N-1} = 4374$, so $3^{\,N-1} = 2187$.
**Step:** Multiply up: $3, 9, 27, 81, 243, 729, 2187$ takes seven steps, so $2187 = 3^7$. Hence $N - 1 = 7$ and $N = 8$.
**Step:** Substitute: $S_8 = 2 \cdot \dfrac{1 - 3^8}{1 - 3} = 2 \cdot \dfrac{-6560}{-2} = 6560$.

---

:: id=geometric-series-finite-sum-12 kp=geometric-series-finite-sum d=3
? The first term of a geometric series is $6$, the last term is $1458$, and the common ratio is $3$. Find the sum of the series.

**Answer:** 2184

**Solution:**
**Step:** We have $a_1$, $r$ and the last term, but not the number of terms. Find $N$ first, then use the sum formula.
**Step:** The last term has index $N$, so $6 \cdot 3^{\,N-1} = 1458$, which gives $3^{\,N-1} = 243$.
**Step:** Since $3, 9, 27, 81, 243$ is four multiplications, $243 = 3^5$, so $N - 1 = 5$ and $N = 6$.
**Step:** Substitute: $S_6 = 6 \cdot \dfrac{1 - 3^6}{1 - 3} = 6 \cdot \dfrac{-728}{-2} = 6 \cdot 364 = 2184$.
**Step:** Check by adding: $6 + 18 + 54 + 162 + 486 + 1458 = 2184$.

---

:: id=geometric-series-finite-sum-13 kp=geometric-series-finite-sum d=3
? The second term of a geometric series is $15$ and the third term is $45$. Find the sum of its first $5$ terms.

**Answer:** 605

**Solution:**
**Step:** The sum formula needs $a_1$, $r$ and $N$. The two consecutive terms give the ratio directly, and then the first term follows.
**Step:** The ratio is $r = \dfrac{a_3}{a_2} = \dfrac{45}{15} = 3$.
**Step:** Since $a_2 = a_1 r$, we have $15 = 3a_1$, so $a_1 = 5$.
**Step:** Substitute with $N = 5$: $S_5 = 5 \cdot \dfrac{1 - 3^5}{1 - 3} = 5 \cdot \dfrac{-242}{-2} = 5 \cdot 121 = 605$.
**Step:** Check by listing: $5, 15, 45, 135, 405$ adds to $605$.

---

:: id=geometric-series-finite-sum-14 kp=geometric-series-finite-sum d=3
? The second term of a geometric series is $\dfrac16$ and the third term is $\dfrac1{18}$. Find the sum of its first $5$ terms. Give an exact fraction.

**Answer:** \frac{121}{162}

**Solution:**
**Step:** Two consecutive terms give the ratio, and then the first term follows from the second.
**Step:** The ratio is $r = \dfrac{1/18}{1/6} = \dfrac{6}{18} = \dfrac13$.
**Step:** Since $a_2 = a_1 r$, we have $\dfrac16 = \dfrac{a_1}{3}$, so $a_1 = \dfrac12$.
**Step:** Substitute with $N = 5$: $S_5 = \dfrac12 \cdot \dfrac{1 - \left(\frac13\right)^5}{\frac23} = \dfrac12 \cdot \dfrac{242}{243} \cdot \dfrac32 = \dfrac{242 \cdot 3}{4 \cdot 243}$.
**Step:** Simplify: $\dfrac{726}{972} = \dfrac{121}{162}$. Check by adding with denominator $162$: $\frac{81 + 27 + 9 + 3 + 1}{162} = \frac{121}{162}$.

---

:: id=geometric-series-finite-sum-15 kp=geometric-series-finite-sum d=3
? Find $\displaystyle\sum_{n=1}^{5} 27\left(\dfrac13\right)^{n-1}$. Give an exact fraction.

**Answer:** \frac{121}{3}

**Solution:**
**Step:** The general term has the form $a_1 r^{\,n-1}$, so the series is geometric with first term $a_1 = 27$ and ratio $r = \dfrac13$. The index runs from $1$ to $5$, so $N = 5$.
**Step:** Substitute: $S_5 = 27 \cdot \dfrac{1 - \left(\frac13\right)^5}{1 - \frac13} = 27 \cdot \dfrac{\frac{242}{243}}{\frac23}$.
**Step:** Dividing by $\frac23$ multiplies by $\frac32$: $S_5 = 27 \cdot \dfrac{242}{243} \cdot \dfrac32 = \dfrac{242}{9} \cdot \dfrac32 = \dfrac{121}{3}$.
**Step:** Check by adding: $27 + 9 + 3 + 1 + \frac13 = 40 + \frac13 = \frac{121}{3}$.

---

:: id=geometric-series-finite-sum-16 kp=geometric-series-finite-sum d=3
? Find $\displaystyle\sum_{n=1}^{5} 2 \cdot 3^{\,n}$.

**Answer:** 726

**Solution:**
**Step:** The exponent is $n$ rather than $n - 1$, so the number in front is not the first term. This is the cue to compute the first term from the general term.
**Step:** At $n = 1$ the general term gives $a_1 = 2 \cdot 3^1 = 6$. The ratio is the base of the power, $r = 3$, and $N = 5$.
**Step:** Substitute: $S_5 = 6 \cdot \dfrac{1 - 3^5}{1 - 3} = 6 \cdot \dfrac{-242}{-2} = 6 \cdot 121$.
**Step:** So $S_5 = 726$. Check by adding the terms: $6 + 18 + 54 + 162 + 486 = 726$.

---

:: id=geometric-series-finite-sum-17 kp=geometric-series-finite-sum d=3
? Find $\displaystyle\sum_{n=1}^{4} 8\left(\dfrac34\right)^{n}$. Give an exact fraction.

**Answer:** \frac{525}{32}

**Solution:**
**Step:** The exponent is $n$ rather than $n - 1$, so the first term is the value at $n = 1$, not the number $8$ in front.
**Step:** The first term is $a_1 = 8 \cdot \dfrac34 = 6$, the ratio is $r = \dfrac34$, and $N = 4$.
**Step:** Substitute: $S_4 = 6 \cdot \dfrac{1 - \left(\frac34\right)^4}{1 - \frac34} = 6 \cdot \dfrac{\frac{175}{256}}{\frac14}$, because $\left(\frac34\right)^4 = \frac{81}{256}$ and $1 - \frac{81}{256} = \frac{175}{256}$.
**Step:** Dividing by $\frac14$ multiplies by $4$: $S_4 = 6 \cdot 4 \cdot \dfrac{175}{256} = \dfrac{4200}{256} = \dfrac{525}{32}$.
**Step:** Check by adding: $6 + 4.5 + 3.375 + 2.53125 = 16.40625$, and $\frac{525}{32} = 16.40625$.

---

:: id=geometric-series-finite-sum-18 kp=geometric-series-finite-sum d=3
? Find $\displaystyle\sum_{n=1}^{6} \dfrac{48}{2^{\,n}}$. Give an exact fraction.

**Answer:** \frac{189}{4}

**Solution:**
**Step:** A power of $2$ in the denominator is a power of $\frac12$ in disguise: $\dfrac{48}{2^{\,n}} = 48\left(\dfrac12\right)^{n}$. The exponent is $n$, so the number $48$ is not the first term.
**Step:** The first term is the value at $n = 1$: $a_1 = \dfrac{48}{2} = 24$. The ratio is $r = \dfrac12$ and $N = 6$.
**Step:** Substitute: $S_6 = 24 \cdot \dfrac{1 - \left(\frac12\right)^6}{1 - \frac12} = 24 \cdot \dfrac{\frac{63}{64}}{\frac12} = 48 \cdot \dfrac{63}{64}$.
**Step:** Simplify: $48 \cdot \frac{63}{64} = \frac{3 \cdot 63}{4} = \frac{189}{4}$. Check by adding: $24 + 12 + 6 + 3 + 1.5 + 0.75 = 47.25 = \frac{189}{4}$.

---

:: id=geometric-series-finite-sum-19 kp=geometric-series-finite-sum d=3
? A geometric series has first term $-6$ and common ratio $\dfrac12$. Find the sum of its first $N$ terms as an expression in $N$.

**Answer:** -12\left(1-\left(\frac12\right)^N\right)

**Solution:**
**Step:** Use $S_N = a_1\dfrac{1 - r^N}{1 - r}$ and keep $N$ as a symbol.
**Step:** Substitute $a_1 = -6$ and $r = \frac12$: $S_N = -6 \cdot \dfrac{1 - \left(\frac12\right)^N}{1 - \frac12} = -6 \cdot \dfrac{1 - \left(\frac12\right)^N}{\frac12}$.
**Step:** Dividing by $\frac12$ doubles: $S_N = -12\left(1 - \left(\dfrac12\right)^N\right)$.
**Step:** Check with $N = 2$: the sum should be $-6 - 3 = -9$, and $-12\left(1 - \frac14\right) = -9$.

---

:: id=geometric-series-finite-sum-20 kp=geometric-series-finite-sum d=3
? Find the sum of the first $N$ terms of the geometric series

$243 + 81 + 27 + \cdots$

as an expression in $N$.

**Answer:** \frac{729}{2}\left(1-\left(\frac13\right)^N\right)

**Solution:**
**Step:** We find the ratio from the list and then use $S_N = a_1\dfrac{1 - r^N}{1 - r}$.
**Step:** The first term is $a_1 = 243$ and the ratio is $r = \dfrac{81}{243} = \dfrac13$.
**Step:** Substitute: $S_N = 243 \cdot \dfrac{1 - \left(\frac13\right)^N}{1 - \frac13} = 243 \cdot \dfrac{1 - \left(\frac13\right)^N}{\frac23}$.
**Step:** Dividing by $\frac23$ multiplies by $\frac32$, and $243 \cdot \frac32 = \frac{729}{2}$. So $S_N = \frac{729}{2}\left(1 - \left(\frac13\right)^N\right)$.
**Step:** Check with $N = 2$: $243 + 81 = 324$, and $\frac{729}{2} \cdot \left(1 - \frac19\right) = \frac{729}{2} \cdot \frac89 = 324$.

---

:: id=geometric-series-finite-sum-21 kp=geometric-series-finite-sum d=4
? Find $\displaystyle\sum_{n=0}^{5} 5\left(\dfrac23\right)^{n-1}$, rounded to $3$ decimal places.

**Answer:** 20.525
**Tolerance:** 0.0005

**Solution:**
**Step:** The index starts at $0$, so the first term is the one at $n = 0$ and the number of terms is $5 - 0 + 1 = 6$. The ratio is $r = \frac23$.
**Step:** The first term is $a_0 = 5\left(\dfrac23\right)^{-1} = 5 \cdot \dfrac32 = \dfrac{15}{2}$.
**Step:** Substitute into the sum formula, using $a_0$ as the first term and $N = 6$: $S = \dfrac{15}{2} \cdot \dfrac{1 - \left(\frac23\right)^6}{1 - \frac23} = \dfrac{15}{2} \cdot 3\left(1 - \dfrac{64}{729}\right)$.
**Step:** Simplify: $\dfrac{45}{2} \cdot \dfrac{665}{729} = \dfrac{29925}{1458} \approx 20.5247$.
**Step:** Rounded to $3$ decimal places the sum is $20.525$. Check the size: the first term is $7.5$ and the six terms shrink by a factor $\frac23$ each, so a total near $20$ is believable since $\frac{7.5}{1 - 2/3} = 22.5$ is the limit.

---

:: id=geometric-series-finite-sum-22 kp=geometric-series-finite-sum d=4
? Find $\displaystyle\sum_{n=0}^{4} 6\left(\dfrac12\right)^{n-1}$. Give an exact fraction.

**Answer:** \frac{93}{4}

**Solution:**
**Step:** The index starts at $0$, so the first term is the one at $n = 0$ and there are $4 - 0 + 1 = 5$ terms. The ratio is $r = \frac12$.
**Step:** The first term is $a_0 = 6\left(\dfrac12\right)^{-1} = 12$.
**Step:** Substitute with $a_0$ as the first term and $N = 5$: $S = 12 \cdot \dfrac{1 - \left(\frac12\right)^5}{1 - \frac12} = 12 \cdot \dfrac{\frac{31}{32}}{\frac12} = 24 \cdot \dfrac{31}{32}$.
**Step:** Simplify: $24 \cdot \frac{31}{32} = \frac{3 \cdot 31}{4} = \frac{93}{4}$.
**Step:** Check by listing the five terms: $12, 6, 3, \frac32, \frac34$ add to $\frac{48 + 24 + 12 + 6 + 3}{4} = \frac{93}{4}$.

---

:: id=geometric-series-finite-sum-23 kp=geometric-series-finite-sum d=4
? A geometric series has fifth term $48$ and common ratio $2$. Find the sum of its first $N$ terms as an expression in $N$.

**Answer:** 3\left(2^N-1\right)

**Solution:**
**Step:** We know the ratio but not the first term. Step back from term $5$ using $a_5 = a_1 r^{4}$.
**Step:** Substitute: $48 = a_1 \cdot 2^4 = 16\,a_1$, so $a_1 = 3$.
**Step:** Now use $S_N = a_1\dfrac{1 - r^N}{1 - r}$ with $a_1 = 3$ and $r = 2$: $S_N = 3 \cdot \dfrac{1 - 2^N}{1 - 2} = 3 \cdot \dfrac{1 - 2^N}{-1}$.
**Step:** The $-1$ flips the bracket: $S_N = 3\,(2^N - 1)$.
**Step:** Check with $N = 5$: the terms are $3, 6, 12, 24, 48$, the fifth is $48$ as given, and the sum is $93 = 3\,(32 - 1)$.

---

:: id=geometric-series-finite-sum-24 kp=geometric-series-finite-sum d=4
? A geometric series has fourth term $-54$ and common ratio $3$. Find the sum of its first $N$ terms as an expression in $N$.

**Answer:** 1-3^N

**Solution:**
**Step:** We know the ratio but not the first term, so use $a_4 = a_1 r^{3}$ to find it. Note that the terms are negative, so the first term will be negative too.
**Step:** Substitute: $-54 = a_1 \cdot 3^3 = 27\,a_1$, so $a_1 = -2$.
**Step:** Use $S_N = a_1\dfrac{1 - r^N}{1 - r}$ with $a_1 = -2$ and $r = 3$: $S_N = -2 \cdot \dfrac{1 - 3^N}{1 - 3} = -2 \cdot \dfrac{1 - 3^N}{-2}$.
**Step:** The $-2$ in front cancels the $-2$ below, leaving $S_N = 1 - 3^N$.
**Step:** Check with $N = 4$: the terms are $-2, -6, -18, -54$ and they add to $-80$, and $1 - 81 = -80$.

---

:: id=geometric-series-finite-sum-25 kp=geometric-series-finite-sum d=5
? Find the sum of the geometric series

$64 - 32 + 16 - \cdots + \dfrac14$

Give an exact fraction.

**Answer:** \frac{171}{4}

**Solution:**
**Step:** The series ends at a last term, so we first find $N$. The first term is $a_1 = 64$ and the ratio is $r = \dfrac{-32}{64} = -\dfrac12$.
**Step:** The last term has index $N$: $64\left(-\dfrac12\right)^{N-1} = \dfrac14$, so $\left(-\dfrac12\right)^{N-1} = \dfrac{1}{256}$.
**Step:** Since $256 = 2^8$, the magnitude requires $N - 1 = 8$. The right side is positive, which needs an even exponent, and $8$ is even, so the signs agree and $N = 9$.
**Step:** Substitute: $S_9 = 64 \cdot \dfrac{1 - \left(-\frac12\right)^9}{1 + \frac12} = 64 \cdot \dfrac{1 + \frac{1}{512}}{\frac32}$, because $\left(-\frac12\right)^9 = -\frac{1}{512}$.
**Step:** Simplify: $64 \cdot \dfrac{513}{512} \cdot \dfrac23 = \dfrac{513}{8} \cdot \dfrac23 = \dfrac{513}{12} = \dfrac{171}{4}$.
**Step:** Check by adding the nine terms: $64 - 32 + 16 - 8 + 4 - 2 + 1 - \frac12 + \frac14 = 42.75 = \frac{171}{4}$.
