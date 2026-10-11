:: id=finite-series-rules-01 kp=finite-series-rules d=1
? Given that

$\displaystyle\sum_{i=1}^{9} a_i = 14$

find $\displaystyle\sum_{i=1}^{9} 5a_i$.

**Answer:** 70

**Solution:**
**Step:** Every term of the new sum is $5$ times the matching term of the given sum. A constant multiplier can be pulled out in front of the sigma, which is the constant multiple rule: $\sum c\,a_i = c\sum a_i$.
**Step:** Apply it with $c = 5$: $\displaystyle\sum_{i=1}^{9} 5a_i = 5\sum_{i=1}^{9} a_i$. The limits $1$ to $9$ are the same as in the given sum.
**Step:** Substitute the given value: $5 \cdot 14 = 70$.

---

:: id=finite-series-rules-02 kp=finite-series-rules d=1
? Given that

$\displaystyle\sum_{i=1}^{12} a_i = -5$

find $\displaystyle\sum_{i=1}^{12} (-4a_i)$.

**Answer:** 20

**Solution:**
**Step:** Every term is multiplied by the same constant $-4$, so the constant multiple rule lets us take it outside the sum: $\sum c\,a_i = c\sum a_i$.
**Step:** Apply it with $c = -4$: $\displaystyle\sum_{i=1}^{12} (-4a_i) = -4\sum_{i=1}^{12} a_i$.
**Step:** Substitute the given value: $-4 \cdot (-5) = 20$. A negative times a negative is positive.

---

:: id=finite-series-rules-03 kp=finite-series-rules d=1
? Evaluate $\displaystyle\sum_{i=1}^{58} 1$.

**Answer:** 58

**Solution:**
**Step:** There is no $i$ in the general term, so every term equals $1$. The sum adds the number $1$ to itself once for each index value.
**Step:** The index runs through $1, 2, \ldots, 58$, which is $58$ values, so we add $58$ copies of $1$.
**Step:** In general $\displaystyle\sum_{i=1}^{n} 1 = n$, so the answer is $58$.

---

:: id=finite-series-rules-04 kp=finite-series-rules d=1
? Evaluate $\displaystyle\sum_{i=1}^{20} 9$.

**Answer:** 180

**Solution:**
**Step:** The general term is the constant $9$, so every term is the same and the sum just counts them.
**Step:** Pull the constant out with the constant multiple rule: $\displaystyle\sum_{i=1}^{20} 9 = 9\sum_{i=1}^{20} 1$.
**Step:** The remaining sum is $\sum_{i=1}^{20} 1 = 20$, because there are $20$ terms. So the total is $9 \cdot 20 = 180$.

---

:: id=finite-series-rules-05 kp=finite-series-rules d=2
? Evaluate $\displaystyle\sum_{i=1}^{50} \dfrac35$.

**Answer:** 30

**Solution:**
**Step:** The general term is the constant $\frac35$, so each of the terms is the same number and we only need to count them.
**Step:** Pull the constant out: $\displaystyle\sum_{i=1}^{50} \dfrac35 = \dfrac35 \sum_{i=1}^{50} 1$.
**Step:** The sum of fifty ones is $50$, so the result is $\dfrac35 \cdot 50$.
**Step:** Divide first to keep the numbers small: $50 \div 5 = 10$, then $3 \cdot 10 = 30$.

---

:: id=finite-series-rules-06 kp=finite-series-rules d=2
? Given that

$\displaystyle\sum_{i=1}^{30} a_i = -7$

find $\displaystyle\sum_{i=1}^{30} \dfrac{a_i}{2}$. Give an exact fraction.

**Answer:** -\frac72

**Solution:**
**Step:** Dividing every term by $2$ is the same as multiplying every term by the constant $\frac12$, so the constant multiple rule applies.
**Step:** Pull the constant out: $\displaystyle\sum_{i=1}^{30} \dfrac{a_i}{2} = \dfrac12\sum_{i=1}^{30} a_i$.
**Step:** Substitute the given value: $\dfrac12 \cdot (-7) = -\dfrac72$.

---

:: id=finite-series-rules-07 kp=finite-series-rules d=2
? Given that

$\displaystyle\sum_{i=1}^{18} a_i = 6$

and

$\displaystyle\sum_{i=1}^{18} b_i = -2$

find $\displaystyle\sum_{i=1}^{18} (5a_i + 2b_i)$.

**Answer:** 26

**Solution:**
**Step:** The summand is a sum of two pieces, so first use the sum rule to split it into one sigma for each piece: $\sum (5a_i + 2b_i) = \sum 5a_i + \sum 2b_i$.
**Step:** Pull the constants out of each piece with the constant multiple rule: $5\sum a_i + 2\sum b_i$.
**Step:** Substitute the given values: $5 \cdot 6 + 2 \cdot (-2) = 30 - 4 = 26$.

