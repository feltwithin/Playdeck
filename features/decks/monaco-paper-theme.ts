import type * as monaco from "monaco-editor"

/** Light Monaco theme matching the app's warm paper background. */
export const PLAYDECK_PAPER_THEME = "playdeck-paper"

export function handleEditorWillMount(m: typeof monaco) {
  // Shared by the deck and TakeAway editors; defining the theme here keeps
  // beforeMount side-effect free for tests.
  m.editor.defineTheme(PLAYDECK_PAPER_THEME, {
    base: "vs",
    inherit: true,
    rules: [
      { token: "markup.heading", foreground: "1f2937", fontStyle: "bold" },
      { token: "strong", foreground: "1f2937", fontStyle: "bold" },
      { token: "emphasis", foreground: "33302b", fontStyle: "italic" },
      { token: "string.link", foreground: "2563eb" },
    ],
    colors: {
      "editor.background": "#f5f4f0",
      "editor.foreground": "#33302b",
      "editor.lineHighlightBackground": "#00000000",
      "editorLineNumber.foreground": "#5b6b8c",
      "editorLineNumber.activeForeground": "#5b6b8c",
      "editor.selectionBackground": "#d7e5fb",
      "editor.inactiveSelectionBackground": "#d7e5fb80",
      "editorCursor.foreground": "#2563eb",
      "editorWidget.background": "#ffffff",
      "editorGutter.background": "#f5f4f0",
    },
  })
}
