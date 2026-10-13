:: id=series-parallel-reliability-01 kp=series-parallel-reliability d=1 section=series-parallel-reliability-sec1
? Two components in series have reliabilities $0.9$ and $0.8$. Find the probability that the system works.

![Components A and B in series: the signal passes through A then B](https://posh-nightingale-269.convex.site/dojo/figures/09988aec7438cbee.svg)

**Answer:** 0.72

**Solution:**
**Step:** Recall the reliability of independent components. In **series** the system works only if every component works; in **parallel** it fails only if every component fails:
$$R_{\text{series}} = R_1 R_2 \cdots R_n, \qquad R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n).$$
**Step:** In series there is one path, so the system works only if both components work.
**Step:** The components fail independently, so the probabilities multiply: $0.9 \times 0.8$.
**Step:** The product is $0.72$, which is below the weaker component, as a series system must be.

---

:: id=series-parallel-reliability-02 kp=series-parallel-reliability d=1 section=series-parallel-reliability-sec2
? Two components in parallel have reliabilities $0.9$ and $0.8$. Find the probability that the system works.

![Components A and B in parallel: two separate paths from left to right](https://posh-nightingale-269.convex.site/dojo/figures/65fb47b6644f9667.svg)

**Answer:** 0.98

**Solution:**
**Step:** Recall the reliability of independent components. In **series** the system works only if every component works; in **parallel** it fails only if every component fails:
$$R_{\text{series}} = R_1 R_2 \cdots R_n, \qquad R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n).$$
**Step:** In parallel, the system fails only if both components fail. The failure probabilities are $1 - 0.9 = 0.1$ and $1 - 0.8 = 0.2$.
**Step:** The failures are independent, so both fail with probability $0.1 \times 0.2 = 0.02$.
**Step:** The system works otherwise: $1 - 0.02 = 0.98$, which is higher than either component alone.

---

:: id=series-parallel-reliability-03 kp=series-parallel-reliability d=1 section=series-parallel-reliability-sec1
? Three components in series have reliabilities $0.9$, $0.8$ and $0.5$. Find the probability that the system works.

![Three components A, B and C in series](https://posh-nightingale-269.convex.site/dojo/figures/5c602c78b4e1c26a.svg)

**Answer:** 0.36

**Solution:**
**Step:** Recall the reliability of independent components. In **series** the system works only if every component works; in **parallel** it fails only if every component fails:
$$R_{\text{series}} = R_1 R_2 \cdots R_n, \qquad R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n).$$
**Step:** All three must work, so we multiply the three reliabilities.
**Step:** Multiply the first two reliabilities: $0.9 \times 0.8 = 0.72$.
**Step:** Then multiply by the third: $0.72 \times 0.5 = 0.36$, which is below the weakest component, $0.5$.

---

:: id=series-parallel-reliability-04 kp=series-parallel-reliability d=1 section=series-parallel-reliability-sec2
? Two components in parallel each have reliability $0.5$. Find the probability that the system works.

**Answer:** 0.75

**Solution:**
**Step:** Recall the reliability of independent components. In **series** the system works only if every component works; in **parallel** it fails only if every component fails:
$$R_{\text{series}} = R_1 R_2 \cdots R_n, \qquad R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n).$$
**Step:** The system fails only if both components fail, so we work with the failure probabilities.
**Step:** Each component fails with probability $1 - 0.5 = 0.5$, so both fail with probability $0.5 \times 0.5 = 0.25$.
**Step:** The system works with probability $1 - 0.25 = 0.75$.

---

:: id=series-parallel-reliability-05 kp=series-parallel-reliability d=1 section=series-parallel-reliability-sec1
? A system is a chain of components in series. What happens to its reliability when one more independent component, with reliability below $1$, is added to the chain?

1. It increases, since there are more parts
2. It stays the same
3. It decreases, since one more part must work
4. It becomes $1$
5. It cannot be determined

**Correct:** 3

**Solution:**
**Step:** Recall the reliability of independent components. In **series** the system works only if every component works; in **parallel** it fails only if every component fails:
$$R_{\text{series}} = R_1 R_2 \cdots R_n, \qquad R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n).$$
**Step:** In a series system every part must work, so the reliability is the product of all the reliabilities.
**Step:** Adding another factor below $1$ makes the product smaller. For example $0.9$ becomes $0.9 \times 0.95 = 0.855$.
**Step:** A longer chain is less reliable than a shorter one, which is option 3.

---

