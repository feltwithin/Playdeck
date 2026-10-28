---
topic: gamma-function
title: The gamma function
order: 300
kps:
  - key: gamma-function
    title: "The gamma function: Γ(z) as an integral, Γ(n) = (n − 1)!, the recurrence Γ(z + 1) = zΓ(z) and Γ(½) = √π"
    prerequisites: [permutations/permutations, improper-integrals/improper-integrals]
---

# Lesson: full
:: id=gamma-function-lesson minutes=22 title="The gamma function"

## A factorial for non-whole numbers
:: role=tutorial kp=gamma-function

The factorial $n!$ only makes sense for whole numbers. Is there a smooth function that agrees with it there and also gives an answer at, say, $\tfrac52$? There is, and it shows up in the density of the gamma, Weibull and beta distributions. It is the **gamma function**, defined for every $z > 0$ by an improper integral:

$$\Gamma(z) = \int_0^\infty t^{z-1} e^{-t}\,dt.$$

The integrand is a power of $t$ times a decaying exponential. The exponent of $t$ is always one less than $z$, and the exponential always carries a minus sign. When you meet an integral that looks like this, rewrite it until it matches this exact pattern, and then you can read off $z$.

---

## Example: matching the definition
:: role=example kp=gamma-function id=gamma-function-sec1

Which of these integrals equal $\Gamma(z)$ for $z > 0$?

I. $\displaystyle\int_0^\infty e^{-t}\,t^{z-1}\,dt$

II. $\displaystyle\int_0^\infty \frac{t^{z+1}}{t^{2}\,e^{t}}\,dt$

III. $\displaystyle\int_0^5 t^{z-1}e^{-t}\,dt$

**Step 1: recall the definition.** $\Gamma(z)$ has three features: the limits are $0$ and $\infty$, the power of $t$ is $z-1$, and the exponential is $e^{-t}$. A candidate must match all three, possibly after rewriting.

**Step 2: integral I.** Multiplication can be written in either order, so $e^{-t}t^{z-1} = t^{z-1}e^{-t}$. The limits are $0$ and $\infty$. It matches, so I equals $\Gamma(z)$.

**Step 3: integral II.** Simplify the integrand. Dividing powers of $t$ subtracts the exponents, so $\dfrac{t^{z+1}}{t^2} = t^{z-1}$. Also $\dfrac{1}{e^t} = e^{-t}$. The integrand becomes $t^{z-1}e^{-t}$ with limits $0$ and $\infty$. It matches, so II equals $\Gamma(z)$.

**Step 4: integral III.** The integrand is right, but the upper limit is $5$, not $\infty$. This integral covers only part of the area, so it is smaller than $\Gamma(z)$. It does not match.

**Step 5: answer.** I and II only.

---

:: role=check kp=gamma-function id=gamma-function-lesson-check-1a
? Which of these integrals equal $\Gamma(z)$ for $z > 0$?

I. $\displaystyle\int_0^\infty t^{z-1}e^{t}\,dt$

II. $\displaystyle\int_0^\infty \frac{t^{z-1}}{e^{t}}\,dt$

III. $\displaystyle\int_0^\infty t^{z+1}e^{-t}\,dt$

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 2

**Solution:**
**Step:** Match each integral to $\int_0^\infty t^{z-1}e^{-t}\,dt$. I has $e^{t}$ instead of $e^{-t}$, so the integrand grows and the integral does not even converge. It does not match.
**Step:** II rewrites $\dfrac{1}{e^t}$ as $e^{-t}$, giving exactly $t^{z-1}e^{-t}$ with limits $0$ and $\infty$. It matches. III has $t^{z+1}$, so it is $\Gamma(z+2)$, not $\Gamma(z)$. The answer is II only.

---

:: role=check kp=gamma-function id=gamma-function-lesson-check-1b
? Which of these integrals equal $\Gamma(z)$ for $z > 0$?

I. $\displaystyle\int_0^\infty \frac{e^{-t}}{t^{1-z}}\,dt$

II. $\displaystyle\int_1^\infty t^{z-1}e^{-t}\,dt$

III. $\displaystyle\int_0^\infty t^{-z}e^{-t}\,dt$

1. I only
2. II only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 1

**Solution:**
**Step:** I: a power in the denominator flips sign in the exponent, so $\dfrac{1}{t^{1-z}} = t^{z-1}$. The integrand is $t^{z-1}e^{-t}$ with limits $0$ and $\infty$, so it matches.
**Step:** II starts at $1$ instead of $0$, so it misses the piece from $0$ to $1$. III has the power $-z$, not $z-1$, so it is a different integral. Only I matches.

---

## The gamma function at whole numbers
:: role=tutorial kp=gamma-function

