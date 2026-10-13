:: id=multiplication-rule-01 kp=multiplication-rule d=1 section=multiplication-rule-sec1
? A parts cabinet holds $5$ resistor kits, $3$ capacitor kits, $4$ inductor kits and $2$ diode kits. A technician takes exactly one kit. How many choices does the technician have?

**Answer:** 14

**Solution:**
**Step:** Recall the two counting rules. The **rule of sum**: if a task can be done in one of several separate groups of ways, with $m_1, m_2, \dots$ ways in each group, then
$$\text{total} = m_1 + m_2 + \cdots.$$
The **rule of product**: if a task is a sequence of choices with $m_1, m_2, \dots$ options at each stage, then
$$\text{total} = m_1 \times m_2 \times \cdots.$$
**Step:** The technician takes one kit, and it is a resistor kit *or* a capacitor kit *or* an inductor kit *or* a diode kit. The word "or" tells us to use the **rule of sum**.
**Step:** The kits sit in separate groups, so no kit is counted twice. We add the four group sizes:

$$5 + 3 + 4 + 2 = 14.$$
**Step:** The technician has $14$ choices. A quick check: the total is larger than any single group and smaller than a product such as $5 \times 3 \times 4 \times 2$, which would be the wrong rule here.

---

:: id=multiplication-rule-02 kp=multiplication-rule d=1 section=multiplication-rule-sec1
? A server folder holds $6$ calibration files, $4$ log files and $3$ firmware images. An engineer opens exactly one file from the folder. How many choices does the engineer have?

**Answer:** 13

**Solution:**
**Step:** Recall the two counting rules. The **rule of sum**: if a task can be done in one of several separate groups of ways, with $m_1, m_2, \dots$ ways in each group, then
$$\text{total} = m_1 + m_2 + \cdots.$$
The **rule of product**: if a task is a sequence of choices with $m_1, m_2, \dots$ options at each stage, then
$$\text{total} = m_1 \times m_2 \times \cdots.$$
**Step:** Only one file is opened, and it is a calibration file *or* a log file *or* a firmware image. A choice between separate groups calls for the **rule of sum**.
**Step:** Each file belongs to just one group, so we can add the group sizes without double counting:

$$6 + 4 + 3 = 13.$$
**Step:** There are $13$ files to choose from, so the engineer has $13$ choices.

---

:: id=multiplication-rule-03 kp=multiplication-rule d=1 section=multiplication-rule-sec2
? A test panel has $5$ selector knobs, and each knob can be set to $3$ positions. How many different settings of the panel are there?

**Answer:** 243

**Solution:**
**Step:** Recall the two counting rules. The **rule of sum**: if a task can be done in one of several separate groups of ways, with $m_1, m_2, \dots$ ways in each group, then
$$\text{total} = m_1 + m_2 + \cdots.$$
The **rule of product**: if a task is a sequence of choices with $m_1, m_2, \dots$ options at each stage, then
$$\text{total} = m_1 \times m_2 \times \cdots.$$
**Step:** A panel setting fixes knob 1 *and* knob 2 *and* so on up to knob 5. We make a choice for every knob, so we use the **rule of product**.
**Step:** Each knob has $3$ positions, and the choice for one knob does not limit the others. Multiply five factors of $3$:

$$3 \times 3 \times 3 \times 3 \times 3 = 3^5.$$
**Step:** Computing the power, $3^2 = 9$, $3^3 = 27$, $3^4 = 81$, and $3^5 = 243$. There are $243$ settings.

---

:: id=multiplication-rule-04 kp=multiplication-rule d=1 section=multiplication-rule-sec2
? A VS-100 kit is assembled from one of $5$ housings, one of $3$ cable lengths and one of $4$ mounting brackets. How many different kits can be assembled?

**Answer:** 60

**Solution:**
**Step:** Recall the two counting rules. The **rule of sum**: if a task can be done in one of several separate groups of ways, with $m_1, m_2, \dots$ ways in each group, then
$$\text{total} = m_1 + m_2 + \cdots.$$
The **rule of product**: if a task is a sequence of choices with $m_1, m_2, \dots$ options at each stage, then
$$\text{total} = m_1 \times m_2 \times \cdots.$$
**Step:** A kit contains a housing *and* a cable *and* a bracket, so we make three choices and use the **rule of product**.
**Step:** The numbers of options are $5$ housings, $3$ cables and $4$ brackets. Each combination of choices gives a different kit, so we multiply:

$$5 \times 3 \times 4 = 60.$$
**Step:** There are $60$ different kits.

---

