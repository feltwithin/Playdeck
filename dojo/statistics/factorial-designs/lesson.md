---
topic: factorial-designs
title: Designing Experiments
order: 12
kps:
  - key: experiment-design
    title: Designing experiments and factorial runs
    prerequisites: [study-types/study-type-classification]
    from: [factorial-designs]
---

# Lesson: full
:: id=factorial-designs-lesson minutes=14 title="Designing experiments"

## Planning an experiment: what changes, what is measured
:: role=tutorial kp=experiment-design

An **experimental design** is a plan for changing a condition, measuring an outcome, and recording the data so that it answers the question.

Start by naming two variables.

- The **variable that is changed** (a **factor**): the condition the experimenter deliberately controls or sets.
- The **outcome that is measured** (the **response**): the result recorded to see the effect of the change.

For example, an experiment sets the **soldering temperature** to several values and measures the **pull strength** of each joint. The changed variable is the soldering temperature (recorded in °C) and the measured outcome is the pull strength (recorded in newtons). Both are numbers on a scale, so both give **quantitative** data.

Before collecting anything, ask: **what are we changing, what are we measuring, and in what units will each be recorded?**

---

## Example: identify the variables
:: role=example kp=experiment-design id=factorial-designs-sec1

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

:: role=check kp=experiment-design id=factorial-designs-lesson-check-1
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

:: role=check kp=experiment-design id=factorial-designs-lesson-check-1b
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
:: role=tutorial kp=experiment-design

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
:: role=example kp=experiment-design id=factorial-designs-sec2

An experiment compares **two brands of thermal paste** by measuring how hot a processor runs. Describe a procedure that keeps conditions consistent, so that differences can be credited to the brand.

**The goal.** We want any difference in processor temperature to come from the paste brand, and nothing else.

**What else could change the temperature?** The processor and heat sink, the amount of paste, how tightly the heat sink is clamped, the workload, the room temperature, and how and when the temperature is read.

**The procedure.** Use the **same processor and heat sink** for both brands, cleaned between tests. Apply the **same amount** of paste and the **same clamping force**. Run the **same workload** for the **same time** in the same room, and read the temperature with the **same sensor** at the same moment.

**Why it works.** Now the only difference between the two runs is the paste brand, so a consistent temperature difference can reasonably be credited to the brand.

---

:: role=check kp=experiment-design id=factorial-designs-lesson-check-2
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

:: role=check kp=experiment-design id=factorial-designs-lesson-check-2b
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
:: role=tutorial kp=experiment-design

A good experiment collects numbers in a way that makes the results **believable** and **easy to interpret**. Three design features do most of the work.

- **Randomization:** assign units to treatments at random. This balances out differences we didn't control or even think of (a slightly different batch of material, a machine that runs warm).
- **Consistent measurement:** measure every unit the same way, with the same instrument, at the same time points.
- **Control:** treat the groups the same apart from the factor being studied, so a consistent difference can be linked to that factor.

A fourth feature is **replication**: running each condition several times. **Watch out!** Repeating trials won't make the results identical, because variability never goes away. What replication does is average out random variation and give a steadier picture of the outcome.

When asked why a design gives reliable data, link each feature to its purpose: randomization to a **fair comparison**, consistent measurement to **clear measurement**, and control to **less ambiguity** about the cause.

---

## Example: how a design gives reliable data
:: role=example kp=experiment-design id=factorial-designs-sec3

An experiment compares how fast **two battery chemistries** lose capacity, assigning each chemistry to a separate group of cells under the same charging conditions. Complete the reasoning.

- Assigning cells to the two groups at random helps to ______, which supports a fair comparison.
- Measuring every cell's capacity with the same tester after every 50 cycles gives a ______ measurement.
- Because the groups are treated the same apart from the chemistry, a consistent difference in capacity loss can be linked to the ______.

**Randomization.** Cells differ a little even within one batch. Assigning them at random spreads those differences evenly across both groups, so it helps to **balance out other differences between the cells**.

**Consistent measurement.** The same tester at the same cycle counts means every cell is measured the same way, so the measurement is **consistent**.

**Control.** If the only difference between the groups is the chemistry, then the chemistry is the only remaining explanation for a consistent difference. So the difference can be linked to the **battery chemistry**, which makes the result less ambiguous.

