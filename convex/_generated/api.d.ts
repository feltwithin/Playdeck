/* eslint-disable */
/**
 * Generated `api` utility.
 *
 * THIS CODE IS AUTOMATICALLY GENERATED.
 *
 * To regenerate, run `npx convex dev`.
 * @module
 */

import type * as crons from "../crons.js";
import type * as decks from "../decks.js";
import type * as dojo_access from "../dojo/access.js";
import type * as dojo_engine_credit from "../dojo/engine/credit.js";
import type * as dojo_engine_fsrs from "../dojo/engine/fsrs.js";
import type * as dojo_engine_grid from "../dojo/engine/grid.js";
import type * as dojo_engine_irt from "../dojo/engine/irt.js";
import type * as dojo_engine_pass from "../dojo/engine/pass.js";
import type * as dojo_engine_probe from "../dojo/engine/probe.js";
import type * as dojo_engine_random from "../dojo/engine/random.js";
import type * as dojo_engine_readiness from "../dojo/engine/readiness.js";
import type * as dojo_engine_replay from "../dojo/engine/replay.js";
import type * as dojo_engine_retention from "../dojo/engine/retention.js";
import type * as dojo_engine_routing from "../dojo/engine/routing.js";
import type * as dojo_engine_select from "../dojo/engine/select.js";
import type * as dojo_engine_simulate from "../dojo/engine/simulate.js";
import type * as dojo_engine_simulateCourse from "../dojo/engine/simulateCourse.js";
import type * as dojo_engine_step from "../dojo/engine/step.js";
import type * as dojo_engine_triggers from "../dojo/engine/triggers.js";
import type * as dojo_engine_types from "../dojo/engine/types.js";
import type * as dojo_engine_update from "../dojo/engine/update.js";
import type * as dojo_engine_xp from "../dojo/engine/xp.js";
import type * as dojo_jobs_carryOver from "../dojo/jobs/carryOver.js";
import type * as dojo_jobs_regrade from "../dojo/jobs/regrade.js";
import type * as dojo_jobs_reschedule from "../dojo/jobs/reschedule.js";
import type * as dojo_lib_access from "../dojo/lib/access.js";
import type * as dojo_lib_audit from "../dojo/lib/audit.js";
import type * as dojo_lib_catalog from "../dojo/lib/catalog.js";
import type * as dojo_lib_courseModel from "../dojo/lib/courseModel.js";
import type * as dojo_lib_courseTree from "../dojo/lib/courseTree.js";
import type * as dojo_lib_credit from "../dojo/lib/credit.js";
import type * as dojo_lib_daily from "../dojo/lib/daily.js";
import type * as dojo_lib_examReadiness from "../dojo/lib/examReadiness.js";
import type * as dojo_lib_exams from "../dojo/lib/exams.js";
import type * as dojo_lib_focusGroups from "../dojo/lib/focusGroups.js";
import type * as dojo_lib_kpLog from "../dojo/lib/kpLog.js";
import type * as dojo_lib_leaderboard from "../dojo/lib/leaderboard.js";
import type * as dojo_lib_replay from "../dojo/lib/replay.js";
import type * as dojo_lib_username from "../dojo/lib/username.js";
import type * as dojo_seed from "../dojo/seed.js";
import type * as dojo_student_catalog from "../dojo/student/catalog.js";
import type * as dojo_student_course from "../dojo/student/course.js";
import type * as dojo_student_focus from "../dojo/student/focus.js";
import type * as dojo_student_leaderboard from "../dojo/student/leaderboard.js";
import type * as dojo_student_lessons from "../dojo/student/lessons.js";
import type * as dojo_student_practice from "../dojo/student/practice.js";
import type * as dojo_student_reports from "../dojo/student/reports.js";
import type * as dojo_student_state from "../dojo/student/state.js";
import type * as dojo_student_status from "../dojo/student/status.js";
import type * as dojo_student_today from "../dojo/student/today.js";
import type * as dojo_studio_classLinks from "../dojo/studio/classLinks.js";
import type * as dojo_studio_content from "../dojo/studio/content.js";
import type * as dojo_studio_courses from "../dojo/studio/courses.js";
import type * as dojo_studio_drafts from "../dojo/studio/drafts.js";
import type * as dojo_studio_exams from "../dojo/studio/exams.js";
import type * as dojo_studio_figures from "../dojo/studio/figures.js";
import type * as dojo_studio_focusGroups from "../dojo/studio/focusGroups.js";
import type * as dojo_studio_forks from "../dojo/studio/forks.js";
import type * as dojo_studio_leaderboard from "../dojo/studio/leaderboard.js";
import type * as dojo_studio_publish from "../dojo/studio/publish.js";
import type * as dojo_studio_regrade from "../dojo/studio/regrade.js";
import type * as dojo_studio_reports from "../dojo/studio/reports.js";
import type * as dojo_teacher_exams from "../dojo/teacher/exams.js";
import type * as dojo_teacher_inbox from "../dojo/teacher/inbox.js";
import type * as dojo_teacher_links from "../dojo/teacher/links.js";
import type * as dojo_teacher_overrides from "../dojo/teacher/overrides.js";
import type * as dojo_teacher_progress from "../dojo/teacher/progress.js";
import type * as dojo_teacher_reports from "../dojo/teacher/reports.js";
import type * as dojo_validators from "../dojo/validators.js";
import type * as http from "../http.js";
import type * as lib_fullName from "../lib/fullName.js";
import type * as lib_identity from "../lib/identity.js";
import type * as lib_joinCodes from "../lib/joinCodes.js";
import type * as lib_kahootScore from "../lib/kahootScore.js";
import type * as lib_slideSource from "../lib/slideSource.js";
import type * as lib_slideTitle from "../lib/slideTitle.js";
import type * as lib_time from "../lib/time.js";
import type * as lib_validation from "../lib/validation.js";
import type * as liveSessions from "../liveSessions.js";
import type * as migrations from "../migrations.js";
import type * as picker from "../picker.js";
import type * as players from "../players.js";
import type * as polls from "../polls.js";
import type * as questions from "../questions.js";
import type * as reviews from "../reviews.js";
import type * as savedTakeaways from "../savedTakeaways.js";
import type * as studentNames from "../studentNames.js";
import type * as studentProfiles from "../studentProfiles.js";
import type * as takeaway from "../takeaway.js";
import type * as takeawayFolders from "../takeawayFolders.js";
import type * as users from "../users.js";
import type * as wipeDojoStudents from "../wipeDojoStudents.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  crons: typeof crons;
  decks: typeof decks;
  "dojo/access": typeof dojo_access;
  "dojo/engine/credit": typeof dojo_engine_credit;
  "dojo/engine/fsrs": typeof dojo_engine_fsrs;
  "dojo/engine/grid": typeof dojo_engine_grid;
  "dojo/engine/irt": typeof dojo_engine_irt;
  "dojo/engine/pass": typeof dojo_engine_pass;
  "dojo/engine/probe": typeof dojo_engine_probe;
  "dojo/engine/random": typeof dojo_engine_random;
  "dojo/engine/readiness": typeof dojo_engine_readiness;
  "dojo/engine/replay": typeof dojo_engine_replay;
  "dojo/engine/retention": typeof dojo_engine_retention;
  "dojo/engine/routing": typeof dojo_engine_routing;
  "dojo/engine/select": typeof dojo_engine_select;
  "dojo/engine/simulate": typeof dojo_engine_simulate;
  "dojo/engine/simulateCourse": typeof dojo_engine_simulateCourse;
  "dojo/engine/step": typeof dojo_engine_step;
  "dojo/engine/triggers": typeof dojo_engine_triggers;
  "dojo/engine/types": typeof dojo_engine_types;
  "dojo/engine/update": typeof dojo_engine_update;
  "dojo/engine/xp": typeof dojo_engine_xp;
  "dojo/jobs/carryOver": typeof dojo_jobs_carryOver;
  "dojo/jobs/regrade": typeof dojo_jobs_regrade;
  "dojo/jobs/reschedule": typeof dojo_jobs_reschedule;
  "dojo/lib/access": typeof dojo_lib_access;
  "dojo/lib/audit": typeof dojo_lib_audit;
  "dojo/lib/catalog": typeof dojo_lib_catalog;
  "dojo/lib/courseModel": typeof dojo_lib_courseModel;
  "dojo/lib/courseTree": typeof dojo_lib_courseTree;
  "dojo/lib/credit": typeof dojo_lib_credit;
  "dojo/lib/daily": typeof dojo_lib_daily;
  "dojo/lib/examReadiness": typeof dojo_lib_examReadiness;
  "dojo/lib/exams": typeof dojo_lib_exams;
  "dojo/lib/focusGroups": typeof dojo_lib_focusGroups;
  "dojo/lib/kpLog": typeof dojo_lib_kpLog;
  "dojo/lib/leaderboard": typeof dojo_lib_leaderboard;
  "dojo/lib/replay": typeof dojo_lib_replay;
  "dojo/lib/username": typeof dojo_lib_username;
  "dojo/seed": typeof dojo_seed;
  "dojo/student/catalog": typeof dojo_student_catalog;
  "dojo/student/course": typeof dojo_student_course;
  "dojo/student/focus": typeof dojo_student_focus;
  "dojo/student/leaderboard": typeof dojo_student_leaderboard;
  "dojo/student/lessons": typeof dojo_student_lessons;
  "dojo/student/practice": typeof dojo_student_practice;
  "dojo/student/reports": typeof dojo_student_reports;
  "dojo/student/state": typeof dojo_student_state;
  "dojo/student/status": typeof dojo_student_status;
  "dojo/student/today": typeof dojo_student_today;
  "dojo/studio/classLinks": typeof dojo_studio_classLinks;
  "dojo/studio/content": typeof dojo_studio_content;
  "dojo/studio/courses": typeof dojo_studio_courses;
  "dojo/studio/drafts": typeof dojo_studio_drafts;
  "dojo/studio/exams": typeof dojo_studio_exams;
  "dojo/studio/figures": typeof dojo_studio_figures;
  "dojo/studio/focusGroups": typeof dojo_studio_focusGroups;
  "dojo/studio/forks": typeof dojo_studio_forks;
  "dojo/studio/leaderboard": typeof dojo_studio_leaderboard;
  "dojo/studio/publish": typeof dojo_studio_publish;
  "dojo/studio/regrade": typeof dojo_studio_regrade;
  "dojo/studio/reports": typeof dojo_studio_reports;
  "dojo/teacher/exams": typeof dojo_teacher_exams;
  "dojo/teacher/inbox": typeof dojo_teacher_inbox;
  "dojo/teacher/links": typeof dojo_teacher_links;
  "dojo/teacher/overrides": typeof dojo_teacher_overrides;
  "dojo/teacher/progress": typeof dojo_teacher_progress;
  "dojo/teacher/reports": typeof dojo_teacher_reports;
  "dojo/validators": typeof dojo_validators;
  http: typeof http;
  "lib/fullName": typeof lib_fullName;
  "lib/identity": typeof lib_identity;
  "lib/joinCodes": typeof lib_joinCodes;
  "lib/kahootScore": typeof lib_kahootScore;
  "lib/slideSource": typeof lib_slideSource;
  "lib/slideTitle": typeof lib_slideTitle;
  "lib/time": typeof lib_time;
  "lib/validation": typeof lib_validation;
  liveSessions: typeof liveSessions;
  migrations: typeof migrations;
  picker: typeof picker;
  players: typeof players;
  polls: typeof polls;
  questions: typeof questions;
  reviews: typeof reviews;
  savedTakeaways: typeof savedTakeaways;
  studentNames: typeof studentNames;
  studentProfiles: typeof studentProfiles;
  takeaway: typeof takeaway;
  takeawayFolders: typeof takeawayFolders;
  users: typeof users;
  wipeDojoStudents: typeof wipeDojoStudents;
}>;

/**
 * A utility for referencing Convex functions in your app's public API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = api.myModule.myFunction;
 * ```
 */
export declare const api: FilterApi<
  typeof fullApi,
  FunctionReference<any, "public">
>;

/**
 * A utility for referencing Convex functions in your app's internal API.
 *
 * Usage:
 * ```js
 * const myFunctionReference = internal.myModule.myFunction;
 * ```
 */
export declare const internal: FilterApi<
  typeof fullApi,
  FunctionReference<any, "internal">
>;

export declare const components: {
  rateLimiter: import("@convex-dev/rate-limiter/_generated/component.js").ComponentApi<"rateLimiter">;
};
