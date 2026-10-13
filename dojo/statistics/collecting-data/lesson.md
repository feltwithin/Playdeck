---
topic: collecting-data
title: Collecting Engineering Data
order: 10
kps:
  - key: populations-and-samples
    title: Populations, samples and bias
  - key: study-types
    title: Retrospective, observational and designed studies
    prerequisites: [populations-and-samples]
  - key: factorial-designs
    title: Designing experiments and factorial runs
    prerequisites: [study-types]
  - key: mechanistic-vs-empirical-models
    title: Mechanistic and empirical models
---

# Lesson: full
:: id=collecting-data-lesson minutes=45 title="Collecting engineering data"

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

## Three ways to collect engineering data
:: role=tutorial kp=study-types

Once we know the population, we choose how the data will be produced. Engineers use three kinds of study.

- A **retrospective study** uses **historical data**: records already collected over some past period, such as a year of the plant's process logs. It is cheap, but the records were kept for other reasons, so important variables may be missing, poorly recorded, or never varied enough to show an effect.
- An **observational study** watches the process **as it runs**, recording the variables we care about over a period, **without changing** anything.
- A **designed experiment** makes **deliberate changes** to the variables we control and records what happens to the outcome.

The first two produce **observational data**: variables measured as they naturally occur. A designed experiment produces **experimental data**: the researcher imposes a change, called a **treatment** or **intervention**, and then measures the result.

The key question is always: **did the researcher impose a change, or only record what was already happening?**

---

:: role=check kp=study-types id=study-types-lesson-check-0
? A team analyses the process logs a plant recorded over the last two years, collected for other purposes, to see how humidity relates to scrap rate. Which kind of study is this?

1. A designed experiment, because humidity is a variable.
2. An observational study, because new data are recorded as the process runs.
3. A retrospective study, because it uses historical data that already exist.
4. A designed experiment, because scrap rate is measured.
5. An observational study, because nothing was changed.

**Correct:** 3

**Solution:**
**Step:** Recall that a retrospective study uses data already collected before the study began, while a prospective study collects new data going forward. The data were gathered in the past, for other reasons, and the team is only analysing the old records, which is the mark of a retrospective study. An observational study would record **new** data going forward, and a designed experiment would deliberately set the humidity. Option 5 gives a true fact about the study but not the best classification.

---

## Experimental data and treatments
:: role=tutorial kp=study-types

In an experiment, look for the condition that the researcher deliberately **assigns**.

Suppose a plant randomly assigns half of its VS-100 sensors to a new calibration routine and the rest to the old routine, then records each sensor's reading error. The data are experimental: the plant didn't just watch existing sensors, it assigned a calibration routine to each one.

- The **treatment** is the condition that was assigned: which calibration routine a sensor got.
- The **reading error** is not the treatment. It is the **outcome**, measured in response to the treatment.

**Watch out!** Recording a result doesn't make a study observational. Every study records results. What makes data experimental is that a treatment was assigned *before* the result was recorded.

---

## Example: data produced by a treatment
:: role=example kp=study-types id=study-types-sec1

A process engineer randomly assigns some injection-moulding machines to a **new cooling time** and the rest to the **usual cooling time**, then records the number of warped parts from each machine. Which statements are true?

I. The data are experimental, because a treatment was imposed on the machines.

II. The cooling time is the treatment that was deliberately assigned.

III. The numbers of warped parts were produced without any imposed change.

**The test.** Data are experimental when the researcher deliberately imposes a change (a treatment) and then measures the effect.

**Statement I.** The engineer chose which machines got which cooling time, so a treatment was imposed. I is **true**.

**Statement II.** The thing the engineer changed and assigned is the cooling time, so that is the treatment. I is about the study, II names the treatment, and II is **true**.

**Statement III.** The warped-part counts came *after* the assigned cooling times, so they were produced under an imposed change. III is **false**. The counts are the outcome, not something observed untouched.

The true statements are **I and II only**.

---

:: role=check kp=study-types id=study-types-lesson-check-1
? A lab randomly assigns some concrete cylinders to cure under a **plastic cover** and the rest to cure **uncovered**, then records each cylinder's crushing strength. Which statements are true?

I. The data are experimental, because a treatment was imposed on the cylinders.

II. The crushing strength is the treatment that was assigned.

III. The covering method is the treatment that was assigned.

1. I only
2. I and II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall that in an experiment the researcher deliberately assigns a treatment and then measures the effect; in an observational study nothing is assigned. The lab assigned each cylinder a curing method, so a treatment was imposed and the data are experimental: I is true. The covering method is what was assigned, so III is true. Crushing strength is the outcome measured afterwards, not the treatment, so II is false. The answer is "I and III only".

---

:: role=check kp=study-types id=study-types-lesson-check-1b
? In which study are the data **experimental**, because a treatment was deliberately applied?

1. An engineer records the outdoor temperature and the power use of an office building each day for a month.
2. A technician reads the maintenance logs of 40 pumps to see how often each failed last year.
3. A researcher randomly assigns some road test sections to a new asphalt mix and the rest to the standard mix, then measures cracking after a winter.
4. An inspector records the age and corrosion depth of bridge girders as she finds them.
5. A survey asks drivers how many kilometres they drove last week.

