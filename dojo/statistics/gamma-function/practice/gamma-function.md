:: id=gamma-function-01 kp=gamma-function d=1 section=gamma-function-sec1
? Which of these integrals equal $\Gamma(z)$ for $z > 0$?

I. $\displaystyle\int_0^\infty s^{z}e^{-s}\,ds$

II. $\displaystyle\int_0^\infty x^{z-1}e^{-x}\,dx$

III. $\displaystyle\int_0^\infty s^{z-1}e^{-s^2}\,ds$

1. I only
2. II only
3. III only
4. I and II only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** The gamma function is $\Gamma(z) = \int_0^\infty t^{z-1}e^{-t}\,dt$. To match it, an integral needs limits $0$ and $\infty$, the power $z-1$ on the variable, and $e^{-}$ of that same variable. The name of the variable does not matter.
**Step:** I has the power $s^{z}$, not $s^{z-1}$. That is $\Gamma(z+1)$, so it does not match.
**Step:** II uses the letter $x$ instead of $t$, but the power is $x^{z-1}$, the exponential is $e^{-x}$ and the limits are right. Renaming the dummy variable changes nothing, so II matches.
**Step:** III has $e^{-s^2}$ instead of $e^{-s}$. That changes the integral, so it does not match. The answer is II only.

---

:: id=gamma-function-02 kp=gamma-function d=1 section=gamma-function-sec1
? Which of these integrals equal $\Gamma(z)$ for $z > 0$?

I. $\displaystyle\int_0^\infty \frac{t^{z+2}}{t^{3}\,e^{t}}\,dt$

II. $\displaystyle\int_0^\infty \frac{x^{z-1}}{e^{x}}\,dx$

III. $\displaystyle\int_0^{100} t^{z-1}e^{-t}\,dt$

1. I only
2. II only
3. III only
4. I and II only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** The definition is $\Gamma(z) = \int_0^\infty t^{z-1}e^{-t}\,dt$. We simplify each integrand to see whether it reaches $t^{z-1}e^{-t}$ and check the limits.
**Step:** For I, dividing powers subtracts exponents: $\dfrac{t^{z+2}}{t^3} = t^{z-1}$. Also $\dfrac1{e^t} = e^{-t}$. So the integrand is $t^{z-1}e^{-t}$ on $[0,\infty)$. It matches.
**Step:** For II, $\dfrac{1}{e^x} = e^{-x}$, so the integrand is $x^{z-1}e^{-x}$ on $[0,\infty)$. It matches, since $x$ is just a dummy variable.
**Step:** III stops at $100$ instead of going to $\infty$, so it misses the tail. It is slightly smaller than $\Gamma(z)$, not equal. The answer is I and II only.

---

:: id=gamma-function-03 kp=gamma-function d=2 section=gamma-function-sec1
? Which of these integrals equal $\Gamma(z)$ for $z > 0$?

I. $\displaystyle\int_0^\infty t^{z}e^{-t}\,dt$

II. $\displaystyle\int_0^\infty t^{z-1}e^{-2t}\,dt$

III. $\displaystyle\int_1^\infty t^{z-1}e^{-t}\,dt$

1. None
2. I only
3. II only
4. III only
5. I and II only

**Correct:** 1

**Solution:**
**Step:** The definition is $\Gamma(z) = \int_0^\infty t^{z-1}e^{-t}\,dt$. We compare the power of $t$, the exponent of $e$ and the limits, one statement at a time.
**Step:** I has the power $t^z$, one higher than $t^{z-1}$. That integral is $\Gamma(z+1)$, which equals $z\,\Gamma(z)$, so it is not $\Gamma(z)$ (unless $z = 1$, and we need it for every $z$).
**Step:** II has $e^{-2t}$ instead of $e^{-t}$. The decay is faster, so the integral is smaller. It does not match.
**Step:** III starts at $1$ instead of $0$, so it leaves out the part between $0$ and $1$. It does not match either, so the answer is None.

---

:: id=gamma-function-04 kp=gamma-function d=2 section=gamma-function-sec1
? Substituting $t = u^2$ (so $dt = 2u\,du$) turns $\Gamma(z) = \int_0^\infty t^{z-1}e^{-t}\,dt$ into a new integral. Which of these equal $\Gamma(z)$?

I. $\displaystyle 2\int_0^\infty u^{2z-1}e^{-u^2}\,du$

II. $\displaystyle\int_0^\infty u^{2z-2}e^{-u^2}\cdot 2u\,du$

