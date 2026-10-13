:: id=combinations-01 kp=combinations d=1 section=combinations-sec1
? Evaluate ${}_{12}C_3$.

**Answer:** 220

**Solution:**
**Step:** The number of combinations of $n$ objects taken $r$ at a time is ${}_nC_r = \dfrac{n!}{(n-r)!\,r!}$. Here $n = 12$ and $r = 3$.
**Step:** Substitute and cancel the $9!$ in the numerator against the one in the denominator:

$$\frac{12!}{9!\,3!} = \frac{12 \cdot 11 \cdot 10}{3 \cdot 2 \cdot 1}.$$
**Step:** The top is $1320$ and the bottom is $6$, so ${}_{12}C_3 = 1320 / 6 = 220$.

---

:: id=combinations-02 kp=combinations d=1 section=combinations-sec1
? Evaluate ${}_{7}C_5$.

**Answer:** 21

**Solution:**
**Step:** Use ${}_nC_r = \dfrac{n!}{(n-r)!\,r!}$ with $n = 7$ and $r = 5$. Since $n - r = 2$ is small, the work is short.
**Step:** Substitute and cancel the $5!$:

$$\frac{7!}{2!\,5!} = \frac{7 \cdot 6}{2 \cdot 1}.$$
**Step:** That is $42 / 2 = 21$. Check by symmetry: ${}_7C_5 = {}_7C_2 = \dfrac{7 \cdot 6}{2} = 21$.

---

:: id=combinations-03 kp=combinations d=1 section=combinations-sec2
? Evaluate $\dbinom{6}{6}$.

**Answer:** 1

**Solution:**
**Step:** Recall the number of combinations (unordered selections) of $r$ objects from $n$ different ones:
$$\binom{n}{r} = {}_nC_r = \frac{n!}{(n-r)!\,r!}.$$
**Step:** $\dbinom{6}{6}$ means "$6$ choose $6$", the same as ${}_6C_6$, with $n = 6$ and $r = 6$.
**Step:** Substitute into the formula: $\dfrac{6!}{(6-6)!\,6!} = \dfrac{6!}{0!\,6!}$.
**Step:** Since $0! = 1$, the fraction is $\dfrac{6!}{6!} = 1$. This matches the picture: there is exactly one way to choose all $6$ objects, namely take all of them.

---

:: id=combinations-04 kp=combinations d=1 section=combinations-sec2
? Evaluate $\dbinom{9}{5}$.

**Answer:** 126

**Solution:**
**Step:** Recall the number of combinations (unordered selections) of $r$ objects from $n$ different ones:
$$\binom{n}{r} = {}_nC_r = \frac{n!}{(n-r)!\,r!}.$$
**Step:** This notation means ${}_9C_5$, with $n = 9$ and $r = 5$. By the formula, $\dbinom{9}{5} = \dfrac{9!}{4!\,5!}$.
**Step:** Cancel the $5!$ and write the remaining factors:

$$\frac{9 \cdot 8 \cdot 7 \cdot 6}{4 \cdot 3 \cdot 2 \cdot 1} = \frac{3024}{24}.$$
**Step:** Dividing, $3024 / 24 = 126$. So $\dbinom{9}{5} = 126$.

---

:: id=combinations-05 kp=combinations d=1 section=combinations-sec3
? A technician can pick $2$ test probes from a tray of $6$ different probes. How many different pairs of probes can be picked?

**Answer:** 15

**Solution:**
**Step:** Recall the number of combinations (unordered selections) of $r$ objects from $n$ different ones:
$$\binom{n}{r} = {}_nC_r = \frac{n!}{(n-r)!\,r!}.$$
**Step:** A pair of probes is a group, and picking probe A then B is the same pair as B then A. Order does not matter, so this is a combination with $n = 6$ and $r = 2$.
**Step:** Apply the formula:

