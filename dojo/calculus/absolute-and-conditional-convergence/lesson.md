---
topic: absolute-and-conditional-convergence
title: Absolute and Conditional Convergence
order: 29
kps:
  - key: classify-convergence-type
    title: Classifying a series as absolutely convergent, conditionally convergent or divergent
    prerequisites: [alternating-series/alternating-series-test, comparison-tests/limit-comparison-test, ratio-and-root-tests/ratio-test]
  - key: rearrangement-and-statements
    title: Reasoning about statements involving absolute convergence and rearrangements
    prerequisites: [classify-convergence-type]
---

# Lesson: full
:: id=absolute-and-conditional-lesson minutes=20 title="Absolute and conditional convergence"

## Two ways for a series to converge
:: role=tutorial

So far an alternating series such as $\displaystyle\sum_{n=1}^{\infty} (-1)^{n} a_n$ with $a_n>0$ has had one question: does it converge? Now we ask *how* it converges, by also looking at the series of **absolute values**, $\displaystyle\sum |b_n|$, where $b_n = (-1)^n a_n$.

There are two cases when $\sum b_n$ converges:

- If $\sum |b_n|$ **converges**, then $\sum b_n$ converges too, and we say it is **absolutely convergent**. Dropping the signs did not hurt: the series is so well behaved that cancellation is not needed.

- If $\sum |b_n|$ **diverges** but $\sum b_n$ still **converges**, we say $\sum b_n$ is **conditionally convergent**. The positive and negative terms cancel just enough, and the convergence depends on that.

If $\sum b_n$ itself diverges, it is simply **divergent**.

![Flow chart for choosing a convergence test, from the nth-term test down to the comparison tests, with a note on absolute and conditional convergence](https://posh-nightingale-269.convex.site/dojo/figures/435e89bc0a68c38a.svg)

The chart above is a general guide for choosing a test; the next section is about the last step, what to conclude once you have an alternating series.

Because absolute convergence already implies convergence, **check absolute convergence first**. The absolute series has positive terms, so everything you know applies: $p$-series, comparison tests, the ratio test. Only if that fails do you test $\sum b_n$ itself, usually with the alternating series test: the terms $a_n$ must be positive, decreasing, and have limit $0$.

---

## Example: an absolutely convergent series
:: role=example kp=classify-convergence-type

Given $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n+1}}{n^{5/2}}$, which statements are true?

I. The series is absolutely convergent.

II. The series is conditionally convergent.

III. The series is convergent.

**Start with the absolute series**, since absolute convergence is checked first. Dropping the sign factor $(-1)^{n+1}$, whose size is $1$, gives

$$\sum_{n=1}^{\infty}\left|\frac{(-1)^{n+1}}{n^{5/2}}\right| = \sum_{n=1}^{\infty}\frac{1}{n^{5/2}}.$$

This is a $p$-series with $p = \tfrac52$. Since $p>1$ it converges, so the original series is absolutely convergent. Statement I is **true**.

**Statement II** says conditionally convergent, which means convergent but *not* absolutely. We just showed it is absolutely convergent, so II is **false**.

**Statement III:** absolute convergence implies convergence, so the series converges. III is **true**.

The true statements are I and III, so the answer is "I and III only".

---

:: role=check kp=classify-convergence-type id=classify-convergence-type-lesson-check-1a
? Given $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n}}{7n^{3}}$, which statements are true?

I. The series is absolutely convergent.

II. The series is conditionally convergent.

III. The series is divergent.

1. I only
2. II only
3. III only
4. I and II only
5. II and III only

**Correct:** 1

**Solution:**
**Step:** The absolute series is $\sum\dfrac{1}{7n^3} = \dfrac17\sum\dfrac1{n^3}$, a constant multiple of a $p$-series with $p=3>1$, so it converges. The series is absolutely convergent (I true), hence convergent, so it is neither conditionally convergent (II false) nor divergent (III false). Only I is true.

---

:: role=check kp=classify-convergence-type id=classify-convergence-type-lesson-check-1b
? Given $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n+1}}{\sqrt[4]{n^{7}}}$, which statements are true?

I. The series is absolutely convergent.

II. The series is conditionally convergent.

III. The series is convergent.

