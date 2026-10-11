:: id=monotonic-from-terms-01 kp=monotonic-from-terms d=1
? Four sequences are plotted below, for $n = 1, 2, \dots, 8$. Which of the graphs represent increasing sequences?

![Four dot plots I to IV of eight terms each: increasing line, decreasing and levelling off, up then down, increasing faster](https://posh-nightingale-269.convex.site/dojo/figures/61c69f344e1c58b5.svg)

1. I only
2. II and III only
3. I and IV only
4. I, III and IV only
5. IV only

**Correct:** 3

**Solution:**
**Step:** An increasing sequence never goes down, so every dot must sit at or above the dot before it. Read each graph from left to right and look for a single step down.
**Step:** Graph I climbs by $2$ every step, $2,\ 4,\ 6,\ \dots,\ 16$, so it is increasing. Graph IV starts slowly and speeds up, $3,\ 3.5,\ 4.5,\ 6,\ \dots,\ 20$, and never steps down, so it is increasing too.
**Step:** Graph II falls at every step, so it is not increasing. Graph III rises to $8$ and then falls back to $1$, so the downward steps rule it out.
**Step:** The increasing sequences are I and IV, which is option 3.

---

:: id=monotonic-from-terms-02 kp=monotonic-from-terms d=1
? Four sequences are plotted below, for $n = 1, 2, \dots, 8$. Which of the graphs represent decreasing sequences?

![Four dot plots I to IV of eight terms each: increasing line, decreasing and levelling off, up then down, increasing faster](https://posh-nightingale-269.convex.site/dojo/figures/61c69f344e1c58b5.svg)

1. II and IV only
2. II only
3. I and II only
4. III only
5. I only

**Correct:** 2

**Solution:**
**Step:** A decreasing sequence never goes up, so every dot must sit at or below the dot before it. Read each graph from left to right and look for a single step up.
**Step:** Graph II drops from $20$ to $14$ to $10$ and keeps falling, with smaller and smaller drops but never a rise: $20,\ 14,\ 10,\ 7,\ 5,\ 4,\ 3.5,\ 3.2$. It is decreasing.
**Step:** Graphs I and IV both rise at every step, so they are not decreasing. Graph III rises at first ($1,\ 3,\ 6,\ 8$), so it is not decreasing either, even though it falls later.
**Step:** The only decreasing sequence is II, which is option 2.

---

:: id=monotonic-from-terms-03 kp=monotonic-from-terms d=2
? Four sequences are plotted below, for $n = 1, 2, \dots, 8$. Which of the graphs represent sequences that are neither increasing nor decreasing?

![Four dot plots I to IV of eight terms each: increasing line, decreasing and levelling off, up then down, increasing faster](https://posh-nightingale-269.convex.site/dojo/figures/61c69f344e1c58b5.svg)

1. I and IV only
2. II only
3. III and IV only
4. III only
5. II and III only

**Correct:** 4

**Solution:**
**Step:** A sequence is neither increasing nor decreasing when it contains a step up and also a step down. So we look for graphs that do both.
**Step:** Graph III rises ($1,\ 3,\ 6,\ 8$) and then falls ($8,\ 7,\ 5,\ 3,\ 1$), so it has both kinds of step and is neither.
**Step:** Graphs I and IV only rise, and graph II only falls, so each of those is monotonic.
**Step:** The only graph that is neither is III, option 4.

---

:: id=monotonic-from-terms-04 kp=monotonic-from-terms d=2
? Four sequences are plotted below, for $n = 1, 2, \dots, 8$. Which of the graphs represent increasing sequences?

![Four dot plots I to IV of eight terms each: decreasing line crossing zero, increasing from zero, down then up, alternating between 6 and 2](https://posh-nightingale-269.convex.site/dojo/figures/87f124714f163201.svg)

1. II only
2. I and II only
3. II and III only
4. II and IV only
5. IV only

**Correct:** 1

**Solution:**
**Step:** An increasing sequence has no step down. Read each graph from left to right and look for a dot that sits below the one before it.
**Step:** Graph II has dots $0,\ 1,\ 3,\ 6,\ 10,\ 15,\ 21,\ 28$, each higher than the last, so it is increasing.
**Step:** Graph I falls by $2$ every step, so it is decreasing, not increasing. Graph III falls from $8$ down to $1$ before it turns round, and graph IV jumps down from $6$ to $2$ at every other step, so both have steps down.
**Step:** Only graph II is increasing, option 1.

---

:: id=monotonic-from-terms-05 kp=monotonic-from-terms d=2
? Four sequences are plotted below, for $n = 1, 2, \dots, 8$. Which of the graphs represent decreasing sequences?

![Four dot plots I to IV of eight terms each: decreasing line crossing zero, increasing from zero, down then up, alternating between 6 and 2](https://posh-nightingale-269.convex.site/dojo/figures/87f124714f163201.svg)

1. II only
2. I and III only
3. III only
4. I and IV only
5. I only

**Correct:** 5

**Solution:**
**Step:** A decreasing sequence has no step up. Read each graph from left to right and look for a dot that sits above the one before it.
**Step:** Graph I falls by $2$ at every step, $9,\ 7,\ 5,\ \dots,\ -5$, crossing below zero without ever rising. It is decreasing.
**Step:** Graph II rises throughout. Graph III falls at first ($8,\ 4,\ 2,\ 1$) but then rises ($1,\ 2,\ 4,\ 8,\ 16$), and graph IV jumps up from $2$ to $6$ every other step, so none of those is decreasing.
**Step:** Only graph I is decreasing, option 5.

---

:: id=monotonic-from-terms-06 kp=monotonic-from-terms d=3
? Four sequences are plotted below, for $n = 1, 2, \dots, 8$. Which of the graphs represent sequences that are neither increasing nor decreasing?

![Four dot plots I to IV of eight terms each: decreasing line crossing zero, increasing from zero, down then up, alternating between 6 and 2](https://posh-nightingale-269.convex.site/dojo/figures/87f124714f163201.svg)

1. IV only
2. III only
3. III and IV only
4. I, III and IV only
5. II and IV only

**Correct:** 3

**Solution:**
**Step:** A sequence is neither increasing nor decreasing exactly when it has at least one step up and at least one step down. Check each graph for both kinds of step.
**Step:** Graph I only steps down and graph II only steps up, so those two are monotonic.
**Step:** Graph III steps down from $8$ to $1$ and then steps up from $1$ to $16$, so it has both kinds and is neither.
**Step:** Graph IV alternates $6,\ 2,\ 6,\ 2,\ \dots$: it steps down, then up, then down again, so it has both kinds and is neither. A graph that keeps bouncing is never monotonic.
**Step:** The graphs that are neither are III and IV, option 3.

---

:: id=monotonic-from-terms-07 kp=monotonic-from-terms d=4
? Four sequences are plotted below, for $n = 1, 2, \dots, 8$. Which of the graphs represent increasing sequences?

![Four dot plots I to IV of eight terms each: constant, staircase up, staircase down, up then down with a repeat at the peak](https://posh-nightingale-269.convex.site/dojo/figures/04b11a8364ea2e59.svg)

1. II only
2. I and II only
3. II and IV only
4. I, II and IV only
5. I only

**Correct:** 2

**Solution:**
**Step:** Increasing here means each term is at least as big as the one before, so equal neighbours are allowed. What rules a graph out is a step down.
**Step:** Graph II is a staircase, $1,\ 2,\ 2,\ 3,\ 3,\ 4,\ 4,\ 5$. It stays level for a step and then climbs, but it never goes down, so it is increasing.
**Step:** Graph I is a flat row of dots at height $4$. Every term equals the one before it, so no term is smaller than its predecessor, and it counts as increasing. A constant sequence is both increasing and decreasing.
**Step:** Graph III only steps down. Graph IV climbs to $7$ and then falls to $1$, so it has steps down. Neither is increasing.
**Step:** The increasing sequences are I and II, option 2. Do not drop graph I just because it looks "flat".

---

:: id=monotonic-from-terms-08 kp=monotonic-from-terms d=4
? Four sequences are plotted below, for $n = 1, 2, \dots, 8$. Which of the graphs represent decreasing sequences?

![Four dot plots I to IV of eight terms each: constant, staircase up, staircase down, up then down with a repeat at the peak](https://posh-nightingale-269.convex.site/dojo/figures/04b11a8364ea2e59.svg)

1. III only
2. I only
3. III and IV only
4. I and III only
5. I, III and IV only

**Correct:** 4

**Solution:**
**Step:** Decreasing here means each term is at most as big as the one before, so equal neighbours are allowed. What rules a graph out is a step up.
**Step:** Graph III reads $10,\ 8,\ 8,\ 5,\ 5,\ 5,\ 2,\ 1$. It has flat stretches but never rises, so it is decreasing.
**Step:** Graph I is a flat row at height $4$. No term is larger than the one before it, so it is decreasing too (and increasing as well, since it is constant).
**Step:** Graph II is a staircase going up, and graph IV rises from $3$ to $7$ before falling, so each has steps up and neither is decreasing.
**Step:** The decreasing sequences are I and III, option 4.

---

:: id=monotonic-from-terms-09 kp=monotonic-from-terms d=4
? Four sequences are plotted below, for $n = 1, 2, \dots, 8$. Which of the graphs represent sequences that are neither increasing nor decreasing?

![Four dot plots I to IV of eight terms each: constant, staircase up, staircase down, up then down with a repeat at the peak](https://posh-nightingale-269.convex.site/dojo/figures/04b11a8364ea2e59.svg)

1. III and IV only
2. IV only
3. II and IV only
4. I only
5. None of the graphs

**Correct:** 2

**Solution:**
**Step:** A sequence is neither increasing nor decreasing only if it has a step up and a step down. Flat stretches do not count as either, so they cannot make a sequence "neither".
**Step:** Graph I is constant, which is both increasing and decreasing, so it is not neither. Graph II never steps down, so it is increasing. Graph III never steps up, so it is decreasing.
**Step:** Graph IV climbs, $3,\ 5,\ 7$, stays level for one step, and then falls, $7,\ 6,\ 4,\ 2,\ 1$. It has steps up and steps down, so it is neither.
**Step:** Only graph IV qualifies, option 2.

---

:: id=monotonic-from-terms-10 kp=monotonic-from-terms d=1
? Which of the following sequences, defined for $n \ge 1$, are increasing?

I. $a_n = n + 4$

II. $b_n = 3n^2$

III. $c_n = \dfrac{9}{n}$

1. $a_n$ and $b_n$ only
2. $b_n$ only
3. $a_n$, $b_n$ and $c_n$
4. $c_n$ only
5. None of these sequences

**Correct:** 1

**Solution:**
**Step:** For simple formulas we write out the first few terms and look at the trend. For $a_n$ the terms are $5,\ 6,\ 7,\ 8,\ \dots$: each is $1$ more than the last, so it is increasing.
**Step:** For $b_n$ the terms are $3,\ 12,\ 27,\ 48,\ \dots$. Squares grow as $n$ grows, so it is increasing.
**Step:** For $c_n$ the terms are $9,\ 4.5,\ 3,\ 2.25,\ \dots$. Dividing $9$ by a bigger number gives a smaller result, so it is decreasing, not increasing.
**Step:** The increasing sequences are $a_n$ and $b_n$, option 1.

---

:: id=monotonic-from-terms-11 kp=monotonic-from-terms d=2
? Which of the following sequences, defined for $n \ge 1$, are decreasing?

I. $a_n = 20 - 2n$

II. $b_n = 6$

III. $c_n = \sqrt{n}$

1. $a_n$ only
2. $b_n$ and $c_n$ only
3. $a_n$ and $c_n$ only
4. $a_n$ and $b_n$ only
5. $a_n$, $b_n$ and $c_n$

**Correct:** 4

**Solution:**
**Step:** Write out the first few terms of each sequence. For $a_n$ they are $18,\ 16,\ 14,\ 12,\ \dots$, dropping by $2$ each time, so it is decreasing.
**Step:** The sequence $b_n = 6$ is constant: $6,\ 6,\ 6,\ \dots$. Each term is at most the previous one (they are equal), so a constant sequence counts as decreasing, and as increasing as well.
**Step:** For $c_n$ the terms are $1,\ 1.41,\ 1.73,\ 2,\ \dots$, rising, so it is not decreasing.
**Step:** The decreasing sequences are $a_n$ and $b_n$, option 4.

---

:: id=monotonic-from-terms-12 kp=monotonic-from-terms d=2
? Which of the following sequences, defined for $n \ge 1$, are increasing?

I. $a_n = -\dfrac{4}{n}$

II. $b_n = 2^{-n}$

III. $c_n = \ln n$

1. $a_n$ only
2. $b_n$ only
3. $a_n$ and $c_n$ only
4. $c_n$ only
5. $a_n$ and $b_n$ only

**Correct:** 3

**Solution:**
**Step:** For $a_n$ the terms are $-4,\ -2,\ -\tfrac43,\ -1,\ \dots$. The fraction $\dfrac4n$ shrinks as $n$ grows, so subtracting it takes away less and less, and the terms climb toward $0$. It is increasing.
**Step:** For $b_n = 2^{-n} = \left(\tfrac12\right)^{n}$ the terms are $\tfrac12,\ \tfrac14,\ \tfrac18,\ \dots$, halving each time, so it is decreasing.
**Step:** For $c_n = \ln n$ the terms are $0,\ 0.69,\ 1.10,\ 1.39,\ \dots$, and the logarithm grows with $n$, so it is increasing.
**Step:** The increasing sequences are $a_n$ and $c_n$, option 3.

---

:: id=monotonic-from-terms-13 kp=monotonic-from-terms d=3
? Which of the following sequences, defined for $n \ge 1$, are decreasing?

I. $a_n = (0.8)^{\,n}$

II. $b_n = -n^2$

III. $c_n = (-1)^{\,n}$

1. $a_n$ and $b_n$ only
2. $a_n$ and $c_n$ only
3. $b_n$ and $c_n$ only
4. $b_n$ only
5. $a_n$, $b_n$ and $c_n$

**Correct:** 1

**Solution:**
**Step:** For $a_n$ the terms are $0.8,\ 0.64,\ 0.512,\ \dots$: multiplying by a number between $0$ and $1$ makes each term smaller. It is decreasing.
**Step:** For $b_n$ the terms are $-1,\ -4,\ -9,\ -16,\ \dots$. Squares grow, so their negatives fall. It is decreasing.
**Step:** For $c_n$ the terms are $-1,\ 1,\ -1,\ 1,\ \dots$. The sequence steps up from $-1$ to $1$ and down from $1$ to $-1$ forever, so it is neither increasing nor decreasing.
**Step:** The decreasing sequences are $a_n$ and $b_n$, option 1. Alternating signs always break monotonicity.

---

:: id=monotonic-from-terms-14 kp=monotonic-from-terms d=3
? Which of the following sequences, defined for $n \ge 1$, are increasing?

I. $a_n = n^2 - 6n$

II. $b_n = 5 - \dfrac1n$

III. $c_n = \dfrac{n^2 + 1}{n}$

1. $a_n$ and $b_n$ only
2. $b_n$ only
3. $a_n$ and $c_n$ only
4. $a_n$, $b_n$ and $c_n$
5. $b_n$ and $c_n$ only

**Correct:** 5

**Solution:**
**Step:** For $a_n$ the terms are $-5,\ -8,\ -9,\ -8,\ -5,\ \dots$. It goes down from $-5$ to $-9$ and then comes back up, so it is not increasing.
**Step:** For $b_n$ the terms are $4,\ 4.5,\ 4.67,\ 4.75,\ \dots$. The subtracted piece $\dfrac1n$ shrinks, so the terms climb. It is increasing.
**Step:** For $c_n$ first simplify: $\dfrac{n^2 + 1}{n} = n + \dfrac1n$, with terms $2,\ 2.5,\ 3.33,\ 4.25,\ \dots$. Each is bigger than the last, so it is increasing.
**Step:** The increasing sequences are $b_n$ and $c_n$, option 5. The early terms of $a_n$ show why we must look at more than the first step.

---

:: id=monotonic-from-terms-15 kp=monotonic-from-terms d=4
? Which of the following sequences, defined for $n \ge 1$, are decreasing?

I. $a_n = \dfrac{n+3}{n}$

II. $b_n = \dfrac{2^{\,n}}{n!}$

III. $c_n = \dfrac{3^{\,n}}{n!}$

1. $a_n$ only
2. $a_n$ and $b_n$ only
3. $b_n$ and $c_n$ only
4. $a_n$, $b_n$ and $c_n$
5. $a_n$ and $c_n$ only

**Correct:** 2

**Solution:**
**Step:** For $a_n$ write $\dfrac{n+3}{n} = 1 + \dfrac3n$. The terms are $4,\ 2.5,\ 2,\ 1.75,\ \dots$, and $\dfrac3n$ shrinks as $n$ grows, so $a_n$ is decreasing.
**Step:** For $b_n$ the terms are $\dfrac21 = 2,\ \dfrac42 = 2,\ \dfrac86 = \tfrac43,\ \dfrac{16}{24} = \tfrac23,\ \dots$. The first two terms are equal and after that they fall, and no term is larger than the one before, so $b_n$ is decreasing.
**Step:** For $c_n$ the terms are $3,\ \tfrac92 = 4.5,\ \tfrac{27}{6} = 4.5,\ \tfrac{81}{24} = 3.375,\ \dots$. The sequence steps up from $3$ to $4.5$ at the start, so it is not decreasing, even though it falls afterwards.
**Step:** The decreasing sequences are $a_n$ and $b_n$, option 2. Equal neighbours are allowed, but a single step up is not.

---

:: id=monotonic-from-terms-16 kp=monotonic-from-terms d=4
? Which of the following sequences, defined for $n \ge 1$, are increasing?

I. $a_n = \dfrac{2n - 1}{n}$

II. $b_n = n^2 - n$

III. $c_n = \dfrac{n^2}{2^{\,n}}$

1. $a_n$ only
2. $b_n$ only
3. $a_n$ and $c_n$ only
4. $a_n$ and $b_n$ only
5. $b_n$ and $c_n$ only

**Correct:** 4

**Solution:**
**Step:** For $a_n$ write $\dfrac{2n-1}{n} = 2 - \dfrac1n$. The terms are $1,\ 1.5,\ 1.67,\ 1.75,\ \dots$, and the subtracted piece $\dfrac1n$ shrinks, so $a_n$ is increasing.
**Step:** For $b_n$ the terms are $0,\ 2,\ 6,\ 12,\ 20,\ \dots$, and $n^2 - n = n(n-1)$ grows with $n$, so $b_n$ is increasing.
**Step:** For $c_n$ the terms are $\tfrac12,\ 1,\ \tfrac98,\ 1,\ \tfrac{25}{32},\ \dots$. The sequence rises to $\tfrac98$ and then drops back to $1$, so it has a step up and a step down. It is neither.
**Step:** The increasing sequences are $a_n$ and $b_n$, option 4. The power $2^{\,n}$ eventually beats $n^2$, which is why $c_n$ turns around.
