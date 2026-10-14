---
topic: collecting-data
title: Populations, Samples and Bias
order: 10
kps:
  - key: populations-and-samples
    title: Populations, samples and bias
---

# Lesson: full
:: id=collecting-data-lesson minutes=12 title="Populations, samples and bias"

## Why engineers need data
:: role=tutorial kp=populations-and-samples

Engineers solve problems with a repeated cycle: describe the problem, find the factors that matter, propose a model, **collect data** to test it, refine the model, and then confirm the fix works. Statistics is the part of that cycle that deals with data.

Data are needed because of **variability**. Make 50 VS-100 temperature sensors on the same line, from the same materials, and their readings in the same oven will still differ a little. Statistics gives us ways to describe that variation and to draw conclusions in spite of it.

The first question is always: *whose* data? The **population** is the whole collection of items or people we want to learn about, such as every VS-100 sensor the plant made this year, or every wafer cut from one ingot.

Collecting information on **every** member of the population is called a **census**.

---

:: role=check kp=populations-and-samples id=populations-and-samples-lesson-check-0
? A team wants to learn how long the lithium cells made on **Line 3 this week** last before failing. Which is the **population**?

1. The 25 cells they test in the lab.
2. The average lifetime of the 25 cells they test.
3. Every cell made on Line 3 this week.
4. Every cell the company has ever made.
5. The lab's list of lifetime measurements.

**Correct:** 3

**Solution:**
**Step:** Recall that the population is every unit we want to learn about, and a sample is a subset of it. The population is the whole collection we want to learn about, here every cell made on Line 3 this week. The 25 tested cells are only a subset of it, and a lifetime average or a list of measurements describes cells rather than being the cells. Cells from other lines or other years are outside the question.

---

## Census or sample survey?
:: role=tutorial kp=populations-and-samples

A census sounds ideal, and it has real strengths:

- it covers every member, so nothing is missed;
- its answers are exact for that population;
- it can't suffer from sampling bias.

But populations are usually large, so a census is often impractical: it is **expensive**, it is **slow**, and it can be hard to be sure every member was really reached.

So engineers usually run a **sample survey**: they collect information from a **sample**, a subset of the population. A sample is

- cheaper and faster;
- easier to get complete data for;
- the only option when the test **destroys** the item. To learn how long a battery lasts you must run it flat, so testing every battery would leave none to sell.

The price is uncertainty. Two samples from the same population will give slightly different answers (**sampling variation**), and a **biased** sample won't represent the population at all.

One rule before anything else: a sample must come **from the population**. Every member of a sample of "VS-100 sensors" must be a VS-100 sensor.

---

## Example: which groups are samples?
:: role=example kp=populations-and-samples id=populations-and-samples-sec1

The population is **every VS-100 sensor made at the plant this year**. Which of these are samples from that population?

I. The 40 VS-100 sensors made on the night shift on 3 March.

II. A random selection of 15 VS-100 sensors that passed final inspection.

III. A random selection of 25 boxes from the plant's shipping dock.

**What makes a sample.** A sample is a subset of the population, so the test for each group is simple: is *every* member of the group a VS-100 sensor made this year?

**Group I.** Sensors from one night shift this year are VS-100 sensors made this year. It's a narrow slice, but it's still a subset, so I **is** a sample. (Whether it is a *good* sample is a different question, about bias, which comes later.)

**Group II.** Sensors that passed inspection are still VS-100 sensors from this year, so II **is** a sample too.

**Group III.** The shipping dock holds boxes of every product the plant ships, not only VS-100 sensors. Some members of this group are outside the population, so III is **not** a sample of it.

So the samples are **I and II only**.

---

:: role=check kp=populations-and-samples id=populations-and-samples-lesson-check-1
? The population is **every silicon wafer produced by Fab 2 this month**. Which of these are samples from that population?

I. The 12 wafers Fab 2 produced on the first Monday of the month.

II. A random selection of 20 wafers stored in the company's warehouse, which holds wafers from every fab.

III. A random selection of 8 Fab 2 wafers from this month that had a surface defect.

1. I only
2. I and III only
3. II and III only
4. I, II and III
5. III only

**Correct:** 2

**Solution:**
**Step:** Recall that the population is every unit we want to learn about, and a sample is a subset of it. A sample has to be a subset of the population, so check whether every member of each group is a Fab 2 wafer from this month.
**Step:** I and III are both made of Fab 2 wafers from this month, so both are samples, even though each is a narrow slice. II can include wafers from other fabs, so it is not a sample of this population. The answer is "I and III only".

---

:: role=check kp=populations-and-samples id=populations-and-samples-lesson-check-1b
? The population is **every bridge inspector employed by the state transport agency**. Which of these are samples from that population?

I. A random selection of 10 people attending the agency's open day.

II. All of the agency's inspectors based in the northern district.

III. A random selection of 6 agency inspectors with more than 10 years of service.

