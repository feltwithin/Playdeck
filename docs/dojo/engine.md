# Dojo engine

All logic in this file lives in **pure TypeScript** under `convex/dojo/engine/`:
no `ctx`, no `Date.now()` (time is passed in), and deterministic
given its inputs (randomness comes from a seeded PRNG passed in). Convex
functions load rows, call the engine, and write the results. The simulation harness
and tests call the same functions.

```
convex/dojo/engine/
  types.ts       engine shapes with plain string ids (KpModel, EngineKp, StoredCard, …)
  grid.ts        GRID, prior, normalise, mean, sd, pBelow, widen
  irt.ts         pCorrect(theta, b, c)
  update.ts      applyAttempt(state, attempt, item) → state
  pass.ts        isPassed(state, kp, settings)
  triggers.ts    evaluateTriggers(ctx) → Trigger | null
  step.ts        stepAttempt / stepLessonCompleted / stepOverride: the ONE transition
                 used by submitAttempt, lesson completion, overrides and replay
  routing.ts     routeLesson(targetKp, graph, states, cards, nowMs) → Offer
  select.ts      pickItem(...), nextActivity(...)
  fsrs.ts        wrapper over ts-fsrs: initCard, gradeCard, review, retrievability, dueAtMs
  retention.ts   exam-aware desired retention, kpReviewDueMs (when a KP's review is due)
  readiness.ts   kpReadiness, topicReadiness, examReadiness, dailyPlan
  replay.ts      replayKp(log) → { kpState, card }
  random.ts      mulberry32, seeded shuffle
  simulate.ts    §13 harness core (CLI and Studio tuning page share it)
  simulateCourse.ts  §13a whole-course harness (learning, forgetting, breaks)
```

Decisions made while building M2 (2026-10-10):
- **Widen** centres the wide component so its mean *on the truncated grid* equals μ.
  Without this, the mean drifts by up to 0.2 near ±2.
- `easyRemaining` decrements on **every attempt** (skips included), not on serve, so it
  replays from the attempt log.
- Lesson completion also resets `consecutiveDontKnow`, so one Don't know straight after a
  lesson isn't already "repeated".
