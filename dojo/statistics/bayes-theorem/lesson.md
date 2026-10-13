---
topic: bayes-theorem
title: Bayes' Theorem
order: 160
kps:
  - key: bayes-two-events
    title: Bayes' theorem for two events
    prerequisites: [multiplication-and-total-probability/total-probability-two-events]
---

# Lesson: full
:: id=bayes-theorem-lesson minutes=40 title="Bayes' Theorem"

## Turning a conditional probability around
:: role=tutorial kp=bayes-two-events

Engineers usually know how a process behaves *given its state*. A test flags $90\%$ of defective units. A supplier's parts fail $3\%$ of the time. But when a unit is in our hand, we face the opposite question: the test has flagged it, so **how likely is it to be defective?**

These are two different conditional probabilities. $P(\text{flag} \mid \text{defective})$ is not $P(\text{defective} \mid \text{flag})$. **Bayes' theorem** is the rule that turns one into the other.

Start from the multiplication rule, which lets us write the overlap of $A$ and $B$ in two ways:

$$P(A \cap B) = P(A \mid B)\,P(B) \qquad\text{and}\qquad P(A \cap B) = P(B \mid A)\,P(A).$$

The two right-hand sides are equal. Divide both by $P(B)$ and we get Bayes' theorem:

$$P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)}.$$

To use it, we need three numbers: the reverse conditional probability $P(B \mid A)$, the probability $P(A)$ of the event we want to learn about, and the probability $P(B)$ of the evidence.

---

:: role=check kp=bayes-two-events id=bayes-two-events-lesson-check-0
? A cheap test flags a defective unit with probability $P(\text{flag} \mid \text{defective}) = 0.6$. Across the whole line, $P(\text{defective}) = 0.2$ and $P(\text{flag}) = 0.3$. Find $P(\text{defective} \mid \text{flag})$.

**Answer:** 0.4

**Solution:**
**Step:** Recall Bayes' theorem for two cases, $P(A \mid B) = \dfrac{P(B \mid A)\,P(A)}{P(B)}$ with $P(B) = P(B \mid A)\,P(A) + P(B \mid A')\,P(A')$. We know the reverse conditional probability and want the one pointing the other way, which is exactly what Bayes' theorem does: $P(A \mid B) = \dfrac{P(B \mid A)\,P(A)}{P(B)}$.
**Step:** Here $A$ is "defective" and $B$ is "flag", so $P(\text{defective} \mid \text{flag}) = \dfrac{0.6 \times 0.2}{0.3} = \dfrac{0.12}{0.3} = 0.4$. Note this is not $0.6$: the flag rate given a defect and the defect rate given a flag are different numbers.

---

## Prior, likelihood and posterior
:: role=tutorial kp=bayes-two-events

Bayes' theorem is a rule for **updating a belief** when evidence arrives. Take $A$ to be a hypothesis ("this unit is defective") and $B$ to be evidence ("the test flagged it"). Each part has a name:

- $P(A)$ is the **prior**. It is the chance of the hypothesis before we look at any evidence.
- $P(B \mid A)$ is the **likelihood**. It is how often the evidence shows up when the hypothesis is true.
- $P(A \mid B)$ is the **posterior**. It is the chance of the hypothesis after we have seen the evidence.

Written this way, the theorem says

$$\underbrace{P(A \mid B)}_{\text{posterior}} = \underbrace{P(A)}_{\text{prior}} \times \frac{\overbrace{P(B \mid A)}^{\text{likelihood}}}{P(B)}.$$

The fraction $\dfrac{P(B \mid A)}{P(B)}$ is the update factor. When the evidence is more common under the hypothesis than overall, the factor is above $1$ and the posterior is larger than the prior. When it is less common, the posterior drops below the prior.

---

## Example: turning the conditional around
:: role=example kp=bayes-two-events id=bayes-two-events-sec1

For two events $A$ and $B$ we know $P(B \mid A) = 0.9$, $P(A) = 0.2$ and $P(B) = 0.6$. Find $P(A \mid B)$.

**Read the problem.** We are given the probability of $B$ *given* $A$ and asked for the probability of $A$ *given* $B$. The two are reversed, which is the cue for Bayes' theorem.

**Write the rule.**

$$P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B)}.$$

**Substitute.** Every quantity on the right is given:

$$P(A \mid B) = \frac{0.9 \times 0.2}{0.6} = \frac{0.18}{0.6} = 0.3.$$

**Check.** The prior was $P(A) = 0.2$ and the posterior is $0.3$. Since $B$ is more likely when $A$ holds ($0.9$) than overall ($0.6$), seeing $B$ should raise the chance of $A$, and it did.

---