At whole numbers the gamma function is a factorial, shifted by one:

$$\Gamma(n) = (n-1)! \qquad (n = 1, 2, 3, \dots).$$

So $\Gamma(1) = 0! = 1$, $\Gamma(2) = 1! = 1$, $\Gamma(3) = 2! = 2$, $\Gamma(4) = 3! = 6$. The input is always **one more** than the number inside the factorial. A common slip is to compute $n!$ instead of $(n-1)!$.

---

## Example: Γ at a whole number
:: role=example kp=gamma-function id=gamma-function-sec2

Evaluate $\Gamma(9)$.

**Step 1: recall the rule.** For a whole number $n \ge 1$, $\Gamma(n) = (n-1)!$.

**Step 2: identify $n$.** Here $n = 9$, so we need $(9-1)! = 8!$.

**Step 3: multiply out.**

$$8! = 8\cdot7\cdot6\cdot5\cdot4\cdot3\cdot2\cdot1 = 40\,320.$$

**Step 4: check.** $\Gamma(9)$ should sit just below $9!$ by a factor of $9$: $9! = 362\,880$ and $362\,880 / 9 = 40\,320$.

---

:: role=check kp=gamma-function id=gamma-function-lesson-check-2a
? Evaluate $\Gamma(6)$.

**Answer:** 120

**Solution:**
**Step:** For a whole number $n$, $\Gamma(n) = (n-1)!$. With $n = 6$ we need $5!$.
**Step:** $5! = 5\cdot4\cdot3\cdot2\cdot1 = 120$, so $\Gamma(6) = 120$ (not $6! = 720$).

---

:: role=check kp=gamma-function id=gamma-function-lesson-check-2b
? Evaluate $\Gamma(8)$.

**Answer:** 5040

**Solution:**
**Step:** The rule is $\Gamma(n) = (n-1)!$, so $\Gamma(8) = 7!$.
**Step:** $7! = 7\cdot6\cdot5\cdot4\cdot3\cdot2\cdot1 = 5040$.

---

## The recurrence and the value at one half
:: role=tutorial kp=gamma-function

The gamma function obeys a rule that lets you move one step down at a time:

$$\Gamma(z+1) = z\,\Gamma(z).$$

Whole numbers eventually reach $\Gamma(1) = 1$. Half-integers like $\tfrac72$ reach $\Gamma\left(\tfrac12\right)$ instead, whose value is

$$\Gamma\left(\tfrac12\right) = \sqrt{\pi}.$$

So every half-integer value is a fraction times $\sqrt\pi$. Peel off one factor at a time, each factor being the current argument minus one.

---

## Example: Γ at a half-integer
:: role=example kp=gamma-function id=gamma-function-sec3

Write $\Gamma\left(\tfrac92\right)$ as a number times $\sqrt{\pi}$.

**Step 1: recall the tools.** $\Gamma(z+1) = z\,\Gamma(z)$ and $\Gamma\left(\tfrac12\right) = \sqrt\pi$. Applying the recurrence with $z = \tfrac72$ says $\Gamma\left(\tfrac92\right) = \tfrac72\,\Gamma\left(\tfrac72\right)$.

**Step 2: keep peeling.** Each time, the new factor is the argument we just left, minus one:

$$\Gamma\left(\tfrac92\right) = \tfrac72\cdot\tfrac52\cdot\tfrac32\cdot\tfrac12\;\Gamma\left(\tfrac12\right).$$

**Step 3: multiply the factors.** The numerators give $7\cdot5\cdot3\cdot1 = 105$ and the denominators give $2^4 = 16$, so the product is $\tfrac{105}{16}$.

**Step 4: finish.** $\Gamma\left(\tfrac92\right) = \tfrac{105}{16}\sqrt\pi \approx 6.5625 \times 1.7725 \approx 11.63$.

---

:: role=check kp=gamma-function id=gamma-function-lesson-check-3a
? Write $\Gamma\left(\tfrac72\right) = c\sqrt{\pi}$. Find $c$.

**Answer:** \frac{15}{8}

**Solution:**
**Step:** Use $\Gamma(z+1) = z\Gamma(z)$ down to $\Gamma\left(\tfrac12\right) = \sqrt\pi$: $\Gamma\left(\tfrac72\right) = \tfrac52\cdot\tfrac32\cdot\tfrac12\,\Gamma\left(\tfrac12\right)$.
**Step:** The product is $\tfrac{5\cdot3\cdot1}{2\cdot2\cdot2} = \tfrac{15}{8}$, so $c = \tfrac{15}{8}$.

---

:: role=check kp=gamma-function id=gamma-function-lesson-check-3b
? Write $\Gamma\left(\tfrac{11}{2}\right) = c\sqrt{\pi}$. Find $c$.