:: id=series-parallel-reliability-06 kp=series-parallel-reliability d=1 section=series-parallel-reliability-sec2
? Two identical components each have reliability $0.9$. Which arrangement is more reliable, and what is its reliability?

1. Series, with reliability $0.81$
2. Series, with reliability $0.99$
3. Parallel, with reliability $0.81$
4. Parallel, with reliability $0.99$
5. They are equally reliable

**Correct:** 4

**Solution:**
**Step:** Recall the reliability of independent components. In **series** the system works only if every component works; in **parallel** it fails only if every component fails:
$$R_{\text{series}} = R_1 R_2 \cdots R_n, \qquad R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n).$$
**Step:** In series both must work, so the reliability is $0.9 \times 0.9 = 0.81$.
**Step:** In parallel the system fails only if both fail: $1 - 0.1 \times 0.1 = 1 - 0.01 = 0.99$.
**Step:** Parallel is more reliable, with reliability $0.99$. That is option 4.

---

:: id=series-parallel-reliability-07 kp=series-parallel-reliability d=2 section=series-parallel-reliability-sec2
? Two components in parallel have reliabilities $0.9$ and $0.8$. Find the probability that the system **fails**.

**Answer:** 0.02

**Solution:**
**Step:** Recall the reliability of independent components. In **series** the system works only if every component works; in **parallel** it fails only if every component fails:
$$R_{\text{series}} = R_1 R_2 \cdots R_n, \qquad R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n).$$
**Step:** A parallel system fails only when every component fails.
**Step:** The failure probabilities are $1 - 0.9 = 0.1$ and $1 - 0.8 = 0.2$.
**Step:** The failures are independent, so the system fails with probability $0.1 \times 0.2 = 0.02$.

---

:: id=series-parallel-reliability-08 kp=series-parallel-reliability d=2 section=series-parallel-reliability-sec1
? Three components in series each have reliability $0.99$. Find the probability that the system works.

**Answer:** 0.970299

**Solution:**
**Step:** Recall the reliability of independent components. In **series** the system works only if every component works; in **parallel** it fails only if every component fails:
$$R_{\text{series}} = R_1 R_2 \cdots R_n, \qquad R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n).$$
**Step:** In series all three components must work, and they are independent, so the probability is $0.99^3$.
**Step:** Square first, since $0.99^2 = 0.9801$.
**Step:** Multiply by $0.99$ once more: $0.9801 \times 0.99 = 0.9801 - 0.009801 = 0.970299$.

---

:: id=series-parallel-reliability-09 kp=series-parallel-reliability d=2 section=series-parallel-reliability-sec2
? Two components in parallel have reliabilities $0.6$ and $0.7$. Fill in the working.

**Template:** $P(\text{works}) = 1 - (\blank{0.4})(\blank{0.3}) = \blank{0.88}$

**Solution:**
**Step:** Recall the reliability of independent components. In **series** the system works only if every component works; in **parallel** it fails only if every component fails:
$$R_{\text{series}} = R_1 R_2 \cdots R_n, \qquad R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n).$$
**Step:** The system fails only if both components fail, so we need the two failure probabilities first.
**Step:** They are $1 - 0.6 = 0.4$ and $1 - 0.7 = 0.3$, which fill the first two blanks.
**Step:** Both fail with probability $0.4 \times 0.3 = 0.12$, so the system works with probability $1 - 0.12 = 0.88$.

---

:: id=series-parallel-reliability-10 kp=series-parallel-reliability d=2 section=series-parallel-reliability-sec2
? Three components in parallel have reliabilities $0.9$, $0.8$ and $0.7$. Find the probability that the system works.

![Three components A, B and C in parallel](https://posh-nightingale-269.convex.site/dojo/figures/7c942ec100c65801.svg)

**Answer:** 0.994

**Solution:**
**Step:** Recall the reliability of independent components. In **series** the system works only if every component works; in **parallel** it fails only if every component fails:
$$R_{\text{series}} = R_1 R_2 \cdots R_n, \qquad R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n).$$
**Step:** The system fails only if all three components fail. The failure probabilities are $0.1$, $0.2$ and $0.3$.
**Step:** The failures are independent, so all three fail with probability $0.1 \times 0.2 \times 0.3 = 0.006$.
**Step:** The system works with probability $1 - 0.006 = 0.994$.

---

:: id=series-parallel-reliability-11 kp=series-parallel-reliability d=2 section=series-parallel-reliability-sec1
? Two components in series have reliabilities $0.92$ and $0.5$. Find the probability that the system works.

**Answer:** 0.46