$$\binom{6}{2} = \frac{6!}{4!\,2!} = \frac{6 \cdot 5}{2 \cdot 1}.$$
**Step:** That is $30 / 2 = 15$ different pairs.

---

:: id=combinations-06 kp=combinations d=1 section=combinations-sec4
? A manager picks $3$ people from a pool of $11$ engineers to attend a conference. All three attend in the same role. How many different groups can be picked?

**Answer:** 165

**Solution:**
**Step:** Recall the number of combinations (unordered selections) of $r$ objects from $n$ different ones:
$$\binom{n}{r} = {}_nC_r = \frac{n!}{(n-r)!\,r!}.$$
**Step:** The group has no internal order, since attending in the same role means swapping two members gives the same group. So we use a combination with $n = 11$ and $r = 3$.
**Step:** Write $r = 3$ factors on top, counting down from $11$, and $3!$ below:

$$\binom{11}{3} = \frac{11 \cdot 10 \cdot 9}{3 \cdot 2 \cdot 1}.$$
**Step:** The top is $990$ and the bottom is $6$, so there are $990 / 6 = 165$ groups.

---

:: id=combinations-07 kp=combinations d=2 section=combinations-sec4
? A coach picks $6$ starters from a squad of $11$ players. The order of picking does not matter. How many different starting groups are possible?

**Answer:** 462

**Solution:**
**Step:** Recall the number of combinations (unordered selections) of $r$ objects from $n$ different ones:
$$\binom{n}{r} = {}_nC_r = \frac{n!}{(n-r)!\,r!}.$$
**Step:** A starting group is a set of players, so order does not matter: a combination with $n = 11$ and $r = 6$.
**Step:** It is easier to use symmetry. Choosing $6$ starters is the same as choosing the $5$ players to leave out, so $\dbinom{11}{6} = \dbinom{11}{5}$.
**Step:** Compute with five factors:

$$\binom{11}{5} = \frac{11 \cdot 10 \cdot 9 \cdot 8 \cdot 7}{5 \cdot 4 \cdot 3 \cdot 2 \cdot 1} = \frac{55\,440}{120}.$$
**Step:** Dividing, $55\,440 / 120 = 462$ groups.

---

:: id=combinations-08 kp=combinations d=2 section=combinations-sec4
? Ten engineers work in an office, and four of them must be chosen to attend a workshop. How many different groups of four can be chosen?

**Answer:** 210

**Solution:**
**Step:** Recall the number of combinations (unordered selections) of $r$ objects from $n$ different ones:
$$\binom{n}{r} = {}_nC_r = \frac{n!}{(n-r)!\,r!}.$$
**Step:** Everyone attends the same workshop, so there are no roles and no order. We want a combination with $n = 10$ and $r = 4$.
**Step:** Four factors counting down from $10$, divided by $4!$:

$$\binom{10}{4} = \frac{10 \cdot 9 \cdot 8 \cdot 7}{4 \cdot 3 \cdot 2 \cdot 1} = \frac{5040}{24}.$$
**Step:** That gives $5040 / 24 = 210$ groups.

---

:: id=combinations-09 kp=combinations d=2 section=combinations-sec1
? Evaluate ${}_{14}C_3$.

**Answer:** 364

**Solution:**
**Step:** With $n = 14$ and $r = 3$, ${}_{14}C_3 = \dfrac{14!}{11!\,3!}$. The $11!$ cancels most of $14!$.
**Step:** What remains on top is three factors counting down from $14$:

$$\frac{14 \cdot 13 \cdot 12}{3 \cdot 2 \cdot 1}.$$
**Step:** The top is $14 \cdot 13 \cdot 12 = 2184$ and the bottom is $6$, so ${}_{14}C_3 = 2184 / 6 = 364$.

---

:: id=combinations-10 kp=combinations d=2 section=combinations-sec2
? Evaluate $\dbinom{12}{8}$.

**Answer:** 495

