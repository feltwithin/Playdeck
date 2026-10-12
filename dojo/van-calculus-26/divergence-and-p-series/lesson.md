---
extends: divergence-and-p-series
---

# Lesson: alternative
:: id=van-dps-alt minutes=10 title="Stewart-style: spotting a divergent series"

## How the textbook asks it
:: role=tutorial

In Stewart, and in Prof. Van's class, a series question usually comes with no hint about which test to use:

> Determine whether the series is convergent or divergent.

So the first job is yours: look at the terms and pick a test. The cheapest test is always the **nth-term test** (Stewart calls it the *Test for Divergence*):

> If $\displaystyle\lim_{n\to\infty} a_n$ is not $0$ (or does not exist), then $\displaystyle\sum a_n$ **diverges**.

Use it first whenever the terms *look* like they stay a fixed size: a ratio of polynomials of the **same degree**, a logarithm of such a ratio, an exponential that grows, or something like $\arctan n$.

Two warnings to carry into every problem:

- The test can only ever prove **divergence**. If the limit is $0$, it tells you nothing, and you need another test.
- Write the limit out in full. "Divide the top and the bottom by the highest power" is a step you show, not one you skip.

---

## Example: a logarithm of a ratio
:: role=example kp=nth-term-test

**From Stewart §11.2 #37.** Determine whether the series is convergent or divergent.

$$\sum_{n=1}^{\infty} \ln\!\left(\frac{n^2+1}{2n^2+1}\right)$$

**Choose the test.** Inside the logarithm sits a ratio of two quadratics. Same degree on top and bottom means the ratio settles at a fixed number, not $0$, so the terms probably do not shrink to $0$. That is the cue for the nth-term test.

**Find the limit inside the logarithm first.** Putting $n = \infty$ into $\frac{n^2+1}{2n^2+1}$ gives $\frac{\infty}{\infty}$, which is meaningless. Divide the top and the bottom by $n^2$, the highest power:

$$\frac{n^2+1}{2n^2+1} = \frac{1 + \frac{1}{n^2}}{2 + \frac{1}{n^2}}$$

The piece $\frac{1}{n^2}$ tends to $0$, because $1$ divided by an ever-larger number shrinks. So the ratio tends to $\frac{1+0}{2+0} = \frac12$.

**Move the limit through the logarithm.** The function $\ln$ is continuous, so the limit of $\ln(\text{something})$ is $\ln$ of the limit of that something:

$$\lim_{n\to\infty} \ln\!\left(\frac{n^2+1}{2n^2+1}\right) = \ln\frac12 = -\ln 2 \approx -0.693$$

**Conclude.** The terms settle near $-0.693$, not $0$. Adding infinitely many numbers that are all close to $-0.693$ sends the partial sums down without bound, so by the nth-term test the series **diverges**.

**Check.** A trap here is to see $\ln$ and think "logarithms grow slowly, so this must be small". The size of the terms depends on what is *inside* the logarithm, and here that tends to $\frac12$, not to $1$ (which is where $\ln$ gives $0$).

---

:: role=check kp=nth-term-test id=van-dps-alt-check-1
? Determine whether the series is convergent or divergent.

$$\sum_{n=1}^{\infty} \ln\!\left(\frac{3n+2}{n+5}\right)$$

1. Convergent, because the terms tend to $0$
2. Divergent, because the terms tend to $\ln 3$, not $0$
3. Divergent, because the terms tend to $3$
4. Convergent, because the terms tend to $\ln 3$
5. The nth-term test gives no answer here

**Correct:** 2

**Solution:**
**Step:** Same degree inside the logarithm, so try the nth-term test. Dividing the top and the bottom by $n$ gives $\dfrac{3 + \frac2n}{1 + \frac5n}$, and both small pieces tend to $0$, so the ratio tends to $3$.
**Step:** Since $\ln$ is continuous, the terms tend to $\ln 3 \approx 1.10$. That is not $0$, so by the nth-term test the series diverges (option 2). The limit of the terms is $\ln 3$, not $3$: the logarithm is still there.

---

:: role=check kp=nth-term-test id=van-dps-alt-check-2
? For the series $\displaystyle\sum_{n=1}^{\infty} \frac{4n-1}{7-2n}$, find $\displaystyle\lim_{n\to\infty} a_n$.

**Answer:** -2

**Solution:**
**Step:** Putting $n = \infty$ gives $\frac{\infty}{-\infty}$, so divide the top and the bottom by $n$: $\dfrac{4 - \frac1n}{\frac7n - 2}$. The pieces $\frac1n$ and $\frac7n$ tend to $0$, so the limit is $\dfrac{4}{-2} = -2$.
**Step:** The limit is $-2$, not $0$, so the series diverges by the nth-term test. The minus sign comes from the bottom, $7 - 2n$, which is negative once $n \ge 4$.