**Correct:** 3

**Solution:**
**Step:** Recall that in an experiment the researcher deliberately assigns a treatment and then measures the effect. Look for the study where the researcher assigns a condition. Only option 3 does: each road section gets an asphalt mix chosen by the researcher, and cracking is measured afterwards. The other studies only record conditions, records or answers that already exist.

---

## Observational data
:: role=tutorial kp=study-types

In an observational study, nobody assigns a treatment. The researcher measures variables as they already are.

Suppose a maintenance team records how many hours each of its compressors has run and how much oil each one leaks, without changing how any compressor is used. The data are observational, and the variables observed as they naturally occur are the running hours and the oil leakage.

A quick check:

- If the study only **records** existing habits, conditions, records or measurements, the data are **observational**.
- If the study **assigns** a new condition and then measures what happens, the data are **experimental**.

Observational data can show that two variables move together, but without an assigned treatment we must be careful about claiming that one **causes** the other. Older compressors might leak more, but they might also have a different seal design.

---

## Example: data from existing conditions
:: role=example kp=study-types id=study-types-sec2

A traffic engineer stands at a junction and records the **waiting time** of every car at a red light for an hour, without changing the signal timing. Complete the statements.

- In this study, the engineer ______ while recording.
- Because no treatment is imposed, the data are ______.
- The quantity observed as it naturally occurs is the ______.

**The test.** We look at how the data were produced: was a condition assigned, or were variables only recorded?

**First blank.** The engineer leaves the signal timing alone and just records. So the engineer **only records what happens naturally**.

**Second blank.** No condition was changed or assigned, so the data are **observational**.

**Third blank.** The variable being recorded, untouched, is **the waiting time of each car**.

So: the engineer only records what happens naturally; the data are observational; the observed quantity is each car's waiting time. Had the engineer lengthened the green light for half the hour and compared, the same waiting times would have been experimental data.

---

:: role=check kp=study-types id=study-types-lesson-check-2
? A researcher records the **daily coffee intake** and **error rate** of control-room operators, without asking anyone to change their habits. Which statements are true?

I. The data are observational, because no treatment was assigned.

II. The variables were measured as they naturally occurred.

III. The researcher imposed a controlled intervention on the operators.

1. I only
2. I and II only
3. II and III only
4. III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** Recall that in an observational study the researcher only records variables as they are, with no assigned treatment. Nobody was asked to change anything, so no treatment was assigned and the data are observational: I is true, and II is true because the variables were recorded as they were. III is false, since there was no intervention. The answer is "I and II only".

---

:: role=check kp=study-types id=study-types-lesson-check-2b
? In which study are the data **observational**, because variables were measured without assigning any treatment?

1. A plant gives some forklifts a new tyre brand and the rest the usual brand, then compares tyre wear.
2. A lab heats half of a batch of samples to 200 °C and half to 150 °C, then measures hardness.
3. An engineer records the vibration level and bearing temperature of 25 running motors without adjusting them.
4. A team assigns some servers a new cooling fan and compares their temperatures with the others.
5. A trainer assigns welders to a new course or no course and compares their weld quality.

**Correct:** 3

**Solution:**
**Step:** Recall that in an observational study the researcher only records variables as they are, with no assigned treatment. Look for the study where nothing is assigned. In option 3 the engineer only records vibration and temperature from motors left as they are, so the data are observational. Every other option assigns a tyre, temperature, fan or course, which makes it an experiment.

---

## A checklist for classifying study data
:: role=tutorial kp=study-types

Use the same four questions every time.

1. What did the researcher do **before** collecting the measurements?
2. Is there an **assigned** treatment, intervention or imposed change?
3. What **outcome** or variables were measured?
4. Were those measurements produced **by the imposed change**, or only **observed** as existing conditions?

A full justification names the classification **and** the clue: "The data are experimental because a treatment (the new coating) was deliberately assigned to some parts", or "The data are observational because the variables were measured without assigning a treatment."

Two traps to avoid. Splitting subjects into groups is not what makes data experimental; *assigning a treatment* to a group is. And "results were recorded for both groups" is true of every study, so it can't be the reason for a classification.

---

## Example: classify and justify
:: role=example kp=study-types id=study-types-sec3

A firm splits its technicians into two groups, gives one group a **new torque-wrench training session**, and later compares the two groups' rates of over-tightened bolts. Classify the data and justify the classification.

**Step 1: what happened first?** Before any bolts were counted, the firm gave one group a training session and the other group nothing.

**Step 2: was a treatment assigned?** Yes. The training session was deliberately given to one group. That is the treatment.

**Step 3: what was measured?** The rate of over-tightened bolts in each group. That is the outcome.

**Step 4: produced or observed?** The outcome was measured after the firm imposed the training, so it was produced by an imposed change.

**Conclusion.** The data are **experimental, because a treatment (the training session) was deliberately assigned to one group**. Note the reason: not "the technicians were split into groups", and not "rates were recorded", but the assigned training.

