# Dojo — Specification

Status: ready for implementation · Owner: Josh Trung · Last updated: 2026-10-10

Dojo is PlayDeck's adaptive practice mode, modelled on AoPS Alcumus and Math
Academy. Students pick a course (Calculus, Algebra, …), practise one problem at
a time, and the system tracks what they know at the level of **knowledge
points (KPs)**. When a student shows they don't know a KP, Dojo checks the
prerequisites and offers a short lesson for the right gap. Spaced revie=ws keep
passed KPs from fading before exams. Students who stay stuck reach a teacher
through an inbox. Students can report broken questions.

This folder is the contract that implementing agents build against. Read this
file fully, then the section files your task touches.

| File | Contents |
|---|---|
| [content-format.md](content-format.md) | Course Markdown: topics, KPs, lessons, practice items, templates |
| [data-model.md](data-model.md) | Convex tables, indexes, invariants |
| [engine.md](engine.md) | Rating model, pass rule, item selection, triggers, prerequisite routing, FSRS, readiness, replay |
| [student-experience.md](student-experience.md) | Student routes, practice/lesson/review players, reports |
| [studio.md](studio.md) | Admin Studio, teacher class settings, TA inbox, report queue |
| [authoring-skill.md](authoring-skill.md) | The new `playdeck-dojo` Claude skill |
| [build-plan.md](build-plan.md) | Milestones, task breakdown, acceptance criteria, risks |
| [forks.md](forks.md) | Course forks: live parent content, additions, disables, shared progress |

---

## 1. Decisions already made (do not re-litigate)

1. **Scope:** the whole design ships as v1: rating engine, "Don't know",
   lesson triggers, prerequisite routing, FSRS reviews, exam readiness, daily
   plan, templates, lesson analytics, TA inbox, student reports, Studio. The
   build is staged in milestones (see build-plan.md), but the release covers all of it.
2. **Unit of tracking is the KP**, not the topic. A topic is a group of KPs.
   Rating, FSRS cards, lessons-on-trigger and readiness are all per KP.
3. **Rating model:** Bayesian grid posterior over ability θ, 2-parameter
   logistic with a guessing floor for MCQ. **Item difficulty is set by the author**
   (1–5) and is never fitted from data in v1. Item stats are collected for
   humans to read.
4. **Only practice and review attempts give the model feedback.** Lessons never
   do. Lesson checks are graded in the browser and never sent to the server.
   The server only records lesson status and which items the student was exposed to.
5. **"Widen uncertainty" on lesson completion** is the chosen option. Completing
   a lesson keeps the posterior mean and increases its spread. No lesson
   answers are used.
6. **Practice and review are graded in the browser.** The served item ships with
   its answer key, so feedback is instant (`features/dojo/grade.ts`). The server stores the
   raw response and the client's result. A student who forges `correct` only hurts their
   own model (build-plan.md risks).
7. **Content format = TakeAway lesson Markdown + Dojo annotations**, parsed by
   the existing TakeAway block parser. It is authored with a **new
   `playdeck-dojo` skill**, not the existing `playdeck-takeaway` skill.
8. **Ownership:** the **admin owns all course content** (single source of
   truth). **Teachers own per-class overlays** on a linked course: they can turn
   topics, KPs and lessons on or off, set exams with dates and topic weights, and
   adjust a small whitelisted set of pacing settings. Teachers never edit
   course content.
9. **Access:** a student sees a course if it is linked to a TakeAway class
   they belong to, **or** if the course is marked public.
10. **Progress is per student per KP, independent of class.** Two classes
    linking the same course share one progress record. Overlays only filter
    what is visible and set deadlines.
11. **TA inbox:** a full inbox (flags, evidence, resolve with note,
    hot-spot view), routed to the teacher of the student's class(es) and
    visible to the admin.
12. **Student reports** of content mistakes go to the admin's report queue.
    Teachers of the reporting student's class can see them (read-only).

## 2. Roles

| Role | Who | Identity check (server-side) | Can |
|---|---|---|---|
| **Admin** | Josh (and any other uid you list) | `tokenIdentifier` ∈ Convex env `DOJO_ADMIN_UIDS` (comma-separated). Implemented as `requireDojoAdmin(ctx)` in `convex/dojo/lib/access.ts`. **Do not reuse `lib/admin/guard.ts`**: it only works on Clerk dev instances. | Everything: courses, content, publish, reports, all inboxes, overrides, tuning, simulation |
| **Teacher** | Owner of a TakeAway `classes` row | `classes.ownerId === uid` | Link/unlink published courses to their classes; edit that class's overlay and exams; view class progress; work the inbox for their students; see reports filed by their students; apply per-student overrides for their students |
| **Student** | Any signed-in user | `requireUser` | Practise courses they can access; read lessons; report problems; see their own reports |

