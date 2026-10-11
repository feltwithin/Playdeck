:: id=geometric-sequence-parameter-01 kp=geometric-sequence-parameter d=1
? Let $a_n = 4x\left(\dfrac{6}{x}\right)^{n}$, where $x > 0$.

The sequence converges exactly for the $x$ on one side of a number $c$, and $x = c$ itself is included. Find $c$.

**Answer:** 6

**Solution:**
**Step:** The formula has the shape $a\cdot r^{\,n}$ with first factor $4x$ and common ratio $r = \dfrac6x$. The first factor only scales the terms, so the ratio alone decides convergence.
**Step:** Since $x > 0$, the ratio is positive, so the condition $-1 < r \le 1$ reduces to $\dfrac6x \le 1$.
**Step:** Multiply both sides by $x$, which is positive, so the direction stays: $6 \le x$. The sequence converges exactly for $x \ge 6$, so $c = 6$. At $x = 6$ the ratio is $1$ and the sequence is constant.

---

:: id=geometric-sequence-parameter-02 kp=geometric-sequence-parameter d=1
? Let $a_n = x^2\left(\dfrac{3}{x}\right)^{n}$, where $x > 0$.

The sequence converges exactly for the $x$ on one side of a number $c$, and $x = c$ itself is included. Find $c$.

**Answer:** 3

**Solution:**
**Step:** The formula has the shape $a\cdot r^{\,n}$ with first factor $x^2$ and ratio $r = \dfrac3x$. The factor $x^2$ is just a constant as far as $n$ is concerned.
**Step:** For $x > 0$ the ratio is positive, so convergence needs $0 < \dfrac3x \le 1$, and only the right inequality has content: $\dfrac3x \le 1$.
**Step:** Multiply by $x > 0$: $3 \le x$. So the sequence converges exactly for $x \ge 3$, and $c = 3$.

---

:: id=geometric-sequence-parameter-03 kp=geometric-sequence-parameter d=1
? Let $a_n = 2x\left(\dfrac{1}{x}\right)^{n}$, where $x$ is a positive real number. For which values of $x$ does the sequence converge?

1. $x > 1$
2. $x \ge 1$
3. $0 < x \le 1$
4. $x \ge 2$
5. $x > 0$

**Correct:** 2

**Solution:**
**Step:** The formula has the shape $a\cdot r^{\,n}$ with ratio $r = \dfrac1x$, which is positive because $x > 0$. So the condition is $\dfrac1x \le 1$.
**Step:** Multiply both sides by $x > 0$: $1 \le x$. The sequence converges exactly when $x \ge 1$.
**Step:** The endpoint is included, because at $x = 1$ the ratio is $1$, the sequence is constant ($a_n = 2$), and a constant sequence converges. That rules out option 1, which leaves out $x = 1$.
**Step:** Option 3 is the opposite inequality: for $x = \tfrac12$ the ratio is $2$, which diverges.

---

:: id=geometric-sequence-parameter-04 kp=geometric-sequence-parameter d=2
? Let $a_n = 2x\left(\dfrac{x}{7}\right)^{n}$, where $x > 0$.

The sequence converges exactly for the $x$ on one side of a number $c$, and $x = c$ itself is included. Find $c$.

**Answer:** 7

**Solution:**
**Step:** The formula has the shape $a\cdot r^{\,n}$ with ratio $r = \dfrac x7$. The factor $2x$ is a constant with respect to $n$.
**Step:** For $x > 0$ the ratio is positive, so we need $\dfrac{x}{7} \le 1$.
**Step:** Multiply by $7$: $x \le 7$. Together with $x > 0$, the sequence converges exactly for $0 < x \le 7$, so $c = 7$.
**Step:** Sanity check: at $x = 7$ the ratio is $1$ (converges), at $x = 14$ it is $2$ (diverges), and at $x = 1$ it is $\tfrac17$ (converges). The boundary is in the right place.

---