**Solution:**
**Step:** Recall the reliability of independent components. In **series** the system works only if every component works; in **parallel** it fails only if every component fails:
$$R_{\text{series}} = R_1 R_2 \cdots R_n, \qquad R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n).$$
**Step:** In series both must work, so we multiply the two reliabilities: $0.92 \times 0.5$.
**Step:** Multiplying by $0.5$ halves the number, so half of $0.92$ is $0.46$.
**Step:** The result is below the weaker component's $0.5$, as a series system must be.

---

:: id=series-parallel-reliability-12 kp=series-parallel-reliability d=2 section=series-parallel-reliability-sec2
? Two components in parallel each have reliability $0.95$. Find the probability that the system works.

**Answer:** 0.9975

**Solution:**
**Step:** Recall the reliability of independent components. In **series** the system works only if every component works; in **parallel** it fails only if every component fails:
$$R_{\text{series}} = R_1 R_2 \cdots R_n, \qquad R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n).$$
**Step:** The system fails only if both components fail, and each fails with probability $1 - 0.95 = 0.05$.
**Step:** The failures are independent, so both fail with probability $0.05 \times 0.05 = 0.0025$.
**Step:** The system works with probability $1 - 0.0025 = 0.9975$, much higher than one component alone.

---

:: id=series-parallel-reliability-13 kp=series-parallel-reliability d=2 section=series-parallel-reliability-sec3
? Component $A$ has reliability $0.9$. It is in series with a parallel pair $B$ and $C$, with reliabilities $0.7$ and $0.8$. Find the probability that the system works.

![Component A in series with a parallel pair B and C](https://posh-nightingale-269.convex.site/dojo/figures/351a67daa1234192.svg)

**Answer:** 0.846

**Solution:**
**Step:** Recall the reliability of independent components. In **series** the system works only if every component works; in **parallel** it fails only if every component fails:
$$R_{\text{series}} = R_1 R_2 \cdots R_n, \qquad R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n).$$
**Step:** Collapse the parallel pair first. It works unless both fail, with probability $1 - (0.3)(0.2) = 1 - 0.06 = 0.94$.
**Step:** Now the system is two boxes in series: $A$ with $0.9$ and the pair with $0.94$.
**Step:** Multiply: $0.9 \times 0.94 = 0.846$.

---

:: id=series-parallel-reliability-14 kp=series-parallel-reliability d=2 section=series-parallel-reliability-sec4
? A parallel pair $A$ and $B$ is in series with a parallel pair $C$ and $D$. All four components have reliability $0.9$. Find the probability that the system works.

![A parallel pair A and B in series with a parallel pair C and D](https://posh-nightingale-269.convex.site/dojo/figures/f50b300a25921720.svg)

**Answer:** 0.9801

**Solution:**
**Step:** Recall the reliability of independent components. In **series** the system works only if every component works; in **parallel** it fails only if every component fails:
$$R_{\text{series}} = R_1 R_2 \cdots R_n, \qquad R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n).$$
**Step:** Each parallel pair works unless both of its components fail, so it works with probability $1 - (0.1)(0.1) = 0.99$.
**Step:** The two pairs are in series, so both pairs must work, and the pairs are independent.
**Step:** Multiply the two pair reliabilities: $0.99 \times 0.99 = 0.9801$.

---

:: id=series-parallel-reliability-15 kp=series-parallel-reliability d=2 section=series-parallel-reliability-sec3
? Components $A$ and $B$, in series, form one path. A single component $C$ forms a second path in parallel with the first. The reliabilities are $A = 0.9$, $B = 0.8$ and $C = 0.6$. Find the probability that the system works.

![A series pair A and B in parallel with component C](https://posh-nightingale-269.convex.site/dojo/figures/a3850c369de74eff.svg)

**Answer:** 0.888

**Solution:**
**Step:** Recall the reliability of independent components. In **series** the system works only if every component works; in **parallel** it fails only if every component fails:
$$R_{\text{series}} = R_1 R_2 \cdots R_n, \qquad R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n).$$
**Step:** Collapse the series path first. It works only if both components work: $0.9 \times 0.8 = 0.72$.
**Step:** Now two paths are in parallel, with reliabilities $0.72$ and $0.6$. The system fails if both paths fail: $(0.28)(0.4) = 0.112$.
**Step:** The system works with probability $1 - 0.112 = 0.888$.

---

:: id=series-parallel-reliability-16 kp=series-parallel-reliability d=2 section=series-parallel-reliability-sec3
? Two paths are in parallel. Each path is a series pair, $A$ then $B$ on the first and $C$ then $D$ on the second. All four components have reliability $0.9$. Find the probability that the system works. Round to $4$ decimal places.

