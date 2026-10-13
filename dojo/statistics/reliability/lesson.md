---
topic: reliability
title: Series and Parallel Systems
order: 152
kps:
  - key: series-parallel-reliability
    title: Series and parallel system reliability
    prerequisites: [independence/test-independence, probability-axioms/axioms-and-complements]
---

# Lesson: full
:: id=reliability-lesson minutes=35 title="Series and Parallel Systems"

## Systems built from independent parts
:: role=tutorial kp=series-parallel-reliability

Engineers use independence to work out how reliable a system is when it is built from parts that can fail on their own. Each component works with some probability, its **reliability**, and we assume components fail independently of each other.

We draw a system as a diagram of boxes between a left end and a right end. The system **works** when there is a path from left to right through working components.

**Series.** Components $A$ and $B$ sit on one path, one after the other. The path works only if **both** work:

![Components A and B in series: the signal passes through A then B](https://posh-nightingale-269.convex.site/dojo/figures/09988aec7438cbee.svg)

$$P(\text{system works}) = P(A)\,P(B).$$

More components in series multiply in the same way, so a long chain is less reliable than any single part in it.

**Parallel.** Components $A$ and $B$ sit on separate paths. The system works if **at least one** works:

![Components A and B in parallel: two separate paths from left to right](https://posh-nightingale-269.convex.site/dojo/figures/65fb47b6644f9667.svg)

It is easier to count how it can fail. The system fails only if **all** components fail, and their failures are independent:

$$P(\text{system works}) = 1 - P(A')\,P(B') = 1 - (1 - P(A))(1 - P(B)).$$

More parallel components make the system more reliable than any single part.

**Mixed systems.** Work from the inside out. Find the reliability of each parallel group first and treat it as one box. Then multiply the boxes that are in series.

---

## Example: a series system
:: role=example kp=series-parallel-reliability id=series-parallel-reliability-sec1

A VS-100 board has three stages in series, with reliabilities $0.9$, $0.95$ and $0.8$. Find the probability that the board works.

![Three components A, B and C in series](https://posh-nightingale-269.convex.site/dojo/figures/5c602c78b4e1c26a.svg)

**Series needs all three.** The board works only if every stage works. The stages are independent, so we multiply.

**Multiply.**

$$0.9 \times 0.95 \times 0.8 = 0.855 \times 0.8 = 0.684.$$

**Check.** The answer must be below the weakest stage, and $0.684 < 0.8$.

---

:: role=check kp=series-parallel-reliability id=series-parallel-reliability-lesson-check-1
? Two components in series have reliabilities $0.99$ and $0.98$. Find the probability that the system works.

**Answer:** 0.9702

**Solution:**
**Step:** Recall that for independent components $R_{\text{series}} = R_1 R_2 \cdots R_n$ and $R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n)$. In series both components must work, and they are independent, so multiply: $0.99 \times 0.98$.
**Step:** Since $0.99 = 1 - 0.01$, the product is $0.98 - 0.0098 = 0.9702$.

---

:: role=check kp=series-parallel-reliability id=series-parallel-reliability-lesson-check-1b
? Four components in series each have reliability $0.9$. Find the probability that the system works.

![Four components A, B, C and D in series](https://posh-nightingale-269.convex.site/dojo/figures/ac6bbd4e9593f9a3.svg)

**Answer:** 0.6561

**Solution:**
**Step:** Recall that for independent components $R_{\text{series}} = R_1 R_2 \cdots R_n$ and $R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n)$. In series all four components must work, and they are independent, so multiply: $0.9^4$.
**Step:** Square twice: $0.9^2 = 0.81$, and then $0.81^2 = 0.6561$.

---

## Example: a parallel system
:: role=example kp=series-parallel-reliability id=series-parallel-reliability-sec2

Two backup power supplies are connected in parallel, with reliabilities $0.8$ and $0.7$. Find the probability that the system works.

![Components A and B in parallel: two separate paths from left to right](https://posh-nightingale-269.convex.site/dojo/figures/65fb47b6644f9667.svg)

**Count the failure instead.** The system works unless both supplies fail. The failure probabilities are $1 - 0.8 = 0.2$ and $1 - 0.7 = 0.3$.

**Both fail.** By independence,

$$P(\text{both fail}) = 0.2 \times 0.3 = 0.06.$$

**Take the complement.**

$$P(\text{system works}) = 1 - 0.06 = 0.94.$$

**Check.** The answer is larger than either supply on its own, as parallel redundancy should give.

---

:: role=check kp=series-parallel-reliability id=series-parallel-reliability-lesson-check-2
? Two components in parallel have reliabilities $0.9$ and $0.6$. Find the probability that the system works.

**Answer:** 0.96

**Solution:**
**Step:** Recall that for independent components $R_{\text{series}} = R_1 R_2 \cdots R_n$ and $R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n)$. The system fails only if both fail, with probability $0.1 \times 0.4 = 0.04$.
**Step:** So the system works with probability $1 - 0.04 = 0.96$.

---

:: role=check kp=series-parallel-reliability id=series-parallel-reliability-lesson-check-2b
? Three components in parallel each have reliability $0.5$. Find the probability that the system works.

![Three components A, B and C in parallel](https://posh-nightingale-269.convex.site/dojo/figures/7c942ec100c65801.svg)

**Answer:** 0.875

**Solution:**
**Step:** Recall that for independent components $R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n)$. Each fails with probability $0.5$, so all three fail with probability $0.5^3 = 0.125$.
**Step:** The system works with probability $1 - 0.125 = 0.875$.

---

## Example: a series component with a parallel pair
:: role=example kp=series-parallel-reliability id=series-parallel-reliability-sec3

Component $A$ has reliability $0.95$. It is in series with a parallel pair $B$ and $C$, with reliabilities $0.8$ and $0.7$. Find the probability that the system works.

![Component A in series with a parallel pair B and C](https://posh-nightingale-269.convex.site/dojo/figures/581adc01b7786fcc.svg)

**Collapse the parallel pair first.** The pair works unless both fail:

$$P(B \text{ or } C \text{ works}) = 1 - (0.2)(0.3) = 1 - 0.06 = 0.94.$$

**Treat it as one box in series with $A$.** Now the system is two boxes with reliabilities $0.95$ and $0.94$:

$$0.95 \times 0.94 = 0.893.$$

**Check.** The system cannot be more reliable than $A$ alone, and $0.893 < 0.95$.

---

:: role=check kp=series-parallel-reliability id=series-parallel-reliability-lesson-check-3
? Component $A$ with reliability $0.9$ is in series with a parallel pair $B$ and $C$, with reliabilities $0.6$ and $0.5$. Find the probability that the system works.

![Component A in series with a parallel pair B and C](https://posh-nightingale-269.convex.site/dojo/figures/581adc01b7786fcc.svg)

**Answer:** 0.72

**Solution:**
**Step:** Recall that for independent components $R_{\text{series}} = R_1 R_2 \cdots R_n$ and $R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n)$. The parallel pair works with probability $1 - (0.4)(0.5) = 1 - 0.2 = 0.8$.
**Step:** In series with $A$: $0.9 \times 0.8 = 0.72$.

---

:: role=check kp=series-parallel-reliability id=series-parallel-reliability-lesson-check-3b
? Component $A$ has reliability $0.98$. The parallel pair $B$ and $C$ each have reliability $0.9$. The pair is in series with $A$. Find the probability that the system works.

![Component A in series with a parallel pair B and C](https://posh-nightingale-269.convex.site/dojo/figures/581adc01b7786fcc.svg)

**Answer:** 0.9702

**Solution:**
**Step:** Recall that for independent components $R_{\text{series}} = R_1 R_2 \cdots R_n$ and $R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n)$. The parallel pair works with probability $1 - (0.1)(0.1) = 0.99$.
**Step:** In series with $A$: $0.98 \times 0.99 = 0.9702$.

---

## Example: a parallel pair followed by a component
:: role=example kp=series-parallel-reliability id=series-parallel-reliability-sec4

A parallel pair $A$ and $B$, with reliabilities $0.9$ and $0.8$, is in series with component $C$ of reliability $0.95$. Find the probability that the system works.

![A parallel pair A and B in series with component C](https://posh-nightingale-269.convex.site/dojo/figures/f65093ccaacf2ef2.svg)

**Collapse the pair.**

$$P(A \text{ or } B \text{ works}) = 1 - (0.1)(0.2) = 0.98.$$

**Multiply by $C$.**

$$0.98 \times 0.95 = 0.931.$$

**Check.** The answer is below $C$'s reliability of $0.95$, as it must be for a part in series.

---

:: role=check kp=series-parallel-reliability id=series-parallel-reliability-lesson-check-4
? A parallel pair $A$ and $B$, with reliabilities $0.7$ and $0.6$, is in series with component $C$ of reliability $0.9$. Find the probability that the system works.

![A parallel pair A and B in series with component C](https://posh-nightingale-269.convex.site/dojo/figures/f65093ccaacf2ef2.svg)

**Answer:** 0.792

**Solution:**
**Step:** Recall that for independent components $R_{\text{series}} = R_1 R_2 \cdots R_n$ and $R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n)$. The pair works with probability $1 - (0.3)(0.4) = 1 - 0.12 = 0.88$.
**Step:** In series with $C$: $0.88 \times 0.9 = 0.792$.

---

:: role=check kp=series-parallel-reliability id=series-parallel-reliability-lesson-check-4b
? A parallel pair $A$ and $B$, each with reliability $0.5$, is in series with component $C$ of reliability $0.8$. Find the probability that the system works.

![A parallel pair A and B in series with component C](https://posh-nightingale-269.convex.site/dojo/figures/f65093ccaacf2ef2.svg)

**Answer:** 0.6

**Solution:**
**Step:** Recall that for independent components $R_{\text{series}} = R_1 R_2 \cdots R_n$ and $R_{\text{parallel}} = 1 - (1 - R_1)(1 - R_2)\cdots(1 - R_n)$. The pair works with probability $1 - (0.5)(0.5) = 0.75$.
**Step:** In series with $C$: $0.75 \times 0.8 = 0.6$.

---

## Example: how many parallel components are needed
:: role=example kp=series-parallel-reliability id=series-parallel-reliability-sec5

Identical components each have reliability $0.9$. How many must be placed in parallel so that the system works with probability at least $0.999$?

**Write the failure.** With $n$ components, the system fails only if all fail:

$$P(\text{fails}) = (0.1)^n.$$

**Set the target.** We need $P(\text{works}) = 1 - (0.1)^n \geq 0.999$, which means $(0.1)^n \leq 0.001$.

**Try values of $n$.** With $n = 2$, $(0.1)^2 = 0.01$, too large. With $n = 3$, $(0.1)^3 = 0.001$, which meets the target.

So $n = 3$ components are needed.

---

:: role=check kp=series-parallel-reliability id=series-parallel-reliability-lesson-check-5
? Identical components each have reliability $0.8$. How many must be placed in parallel so that the system works with probability at least $0.99$?

**Answer:** 3

**Solution:**
**Step:** Recall the reliability of $n$ identical independent components, each with reliability $r$: $R_{\text{series}} = r^n$ and $R_{\text{parallel}} = 1 - (1 - r)^n$. The system fails with probability $(0.2)^n$, and we need $(0.2)^n \leq 0.01$.
**Step:** $(0.2)^2 = 0.04$ is too large, and $(0.2)^3 = 0.008 \leq 0.01$ works. So $n = 3$.

---

:: role=check kp=series-parallel-reliability id=series-parallel-reliability-lesson-check-5b
? Identical components each have reliability $0.7$. How many must be placed in parallel so that the system works with probability at least $0.999$?

**Answer:** 6

**Solution:**
**Step:** Recall the reliability of $n$ identical independent components, each with reliability $r$: $R_{\text{series}} = r^n$ and $R_{\text{parallel}} = 1 - (1 - r)^n$. The system fails with probability $(0.3)^n$, and we need $(0.3)^n \leq 0.001$.
**Step:** $(0.3)^5 = 0.00243$ is still too large, and $(0.3)^6 = 0.000729 \leq 0.001$ works. So $n = 6$.
