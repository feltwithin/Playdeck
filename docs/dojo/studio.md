# Dojo Studio (admin) and class settings (teacher)

There are two surfaces with one shared component library (`features/dojo/studio/`):

- **Admin Studio** at `/studio/dojo/…`: everything about course content, every
  class, every report. It is gated by a server query `dojo.access.whoAmI` returning
  `{ isAdmin }`, computed from `DOJO_ADMIN_UIDS`. The page 404s when the caller isn't an admin. **Every
  Convex function behind it calls `requireDojoAdmin`.** The UI gate is only a convenience.
- **Teacher class settings**: a **Dojo** tab on the teacher's existing class
  page in the host/presenter dashboard (find where teachers manage TakeAway
  classes today and add the tab there). It is scoped to that class only.

Both are desktop-first and must remain usable on a tablet.

## 1. Information architecture

```
/studio/dojo                         Courses
/studio/dojo/[slug]                  Course overview
/studio/dojo/[slug]/curriculum       KP graph
/studio/dojo/[slug]/content/[topic]  Topic editor
/studio/dojo/[slug]/items            Item bank
/studio/dojo/[slug]/publish          Publish review
/studio/dojo/[slug]/classes          Linked classes (all teachers')
/studio/dojo/[slug]/progress         Progress (any class or all students)
/studio/dojo/[slug]/inbox            TA inbox (all classes)
/studio/dojo/[slug]/reports          Report queue
/studio/dojo/[slug]/analytics        Lesson + item analytics
/studio/dojo/[slug]/tuning           Settings + simulation
/studio/dojo/audit                   Audit log

Teacher: <class page> › Dojo tab
   Linked courses · Overlay · Exams · Progress · Inbox · Reports (read-only)
```

## 2. Admin Studio

### 2.1 Courses
A table of courses: title, status, public flag, # linked classes, # active students (7d),
open reports, open flags. Actions: **New course** (title, slug, description),
archive / unarchive, toggle public (only when published).

### 2.2 Course overview
Health at a glance: topics / KPs / items, KPs failing content warnings (fewer than 15
items, no easy items, no example), open reports, open flags, last publish, and an
"unpublished changes" badge per topic.

### 2.2b Forks and course exams (M6d)

- **Fork** (course overview action, not on a fork): title + slug → a new draft course that
  reads this one live (forks.md). A parent lists its forks.
- **A fork's overview** shows a "Fork of ⟨parent⟩ (vN)" banner, "This fork's topics" (new
  topics, plus "Add to a parent topic", which creates an extension source), and "From ⟨parent⟩":
  on/off toggles for parent topics, KPs and lessons, with per-KP item toggles.
- **Exams** (any published course): course-level exams with no class, seen by every student
  who can reach the course. Class exams add to them. Same dialog as the teacher's.

### 2.2c Focus groups

**Focus groups** (any course) are the choices students get in "Change focus" besides Auto,
such as textbook chapters or class lectures:
- A switch turns them on for students. They are off by default.
- Each group has a title and its topics, chosen by key. Topics still in a draft or source can
  be listed before they're published.
- Groups can be added, edited, reordered and deleted. A muted line lists the topics no group
  covers.
- A fork uses its parent's groups until it saves its own.
- The playdeck-dojo agent sets them with `dojo.mjs focus <slug> --set groups.json`
  (`focusGroups:setFromSkill`).

Engine behaviour is in engine.md §4b.

### 2.3 Curriculum graph
- A DAG of KPs grouped into topic swimlanes (use a layered layout such as
  `elkjs` or `dagre`, rendered as SVG; read-only, because edits happen in Markdown).
- Node colour shows the content-health warning. Node size shows the item count.
- Clicking a node opens a side panel with the KP's items and lessons and a link into the
  topic editor at that KP.
- Validation runs live: cycles, unknown prerequisite keys, orphan KPs.

### 2.4 Topic editor and publishing
- A Monaco editor (already a dependency) on `dojoTopicSources.markdown`, autosaved
  as a draft. Split view with a **live preview**: parsed sections, KPs, lesson slices
  per KP, and items rendered as a student sees them, with parser errors inline
  (line-anchored).
- "Preview as student": run the real practice player against the **draft** compiled
  content in a sandbox mode that writes nothing.