**Answer:** \frac{945}{32}

**Solution:**
**Step:** Peel down to one half: $\Gamma\left(\tfrac{11}{2}\right) = \tfrac92\cdot\tfrac72\cdot\tfrac52\cdot\tfrac32\cdot\tfrac12\,\Gamma\left(\tfrac12\right)$.
**Step:** Numerators: $9\cdot7\cdot5\cdot3\cdot1 = 945$. Denominators: $2^5 = 32$. So $c = \tfrac{945}{32}$.

---

## Why the recurrence holds
:: role=tutorial kp=gamma-function

The recurrence comes from integration by parts. Start from $\Gamma(z+1) = \int_0^\infty t^{z}e^{-t}\,dt$ and take $u = t^z$, $dv = e^{-t}dt$, so $du = z\,t^{z-1}dt$ and $v = -e^{-t}$:

$$\Gamma(z+1) = \Big[-t^{z}e^{-t}\Big]_0^\infty + z\int_0^\infty t^{z-1}e^{-t}\,dt.$$

The bracket is $0$ at both ends: at $0$ because $t^z = 0$, and at $\infty$ because $e^{-t}$ beats any power of $t$. What remains is $z$ times the integral that defines $\Gamma(z)$, so $\Gamma(z+1) = z\,\Gamma(z)$.

---

:: role=check kp=gamma-function id=gamma-function-lesson-check-4a
? By the recurrence, $\Gamma(8) = c\,\Gamma(7)$. Find $c$.

**Answer:** 7

**Solution:**
**Step:** The recurrence is $\Gamma(z+1) = z\,\Gamma(z)$. The left side $\Gamma(8)$ is $\Gamma(z+1)$ with $z = 7$.
**Step:** So $\Gamma(8) = 7\,\Gamma(7)$ and $c = 7$. This matches the factorials: $7! = 7\cdot6!$.

---

## Why Γ(n) = (n − 1)! and Γ(½) = √π
:: role=tutorial kp=gamma-function

For a whole number, keep applying the recurrence until you reach $\Gamma(1)$:

$$\Gamma(n) = (n-1)(n-2)\cdots 2\cdot1\cdot\Gamma(1) = (n-1)!\,\Gamma(1).$$

And $\Gamma(1) = \int_0^\infty e^{-t}\,dt = 1$, which gives $\Gamma(n) = (n-1)!$.

For $\Gamma\left(\tfrac12\right) = \int_0^\infty t^{-1/2}e^{-t}\,dt$, substitute $t = u^2$, so $dt = 2u\,du$ and $t^{-1/2} = \tfrac1u$. The integral becomes

$$\Gamma\left(\tfrac12\right) = 2\int_0^\infty e^{-u^2}\,du.$$

The famous Gaussian integral says $\int_0^\infty e^{-u^2}\,du = \tfrac{\sqrt\pi}{2}$, so $\Gamma\left(\tfrac12\right) = \sqrt\pi$.

---

:: role=check kp=gamma-function id=gamma-function-lesson-check-5a
? After the substitution $t = u^2$, $\Gamma\left(\tfrac12\right) = 2\int_0^\infty e^{-u^2}\,du$. Given that $\int_0^\infty e^{-u^2}\,du \approx 0.886227$, find $\Gamma\left(\tfrac12\right)$ to 3 decimal places.

**Answer:** 1.772
**Tolerance:** 0.0005

**Solution:**
**Step:** The substitution has already turned $\Gamma\left(\tfrac12\right)$ into twice the Gaussian-type integral, so we only need to double the given value.
**Step:** $2 \times 0.886227 = 1.772454$, so $\Gamma\left(\tfrac12\right) \approx 1.772$. This is $\sqrt\pi$ to three decimals.

---

# Lesson: recap
:: id=gamma-function-recap minutes=3 title="Recap: the gamma function"

## Γ(z), the factorial and the recurrence
:: role=tutorial kp=gamma-function

$$\Gamma(z) = \int_0^\infty t^{z-1}e^{-t}\,dt,\qquad \Gamma(z+1) = z\,\Gamma(z),\qquad \Gamma(n) = (n-1)!,\qquad \Gamma\left(\tfrac12\right) = \sqrt\pi.$$

To match the definition, check the limits $0$ and $\infty$, the power $t^{z-1}$ and the factor $e^{-t}$. At whole numbers use the factorial one step below the input. At half-integers peel off one factor per step down to $\Gamma\left(\tfrac12\right)$.

Fresh example: $\Gamma(5) = 4! = 24$, and $\Gamma\left(\tfrac52\right) = \tfrac32\cdot\tfrac12\,\sqrt\pi = \tfrac34\sqrt\pi$.