![Two series pairs, A with B and C with D, in parallel](https://posh-nightingale-269.convex.site/dojo/figures/bcf2280e28503922.svg)

**Answer:** 0.9639

**Solution:**
**Step:** Recall the reliability of independent components. In **series** the system works only if every component works; in **parallel** it fails only if every component fails:
$$R_{\text{series}} = R_1 R_2 \cdots R_n, \qquad R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n).$$
**Step:** Each path works only if both of its components work, so it works with probability $0.9 \times 0.9 = 0.81$ and fails with probability $0.19$.
**Step:** The paths are in parallel, so both fail with probability $0.19 \times 0.19 = 0.0361$.
**Step:** The system works with probability $1 - 0.0361 = 0.9639$.

---

:: id=series-parallel-reliability-17 kp=series-parallel-reliability d=2 section=series-parallel-reliability-sec3
? Component $A$ has reliability $0.95$. It is in series with three components $B$, $C$ and $D$ in parallel, each with reliability $0.5$. Find the probability that the system works. Round to $5$ decimal places.

![Component A, then a parallel triple B, C and D](https://posh-nightingale-269.convex.site/dojo/figures/a0e57fb2ca9256fb.svg)

**Answer:** 0.83125

**Solution:**
**Step:** Recall the reliability of independent components. In **series** the system works only if every component works; in **parallel** it fails only if every component fails:
$$R_{\text{series}} = R_1 R_2 \cdots R_n, \qquad R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n).$$
**Step:** Collapse the parallel triple first. It fails only if all three fail: $0.5^3 = 0.125$.
**Step:** So the triple works with probability $1 - 0.125 = 0.875$.
**Step:** It is in series with $A$, so multiply: $0.95 \times 0.875 = 0.83125$.

---

:: id=series-parallel-reliability-18 kp=series-parallel-reliability d=2 section=series-parallel-reliability-sec4
? A parallel pair $A$ and $B$ is followed in series by $C$ and then $D$. The reliabilities are $A = 0.8$, $B = 0.7$, $C = 0.9$ and $D = 0.95$. Find the probability that the system works. Round to $4$ decimal places.

![A parallel pair A and B, then component C, then component D](https://posh-nightingale-269.convex.site/dojo/figures/2209dbacf752065a.svg)

**Answer:** 0.8037

**Solution:**
**Step:** Recall the reliability of independent components. In **series** the system works only if every component works; in **parallel** it fails only if every component fails:
$$R_{\text{series}} = R_1 R_2 \cdots R_n, \qquad R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n).$$
**Step:** Collapse the pair first. It works unless both fail: $1 - (0.2)(0.3) = 0.94$.
**Step:** Now three boxes are in series, with reliabilities $0.94$, $0.9$ and $0.95$, so we multiply all three.
**Step:** Multiply the last two first: $0.9 \times 0.95 = 0.855$.
**Step:** Then multiply by the pair: $0.94 \times 0.855 = 0.8037$.

---

:: id=series-parallel-reliability-19 kp=series-parallel-reliability d=3 section=series-parallel-reliability-sec3
? Component $A$ has reliability $0.9$. It is in series with a parallel group. The group has $B$ alone on one branch, with reliability $0.8$, and $C$ then $D$ in series on the other, with reliabilities $0.7$ and $0.6$. Find the probability that the system works. Round to $4$ decimal places.

![Component A in series with a parallel pair, where one branch is B alone and the other is C then D](https://posh-nightingale-269.convex.site/dojo/figures/852b9d6ab7024dfe.svg)

**Answer:** 0.7956

**Solution:**
**Step:** Recall the reliability of independent components. In **series** the system works only if every component works; in **parallel** it fails only if every component fails:
$$R_{\text{series}} = R_1 R_2 \cdots R_n, \qquad R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n).$$
**Step:** Start with the innermost block. The branch $C$ then $D$ works with probability $0.7 \times 0.6 = 0.42$.
**Step:** The group has two branches in parallel, with reliabilities $0.8$ and $0.42$. It fails if both branches fail: $(0.2)(0.58) = 0.116$.
**Step:** So the group works with probability $1 - 0.116 = 0.884$.
**Step:** The group is in series with $A$: $0.9 \times 0.884 = 0.7956$.

---

:: id=series-parallel-reliability-20 kp=series-parallel-reliability d=3 section=series-parallel-reliability-sec4
? A parallel pair $A$ and $B$ is followed by a parallel pair $C$ and $D$, then by component $E$. The reliabilities are $A = B = 0.9$, $C = D = 0.8$ and $E = 0.95$. Find the probability that the system works. Round to $5$ decimal places.

