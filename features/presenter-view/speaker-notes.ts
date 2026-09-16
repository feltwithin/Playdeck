const NOTES_RE = /^[ \t]*:::[ \t]*notes[ \t]*\r?\n([\s\S]*?)\r?\n[ \t]*:::[ \t]*$/m;

const NOTES_RE_GLOBAL = new RegExp(NOTES_RE.source, "gm");

export function extractSpeakerNotes(body: string): string | null {
  let last: string | null = null;
  for (const match of body.matchAll(NOTES_RE_GLOBAL)) {
    last = (match[1] ?? "").trim();
  }
  return last;
}

export function stripSpeakerNotes(body: string): string {
  return body
    .replace(NOTES_RE_GLOBAL, "")
    .replace(/\n{3,}/g, "\n\n");
}

export function splitSlideNotes(body: string): {
  content: string;
  notes: string | null;
} {
  return { content: stripSpeakerNotes(body), notes: extractSpeakerNotes(body) };
}