III. $\displaystyle 2\int_0^\infty \frac{u^{2z}}{u}\,e^{-u^2}\,du$

1. I only
2. II only
3. III only
4. I and II only
5. I, II and III

**Correct:** 5

**Solution:**
**Step:** Substitute carefully. With $t = u^2$ we get $t^{z-1} = (u^2)^{z-1} = u^{2z-2}$, $e^{-t} = e^{-u^2}$ and $dt = 2u\,du$. The limits stay $0$ and $\infty$, because $u = 0$ when $t = 0$ and $u \to \infty$ when $t \to \infty$.
**Step:** Putting these together gives $\int_0^\infty u^{2z-2}e^{-u^2}\cdot 2u\,du$. That is exactly integral II.
**Step:** Move the $2$ out and combine the powers: $u^{2z-2}\cdot u = u^{2z-1}$, so the integral is $2\int_0^\infty u^{2z-1}e^{-u^2}\,du$, which is integral I.
**Step:** Integral III writes $u^{2z-1}$ as $\dfrac{u^{2z}}{u}$, the same function. All three are the same integral, so all three equal $\Gamma(z)$.

---

:: id=gamma-function-05 kp=gamma-function d=3 section=gamma-function-sec1
? Substituting $t = u^3$ (so $dt = 3u^2\,du$) turns $\Gamma(z) = \int_0^\infty t^{z-1}e^{-t}\,dt$ into a new integral. Which of these equal $\Gamma(z)$?

I. $\displaystyle 3\int_0^\infty u^{3z-1}e^{-u^3}\,du$

II. $\displaystyle 3\int_0^\infty u^{3z-3}e^{-u^3}\,du$

III. $\displaystyle\int_0^\infty u^{3z-1}e^{-u^3}\,du$

1. I only
2. II only
3. III only
4. I and II only
5. I and III only

**Correct:** 1

**Solution:**
**Step:** Substitute $t = u^3$. Then $t^{z-1} = u^{3(z-1)} = u^{3z-3}$, $e^{-t} = e^{-u^3}$ and $dt = 3u^2\,du$. The limits stay $0$ and $\infty$.
**Step:** So $\Gamma(z) = \int_0^\infty u^{3z-3}e^{-u^3}\cdot 3u^2\,du$. Combine the powers of $u$: $u^{3z-3}\cdot u^2 = u^{3z-1}$. Therefore $\Gamma(z) = 3\int_0^\infty u^{3z-1}e^{-u^3}\,du$, and I matches.
**Step:** II forgets the factor $u^2$ from $dt$, leaving the power $3z-3$. It does not match.
**Step:** III has the right power but drops the constant $3$, so it equals $\tfrac13\Gamma(z)$. It does not match. The answer is I only. The two traps are always the same: the extra factor from $dt$ and the constant.

---

:: id=gamma-function-06 kp=gamma-function d=1 section=gamma-function-sec2
? Evaluate $\Gamma(7)$.

**Answer:** 720

**Solution:**
**Step:** For a whole number $n \ge 1$, the gamma function equals a factorial one step below its input: $\Gamma(n) = (n-1)!$.
**Step:** Here $n = 7$, so $\Gamma(7) = 6! = 6\cdot5\cdot4\cdot3\cdot2\cdot1 = 720$.
**Step:** Check: it is $6!$, not $7!$. The factorial $7! = 5040$ would be $\Gamma(8)$.

---

:: id=gamma-function-07 kp=gamma-function d=2 section=gamma-function-sec2
? Evaluate $\Gamma(11)$.

**Answer:** 3628800

**Solution:**
**Step:** The rule is $\Gamma(n) = (n-1)!$ for whole numbers $n \ge 1$, the factorial of one less than the input.
**Step:** With $n = 11$ we need $10! = 10\cdot9\cdot8\cdot7\cdot6\cdot5\cdot4\cdot3\cdot2\cdot1$.
**Step:** Multiply in groups: $10\cdot9 = 90$, then $90\cdot8 = 720$, $720\cdot7 = 5040$, $5040\cdot6 = 30\,240$, $30\,240\cdot5 = 151\,200$, $151\,200\cdot4 = 604\,800$, $604\,800\cdot3 = 1\,814\,400$, $1\,814\,400\cdot2 = 3\,628\,800$. So $\Gamma(11) = 3\,628\,800$.

---

:: id=gamma-function-08 kp=gamma-function d=2 section=gamma-function-sec2
? Evaluate $\Gamma(10)$.

**Answer:** 362880

