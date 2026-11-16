:: id=discontinuity-types-01 kp=types-of-discontinuity d=1 section=discontinuity-types-sec1
? **From Stewart §1.8 #23.** The function $f(x) = \dfrac{x^2 - x - 2}{x - 2}$ has a removable discontinuity at $2$. What value of $f(2)$ removes it?

**Answer:** 3

**Solution:**
**Step:** A removable discontinuity is a hole: the limit exists but the value is missing. Redefining the value as the limit removes it.
**Step:** Factor: $x^2 - x - 2 = (x - 2)(x + 1)$, so $f(x) = x + 1$ for $x \ne 2$.
**Step:** $\lim_{x \to 2} f(x) = 3$. Setting $f(2) = 3$ makes $f$ continuous at $2$.

---

:: id=discontinuity-types-02 kp=types-of-discontinuity d=2 section=discontinuity-types-sec1
? **From Stewart §1.8 #24.** The function $f(x) = \dfrac{x^3 - 8}{x^2 - 4}$ has a removable discontinuity at $2$. What value of $f(2)$ removes it?

**Answer:** 3

**Solution:**
**Step:** Find $\lim_{x \to 2} f(x)$; if it is finite, that is the value to assign. Substitution gives $\frac00$, so factor.
**Step:** Difference of cubes on top: $x^3 - 8 = (x - 2)(x^2 + 2x + 4)$. Difference of squares below: $(x - 2)(x + 2)$.
**Step:** Cancel $x - 2$: $\frac{x^2 + 2x + 4}{x + 2} \to \frac{12}{4} = 3$. So define $f(2) = 3$.

---

:: id=discontinuity-types-03 kp=types-of-discontinuity d=2 section=discontinuity-types-sec1
? Classify the discontinuity of $f(x) = \dfrac{x + 1}{x - 4}$ at $x = 4$.

1. Removable
2. Jump
3. Infinite
4. None: $f$ is continuous at $4$.
5. Removable, with $f(4) = \frac54$.

**Correct:** 3

**Solution:**
**Step:** Classify by the one-sided limits. Substituting gives $\frac50$: non-zero over zero.
**Step:** So the one-sided limits are infinite ($-\infty$ from the left, $\infty$ from the right).
**Step:** That is an infinite discontinuity: the line $x = 4$ is a vertical asymptote, and no choice of $f(4)$ can fix it.

---

:: id=discontinuity-types-04 kp=types-of-discontinuity d=3 section=discontinuity-types-sec1
? **From Stewart §1.8 #49(a).** The function $f(x) = \dfrac{x^4 - 1}{x - 1}$ has a removable discontinuity at $1$. Find the function $g$ that agrees with $f$ for $x \ne 1$ and is continuous at $1$.

**Answer:** x^3+x^2+x+1

**Solution:**
**Step:** A removable discontinuity can be removed by cancelling the factor that causes $\frac00$; the simplified formula is continuous everywhere.
**Step:** Divide $x^4 - 1$ by $x - 1$: $x^4 - 1 = (x - 1)(x^3 + x^2 + x + 1)$.
**Step:** So for $x \ne 1$, $f(x) = x^3 + x^2 + x + 1$, a polynomial, continuous everywhere.
**Step:** That polynomial is $g$; at $x = 1$ it gives $4$, the value the hole was missing.

---

:: id=discontinuity-types-05 kp=types-of-discontinuity d=3 section=discontinuity-types-sec1
? **From Stewart §1.8 #49(b).** The function $f(x) = \dfrac{x^3 - x^2 - 2x}{x - 2}$ has a removable discontinuity at $2$. Find the function $g$ that agrees with $f$ for $x \ne 2$ and is continuous at $2$.

**Answer:** x^2+x

**Solution:**
**Step:** Factor the top to find the factor $x - 2$: $x^3 - x^2 - 2x = x(x^2 - x - 2) = x(x - 2)(x + 1)$.
**Step:** Cancel $x - 2$: for $x \ne 2$, $f(x) = x(x + 1) = x^2 + x$.
**Step:** The polynomial $g(x) = x^2 + x$ is continuous everywhere and equals $f$ away from $2$.
**Step:** At $2$ it gives $6$, the limit of $f$ there, so the hole is filled.

---

:: id=discontinuity-types-06 kp=types-of-discontinuity d=4 section=discontinuity-types-sec1
? **From Stewart §1.8 #49(c).** What kind of discontinuity does $f(x) = \lfloor \sin x \rfloor$ have at $x = \pi$?

1. Removable: the limit is $0$.
2. Jump: the left limit is $0$ and the right limit is $-1$.
3. Infinite.
4. None: $f$ is continuous at $\pi$.
5. Removable: the limit is $-1$.