1. I and III only
2. II and III only
3. III only
4. I only
5. II only

**Correct:** 1

**Solution:**
**Step:** The absolute series is $\sum\dfrac{1}{n^{7/4}}$, a $p$-series with $p=\tfrac74>1$, so it converges. The series is absolutely convergent (I true) and therefore convergent (III true). It cannot be conditionally convergent (II false). The answer is "I and III only".

---

## Example: a conditionally convergent series
:: role=example kp=classify-convergence-type

For $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n}}{4n+1}$, which statements are true?

I. The series is absolutely convergent.

II. The series is conditionally convergent.

III. The series is divergent.

**Check absolute convergence first.** The absolute series is $\sum\dfrac{1}{4n+1}$. It looks like the harmonic series, so use limit comparison with $\sum\dfrac1n$:

$$\lim_{n\to\infty}\frac{1/(4n+1)}{1/n} = \lim_{n\to\infty}\frac{n}{4n+1}.$$

Putting $n=\infty$ gives $\dfrac{\infty}{\infty}$, so divide the top and the bottom by $n$: $\dfrac{1}{4+\frac1n}\to\dfrac14$. This is a finite positive number, and $\sum\frac1n$ diverges ($p=1$), so $\sum\frac{1}{4n+1}$ diverges. The series is **not** absolutely convergent, so statement I is false.

**Now test the series itself** with the alternating series test. Let $a_n = \dfrac{1}{4n+1}$. It is positive. It is decreasing, because a bigger $n$ makes the denominator bigger and the fraction smaller. And $a_n\to0$, since the denominator grows without bound.

All three conditions hold, so the series converges. It converges but not absolutely, so it is **conditionally convergent**: II is true and III is false.

Only II is true, so the answer is "II only".

---

:: role=check kp=classify-convergence-type id=classify-convergence-type-lesson-check-2a
? For $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n+1}}{3n+2}$, which statements are true?

I. The series is absolutely convergent.

II. The series is conditionally convergent.

III. The series is divergent.

1. II only
2. I only
3. III only
4. I and II only
5. II and III only

**Correct:** 1

**Solution:**
**Step:** The absolute series $\sum\dfrac1{3n+2}$ has limit comparison ratio $\dfrac{n}{3n+2} = \dfrac{1}{3+\frac2n}\to\dfrac13$ against the harmonic series, so it diverges and I is false. But $\dfrac1{3n+2}$ is positive, decreasing and tends to $0$, so the alternating series test shows the series converges. It is conditionally convergent: only II is true.

---

:: role=check kp=classify-convergence-type id=classify-convergence-type-lesson-check-2b
? For $\displaystyle\sum_{n=1}^{\infty}\frac{(-1)^{n}}{\sqrt[4]{n}}$, which statements are true?

I. The series is absolutely convergent.

II. The series is conditionally convergent.

III. The series is convergent.

1. II and III only
2. I and III only
3. III only
4. II only
5. I only

**Correct:** 1

**Solution:**
**Step:** The absolute series is $\sum n^{-1/4}$, a $p$-series with $p=\tfrac14\le1$, so it diverges and I is false. The terms $\dfrac1{\sqrt[4]n}$ are positive, decreasing and tend to $0$ (the root of $n$ grows without bound), so the alternating series test gives convergence: III is true. Converging without converging absolutely is conditional convergence, so II is true. Answer: "II and III only".

---

## Rearranging the terms of an infinite series
:: role=tutorial

Add up a *finite* list of numbers in any order and you always get the same total. For an infinite series that is not automatic, and absolute versus conditional convergence tells you exactly when it holds.

- **Absolutely convergent:** rearrange the terms any way you like, and the new series still converges to the **same sum**. For instance the sum of $\sum \frac{(-1)^{n}}{n!}$ does not change if you add the even-$n$ terms and the odd-$n$ terms separately.

- **Conditionally convergent:** rearranging can change the answer. In fact, for any target number $c$ there is a rearrangement of the terms whose sum is $c$, and there is even a rearrangement that diverges.

The reason: for a conditionally convergent series the positive terms alone add up to $+\infty$ and the negative terms alone to $-\infty$. You can keep taking positive terms until you pass the target, then negative terms until you drop below it, and repeat, steering the total wherever you like. In an absolutely convergent series both piles are finite, so there is no room to steer.