---

:: role=check kp=study-types id=study-types-lesson-check-3
? A study gives half of a set of delivery vans a **new route-planning app**, and later compares the fuel used by the two halves. Which best classifies the data?

1. Observational, because the fuel use of both halves was recorded.
2. Experimental, because the vans were split into two halves of equal size.
3. Observational, because the drivers were only watched as they drove normally.
4. Experimental, because a treatment (the route-planning app) was deliberately assigned to half of the vans.
5. Secondary, because fuel use is already logged by the vans.

**Correct:** 4

**Solution:**
**Step:** Recall that in an experiment the researcher deliberately assigns a treatment; in an observational study nothing is assigned. The study assigned the app to some vans and then measured fuel use, so a treatment was imposed and the data are experimental. The right reason is the assigned app, not the equal split (option 2) or the fact that results were recorded (option 1).

---

:: role=check kp=study-types id=study-types-lesson-check-3b
? An engineer asks building managers how often they service their boilers and how many breakdowns they had last year, without asking them to change anything. Which statements are true?

I. The data should be classified as observational.

II. The data are experimental because a treatment was assigned.

III. No condition was deliberately imposed on the buildings.

1. I only
2. II only
3. I and III only
4. II and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall that in an observational study the researcher only records variables as they are, with no assigned treatment. The engineer only asks about existing habits and records, so no condition was imposed (III true) and the data are observational (I true). Nothing was assigned, so II is false. The answer is "I and III only".

---

## Example: retrospective, observational or designed?
:: role=example kp=study-types id=study-types-sec4

A refinery wants to know how the **reboil temperature** of a distillation column affects the **purity** of its product. Classify each plan.

A. Pull the last 12 months of hourly temperature and purity readings from the plant's data historian.

B. Over the next two weeks, record temperature and purity every 30 minutes while the column runs normally.

C. Over the next two weeks, run the column at a chosen low temperature and a chosen high temperature on set days, and record purity.

**The question to ask.** When were the data collected, and did anyone change the process?

**Plan A** uses records that already exist, collected in the past for other reasons. That is a **retrospective study**. It is cheap, but the historian may not have logged everything that matters, and the temperature may never have varied enough to show its effect.

**Plan B** collects new data as the process runs, without changing anything. That is an **observational study**. It can be planned to record exactly the variables we need, but the temperature still only moves as much as it happens to.

**Plan C** deliberately sets the temperature to chosen values. That is a **designed experiment**. Only this plan makes the temperature change on purpose, so it gives the clearest evidence that temperature *causes* the change in purity.

So A is retrospective, B is observational, C is a designed experiment.

---

:: role=check kp=study-types id=study-types-lesson-check-4
? A bottling plant studies how **line speed** affects the **fill volume** of bottles. It downloads the last two years of line-speed and fill-volume records from its quality database. Which kind of study is this?

1. A designed experiment, because line speed is a variable that can be controlled.
2. An observational study, because new data are recorded while the line runs normally.
3. A retrospective study, because it uses historical data that were already collected.
4. A designed experiment, because fill volume was measured.
5. A census, because every bottle is in the database.

**Correct:** 3

**Solution:**
**Step:** Recall that a retrospective study uses data already collected before the study began, while a prospective study collects new data going forward. The data were collected in the past, for other reasons, and the plant is only analysing the old records. That is a retrospective study. Nothing was changed on purpose (so not designed), and no new data are being collected (so not observational).

---

:: role=check kp=study-types id=study-types-lesson-check-4b
? To study how **coolant flow** affects **tool wear**, an engineer sets the coolant flow on a lathe to three chosen levels on different days and measures tool wear after each run. Which kind of study is this?

1. A retrospective study, because tool wear is recorded after each run.
2. An observational study, because the lathe runs as it normally would.
3. A designed experiment, because the coolant flow is deliberately set to chosen levels.
4. A retrospective study, because the engineer uses the lathe's logs.
5. An observational study, because only one lathe is used.

**Correct:** 3

**Solution:**
**Step:** Recall that in an experiment the researcher deliberately assigns a treatment and then measures the effect. The engineer deliberately sets the coolant flow, the variable of interest, to chosen levels and measures the outcome. Deliberate changes make it a designed experiment. A retrospective or observational study would leave the coolant flow as it happened to be.

---

## Planning an experiment: what changes, what is measured
:: role=tutorial kp=factorial-designs

An **experimental design** is a plan for changing a condition, measuring an outcome, and recording the data so that it answers the question.

Start by naming two variables.

- The **variable that is changed** (a **factor**): the condition the experimenter deliberately controls or sets.
- The **outcome that is measured** (the **response**): the result recorded to see the effect of the change.

For example, an experiment sets the **soldering temperature** to several values and measures the **pull strength** of each joint. The changed variable is the soldering temperature (recorded in °C) and the measured outcome is the pull strength (recorded in newtons). Both are numbers on a scale, so both give **quantitative** data.

Before collecting anything, ask: **what are we changing, what are we measuring, and in what units will each be recorded?**

---