:: id=geometric-sequence-parameter-05 kp=geometric-sequence-parameter d=2
? Let $a_n = x^3\left(\dfrac{x^2}{64}\right)^{n}$, where $x > 0$.

The sequence converges exactly for the $x$ on one side of a number $c$, and $x = c$ itself is included. Find $c$.

**Answer:** 8

**Solution:**
**Step:** The formula has the shape $a\cdot r^{\,n}$ with first factor $x^3$ and ratio $r = \dfrac{x^2}{64}$. The ratio is positive for $x > 0$, so we need $\dfrac{x^2}{64} \le 1$.
**Step:** Multiply by $64$: $x^2 \le 64$.
**Step:** Since $x > 0$, taking the square root keeps the direction: $x \le 8$. So the sequence converges exactly for $0 < x \le 8$, and $c = 8$.
**Step:** At $x = 8$ the ratio is $\tfrac{64}{64} = 1$, so the sequence is constant and converges, which is why $x = 8$ is included.

---

:: id=geometric-sequence-parameter-06 kp=geometric-sequence-parameter d=2
? Let $a_n = \dfrac{1}{x}\left(\dfrac{x^2}{36}\right)^{n}$, where $x > 0$.

The sequence converges exactly for the $x$ on one side of a number $c$, and $x = c$ itself is included. Find $c$.

**Answer:** 6

**Solution:**
**Step:** The formula has the shape $a\cdot r^{\,n}$ with first factor $\dfrac1x$ and ratio $r = \dfrac{x^2}{36}$. The first factor does not depend on $n$, so it plays no part in convergence.
**Step:** The ratio is positive for $x > 0$, so the condition is $\dfrac{x^2}{36} \le 1$, that is $x^2 \le 36$.
**Step:** For positive $x$ this means $x \le 6$. The sequence converges exactly for $0 < x \le 6$, and $c = 6$.

---

:: id=geometric-sequence-parameter-07 kp=geometric-sequence-parameter d=2
? Let $a_n = \dfrac{x^{\,2n+3}}{x^{\,n-1}}$, where $x$ is a positive real number. For which values of $x$ does the sequence converge?

1. $0 < x \le 1$
2. $0 < x < 1$
3. $x \ge 1$
4. $x \ge 3$
5. $x > 0$

**Correct:** 1

**Solution:**
**Step:** The unknown is in both the top and the bottom, so combine the powers: dividing powers of the same base subtracts exponents, giving $a_n = x^{(2n+3)-(n-1)} = x^{\,n+4}$.
**Step:** Pull the constant part out: $x^{\,n+4} = x^{4}\cdot x^{\,n}$. This is a geometric sequence with ratio $r = x$.
**Step:** For $x > 0$ the ratio is positive, so the condition is $x \le 1$. The sequence converges exactly for $0 < x \le 1$.
**Step:** The endpoint $x = 1$ is included: then $a_n = 1$ for every $n$. Option 2 wrongly leaves it out, and options 3 and 4 have the inequality pointing the wrong way, since for $x = 2$ the powers $2^{\,n}$ grow.

---

:: id=geometric-sequence-parameter-08 kp=geometric-sequence-parameter d=2
? Let $a_n = \dfrac{x^{\,n+2}}{x^{\,3n+1}}$, where $x$ is a positive real number. For which values of $x$ does the sequence converge?

1. $0 < x \le 1$
2. $x \ge 2$
3. $x \ge 1$
4. $x > 1$
5. $x > 0$

**Correct:** 3

**Solution:**
**Step:** Combine the powers of $x$ by subtracting the exponents: $a_n = x^{(n+2)-(3n+1)} = x^{\,1-2n}$.
**Step:** Split the exponent: $x^{\,1-2n} = x\cdot x^{-2n} = x\left(x^{-2}\right)^{n} = x\left(\dfrac{1}{x^2}\right)^{n}$. So the ratio is $r = \dfrac{1}{x^2}$.
**Step:** The ratio is positive, so the condition is $\dfrac{1}{x^2} \le 1$. Multiply by $x^2 > 0$: $1 \le x^2$, and for positive $x$ this means $x \ge 1$.
**Step:** The endpoint $x = 1$ gives $r = 1$, a constant sequence, so it is included. Check with $x = 2$: $r = \tfrac14$ converges, and with $x = \tfrac12$: $r = 4$ diverges.