So you can only be sure that rearranging is safe when the series is **absolutely** convergent.

---

## Example: rearranging an absolutely convergent series
:: role=example kp=rearrangement-and-statements

Let $S=\displaystyle\sum_{n=1}^{\infty}a_n$ where $a_n=\dfrac{(-1)^{n}}{n^{3}\sqrt[4]{n}}$. Which statements are true?

I. $\displaystyle\sum_{n=1}^{\infty}|a_n|$ is convergent.

II. $\displaystyle\sum_{n=1}^{\infty}a_n$ is convergent.

III. The terms can be rearranged so that the new series converges to $2S$.

**Classify the series first.** The absolute values are $|a_n| = \dfrac{1}{n^3\cdot n^{1/4}} = \dfrac{1}{n^{13/4}}$. This is a $p$-series with $p=\tfrac{13}4>1$, so $\sum|a_n|$ converges. Statement I is **true**, and the series is absolutely convergent.

**Statement II:** absolute convergence implies convergence, so $\sum a_n$ converges. II is **true**.

**Statement III** asks for a rearrangement with sum $2S$. For an absolutely convergent series every rearrangement keeps the original sum $S$. Here $S\neq0$: the first term is $-1$ and the remaining terms are each smaller than $\frac1{2^{13/4}}\approx0.1$ and shrink fast, so they cannot cancel the $-1$, and $S<0$. Hence $2S\neq S$, so no rearrangement reaches $2S$. III is **false**.

The true statements are I and II, so the answer is "I and II only".

---

:: role=check kp=rearrangement-and-statements id=rearrangement-and-statements-lesson-check-1a
? Let $S=\displaystyle\sum_{n=1}^{\infty}a_n$ where $a_n=\dfrac{(-1)^{n}}{2^{n}}$. Which statements are true?

I. $\displaystyle\sum_{n=1}^{\infty}|a_n|$ is convergent.

II. $\displaystyle\sum_{n=1}^{\infty}a_n$ is divergent.

III. The terms can be rearranged so that the new series converges to $S+6$.

1. I only
2. II only
3. III only
4. I and III only
5. II and III only

**Correct:** 1

**Solution:**
**Step:** The absolute values $\dfrac1{2^n}$ form a geometric series with common ratio $\tfrac12$, and $|\tfrac12|<1$, so $\sum|a_n|$ converges: I is true. The series is then absolutely convergent, so it converges and II is false. Every rearrangement keeps the sum $S$, so none reaches $S+6$ and III is false. Only I is true.

---

:: role=check kp=rearrangement-and-statements id=rearrangement-and-statements-lesson-check-1b
? Let $S=\displaystyle\sum_{n=1}^{\infty}a_n$ where $a_n=\dfrac{(-1)^{n+1}}{(n+3)^{3}}$. Which statements are true?

I. $\displaystyle\sum_{n=1}^{\infty}|a_n|$ is divergent.

II. $\displaystyle\sum_{n=1}^{\infty}a_n$ is convergent.

III. The terms can be rearranged so that the new series converges to $S-1$.

1. II only
2. I only
3. III only
4. I and II only
5. II and III only

**Correct:** 1

**Solution:**
**Step:** Compare $\sum\dfrac1{(n+3)^3}$ with the convergent $p$-series $\sum\dfrac1{n^3}$: since $(n+3)^3>n^3$, each term is smaller, so by the direct comparison test $\sum|a_n|$ converges and I is false. The series is absolutely convergent, so it converges (II true), and no rearrangement changes its sum $S$, so $S-1$ is out of reach (III false). Answer: "II only".

---

## Example: rearranging a conditionally convergent series
:: role=example kp=rearrangement-and-statements

Let $a_n=\dfrac{(-1)^{n}}{\sqrt[4]{n}}$. Which statements are true?

I. $\displaystyle\sum_{n=1}^{\infty}|a_n|$ is convergent.

II. $\displaystyle\sum_{n=1}^{\infty}a_n$ is convergent.

III. The terms of $\displaystyle\sum_{n=1}^{\infty}a_n$ can be rearranged so that the new series converges to $7$.