## Example: identify the variables
:: role=example kp=factorial-designs id=factorial-designs-sec1

An experiment changes the **nozzle diameter** of a 3D printer and records the **time** each test part takes to print. Complete the statements.

- The variable that is deliberately changed is the ______, and the outcome measured is the ______.
- The changed variable would be recorded in ______, and the outcome in ______.
- Both variables give ______ data.

**The changed variable.** The experimenter chooses the nozzle diameter for each run, so the **nozzle diameter** is the variable that is changed.

**The outcome.** To see the effect of the nozzle, the experimenter records how long each part takes to print, so the outcome is the **print time**.

**The units.** A diameter is a length, so it would be recorded in **millimetres**. A print time would be recorded in **minutes**.

**The type of data.** Both are numerical measurements on a scale, so both give **quantitative** data.

A common slip is to swap the two: the print time is what we *see*, not what we *set*.

---

:: role=check kp=factorial-designs id=factorial-designs-lesson-check-1
? An experiment changes the **curing temperature** of an epoxy and records the **shear strength** of each bonded joint after 24 hours. Which correctly identifies the changed variable and the measured outcome?

1. The curing temperature is changed, and the shear strength is measured.
2. The shear strength is changed, and the curing temperature is measured.
3. The 24-hour wait is changed, and the shear strength is measured.
4. The shear strength is changed, and the 24-hour wait is measured.
5. The curing temperature is both changed and measured.

**Correct:** 1

**Solution:**
**Step:** Recall that a factor (the changed variable) is a condition the experimenter deliberately sets, and the response is what is measured. The experimenter sets the curing temperature, so it is the changed variable, and records the shear strength to see the effect, so that is the outcome. The 24-hour wait is held fixed for every joint; it is a controlled condition, not a variable.

---

:: role=check kp=factorial-designs id=factorial-designs-lesson-check-1b
? A study tests whether different **antenna orientations** affect **signal strength** by changing the orientation and recording the signal strength at a receiver. Which statements are true?

I. The antenna orientation is the variable that is changed.

II. The signal strength is the outcome that is measured.

III. The data recorded for the outcome would be the signal strength at the receiver.

1. I only
2. I and II only
3. II and III only
4. I and III only
5. I, II and III

**Correct:** 5

**Solution:**
**Step:** Recall that a factor (the changed variable) is a condition the experimenter deliberately sets, and the response is what is measured. The orientation is set by the experimenter (I true). The signal strength is recorded to see the effect (II true), and what gets written down for each trial is that strength at the receiver (III true). All three are true.

---

## Controlled conditions and fair comparisons
:: role=tutorial kp=factorial-designs

Knowing what we change is only half the plan. The comparison must also be **fair**.

- **Controlled conditions** are factors kept the same across groups or trials.
- A **fair comparison** is one where the intended change is the **only** important difference between groups.

Suppose we compare **two grades of lubricant** by measuring the wear on a test gear. The changed variable is the lubricant grade and the outcome is the wear. To be fair we would:

- use gears of the same material and size;
- apply the same amount of lubricant;
- run each test for the same number of cycles at the same load;
- measure the wear the same way.

Each of these could affect wear. If any of them differed between the grades, we couldn't tell whether a difference in wear came from the lubricant or from that other factor. Keeping them the same lets us credit the difference to the lubricant.

---

## Example: a procedure under controlled conditions
:: role=example kp=factorial-designs id=factorial-designs-sec2

An experiment compares **two brands of thermal paste** by measuring how hot a processor runs. Describe a procedure that keeps conditions consistent, so that differences can be credited to the brand.

**The goal.** We want any difference in processor temperature to come from the paste brand, and nothing else.

**What else could change the temperature?** The processor and heat sink, the amount of paste, how tightly the heat sink is clamped, the workload, the room temperature, and how and when the temperature is read.

**The procedure.** Use the **same processor and heat sink** for both brands, cleaned between tests. Apply the **same amount** of paste and the **same clamping force**. Run the **same workload** for the **same time** in the same room, and read the temperature with the **same sensor** at the same moment.

**Why it works.** Now the only difference between the two runs is the paste brand, so a consistent temperature difference can reasonably be credited to the brand.

---

:: role=check kp=factorial-designs id=factorial-designs-lesson-check-2
? An experiment compares **two brands of drill bit** by counting how many holes each drills in steel plate before it goes blunt. Which procedure best keeps conditions consistent?

1. Use a new bit of one brand and a used bit of the other.
2. Use the same drill, speed and plate thickness for both brands, so the brand is the only difference.
3. Drill softer plate with the cheaper brand so the test finishes sooner.
4. Stop each test after ten minutes instead of when the bit goes blunt.
5. Test one brand with coolant and the other without.

**Correct:** 2

**Solution:**
**Step:** Recall the design principles: replication averages out random variation, consistent measurement measures every unit the same way, and control keeps every condition the same except the changed variable. A fair comparison keeps everything except the brand the same. Option 2 does that. Every other option adds a second difference (bit age, plate hardness, test length, coolant) that could explain the result on its own.

---