:: role=check kp=bayes-two-events id=bayes-two-events-lesson-check-1
? For two events, $P(B \mid A) = 0.5$, $P(A) = 0.4$ and $P(B) = 0.8$. Find $P(A \mid B)$.

**Answer:** 0.25

**Solution:**
**Step:** Recall Bayes' theorem, $P(A \mid B) = \dfrac{P(B \mid A)\,P(A)}{P(B)}$. The question reverses the conditional, so we use Bayes' theorem: $P(A \mid B) = \dfrac{P(B \mid A)P(A)}{P(B)}$.
**Step:** Substituting gives $\dfrac{0.5 \times 0.4}{0.8} = \dfrac{0.2}{0.8} = 0.25$.

---

:: role=check kp=bayes-two-events id=bayes-two-events-lesson-check-1b
? For two events, $P(B \mid A) = 0.3$, $P(A) = 0.6$ and $P(B) = 0.45$. Find $P(A \mid B)$.

**Answer:** 0.4

**Solution:**
**Step:** Recall Bayes' theorem, $P(A \mid B) = \dfrac{P(B \mid A)\,P(A)}{P(B)}$. Both conditionals involve $A$ and $B$, but we are given $P(B \mid A)$ and want $P(A \mid B)$, so Bayes' theorem applies.
**Step:** $P(A \mid B) = \dfrac{0.3 \times 0.6}{0.45} = \dfrac{0.18}{0.45} = 0.4$. This is below the prior $0.6$, because $B$ is *less* likely under $A$ ($0.3$) than overall ($0.45$).

---

## Example: Bayes' theorem in context
:: role=example kp=bayes-two-events id=bayes-two-events-sec2

Of all VS-100 sensors, $40\%$ are built at the Hanoi plant. A sensor built there has a $5\%$ chance of failing burn-in. Overall, $4\%$ of sensors fail burn-in. A sensor that failed burn-in is picked at random. What is the probability it came from Hanoi?

**Name the events.** Let $H$ be "built in Hanoi" and $F$ be "fails burn-in". We want $P(H \mid F)$.

**Read off the numbers.** "Forty percent are built at Hanoi" gives the prior $P(H) = 0.4$. "A Hanoi sensor fails $5\%$ of the time" gives the likelihood $P(F \mid H) = 0.05$. "Overall $4\%$ fail" gives $P(F) = 0.04$.

**Apply the theorem.**

$$P(H \mid F) = \frac{P(F \mid H)\,P(H)}{P(F)} = \frac{0.05 \times 0.4}{0.04} = \frac{0.02}{0.04} = 0.5.$$

**Interpret.** Half of all failed sensors come from Hanoi, even though Hanoi builds only $40\%$ of the sensors. Hanoi's failure rate is above the overall rate, so a failure points toward Hanoi.

---

:: role=check kp=bayes-two-events id=bayes-two-events-lesson-check-2
? Of all packets, $30\%$ travel over link 1. A link-1 packet is corrupted with probability $0.02$. Overall, $3\%$ of packets are corrupted. A corrupted packet is chosen at random. What is the probability it travelled over link 1?

**Answer:** 0.2