---

:: id=geometric-sequence-parameter-09 kp=geometric-sequence-parameter d=3
? Let $a_n = \dfrac{x^{\,3n+2}}{9^{\,n}\,x^{\,n-1}}$, where $x > 0$.

The sequence converges exactly for the $x$ on one side of a number $c$, and $x = c$ itself is included. Find $c$.

**Answer:** 3

**Solution:**
**Step:** First combine the powers of $x$: the numerator has $x^{\,3n+2}$ and the denominator has $x^{\,n-1}$, so together they give $x^{(3n+2)-(n-1)} = x^{\,2n+3}$. Now $a_n = \dfrac{x^{\,2n+3}}{9^{\,n}}$.
**Step:** Pull the constant out of the exponent, $x^{\,2n+3} = x^3\left(x^2\right)^{n}$, and merge with the denominator: $a_n = x^3\left(\dfrac{x^2}{9}\right)^{n}$. The ratio is $r = \dfrac{x^2}{9}$.
**Step:** For $x > 0$ the ratio is positive, so the condition is $\dfrac{x^2}{9} \le 1$, that is $x^2 \le 9$, so $x \le 3$.
**Step:** The sequence converges exactly for $0 < x \le 3$, and $c = 3$. Check at the boundary: for $x = 3$ the ratio is $\dfrac{3^2}{9} = 1$, so the sequence is constant and converges, while for $x = 4$ the ratio is $\dfrac{16}{9} > 1$ and it diverges.

---

:: id=geometric-sequence-parameter-10 kp=geometric-sequence-parameter d=4
? Let $a_n = \dfrac{x^{\,n+5}\cdot 64^{\,n}}{x^{\,4n+2}}$, where $x > 0$.

The sequence converges exactly for the $x$ on one side of a number $c$, and $x = c$ itself is included. Find $c$.

**Answer:** 4

**Solution:**
**Step:** Combine the powers of $x$ by subtracting exponents: $\dfrac{x^{\,n+5}}{x^{\,4n+2}} = x^{(n+5)-(4n+2)} = x^{\,3-3n}$. So $a_n = x^{\,3-3n}\cdot 64^{\,n}$.
**Step:** Split the exponent: $x^{\,3-3n} = x^{3}\cdot x^{-3n} = x^3\left(\dfrac{1}{x^{3}}\right)^{n}$. Merging with $64^{\,n}$ gives $a_n = x^{3}\left(\dfrac{64}{x^{3}}\right)^{n}$, so the ratio is $r = \dfrac{64}{x^3}$.
**Step:** The ratio is positive, so the condition is $\dfrac{64}{x^3} \le 1$. Multiply by $x^3 > 0$: $64 \le x^3$, and taking the cube root gives $x \ge 4$.
**Step:** The sequence converges exactly for $x \ge 4$, so $c = 4$. At $x = 4$ the ratio is $\tfrac{64}{64} = 1$, a constant sequence; at $x = 2$ the ratio is $8$, which diverges.

---

:: id=geometric-sequence-parameter-11 kp=geometric-sequence-parameter d=3
? Let $a_n = \dfrac{x^{\,2n-1}}{49^{\,n}}$, where $x > 0$.

The sequence converges exactly for the $x$ on one side of a number $c$, and $x = c$ itself is included. Find $c$.

**Answer:** 7