:: role=check kp=factorial-designs id=factorial-designs-lesson-check-2b
? An experiment tests whether a **new anti-corrosion coating** slows rusting, comparing coated and uncoated steel panels. Which steps help keep key conditions consistent?

I. Placing all panels in the same salt-spray chamber for the same time.

II. Using panels of the same steel and the same size in both groups.

III. Cleaning the coated panels before the test but not the uncoated ones.

1. I only
2. II only
3. I and II only
4. I and III only
5. I, II and III

**Correct:** 3

**Solution:**
**Step:** Recall the design principles: replication averages out random variation, consistent measurement measures every unit the same way, and control keeps every condition the same except the changed variable. I and II treat both groups identically, so they keep conditions consistent. III gives the coated panels an extra treatment (cleaning), which is a second difference between the groups, so it spoils the comparison. The answer is "I and II only".

---

## Designing for reliable data
:: role=tutorial kp=factorial-designs

A good experiment collects numbers in a way that makes the results **believable** and **easy to interpret**. Three design features do most of the work.

- **Randomization:** assign units to treatments at random. This balances out differences we didn't control or even think of (a slightly different batch of material, a machine that runs warm).
- **Consistent measurement:** measure every unit the same way, with the same instrument, at the same time points.
- **Control:** treat the groups the same apart from the factor being studied, so a consistent difference can be linked to that factor.

A fourth feature is **replication**: running each condition several times. **Watch out!** Repeating trials won't make the results identical, because variability never goes away. What replication does is average out random variation and give a steadier picture of the outcome.

When asked why a design gives reliable data, link each feature to its purpose: randomization to a **fair comparison**, consistent measurement to **clear measurement**, and control to **less ambiguity** about the cause.

---

## Example: how a design gives reliable data
:: role=example kp=factorial-designs id=factorial-designs-sec3

An experiment compares how fast **two battery chemistries** lose capacity, assigning each chemistry to a separate group of cells under the same charging conditions. Complete the reasoning.

- Assigning cells to the two groups at random helps to ______, which supports a fair comparison.
- Measuring every cell's capacity with the same tester after every 50 cycles gives a ______ measurement.
- Because the groups are treated the same apart from the chemistry, a consistent difference in capacity loss can be linked to the ______.

**Randomization.** Cells differ a little even within one batch. Assigning them at random spreads those differences evenly across both groups, so it helps to **balance out other differences between the cells**.

**Consistent measurement.** The same tester at the same cycle counts means every cell is measured the same way, so the measurement is **consistent**.

**Control.** If the only difference between the groups is the chemistry, then the chemistry is the only remaining explanation for a consistent difference. So the difference can be linked to the **battery chemistry**, which makes the result less ambiguous.

---

:: role=check kp=factorial-designs id=factorial-designs-lesson-check-3
? An experiment repeats each trial many times, measures the outcome the same way each time, and keeps all other conditions fixed. Which best explains how this gives reliable data?

1. Repeating the trials makes the sample the whole population, so the results apply to every case.
2. Keeping conditions fixed means the outcome no longer needs careful measurement.
3. Repetition reduces the effect of random variation, and consistent measurement with fixed conditions lets differences be credited to the intended change.
4. Measuring the same way each time proves the intended change caused the results, even without repetition.
5. Repetition guarantees the outcome is identical every time.

**Correct:** 3

**Solution:**
**Step:** Recall the design principles: replication averages out random variation, consistent measurement measures every unit the same way, and control keeps every condition the same except the changed variable. Each feature has its own purpose: repetition averages out random variation, while consistent measurement and fixed conditions make the intended change the only explanation for a difference. Repetition never makes results identical (5) or turns a sample into the population (1).

---

:: role=check kp=factorial-designs id=factorial-designs-lesson-check-3b
? An engineer designs an experiment to compare **two adhesive formulas**. Which features would help it give reliable data that are easy to interpret?

I. Testing every joint with the same pull tester and procedure.

II. Keeping the materials, joint size and curing time the same for both formulas.

III. Testing one formula's joints in a humid room and the other's in a dry room.

1. I only
2. I and II only
3. II and III only
4. I and III only
5. I, II and III

**Correct:** 2

**Solution:**
**Step:** Recall the design principles: replication averages out random variation, consistent measurement measures every unit the same way, and control keeps every condition the same except the changed variable. I gives consistent measurement and II keeps the other conditions controlled, so both help. III adds a second difference (humidity) between the formulas, so a difference in strength couldn't be credited to the formula. The answer is "I and II only".

---

## Factorial experiments
:: role=tutorial kp=factorial-designs

Engineering problems usually have **several** factors. A **factorial experiment** tests every combination of the factors' levels.

With $k$ factors, each at **two** levels (low and high), the number of combinations, or **runs**, is

$$2 \times 2 \times \cdots \times 2 = 2^k.$$

Three factors at two levels give $2^3 = 8$ runs. If each run is repeated $r$ times (**replicates**), the experiment needs $r \cdot 2^k$ trials.