**Solution:**
**Step:** Recall Bayes' theorem for two cases, $P(L \mid C) = \dfrac{P(C \mid L)\,P(L)}{P(C \mid L)\,P(L) + P(C \mid L')\,P(L')}$. Let $L$ be "travels over link 1" and $C$ be "corrupted". We have $P(L) = 0.3$, $P(C \mid L) = 0.02$, $P(C) = 0.03$, and we want $P(L \mid C)$.
**Step:** $P(L \mid C) = \dfrac{0.02 \times 0.3}{0.03} = \dfrac{0.006}{0.03} = 0.2$. Link 1 is *less* corrupting than average, so a corrupted packet is less likely to be from it than its share of $30\%$.

---

:: role=check kp=bayes-two-events id=bayes-two-events-lesson-check-2b
? Of all boards, $20\%$ are rev B. A rev-B board is returned with probability $0.15$. Overall, $6\%$ of boards are returned. A returned board is chosen at random. What is the probability it is rev B?

**Answer:** 0.5

**Solution:**
**Step:** Recall Bayes' theorem for two cases, $P(R \mid T) = \dfrac{P(T \mid R)\,P(R)}{P(T \mid R)\,P(R) + P(T \mid R')\,P(R')}$. Let $R$ be "rev B" and $T$ be "returned". Then $P(R) = 0.2$, $P(T \mid R) = 0.15$, $P(T) = 0.06$, and we want $P(R \mid T)$.
**Step:** $P(R \mid T) = \dfrac{0.15 \times 0.2}{0.06} = \dfrac{0.03}{0.06} = 0.5$. Rev B boards are returned far more often than average, so they make up half of the returns despite being a fifth of the boards.

---

## When the evidence probability is not given
:: role=tutorial kp=bayes-two-events

Often the problem does not hand us $P(B)$. We have to build it. The **law of total probability** does that: the evidence $B$ can occur together with $A$ or together with $A'$, so

$$P(B) = P(B \mid A)\,P(A) + P(B \mid A')\,P(A').$$

Putting this in the denominator of Bayes' theorem gives the form we use most:

$$P(A \mid B) = \frac{P(B \mid A)\,P(A)}{P(B \mid A)\,P(A) + P(B \mid A')\,P(A')}.$$

The numerator is one branch of a probability tree (the path through $A$ to $B$). The denominator is *all* the branches that end in $B$. So the posterior is "this branch's share of every way $B$ can happen".

---

## Example: choosing a container at random
:: role=example kp=bayes-two-events id=bayes-two-events-sec3

Tray 1 holds $3$ working and $1$ faulty chip. Tray 2 holds $1$ working and $3$ faulty chips. A tray is chosen at random and one chip is drawn from it. The chip is faulty. What is the probability it came from tray 2?

**Name the events.** Let $T_2$ be "tray 2 was chosen" and $F$ be "the chip is faulty". We want $P(T_2 \mid F)$. We are not told $P(F)$, so we build it with total probability.

**Collect the pieces.** The tray is chosen at random, so $P(T_2) = P(T_1) = \tfrac12$. Tray 2 has $3$ faulty chips out of $4$, so $P(F \mid T_2) = \tfrac34$. Tray 1 has $1$ faulty chip out of $4$, so $P(F \mid T_1) = \tfrac14$.

**Write the rule with its denominator.**

$$P(T_2 \mid F) = \frac{P(F \mid T_2)P(T_2)}{P(F \mid T_2)P(T_2) + P(F \mid T_1)P(T_1)}.$$

**Substitute.**

$$P(T_2 \mid F) = \frac{\tfrac34 \cdot \tfrac12}{\tfrac34 \cdot \tfrac12 + \tfrac14 \cdot \tfrac12} = \frac{\tfrac38}{\tfrac38 + \tfrac18} = \frac{\tfrac38}{\tfrac12} = \frac34.$$

**Check.** Tray 2 has three times as many faulty chips as tray 1, so a faulty chip should be three times as likely to come from tray 2. That is $3 : 1$, which is $\tfrac34$ versus $\tfrac14$.

---

:: role=check kp=bayes-two-events id=bayes-two-events-lesson-check-3
? Bin 1 holds $2$ red and $3$ blue marbles. Bin 2 holds $4$ red and $1$ blue. A bin is chosen at random and one marble is drawn. The marble is red. What is the probability it came from bin 2? Give an exact fraction.

**Answer:** \frac{2}{3}

**Solution:**
**Step:** Recall Bayes' theorem for two cases, $P(B_1 \mid E) = \dfrac{P(E \mid B_1)\,P(B_1)}{P(E \mid B_1)\,P(B_1) + P(E \mid B_2)\,P(B_2)}$. Bins are chosen with probability $\tfrac12$ each. $P(\text{red} \mid \text{bin 2}) = \tfrac45$ and $P(\text{red} \mid \text{bin 1}) = \tfrac25$.
**Step:** $P(\text{bin 2} \mid \text{red}) = \dfrac{\tfrac45\cdot\tfrac12}{\tfrac45\cdot\tfrac12 + \tfrac25\cdot\tfrac12} = \dfrac{\tfrac25}{\tfrac25 + \tfrac15} = \dfrac23$. Bin 2 has twice the red marbles of bin 1, so the odds are $2 : 1$.

---

:: role=check kp=bayes-two-events id=bayes-two-events-lesson-check-3b
? Tray A holds $1$ good and $3$ cracked wafers. Tray B holds $3$ good and $1$ cracked. A tray is chosen at random and one wafer is drawn. The wafer is cracked. What is the probability it came from tray A? Give an exact fraction.

**Answer:** \frac{3}{4}

**Solution:**
**Step:** Recall Bayes' theorem for two cases, $P(T_1 \mid E) = \dfrac{P(E \mid T_1)\,P(T_1)}{P(E \mid T_1)\,P(T_1) + P(E \mid T_2)\,P(T_2)}$. Each tray has probability $\tfrac12$. $P(\text{cracked} \mid A) = \tfrac34$ and $P(\text{cracked} \mid B) = \tfrac14$.
**Step:** $P(A \mid \text{cracked}) = \dfrac{\tfrac34\cdot\tfrac12}{\tfrac34\cdot\tfrac12 + \tfrac14\cdot\tfrac12} = \dfrac{\tfrac38}{\tfrac12} = \dfrac34$.

---

## Accuracy of a test
:: role=tutorial kp=bayes-two-events

A test for a defect or a disease is described by two rates:

- the **true positive rate** (sensitivity), $P(\text{positive} \mid \text{condition present})$;
- the **false positive rate**, $P(\text{positive} \mid \text{condition absent})$.

A positive result for a unit that does *not* have the condition is a **false positive**. A negative result for a unit that *does* have it is a **false negative**.

Both rates describe the test. What a person with a positive result wants to know is the posterior $P(\text{condition} \mid \text{positive})$, and that also depends on how common the condition is, the prior. Bayes' theorem puts the three together. When the condition is rare, most positive results can be false positives, even for a good test.

---

## Example: a defect test
:: role=example kp=bayes-two-events id=bayes-two-events-sec4

A test flags $95\%$ of defective units and falsely flags $4\%$ of good units. Only $2\%$ of units are defective. A unit is flagged. What is the probability it is **not** defective?

**Name the events.** Let $D$ be "defective" and $T$ be "flagged". We want $P(D' \mid T)$.

**List what is known.** $P(T \mid D) = 0.95$ and $P(T \mid D') = 0.04$. The prior is $P(D) = 0.02$, so $P(D') = 0.98$.

**Write the rule.** The target is the "good" branch, so the numerator uses $D'$:

$$P(D' \mid T) = \frac{P(T \mid D')P(D')}{P(T \mid D)P(D) + P(T \mid D')P(D')}.$$

**Substitute.**

$$P(D' \mid T) = \frac{0.04 \times 0.98}{0.95 \times 0.02 + 0.04 \times 0.98} = \frac{0.0392}{0.019 + 0.0392} = \frac{0.0392}{0.0582} \approx 0.674.$$

**Interpret.** About $67\%$ of flagged units are actually good. The test is accurate, but defects are so rare that the false positives from the large good group outnumber the true positives.

---

:: role=check kp=bayes-two-events id=bayes-two-events-lesson-check-4
? A test flags $90\%$ of defective units and falsely flags $10\%$ of good units. Of all units, $20\%$ are defective. A unit is flagged. What is the probability it is defective? Give an exact fraction.

**Answer:** \frac{9}{13}

**Solution:**
**Step:** Recall Bayes' theorem for two cases, $P(D \mid T) = \dfrac{P(T \mid D)\,P(D)}{P(T \mid D)\,P(D) + P(T \mid D')\,P(D')}$. Let $D$ be defective and $T$ flagged. The denominator is $P(T) = 0.9 \times 0.2 + 0.1 \times 0.8 = 0.18 + 0.08 = 0.26$.
**Step:** $P(D \mid T) = \dfrac{0.18}{0.26} = \dfrac{9}{13}$.

---

:: role=check kp=bayes-two-events id=bayes-two-events-lesson-check-4b
? A test flags $80\%$ of defective units and falsely flags $5\%$ of good units. Of all units, $10\%$ are defective. A unit is **not** flagged. What is the probability it is defective? Give your answer to 4 decimal places.

**Answer:** 0.0229
**Tolerance:** 0.00005

**Solution:**
**Step:** Recall Bayes' theorem with a negative test $T'$, $P(D \mid T') = \dfrac{P(T' \mid D)\,P(D)}{P(T' \mid D)\,P(D) + P(T' \mid D')\,P(D')}$. A not-flagged unit is a negative test. The rates for a negative are the complements: $P(T' \mid D) = 0.2$ and $P(T' \mid D') = 0.95$.
**Step:** $P(D \mid T') = \dfrac{0.2 \times 0.1}{0.2 \times 0.1 + 0.95 \times 0.9} = \dfrac{0.02}{0.02 + 0.855} = \dfrac{0.02}{0.875} \approx 0.0229$.

---

# Lesson: recap
:: id=bayes-theorem-recap minutes=3 title="Bayes' theorem: recap"

## The rule
:: role=tutorial kp=bayes-two-events

**Bayes' theorem.** $P(A \mid B) = \dfrac{P(B \mid A)\,P(A)}{P(B)}$. It turns a known conditional probability around. Prior is $P(A)$, likelihood is $P(B \mid A)$, posterior is $P(A \mid B)$.

**When $P(B)$ is not given**, build it with total probability: $P(B) = P(B \mid A)P(A) + P(B \mid A')P(A')$.

---

## Example: two events
:: role=example kp=bayes-two-events

A test flags $90\%$ of defective units and falsely flags $5\%$ of good ones. Ten percent of units are defective. A flagged unit is defective with probability $\dfrac{0.9 \times 0.1}{0.9 \times 0.1 + 0.05 \times 0.9} = \dfrac{0.09}{0.135} = \dfrac23$.

