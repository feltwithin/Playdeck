import { cronJobs } from "convex/server"

import { internal } from "./_generated/api"

const crons = cronJobs()

crons.interval(
  "delete orphaned review uploads",
  { hours: 1 },
  internal.reviews.sweepOrphanUploads,
  {}
)

export default crons