![Parallel pair A and B, then a parallel pair C and D, then component E](https://posh-nightingale-269.convex.site/dojo/figures/d7b04ebb4fdfb658.svg)

**Answer:** 0.90288

**Solution:**
**Step:** Recall the reliability of independent components. In **series** the system works only if every component works; in **parallel** it fails only if every component fails:
$$R_{\text{series}} = R_1 R_2 \cdots R_n, \qquad R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n).$$
**Step:** The first pair works unless both of its components fail: $1 - (0.1)(0.1) = 0.99$.
**Step:** The second pair works with probability $1 - (0.2)(0.2) = 0.96$.
**Step:** Three boxes are now in series, so multiply: $0.99 \times 0.96 \times 0.95$.
**Step:** $0.99 \times 0.96 = 0.9504$, and $0.9504 \times 0.95 = 0.90288$.

---

:: id=series-parallel-reliability-21 kp=series-parallel-reliability d=3 section=series-parallel-reliability-sec1
? Two components $A$ and $B$ are in series. Component $A$ has reliability $0.9$ and the system works with probability $0.72$. Find the reliability of $B$.

**Answer:** 0.8

**Solution:**
**Step:** In series the system works only if both work, so $P(\text{system}) = P(A)\,P(B)$.
**Step:** Substitute the known values: $0.72 = 0.9 \times P(B)$.
**Step:** To isolate $P(B)$, divide both sides of the equation by $P(A) = 0.9$.
**Step:** $P(B) = \dfrac{0.72}{0.9} = 0.8$. As a check, $0.9 \times 0.8 = 0.72$, which matches the system's reliability.

---

:: id=series-parallel-reliability-22 kp=series-parallel-reliability d=3 section=series-parallel-reliability-sec2
? Two components $A$ and $B$ are in parallel. Component $A$ has reliability $0.8$ and the system works with probability $0.92$. Find the reliability of $B$.

**Answer:** 0.6

**Solution:**
**Step:** In parallel, $P(\text{system}) = 1 - (1 - P(A))(1 - P(B))$, so $0.92 = 1 - 0.2\,(1 - P(B))$.
**Step:** Rearrange to isolate the failure product: $0.2\,(1 - P(B)) = 1 - 0.92 = 0.08$.
**Step:** Divide both sides by $0.2$ to find the failure probability of $B$: $1 - P(B) = 0.4$.
**Step:** So $P(B) = 0.6$. As a check, $1 - (0.2)(0.4) = 0.92$, which matches the system's reliability.

---

:: id=series-parallel-reliability-23 kp=series-parallel-reliability d=3 section=series-parallel-reliability-sec4
? Four components each have reliability $0.9$. Design 1 puts a parallel pair $A, B$ in series with a parallel pair $C, D$. Design 2 puts two series pairs, $A, B$ and $C, D$, in parallel. Which statement is correct?

1. Design 1 is better, with reliability $0.9801$ against $0.9639$
2. Design 2 is better, with reliability $0.9639$ against $0.9801$
3. Design 1 is better, with reliability $0.99$ against $0.81$
4. The two designs have equal reliability
5. Design 2 is better, with reliability $0.9801$ against $0.9639$

**Correct:** 1

**Solution:**
**Step:** Recall the reliability of independent components. In **series** the system works only if every component works; in **parallel** it fails only if every component fails:
$$R_{\text{series}} = R_1 R_2 \cdots R_n, \qquad R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n).$$
**Step:** Design 1: each pair works with probability $1 - (0.1)^2 = 0.99$, and the two pairs are in series, so $0.99 \times 0.99 = 0.9801$.
**Step:** Design 2: each series pair works with probability $0.9 \times 0.9 = 0.81$, so it fails with probability $0.19$.
**Step:** Both pairs fail with probability $(0.19)^2 = 0.0361$, so design 2 works with probability $0.9639$.
**Step:** Design 1 is better, which is option 1. Backing up each part separately beats backing up the whole path.

---

:: id=series-parallel-reliability-24 kp=series-parallel-reliability d=3 section=series-parallel-reliability-sec5
? Identical components each have reliability $0.95$. How many must be placed in parallel so that the system works with probability at least $0.999$?

**Answer:** 3