**Solution:**
**Step:** Split the exponent in the numerator: $x^{\,2n-1} = x^{-1}\cdot\left(x^2\right)^{n}$. So $a_n = \dfrac{1}{x}\cdot\dfrac{\left(x^2\right)^{n}}{49^{\,n}} = \dfrac1x\left(\dfrac{x^2}{49}\right)^{n}$.
**Step:** The ratio is $r = \dfrac{x^2}{49}$, positive for $x > 0$. The first factor $\dfrac1x$ does not involve $n$.
**Step:** The condition is $\dfrac{x^2}{49} \le 1$, so $x^2 \le 49$, and for $x > 0$ this gives $x \le 7$.
**Step:** The sequence converges exactly for $0 < x \le 7$, so $c = 7$. Check: at $x = 7$ the ratio is $\tfrac{49}{49} = 1$, and at $x = 10$ it is $\tfrac{100}{49} > 1$, which diverges.

---

:: id=geometric-sequence-parameter-12 kp=geometric-sequence-parameter d=3
? Let $a_n = \dfrac{x^{\,3n-2}}{8^{\,n}}$, where $x > 0$.

The sequence converges exactly for the $x$ on one side of a number $c$, and $x = c$ itself is included. Find $c$.

**Answer:** 2

**Solution:**
**Step:** Split the exponent in the numerator: $x^{\,3n-2} = x^{-2}\cdot\left(x^{3}\right)^{n}$. So $a_n = \dfrac{1}{x^{2}}\left(\dfrac{x^{3}}{8}\right)^{n}$, and the ratio is $r = \dfrac{x^3}{8}$.
**Step:** For $x > 0$ the ratio is positive, so the condition is $\dfrac{x^3}{8} \le 1$, that is $x^3 \le 8$.
**Step:** Taking the cube root keeps the direction, so $x \le 2$. The sequence converges exactly for $0 < x \le 2$, and $c = 2$.
**Step:** Check at the boundary: for $x = 2$ the ratio is $\tfrac88 = 1$, so the terms are all equal to $\dfrac{1}{4}$. For $x = 3$ the ratio is $\tfrac{27}{8} > 1$, which diverges.

---

:: id=geometric-sequence-parameter-13 kp=geometric-sequence-parameter d=3
? Let $a_n = \dfrac{x^{\,2n+1}}{25^{\,n}}$, where $x$ is a positive real number. For which values of $x$ does the sequence converge?

1. $x \ge 5$
2. $0 < x \le 25$
3. $0 < x \le \sqrt{5}$
4. $0 < x \le 5$
5. $x > 0$

**Correct:** 4

**Solution:**
**Step:** Split the exponent in the numerator: $x^{\,2n+1} = x\cdot\left(x^2\right)^{n}$. Then $a_n = x\left(\dfrac{x^2}{25}\right)^{n}$, a geometric sequence with ratio $r = \dfrac{x^2}{25}$.
**Step:** For $x > 0$ the ratio is positive, so the condition is $\dfrac{x^2}{25} \le 1$, that is $x^2 \le 25$.
**Step:** Taking square roots of positive numbers keeps the direction, so $x \le 5$. The sequence converges exactly for $0 < x \le 5$, which is option 4.
**Step:** Option 2 forgets to take the square root, and option 3 takes the root of $5$ instead of $25$. Check with $x = 5$: the ratio is $\tfrac{25}{25} = 1$, so the endpoint is included.

---

:: id=geometric-sequence-parameter-14 kp=geometric-sequence-parameter d=4
? Let $a_n = \dfrac{x^{\,n+4}\cdot 25^{\,n}}{x^{\,3n+1}}$, where $x > 0$.

The sequence converges exactly for the $x$ on one side of a number $c$, and $x = c$ itself is included. Find $c$.

**Answer:** 5

**Solution:**
**Step:** Combine the powers of $x$: $\dfrac{x^{\,n+4}}{x^{\,3n+1}} = x^{(n+4)-(3n+1)} = x^{\,3-2n}$. So $a_n = x^{\,3-2n}\cdot 25^{\,n}$.
**Step:** Split the exponent, $x^{\,3-2n} = x^{3}\left(\dfrac{1}{x^{2}}\right)^{n}$, and merge with $25^{\,n}$: $a_n = x^{3}\left(\dfrac{25}{x^{2}}\right)^{n}$. The ratio is $r = \dfrac{25}{x^2}$.
**Step:** The ratio is positive, so the condition is $\dfrac{25}{x^2} \le 1$. Multiply by $x^2 > 0$: $25 \le x^2$, and for positive $x$ this means $x \ge 5$.
**Step:** The sequence converges exactly for $x \ge 5$, so $c = 5$. Notice that this time the inequality points toward larger $x$: the ratio has $x$ in the denominator, so making $x$ big makes the ratio small.