:: id=multiplication-rule-05 kp=multiplication-rule d=2 section=multiplication-rule-sec1
? A test engineer picks one script to run from the library. The library has $7$ voltage scripts, $6$ timing scripts, $9$ stress scripts and $8$ thermal scripts. How many scripts can the engineer choose from?

**Answer:** 30

**Solution:**
**Step:** Recall the two counting rules. The **rule of sum**: if a task can be done in one of several separate groups of ways, with $m_1, m_2, \dots$ ways in each group, then
$$\text{total} = m_1 + m_2 + \cdots.$$
The **rule of product**: if a task is a sequence of choices with $m_1, m_2, \dots$ options at each stage, then
$$\text{total} = m_1 \times m_2 \times \cdots.$$
**Step:** Exactly one script is run, and it comes from the voltage *or* timing *or* stress *or* thermal group, so we use the **rule of sum**.
**Step:** A script belongs to a single group, so the groups do not overlap. Adding the four sizes:

$$7 + 6 + 9 + 8 = 30.$$
**Step:** The engineer can choose from $30$ scripts. Notice that we add here because only *one* script is chosen. If a script from each group had to be run, we would multiply instead.

---

:: id=multiplication-rule-06 kp=multiplication-rule d=2 section=multiplication-rule-sec2
? A cipher unit has $6$ wheels. Each wheel can show any of $4$ symbols. How many different wheel settings are there?

**Answer:** 4096

**Solution:**
**Step:** Recall the two counting rules. The **rule of sum**: if a task can be done in one of several separate groups of ways, with $m_1, m_2, \dots$ ways in each group, then
$$\text{total} = m_1 + m_2 + \cdots.$$
The **rule of product**: if a task is a sequence of choices with $m_1, m_2, \dots$ options at each stage, then
$$\text{total} = m_1 \times m_2 \times \cdots.$$
**Step:** A setting says which symbol each of the $6$ wheels shows. We choose for wheel 1 *and* wheel 2 *and* so on, so this is a **rule of product** problem with six slots.
**Step:** Each slot has $4$ options and the slots are independent, so

$$4 \times 4 \times 4 \times 4 \times 4 \times 4 = 4^6.$$
**Step:** Now evaluate the power: $4^3 = 64$, and $64 \times 64 = 4096$. There are $4096$ settings.

---

:: id=multiplication-rule-07 kp=multiplication-rule d=2 section=multiplication-rule-sec2
? An asset tag is made of $3$ capital letters from A–Z followed by $2$ digits from $0$–$9$.

Fill in the number of options for each slot.

**Template:** $\blank{26} \times \blank{26} \times \blank{26} \times \blank{10} \times \blank{10}$

**Solution:**
**Step:** Recall the rule of product: if a task is a sequence of choices (slots) with $m_1, m_2, \dots$ options at each stage, then
$$\text{total} = m_1 \times m_2 \times \cdots.$$
**Step:** Draw one slot for each character of the tag: three letter slots, then two digit slots. We write in each slot how many options it has.
**Step:** A letter slot allows any capital letter A–Z, so it has $26$ options. A digit slot allows $0$ through $9$, so it has $10$ options.
**Step:** Because the slots are filled independently, the rule of product multiplies them:

$$26 \times 26 \times 26 \times 10 \times 10 = 17\,576 \times 100 = 1\,757\,600 \text{ tags.}$$

---

:: id=multiplication-rule-08 kp=multiplication-rule d=2 section=multiplication-rule-sec2
? A sensor order has $8$ housing colours, $2$ sizes and $6$ firmware versions. A customer picks one of each. In how many different ways can the customer order?

**Answer:** 96

**Solution:**
**Step:** Recall the rule of product: if a task is a sequence of choices with $m_1, m_2, \dots$ options at each stage, then
$$\text{total} = m_1 \times m_2 \times \cdots.$$
**Step:** The customer chooses a colour *and* a size *and* a firmware version. Choices that are all made, one after another, are counted with the **rule of product**.
**Step:** The counts are $8$, $2$ and $6$. Each colour can pair with every size and every firmware version, so we multiply:

$$8 \times 2 \times 6 = 96.$$
**Step:** There are $96$ different orders.

---

:: id=multiplication-rule-09 kp=multiplication-rule d=2 section=multiplication-rule-sec2
? An oscilloscope setup needs $2$ gain settings, $3$ filter modes, $5$ sample rates, $4$ trigger levels and $2$ output formats, one of each. How many different setups are there?

**Answer:** 240