- **Publish** (course-wide) opens the publish review page:
  - per topic: added / changed / retired topics, KPs, lessons, items;
  - **blocking errors** (parse errors, unknown keys, cycles, a KP without an example,
    a malformed block);
  - **warnings** (thin KPs, d coverage);
  - **answer-key changes** on items that have attempts: a list with N attempts
    each and a required checkbox *"Re-grade N attempts and replay affected
    students"* (engine.md §10). Publish can't proceed until the box is ticked;
  - KPs whose prerequisites changed: a note that existing progress is kept.
- Publish is an internal pipeline: compile in an action (pure TS, no Compute
  Engine), write in batched internal mutations, then bump
  `publishedVersion` last, so students never see a half-published course.

### 2.4b Drafts (`/studio/dojo/drafts`)

Topic sources the `playdeck-dojo` skill uploads for review (`dojoDrafts`). The skill reads a
course's skill tree with the internal `drafts.courseOutline`, writes a topic (reworded lesson plus
≥ 15 derivative items per KP), validates it locally, and calls `drafts.uploadDraft` through
`npx convex run --prod`.

- **List:** open drafts only. Accepted and discarded drafts stay reachable by URL and from their
  topic. The Studio home shows a "Drafts" button with the open count.
- **Review:** the same editor and preview as the topic editor (`TopicWorkbench`), autosaved.
  - A **course picker**.
  - A **skill-tree panel** from `drafts.check`, which compiles the course with the draft swapped in,
    exactly as publish does. It lists each KP (new or existing), what it requires, which other KPs
    build on it, errors, warnings, and the publish diff counts.
  - **Accept and publish** is enabled only with no errors. It writes or replaces the course's
    topic source, logs `draft_committed`, and publishes the course (`runPublish`). Then it goes
    back to Drafts if any are open, or to the Studio home if none are.
  - A publish covers the whole course, so the panel lists other topics with unpublished changes
    that go live too. If students have attempted items whose answer key changes, the admin must
    confirm the re-grade first; the re-grade itself runs from the publish page.
  - Accept refuses a draft edited since the last check, or another topic edited since then, before
    writing anything. If the publish fails after the source is written, the draft stays accepted
    and the course shows "unpublished changes".
- The slug `drafts` is reserved for courses.