---

:: id=finite-series-rules-08 kp=finite-series-rules d=2
? Given that

$\displaystyle\sum_{i=1}^{40} a_i = 9$

and

$\displaystyle\sum_{i=1}^{40} b_i = 4$

find $\displaystyle\sum_{i=1}^{40} (a_i + b_i)$.

**Answer:** 13

**Solution:**
**Step:** The summand is a sum of two sequences, so the sum rule applies: the sigma of a sum is the sum of the sigmas.
**Step:** Split it: $\displaystyle\sum_{i=1}^{40} (a_i + b_i) = \sum_{i=1}^{40} a_i + \sum_{i=1}^{40} b_i$. All three sums run over the same limits, $1$ to $40$.
**Step:** Substitute the given values: $9 + 4 = 13$.

---

:: id=finite-series-rules-09 kp=finite-series-rules d=2
? Given that

$\displaystyle\sum_{i=1}^{35} a_i = 11$

and

$\displaystyle\sum_{i=1}^{35} b_i = -6$

find $\displaystyle\sum_{i=1}^{35} (a_i - b_i)$.

**Answer:** 17

**Solution:**
**Step:** A difference is a sum with a minus sign attached: $a_i - b_i = a_i + (-1)b_i$. So the sum rule and the constant multiple rule together split it.
**Step:** Split and pull out the constant: $\displaystyle\sum_{i=1}^{35} (a_i - b_i) = \sum a_i - \sum b_i$.
**Step:** Substitute the given values: $11 - (-6) = 11 + 6 = 17$. Subtracting a negative adds.

---

:: id=finite-series-rules-10 kp=finite-series-rules d=3
? Evaluate $\displaystyle\sum_{i=1}^{64} \left(-\dfrac38\right)$.

**Answer:** -24

**Solution:**
**Step:** The general term is the constant $-\frac38$, so all $64$ terms are equal and the sum is that constant times the number of terms.
**Step:** Pull out the constant: $\displaystyle\sum_{i=1}^{64} \left(-\dfrac38\right) = -\dfrac38 \sum_{i=1}^{64} 1$.
**Step:** The sum of sixty-four ones is $64$, so the result is $-\dfrac38 \cdot 64$.
**Step:** Divide $64$ by $8$ first: $64 \div 8 = 8$, then $-3 \cdot 8 = -24$.

---

:: id=finite-series-rules-11 kp=finite-series-rules d=3
? Given that

$\displaystyle\sum_{i=1}^{25} a_i = 8$

and

$\displaystyle\sum_{i=1}^{25} b_i = -4$

find $\displaystyle\sum_{i=1}^{25} (3a_i - 5b_i + 7)$.

**Answer:** 219

**Solution:**
**Step:** The summand has three pieces: a multiple of $a_i$, a multiple of $b_i$ and a constant. Split with the sum rule into one sigma per piece.
**Step:** That gives $\displaystyle 3\sum a_i - 5\sum b_i + \sum_{i=1}^{25} 7$, after pulling the constants $3$ and $-5$ out.
**Step:** The constant sum counts the terms: $\sum_{i=1}^{25} 7 = 7 \cdot 25 = 175$. It is not just $7$.
**Step:** Substitute the given values: $3(8) - 5(-4) + 175 = 24 + 20 + 175 = 219$.

---

:: id=finite-series-rules-12 kp=finite-series-rules d=3
? Given that

$\displaystyle\sum_{i=1}^{40} s_i = -3$

and

$\displaystyle\sum_{i=1}^{40} t_i = 10$

find $\displaystyle\sum_{i=1}^{40} (2s_i + t_i - 6)$.

**Answer:** -236

**Solution:**
**Step:** Split the summand into its three pieces with the sum rule: $2s_i$, $t_i$ and the constant $-6$.
**Step:** Pull the constants out where there is a factor: $\displaystyle 2\sum s_i + \sum t_i + \sum_{i=1}^{40} (-6)$.
**Step:** The constant sum counts the terms: $\sum_{i=1}^{40} (-6) = -6 \cdot 40 = -240$.
**Step:** Substitute the given values: $2(-3) + 10 + (-240) = -6 + 10 - 240 = -236$.

---

:: id=finite-series-rules-13 kp=finite-series-rules d=3
? Given that

$\displaystyle\sum_{i=1}^{15} a_i = -4$

and

$\displaystyle\sum_{i=1}^{15} b_i = 9$

find $\displaystyle\sum_{i=1}^{15} \left(\dfrac{a_i}{2} - \dfrac{b_i}{3} + 2\right)$.

**Answer:** 25

