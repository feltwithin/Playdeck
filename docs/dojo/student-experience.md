# Dojo student experience

Visual language: the existing Brilliant-style system (`@/design-system`, the
recent restyles of TakeAway and the student portal). Mobile-first: most practice
happens on phones. Load `frontend-design` / `emil-design-eng` for the UI work.

Student routes sit next to `/takeaway` under the same `StudentPortalGate`
pattern. (Verify the current portal route conventions in `app/takeaway/layout.tsx`
and `app/student/(portal)` before creating routes.)

| Route | Screen |
|---|---|
| `/dojo` | Course catalog |
| `/dojo/[slug]` | Course map + Continue + exams |
| `/dojo/[slug]/practice` | Practice player (`?kp=` optional) |
| `/dojo/[slug]/review` | Review session |
| `/dojo/[slug]/lesson/[lessonKey]?kp=` | Lesson slice player |
| `/dojo/reports` | My reports |

Add a **"Practice in Dojo"** card to the student's TakeAway class page for each
course linked to that class, and a Dojo entry in the student portal nav.

## 1. Catalog `/dojo`

- **Your courses**: courses linked to the student's classes (show a class-name chip
  per class) plus public courses they have enrolled in. Each card shows KPs passed / total,
  reviews due now, and the next exam with its countdown.
- **Explore**: public published courses they haven't enrolled in. "Start" creates
  `dojoEnrollments`.

## 2. Course map `/dojo/[slug]`

- A big **Continue** button. Its label describes what comes next: "3 reviews due",
  "Keep going: Using the complement", or "Start: Probability at a point".
- **Exams panel** (only if the student's classes have exams for this course): name,
  date, readiness %, weakest 3 KPs, and "≈ 25 min/day to be ready".
- **Topic list**: each topic expands to its KPs as nodes with a status:
  not started (grey, locked icon if prerequisites are unmet), learning (progress ring = P(θ ≥ passB)),
  needs lesson (amber, "Lesson ready"), passed (green; shows a faint ring when R < 0.7),
  relearning (amber). Pending lesson offers show as a banner on the topic.
- Don't show the raw θ anywhere. Progress is shown as the ring.

## 3. Practice player

One item per screen:

- Header: KP title, the progress ring, and an exit button. With a focus group picked, the
  header shows the group's title and "n of m skills passed".
- **Change focus**: **Auto (recommended)**, with what Auto would do next, and, when the course
  offers them, its focus groups (chapters or lectures) with "n/m passed". Finished groups
  show "Done" and can't be picked. Students never pick a single topic. The choice is saved
  on the server. When a group is finished, the screen says "⟨group⟩ is done" with **Back to
  Auto** and **Pick another focus** (engine.md §4b). Without groups, the dialog shows Auto
  only. Below the choices is the **Lesson before questions** switch (Learn First, on by
  default).
- **Learn First card** (engine.md §4c): a new topic opens with "New topic · ⟨KP⟩. A short
  lesson first, about N min: n worked examples, m quick checks." The card has **Start
  lesson** and **Questions first**. After the lesson, a few easier questions on that KP
  come first, then Continue interleaves.
- Item: the prompt (KaTeX). Input: the existing math input. MCQ: the 5 answer tiles reused from
  TakeAway.
- Actions: **Submit**, **Skip**, **I don't know**. "I don't know" is always
  visible. It gets more prominent after 3 skips. A short tooltip on first
  use explains that it counts like a wrong answer and helps Dojo find the right
  lesson.
- After submit: correct/incorrect with the canonical answer, the explanation, and the targeted
  mistake message if a tagged distractor was picked. After "I don't know", show the
  stepped solution (reuse the reveal-block stepper).
- Progress feedback: the ring animates, and a "KP passed!" moment plays on the pass transition
  (keep it tasteful, see emil-design-eng).
- **Lesson offer sheet** (when `offer` is returned): an explanation of why
  ("You've pressed Don't know twice in a row" / "This builds on X"), with
  **Start lesson** and **Keep practicing** buttons. For `review_first`, the primary button is
  "Quick review of X".
- **Lesson didn't help**: show the stepped solution, then the alternative lesson if there is one,
  and the line "Your teacher has been let know you're stuck on this. Keep going
  or take a break." (only if the student belongs to a class; public-only students get no
  TA line).
- **Report a problem** link on every item, both before and after answering (§6).
- Latency: the client grades locally (SPEC decision 6), so correct/incorrect and the
  explanation appear instantly. Only the progress ring, the pass moment and the offer sheet
  wait for `submitAttempt`. The Continue button stays disabled until it returns.

## 4. Lesson player

Reuse `TakeawayLesson` / `LessonBlockRunner` with the sliced block list. Checks
grade locally exactly as TakeAway does. **Nothing about check answers is sent to the
server.** The end card has a single **Continue** button (marks the lesson complete); **Exit** in the header records "not completed". Each block has
a report affordance. Afterwards, return to practice on the same KP (easier items first).

## 5. Review session

The same player in review mode, with a "Review · 4 left" header. It runs through due
cards one item each. A lapse (rule R) shows the recap offer sheet.

## 6. Reporting a problem

The sheet opens from an item or a lesson block:

- Category (radio): **My answer should be marked correct / the answer key is
  wrong** · Typo or formatting · Question is unclear · Display is broken · Other.
- Message (optional, required for "Other", ≤ 1000 chars).
- Auto-attached: the item or block, the attempt (with the student's response) if they
  answered, and the published version.
- On submit: "Thanks, the course author will review this." If the category is
  "answer key wrong" and there is an attempt, the attempt is marked `disputed`. It
  **does not change the rating now**. If the key turns out to be wrong, the re-grade fixes it.
- `/dojo/reports` lists the student's reports with their status. When one is resolved, the student sees a
  badge and the admin's note. If their attempt was re-graded to correct: *"You were
  right: the answer key was wrong. Your progress has been updated."*

## 7. Empty and edge states

- No accessible courses: explain that courses appear when a class links one, and show
  Explore.
- A KP with no items (shouldn't happen once publish validation passes): "No practice yet",
  plus an automatic report to the admin.
- Course archived or unlinked: progress is kept, and the course is hidden until access returns.
- Offline / mutation failure: keep the student's typed response, show a retry button, and never
  lose an answer.