**Solution:**
**Step:** Recall the number of combinations and its symmetry:
$$\binom{n}{r} = \frac{n!}{(n-r)!\,r!} = \binom{n}{n-r}.$$
**Step:** Here $n = 12$ and $r = 8$. Since $n - r = 4$ is smaller than $r$, symmetry will shorten the work: $\dbinom{12}{8} = \dbinom{12}{4}$.
**Step:** Four factors counting down from $12$, divided by $4!$:

$$\binom{12}{4} = \frac{12 \cdot 11 \cdot 10 \cdot 9}{4 \cdot 3 \cdot 2 \cdot 1} = \frac{11\,880}{24}.$$
**Step:** Dividing, $11\,880 / 24 = 495$.

---

:: id=combinations-11 kp=combinations d=2 section=combinations-sec4
? A team of $14$ people must send $4$ of them to a trade fair. How many different delegations of $4$ are possible?

**Answer:** 1001

**Solution:**
**Step:** Recall the number of combinations (unordered selections) of $r$ objects from $n$ different ones:
$$\binom{n}{r} = {}_nC_r = \frac{n!}{(n-r)!\,r!}.$$
**Step:** A delegation is a group, so we do not care in which order its members were selected: a combination with $n = 14$ and $r = 4$.
**Step:** Four factors counting down from $14$, over $4!$:

$$\binom{14}{4} = \frac{14 \cdot 13 \cdot 12 \cdot 11}{4 \cdot 3 \cdot 2 \cdot 1}.$$
**Step:** The top is $24\,024$ and the bottom is $24$, so $24\,024 / 24 = 1001$ delegations.

---

:: id=combinations-12 kp=combinations d=3 section=combinations-sec4
? A logger can record any $5$ of its $13$ input channels. Fill in the setup for the number of different sets of $5$ channels.

**Template:** $\dfrac{\blank{13}!}{\blank{8}!\,\blank{5}!}$

**Solution:**
**Step:** A set of channels has no order, so this is a combination with $n = 13$ and $r = 5$. The formula is $\dfrac{n!}{(n-r)!\,r!}$.
**Step:** The numerator is $13!$. The first factorial in the denominator is $(n - r)! = (13 - 5)! = 8!$, and the second is $r! = 5!$.
**Step:** Cancel the $8!$ and expand the rest:

$$\frac{13 \cdot 12 \cdot 11 \cdot 10 \cdot 9}{5 \cdot 4 \cdot 3 \cdot 2 \cdot 1} = \frac{154\,440}{120}.$$
**Step:** Dividing, $154\,440 / 120 = 1287$ sets of channels.

---

:: id=combinations-13 kp=combinations d=3 section=combinations-sec4
? A quality manager selects $6$ units from a batch of $15$ different units for a retest. In how many ways can the $6$ units be selected?

**Answer:** 5005

**Solution:**
**Step:** Recall the number of combinations (unordered selections) of $r$ objects from $n$ different ones:
$$\binom{n}{r} = {}_nC_r = \frac{n!}{(n-r)!\,r!}.$$
**Step:** The units form a set, so order of selection does not matter. This is a combination with $n = 15$ and $r = 6$.
**Step:** Write six factors on top and $6!$ below. Do not expand $15!$:

$$\binom{15}{6} = \frac{15 \cdot 14 \cdot 13 \cdot 12 \cdot 11 \cdot 10}{6 \cdot 5 \cdot 4 \cdot 3 \cdot 2 \cdot 1}.$$
**Step:** Multiply the top in stages: $15 \cdot 14 = 210$, $210 \cdot 13 = 2730$, $2730 \cdot 12 = 32\,760$, $32\,760 \cdot 11 = 360\,360$, and $360\,360 \cdot 10 = 3\,603\,600$. The bottom is $6! = 720$.
**Step:** Dividing, $3\,603\,600 / 720 = 5005$ ways. Order was irrelevant, so no further correction is needed.

---

