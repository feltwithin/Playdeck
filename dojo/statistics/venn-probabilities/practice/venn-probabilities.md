:: id=venn-probabilities-01 kp=venn-region-probabilities d=1 section=venn-probabilities-sec1
? A language school has $80$ students. Of these, $52$ study French, $31$ study German and $14$ study both. How many students study **only** German?

**Answer:** 17

**Solution:**
**Step:** Recall how a two-circle Venn diagram splits the outcomes into four regions: only $A$, only $B$, both, and neither. A circle's count includes its overlap, so
$$n(A \text{ only}) = n(A) - n(A \cap B), \qquad n(B \text{ only}) = n(B) - n(A \cap B),$$
and the four regions add to the total $n(S)$.
**Step:** In a Venn diagram, the $14$ students who study both languages go in the overlap of the two circles.
**Step:** The German circle holds all $31$ German students, and $14$ of them are in the overlap. The students in the German circle but outside the overlap are the ones who study only German.
**Step:** Subtract: $31 - 14 = 17$ students study only German.

---

:: id=venn-probabilities-02 kp=venn-region-probabilities d=1 section=venn-probabilities-sec1
? A lot has $90$ chips. Of these, $36$ fail test $A$, $41$ fail test $B$ and $12$ fail both tests. How many chips fail **neither** test?

**Answer:** 25

**Solution:**
**Step:** Recall how a two-circle Venn diagram splits the outcomes into four regions: only $A$, only $B$, both, and neither. A circle's count includes its overlap, so
$$n(A \text{ only}) = n(A) - n(A \cap B), \qquad n(B \text{ only}) = n(B) - n(A \cap B),$$
and the four regions add to the total $n(S)$.
**Step:** Fill the diagram from the middle outwards. The overlap holds $12$ chips, only $A$ is $36 - 12 = 24$, and only $B$ is $41 - 12 = 29$.
**Step:** The two circles together hold $24 + 12 + 29 = 65$ chips. These are the chips that fail at least one test.
**Step:** The rest of the lot is outside both circles: $90 - 65 = 25$ chips fail neither test.

---

:: id=venn-probabilities-03 kp=venn-region-probabilities d=1 section=venn-probabilities-sec1
? A team of $45$ technicians is certified as follows: $28$ in welding, $20$ in soldering and $9$ in both. How many are certified in welding **only**?

**Answer:** 19

**Solution:**
**Step:** Recall how a two-circle Venn diagram splits the outcomes into four regions: only $A$, only $B$, both, and neither. A circle's count includes its overlap, so
$$n(A \text{ only}) = n(A) - n(A \cap B), \qquad n(B \text{ only}) = n(B) - n(A \cap B),$$
and the four regions add to the total $n(S)$.
**Step:** The $9$ technicians certified in both skills go in the overlap of the welding and soldering circles.
**Step:** The welding circle holds $28$ technicians in total, and $9$ of them are also in the soldering circle, so they are not "welding only".
**Step:** Subtract the overlap: $28 - 9 = 19$ technicians are certified in welding only.

---

:: id=venn-probabilities-04 kp=venn-region-probabilities d=2 section=venn-probabilities-sec1
? Of $64$ cars inspected, $29$ have a dent, $18$ have a scratch and $7$ have both. How many cars have **neither** a dent nor a scratch?

**Answer:** 24

**Solution:**
**Step:** Recall how a two-circle Venn diagram splits the outcomes into four regions: only $A$, only $B$, both, and neither. A circle's count includes its overlap, so
$$n(A \text{ only}) = n(A) - n(A \cap B), \qquad n(B \text{ only}) = n(B) - n(A \cap B),$$
and the four regions add to the total $n(S)$.
**Step:** The overlap holds $7$ cars. Only dent is $29 - 7 = 22$ cars, and only scratch is $18 - 7 = 11$ cars.
**Step:** The cars inside at least one circle number $22 + 7 + 11 = 40$. Equivalently, $29 + 18 - 7 = 40$, using the addition rule on counts.
**Step:** The remaining cars are outside both circles: $64 - 40 = 24$.

---

:: id=venn-probabilities-05 kp=venn-region-probabilities d=1 section=venn-probabilities-sec2
? The diagram shows two events $A$ and $B$ and the number of equally likely outcomes in each region. Find $P(A \cap B)$.