**Correct:** 2

**Solution:**
**Step:** Find the one-sided limits. Just left of $\pi$, $\sin x$ is a small positive number, so its floor is $0$.
**Step:** Just right of $\pi$, $\sin x$ is a small negative number, so its floor is $-1$.
**Step:** The one-sided limits $0$ and $-1$ exist but differ: a jump discontinuity.
**Step:** So it is **not** removable; no value of $f(\pi)$ can bridge two different one-sided limits.

---

:: id=discontinuity-types-07 kp=types-of-discontinuity d=2 section=discontinuity-types-sec2
? A courier charges $\$5$ for a parcel up to $1$ kg and $\$2$ for each further kilogram or part of one. As a function of the weight $w$ ($0 < w \le 4$), where does the price have discontinuities? Enter them.

**Input:**
**Answer:** 1
**Input:**
**Answer:** 2
**Input:**
**Answer:** 3
**Order:** any

**Solution:**
**Step:** A "per started unit" price is a staircase: constant between whole kilograms, and jumping each time a new kilogram is started.
**Step:** The pieces: $5$ on $(0, 1]$, $7$ on $(1, 2]$, $9$ on $(2, 3]$, $11$ on $(3, 4]$.
**Step:** At $w = 1, 2, 3$ the left limit and the right limit differ by $2$: jump discontinuities.
**Step:** Between those points the price is constant, so continuous. The end point $w = 4$ is not a jump inside the domain.

---

:: id=discontinuity-types-08 kp=types-of-discontinuity d=3 section=discontinuity-types-sec2
? **From Stewart §1.8 #10.** Which quantity is a **continuous** function of time?

1. The cost of a taxi ride, as a function of the distance travelled.
2. The temperature at a fixed place, as a function of time.
3. The current in a circuit that is switched on and off.
4. The number of students in a classroom during a day.
5. The price of a stamp, as a function of the letter's weight.

**Correct:** 2

**Solution:**
**Step:** A quantity is continuous if it changes without sudden jumps: small changes in the input give small changes in the output.
**Step:** Temperature at a place changes gradually; it cannot leap from $20$ °C to $25$ °C in an instant. So it is continuous.
**Step:** The others change in jumps: taxi fares and stamp prices go up in steps, a switch makes the current jump, and student counts change by whole students.
**Step:** These jumps are exactly the jump discontinuities of piecewise-constant functions.

---

:: id=discontinuity-types-09 kp=types-of-discontinuity d=4 section=discontinuity-types-sec1
? Let $f(x) = \dfrac{x^2 + x - 6}{x^2 - 4}$. It is undefined at $x = 2$ and $x = -2$. Which statement is true?

1. Both discontinuities are removable.
2. Both are infinite.
3. $x = 2$ is removable and $x = -2$ is infinite.
4. $x = 2$ is infinite and $x = -2$ is removable.
5. $x = 2$ is a jump and $x = -2$ is infinite.

**Correct:** 3

**Solution:**
**Step:** Factor and cancel to see which zeros of the bottom are shared with the top: $\frac{(x + 3)(x - 2)}{(x - 2)(x + 2)} = \frac{x + 3}{x + 2}$ for $x \ne 2$.
**Step:** At $x = 2$: the simplified form gives $\frac54$, a finite limit. Removable.
**Step:** At $x = -2$: the simplified form gives $\frac{1}{0}$, non-zero over zero. Infinite.
**Step:** A cancelled factor gives a hole; a factor that remains in the bottom gives a vertical asymptote.

---

:: id=discontinuity-types-10 kp=types-of-discontinuity d=5 section=discontinuity-types-sec2
? **From Stewart Ch. 1 Review #52.** Let $f(x) = \lfloor x \rfloor + \lfloor -x \rfloor$. At an integer $n$, the one-sided limits of $f$ are both equal to some number $L$, while $f(n) = 0$. Find $L$.

**Answer:** -1

**Solution:**
**Step:** Compute $f$ away from integers first. If $x$ is not an integer, say $n < x < n + 1$, then $\lfloor x \rfloor = n$ and $-x$ lies between $-n - 1$ and $-n$, so $\lfloor -x \rfloor = -n - 1$.
**Step:** So $f(x) = n + (-n - 1) = -1$ for every non-integer $x$: $f$ is constantly $-1$ off the integers.
**Step:** Near an integer $n$, both sides consist of non-integers, so both one-sided limits are $-1$. But at the integer itself, $f(n) = n + (-n) = 0$.
**Step:** So $L = -1$: the limit exists at every integer, but differs from the value $0$.
**Step:** That makes every integer a **removable** discontinuity: redefining $f(n) = -1$ would give the constant function $-1$, continuous everywhere.