Never accept a uid as an argument for authorization (Convex guidelines).

## 3. Glossary

- **Course**: an admin-owned curriculum, e.g. "Calculus I". Has a slug.
- **Topic**: a chapter-sized group of KPs, e.g. "The Binomial Distribution".
- **KP (knowledge point)**: one method a student can have or lack, e.g.
  "Using the complement". Has prerequisite KPs (any topic in the same course).
- **Lesson**: a sequence of TakeAway blocks for a topic. Each block is either
  general (an untagged tutorial) or tagged to one KP (tutorial, example, check). Kinds: `full`,
  `recap`, `alternative`. Dojo serves a **KP slice** of a lesson (see engine.md §6).
- **Item**: a gradable practice question tagged to one KP, with difficulty
  1–5. Formats: `input` (typed math, preferred) or `mcq` (5 options).
- **Template**: a parametrised item that expands into many concrete items at
  publish time.
- **Attempt**: one graded response to an item in `practice` or `review` mode.
  The response type is `answer`, `skip` or `dont_know`.
- **KP state**: per student per KP. Holds the posterior and a status (`not_started`,
  `learning`, `needs_lesson`, `passed`, `relearning`).
- **Card**: the FSRS memory state of a passed KP for a student.
- **Overlay**: a teacher's per-class settings on a linked course.
- **Fork**: a course built on a parent course. It reads the parent's published content live,
  adds its own topics and extension sources, and turns parts off. Progress is shared (forks.md).
- **Flag**: a TA-inbox entry: "student X is stuck on KP Y after a lesson".
- **Report**: a student's claim that some content is wrong or unclear.

## 4. System overview

```
           admin                         teacher                      student
             │                              │                            │
   Studio: edit topic Markdown       Class Dojo settings             /dojo catalog
             │ publish                      │ overlay, exams             │
             ▼                              ▼                            ▼
   ┌──────────────────┐  compiled   ┌──────────────────┐        ┌──────────────────┐
   │ dojoTopicSources │ ──────────▶ │ topics, KPs,     │ ◀────── │ practice / review │
   │ (draft Markdown) │  (publish)  │ lessons, items   │  serve  │ lesson player     │
   └──────────────────┘             └──────────────────┘        └──────────────────┘
                                             │                            │ submit
                                             ▼                            ▼
                                    ┌───────────────────────────────────────────┐
                                    │ engine (pure TS): posterior update, pass, │
                                    │ triggers, routing, item pick, FSRS        │
                                    └───────────────────────────────────────────┘
                                             │ writes
                       attempts · kpStates · cards · lessonProgress · flags · reports
```

Key architectural rules:

- **The engine is pure TypeScript** (`convex/dojo/engine/*`) with no `ctx`. Convex
  functions call it, the simulation harness calls it, and tests call it. Every
  student-model quantity must be computable by folding over the attempt and lesson-event
  log, because answer-key fixes are applied by **replaying** that log (engine.md §10).
- **Published content is immutable per version except for retire and pause flags.**
  Items have stable author keys. Attempts reference item ids, and an item row's
  answer may only change through the answer-key fix flow, which re-grades.
- **Answer keys ship with the served item** (decision 6) and nowhere else: only
  `serveNext` returns a key, and only for the one item it just picked. Studio and
  catalog queries never return keys.

## 5. Existing code to reuse

| Need | Reuse |
|---|---|
| Block parsing (content / mcq / input / reveal) | `features/takeaway/parse-lesson-blocks.ts` |
| Block rendering + lesson player UI | `features/takeaway/render-lesson-blocks.ts`, `components/lesson-block-runner.tsx`, `components/takeaway-lesson.tsx` |
| Typed math answers + equivalence grading | `features/math-input/answer.ts`, `features/math-input/math-equivalence.ts` (`gradeInput`) |
| Math input UI | `features/math-input/components` |
| Classes and membership | `classes`, `classMembers` tables; `convex/takeaway.ts` |
| Auth helpers | `convex/lib/identity.ts` (`requireUser`, `fail`) |
| Design system | `@/design-system`, existing Brilliant-style restyle |

`gradeInput` runs in the browser and lazy-loads Compute Engine. It never runs
in Convex (Spike S1 was dropped, build-plan.md).

## 6. Out of scope for v1

- Statistical calibration of item difficulty (stats are shown, not fitted).
- Cross-course prerequisites.
- Gamification beyond progress display (no XP, leagues or streak rewards).
- Teacher-authored content. (Forks of courses are in scope since 2026-10-10, admin-authored:
  forks.md.)
- Notifications outside the app (email or push). In-app badges only.
- Importing the external `## Type: Title (id=…, exampleId=…)` lesson format.
  An importer can come later. Content is authored with the new skill.
