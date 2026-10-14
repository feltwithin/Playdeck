---
topic: study-types
title: Observational and Experimental Data
order: 11
kps:
  - key: study-type-classification
    title: Retrospective, observational and designed studies
    prerequisites: [collecting-data/populations-and-samples]
    from: [study-types]
---

# Lesson: full
:: id=study-types-lesson minutes=12 title="Observational and experimental data"

## Three ways to collect engineering data
:: role=tutorial kp=study-type-classification

Once we know the population, we choose how the data will be produced. Engineers use three kinds of study.

- A **retrospective study** uses **historical data**: records already collected over some past period, such as a year of the plant's process logs. It is cheap, but the records were kept for other reasons, so important variables may be missing, poorly recorded, or never varied enough to show an effect.
- An **observational study** watches the process **as it runs**, recording the variables we care about over a period, **without changing** anything.
- A **designed experiment** makes **deliberate changes** to the variables we control and records what happens to the outcome.

The first two produce **observational data**: variables measured as they naturally occur. A designed experiment produces **experimental data**: the researcher imposes a change, called a **treatment** or **intervention**, and then measures the result.

The key question is always: **did the researcher impose a change, or only record what was already happening?**

---

:: role=check kp=study-type-classification id=study-types-lesson-check-0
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
:: role=tutorial kp=study-type-classification

In an experiment, look for the condition that the researcher deliberately **assigns**.

Suppose a plant randomly assigns half of its VS-100 sensors to a new calibration routine and the rest to the old routine, then records each sensor's reading error. The data are experimental: the plant didn't just watch existing sensors, it assigned a calibration routine to each one.

- The **treatment** is the condition that was assigned: which calibration routine a sensor got.
- The **reading error** is not the treatment. It is the **outcome**, measured in response to the treatment.

**Watch out!** Recording a result doesn't make a study observational. Every study records results. What makes data experimental is that a treatment was assigned *before* the result was recorded.

---

## Example: data produced by a treatment
:: role=example kp=study-type-classification id=study-types-sec1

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

:: role=check kp=study-type-classification id=study-types-lesson-check-1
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

:: role=check kp=study-type-classification id=study-types-lesson-check-1b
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
:: role=tutorial kp=study-type-classification

In an observational study, nobody assigns a treatment. The researcher measures variables as they already are.

Suppose a maintenance team records how many hours each of its compressors has run and how much oil each one leaks, without changing how any compressor is used. The data are observational, and the variables observed as they naturally occur are the running hours and the oil leakage.

A quick check:

- If the study only **records** existing habits, conditions, records or measurements, the data are **observational**.
- If the study **assigns** a new condition and then measures what happens, the data are **experimental**.

Observational data can show that two variables move together, but without an assigned treatment we must be careful about claiming that one **causes** the other. Older compressors might leak more, but they might also have a different seal design.

---

## Example: data from existing conditions
:: role=example kp=study-type-classification id=study-types-sec2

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

:: role=check kp=study-type-classification id=study-types-lesson-check-2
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

:: role=check kp=study-type-classification id=study-types-lesson-check-2b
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
:: role=tutorial kp=study-type-classification

Use the same four questions every time.

1. What did the researcher do **before** collecting the measurements?
2. Is there an **assigned** treatment, intervention or imposed change?
3. What **outcome** or variables were measured?
4. Were those measurements produced **by the imposed change**, or only **observed** as existing conditions?

A full justification names the classification **and** the clue: "The data are experimental because a treatment (the new coating) was deliberately assigned to some parts", or "The data are observational because the variables were measured without assigning a treatment."

Two traps to avoid. Splitting subjects into groups is not what makes data experimental; *assigning a treatment* to a group is. And "results were recorded for both groups" is true of every study, so it can't be the reason for a classification.

---

## Example: classify and justify
:: role=example kp=study-type-classification id=study-types-sec3

A firm splits its technicians into two groups, gives one group a **new torque-wrench training session**, and later compares the two groups' rates of over-tightened bolts. Classify the data and justify the classification.

**Step 1: what happened first?** Before any bolts were counted, the firm gave one group a training session and the other group nothing.

**Step 2: was a treatment assigned?** Yes. The training session was deliberately given to one group. That is the treatment.

**Step 3: what was measured?** The rate of over-tightened bolts in each group. That is the outcome.

**Step 4: produced or observed?** The outcome was measured after the firm imposed the training, so it was produced by an imposed change.

**Conclusion.** The data are **experimental, because a treatment (the training session) was deliberately assigned to one group**. Note the reason: not "the technicians were split into groups", and not "rates were recorded", but the assigned training.

---

:: role=check kp=study-type-classification id=study-types-lesson-check-3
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

:: role=check kp=study-type-classification id=study-types-lesson-check-3b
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
:: role=example kp=study-type-classification id=study-types-sec4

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

:: role=check kp=study-type-classification id=study-types-lesson-check-4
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

:: role=check kp=study-type-classification id=study-types-lesson-check-4b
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
# Lesson: recap
:: id=study-types-recap minutes=4 title="Observational and experimental data: recap"

## Three kinds of study
:: role=tutorial kp=study-type-classification

- **Retrospective:** analyses historical records already collected.
- **Observational:** records the process as it runs, changing nothing.
- **Designed experiment:** deliberately changes factors and records the response.

The first two give **observational data**. A designed experiment gives **experimental data**, because a **treatment** is assigned before the outcome is measured. Justify a classification by the assigned treatment (or its absence), never by "results were recorded".

---

## Example: three kinds of study
:: role=example kp=study-type-classification

To learn how humidity affects a printer's jam rate: last year's service logs (retrospective); recording humidity and jams for a month as the printers run (observational); running the printers in a test room at set humidities (designed experiment, so experimental data).

---