---

:: role=check kp=experiment-design id=factorial-designs-lesson-check-3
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

:: role=check kp=experiment-design id=factorial-designs-lesson-check-3b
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
:: role=tutorial kp=experiment-design

Engineering problems usually have **several** factors. A **factorial experiment** tests every combination of the factors' levels.

With $k$ factors, each at **two** levels (low and high), the number of combinations, or **runs**, is

$$2 \times 2 \times \cdots \times 2 = 2^k.$$

Three factors at two levels give $2^3 = 8$ runs. If each run is repeated $r$ times (**replicates**), the experiment needs $r \cdot 2^k$ trials.

The count doubles with every new factor, so large experiments get expensive fast: 7 factors need $2^7 = 128$ runs. A **fractional factorial** runs only a planned fraction of them. A **half fraction** runs $2^{k-1}$, a **quarter fraction** $2^{k-2}$, and in general a $\tfrac{1}{2^p}$ fraction runs

$$2^{k-p}.$$

Why test combinations instead of one factor at a time? Because factors can **interact**. Two factors **interact** when the effect of one depends on the level of the other. A one-factor-at-a-time study can miss this completely, but a factorial experiment shows it.

---

## Example: counting the runs
:: role=example kp=experiment-design id=factorial-designs-sec4

An engineer studies how **5 factors** of a plating bath (temperature, current density, pH, agitation and additive level) affect plating thickness, each at two levels.

**Full factorial.** Each of the 5 factors has 2 levels, and every combination is tested, so the number of runs is

$$2^5 = 32.$$

**With replicates.** If each run is done twice to average out random variation, the experiment needs $2 \times 32 = 64$ trials.

**Half fraction.** A half fraction uses $p = 1$, so it runs

$$2^{5-1} = 2^4 = 16$$

runs, exactly half of 32.

**Quarter fraction.** A quarter fraction uses $p = 2$: $2^{5-2} = 8$ runs. Each step down halves the cost, at the price of some information about interactions.

---

:: role=check kp=experiment-design id=factorial-designs-lesson-check-4
? A study of a wave-soldering machine varies **4 factors**, each at two levels, and tests every combination once. How many runs does it need?

**Answer:** 16

**Solution:**
**Step:** Recall that a full factorial with $k$ two-level factors has $2^k$ runs, and a fractional factorial that drops $p$ generators has $2^{k-p}$ runs. A full factorial with $k$ factors at two levels has $2^k$ runs. Here $k = 4$, so it needs $2^4 = 16$ runs.

---

:: role=check kp=experiment-design id=factorial-designs-lesson-check-4b
? An experiment has **6 factors**, each at two levels. The team can only afford a **half fraction**. How many runs does it need?

**Answer:** 32

**Solution:**
**Step:** Recall that a full factorial with $k$ two-level factors has $2^k$ runs, and a fractional factorial that drops $p$ generators has $2^{k-p}$ runs. A half fraction is $p = 1$, so it runs $2^{k-p} = 2^{6-1} = 2^5 = 32$ runs, half of the full $2^6 = 64$.

---

## Example: spotting an interaction
:: role=example kp=experiment-design id=factorial-designs-sec5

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

:: role=check kp=experiment-design id=factorial-designs-lesson-check-5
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

:: role=check kp=experiment-design id=factorial-designs-lesson-check-5b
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
# Lesson: recap
:: id=factorial-designs-recap minutes=4 title="Designing experiments: recap"

## Designing experiments
:: role=tutorial kp=experiment-design

Name the **changed variable** (factor) and the **measured outcome** (response). Keep every other condition the same (**control**), assign units at random (**randomization**), measure the same way (**consistent measurement**), and repeat runs (**replication**) to average out random variation.

With $k$ two-level factors, a full factorial has $2^k$ runs and a $\tfrac{1}{2^p}$ fraction has $2^{k-p}$. Two factors **interact** when the effect of one changes with the level of the other.

---

## Example: designing experiments
:: role=example kp=experiment-design

Seven two-level factors: $2^7 = 128$ runs in full, $2^{7-2} = 32$ in a quarter fraction. If longer mixing raises strength by 5 at low speed but by 1 at high speed, mixing time and speed interact.

---