**Solution:**
**Step:** For a whole number, $\Gamma(n) = (n-1)!$. The input is one more than the number in the factorial.
**Step:** With $n = 10$ we need $9!$. Building it step by step: $5! = 120$, $6! = 720$, $7! = 5040$, $8! = 40\,320$, and $9! = 9\cdot40\,320 = 362\,880$.
**Step:** So $\Gamma(10) = 362\,880$. As a check, $\Gamma(10) = 9\cdot\Gamma(9)$ and $\Gamma(9) = 40\,320$, which gives the same product.

---

:: id=gamma-function-09 kp=gamma-function d=3 section=gamma-function-sec2
? Evaluate $\Gamma(5) + \Gamma(6)$.

**Answer:** 144

**Solution:**
**Step:** Each term is a gamma function at a whole number, so we use $\Gamma(n) = (n-1)!$ on each one separately. The sum comes at the end.
**Step:** $\Gamma(5) = 4! = 24$ and $\Gamma(6) = 5! = 120$.
**Step:** Add them: $24 + 120 = 144$.
**Step:** Check with the recurrence: $\Gamma(6) = 5\,\Gamma(5)$, so the sum is $\Gamma(5)(1 + 5) = 24\cdot6 = 144$. The routes agree.

---

:: id=gamma-function-10 kp=gamma-function d=2 section=gamma-function-sec1
? Evaluate $\displaystyle\int_0^\infty t^{6}e^{-t}\,dt$.

**Answer:** 720

**Solution:**
**Step:** The integral has the form $\int_0^\infty t^{z-1}e^{-t}\,dt$, which is $\Gamma(z)$. So we find $z$ by matching the power of $t$.
**Step:** The power is $6$, so $z - 1 = 6$ and $z = 7$. The integral equals $\Gamma(7)$.
**Step:** $\Gamma(7) = 6! = 720$. Remember that the factorial uses the power, $6$, and not the value of $z$.

---

:: id=gamma-function-11 kp=gamma-function d=3 section=gamma-function-sec2
? Evaluate $\dfrac{\Gamma(12)}{\Gamma(10)}$.

**Answer:** 110

**Solution:**
**Step:** For whole numbers $\Gamma(n) = (n-1)!$, so $\Gamma(12) = 11!$ and $\Gamma(10) = 9!$. The ratio is $\dfrac{11!}{9!}$.
**Step:** Expand the larger factorial until it contains the smaller one: $11! = 11\cdot10\cdot9!$.
**Step:** Cancel $9!$, leaving $11\cdot10 = 110$.
**Step:** Check with the recurrence: $\Gamma(12) = 11\,\Gamma(11) = 11\cdot10\,\Gamma(10)$, which again gives $110$. There is no need to compute either huge value.

---

:: id=gamma-function-12 kp=gamma-function d=3 section=gamma-function-sec2
? Evaluate $\Gamma(9) - \Gamma(8)$.

**Answer:** 35280

**Solution:**
**Step:** Convert each term to a factorial with $\Gamma(n) = (n-1)!$: $\Gamma(9) = 8! = 40\,320$ and $\Gamma(8) = 7! = 5040$.
**Step:** Subtract the second value from the first, since the question asks for $\Gamma(9)$ minus $\Gamma(8)$ in that order: $40\,320 - 5040 = 35\,280$.
**Step:** Interpret: the order matters, so the answer is positive because $\Gamma(9)$ is the larger value.
**Step:** Check with the recurrence $\Gamma(9) = 8\,\Gamma(8)$: the difference is $\Gamma(8)(8 - 1) = 5040\cdot7 = 35\,280$.

---

:: id=gamma-function-13 kp=gamma-function d=4 section=gamma-function-sec2
? For a whole number $n$, $\Gamma(n) = 3\,628\,800$. Find $n$.

**Answer:** 11

**Solution:**
**Step:** This reverses the usual direction. Since $\Gamma(n) = (n-1)!$, we need the factorial that equals $3\,628\,800$, and then add one to get $n$.
**Step:** List factorials: $5! = 120$, $6! = 720$, $7! = 5040$, $8! = 40\,320$, $9! = 362\,880$, $10! = 3\,628\,800$. So $(n-1)! = 10!$ and $n - 1 = 10$.
**Step:** Therefore $n = 11$. Check: $\Gamma(11) = 10! = 3\,628\,800$.
**Step:** The trap is answering $10$, the number inside the factorial, instead of the input $n$.

---