**Solution:**
**Step:** Recall the reliability of $n$ identical independent components, each with reliability $r$:
$$R_{\text{series}} = r^n, \qquad R_{\text{parallel}} = 1 - (1 - r)^n.$$
**Step:** With $n$ components the system fails only if all fail, with probability $(0.05)^n$.
**Step:** We need the system to work with probability at least $0.999$, so $(0.05)^n \leq 0.001$.
**Step:** For $n = 2$, $(0.05)^2 = 0.0025$, which is still too large.
**Step:** For $n = 3$, $(0.05)^3 = 0.000125$, which is small enough. So $n = 3$.

---

:: id=series-parallel-reliability-25 kp=series-parallel-reliability d=3 section=series-parallel-reliability-sec5
? Identical components each have reliability $0.6$. How many must be placed in parallel so that the system works with probability at least $0.99$?

**Answer:** 6

**Solution:**
**Step:** Recall the reliability of $n$ identical independent components, each with reliability $r$:
$$R_{\text{series}} = r^n, \qquad R_{\text{parallel}} = 1 - (1 - r)^n.$$
**Step:** With $n$ components in parallel, the system fails with probability $(0.4)^n$.
**Step:** The target is a reliability of at least $0.99$, so we need $(0.4)^n \leq 0.01$.
**Step:** Try values of $n$: $(0.4)^4 = 0.0256$ and $(0.4)^5 = 0.01024$ are both still too large.
**Step:** $(0.4)^6 = 0.004096 \leq 0.01$, so $n = 6$.

---

:: id=series-parallel-reliability-26 kp=series-parallel-reliability d=3 section=series-parallel-reliability-sec5
? Identical components each have reliability $0.99$ and are placed in series. What is the largest number of components for which the system works with probability at least $0.9$?

**Answer:** 10

**Solution:**
**Step:** Recall the reliability of $n$ identical independent components, each with reliability $r$:
$$R_{\text{series}} = r^n, \qquad R_{\text{parallel}} = 1 - (1 - r)^n.$$
**Step:** With $n$ components in series the system works with probability $0.99^n$, and we need $0.99^n \geq 0.9$.
**Step:** Each extra component multiplies the reliability by $0.99$, so it falls slowly as $n$ grows.
**Step:** $0.99^{10} \approx 0.9044$, which is still above $0.9$.
**Step:** $0.99^{11} \approx 0.8953$ is below $0.9$, so the largest number is $10$.

---

:: id=series-parallel-reliability-27 kp=series-parallel-reliability d=3 section=series-parallel-reliability-sec3
? Component $A$ has reliability $0.9$ and is in series with a parallel pair $B$ and $C$ with reliabilities $0.7$ and $0.8$. Find the probability that the system **fails**.

![Component A in series with a parallel pair B and C](https://posh-nightingale-269.convex.site/dojo/figures/351a67daa1234192.svg)

**Answer:** 0.154

**Solution:**
**Step:** Recall the reliability of independent components. In **series** the system works only if every component works; in **parallel** it fails only if every component fails:
$$R_{\text{series}} = R_1 R_2 \cdots R_n, \qquad R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n).$$
**Step:** Collapse the parallel pair. It works with probability $1 - (0.3)(0.2) = 0.94$.
**Step:** The system works only if $A$ and the pair both work, so we multiply: $0.9 \times 0.94 = 0.846$.
**Step:** The question asks for failure, so take the complement of working.
**Step:** $P(\text{fails}) = 1 - 0.846 = 0.154$. This is the chance that $A$ fails, or the pair fails, or both.

---

:: id=series-parallel-reliability-28 kp=series-parallel-reliability d=3 section=series-parallel-reliability-sec3
? Component $A$ is in series with a parallel pair $B$ and $C$. All three components have reliability $0.9$. Find the probability that the system works.

![Component A in series with a parallel pair B and C](https://posh-nightingale-269.convex.site/dojo/figures/351a67daa1234192.svg)

**Answer:** 0.891

**Solution:**
**Step:** Recall the reliability of independent components. In **series** the system works only if every component works; in **parallel** it fails only if every component fails:
$$R_{\text{series}} = R_1 R_2 \cdots R_n, \qquad R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n).$$
**Step:** Collapse the parallel pair first. It fails only if both fail, with probability $(0.1)(0.1) = 0.01$.
**Step:** So the pair works with probability $1 - 0.01 = 0.99$.
**Step:** The pair is in series with $A$, so both must work and we multiply their reliabilities.
**Step:** $0.9 \times 0.99 = 0.891$, which is below the reliability of $A$ alone, as a series system must be.

---