**Test absolute convergence.** $|a_n| = n^{-1/4}$, so $\sum|a_n|$ is a $p$-series with $p=\tfrac14\le1$, which diverges. Statement I is **false**.

**Test the series itself** with the alternating series test. The sequence $\dfrac1{\sqrt[4]n}$ is positive and decreasing, and it tends to $0$ because $\sqrt[4]{n}$ grows without bound. So $\sum a_n$ converges, and II is **true**.

**Statement III.** The series converges but not absolutely, so it is conditionally convergent. Such a series can be rearranged to converge to any number we choose, including $7$. III is **true**.

The true statements are II and III, so the answer is "II and III only".

---

:: role=check kp=rearrangement-and-statements id=rearrangement-and-statements-lesson-check-2a
? Let $a_n=\dfrac{(-1)^{n}}{\sqrt[6]{n}}$. Which statements are true?

I. $\displaystyle\sum_{n=1}^{\infty}|a_n|$ is convergent.

II. $\displaystyle\sum_{n=1}^{\infty}a_n$ is convergent.

III. The terms of $\displaystyle\sum_{n=1}^{\infty}a_n$ can be rearranged so that the new series converges to $-2$.

1. II and III only
2. I and III only
3. III only
4. I and II only
5. II only

**Correct:** 1

**Solution:**
**Step:** $\sum|a_n| = \sum n^{-1/6}$ is a $p$-series with $p=\tfrac16\le1$, so it diverges: I is false. The terms $\dfrac1{\sqrt[6]n}$ are positive, decreasing and tend to $0$, so the alternating series test gives convergence: II is true. A conditionally convergent series can be rearranged to reach any target, so III is true. Answer: "II and III only".

---

:: role=check kp=rearrangement-and-statements id=rearrangement-and-statements-lesson-check-2b
? Let $a_n=\dfrac{5\,(-1)^{n}}{\sqrt{n+1}}$. Which statements are true?

I. $\displaystyle\sum_{n=1}^{\infty}|a_n|$ is divergent.

II. $\displaystyle\sum_{n=1}^{\infty}a_n$ is convergent.

III. Every rearrangement of the terms of $\displaystyle\sum_{n=1}^{\infty}a_n$ converges to the same sum.

1. I and II only
2. I and III only
3. II and III only
4. I only
5. III only

**Correct:** 1

**Solution:**
**Step:** For $\sum|a_n|=5\sum\dfrac{1}{\sqrt{n+1}}$, limit comparison with $\sum\dfrac1{\sqrt n}$ gives $\sqrt{\dfrac{n}{n+1}} = \dfrac{1}{\sqrt{1+\frac1n}}\to1$, and $\sum n^{-1/2}$ diverges ($p=\tfrac12$), so I is true. The terms $\dfrac5{\sqrt{n+1}}$ are positive, decreasing and tend to $0$, so $\sum a_n$ converges and II is true. The convergence is only conditional, so rearranging can change the sum and III is false. Answer: "I and II only".

---

# Lesson: recap
:: id=absolute-and-conditional-recap minutes=4

## Classifying
:: role=example kp=classify-convergence-type

Test $\sum|b_n|$ first. If it converges: absolutely convergent (and so convergent). If it diverges, test $\sum b_n$ with the alternating series test: if that passes, conditionally convergent; if not, divergent.

Example: $\displaystyle\sum\frac{(-1)^{n}}{n+6}$. The absolute series $\sum\frac1{n+6}$ diverges (limit comparison with $\sum\frac1n$ gives $\frac{n}{n+6}=\frac1{1+6/n}\to1$). The terms $\frac1{n+6}$ are positive, decreasing and tend to $0$, so the series converges. It is **conditionally convergent**.

---

## Rearranging
:: role=example kp=rearrangement-and-statements

Absolutely convergent: any rearrangement has the same sum. Conditionally convergent: rearrangements can reach any number, or diverge.

Example: $\displaystyle\sum\frac{(-1)^{n}}{n^{2}}$ is absolutely convergent ($p=2>1$), so rearranging never changes its sum. $\displaystyle\sum\frac{(-1)^{n}}{n^{1/3}}$ is only conditionally convergent, so some rearrangement sums to any number you pick.
