import { Google_Sans_Code, Plus_Jakarta_Sans } from "next/font/google"

/** Default sans for body and headings: Plus Jakarta Sans (variable 200–800). */
export const fontSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-jakarta",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
})

/** Default monospace: Google Sans Code (variable). */
export const fontMono = Google_Sans_Code({
  subsets: ["latin"],
  weight: "variable",
  variable: "--font-sans-code",
  display: "swap",
  fallback: ["ui-monospace", "monospace"],
})