:: id=series-parallel-reliability-29 kp=series-parallel-reliability d=3 section=series-parallel-reliability-sec4
? A stage has component $A$ with reliability $0.9$ and an identical backup in parallel with it. This stage is in series with component $B$ of reliability $0.95$. Find the probability that the system works. Round to $4$ decimal places.

**Answer:** 0.9405

**Solution:**
**Step:** Recall the reliability of independent components. In **series** the system works only if every component works; in **parallel** it fails only if every component fails:
$$R_{\text{series}} = R_1 R_2 \cdots R_n, \qquad R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n).$$
**Step:** The stage is a parallel pair of two copies of $A$. It fails only if both copies fail: $(0.1)(0.1) = 0.01$.
**Step:** So the stage works with probability $1 - 0.01 = 0.99$.
**Step:** The stage is in series with $B$, so both the stage and $B$ must work and we multiply.
**Step:** $0.99 \times 0.95 = 0.9405$. Without the backup it would have been $0.9 \times 0.95 = 0.855$.

---

:: id=series-parallel-reliability-30 kp=series-parallel-reliability d=3 section=series-parallel-reliability-sec2
? Which statement about independent components is correct?

1. A parallel system is never more reliable than its best component
2. A series system is never more reliable than its worst component
3. A series system is more reliable than any single component
4. A parallel system is less reliable than a series system of the same parts
5. A series system works if at least one component works

**Correct:** 2

**Solution:**
**Step:** Recall the reliability of independent components in series, and in parallel:
$$R_{\text{series}} = R_1 R_2 \cdots R_n, \qquad R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n).$$
**Step:** In series the reliability is a product of numbers that are at most $1$, so it cannot exceed any one factor. It is never more reliable than its worst component, which is option 2.
**Step:** In parallel the system works if any component works, so it is at least as reliable as its best component. That rules out option 1.
**Step:** The parallel system is also at least as reliable as the series system built from the same parts, which rules out option 4.
**Step:** Options 3 and 5 describe parallel behaviour, not series behaviour.

---

:: id=series-parallel-reliability-31 kp=series-parallel-reliability d=4 section=series-parallel-reliability-sec3
? Two paths are in parallel. The first path is a series pair $A$ and $B$ with reliabilities $0.9$ each. The second path is a single component $C$. The system works with probability $0.924$. Find the reliability of $C$.

![A series pair A and B in parallel with component C](https://posh-nightingale-269.convex.site/dojo/figures/a3850c369de74eff.svg)

**Answer:** 0.6

**Solution:**
**Step:** Recall the reliability of independent components. In **series** the system works only if every component works; in **parallel** it fails only if every component fails:
$$R_{\text{series}} = R_1 R_2 \cdots R_n, \qquad R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n).$$
**Step:** The first path works with probability $0.9 \times 0.9 = 0.81$, so it fails with probability $0.19$.
**Step:** The system fails only if both paths fail, so $P(\text{fails}) = 0.19\,(1 - P(C))$. We also know $P(\text{fails}) = 1 - 0.924 = 0.076$.
**Step:** Set them equal: $0.19\,(1 - P(C)) = 0.076$, so $1 - P(C) = \dfrac{0.076}{0.19} = 0.4$.
**Step:** So $P(C) = 0.6$. Check: $1 - (0.19)(0.4) = 0.924$.

---

:: id=series-parallel-reliability-32 kp=series-parallel-reliability d=4 section=series-parallel-reliability-sec3
? Component $A$ with reliability $0.9$ is in series with a parallel pair $B$ and $C$ of equal reliability $p$. The system works with probability $0.864$. Find $p$.

![Component A in series with a parallel pair B and C](https://posh-nightingale-269.convex.site/dojo/figures/351a67daa1234192.svg)

**Answer:** 0.8

**Solution:**
**Step:** Recall the reliability of independent components in series, and in parallel:
$$R_{\text{series}} = R_1 R_2 \cdots R_n, \qquad R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n).$$
**Step:** The pair has reliability $1 - (1 - p)^2$, and the system is $0.9$ times that: $0.9\,\bigl(1 - (1 - p)^2\bigr) = 0.864$.
**Step:** Divide by $0.9$ to get the pair's reliability: $1 - (1 - p)^2 = 0.96$.
**Step:** Then $(1 - p)^2 = 0.04$, and taking the positive root gives $1 - p = 0.2$.
**Step:** So $p = 0.8$. Check: the pair is $1 - 0.04 = 0.96$, and $0.9 \times 0.96 = 0.864$.

---