:: id=combinations-14 kp=combinations d=3 section=combinations-sec4
? A team of $16$ people will pick $4$ of its members to form a safety group. Fill in the setup for the number of different safety groups.

**Template:** $\dbinom{\blank{16}}{\blank{4}}$

**Solution:**
**Step:** Recall the number of combinations (unordered selections) of $r$ objects from $n$ different ones:
$$\binom{n}{r} = {}_nC_r = \frac{n!}{(n-r)!\,r!},$$
where $n$ is the pool size and $r$ is the group size.
**Step:** A safety group is a set with no roles, so order does not matter. We use a combination, written $\dbinom{n}{r}$.
**Step:** The pool is all $16$ people, so $n = 16$. The group has $4$ members, so $r = 4$.
**Step:** Evaluate with four factors on top:

$$\binom{16}{4} = \frac{16 \cdot 15 \cdot 14 \cdot 13}{4 \cdot 3 \cdot 2 \cdot 1} = \frac{43\,680}{24}.$$
**Step:** Dividing, $43\,680 / 24 = 1820$ different groups.

---

:: id=combinations-15 kp=combinations d=3 section=combinations-sec2
? Evaluate $\dbinom{20}{17}$.

**Answer:** 1140

**Solution:**
**Step:** Recall the number of combinations and its symmetry:
$$\binom{n}{r} = \frac{n!}{(n-r)!\,r!} = \binom{n}{n-r}.$$
**Step:** With $n = 20$ and $r = 17$, expanding $17$ factors would be painful. Use symmetry instead: choosing $17$ to take is the same as choosing $3$ to leave out.
**Step:** So $\dbinom{20}{17} = \dbinom{20}{3}$, because $20 - 17 = 3$.
**Step:** Compute with three factors:

$$\binom{20}{3} = \frac{20 \cdot 19 \cdot 18}{3 \cdot 2 \cdot 1} = \frac{6840}{6}.$$
**Step:** Dividing, $6840 / 6 = 1140$. Both forms of the formula agree, so $\dbinom{20}{17} = 1140$.

---

:: id=combinations-16 kp=combinations d=4 section=combinations-sec4
? A company has $30$ employees. A group of $6$ must be chosen to join a pilot programme, with no roles inside the group. How many different groups are possible?

**Answer:** 593775

**Solution:**
**Step:** Recall the number of combinations (unordered selections) of $r$ objects from $n$ different ones:
$$\binom{n}{r} = {}_nC_r = \frac{n!}{(n-r)!\,r!}.$$
**Step:** The group is a set, so order does not matter. It is a combination with $n = 30$ and $r = 6$, and expanding $30!$ is out of the question.
**Step:** Write six factors counting down from $30$ over $6!$:

$$\binom{30}{6} = \frac{30 \cdot 29 \cdot 28 \cdot 27 \cdot 26 \cdot 25}{6 \cdot 5 \cdot 4 \cdot 3 \cdot 2 \cdot 1}.$$
**Step:** Cancel before multiplying. $30 / (6 \cdot 5) = 1$ and $28 / 4 = 7$ and $27 / 3 = 9$ and $26 / 2 = 13$, leaving

$$29 \cdot 7 \cdot 9 \cdot 13 \cdot 25.$$
**Step:** Multiply: $29 \cdot 7 = 203$, $203 \cdot 9 = 1827$, $1827 \cdot 13 = 23\,751$, and $23\,751 \cdot 25 = 593\,775$ groups.
**Step:** Check the size: there are $P(30, 6) = 427\,518\,000$ ordered groups, and dividing by $6! = 720$ gives about $593\,775$.

---

:: id=combinations-17 kp=combinations d=4 section=combinations-sec3
? A kit is built by choosing $3$ of $9$ different resistor types and $2$ of $7$ different capacitor types. Order inside each choice does not matter. How many different kits are possible?

**Answer:** 1764