**Solution:**
**Step:** Recall the rule of product: if a task is a sequence of choices with $m_1, m_2, \dots$ options at each stage, then
$$\text{total} = m_1 \times m_2 \times \cdots.$$
**Step:** A setup picks a gain *and* a filter *and* a sample rate *and* a trigger level *and* an output format: five choices, so the **rule of product** applies.
**Step:** The numbers of options are $2$, $3$, $5$, $4$ and $2$. Multiply them in a convenient order, first $2 \times 3 = 6$, then $6 \times 5 = 30$:

$$2 \times 3 \times 5 \times 4 \times 2 = 30 \times 4 \times 2.$$
**Step:** Finish: $30 \times 4 = 120$, and $120 \times 2 = 240$. There are $240$ setups.

---

:: id=multiplication-rule-10 kp=multiplication-rule d=3 section=multiplication-rule-sec3
? A pairing code has $4$ characters. Each character is either a capital letter from A–F or a digit from $0$–$9$. How many pairing codes are possible?

**Answer:** 65536

**Solution:**
**Step:** Recall the rule of product: if a task is a sequence of choices (slots) with $m_1, m_2, \dots$ options at each stage, then
$$\text{total} = m_1 \times m_2 \times \cdots.$$
When a slot allows "this *or* that", its option count comes from the rule of sum, $m = m_a + m_b$.
**Step:** There are four slots, so the answer is a product with one factor per slot. First we need the number of options in a single slot.
**Step:** A slot holds a letter *or* a digit. There are $6$ letters (A–F) and $10$ digits, and the groups do not overlap, so the **rule of sum** gives $6 + 10 = 16$ options per slot.
**Step:** The slots are filled independently, so the **rule of product** gives

$$16 \times 16 \times 16 \times 16 = 16^4.$$
**Step:** Compute: $16^2 = 256$, and $256 \times 256 = 65\,536$. Check the size: each slot has fewer than $20$ options, so the answer must be less than $20^4 = 160\,000$, which it is.

---

:: id=multiplication-rule-11 kp=multiplication-rule d=3 section=multiplication-rule-sec2
? A serial number is $2$ capital letters from A–H followed by $4$ digits from $0$–$9$.

Fill in the number of options for each slot.

**Template:** $\blank{8} \times \blank{8} \times \blank{10} \times \blank{10} \times \blank{10} \times \blank{10}$

**Solution:**
**Step:** Recall the rule of product: if a task is a sequence of choices (slots) with $m_1, m_2, \dots$ options at each stage, then
$$\text{total} = m_1 \times m_2 \times \cdots.$$
**Step:** The serial number has six slots in a fixed order, so we write the number of options for each slot and multiply (rule of product).
**Step:** A letter slot uses A–H, which is $8$ letters. So each of the first two slots has $8$ options.
**Step:** A digit slot uses $0$–$9$, which is $10$ digits. So each of the last four slots has $10$ options.
**Step:** The total is

$$8 \times 8 \times 10 \times 10 \times 10 \times 10 = 64 \times 10\,000 = 640\,000 \text{ serial numbers.}$$

---

:: id=multiplication-rule-12 kp=multiplication-rule d=3 section=multiplication-rule-sec3
? A device password has $5$ characters. Each character is a lowercase letter from a–z or a digit from $0$–$9$. How many passwords are possible?

**Answer:** 60466176

**Solution:**
**Step:** Recall the rule of product, and the rule of sum for a slot that allows "this *or* that":
$$\text{total} = m_1 \times m_2 \times \cdots, \qquad m_{\text{slot}} = m_a + m_b.$$
**Step:** There are five slots, so we need a product of five factors. Each slot allows a letter *or* a digit.
**Step:** Use the rule of sum inside a slot: $26$ lowercase letters and $10$ digits give $26 + 10 = 36$ options per slot.
**Step:** The five slots are independent, so by the rule of product

$$36^5 = 36 \times 36 \times 36 \times 36 \times 36.$$
**Step:** Compute in stages: $36^2 = 1296$, $36^3 = 46\,656$, $36^4 = 1\,679\,616$, and $36^5 = 60\,466\,176$. A password space this large is why the length matters: each extra character multiplies the count by $36$.

---

:: id=multiplication-rule-13 kp=multiplication-rule d=3 section=multiplication-rule-sec2
? A VS-100 needs one power source, one case design and one strap. The power source is either a battery ($4$ types) or a mains adapter ($3$ types). There are $5$ case designs and $2$ strap styles. How many different configurations are there?

**Answer:** 70

