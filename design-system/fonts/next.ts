import { Google_Sans_Code, Plus_Jakarta_Sans } from "next/font/google"
import localFont from "next/font/local"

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

/** Display serif for headings: Microsoft/Vatican Michelangelus (regular + bold, with italics). */
export const fontSerif = localFont({
  src: [
    { path: "./michelangelus/Michelangelus-Regular.woff2", weight: "400", style: "normal" },
    { path: "./michelangelus/Michelangelus-Italic.woff2", weight: "400", style: "italic" },
    { path: "./michelangelus/Michelangelus-Bold.woff2", weight: "700", style: "normal" },
    { path: "./michelangelus/Michelangelus-BoldItalic.woff2", weight: "700", style: "italic" },
  ],
  variable: "--font-michelangelus",
  display: "swap",
  fallback: ["Georgia", "Times New Roman", "serif"],
})