The count doubles with every new factor, so large experiments get expensive fast: 7 factors need $2^7 = 128$ runs. A **fractional factorial** runs only a planned fraction of them. A **half fraction** runs $2^{k-1}$, a **quarter fraction** $2^{k-2}$, and in general a $\tfrac{1}{2^p}$ fraction runs

$$2^{k-p}.$$

Why test combinations instead of one factor at a time? Because factors can **interact**. Two factors **interact** when the effect of one depends on the level of the other. A one-factor-at-a-time study can miss this completely, but a factorial experiment shows it.

---

## Example: counting the runs
:: role=example kp=factorial-designs id=factorial-designs-sec4

An engineer studies how **5 factors** of a plating bath (temperature, current density, pH, agitation and additive level) affect plating thickness, each at two levels.

**Full factorial.** Each of the 5 factors has 2 levels, and every combination is tested, so the number of runs is

$$2^5 = 32.$$

**With replicates.** If each run is done twice to average out random variation, the experiment needs $2 \times 32 = 64$ trials.

**Half fraction.** A half fraction uses $p = 1$, so it runs

$$2^{5-1} = 2^4 = 16$$

runs, exactly half of 32.

**Quarter fraction.** A quarter fraction uses $p = 2$: $2^{5-2} = 8$ runs. Each step down halves the cost, at the price of some information about interactions.

---

:: role=check kp=factorial-designs id=factorial-designs-lesson-check-4
? A study of a wave-soldering machine varies **4 factors**, each at two levels, and tests every combination once. How many runs does it need?

**Answer:** 16

**Solution:**
**Step:** Recall that a full factorial with $k$ two-level factors has $2^k$ runs, and a fractional factorial that drops $p$ generators has $2^{k-p}$ runs. A full factorial with $k$ factors at two levels has $2^k$ runs. Here $k = 4$, so it needs $2^4 = 16$ runs.

---

:: role=check kp=factorial-designs id=factorial-designs-lesson-check-4b
? An experiment has **6 factors**, each at two levels. The team can only afford a **half fraction**. How many runs does it need?

**Answer:** 32

**Solution:**
**Step:** Recall that a full factorial with $k$ two-level factors has $2^k$ runs, and a fractional factorial that drops $p$ generators has $2^{k-p}$ runs. A half fraction is $p = 1$, so it runs $2^{k-p} = 2^{6-1} = 2^5 = 32$ runs, half of the full $2^6 = 64$.

---

## Example: spotting an interaction
:: role=example kp=factorial-designs id=factorial-designs-sec5

A $2^2$ experiment on a glue line varies **temperature** (low, high) and **pressing time** (short, long). The mean bond strengths (MPa) are:

| | short time | long time |
|---|---|---|
| **low temperature** | 18 | 24 |
| **high temperature** | 27 | 25 |

Find the effect of switching from short to long pressing time at each temperature. Do the factors interact?

**What an effect is.** The effect of pressing time at a given temperature is the change in mean strength when we go from short to long, keeping the temperature fixed. So we read **along a row**.

**At low temperature.** Going from short to long changes the strength from 18 to 24:

$$24 - 18 = 6 \text{ MPa}.$$

**At high temperature.** Going from short to long changes it from 27 to 25:

$$25 - 27 = -2 \text{ MPa}.$$

**Interpret.** A longer pressing time helps by 6 MPa at low temperature but *lowers* strength by 2 MPa at high temperature. The effect of time depends on the temperature, so the two factors **interact**. If both differences had been equal, there would be no interaction.

A one-factor-at-a-time study that fixed the temperature at high would conclude "long pressing hurts", which is wrong at low temperature.

---

:: role=check kp=factorial-designs id=factorial-designs-lesson-check-5
? A $2^2$ experiment varies **feed rate** (slow, fast) and **tool coating** (none, coated). Mean surface roughness (µm):

| | slow | fast |
|---|---|---|
| **no coating** | 3.0 | 4.5 |
| **coated** | 2.0 | 2.4 |

Find the effect of switching from slow to fast feed, at each coating.

**Input:** No coating:
**Answer:** 1.5
**Input:** Coated:
**Answer:** 0.4

**Solution:**
**Step:** Recall that the effect of a factor is the change in the mean response when it goes from one level to the other with the other factors held fixed: $\text{effect} = \bar{y}_{\text{second level}} - \bar{y}_{\text{first level}}$. Read along each row. With no coating, $4.5 - 3.0 = 1.5$ µm. With the coating, $2.4 - 2.0 = 0.4$ µm. The effects differ, so feed rate and coating interact.

---

:: role=check kp=factorial-designs id=factorial-designs-lesson-check-5b
? A $2^2$ experiment varies **voltage** (low, high) and **electrode gap** (narrow, wide). Mean weld depth (mm):

| | narrow | wide |
|---|---|---|
| **low voltage** | 4 | 3 |
| **high voltage** | 7 | 6 |

Find the effect of switching from a narrow to a wide gap, at each voltage.

**Input:** Low voltage:
**Answer:** -1
**Input:** High voltage:
**Answer:** -1