- `dismiss_lesson` moves `needs_lesson → learning`. `reset` keeps `lastAttemptMs`.
- A trigger on a `relearning` KP keeps `relearning` (it doesn't become `needs_lesson`).
- Routing applies "didn't help" to whichever KP the route lands on, if that KP had a
  slice completed within the window.

Decisions made 2026-10-11 (FSRS-native scheduling):
- **FSRS sets every due date.** There are no fixed learning steps, and no hand-set dues
  (the old relearning re-pass +1 day, inferred pass +3 days and `review_first` "due now"
  are gone). Sub-day intervals come from stability (§9).
- **The card is born at the first graded answer**, and every graded answer (practice or
  review) grades it. Only passed KPs are *reviewed*.
- **Reviews mix into learning** in Continue (§4). **Exam-aware retention** brings dues
  forward as an exam nears (§11). Both are read-time only, so replay is unaffected.
- Existing cards were rebuilt by `jobs/reschedule.ts rescheduleAll` (a full replay).

Decisions made 2026-10-14 (engine tuning against the course simulation, §13a):
- **Drift** (§2): θ is no longer fixed. The posterior diffuses before every graded
  update. It changes the fold, so existing states need `rescheduleAll` after deploy.
- **Stale learning KPs** come back through Continue (§4). Before, a KP left in `learning`
  for over 7 days, and its whole subtree, never came back: 26–28% of simulated students
  hit "All caught up" with KPs unpassed.
- **Picking** (§5) uses the posterior-predictive P(correct), ranks on-target items by
  what they tell about the pass/lesson decision, and avoids repeating a worked example.
- **Review order** (§4) prefers the due review that covers the most other due KPs.
- Tried and **not adopted** (no gain, or a cost, in the simulation; spikes/simulation.md):
  informed priors from the student's other KPs (more false passes, no speed-up),
  fractional implicit credit by graph distance (neutral), and practice standing in
  for reviews (`REVIEW_COMPRESSION.practiceCovers`, off: −55% reviews but −3 points
  of retention).
- **Retention, measured the Anki way** (§13a): recall at review is about 95% at the default
  `fsrsRequestRetention` 0.90. Raising the setting barely moves it: 0.97 gives +0.2
  points for +25% reviews. Pass depth does move it: `passProbability` 0.85 gives about 97%,
  at a cost of 4–6 points of course finishing. **The default stays 0.80 / 0.90**; a course
  that wants 95%+ sets `passProbability` 0.85 (§13 gates still pass). Tried and not adopted:
  holding back the FSRS grade of a first review miss until a confirmation review
  (neutral).

## 1. Item response model

```
P(correct | θ) = c + (1 − c) · σ(θ − b)        σ(x) = 1 / (1 + e^(−x))
c = 0.2 for 5-option mcq, 0 for input
b = { 1: −2, 2: −1, 3: 0, 4: 1, 5: 2 }[difficulty]
```

The discrimination is fixed at 1. Difficulty comes only from the author (SPEC decision 3).

## 2. Posterior

- `GRID = [−4.0, −3.8, …, 4.0]` (41 points).
- Prior: discretised Normal(μ₀ = 0, σ₀ = 1.5), normalised.
  KPs with prerequisites start from the same prior. (Shifting the prior from
  prerequisite performance is a later improvement. Don't build it in v1.)
- Update for a graded response:
  `post[i] ∝ post[i] · (correct ? P(θᵢ) : 1 − P(θᵢ))`, then normalise.
  Clamp each entry to ≥ 1e-12 before normalising so it never degenerates.
- `dont_know` = update as **incorrect**, increments `consecutiveDontKnow`.
- `answer` resets `consecutiveDontKnow` to 0.
- `skip` = **no update** and does not count in `nAttempts`. The item is marked seen.
  After 3 consecutive skips in a KP, the player shows the "Don't know" button
  more prominently (UI only).
- Review-mode attempts update the posterior exactly as practice does.

### Drift (decided 2026-10-14)

Students learn while they practise and forget while they're away, so old answers
should weigh less than recent ones. Before every graded update (not before the KP's
first), the posterior is convolved with Normal(0, s) (`grid.ts drift`, `update.ts driftSd`):

```
s² = learnSd² + daySd² · min(days since the last graded answer, maxDays)
learnSd = 0.15, daySd = 0.06, maxDays = 60          (update.ts DRIFT)
```

Mass that would leave the grid stays on its edge. It is a pure function of the log, so
replay is unchanged in shape. In the course simulation it raised the share of students
finishing from 61% to 80% and cut items per pass by 18%, with every §13 target still met
(the near band, the tightest, at 6–9% against 10%).

### Widen (lesson completion, SPEC decision 5)

```
μ = mean(post);  s = max(sd(post), 1.0)
wide = discretised Normal(μ, s + 0.75)
post = normalise(0.5 · post + 0.5 · wide)
easyRemaining = settings.postLessonEasyCount
```

The mean is preserved approximately, and the spread grows. No lesson answers are read.

## 3. Pass rule

```
passB(kp) = 50th percentile of b over active items in the KP (computed at publish)
passed if  nAttempts ≥ passMinAttempts
       and P(θ ≥ passB) ≥ passProbability
       and the latest graded attempt in this KP was correct
```

On the transition to `passed`:
- set `passedAtMs`;
- leave the card alone. It already exists (born at the first graded answer, §9), and
  the passing answer graded it, so FSRS has already set the first review. A student who
  struggled before passing has lower stability and is reviewed sooner;
- if every enabled KP of the topic is passed, show "Topic complete" in the UI.

A passed KP doesn't stop being passed because of a single wrong answer. It only
leaves `passed` through a trigger during review (§6, rule R).

## 4. Choosing what to do next ("Continue")

`nextActivity(uid, course view, nowMs)` returns the first match:

1. **The served item**, if a `dojoServed` row exists. Resuming is stable.
2. **Follow-up review:** a passed KP whose last review was missed gets one more review
   item at once (it decides rule R; it doesn't schedule).
3. **Urgent reviews:** due reviews (`kpReviewDueMs ≤ now`: passed, enabled KPs, at the
   exam-aware retention, §11) whose R is below `recallThreshold` (0.7) or whose topic
   has an exam within 14 days. Exam topics first, then lowest R.
4. **Other due reviews interleave with practice.** If practice is open (the pool below
   isn't empty) and the student's last `REVIEW_RUN = 2` graded attempts were both
   reviews, serve practice. Otherwise serve the first due review. A backlog then
   runs `review, review, practice, …` instead of a wall of reviews before any new
   learning. With nothing to practise, reviews keep coming.

   **Review order** (3 and 4): urgent first, then exam-soon, then the review that
   **covers the most other due KPs** (its due ancestors, which a correct answer
   reviews implicitly, §4a), then lowest R. In the simulation this cut reviews per
   day by about 22% at the same retention.
   `REVIEW_COMPRESSION.practiceCovers` (off) would also let a non-urgent review wait
   while open practice builds on it and its R ≥ 0.8.
5. **Interleaved practice** over a pool of open KPs:
   - the pool is the relearning KPs, then the learning KPs with an attempt in the
     last 7 days (most recent first), then **stale** learning / `needs_lesson` KPs
     (no attempt for 7 days; most recent first), then **frontier KPs** (not started,
     enabled, all prerequisites passed; ordered by nearest-exam membership, topic
     order, KP order). Stale and frontier KPs are added until the pool holds
     `MAX_OPEN_KPS = 3` KPs. A stale KP isn't frontier (it has a state), and
     everything above it waits on it, so it comes back before new KPs open;
   - the **streak** is the KP of the latest attempts and how many answers in a row
     it got (skips and voided attempts don't count; a lesson in between starts a
     new run);
   - with fewer than `INTERLEAVE_RUN = 2` in the streak, stay on that KP;
   - otherwise rotate to another pool KP: a relearning KP first, else one from a
     different topic, else any other, chosen at random (seeded by the student and
     their latest attempt, so the Continue label and the served item agree);
   - a pool of one KP keeps serving it.
6. Otherwise: "All caught up". Show the next review's due time (a countdown when it's
   under a day: FSRS intervals can be hours).

The explicit Review session (`/review`) serves reviews only.

Interleaving (switching KPs every couple of items rather than drilling one KP
until it passes) is deliberate: mixed practice makes the student pick the method
from the problem, and it spaces each KP's items out.

A focus chosen by the student (Change focus, exam focus: `?kp=`) bypasses this
and stays on that KP until it passes. Finishing a lesson only *starts* on its KP
(`?start=`, served once); Continue interleaves from there.

Pending lesson offers are **not** forced into Continue. They stay as a banner on the
KP and topic (SPEC flow: "Do not force the lesson").

The student may also open any enabled KP directly. If its prerequisites aren't passed,
show a soft warning ("Builds on X; practise that first?") and let them proceed.

## 4b. Focus groups ("Change focus")

A course can offer **focus groups**: the author's chapters or lectures, each a set of topics
(studio.md §2.2c). A student picks Auto or one group, never a single topic. The choice is
saved per student and course (`dojoFocus`) and holds until they change it.

With a group picked, `nextActivity` gets `focus` and narrows practice to its **scope**
(`focusScope`, changed 2026-11-02): the group's enabled KPs plus the prerequisites of theirs
that **have shown a gap**: `needs_lesson`, `relearning`, or `learning` touched in the last
week (a routed prerequisite). Untouched earlier KPs stay out and are **assumed known**: in a
focus, a frontier KP waits only on prerequisites that are in scope and not passed. So a late
chapter opens at once instead of at its roots (Lecture 7 of Statistics used to pull in 87
earlier KPs, up to nine levels down). Routing checks the assumption when the student
struggles (§6) or presses "I'm not ready" (§6), with foundation questions on the direct
prerequisites, and goes deeper only under a miss (§7, `assumed`). Passing a group KP credits
its ancestors as usual (§4a). Test on the real graph: `engine/focusReplay.test.ts`. The scope restricts relearning,
learning, stale, frontier and exam-prep KPs. The exam-prep deferral of new topics doesn't
apply, because the student chose. **Reviews stay course-wide** (follow-ups, urgent and
interleaved), so retention keeps working.

When every enabled KP in the group is passed, serving returns `focus_done`, before any review.
The practice screen says the group is done and lets the student pick Auto or another group.
Nothing switches on its own. A `?kp=` / `?start=` KP wins over the group. A group that is
deleted or turned off falls back to Auto.

## 4c. Learn First (decided 2026-10-23)

A student setting (`dojoStudentSettings.learnFirst`, unset = **on**, switch in Change
focus). Novices learn more from a worked example before practice than from failing first,
so a new KP opens with its lesson. Off, the flow is §4–§6 unchanged. `nextActivity` gets
`learnFirst: { lessonKpIds, passMinAttempts }`. `lessonKpIds` holds the KPs whose topic has
an enabled `full` lesson.

1. **Only new KPs.** When the practice pick is a frontier KP in `lessonKpIds`, Continue
   returns `{ kind: "lesson" }`. `serveNext` returns the card (KP, lesson key, ≈ minutes,
   examples and checks in the KP's slice) and writes **no** `dojoServed` row. An empty
   slice falls back to practice. Started, passed and inferred KPs keep the usual flow, and
   help mid-practice is still the section offer (§6–7).
2. **Reviews first.** While any review is due, it is served before the lesson.
3. **One fresh KP at a time.** A KP is *fresh* when it is `learning`, has a completed
   lesson, and has fewer than `passMinAttempts` graded answers. While one is fresh, no
   frontier KP joins the pool, and otherwise at most one does. Gating on answers rather
   than on a pass means a stuck student still reaches the next lesson. Rules A–C catch them.
4. **Easier items in a row.** A pool KP with `easyRemaining > 0` (the
   `postLessonEasyCount` items after a lesson) is served before rotating.
5. **Questions first.** The card's second button serves the KP once (`serveNext({ kpId })`).
   The answer gives the KP a state, so it is no longer frontier and the card doesn't return.
   Rule A stays the safety net.

Lesson progress from the card is recorded with `triggerReason = learn_first`.
`byRecent` counts a finished lesson as touching a KP (`lastAttemptMs ??
lastLessonCompletedMs`), so a KP between its lesson and its first answer isn't dropped
from the pool.

A typical hour, with about 2 reviews due: reviews (≈5 min) → lesson 1 (≈14 min, with ~6
checks) → 3 easy items → interleaved practice until KP 1 has 5 answers → lesson 2 → its
easy items. That is roughly 45% lessons and 55% questions, 2 new KPs, and retrieval
throughout.

## 4a. Implicit credit

Every new student starts at the roots and passes each one (`passMinAttempts` answers)
before anything above opens. There is no placement or test-out: a single answer is too
weak evidence to credit a whole subtree (a lucky guess marked everything below it as
known, and implicit reviews then kept it that way). Credit instead flows from evidence
the student produces: passing a KP in practice.
Reviews and routing (§6–7) catch anything the credit got wrong. Code:
`engine/credit.ts`, `engine/probe.ts`, `lib/credit.ts`.

**Inferred pass** (override `inferred_pass`, actor = the student):
- applies only to a KP that is not started or `learning`. A pending lesson
  (`needs_lesson`) or a lapse (`relearning`) is real evidence of a gap and wins;
- sets `status = passed`, `inferred = true`, and, if the KP has no card yet, creates
  one graded `Good` at `now` (FSRS puts the first review a few days out). A KP that
  was being learned keeps its card, with its FSRS due;
- `inferred` clears on the KP's next graded answer. A miss in review fires rule R as usual.

**When credit flows:**
- a KP passes in practice → every transitive prerequisite gets `inferred_pass`.

**Implicit review** (override `implicit_review`): a correct answer on a KP grades
`Good` the card of every passed prerequisite (transitive) whose review is **due**
(`kpReviewDueMs`, exam-aware). Practising
above a KP keeps it fresh, so passed roots don't come back as a pile of direct reviews.

## 5. Picking an item within a KP

```
target = easyRemaining > 0 ? postLessonTargetSuccess   (0.8)
       : mode == review    ? 0.85
       : effective targetSuccess                       (0.7)
candidates = active items in KP
  minus items attempted by this uid in this KP in the last 30 days
  minus lesson-exposed items (dojoExposures) — unless that leaves < 3
  if empty: allow items attempted > 3 days ago; if still empty: any active item
pred(item)  = Σ post[i] · pCorrect(θᵢ, item.b, item.c)     (posterior-predictive)
score(item) = |pred(item) − target|
            + 0.05 if item.sectionKey = the last attempted item's sectionKey
if the best score > 0.15: candidates = active items in KP
  minus the 5 items this uid attempted most recently in this KP (unless that leaves none),
  and rescore (repeat an on-target item rather than serve a far-off one)
practice on an unpassed KP (not review, not exam prep):
  band = candidates scoring within 0.05 of the best
  rank the band by decisionInformation (below), keep the top 3
otherwise: keep the 3 lowest scores
pick uniformly at random among those 3 (seeded by uid+servedAtMs)
```

`decisionInformation(item)` is the expected drop in entropy of the two decisions the
engine makes about the KP, P(θ ≥ passB) (pass) and P(θ ≥ entryB) (rule C), from one
answer to the item. On-target items near the bar the student is closest to are the most
informative.

Why the predictive: P(correct) at the posterior mean overstates certainty when the
posterior is wide (a new KP), so early items came out too hard or too easy. Together
with the information ranking it cut the lessons offered to students already at passB
from 11% to 9%, and the near band's trigger share from 9.1% to 6.0%.

When an item is served after a lesson completion, decrement `easyRemaining`. Record
`afterLessonId` on the attempt while `easyRemaining > 0`, and on up to 5 attempts
after completion in any case (needed for analytics §12).

The client shuffles MCQ option order per serve, seeded by `servedAtMs`, and always
sends the **canonical** index.

## 6. Triggers

Evaluate after every graded attempt (not after skips). Practice mode uses the first
matching rule:

| Rule | Condition | `triggerReason` |
|---|---|---|
| **A. New topic** | `dont_know` on the student's **first** attempt in a KP with no completed lesson slice for it | `new_topic` |
| **B. Repeated report** | `consecutiveDontKnow ≥ 2` | `repeated_dont_know` |
| **C. Model estimate** | `nAttempts ≥ 3` and `pBelow(post, kp.entryB) ≥ 0.7` | `model` |

**"I'm not ready"** (`not_ready`, decided 2026-11-02): a button on the Learn First card and
inside a lesson. `practice.notReady({ courseId, kpId })` runs routing (§7) from that KP as
a trigger would, with no attempt. It returns one of: a foundation question, served at once;
a prerequisite's lesson (left pending on that KP; a lesson left this way is abandoned, so
its offer stays pending); `review_first`; or `ready` when nothing below is missing. Then no
offer row or "didn't help" flag is written, and the student goes on with the KP's lesson.

`entryB` = 25th percentile of b over active items in the KP (computed at publish).
`pBelow = Σ post[i] for GRID[i] < entryB`.

Review mode adds:

| Rule | Condition | Effect |
|---|---|---|
| **R. Review lapse** | `dont_know`, **or** two consecutive incorrect review attempts on the KP | status `passed → relearning`; offer the `recap` lesson slice (or `full` if no recap); reason `review_lapse` |

When a rule fires, set `status = needs_lesson` (or `relearning`), then run
routing (§7). Store the result in `pendingLessonId` / `pendingTriggerReason`, and
insert a `dojoLessonProgress` row with `status = offered`. Don't create a duplicate offer if
an identical one is already `offered`.

Thresholds come from course settings (content-format.md §5).

## 7. Prerequisite routing

```
routeLesson(target):
  for p in prerequisites(target) (DFS, memoised):
     if status(p) != passed:
         if probed[p] == correct:       continue
         if p not probed and probeable(p) and probesLeft > 0:
             return { kind: "probe", kpId: p, then: target }
         return routeLesson(p)  with reason routed_prereq
     if card(p) and R(p, now) < recallThreshold:
         return { kind: "review_first", kpId: p, then: target }
  lesson = recap if target.status == relearning and recap exists else full
  return { kind: "lesson", lessonId: lesson, kpId: target }
```

### Foundation questions (decided 2026-10-11)

"Unpassed" often only means "never practised", so routing doesn't send the
student to a prerequisite's lesson on that alone. It first **asks one
question** on the closest unpassed prerequisite p. This is a local version of
placement.

- `probeable(p)`: p is not started or plainly `learning` (a KP with
  `needs_lesson` or `relearning` is a known gap), it is enabled, and it has an
  active item. Items are picked like placement items (`pickPlacementItem`, near
  `passB`, not recently attempted).
- `submitAttempt` writes the question as the **next `dojoServed` row**, with
  `probe: { targetKpId, reason, results }`, and returns
  `{ kind: "probe", kpId: p, thenKpId: target }`. The UI shows no panel, only
  "Next: a quick question on p, which target builds on" and Continue. A focus
  on the target resumes the question.
- The answer is a real practice attempt on p (`dojoAttempts.probe = true`). In
  `stepAttempt`, a miss or `dont_know` is trigger `routed_prereq` on p, and a
  right answer triggers nothing.
- Then routing runs again **from the target**, with the answers so far:
  - Right: p is skipped. The next unpassed prerequisite gets a question, or the
    target's own lesson is offered with its original reason.
  - Missed: routing descends into p. p's own unpassed prerequisites get
    questions, then p's lesson is offered.
- At most `MAX_PREREQ_PROBES` (3) questions per trigger. After that, or with
  nothing to ask, routing falls back to deepest-first lessons. In a focus group,
  an untouched KP outside the group with no question left is **assumed**
  (`RoutingInput.assumed`): skipped, not followed down (§4b). A known gap is
  never assumed.
- A skipped question ends the chain without an offer.
- A lesson routed to a KP other than the one answered is stored as **that
  KP's** pending lesson, because lesson completion clears it there.

- `review_first` writes nothing. "Quick review of X" calls
  `serveNext({ kpId: X, review: true })`, which serves X in review mode now: an early
  review, which FSRS handles natively (elapsed < interval). The card's due is never
  edited by hand.
- Disabled KPs are still routing targets (data-model.md §2).
- The UI explains the route after a missed foundation question: *"Learn
  Probability over an unbounded interval first. Using the complement builds on
  it, and that question shows it needs a lesson."*

### The lesson slice for a KP

Serve, in source order:
- every **untagged** (general) `tutorial` block, **only if** the student has never
  completed any slice of this lesson;
- every `tutorial`, `example` and `check` block tagged with the target KP.

A tutorial tagged with a KP is that KP's explanation, so it is served in that KP's slice
(every time, not only the first), right before the KP's example and checks. Tag
every explanation, and keep untagged tutorials for a short general intro.

**The section for a missed item.** When the item behind the offer names a worked
example (`section=`, content-format §4), the offer carries it as `sectionKey` and the
player opens on that **section** of the slice: everything the KP teaches since the
previous example's checks, the example, and the checks after it (`lessonSection`). Which
item counts:
- a lesson on the KP just answered (a missed foundation question included): that item;
- a lesson on the KP a foundation question was asked for: the item that fired the trigger
  (carried on the served probe);
- anything else (a deeper prerequisite): no section, the whole slice.

The student can still take the whole lesson, before starting or at the section's end.
Completing a section completes the lesson for the KP (§8), with exposures for the
section's checks only. A section the lesson no longer has falls back to the slice.

Disabled lessons (overlay) are skipped. If the full lesson is disabled, fall back
to an alternative lesson. If there is none, go straight to the "lesson didn't help" path.

### "The lesson didn't help" path

If a trigger fires on a KP and the student **completed** a slice for that KP
within `lessonRepeatWindowDays` (7):

1. Don't offer the same lesson again.
2. Show the full worked solution (`solutionSteps`, or the explanation if there are none) of
   the item just answered, step by step.
3. Offer an `alternative` lesson slice if one exists and hasn't been completed in
   the window.
4. Upsert a `dojoFlags` row (`stuck_after_lesson`). If one is open for
   `(uid, kpId)`, bump `lastTriggerMs` and `triggerCount` instead.

## 8. Lesson lifecycle

- `offered → started` when the student opens it, then `completed` ("Mark complete")
  or `not_completed` ("Not completed").
- `completed`: apply **widen** (§2), clear `pendingLessonId`, set status
  `learning` (or keep `relearning`), and record exposures for any `check` blocks with
  ids. This is the only server effect. No answers are recorded.
- `not_completed` / "Keep practicing": the offer stays pending and appears as a
  banner. If a trigger fires again, the offer is shown again.

## 9. FSRS

Use the `ts-fsrs` npm package (pin the version; verify it runs in the Convex default
runtime, which it should because it is pure TS). One card per `(uid, kpId)`.

- **FSRS schedules every interval** (decided 2026-10-11, replacing the 2026-10-10
  short-term steps). The scheduler has `learning_steps: []`, `relearning_steps: []` and
  `enable_short_term: true`, so there are no fixed `1m, 10m` steps. Same-day answers
  update stability with FSRS-6's short-term formula (w17–w19). ts-fsrs rounds intervals
  up to a whole day, so when `S · intervalModifier` is under a day, `reviewCard` sets
  `due = now + that exact fraction`. A day or more keeps ts-fsrs's fuzzed whole-day due.
  With default weights: a first `Again` ≈ 5 h (S = w0 ≈ 0.21 d), a typical lapse
  ≈ 15 h, a fresh `Good` ≈ 2–3 days.
- **Create** at the KP's **first graded answer** (`gradeCard`): an empty card graded
  with that answer. Then **every graded answer grades it**, practice or review:
  correct → `Good`, incorrect / `dont_know` → `Again`. Skips don't grade. While the KP
  isn't passed, the card is memory state only. It never queues a review, because only
  passed KPs are reviewed (`kpReviewDueMs`).
- Always pass `now` explicitly, never ts-fsrs's default `new Date()`. Fuzz is on,
  and its seed comes from review time and card state, so replay is deterministic
  (Spike S3).
- **Review mode** serves one item at review target 0.85, then grades the card as above.
  An incorrect answer also gets one more review item on the same KP at once (the
  follow-up, §4). Two consecutive incorrect answers, or a `dont_know`, fire rule R.
  A skip gives no grade and another item is served (max 2 skips per review).
- `requestRetention` = effective `fsrsRequestRetention` (default 0.9). This is what the
  stored `dueMs` is computed at. Exams can raise it at read time (§11).
- `R(kp, t)` = the FSRS forgetting curve at `t` with **fractional** elapsed days. ts-fsrs's
  `get_retrievability` floors to whole days, so it isn't used. It is 0 if there is no card.
- `dueAtMs(card, r)` = when R falls to `r`.

## 10. Replay (answer-key fixes, voids, overrides)

The student model for `(uid, kpId)` is a fold:

```
events = merge by time:
  attempts (not voided)            → applyAttempt (uses the stored `correct`)
  lessonProgress status=completed  → widen
  overrides                        → mark_passed: status=passed + card init
                                     reset: posterior=prior, status=learning, delete card
                                     dismiss_lesson: clear pending offer
                                     inferred_pass: §4a (status=passed, inferred, card if none)
                                     implicit_review: card graded Good (§4a)
replayKp(events, kp, settings) → { kpState, card }
```

Triggers are re-evaluated during the replay only to recompute `status` and
`consecutiveDontKnow`. **Replay never creates new lesson offers or flags.** It also
leaves existing offers and flags alone: they are history.

**Answer-key fix flow** (studio.md §2.4): when publish detects that `answerHash` changed
for an item that has attempts, the admin confirms "Re-grade N attempts". Then:
1. Studio grades the stored responses **in the admin's browser** with
   `features/dojo/grade.ts` against the new key, the same code students use. It sends
   the results in batches to the admin-guarded mutation `regradeItemBatch`
   (`{ attemptId, correct, mistake? }[]`), which updates `correct`, `answerHash` and `mistake`;
2. the final batch schedules `replayKp` for every affected `(uid, kpId)`, in batches with
   `ctx.scheduler.runAfter(0, …)`, following the guidelines' continuation pattern;
3. it notifies the students whose attempt flipped from incorrect to correct (in-app).

## 11. Readiness and the daily plan

### Exam-aware retention (`retention.ts`)

As an exam nears, its KPs should be reviewed at a higher desired retention, so reviews
land before the exam. FSRS memory state (S, D) doesn't depend on desired retention;
only the due time does. So the boost is applied **when reading dueness**, never stored:

```
examRetention(exam, t) = base + (EXAM_RETENTION − base) · (1 − (exam − t) / 14 days)
                         within 14 days before the exam, else base   (EXAM_RETENTION = 0.95)
desired(kp, t)         = max(base, examRetention over exams covering kp's topic)
kpReviewDueMs(kp)      = passed KPs only: min(card.dueMs, dueAtMs(card, desired))
```

Continue, the review header, the course page's due count, implicit reviews and the
daily plan (`reviewsUntil` with the exam) all read dueness through it. Adding, moving or
deleting an exam changes nothing stored, so replay is unaffected.

Per KP, for an exam at time `T`:

```
status passed      → R(kp, T)  (FSRS projected forward, assuming no more reviews)
needs_lesson       → 0          ("Needs lesson")
learning/relearning→ 0.5 · P(θ ≥ passB)   (partial credit, shown "In progress")
not started        → 0
```

Topic readiness = **min** over its enabled KPs (default) or the mean weighted by KP item
count (`aggregation = weighted`). Exam readiness = the weighted mean of topic readiness using the
exam's topic weights. Show it as a percentage plus a list of the weakest KPs.

Until there's enough evidence, show "Unsure" instead of a number (`examConfidence`):
at least half the exam's KPs started and 20 attempts in total. A pass with no attempts
(implicit credit, a test-out) counts as started and as one attempt.

Daily plan for an exam:

```
remaining minutes =
    Σ unpassed KPs in exam topics:  estAttemptsToPass(state) × 2.5 min
  + Σ pending lessons:              lesson.estMinutes
  + expected reviews until T:       Σ passed KPs' cards in exam topics × reviews_until(T) × 2 min
                                    (reviews_until uses the exam-aware due)
estAttemptsToPass = max(passMinAttempts − nAttempts, 0) + 3·(1 − P(θ ≥ passB)) · 5   (rough; label "≈")
minutes per day = remaining / max(daysLeft, 1)
```

The constants (2.5 min per item, 2 min per review) are course settings later.
Hardcode them in `readiness.ts` for now with a TODO.

### 11a. Exam prep (consolidation)

`passed` is a gate (unlocks dependents, grants implicit credit). It says nothing about
how many different problems a student has solved, which is what an exam rewards. So
with an exam coming, a passed KP in the exam's topics gets more practice:

```
prep KPs = enabled, passed KPs whose topic is in an exam within EXAM_PREP_MS (30 days),
           short of their target:
             solved (distinct items answered correctly since passing) < EXAM_EXPOSURE_TARGET (8)
             and tried (graded attempts since passing) < EXAM_PREP_MAX_TRIED (16)
order    = nearest exam first (a later exam's KPs wait), then lowest R on that exam's
           day, then fewest solved
```

- Place in Continue. With an exam in the prep window, new KPs **outside** the exam's
  topics are deferred:
  1. reviews
  2. relearning and learning
  3. the exam topics' frontier
  4. exam prep
  5. the other frontier
  6. `caught_up`

  Without an exam in the window, nothing is deferred. Change focus still opens any topic.
  Prep is served as `Activity.kind = "consolidate"`.
- Fully mixed: prep rotates to another KP after every item (`choosePracticeKp` with a run
  of 1, not `INTERLEAVE_RUN`). An exam asks which method to use, not just how to use it.
- Items aim at `EXAM_PREP_TARGET` (0.65) via `pickItem`'s `targetOverride`, with the usual
  30-day no-repeat, so the student meets different variants. A focus (`?kp=`) on a passed
  KP in the window is prep too.
- Misses don't count toward `solved`, so a struggling student keeps getting problems until
  the `tried` cap. The miss also grades the card `Again`, which brings an urgent review and,
  on a second miss, rule R.
- Answers are ordinary `practice` attempts on a passed KP: the posterior updates, a miss
  never leaves `passed` (`stepAttempt`), and there is no pass moment. The served row
  carries `examPrep: true` for the UI. Attempts carry no new mode.
- FSRS: a **correct** practice answer on a passed KP less than half way through the
  card's interval (`EARLY_PRACTICE_SHARE`) is not graded, so extra early practice can't
  push the next review out. A wrong answer is always graded `Again`. Replay applies the
  same rule since it goes through `stepAttempt`.
- Exposure is derived from `dojoAttempts` (`loadExamExposure`), so nothing is stored and
  replay is unaffected.
- Finite on purpose. When every KP of the nearest exam is passed and prepped
  (`examReadyOf`), `caught_up` carries `examReady`. The screen then says "Ready for
  Midterm in 4 days" and offers **Keep practising**: `serveNext`/`advance` with
  `extraPrep`, which serves prep past the target with no end.
- UI. `getCourse` returns `examPrep` (`examPrepProgress` for the nearest exam: title,
  problems solved over the target, KP ids in scope, KPs left, all passed).
  - While a prep item is on screen, the practice header shows "Midterm prep · 14/32".
  - The first prep item of a visit carries a one-line banner saying what changed.
  - The /dojo Quest card shows "Prep 14/32". Once the weakest KP is passed, it links to
    Continue instead of a fixed `?kp=`.
- Not done yet: weighting the target by the exam's topic weights.

## 12. Lesson analytics

For each completed lesson slice (`dojoLessonProgress` completed), compare the
student's success rate on the **5 graded attempts before `offeredAtMs`** in that KP with the
**5 graded attempts tagged `afterLessonId`**. Aggregate per lesson:
n students, mean before, mean after, mean delta, and the share of students who later passed
the KP within 14 days. Compute it in an internal query that Studio pages through. It is not
materialised in v1.

## 13. Simulation harness (`scripts/dojo-simulate.ts`, run with `pnpm tsx`)

Synthetic student = true θ\* per KP, behaviour policy (`honest`: presses Don't
know when P(correct | θ\*) < 0.25; `stubborn`: never presses it), and
a lesson effect (θ\* += Δ on completion, Δ ~ U(0.3, 1.2)). The item bank is the real
published items of a KP (loaded from a JSON export), or a synthetic bank.

Must report, for the given settings:
- students with θ\* < entryB − 0.5: median attempts until a trigger fires (target ≤ 5);
- students with θ\* ∈ [passB − 0.3, passB): the share that ever trigger (target ≤ 10%);
- students with θ\* ≥ passB + 0.5: median attempts to pass (target ≤ 7);
- false passes: the share of passes with θ\* < passB − 0.5 (target ≤ 5%).

M2 results and the settled proposals: `docs/dojo/spikes/simulation.md`.

Studio's Tuning page (studio.md §2.7) runs the same code in the browser, because the engine
is pure TS.

## 13a. Course simulation (`scripts/dojo-simulate-course.ts`, `pnpm dojo:simulate-course`)

§13 checks one KP with a fixed θ\*. The course harness (`engine/simulateCourse.ts`) drives
whole courses through the same calls the app makes: `nextActivity`, `pickItem`,
`stepAttempt`, routing, lessons, implicit review and inferred credit.

- **Course:** synthetic (6 topics × 4 KPs, a prerequisite chain plus random extra edges, 25
  items per KP), or a real export (`--graph course.json`).
- **Student:** an ability g ~ N(0, 1). Each KP's skill starts at passB − 1 + g + N(0, 0.6),
  grows by 0.06 per item and by U(0.3, 1.2) per lesson (less for repeats), and fades
  between uses (up to 1.5, at a rate set by a stability that grows with spaced, successful
  use). Answering a KP also uses its prerequisites, less per hop. The student presses
  Don't know below P = 0.25, studies 15 items on 85% of days, and 40% of students take
  one 7–16 day break.
- **Metrics:**
  - share finishing the course in 90 days, and the median day;
  - graded items per KP passed;
  - review items per study day;
  - false passes;
  - lessons offered to a student already at passB;
  - students stranded by "All caught up" with KPs unpassed;
  - **recall at review**: the share of reviews served while the true skill was still at
    passB. This is the number Anki calls "true retention", and what `fsrsRequestRetention`
    aims at;
  - review answers correct, and the FSRS-predicted R at those reviews, with a calibration
    table (predicted R against the true at-bar share, in 0.05 buckets);
  - **mastery kept**: the share of passed KPs still at passB, sampled every study day;
  - bar-item score (P(correct) on a passB item) over passed KPs and over every KP on the
    last day. A student exactly at the bar scores 50% on it, so it isn't a retention
    figure;
  - true skill above passB at the pass.
- **Flags:** `--retention` and `--pass-probability` override the settings for a sweep;
  `pnpm dojo:simulate --pass-probability` checks the §13 gates at the same value.
- **Reading review accuracy:** a review item is aimed at 85% success (§5
  `REVIEW_TARGET`), so the share of review answers correct stays near 90% whatever the
  memory. Recall is judged by recall at review and mastery kept, not by review accuracy.

Results: spikes/simulation.md, "Course simulation".

## 14. `submitAttempt` (one mutation, one transaction)

```
args: { courseId, itemId, responseType, response?, correct?, answerHash }
   (the client already graded with features/dojo/grade.ts; SPEC decision 6)
1  uid = requireUser; check rate limit; view = effectiveCourseView(uid, courseId)
2  served = dojoServed(uid, courseId); require served.itemId == itemId
3  item = get(itemId); kpState = get-or-prior(uid, item.kpId)
4  correct: answer → args.correct (required, with response); dont_know → false; skip → undefined
   mistake: mcq → item.options[response.index].mistake (server-derived)
5  insert dojoAttempts (with response and the client's answerHash); patch dojoItemStats
6  kpState' = applyAttempt(kpState, attempt, item)       (engine)
7  graded → card' = fsrs grade (created on the first graded answer)
   if mode=practice and isPassed(kpState') → pass transition
8  trigger = evaluateTriggers(...) ; if trigger → routing → offer / flag
9  write kpState', card'; delete dojoServed
10 return { kpProgress: { status, pPass }, offer?: Offer, flagCreated: boolean }
```

Feedback (correct/incorrect, canonical answer, explanation, mistake message, solution
steps) is shown by the client straight away from the item it already holds. It doesn't
wait for the round trip. Only the progress ring and the offer sheet wait for the server.

`serveNext({ courseId, kpId?, review? })` is a separate mutation. It picks via §4/§5,
writes `dojoServed` and returns the **full** item, answer key included.