1. I only
2. II only
3. I and II only
4. II and III only
5. I, II and III

**Correct:** 4

**Solution:**
**Step:** Recall that the population is every unit we want to learn about, and a sample is a subset of it. Every member of a sample must belong to the population, so ask whether each group contains only agency bridge inspectors.
**Step:** II and III contain only agency inspectors, so both are samples. People at an open day include visitors and other staff, so I is not. The answer is "II and III only".

---

## Example: an advantage of a census
:: role=example kp=populations-and-samples id=populations-and-samples-sec2

A quality team wants to learn about the **48 pressure valves** installed in one pipeline. Which is an advantage of a census over a sample survey here?

**Recall the difference.** A census collects information from *every* member of the population. A sample survey collects it from a subset and uses that subset to make inferences about the whole population.

**Apply it.** A census of the pipeline means inspecting all 48 valves. A sample survey would inspect, say, 10 of them and estimate what the other 38 are like.

**The advantage.** Because the census looks at every valve, its information is **complete**: nothing has to be estimated, and there is no chance that the valves we happened to pick are unusual. That is the advantage.

**What isn't an advantage.** A census is *not* quicker or cheaper. Those are the strengths of a sample. With only 48 valves, though, the extra cost is small, so a census is a sensible choice here.

---

:: role=check kp=populations-and-samples id=populations-and-samples-lesson-check-2
? An engineer wants to study the **tensile strength of every steel bolt** in a shipment of 20,000. Which is an advantage of a sample survey over a census here?

1. The sample survey gives complete information about every bolt.
2. The sample survey uses up far fewer bolts, since a strength test breaks the bolt.
3. The sample survey cannot be biased.
4. The sample survey measures every bolt in the shipment.
5. The sample survey has no sampling variation.

**Correct:** 2

**Solution:**
**Step:** Recall that a census measures every member of the population, a sample survey measures a subset, and a census is impossible when the measurement destroys the unit. A tensile strength test pulls a bolt until it breaks. A census would destroy all 20,000 bolts, so a sample is the only practical choice: it uses up only the bolts in the sample. The other options describe a census (complete, every bolt) or are false (a sample can be biased and does vary).

---

:: role=check kp=populations-and-samples id=populations-and-samples-lesson-check-2b
? A plant wants to know the **firmware version on each of its 30 robot arms**. Which is an advantage of a census over a sample survey?

1. The census is cheaper than checking a few arms.
2. The census finishes sooner than a sample survey.
3. The census gives the version of every arm, with nothing left to estimate.
4. The census involves checking only a subset of the arms.
5. The census is the only option when checking destroys the item.

**Correct:** 3

**Solution:**
**Step:** Recall that a census measures every member of the population, a sample survey measures a subset. A census checks all 30 arms, so the result is complete and exact: we know every arm's version. It is not cheaper or quicker than checking a few, and checking firmware doesn't destroy an arm, so the advantage is completeness.

---

## Sampling units, frames and bias
:: role=tutorial kp=populations-and-samples

A few words name the parts of a sample.

- A **sampling unit** is one individual member of the population: one sensor, one wafer, one inspector.
- The **sampling frame** is the list of all sampling units that the sample is drawn from: a production log listing every sensor's serial number, say.

**Bias** is any way in which the sample fails to represent the population. A sample of sensors taken only from the night shift is biased if the night shift runs differently from the day shift.

A sample with no bias is **representative**. The standard way to avoid bias is **simple random sampling**: pick units at random from the sampling frame, so that **every unit has the same chance** of being chosen. A random pick from the full production log is representative; "the first 20 sensors off the line on Monday" is not.

To spot a source of bias, compare a feature that *all* the sampling units share with the population. If every unit in the sample has the feature but not every member of the population does, the feature is a source of bias. A feature that every member of the population has (every sensor in the sample is a sensor) is not.

---

## Example: sources of bias
:: role=example kp=populations-and-samples id=populations-and-samples-sec3

We want to study **all customers who bought a VS-100 sensor last year**. We contact 25 customers who **called the support line** and who **are in the automotive industry**. Which of these are sources of bias?

I. All the sampling units called the support line.

II. All the sampling units are in the automotive industry.

III. All the sampling units bought a VS-100 sensor last year.

**The test.** A feature is a source of bias when every unit in the sample has it but the population as a whole doesn't.

**Statement I.** Customers who called support probably had a problem. Many buyers never call, so the sample over-represents unhappy customers. I **is** a source of bias.

**Statement II.** VS-100 buyers come from many industries, not just automotive. Restricting to one industry misrepresents the rest, so II **is** a source of bias.

**Statement III.** Buying a VS-100 last year is exactly what defines the population. Every member of the population shares it, so it can't make the sample unrepresentative. III is **not** a source of bias.

The sources of bias are **I and II only**.

---