---

:: id=geometric-sequence-parameter-15 kp=geometric-sequence-parameter d=4
? Let $a_n = \dfrac{x^{\,4n}}{10000^{\,n}\,x^{3}}$, where $x > 0$.

The sequence converges exactly for the $x$ on one side of a number $c$, and $x = c$ itself is included. Find $c$.

**Answer:** 10

**Solution:**
**Step:** Merge the two powers of $n$ in the fraction: $\dfrac{x^{\,4n}}{10000^{\,n}} = \dfrac{\left(x^{4}\right)^{n}}{10000^{\,n}} = \left(\dfrac{x^{4}}{10000}\right)^{n}$. So $a_n = \dfrac{1}{x^{3}}\left(\dfrac{x^{4}}{10000}\right)^{n}$.
**Step:** The ratio is $r = \dfrac{x^{4}}{10000}$, positive for $x > 0$. The factor $\dfrac{1}{x^3}$ does not involve $n$.
**Step:** The condition is $\dfrac{x^4}{10000} \le 1$, so $x^4 \le 10000 = 10^4$. Taking the fourth root of positive numbers keeps the direction, so $x \le 10$.
**Step:** The sequence converges exactly for $0 < x \le 10$, so $c = 10$. Check: at $x = 10$ the ratio is $\tfrac{10^4}{10^4} = 1$, so the endpoint is included.

---

:: id=geometric-sequence-parameter-16 kp=geometric-sequence-parameter d=5
? Let $a_n = \dfrac{5\,(4x)^{\,n}}{x^{\,3n+1}}$, where $x > 0$.

The sequence converges exactly for the $x$ on one side of a number $c$, and $x = c$ itself is included. Find $c$.

**Answer:** 2

**Solution:**
**Step:** Expand the two pieces that hide a ratio. The numerator has $(4x)^{\,n} = 4^{\,n}x^{\,n}$, and the denominator has $x^{\,3n+1} = x^{\,3n}\cdot x = \left(x^{3}\right)^{n}\cdot x$.
**Step:** Then $a_n = \dfrac{5}{x}\cdot\dfrac{4^{\,n}x^{\,n}}{\left(x^{3}\right)^{n}} = \dfrac5x\left(\dfrac{4x}{x^{3}}\right)^{n} = \dfrac5x\left(\dfrac{4}{x^{2}}\right)^{n}$, after cancelling one $x$ in the bracket. The ratio is $r = \dfrac{4}{x^2}$.
**Step:** The ratio is positive, so the condition is $\dfrac{4}{x^2} \le 1$. Multiply by $x^2 > 0$: $4 \le x^2$, so $x \ge 2$.
**Step:** The sequence converges exactly for $x \ge 2$, and $c = 2$.
**Step:** Check with $x = 2$: $a_n = \dfrac{5\cdot 8^{\,n}}{2^{\,3n+1}} = \dfrac{5\cdot 8^{\,n}}{2\cdot 8^{\,n}} = \dfrac52$, a constant sequence, so it converges.

---

:: id=geometric-sequence-parameter-17 kp=geometric-sequence-parameter d=5
? Let $a_n = \dfrac{(2x)^{\,2n}}{x^{\,n}\,3^{\,n+1}}$, where $x > 0$.

The sequence converges exactly for the $x$ on one side of a number $c$, and $x = c$ itself is included. Give $c$ as an exact fraction.

**Answer:** \frac{3}{4}