:: id=gamma-function-14 kp=gamma-function d=4 section=gamma-function-sec2
? For a whole number $n \ge 2$, $\dfrac{\Gamma(n+1)}{\Gamma(n-1)} = 72$. Find $n$.

**Answer:** 9

**Solution:**
**Step:** Write both gamma values as factorials with $\Gamma(m) = (m-1)!$: $\Gamma(n+1) = n!$ and $\Gamma(n-1) = (n-2)!$.
**Step:** The ratio is $\dfrac{n!}{(n-2)!} = n(n-1)$, because $n! = n(n-1)(n-2)!$.
**Step:** Solve $n(n-1) = 72$. Two consecutive whole numbers with product $72$ are $9$ and $8$, so $n = 9$. (The other root of $n^2 - n - 72 = 0$ is negative, so it is not allowed.)
**Step:** Check: $\Gamma(10)/\Gamma(8) = 9!/7! = 9\cdot8 = 72$.

---

:: id=gamma-function-15 kp=gamma-function d=1 section=gamma-function-sec3
? Write $\Gamma\left(\tfrac32\right) = c\sqrt{\pi}$. Find $c$. Give an exact fraction.

**Answer:** \frac{1}{2}

**Solution:**
**Step:** The recurrence is $\Gamma(z+1) = z\,\Gamma(z)$, and we know $\Gamma\left(\tfrac12\right) = \sqrt\pi$.
**Step:** Take $z = \tfrac12$: $\Gamma\left(\tfrac32\right) = \tfrac12\,\Gamma\left(\tfrac12\right) = \tfrac12\sqrt\pi$.
**Step:** So $c = \tfrac12$. Check: $\Gamma\left(\tfrac32\right) \approx 0.886$. This is slightly below $\Gamma(1) = \Gamma(2) = 1$, which is right, because the gamma curve dips between $1$ and $2$ before it climbs.

---

:: id=gamma-function-16 kp=gamma-function d=1 section=gamma-function-sec3
? Write $\Gamma\left(\tfrac52\right) = c\sqrt{\pi}$. Find $c$. Give an exact fraction.

**Answer:** \frac{3}{4}

**Solution:**
**Step:** Use $\Gamma(z+1) = z\,\Gamma(z)$ repeatedly, stopping at $\Gamma\left(\tfrac12\right) = \sqrt\pi$.
**Step:** $\Gamma\left(\tfrac52\right) = \tfrac32\,\Gamma\left(\tfrac32\right) = \tfrac32\cdot\tfrac12\,\Gamma\left(\tfrac12\right)$.
**Step:** The product of the factors is $\tfrac32\cdot\tfrac12 = \tfrac34$, so $\Gamma\left(\tfrac52\right) = \tfrac34\sqrt\pi$ and $c = \tfrac34$.

---

:: id=gamma-function-17 kp=gamma-function d=2 section=gamma-function-sec3
? Write $\Gamma\left(\tfrac92\right) = c\sqrt{\pi}$. Find $c$. Give an exact fraction.

**Answer:** \frac{105}{16}

**Solution:**
**Step:** Peel the argument down by one each time with $\Gamma(z+1) = z\,\Gamma(z)$, until we reach $\Gamma\left(\tfrac12\right) = \sqrt\pi$.
**Step:** Each new factor is the argument just left, minus one: $\Gamma\left(\tfrac92\right) = \tfrac72\cdot\tfrac52\cdot\tfrac32\cdot\tfrac12\,\Gamma\left(\tfrac12\right)$.
**Step:** Multiply: numerators $7\cdot5\cdot3\cdot1 = 105$, denominators $2^4 = 16$. So $c = \dfrac{105}{16}$.

---

:: id=gamma-function-18 kp=gamma-function d=3 section=gamma-function-sec3
? Write $\Gamma\left(\tfrac{13}{2}\right) = c\sqrt{\pi}$. Find $c$. Give an exact fraction.

**Answer:** \frac{10395}{64}

**Solution:**
**Step:** The recurrence $\Gamma(z+1) = z\,\Gamma(z)$ takes us down in steps of $1$, from $\tfrac{13}{2}$ to $\tfrac12$, which is six steps.
**Step:** The six factors are $\tfrac{11}{2}, \tfrac92, \tfrac72, \tfrac52, \tfrac32, \tfrac12$, so $\Gamma\left(\tfrac{13}{2}\right) = \tfrac{11}{2}\cdot\tfrac92\cdot\tfrac72\cdot\tfrac52\cdot\tfrac32\cdot\tfrac12\,\sqrt\pi$.
**Step:** Numerators: $11\cdot9 = 99$, $99\cdot7 = 693$, $693\cdot5 = 3465$, $3465\cdot3 = 10\,395$, times $1$. Denominators: $2^6 = 64$.
**Step:** So $c = \dfrac{10\,395}{64}$. Check the size: $c \approx 162.4$, so $\Gamma\left(\tfrac{13}{2}\right) \approx 287.9$, between $\Gamma(6) = 120$ and $\Gamma(7) = 720$, as it should be.