:: role=check kp=populations-and-samples id=populations-and-samples-lesson-check-3
? We want to study **all welds made in a shipyard this quarter**. We inspect 15 welds, all made **by one welder** on **the morning shift**. Which of these are sources of bias?

I. All the sampling units were made by one welder.

II. All the sampling units were made on the morning shift.

III. All the sampling units are welds made in the shipyard this quarter.

1. I only
2. I and II only
3. II and III only
4. I, II and III
5. III only

**Correct:** 2

**Solution:**
**Step:** Recall the test for a source of bias: a feature shared by every sampled unit is a source of bias when the population as a whole does not share it. A feature is a source of bias when every unit in the sample has it but the population doesn't. The shipyard has many welders and several shifts, so I and II are sources of bias. Every weld in the population was made in the shipyard this quarter, so III is not. The answer is "I and II only".

---

:: role=check kp=populations-and-samples id=populations-and-samples-lesson-check-3b
? We want to study **all lithium cells in a warehouse**. We test 10 cells, all **from one supplier** and all **stored near the loading door**. Which of these are sources of bias?

I. All the sampling units are lithium cells in the warehouse.

II. All the sampling units come from one supplier.

III. All the sampling units were stored near the loading door.

1. I only
2. II only
3. II and III only
4. I and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall the test for a source of bias: a feature shared by every sampled unit is a source of bias when the population as a whole does not share it. Compare each shared feature with the population. Not every cell comes from that supplier, and not every cell sits near the door (where temperature swings could age them faster), so II and III are sources of bias. Every cell in the population is a lithium cell in the warehouse, so I is not. The answer is "II and III only".

---

## Example: representative or biased?
:: role=example kp=populations-and-samples id=populations-and-samples-sec4

We want to study **all printed circuit boards (PCBs) a factory made this week**. Which of these samples would be representative?

I. 10 boards that customers returned as faulty.

II. 15 boards taken from the top of the last crate packed on Friday.

III. 20 boards whose serial numbers were picked at random from the week's production log.

**The test.** A sample is representative when it isn't biased, that is, when nothing about how it was chosen makes some boards more likely to be picked than others.

**Sample I.** Returned boards are the faulty ones. Most boards made this week work, so this sample badly over-represents faults. It is **biased**.

**Sample II.** Boards from the last crate on Friday all come from the end of the week, when the line may be running differently (tired staff, a worn tool). Being "easy to reach" is not random. It is **biased**.

**Sample III.** The production log lists every board made this week, so it is a full sampling frame, and a random pick from it gives every board the same chance. That is a simple random sample, so it is **representative**.

The representative sample is **III only**.

---

:: role=check kp=populations-and-samples id=populations-and-samples-lesson-check-4
? We want to study **all employees at an engineering firm**. Which of these samples would be biased?

I. 12 employees picked at random from the payroll list.

II. 9 employees who were in the office after 8 p.m. on Friday.

III. 14 employees who belong to the firm's cycling club.

1. I only
2. II only
3. II and III only
4. I and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall that a sample is representative when every unit in the population had the same chance of being chosen (a random pick from a full sampling frame). The payroll list is a full sampling frame, so a random pick from it gives every employee the same chance: I is representative. People working late on a Friday, and members of a cycling club, are special groups that don't represent all employees, so II and III are biased. The answer is "II and III only".

---

:: role=check kp=populations-and-samples id=populations-and-samples-lesson-check-4b
? We want to study **all water meters installed in a city**. Which of these samples would be representative?

I. 30 meters chosen at random from the utility's register of every installed meter.

II. 25 meters that residents reported as faulty.

III. 20 meters on the street next to the utility's office.

1. I only
2. II only
3. III only
4. I and III only
5. I, II and III

**Correct:** 1

**Solution:**
**Step:** Recall that a sample is representative when every unit in the population had the same chance of being chosen (a random pick from a full sampling frame). Only I gives every meter the same chance, because it picks at random from a register of every installed meter. Reported meters (II) over-represent faults, and meters on one street (III) share that street's age and water pressure, so both are biased. The answer is "I only".

---
# Lesson: recap
:: id=collecting-data-recap minutes=4 title="Populations, samples and bias: recap"

## Populations, samples and bias
:: role=tutorial kp=populations-and-samples

The **population** is everything we want to learn about. A **census** measures all of it: complete, but slow and costly. A **sample** is a subset: cheap and fast, and the only option when testing destroys the item. Every member of a sample must belong to the population.

A shared feature is a source of **bias** when every sampled unit has it but the population doesn't. A **simple random sample** from a full **sampling frame** gives every unit the same chance, so it is **representative**.

---

## Example: populations, samples and bias
:: role=example kp=populations-and-samples

Population: every pump a factory shipped this year. A sample of 20 pumps, all **returned under warranty**, is biased: returned pumps are the faulty ones, and most pumps are not returned. A random pick of 20 serial numbers from the year's shipping log is representative.

---