**Solution:**
**Step:** Recall that the effect of a factor is the change in the mean response when it goes from one level to the other with the other factors held fixed: $\text{effect} = \bar{y}_{\text{second level}} - \bar{y}_{\text{first level}}$. Read along each row: $3 - 4 = -1$ mm at low voltage and $6 - 7 = -1$ mm at high voltage. The gap has the same effect at both voltages, so these two factors do **not** interact.

---

## Mechanistic and empirical models
:: role=tutorial kp=mechanistic-vs-empirical-models

After collecting data, engineers describe a system with a **model**. There are two kinds.

A **mechanistic model** is built from the physics or chemistry of the system. Ohm's law, current = voltage ÷ resistance, is mechanistic:

$$I = \frac{E}{R}.$$

Real measurements never sit exactly on the law: the resistance drifts with temperature, the meter has noise. So the statistical version adds an **error term** $\epsilon$ that collects everything the law leaves out:

$$I = \frac{E}{R} + \epsilon.$$

An **empirical model** is used when no law is known well enough. Its form is chosen to fit the data, often a straight-line equation in the factors:

$$Y = \beta_0 + \beta_1 x_1 + \beta_2 x_2 + \epsilon.$$

The **coefficients** $\beta_0, \beta_1, \beta_2$ are estimated from data (later in the course, by regression). Once they are estimated, the fitted model $\hat{y} = b_0 + b_1 x_1 + b_2 x_2$ predicts the response for new values of the factors.

The test is **where the form of the model comes from**: a known law (mechanistic) or the data (empirical). Both kinds carry an $\epsilon$, because both describe noisy measurements.

---

## Example: mechanistic or empirical?
:: role=example kp=mechanistic-vs-empirical-models id=mechanistic-vs-empirical-models-sec1

Classify each model.

A. The distance a part slides down a ramp is modelled as $d = \tfrac12 g t^2 \sin\theta + \epsilon$, from Newton's laws.

B. The yield of a reactor is modelled as $Y = \beta_0 + \beta_1(\text{temperature}) + \beta_2(\text{pressure}) + \epsilon$, with the $\beta$s fitted to last month's runs.

**The test.** Ask where the *form* of each equation comes from.

**Model A.** The formula $\tfrac12 g t^2 \sin\theta$ comes straight from Newton's laws of motion. It is a **mechanistic** model. The $\epsilon$ doesn't change that; it only admits that measured distances scatter around the law (friction, timing error).

**Model B.** No law says yield is a straight-line function of temperature and pressure. That form was chosen because it is simple and fits the data, and its coefficients are estimated from past runs. It is an **empirical** model.

So A is mechanistic and B is empirical.

---

:: role=check kp=mechanistic-vs-empirical-models id=mechanistic-vs-empirical-models-lesson-check-1
? The wear on a brake pad is modelled as $W = \beta_0 + \beta_1(\text{stops per day}) + \beta_2(\text{vehicle mass}) + \epsilon$, with the coefficients fitted to fleet records. What kind of model is this?

1. Mechanistic, because it has an error term.
2. Empirical, because its form is chosen to fit data and its coefficients are estimated from records.
3. Mechanistic, because it has two factors.
4. Empirical, because it has no error term.
5. Mechanistic, because the coefficients come from data.

**Correct:** 2

**Solution:**
**Step:** Recall that a mechanistic model has a form derived from a known physical law, while an empirical model has a form chosen to fit observed data. No physical law gives this straight-line form: it was chosen to fit the fleet data, and the $\beta$s are estimated from those records, so it is empirical. Having an error term doesn't decide the type, since both kinds have one.

---

:: role=check kp=mechanistic-vs-empirical-models id=mechanistic-vs-empirical-models-lesson-check-1b
? The pressure in a sealed tank is modelled as $P = \dfrac{nRT}{V} + \epsilon$, from the ideal gas law. What kind of model is this?

1. Empirical, because it has an error term $\epsilon$.
2. Empirical, because pressure is measured.
3. Mechanistic, because its form comes from the ideal gas law.
4. Mechanistic, because it has no coefficients to estimate.
5. Empirical, because temperature is a factor.

**Correct:** 3

**Solution:**
**Step:** Recall that a mechanistic model has a form derived from a known physical law, while an empirical model has a form chosen to fit observed data. The form $\dfrac{nRT}{V}$ comes from a physical law, the ideal gas law, so the model is mechanistic. The $\epsilon$ only covers measurement noise and the ways a real gas differs from an ideal one.

---

## Example: predicting with a model
:: role=example kp=mechanistic-vs-empirical-models id=mechanistic-vs-empirical-models-sec2

From test data, an engineer fits an empirical model for the **pull strength** (N) of a wire bond:

$$\hat{y} = 3.1 + 2.5x_1 + 0.02x_2,$$

where $x_1$ is the **wire length** (mm) and $x_2$ is the **die height** (µm). Predict the pull strength for a wire of length 6 mm on a die of height 150 µm.

**Read the model.** The fitted model gives a predicted strength $\hat{y}$ for any wire length $x_1$ and die height $x_2$. The hat on $\hat{y}$ marks a prediction, not a measurement.

**Substitute.** Put $x_1 = 6$ and $x_2 = 150$ into the model:

$$\hat{y} = 3.1 + 2.5(6) + 0.02(150).$$

**Work it out.** $2.5 \times 6 = 15$ and $0.02 \times 150 = 3$, so

$$\hat{y} = 3.1 + 15 + 3 = 21.1 \text{ N}.$$

**Interpret.** The model predicts a pull strength of about 21.1 N. A real bond made this way will scatter around that value, by the $\epsilon$ the fitted model leaves out.

---

:: role=check kp=mechanistic-vs-empirical-models id=mechanistic-vs-empirical-models-lesson-check-2
? An empirical model for the **drying time** (min) of a paint is $\hat{y} = 12 + 0.8x_1 - 0.3x_2$, where $x_1$ is the film thickness (µm) and $x_2$ is the air temperature (°C). Predict the drying time for a 40 µm film at 20 °C.

**Answer:** 38

**Solution:**
**Step:** Recall that a fitted model $\hat{y} = f(x_1, x_2)$ predicts the response by substituting the factor values. Substitute $x_1 = 40$ and $x_2 = 20$: $\hat{y} = 12 + 0.8(40) - 0.3(20) = 12 + 32 - 6 = 38$ minutes.

---

:: role=check kp=mechanistic-vs-empirical-models id=mechanistic-vs-empirical-models-lesson-check-2b
? By Ohm's law, a resistor of $R = 50\ \Omega$ under a voltage of $E = 12$ V should carry a current of $I = \dfrac{E}{R}$ amperes. In the model $I = \dfrac{E}{R} + \epsilon$, find the error $\epsilon$ for a measured current of $0.236$ A.

**Answer:** -0.004
**Tolerance:** 0.0000001

**Solution:**
**Step:** Recall that a mechanistic model with random error is the law's prediction plus an error term, here $I = \dfrac{E}{R} + \epsilon$. The law predicts $I = \dfrac{12}{50} = 0.24$ A. The error is what the law leaves out, measured minus predicted: $\epsilon = 0.236 - 0.24 = -0.004$ A.

---

# Lesson: recap
:: id=collecting-data-recap minutes=8 title="Collecting engineering data: recap"

## Populations, samples and bias
:: role=tutorial kp=populations-and-samples

The **population** is everything we want to learn about. A **census** measures all of it: complete, but slow and costly. A **sample** is a subset: cheap and fast, and the only option when testing destroys the item. Every member of a sample must belong to the population.

A shared feature is a source of **bias** when every sampled unit has it but the population doesn't. A **simple random sample** from a full **sampling frame** gives every unit the same chance, so it is **representative**.

---

## Example: populations, samples and bias
:: role=example kp=populations-and-samples

Population: every pump a factory shipped this year. A sample of 20 pumps, all **returned under warranty**, is biased: returned pumps are the faulty ones, and most pumps are not returned. A random pick of 20 serial numbers from the year's shipping log is representative.

---

## Three kinds of study
:: role=tutorial kp=study-types

- **Retrospective:** analyses historical records already collected.
- **Observational:** records the process as it runs, changing nothing.
- **Designed experiment:** deliberately changes factors and records the response.

The first two give **observational data**. A designed experiment gives **experimental data**, because a **treatment** is assigned before the outcome is measured. Justify a classification by the assigned treatment (or its absence), never by "results were recorded".

---

## Example: three kinds of study
:: role=example kp=study-types

To learn how humidity affects a printer's jam rate: last year's service logs (retrospective); recording humidity and jams for a month as the printers run (observational); running the printers in a test room at set humidities (designed experiment, so experimental data).

---

## Designing experiments
:: role=tutorial kp=factorial-designs

Name the **changed variable** (factor) and the **measured outcome** (response). Keep every other condition the same (**control**), assign units at random (**randomization**), measure the same way (**consistent measurement**), and repeat runs (**replication**) to average out random variation.

With $k$ two-level factors, a full factorial has $2^k$ runs and a $\tfrac{1}{2^p}$ fraction has $2^{k-p}$. Two factors **interact** when the effect of one changes with the level of the other.

---

## Example: designing experiments
:: role=example kp=factorial-designs

Seven two-level factors: $2^7 = 128$ runs in full, $2^{7-2} = 32$ in a quarter fraction. If longer mixing raises strength by 5 at low speed but by 1 at high speed, mixing time and speed interact.

---

## Mechanistic and empirical models
:: role=tutorial kp=mechanistic-vs-empirical-models

A **mechanistic** model takes its form from a law ($I = E/R + \epsilon$). An **empirical** model takes its form from the data ($Y = \beta_0 + \beta_1 x_1 + \beta_2 x_2 + \epsilon$, coefficients estimated). Both have an error term $\epsilon$. To predict, substitute the factor values into the fitted model.

---

## Example: mechanistic and empirical models
:: role=example kp=mechanistic-vs-empirical-models

$\hat{y} = 5 + 1.2x_1 + 0.5x_2$ at $x_1 = 10$, $x_2 = 4$ predicts $5 + 12 + 2 = 19$. The form was fitted to data, so the model is empirical.