**Solution:**
**Step:** Recall the rule of product: if a task is a sequence of choices with $m_1, m_2, \dots$ options at each stage, then
$$\text{total} = m_1 \times m_2 \times \cdots.$$
**Step:** The configuration includes a power source *and* a case *and* a strap, so the overall rule is the rule of product with three factors.
**Step:** The power-source factor is itself an "or": a battery *or* a mains adapter. By the rule of sum it has $4 + 3 = 7$ options.
**Step:** The other two factors are $5$ cases and $2$ straps. Multiplying the three factors:

$$7 \times 5 \times 2 = 70.$$
**Step:** There are $70$ configurations. (A common slip is to add all four numbers $4 + 3 + 5 + 2$; but a configuration needs a choice from *each* part.)

---

:: id=multiplication-rule-14 kp=multiplication-rule d=3 section=multiplication-rule-sec2
? A bench instrument has $3$ dials with $6$ positions each, $4$ toggle switches with $2$ settings each and one $10$-position selector. How many different panel settings are there?

**Answer:** 34560

**Solution:**
**Step:** Recall the rule of product: if a task is a sequence of choices with $m_1, m_2, \dots$ options at each stage, then
$$\text{total} = m_1 \times m_2 \times \cdots.$$
**Step:** A panel setting fixes every control, so we multiply the number of options of each control: the rule of product with eight controls.
**Step:** The three dials contribute $6^3 = 216$. The four toggle switches contribute $2^4 = 16$. The selector contributes $10$.
**Step:** Multiply the three parts:

$$216 \times 16 \times 10.$$
**Step:** First $216 \times 16 = 3456$, and then times $10$ gives $34\,560$. There are $34\,560$ panel settings.

---

:: id=multiplication-rule-15 kp=multiplication-rule d=4 section=multiplication-rule-sec3
? A 6-character licence key starts with $2$ capital letters from A–Z. Each of the remaining $4$ characters is either a capital letter from A–F or a digit from $0$–$9$.

Fill in the number of options for each slot.

**Template:** $\blank{26} \times \blank{26} \times \blank{16} \times \blank{16} \times \blank{16} \times \blank{16}$

**Solution:**
**Step:** Recall the rule of product, and the rule of sum for a slot that allows "this *or* that":
$$\text{total} = m_1 \times m_2 \times \cdots, \qquad m_{\text{slot}} = m_a + m_b.$$
**Step:** The key has six slots in order, so we find the options per slot and multiply. The first two slots are plain letter slots, and the last four are mixed slots.
**Step:** A first-type slot allows any of the $26$ capital letters, so it has $26$ options.
**Step:** A mixed slot allows a letter A–F *or* a digit $0$–$9$. By the rule of sum that is $6 + 10 = 16$ options.
**Step:** By the rule of product:

$$26 \times 26 \times 16 \times 16 \times 16 \times 16 = 676 \times 65\,536 = 44\,302\,336.$$
**Step:** Check by size: $676$ is about $700$ and $65\,536$ is about $65\,000$, giving roughly $45$ million, which matches.

---

:: id=multiplication-rule-16 kp=multiplication-rule d=4 section=multiplication-rule-sec2
? A VS-100 is configured with a housing, a cable, a mount and a firmware version. The housing is either a standard type ($3$ finishes) or a rugged type ($4$ finishes). The cable is either shielded ($4$ lengths) or unshielded ($3$ lengths). There are $5$ mounts and $2$ firmware versions. How many different configurations are there?

**Answer:** 490

**Solution:**
**Step:** Recall the rule of product, and the rule of sum for a part that allows "this *or* that":
$$\text{total} = m_1 \times m_2 \times \cdots, \qquad m_{\text{part}} = m_a + m_b.$$
**Step:** There are four parts, each needing a choice, so the final step is the rule of product. First we count the options for the parts that contain an "or".
**Step:** Housing: standard *or* rugged, so $3 + 4 = 7$ options.
**Step:** Cable: shielded *or* unshielded, so $4 + 3 = 7$ options.
**Step:** The mount has $5$ options and the firmware has $2$. Multiplying the four parts:

$$7 \times 7 \times 5 \times 2 = 49 \times 10 = 490.$$
**Step:** There are $490$ configurations. Notice the pattern: sums happen inside a part, and the product joins the parts.

---

:: id=multiplication-rule-17 kp=multiplication-rule d=4 section=multiplication-rule-sec3
? A 5-character password must begin with a capital letter from A–Z. Each of the other $4$ characters is a lowercase letter from a–z or a digit from $0$–$9$. How many passwords are possible?

**Answer:** 43670016