**Solution:**
**Step:** Expand the numerator: $(2x)^{\,2n} = \left((2x)^{2}\right)^{n} = \left(4x^{2}\right)^{n}$. Pull the constant out of the denominator: $3^{\,n+1} = 3\cdot 3^{\,n}$. Now $a_n = \dfrac{1}{3}\cdot\dfrac{\left(4x^{2}\right)^{n}}{x^{\,n}\,3^{\,n}}$.
**Step:** The three powers of $n$ merge into one bracket: $\dfrac{4x^{2}}{x\cdot 3} = \dfrac{4x}{3}$ after cancelling one $x$. So $a_n = \dfrac13\left(\dfrac{4x}{3}\right)^{n}$ and the ratio is $r = \dfrac{4x}{3}$.
**Step:** For $x > 0$ the ratio is positive, so the condition is $\dfrac{4x}{3} \le 1$. Multiply by $\dfrac34$: $x \le \dfrac34$.
**Step:** The sequence converges exactly for $0 < x \le \tfrac34$, and $c = \tfrac34$.
**Step:** Check with $x = \tfrac34$: the ratio is $\dfrac{4\cdot\frac34}{3} = 1$, a constant sequence. With $x = 3$ the ratio is $4$, which diverges.

---

:: id=geometric-sequence-parameter-18 kp=geometric-sequence-parameter d=1
? Let $a_n = 3x\left(\dfrac{10}{x}\right)^{n}$, where $x > 0$.

The sequence converges exactly for the $x$ on one side of a number $c$, and $x = c$ itself is included. Find $c$.

**Answer:** 10

**Solution:**
**Step:** The formula has the shape $a\cdot r^{\,n}$ with ratio $r = \dfrac{10}{x}$. The factor $3x$ in front is a constant as far as $n$ goes.
**Step:** The ratio is positive for $x > 0$, so we need $\dfrac{10}{x} \le 1$.
**Step:** Multiply both sides by $x > 0$ to get $10 \le x$. The sequence converges exactly for $x \ge 10$, and $c = 10$.

---

:: id=geometric-sequence-parameter-19 kp=geometric-sequence-parameter d=2
? Let $a_n = 3x\left(\dfrac{x^2}{121}\right)^{n}$, where $x > 0$.

The sequence converges exactly for the $x$ on one side of a number $c$, and $x = c$ itself is included. Find $c$.

**Answer:** 11

**Solution:**
**Step:** The ratio is $r = \dfrac{x^2}{121}$, and the factor $3x$ in front does not depend on $n$.
**Step:** For $x > 0$ the ratio is positive, so the condition is $\dfrac{x^2}{121} \le 1$, that is $x^2 \le 121$.
**Step:** Since $x > 0$, take the square root: $x \le 11$. The sequence converges exactly for $0 < x \le 11$, and $c = 11$.
**Step:** At $x = 11$ the ratio is $1$, so the sequence is constant and converges. That is why the endpoint is included.

---

:: id=geometric-sequence-parameter-20 kp=geometric-sequence-parameter d=4
? Let $a_n = \dfrac{4\,x^{\,2n+1}}{81^{\,n}}$, where $x > 0$.

The sequence converges exactly for the $x$ on one side of a number $c$, and $x = c$ itself is included. Find $c$.

**Answer:** 9

**Solution:**
**Step:** Split the exponent in the numerator: $x^{\,2n+1} = x\cdot\left(x^{2}\right)^{n}$. Then $a_n = 4x\cdot\dfrac{\left(x^{2}\right)^{n}}{81^{\,n}} = 4x\left(\dfrac{x^{2}}{81}\right)^{n}$.
**Step:** The ratio is $r = \dfrac{x^2}{81}$, which is positive for $x > 0$. The factor $4x$ is a constant with respect to $n$.
**Step:** The condition is $\dfrac{x^2}{81} \le 1$, so $x^2 \le 81$, and since $x > 0$ this gives $x \le 9$.
**Step:** The sequence converges exactly for $0 < x \le 9$, so $c = 9$. Check at the boundary: at $x = 9$ the ratio is $\tfrac{81}{81} = 1$, giving the constant sequence $a_n = 36$.