---

:: id=gamma-function-19 kp=gamma-function d=2 section=gamma-function-sec3
? Write $\Gamma\left(\tfrac32\right) + \Gamma\left(\tfrac52\right) = c\sqrt{\pi}$. Find $c$. Give an exact fraction.

**Answer:** \frac{5}{4}

**Solution:**
**Step:** Express each term as a multiple of $\sqrt\pi$ with the recurrence, then add the multiples.
**Step:** $\Gamma\left(\tfrac32\right) = \tfrac12\sqrt\pi$, and $\Gamma\left(\tfrac52\right) = \tfrac32\,\Gamma\left(\tfrac32\right) = \tfrac32\cdot\tfrac12\sqrt\pi = \tfrac34\sqrt\pi$.
**Step:** Add, using a common denominator: $\tfrac12 + \tfrac34 = \tfrac24 + \tfrac34 = \tfrac54$. So $c = \tfrac54$.

---

:: id=gamma-function-20 kp=gamma-function d=3 section=gamma-function-sec3
? Write $\Gamma\left(\tfrac72\right) - \Gamma\left(\tfrac52\right) = c\sqrt{\pi}$. Find $c$. Give an exact fraction.

**Answer:** \frac{9}{8}

**Solution:**
**Step:** Use $\Gamma(z+1) = z\,\Gamma(z)$ to write both terms as multiples of $\sqrt\pi$.
**Step:** $\Gamma\left(\tfrac52\right) = \tfrac32\cdot\tfrac12\sqrt\pi = \tfrac34\sqrt\pi$, and $\Gamma\left(\tfrac72\right) = \tfrac52\,\Gamma\left(\tfrac52\right) = \tfrac52\cdot\tfrac34\sqrt\pi = \tfrac{15}{8}\sqrt\pi$.
**Step:** Subtract with a common denominator of $8$: $\tfrac{15}{8} - \tfrac{6}{8} = \tfrac98$.
**Step:** Check with the shortcut $\Gamma\left(\tfrac72\right) = \tfrac52\Gamma\left(\tfrac52\right)$: the difference is $\Gamma\left(\tfrac52\right)\left(\tfrac52 - 1\right) = \tfrac34\cdot\tfrac32\sqrt\pi = \tfrac98\sqrt\pi$.

---

:: id=gamma-function-21 kp=gamma-function d=3 section=gamma-function-sec3
? Evaluate $\dfrac{\Gamma\left(\tfrac72\right)}{\Gamma\left(\tfrac32\right)}$. Give an exact fraction.

**Answer:** \frac{15}{4}

**Solution:**
**Step:** The two arguments differ by $2$, so we apply the recurrence twice to the numerator to reach $\Gamma\left(\tfrac32\right)$, which then cancels. We never need $\sqrt\pi$.
**Step:** $\Gamma\left(\tfrac72\right) = \tfrac52\,\Gamma\left(\tfrac52\right) = \tfrac52\cdot\tfrac32\,\Gamma\left(\tfrac32\right)$.
**Step:** Divide by $\Gamma\left(\tfrac32\right)$: the ratio is $\tfrac52\cdot\tfrac32 = \tfrac{15}{4}$.
**Step:** Check with the numbers: $\Gamma\left(\tfrac72\right)\approx 3.323$ and $\Gamma\left(\tfrac32\right)\approx 0.886$, and $3.323 / 0.886 \approx 3.75 = \tfrac{15}{4}$.

---

:: id=gamma-function-22 kp=gamma-function d=3 section=gamma-function-sec3
? Evaluate $\Gamma\left(\tfrac72\right)$. Round your answer to 3 decimal places.

**Answer:** 3.323
**Tolerance:** 0.0005