:: id=series-parallel-reliability-33 kp=series-parallel-reliability d=4 section=series-parallel-reliability-sec3
? Two paths are in parallel. Each path is a series pair, with reliabilities $0.9$ and $0.8$. Find the probability that the system works. Round to $4$ decimal places.

![Two series pairs, A with B and C with D, in parallel](https://posh-nightingale-269.convex.site/dojo/figures/bcf2280e28503922.svg)

**Answer:** 0.9216

**Solution:**
**Step:** Recall the reliability of independent components. In **series** the system works only if every component works; in **parallel** it fails only if every component fails:
$$R_{\text{series}} = R_1 R_2 \cdots R_n, \qquad R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n).$$
**Step:** Each path works only if both of its components work, so it works with probability $0.9 \times 0.8 = 0.72$.
**Step:** Each path fails with probability $1 - 0.72 = 0.28$.
**Step:** The paths are in parallel and independent, so both fail with probability $0.28^2 = 0.0784$.
**Step:** The system works with probability $1 - 0.0784 = 0.9216$.

---

:: id=series-parallel-reliability-34 kp=series-parallel-reliability d=4 section=series-parallel-reliability-sec4
? A parallel pair $A$ and $B$ is followed by a parallel pair $C$ and $D$, then by component $E$. All five components have reliability $0.9$. Find the probability that the system works. Round to $5$ decimal places.

![Parallel pair A and B, then a parallel pair C and D, then component E](https://posh-nightingale-269.convex.site/dojo/figures/d7b04ebb4fdfb658.svg)

**Answer:** 0.88209

**Solution:**
**Step:** Recall the reliability of independent components. In **series** the system works only if every component works; in **parallel** it fails only if every component fails:
$$R_{\text{series}} = R_1 R_2 \cdots R_n, \qquad R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n).$$
**Step:** Each parallel pair works unless both of its components fail, so it works with probability $1 - (0.1)^2 = 0.99$.
**Step:** The system is now three boxes in series: $0.99$, $0.99$ and $0.9$.
**Step:** Multiply the two pairs first: $0.99 \times 0.99 = 0.9801$.
**Step:** Then multiply by the last component: $0.9801 \times 0.9 = 0.88209$.

---

:: id=series-parallel-reliability-35 kp=series-parallel-reliability d=5 section=series-parallel-reliability-sec3
? Two stages are in series, $A$ with reliability $0.9$ and $B$ with reliability $0.8$. An engineer adds one identical backup in parallel to **one** of the stages. What is the best system reliability that can be reached? Round to $3$ decimal places.

**Answer:** 0.864

**Solution:**
**Step:** Recall the reliability of independent components. In **series** the system works only if every component works; in **parallel** it fails only if every component fails:
$$R_{\text{series}} = R_1 R_2 \cdots R_n, \qquad R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n).$$
**Step:** There are two choices, so we work out the system reliability for each. A backup turns a stage into a parallel pair of two identical components.
**Step:** Back up $A$: the stage works with probability $1 - (0.1)^2 = 0.99$, so the system is $0.99 \times 0.8 = 0.792$.
**Step:** Back up $B$: the stage works with probability $1 - (0.2)^2 = 0.96$, so the system is $0.9 \times 0.96 = 0.864$.
**Step:** Compare the two results. Backing up the weaker stage helps more, because it has more room to improve.
**Step:** The best reliability is $0.864$.

---

:: id=series-parallel-reliability-36 kp=series-parallel-reliability d=5 section=series-parallel-reliability-sec3
? Component $A$ is in series with a parallel group. The group has $B$ alone on one branch, and $C$ then $D$ in series on the other branch. All four components have reliability $0.8$. Find the probability that the system works. Round to $4$ decimal places.

![Component A in series with a parallel pair, where one branch is B alone and the other is C then D](https://posh-nightingale-269.convex.site/dojo/figures/852b9d6ab7024dfe.svg)

**Answer:** 0.7424

**Solution:**
**Step:** Recall the reliability of independent components. In **series** the system works only if every component works; in **parallel** it fails only if every component fails:
$$R_{\text{series}} = R_1 R_2 \cdots R_n, \qquad R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n).$$
**Step:** Work from the inside out. The branch $C$ then $D$ is a series pair, so it works with probability $0.8 \times 0.8 = 0.64$.
**Step:** The group is two branches in parallel: $B$ with reliability $0.8$ and the pair with $0.64$.
**Step:** The group fails only if both branches fail: $(0.2)(0.36) = 0.072$. So it works with probability $1 - 0.072 = 0.928$.
**Step:** The group is in series with $A$, so both must work.
**Step:** $0.8 \times 0.928 = 0.7424$.