**Solution:**
**Step:** Recall the rule of product: if a task is a sequence of choices (slots) with $m_1, m_2, \dots$ options at each stage, then
$$\text{total} = m_1 \times m_2 \times \cdots.$$
**Step:** There are five slots, but they are not all alike, so we count the options in the first slot separately from the other four.
**Step:** The first slot must be a capital letter: $26$ options.
**Step:** Each of the other four slots is a letter *or* a digit, which by the rule of sum is $26 + 10 = 36$ options per slot.
**Step:** Multiply the slots with the rule of product:

$$26 \times 36 \times 36 \times 36 \times 36 = 26 \times 36^4.$$
**Step:** Since $36^4 = 1\,679\,616$, the answer is $26 \times 1\,679\,616 = 43\,670\,016$. Check: the answer must be less than $36^5 = 60\,466\,176$, because the first slot has only $26$ options instead of $36$, and it is.

---

:: id=multiplication-rule-18 kp=multiplication-rule d=5 section=multiplication-rule-sec2
? A 7-character access code has $2$ capital letters from A–Z in the first two slots, $2$ digits from $0$–$9$ in the next two slots, and then $3$ slots that are each a capital letter A–Z or a digit from $0$–$9$.

Fill in the number of options for each slot.

**Template:** $\blank{26} \times \blank{26} \times \blank{10} \times \blank{10} \times \blank{36} \times \blank{36} \times \blank{36}$

**Solution:**
**Step:** Recall the rule of product: if a task is a sequence of choices (slots) with $m_1, m_2, \dots$ options at each stage, then
$$\text{total} = m_1 \times m_2 \times \cdots.$$
**Step:** The code has three kinds of slot. We find the number of options for each kind, then multiply across all seven slots.
**Step:** The first two slots are letters only: $26$ options each.
**Step:** The next two slots are digits only: $10$ options each.
**Step:** The last three slots accept a letter *or* a digit. The rule of sum gives $26 + 10 = 36$ options per slot.
**Step:** By the rule of product, the number of codes is

$$26 \times 26 \times 10 \times 10 \times 36 \times 36 \times 36 = 676 \times 100 \times 46\,656.$$
**Step:** Since $676 \times 100 = 67\,600$, the total is $67\,600 \times 46\,656 = 3\,153\,945\,600$. Check: the answer is about $6.8 \times 10^4 \times 4.7 \times 10^4 \approx 3.2 \times 10^9$, which agrees.

---

:: id=multiplication-rule-19 kp=multiplication-rule d=2 section=multiplication-rule-sec1
? A lab lends out instruments. It has $7$ multimeters, $5$ oscilloscopes and $9$ power supplies available. A student borrows exactly one instrument. How many choices does the student have?

**Answer:** 21

**Solution:**
**Step:** Recall the two counting rules. The **rule of sum**: if a task can be done in one of several separate groups of ways, with $m_1, m_2, \dots$ ways in each group, then
$$\text{total} = m_1 + m_2 + \cdots.$$
The **rule of product**: if a task is a sequence of choices with $m_1, m_2, \dots$ options at each stage, then
$$\text{total} = m_1 \times m_2 \times \cdots.$$
**Step:** The student takes one instrument, which is a multimeter *or* an oscilloscope *or* a power supply. A single choice from separate groups calls for the **rule of sum**.
**Step:** No instrument is in two groups, so add the group sizes: $7 + 5 + 9 = 21$ choices.

---

:: id=multiplication-rule-20 kp=multiplication-rule d=4 section=multiplication-rule-sec3
? A part number has $6$ characters. Each of the first $3$ is a capital letter from A–Z. Each of the last $3$ is a digit from $0$–$9$ or a letter from A–F. How many part numbers are possible?

**Answer:** 71991296

**Solution:**
**Step:** Recall the rule of product: if a task is a sequence of choices (slots) with $m_1, m_2, \dots$ options at each stage, then
$$\text{total} = m_1 \times m_2 \times \cdots,$$
and the rule of sum for a slot that can be filled from one group *or* another.
**Step:** The six slots are of two kinds, so count the options in each kind separately.
**Step:** Each of the first three slots is a capital letter: $26$ options each.
**Step:** Each of the last three slots is a digit *or* a letter A–F. By the rule of sum that is $10 + 6 = 16$ options per slot.
**Step:** Multiply all six slots: $26^3 \times 16^3 = 17\,576 \times 4096 = 71\,991\,296$. Check: $17\,576$ is about $1.8 \times 10^4$ and $4096$ about $4.1 \times 10^3$, giving roughly $7.4 \times 10^7$, close to the answer.