**Solution:**
**Step:** Half-integer values are a fraction times $\sqrt\pi$. We peel with $\Gamma(z+1) = z\,\Gamma(z)$ down to $\Gamma\left(\tfrac12\right) = \sqrt\pi$.
**Step:** $\Gamma\left(\tfrac72\right) = \tfrac52\cdot\tfrac32\cdot\tfrac12\sqrt\pi = \tfrac{15}{8}\sqrt\pi$.
**Step:** Evaluate numerically with $\sqrt\pi \approx 1.77245$: $\tfrac{15}{8} = 1.875$, and $1.875 \times 1.77245 \approx 3.3234$.
**Step:** Rounded to three decimals, $\Gamma\left(\tfrac72\right) \approx 3.323$. Check: it lies between $\Gamma(3) = 2$ and $\Gamma(4) = 6$, as it should.

---

:: id=gamma-function-23 kp=gamma-function d=4 section=gamma-function-sec3
? Given that $\Gamma\left(\tfrac52\right) \approx 1.3293$, find $\Gamma\left(\tfrac92\right)$. Round to 4 decimal places.

**Answer:** 11.6314
**Tolerance:** 0.001

**Solution:**
**Step:** We do not need $\sqrt\pi$ here. The recurrence $\Gamma(z+1) = z\,\Gamma(z)$ lets us climb from the given value, one step of $1$ at a time, from $\tfrac52$ to $\tfrac92$.
**Step:** First step: $\Gamma\left(\tfrac72\right) = \tfrac52\,\Gamma\left(\tfrac52\right)$. Second step: $\Gamma\left(\tfrac92\right) = \tfrac72\,\Gamma\left(\tfrac72\right)$. Together, $\Gamma\left(\tfrac92\right) = \tfrac72\cdot\tfrac52\cdot\Gamma\left(\tfrac52\right)$.
**Step:** The factor is $\tfrac{35}{4} = 8.75$, so $\Gamma\left(\tfrac92\right) \approx 8.75 \times 1.3293 = 11.6314$.
**Step:** Check with the exact value $\tfrac{105}{16}\sqrt\pi \approx 11.6317$. The small difference comes from rounding the given $1.3293$.

---

:: id=gamma-function-24 kp=gamma-function d=4 section=gamma-function-sec3
? Evaluate $\Gamma\left(\tfrac12\right)\,\Gamma\left(\tfrac52\right)$. Round to 3 decimal places.

**Answer:** 2.356
**Tolerance:** 0.001

**Solution:**
**Step:** Write each factor in terms of $\sqrt\pi$. We have $\Gamma\left(\tfrac12\right) = \sqrt\pi$ and, by the recurrence, $\Gamma\left(\tfrac52\right) = \tfrac32\cdot\tfrac12\sqrt\pi = \tfrac34\sqrt\pi$.
**Step:** Multiply: $\sqrt\pi\cdot\tfrac34\sqrt\pi = \tfrac34\left(\sqrt\pi\right)^2 = \tfrac{3\pi}{4}$. Squaring $\sqrt\pi$ removes the root.
**Step:** Evaluate: $\tfrac{3\pi}{4} \approx \tfrac{3\times3.14159}{4} = 2.3562$.
**Step:** Check: $\Gamma\left(\tfrac12\right)\approx 1.7725$ and $\Gamma\left(\tfrac52\right)\approx 1.3293$, and $1.7725\times1.3293 \approx 2.356$.

---

:: id=gamma-function-25 kp=gamma-function d=5 section=gamma-function-sec3
? For a half-integer $x$, $\Gamma(x) = \dfrac{105}{16}\sqrt\pi$. Find $x$. Give an exact fraction.

**Answer:** \frac{9}{2}

**Solution:**
**Step:** A half-integer value $\Gamma\left(m+\tfrac12\right)$ equals $\sqrt\pi$ times the product $\tfrac12\cdot\tfrac32\cdots\tfrac{2m-1}{2}$, which has $m$ factors. So the number of factors tells us $x$.
**Step:** The numerator of $\tfrac{105}{16}$ is $105 = 1\cdot3\cdot5\cdot7$, which is four odd numbers, and the denominator is $16 = 2^4$, four twos. That is four factors, so $m = 4$.
**Step:** Then $x = m + \tfrac12 = \tfrac92$. Check: $\Gamma\left(\tfrac92\right) = \tfrac72\cdot\tfrac52\cdot\tfrac32\cdot\tfrac12\sqrt\pi = \tfrac{105}{16}\sqrt\pi$.
**Step:** Using the denominator alone is a quick test: $2^m$ in the denominator means $m$ peeling steps from $\tfrac12$.
**Step:** The size agrees too: $\tfrac{105}{16}\sqrt\pi \approx 11.63$ lies between $\Gamma(4) = 6$ and $\Gamma(5) = 24$, so $x$ is between $4$ and $5$.