**Solution:**
**Step:** Dividing by a number is multiplying by a constant fraction, so $\frac{a_i}{2}$ is $\frac12 a_i$ and $\frac{b_i}{3}$ is $\frac13 b_i$. Split into three pieces with the sum rule.
**Step:** Pull the constants out: $\displaystyle \dfrac12\sum a_i - \dfrac13\sum b_i + \sum_{i=1}^{15} 2$.
**Step:** The constant sum counts the terms: $\sum_{i=1}^{15} 2 = 2 \cdot 15 = 30$.
**Step:** Substitute the given values: $\dfrac12(-4) - \dfrac13(9) + 30 = -2 - 3 + 30 = 25$.

---

:: id=finite-series-rules-14 kp=finite-series-rules d=4
? Given that

$\displaystyle\sum_{i=1}^{50} a_i = 120$

and

$\displaystyle\sum_{i=1}^{50} b_i = 30$

find $\displaystyle\sum_{i=1}^{50} \left(\dfrac12 a_i + \dfrac15 b_i - \dfrac32\right)$.

**Answer:** -9

**Solution:**
**Step:** The summand has three pieces, two multiples of known sums and a constant. The sum rule splits it into one sigma per piece.
**Step:** Pull the constants out of the first two: $\displaystyle \dfrac12\sum a_i + \dfrac15\sum b_i + \sum_{i=1}^{50}\left(-\dfrac32\right)$.
**Step:** The constant sum counts the terms: $\sum_{i=1}^{50} \left(-\dfrac32\right) = -\dfrac32 \cdot 50 = -75$.
**Step:** Substitute the given values: $\dfrac12(120) + \dfrac15(30) - 75 = 60 + 6 - 75$.
**Step:** So the result is $-9$. Check the sizes: the first two pieces total $66$, but the constant is added $50$ times and pulls the result below zero.

---

:: id=finite-series-rules-15 kp=finite-series-rules d=4
? Evaluate $\displaystyle\sum_{i=1}^{120} \left(\dfrac13 + \dfrac14\right)$.

**Answer:** 70

**Solution:**
**Step:** The general term does not depend on $i$, so every term is the same number. Combine them: $\dfrac13 + \dfrac14 = \dfrac{4}{12} + \dfrac{3}{12} = \dfrac{7}{12}$.
**Step:** So the sum is $\displaystyle\sum_{i=1}^{120} \dfrac{7}{12} = \dfrac{7}{12}\sum_{i=1}^{120} 1$, by the constant multiple rule.
**Step:** The sum of one hundred and twenty ones is $120$, so the result is $\dfrac{7}{12} \cdot 120$.
**Step:** Divide $120$ by $12$ first: $120 \div 12 = 10$, then $7 \cdot 10 = 70$. Check with the sum rule instead: $\frac13 \cdot 120 + \frac14 \cdot 120 = 40 + 30 = 70$.

---

:: id=finite-series-rules-16 kp=finite-series-rules d=4
? Given that

$\displaystyle\sum_{i=1}^{20} a_i = 34$

find $\displaystyle\sum_{i=1}^{20} \dfrac{a_i + 3}{2}$.

**Answer:** 47

**Solution:**
**Step:** Dividing the whole bracket by $2$ is multiplying each term by the constant $\frac12$, so we can pull $\frac12$ out of the sum first.
**Step:** That gives $\displaystyle\dfrac12\sum_{i=1}^{20} (a_i + 3)$. Now split the inside with the sum rule: $\dfrac12\left(\sum a_i + \sum_{i=1}^{20} 3\right)$.
**Step:** The constant sum counts the terms: $\sum_{i=1}^{20} 3 = 3 \cdot 20 = 60$.
**Step:** Substitute the given value: $\dfrac12 \,(34 + 60) = \dfrac12 \cdot 94 = 47$.

---

:: id=finite-series-rules-17 kp=finite-series-rules d=5
? Given that

$\displaystyle\sum_{i=1}^{12} a_i = 7$

and

$\displaystyle\sum_{i=1}^{12} (a_i + b_i) = 19$

find $\displaystyle\sum_{i=1}^{12} (4a_i - b_i + 1)$.

**Answer:** 28

**Solution:**
**Step:** We are not given $\sum b_i$ directly, but the sum rule links it to the two sums we do have. First recover $\sum b_i$.
**Step:** The sum rule says $\sum (a_i + b_i) = \sum a_i + \sum b_i$, so $19 = 7 + \sum b_i$ and $\sum_{i=1}^{12} b_i = 12$.
**Step:** Now split the target sum into its three pieces and pull the constants out: $\displaystyle 4\sum a_i - \sum b_i + \sum_{i=1}^{12} 1$.
**Step:** The constant piece counts the terms: $\sum_{i=1}^{12} 1 = 12$.
**Step:** Substitute: $4(7) - 12 + 12 = 28$. Notice that the $-12$ from the $b$-sum and the $+12$ from the count cancel, so the result is just $4 \cdot 7$.
