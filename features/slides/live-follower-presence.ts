export type LiveFollowerPresenceAction =
  | "noop"
  | "mark-present"
  | "mark-kicked"
  | "join"

export function liveFollowerPresenceAction(input: {
  loading: boolean
  uid: string
  isCurrentlyIn: boolean
  seenPresent: boolean
  joinInFlight: boolean
  kicked: boolean
  displayName: string
}): LiveFollowerPresenceAction {
  if (input.loading || !input.uid) return "noop"
  if (input.isCurrentlyIn) return "mark-present"
  if (input.seenPresent) return input.joinInFlight ? "noop" : "mark-kicked"
  if (input.kicked || !input.displayName.trim() || input.joinInFlight) {
    return "noop"
  }
  return "join"
}