### 2.5 Item bank
A filterable table across the course: key, KP, format, d, status, attempts, %
correct, % don't-know, top mistake tag, open reports. Clicking a row shows the item preview,
option pick distribution (MCQ), recent attempts (with student responses for
input items, which is great for spotting answer-key misses: "12 students typed
3/8 and were marked wrong"), and linked reports.
Actions: **Pause** / **Unpause** / **Retire** take effect immediately with no publish needed,
and are logged in the audit log. Editing goes back to the topic editor.

"Suspicious item" heuristics are surfaced as badges: % correct is far from the
model's prediction for the solvers' θ (|observed − predicted| > 0.25 with n ≥ 20),
or a single wrong input response is shared by ≥ 3 students.

### 2.6 Report queue
- Grouped by target (item or lesson block), sorted by count, then age. Each group
  shows the content, every report with its message and the attached student response, and
  the item stats.
- Actions per group: **Accept** (opens the topic editor at that block; the reports
  stay `accepted` and are closed automatically on the next publish that changes that
  block's hash), **Reject** with a note (sent to the students), **Duplicate**.
- **Auto-pause**: when an item reaches `reportAutoPauseCount` (3) open
  `wrong_answer_key` reports, set it to `paused` with `pausedReason = reports`, so it
  stops being served. The admin sees it at the top of the queue.

### 2.7 Tuning
- An editor for the course settings (content-format.md §5).
- **Simulation runner**: choose the settings and a KP (real items) or a synthetic bank,
  run the harness (engine.md §13) in a Web Worker, and show the four target metrics
  with pass/fail. Saving the settings requires a simulation run from the last 24 h with the same
  settings; otherwise show a confirm dialog.

### 2.8 Progress, inbox, analytics
The admin sees the same views as teachers (§3) but across all classes, plus
**public-only students** (filter "No class").
Analytics: the lesson effectiveness table (engine.md §12): lesson, n, before → after,
Δ, pass-within-14-days, with Δ ≤ 0 highlighted as "needs rewrite"; and the inbox hot
spots (KPs with the most flags).

### 2.9 Audit log
Every override, pause/retire, re-grade, flag resolution, report resolution and
settings change, filterable by course and student.

## 3. Teacher: class Dojo tab

### 3.1 Linked courses
Link a published course (picker over published courses) and unlink it (with a confirmation:
students keep their progress, and the course disappears for them unless it is public).

### 3.2 Overlay (per linked course)
- A tree of topics, KPs and lessons with toggles (`disabled*Ids`). A warning appears when
  disabling something that enabled KPs depend on: *"3 enabled KPs build on
  this; students will still be routed here if they need it."*
- Pacing overrides: `targetSuccess`, `fsrsRequestRetention` (bounded sliders with
  plain-language labels: "Practice difficulty: gentler ↔ tougher";
  "Review frequency: lighter ↔ stronger memory").

### 3.3 Exams
Create, edit and delete exams: title, date and time, topics with weights (default
equal), aggregation (min / weighted). A preview shows the class readiness
distribution for that exam today.

### 3.4 Progress
- **Heatmap**: students (rows) × KPs (columns, grouped by topic, enabled
  only), with cells coloured by status and opacity showing P(pass) or R. Sort by name,
  readiness or last active. Filter by topic. Export CSV.
- **Student drawer**: per-KP status, attempt history (item, response,
  correct, mistake tag, time), lesson events, cards (due date, R), open flags,
  reports. Overrides: **Mark passed**, **Reset KP**, **Dismiss lesson offer**.
  Each asks for a confirmation and is logged. Overrides enter the replay log (engine.md §10).
- **Activity**: who practised today and this week, total minutes, and inactive students
  (no attempts in 7 days) for exams within 14 days.

### 3.5 TA inbox
- A list of open flags for students of this class on courses linked to it: student,
  KP, how long it has been open, `triggerCount`, last activity, and the top mistake tags on
  that KP.
- Opening a flag shows the KP, the lesson(s) completed, the last 10 attempts with their
  responses, the mistake tags, and the posterior trend sparkline (mean over attempts).
- Actions: **Resolve** with a note (e.g. "Met in office hours, walked through the
  complement"), **Mark passed** (override), **Reset KP**, and **Copy summary**
  (plain text for a message).
- **Hot spots** panel: KPs with ≥ 3 open flags in this class. A hot spot is
  usually a content problem, so it links to the item and lesson analytics (read-only for
  teachers) and offers "Tell the course admin" (creates an `other` report on the
  lesson with the counts attached).
- A student in two of a teacher's classes appears once. If a flag concerns a student
  in classes of different teachers, every teacher sees it, and resolving it resolves it for
  all (show who resolved it).

### 3.6 Reports (read-only)
Reports filed by this class's students, with status and admin note.

## 4. Convex function surface (indicative)

```
convex/dojo/
  access.ts      whoAmI, effectiveCourseView (lib), requireDojoAdmin (lib)
  catalog.ts     listMyCourses, listPublicCourses, enroll, getCourseMap
  practice.ts    serveNext, submitAttempt, getServed
  lessons.ts     getLessonSlice, startLesson, completeLesson, abandonLesson
  reports.ts     fileReport, listMyReports, markReportSeen
  studio/
    courses.ts   list, create, update, archive, setPublic
    content.ts   getTopicSource, saveTopicSource, compilePreview (action)
    publish.ts   previewPublish (action), publish (action → internal mutations)
    items.ts     listItems (paginated), getItemDetail, setItemStatus,
                 listAttemptsForRegrade, regradeItemBatch (results graded in the admin's browser)
    reports.ts   listReportGroups, resolveReports
    tuning.ts    getSettings, saveSettings, exportKpBank
    analytics.ts lessonEffectiveness, itemStats, hotSpots
  teacher/
    links.ts     linkCourse, unlinkCourse, updateOverlay
    exams.ts     createExam, updateExam, deleteExam
    progress.ts  classHeatmap (paginated), studentDetail
    inbox.ts     listFlags, getFlag, resolveFlag
    overrides.ts markPassed, resetKp, dismissLesson
  internal/
    regrade.ts   replayKpBatch
    stats.ts     (if moved to aggregate)
```

Admin functions call `requireDojoAdmin`. Teacher functions call `requireClassOwner(classId)`
and verify that the course is linked and that the subject uid is a member. Studio
pages that span classes call admin-only variants.