![Venn diagram of A and B: 14 only in the first circle, 8 in the overlap, 22 only in the second circle, 56 outside both](https://posh-nightingale-269.convex.site/dojo/figures/d98dbfa70fff17cb.svg)

**Answer:** 0.08

**Solution:**
**Step:** Recall that when the outcomes are equally likely, the probability of an event is the count in its regions over the total of all four regions:
$$P(E) = \frac{n(E)}{n(S)}.$$
**Step:** Add all four regions to find the total number of outcomes: $14 + 8 + 22 + 56 = 100$.
**Step:** The event $A \cap B$ is the overlap of the two circles, which holds $8$ outcomes.
**Step:** Divide the favourable count by the total: $P(A \cap B) = \dfrac{8}{100} = 0.08$.

---

:: id=venn-probabilities-06 kp=venn-region-probabilities d=1 section=venn-probabilities-sec2
? The diagram shows two events $A$ and $B$ and the number of equally likely outcomes in each region. Find $P(A \cup B)$.

![Venn diagram of A and B: 11 only in the first circle, 6 in the overlap, 19 only in the second circle, 64 outside both](https://posh-nightingale-269.convex.site/dojo/figures/74801fce4e920443.svg)

**Answer:** 0.36

**Solution:**
**Step:** Recall that when the outcomes are equally likely, the probability of an event is the count in its regions over the total of all four regions:
$$P(E) = \frac{n(E)}{n(S)}.$$
**Step:** The total number of outcomes is $11 + 6 + 19 + 64 = 100$.
**Step:** The union $A \cup B$ is everything inside either circle, which is every region except the one outside both: $11 + 6 + 19 = 36$ outcomes.
**Step:** Divide by the total: $P(A \cup B) = \dfrac{36}{100} = 0.36$.

---

:: id=venn-probabilities-07 kp=venn-region-probabilities d=2 section=venn-probabilities-sec2
? The diagram shows two events $A$ and $B$ and the number of equally likely outcomes in each region. Find $P(A)$.

![Venn diagram of A and B: 12 only in the first circle, 5 in the overlap, 23 only in the second circle, 60 outside both](https://posh-nightingale-269.convex.site/dojo/figures/252f4cf200ee20e2.svg)

**Answer:** 0.17

**Solution:**
**Step:** Recall that when the outcomes are equally likely, the probability of an event is the count in its regions over the total of all four regions:
$$P(E) = \frac{n(E)}{n(S)}.$$
**Step:** The total is $12 + 5 + 23 + 60 = 100$ outcomes.
**Step:** The event $A$ is the whole first circle. That includes the part that overlaps $B$, so $A$ is the "only $A$" region plus the overlap.
**Step:** The count is $12 + 5 = 17$, so $P(A) = \dfrac{17}{100} = 0.17$. Do not use only the $12$: the overlap is inside $A$ too.

---

:: id=venn-probabilities-08 kp=venn-region-probabilities d=2 section=venn-probabilities-sec2
? The diagram shows two events $A$ and $B$ and the number of equally likely outcomes in each region. Find $P(B)$. Give a fraction.

![Venn diagram of A and B: 15 only in the first circle, 10 in the overlap, 25 only in the second circle, 30 outside both](https://posh-nightingale-269.convex.site/dojo/figures/eefc0d5888349745.svg)

**Answer:** \frac{7}{16}

**Solution:**
**Step:** Recall that when the outcomes are equally likely, the probability of an event is the count in its regions over the total of all four regions:
$$P(E) = \frac{n(E)}{n(S)}.$$
**Step:** The total number of outcomes is $15 + 10 + 25 + 30 = 80$. This time it is not $100$, so we divide by $80$.
**Step:** The event $B$ is the whole second circle, which is the overlap plus the "only $B$" region: $10 + 25 = 35$ outcomes.
**Step:** Divide: $P(B) = \dfrac{35}{80}$. Dividing top and bottom by $5$ gives $\dfrac{7}{16}$.

---

:: id=venn-probabilities-09 kp=venn-region-probabilities d=2 section=venn-probabilities-sec3
? A survey of $100$ households found that $38$ have solar panels, $29$ have an electric vehicle and $11$ have both. One household is chosen at random. What is the probability that it has at least one of the two? Give a decimal.

**Answer:** 0.56

**Solution:**
**Step:** Recall how a two-circle Venn diagram splits the outcomes into four regions: only $A$, only $B$, both, and neither. A circle's count includes its overlap, so
$$n(A \text{ only}) = n(A) - n(A \cap B), \qquad n(B \text{ only}) = n(B) - n(A \cap B),$$
and $P(E) = n(E)/n(S)$ for equally likely outcomes.
**Step:** Fill the Venn diagram. The overlap is $11$, only solar is $38 - 11 = 27$, and only electric vehicle is $29 - 11 = 18$.
**Step:** "At least one of the two" means inside either circle: $27 + 11 + 18 = 56$ households.
**Step:** All $100$ households are equally likely to be chosen, so the probability is $\dfrac{56}{100} = 0.56$.

---

:: id=venn-probabilities-10 kp=venn-region-probabilities d=2 section=venn-probabilities-sec3
? A survey of $100$ engineers found that $61$ know Python, $34$ know MATLAB and $18$ know both. One engineer is chosen at random. What is the probability that they know at least one of the two? Give a decimal.

**Answer:** 0.77

**Solution:**
**Step:** Recall how a two-circle Venn diagram splits the outcomes into four regions: only $A$, only $B$, both, and neither. A circle's count includes its overlap, so
$$n(A \text{ only}) = n(A) - n(A \cap B), \qquad n(B \text{ only}) = n(B) - n(A \cap B),$$
and $P(E) = n(E)/n(S)$ for equally likely outcomes.
**Step:** The $18$ engineers who know both languages are in the overlap. Only Python is $61 - 18 = 43$ and only MATLAB is $34 - 18 = 16$.
**Step:** The engineers who know at least one language number $43 + 18 + 16 = 77$.
**Step:** The probability is $\dfrac{77}{100} = 0.77$.

---

:: id=venn-probabilities-11 kp=venn-region-probabilities d=1 section=venn-probabilities-sec4
? Given $P(A) = 0.48$, $P(B) = 0.35$ and $P(A \cup B) = 0.7$, find $P(A \cap B')$.

**Answer:** 0.35

**Solution:**
**Step:** Recall the addition rule, solved for the overlap:
$$P(A \cup B) = P(A) + P(B) - P(A \cap B) \quad\Longrightarrow\quad P(A \cap B) = P(A) + P(B) - P(A \cup B).$$
**Step:** First find the overlap with the addition rule: $P(A \cap B) = 0.48 + 0.35 - 0.7 = 0.13$.
**Step:** The event $A \cap B'$ is "in $A$ but not in $B$", which is the part of circle $A$ outside the overlap.
**Step:** Subtract the overlap from $P(A)$: $0.48 - 0.13 = 0.35$.

---

:: id=venn-probabilities-12 kp=venn-region-probabilities d=1 section=venn-probabilities-sec4
? Given $P(A) = 0.4$, $P(A \cap B) = 0.15$ and $P(A \cup B) = 0.75$, find $P(A' \cap B)$.

**Answer:** 0.35

**Solution:**
**Step:** Recall how events map to regions of the Venn diagram, and how the regions' probabilities relate:
$$P(A' \cap B) = P(B) - P(A \cap B), \qquad P(A \cap B') = P(A) - P(A \cap B).$$
**Step:** The event $A' \cap B$ is "in $B$ but not in $A$", the region "only $B$".
**Step:** Everything in the union is either in $A$ or only in $B$, so the "only $B$" region is the union minus all of $A$.
**Step:** Subtract: $P(A' \cap B) = 0.75 - 0.4 = 0.35$.

---

:: id=venn-probabilities-13 kp=venn-region-probabilities d=2 section=venn-probabilities-sec5
? Given $P(A) = 0.35$, $P(A \cap B) = 0.15$ and $P(A \cup B) = 0.6$, find $P(A' \cup B)$.

**Answer:** 0.8

**Solution:**
**Step:** Recall the complement rule, and that $A' \cup B$ is the complement of $A \cap B'$:
$$P(E) = 1 - P(E'), \qquad (A' \cup B)' = A \cap B'.$$
**Step:** The event $A' \cup B$ is everything outside $A$ together with everything in $B$. The only outcomes it leaves out are those in $A$ but not in $B$, the region "only $A$".
**Step:** The region "only $A$" has probability $P(A) - P(A \cap B) = 0.35 - 0.15 = 0.2$.
**Step:** Take that region away from the whole sample space: $P(A' \cup B) = 1 - 0.2 = 0.8$.

---

:: id=venn-probabilities-14 kp=venn-region-probabilities d=2 section=venn-probabilities-sec6
? Given $P(A) = 0.5$, $P(A \cap B) = 0.2$ and $P(A \cup B) = 0.65$, find $P(B')$.

**Answer:** 0.65

**Solution:**
**Step:** Recall the addition rule and the complement rule:
$$P(A \cup B) = P(A) + P(B) - P(A \cap B), \qquad P(E') = 1 - P(E).$$
**Step:** The complement rule needs $P(B)$, and the addition rule gives it. Put the known values in: $0.65 = 0.5 + P(B) - 0.2$.
**Step:** Solve for the unknown by moving the other numbers across: $P(B) = 0.65 + 0.2 - 0.5 = 0.35$.
**Step:** Apply the complement rule to get the opposite event: $P(B') = 1 - 0.35 = 0.65$.

---

:: id=venn-probabilities-15 kp=venn-region-probabilities d=2 section=venn-probabilities-sec4
? Let $A$ be the event that a unit fails the heat test and $B$ the event that it fails the vibration test. Shade the event that a unit fails the heat test but **passes** the vibration test.

**Venn:** A, B
**Answer:** A \cap B'

**Solution:**
**Step:** Recall how events map to regions of the Venn diagram, and how the regions' probabilities relate:
$$P(A \cap B') = P(A) - P(A \cap B), \qquad P(A' \cap B) = P(B) - P(A \cap B).$$
**Step:** "Fails the heat test" puts the unit inside circle $A$. "Passes the vibration test" means it is **not** in $B$, so it is in $B'$.
**Step:** Both conditions must hold at once, which is an intersection: $A \cap B'$.
**Step:** Shade the part of circle $A$ that is outside circle $B$, the crescent on the left. The overlap is not shaded, because those units fail the vibration test too.

---

:: id=venn-probabilities-16 kp=venn-region-probabilities d=3 section=venn-probabilities-sec5
? Given $P(A) = \dfrac25$, $P(B) = \dfrac13$ and $P(A \cap B) = \dfrac1{10}$, find $P(A' \cup B)$. Give a fraction.

**Answer:** \frac{7}{10}

**Solution:**
**Step:** Recall the complement rule, and that $A' \cup B$ is the complement of $A \cap B'$:
$$P(E) = 1 - P(E'), \qquad (A' \cup B)' = A \cap B'.$$
**Step:** The event $A' \cup B$ covers everything except the region that is in $A$ and not in $B$, the region "only $A$".
**Step:** Find that region: $P(A \cap B') = P(A) - P(A \cap B) = \dfrac{4}{10} - \dfrac{1}{10} = \dfrac{3}{10}$.
**Step:** Take it away from the whole sample space: $P(A' \cup B) = 1 - \dfrac{3}{10} = \dfrac{7}{10}$.
**Step:** The value $P(B) = \dfrac13$ was not needed here, because "only $A$" depends only on $P(A)$ and the overlap.

---

:: id=venn-probabilities-17 kp=venn-region-probabilities d=3 section=venn-probabilities-sec6
? Given $P(B) = \dfrac12$, $P(A \cap B) = \dfrac16$ and $P(A \cup B) = \dfrac34$, find $P(A')$. Give a fraction.

**Answer:** \frac{7}{12}

**Solution:**
**Step:** Recall the addition rule and the complement rule:
$$P(A \cup B) = P(A) + P(B) - P(A \cap B), \qquad P(E') = 1 - P(E).$$
**Step:** To use the complement rule we need $P(A)$, and the addition rule gives it: $P(A) = P(A \cup B) + P(A \cap B) - P(B)$.
**Step:** Put the three fractions over $12$: $\dfrac34 = \dfrac{9}{12}$, $\dfrac16 = \dfrac{2}{12}$ and $\dfrac12 = \dfrac{6}{12}$.
**Step:** Substitute: $P(A) = \dfrac{9}{12} + \dfrac{2}{12} - \dfrac{6}{12} = \dfrac{5}{12}$.
**Step:** Apply the complement rule: $P(A') = 1 - \dfrac{5}{12} = \dfrac{7}{12}$.

---

:: id=venn-probabilities-18 kp=venn-region-probabilities d=3 section=venn-probabilities-sec2
? The diagram shows two events $A$ and $B$ and the number of equally likely outcomes in each region. Find $P(A \cap B')$.

![Venn diagram of A and B: 18 only in the first circle, 12 in the overlap, 6 only in the second circle, 24 outside both](https://posh-nightingale-269.convex.site/dojo/figures/0186bff713658d27.svg)

**Answer:** 0.3

**Solution:**
**Step:** Recall that when the outcomes are equally likely, the probability of an event is the count in its regions over the total of all four regions:
$$P(E) = \frac{n(E)}{n(S)}.$$
**Step:** The total is $18 + 12 + 6 + 24 = 60$ outcomes, so we divide by $60$.
**Step:** The event $A \cap B'$ is "in $A$ and outside $B$", which is the region "only $A$".
**Step:** That region holds $18$ outcomes, so the probability is $\dfrac{18}{60}$.
**Step:** Simplify: $\dfrac{18}{60} = 0.3$. The $12$ outcomes in the overlap are in $B$, so they are not part of this event.

---

:: id=venn-probabilities-19 kp=venn-region-probabilities d=3 section=venn-probabilities-sec2
? The diagram shows two events $A$ and $B$ and the number of equally likely outcomes in each region. Find $P(A' \cup B)$.

![Venn diagram of A and B: 20 only in the first circle, 9 in the overlap, 16 only in the second circle, 35 outside both](https://posh-nightingale-269.convex.site/dojo/figures/8ee4646b2f1698bf.svg)

**Answer:** 0.75

**Solution:**
**Step:** Recall that when the outcomes are equally likely, the probability of an event is the count in its regions over the total of all four regions:
$$P(E) = \frac{n(E)}{n(S)}.$$
**Step:** The total is $20 + 9 + 16 + 35 = 80$ outcomes.
**Step:** Recall the complement rule, and that $A' \cup B$ is the complement of $A \cap B'$:
$$P(E) = 1 - P(E'), \qquad (A' \cup B)' = A \cap B'.$$
**Step:** The event $A' \cup B$ is everything outside $A$ together with everything in $B$. The outcomes outside $A$ are "only $B$" and "neither", and the outcomes in $B$ are the overlap and "only $B$".
**Step:** Together that covers "neither", "only $B$" and the overlap: $35 + 16 + 9 = 60$ outcomes. The only region left out is "only $A$", which has $20$ outcomes.
**Step:** The probability is $\dfrac{60}{80} = 0.75$. As a check, $1 - \dfrac{20}{80} = 0.75$.

---

:: id=venn-probabilities-20 kp=venn-region-probabilities d=3 section=venn-probabilities-sec4
? Given $P(A) = \dfrac38$, $P(A \cap B) = \dfrac18$ and $P(A \cup B) = \dfrac34$, find $P(A' \cap B)$. Give a fraction.

**Answer:** \frac{3}{8}

**Solution:**
**Step:** Recall how events map to regions of the Venn diagram, and how the regions' probabilities relate:
$$P(A' \cap B) = P(B) - P(A \cap B), \qquad P(A \cap B') = P(A) - P(A \cap B).$$
**Step:** The event $A' \cap B$ is the region "only $B$": inside $B$ and outside $A$.
**Step:** The union is made of two parts that do not overlap, all of $A$ and the region "only $B$". So $P(\text{only } B) = P(A \cup B) - P(A)$.
**Step:** Put the fractions over $8$: $\dfrac34 = \dfrac{6}{8}$.
**Step:** Subtract: $\dfrac{6}{8} - \dfrac{3}{8} = \dfrac{3}{8}$. The given overlap $\dfrac18$ was not needed for this route.

---

:: id=venn-probabilities-21 kp=venn-region-probabilities d=3 section=venn-probabilities-sec3
? A survey of $120$ users found that $75$ use tool $A$, $52$ use tool $B$ and $31$ use both. One user is chosen at random. What is the probability that they use **neither** tool? Give a decimal.

**Answer:** 0.2

**Solution:**
**Step:** Recall how a two-circle Venn diagram splits the outcomes into four regions: only $A$, only $B$, both, and neither. A circle's count includes its overlap, so
$$n(A \text{ only}) = n(A) - n(A \cap B), \qquad n(B \text{ only}) = n(B) - n(A \cap B),$$
and $P(E) = n(E)/n(S)$ for equally likely outcomes.
**Step:** The overlap holds $31$ users, only $A$ is $75 - 31 = 44$, and only $B$ is $52 - 31 = 21$.
**Step:** The users inside the circles number $44 + 31 + 21 = 96$, so the users outside both circles number $120 - 96 = 24$.
**Step:** The users who use neither tool are in the outside region, so the probability is $\dfrac{24}{120}$.
**Step:** Simplify: $\dfrac{24}{120} = \dfrac15 = 0.2$.

---

:: id=venn-probabilities-22 kp=venn-region-probabilities d=3 section=venn-probabilities-sec3
? A sample of $60$ boards was checked twice. Of these, $28$ failed test $X$, $21$ failed test $Y$ and $9$ failed both. One board is chosen at random. What is the probability that it failed at least one of the two tests? Give a fraction.

**Answer:** \frac{2}{3}

**Solution:**
**Step:** Recall how a two-circle Venn diagram splits the outcomes into four regions: only $X$, only $Y$, both, and neither. A circle's count includes its overlap, so
$$n(X \text{ only}) = n(X) - n(X \cap Y), \qquad n(Y \text{ only}) = n(Y) - n(X \cap Y),$$
and $P(E) = n(E)/n(S)$ for equally likely outcomes.
**Step:** Fill the diagram. The overlap is $9$, only $X$ is $28 - 9 = 19$, and only $Y$ is $21 - 9 = 12$.
**Step:** The boards that failed at least one test number $19 + 9 + 12 = 40$.
**Step:** The sample has $60$ equally likely boards, so the probability is $\dfrac{40}{60}$.
**Step:** Reduce by dividing top and bottom by $20$: $\dfrac23$.

---

:: id=venn-probabilities-23 kp=venn-region-probabilities d=3 section=venn-probabilities-sec4
? Let $A$ and $B$ be the events that a board fails test $X$ and test $Y$. Shade the event that a board fails **exactly one** of the two tests.

**Venn:** A, B
**Answer:** (A \cup B) \setminus (A \cap B)

**Solution:**
**Step:** Recall the addition rule, and the probability that exactly one of two events happens:
$$P(A \cup B) = P(A) + P(B) - P(A \cap B), \qquad P(\text{exactly one}) = P(A \cup B) - P(A \cap B).$$
**Step:** "Fails exactly one test" means the board fails at least one test, which is $A \cup B$, but does not fail both, which means it is not in $A \cap B$.
**Step:** Remove the overlap from the union, which is a set difference: $(A \cup B) \setminus (A \cap B)$.
**Step:** In regions, the union is "only $A$", the overlap and "only $B$", and taking out the overlap leaves "only $A$" and "only $B$".
**Step:** Shade the two crescents. The middle overlap stays unshaded, and so does the area outside both circles.

---

:: id=venn-probabilities-24 kp=venn-region-probabilities d=3 section=venn-probabilities-sec4
? Given $P(A) = 0.55$ and $P(A \cap B) = 0.2$, fill in the working for the probability of $A$ but not $B$.

**Template:** $P(A \cap B') = \blank{0.55} - \blank{0.2} = \blank{0.35}$

**Solution:**
**Step:** Recall how events map to regions of the Venn diagram, and how the regions' probabilities relate:
$$P(A \cap B') = P(A) - P(A \cap B), \qquad P(A' \cap B) = P(B) - P(A \cap B).$$
**Step:** The event $A \cap B'$ is the part of circle $A$ outside circle $B$. We find it by starting from the whole of $A$, which has probability $P(A) = 0.55$.
**Step:** The whole of $A$ includes the part that is also in $B$, which is the overlap. Take that part away: its probability is $P(A \cap B) = 0.2$.
**Step:** Subtract the overlap from the whole circle: $0.55 - 0.2 = 0.35$.
**Step:** The remaining $0.35$ is the "only $A$" region, which is the event "$A$ but not $B$".

---

:: id=venn-probabilities-25 kp=venn-region-probabilities d=3 section=venn-probabilities-sec4
? Given $P(A) = 0.62$, $P(B) = 0.5$ and $P(A \cup B) = 0.8$, find $P(A \cap B')$.

**Answer:** 0.3

**Solution:**
**Step:** Recall the addition rule, solved for the overlap:
$$P(A \cup B) = P(A) + P(B) - P(A \cap B) \quad\Longrightarrow\quad P(A \cap B) = P(A) + P(B) - P(A \cup B).$$
**Step:** Use the addition rule to find the overlap: $P(A \cap B) = 0.62 + 0.5 - 0.8 = 0.32$.
**Step:** The event $A \cap B'$ is the region "only $A$", which is all of $A$ except the overlap.
**Step:** Subtract: $0.62 - 0.32 = 0.3$.
**Step:** Check by filling the diagram: only $A$ is $0.3$, the overlap is $0.32$, only $B$ is $0.5 - 0.32 = 0.18$, and neither is $1 - 0.8 = 0.2$. The four regions add to $1$.

---

:: id=venn-probabilities-26 kp=venn-region-probabilities d=3 section=venn-probabilities-sec3
? A survey of $200$ homes found that $120$ have a heat pump, $90$ have solar panels and $45$ have both. One home is chosen at random. What is the probability that it has a heat pump but **no** solar panels? Give a decimal.

**Answer:** 0.375

**Solution:**
**Step:** Recall how events map to regions of the Venn diagram, and how the regions' probabilities relate:
$$P(A \cap B') = P(A) - P(A \cap B), \qquad P(A' \cap B) = P(B) - P(A \cap B).$$
**Step:** "A heat pump but no solar panels" is the region "only heat pump", inside the heat-pump circle and outside the solar circle.
**Step:** The heat-pump circle holds $120$ homes, and $45$ of them also have solar panels, so only heat pump is $120 - 45 = 75$ homes.
**Step:** All $200$ homes are equally likely, so the probability is $\dfrac{75}{200}$.
**Step:** Divide: $\dfrac{75}{200} = 0.375$.

---

:: id=venn-probabilities-27 kp=venn-region-probabilities d=4 section=venn-probabilities-sec2
? The diagram shows two events $A$ and $B$ with the probability of each region. Find the probability that **exactly one** of the two events happens.

![Venn diagram with region probabilities: 0.22 only in A, 0.18 in the overlap, 0.31 only in B, 0.29 outside](https://posh-nightingale-269.convex.site/dojo/figures/626c4ab9dcf832f9.svg)

**Answer:** 0.53

**Solution:**
**Step:** Recall the probability that exactly one of two events happens:
$$P(\text{exactly one}) = P(A \cap B') + P(A' \cap B) = P(A) + P(B) - 2P(A \cap B).$$
**Step:** "Exactly one" means $A$ happens without $B$, or $B$ happens without $A$. Those are the two crescent regions, "only $A$" and "only $B$".
**Step:** Read the two probabilities from the diagram: $0.22$ for only $A$ and $0.31$ for only $B$.
**Step:** The two regions do not overlap, so add them: $0.22 + 0.31 = 0.53$.
**Step:** Check: the other two regions, the overlap and "neither", have probability $0.18 + 0.29 = 0.47$, and $0.53 + 0.47 = 1$.

---

:: id=venn-probabilities-28 kp=venn-region-probabilities d=4 section=venn-probabilities-sec5
? Given $P(A) = 0.52$, $P(B) = 0.4$ and $P(A \cap B) = 0.18$, find $P(A \cup B')$.

**Answer:** 0.78

**Solution:**
**Step:** Recall the complement rule, and that $A \cup B'$ is the complement of $A' \cap B$:
$$P(E) = 1 - P(E'), \qquad (A \cup B')' = A' \cap B.$$
**Step:** The event $A \cup B'$ covers every region except the one that is in $B$ and not in $A$, the region "only $B$".
**Step:** Find that region: $P(A' \cap B) = P(B) - P(A \cap B) = 0.4 - 0.18 = 0.22$.
**Step:** Take it away from the whole sample space: $P(A \cup B') = 1 - 0.22 = 0.78$.
**Step:** Check by adding the regions it covers. Only $A$ is $0.52 - 0.18 = 0.34$, the overlap is $0.18$, and neither is $1 - (0.52 + 0.4 - 0.18) = 0.26$. Then $0.34 + 0.18 + 0.26 = 0.78$.

---

:: id=venn-probabilities-29 kp=venn-region-probabilities d=4 section=venn-probabilities-sec6
? Given $P(A) = 0.58$, $P(A \cap B) = 0.27$ and $P(A \cup B) = 0.8$, find $P(B')$.

**Answer:** 0.51

**Solution:**
**Step:** Recall the addition rule and the complement rule:
$$P(A \cup B) = P(A) + P(B) - P(A \cap B), \qquad P(E') = 1 - P(E).$$
**Step:** The complement rule needs $P(B)$, which we find from the addition rule: $0.8 = 0.58 + P(B) - 0.27$.
**Step:** Solve for the unknown: $P(B) = 0.8 + 0.27 - 0.58 = 0.49$.
**Step:** Apply the complement rule: $P(B') = 1 - 0.49 = 0.51$.
**Step:** Check on the diagram: the region outside $B$ is "only $A$" plus "neither". Only $A$ is $0.58 - 0.27 = 0.31$ and neither is $1 - 0.8 = 0.2$, which also adds to $0.51$.

---

:: id=venn-probabilities-30 kp=venn-region-probabilities d=4 section=venn-probabilities-sec6
? Given $P(A) = 0.4$, $P(B) = 0.5$ and $P(A \cup B) = 0.7$, find $P((A \cap B)')$.

**Answer:** 0.8

**Solution:**
**Step:** Recall the complement rule, applied to "not both":
$$P\big((A \cap B)'\big) = 1 - P(A \cap B), \qquad P(A \cap B) = P(A) + P(B) - P(A \cup B).$$
**Step:** The event $(A \cap B)'$ is "not both", which is everything except the overlap. We start by finding the overlap.
**Step:** The addition rule gives $P(A \cap B) = 0.4 + 0.5 - 0.7 = 0.2$.
**Step:** Apply the complement rule to the overlap: $P((A \cap B)') = 1 - 0.2 = 0.8$.
**Step:** On the diagram this is every region except the middle one: only $A$ ($0.2$), only $B$ ($0.3$) and neither ($0.3$) add to $0.8$.

---

:: id=venn-probabilities-31 kp=venn-region-probabilities d=4 section=venn-probabilities-sec6
? Given $P(A) = 0.37$, $P(B) = 0.29$ and $P(A \cap B) = 0.11$, find $P(A' \cap B')$.

**Answer:** 0.45

**Solution:**
**Step:** Recall the complement rule, applied to "neither":
$$P(A' \cap B') = P\big((A \cup B)'\big) = 1 - P(A \cup B).$$
**Step:** The event $A' \cap B'$ means "not in $A$ and not in $B$", which is the region outside both circles.
**Step:** Find what is inside the circles with the addition rule: $P(A \cup B) = 0.37 + 0.29 - 0.11 = 0.55$.
**Step:** The region outside both circles is everything else, so apply the complement rule: $P(A' \cap B') = 1 - 0.55 = 0.45$.
**Step:** This is the same as $P((A \cup B)')$, the probability of "neither".

---

:: id=venn-probabilities-32 kp=venn-region-probabilities d=4 section=venn-probabilities-sec3
? In a sample of VS-100 units, $64\%$ show a drift fault, $55\%$ show a noise fault, and $20\%$ show neither. What is the probability that a unit shows **both** faults? Give a decimal.

**Answer:** 0.39

**Solution:**
**Step:** Recall the complement rule applied to "neither", and the addition rule:
$$P(D' \cap N') = 1 - P(D \cup N), \qquad P(D \cup N) = P(D) + P(N) - P(D \cap N).$$
**Step:** Let $D$ be "drift fault" and $N$ be "noise fault". Then $P(D) = 0.64$, $P(N) = 0.55$ and $P(D' \cap N') = 0.2$, the probability of neither.
**Step:** The units with at least one fault are the opposite of "neither", so $P(D \cup N) = 1 - 0.2 = 0.8$.
**Step:** Rearrange the addition rule for the overlap: $P(D \cap N) = P(D) + P(N) - P(D \cup N)$.
**Step:** Substitute: $0.64 + 0.55 - 0.8 = 0.39$. So $39\%$ of units show both faults.

---

:: id=venn-probabilities-33 kp=venn-region-probabilities d=4 section=venn-probabilities-sec3
? Of $200$ units, $120$ fail test $A$, $90$ fail test $B$, and $40$ pass both tests. One unit is chosen at random. What is the probability that it fails **both** tests? Give a decimal.

**Answer:** 0.25

**Solution:**
**Step:** Recall how a two-circle Venn diagram splits the outcomes into four regions: only $A$, only $B$, both, and neither. The circles together hold the union, so
$$n(A \cup B) = n(S) - n(\text{neither}), \qquad n(A \cup B) = n(A) + n(B) - n(A \cap B).$$
**Step:** The units that pass both tests are the ones outside both circles, so $40$ units are in "neither" and the circles hold $200 - 40 = 160$ units.
**Step:** The two circles hold $120 + 90 = 210$ if we add their totals, but the union is only $160$. The $50$ units we counted twice are the overlap.
**Step:** So the overlap is $120 + 90 - 160 = 50$ units that fail both tests.
**Step:** The probability is $\dfrac{50}{200} = 0.25$.

---

:: id=venn-probabilities-34 kp=venn-region-probabilities d=4 section=venn-probabilities-sec2
? Events $A$ and $B$ have $P(A \cap B') = 0.25$, $P(A' \cap B) = 0.15$ and $P(A' \cap B') = 0.3$. Find $P(A \cap B)$.

**Answer:** 0.3

**Solution:**
**Step:** Recall that the four regions of a two-circle Venn diagram (only $A$, only $B$, both, neither) are mutually exclusive and cover the sample space, so their probabilities add to $1$:
$$P(A \text{ only}) + P(B \text{ only}) + P(A \cap B) + P(\text{neither}) = 1.$$
**Step:** The three given probabilities are three of the four regions of the diagram: only $A$, only $B$ and neither.
**Step:** The four regions add up to $1$, because they cover the whole sample space and do not overlap.
**Step:** The given regions add to $0.25 + 0.15 + 0.3 = 0.7$.
**Step:** The missing region is the overlap: $P(A \cap B) = 1 - 0.7 = 0.3$.

---

:: id=venn-probabilities-35 kp=venn-region-probabilities d=5 section=venn-probabilities-sec4
? Events $A$ and $B$ satisfy $P(A) = 0.6$, $P(A' \cap B') = 0.1$ and $P(A \cap B') = 2P(A \cap B)$. Find $P(B)$.

**Answer:** 0.5

**Solution:**
**Step:** Recall that circle $A$ is made of two regions, so
$$P(A) = P(A \cap B') + P(A \cap B),$$
and that the four regions add to $1$.
**Step:** Let $x = P(A \cap B)$. Then $P(A \cap B') = 2x$. Circle $A$ is made of "only $A$" and the overlap, so $P(A) = 2x + x = 3x$.
**Step:** We know $P(A) = 0.6$, so $3x = 0.6$ and $x = 0.2$. The overlap is $0.2$ and only $A$ is $0.4$.
**Step:** The region outside both circles is $0.1$, so the union is $1 - 0.1 = 0.9$.
**Step:** The union is all of $A$ plus "only $B$", so $P(A' \cap B) = 0.9 - 0.6 = 0.3$.
**Step:** Circle $B$ is the overlap plus "only $B$": $P(B) = 0.2 + 0.3 = 0.5$. The four regions $0.4$, $0.2$, $0.3$, $0.1$ add to $1$.

---

:: id=venn-probabilities-36 kp=venn-region-probabilities d=2 section=venn-probabilities-sec4
? Which expression is equal to $P(A \cap B')$?

1. $P(A) - P(A \cap B)$
2. $P(A) - P(B)$
3. $P(A \cup B) - P(A)$
4. $P(B) - P(A \cap B)$
5. $1 - P(A \cup B)$

**Correct:** 1

**Solution:**
**Step:** Recall how events map to regions of the Venn diagram:
$$P(A \cap B') = P(A) - P(A \cap B).$$
**Step:** The event $A \cap B'$ is the part of $A$ that lies outside $B$. Start from all of $A$, which has probability $P(A)$.
**Step:** Take away the part of $A$ that is inside $B$, the overlap, which has probability $P(A \cap B)$. That gives $P(A) - P(A \cap B)$, option 1.
**Step:** The other options each describe a different region: option 3 is "only $B$", option 4 is also "only $B$" written another way, and option 5 is "neither". Option 2 compares the sizes of the two circles and is not a region at all.

---

:: id=venn-probabilities-37 kp=venn-region-probabilities d=3 section=venn-probabilities-sec5
? Which statements are true for any two events $A$ and $B$?

I. $P((A \cup B)') = P(A' \cap B')$

II. $P(A \cap B') = P(A' \cup B)$

III. $P((A \cap B)') = P(A' \cup B')$

1. I only
2. I and II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall De Morgan's laws, which turn "not (A or B)" into "not A and not B", and "not (A and B)" into "not A or not B":
$$(A \cup B)' = A' \cap B', \qquad (A \cap B)' = A' \cup B'.$$
**Step:** Statement I: $(A \cup B)'$ is "neither $A$ nor $B$", which is the region outside both circles. $A' \cap B'$ is also "not in $A$ and not in $B$", the same region, so they have the same probability. True.
**Step:** Statement III: $(A \cap B)'$ is "not in both", which is everything except the overlap. $A' \cup B'$ is "outside $A$ or outside $B$", which also covers everything except the overlap. True.
**Step:** Statement II: $A \cap B'$ is only the region "only $A$", while $A' \cup B$ covers every region except "only $A$". They are opposite regions, so the probabilities add to $1$ and are generally different. False.
**Step:** Statements I and III are true, so the answer is option 3.
