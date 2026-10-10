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
import type * as dojo_lib_access from "../dojo/lib/access.js";
import type * as dojo_spikes from "../dojo/spikes.js";
import type * as dojo_studio_content from "../dojo/studio/content.js";
import type * as dojo_studio_courses from "../dojo/studio/courses.js";
import type * as dojo_studio_publish from "../dojo/studio/publish.js";
import type * as dojo_validators from "../dojo/validators.js";
import type * as lib_fullName from "../lib/fullName.js";
import type * as lib_identity from "../lib/identity.js";
import type * as lib_joinCodes from "../lib/joinCodes.js";
import type * as lib_kahootScore from "../lib/kahootScore.js";
import type * as lib_slideSource from "../lib/slideSource.js";
import type * as lib_slideTitle from "../lib/slideTitle.js";
import type * as lib_time from "../lib/time.js";
import type * as lib_validation from "../lib/validation.js";
import type * as liveSessions from "../liveSessions.js";
import type * as picker from "../picker.js";
import type * as players from "../players.js";
import type * as polls from "../polls.js";
import type * as questions from "../questions.js";
import type * as reviews from "../reviews.js";
import type * as studentNames from "../studentNames.js";
import type * as studentProfiles from "../studentProfiles.js";
import type * as takeaway from "../takeaway.js";
import type * as users from "../users.js";

import type {
  ApiFromModules,
  FilterApi,
  FunctionReference,
} from "convex/server";

declare const fullApi: ApiFromModules<{
  crons: typeof crons;
  decks: typeof decks;
  "dojo/access": typeof dojo_access;
  "dojo/lib/access": typeof dojo_lib_access;
  "dojo/spikes": typeof dojo_spikes;
  "dojo/studio/content": typeof dojo_studio_content;
  "dojo/studio/courses": typeof dojo_studio_courses;
  "dojo/studio/publish": typeof dojo_studio_publish;
  "dojo/validators": typeof dojo_validators;
  "lib/fullName": typeof lib_fullName;
  "lib/identity": typeof lib_identity;
  "lib/joinCodes": typeof lib_joinCodes;
  "lib/kahootScore": typeof lib_kahootScore;
  "lib/slideSource": typeof lib_slideSource;
  "lib/slideTitle": typeof lib_slideTitle;
  "lib/time": typeof lib_time;
  "lib/validation": typeof lib_validation;
  liveSessions: typeof liveSessions;
  picker: typeof picker;
  players: typeof players;
  polls: typeof polls;
  questions: typeof questions;
  reviews: typeof reviews;
  studentNames: typeof studentNames;
  studentProfiles: typeof studentProfiles;
  takeaway: typeof takeaway;
  users: typeof users;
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

export declare const components: {};