**Solution:**
**Step:** Recall the number of combinations, and the rule of product for choices made together:
$$\binom{n}{r} = \frac{n!}{(n-r)!\,r!}, \qquad \text{total} = m_1 \times m_2.$$
**Step:** The kit needs a set of resistors *and* a set of capacitors. We count each choice separately, then combine them with the rule of product.
**Step:** The resistors: $\dbinom{9}{3} = \dfrac{9 \cdot 8 \cdot 7}{3 \cdot 2 \cdot 1} = \dfrac{504}{6} = 84$ sets.
**Step:** The capacitors: $\dbinom{7}{2} = \dfrac{7 \cdot 6}{2 \cdot 1} = 21$ sets.
**Step:** Every resistor set can be paired with every capacitor set, so

$$84 \times 21 = 1764.$$
**Step:** There are $1764$ kits. Adding $84 + 21$ would be the wrong rule, because the kit needs both parts.

---

:: id=combinations-18 kp=combinations d=5 section=combinations-sec4
? A lot of $12$ sensors contains $4$ defective ones and $8$ good ones. An inspector picks $3$ sensors from the lot. In how many ways can the $3$ sensors be picked so that exactly $1$ of them is defective?

**Answer:** 112

**Solution:**
**Step:** Recall the number of combinations, and the rule of product for choices made together:
$$\binom{n}{r} = \frac{n!}{(n-r)!\,r!}, \qquad \text{total} = m_1 \times m_2.$$
**Step:** The inspector picks a set of $3$ sensors, so order does not matter. We need the sets with exactly one defective sensor, which means one defective *and* two good ones.
**Step:** Choose the defective sensor from the $4$ defective ones: $\dbinom{4}{1} = 4$ ways.
**Step:** Choose the two good sensors from the $8$ good ones: $\dbinom{8}{2} = \dfrac{8 \cdot 7}{2} = 28$ ways.
**Step:** The two choices are made together, so by the rule of product

$$4 \times 28 = 112.$$
**Step:** There are $112$ such sets. Check: the total number of 3-sensor sets is $\dbinom{12}{3} = 220$, and $112$ is a sensible part of that total.

---

:: id=combinations-19 kp=combinations d=2 section=combinations-sec4
? From a lot of $20$ chips, $3$ are picked for testing. The order of picking does not matter. How many different samples of $3$ are possible?

**Answer:** 1140

**Solution:**
**Step:** Recall the number of combinations (unordered selections) of $r$ objects from $n$ different ones: $\dbinom{n}{r} = \dfrac{n!}{(n-r)!\,r!}$.
**Step:** A sample is a group, so order does not matter: this is $\dbinom{20}{3}$. With a large pool, write only $r = 3$ factors on top.
**Step:** $\dbinom{20}{3} = \dfrac{20 \cdot 19 \cdot 18}{3 \cdot 2 \cdot 1} = \dfrac{6840}{6} = 1140$ samples.

---

:: id=combinations-20 kp=combinations d=3 section=combinations-sec4
? From a shipment of $25$ sensors, $4$ are picked for an accuracy audit. The order of picking does not matter. How many different samples of $4$ are possible?

**Answer:** 12650

**Solution:**
**Step:** Recall the number of combinations (unordered selections) of $r$ objects from $n$ different ones: $\dbinom{n}{r} = \dfrac{n!}{(n-r)!\,r!}$.
**Step:** The audit takes a group of sensors, and swapping the order of picking gives the same group, so this is $\dbinom{25}{4}$.
**Step:** Keep $r = 4$ factors on top and $4!$ below: $\dbinom{25}{4} = \dfrac{25 \cdot 24 \cdot 23 \cdot 22}{4 \cdot 3 \cdot 2 \cdot 1}$.
**Step:** Cancel before multiplying: $\dfrac{24}{4 \cdot 3 \cdot 2 \cdot 1} = 1$, which leaves $25 \cdot 23 \cdot 22 = 575 \cdot 22 = 12\,650$ samples.
