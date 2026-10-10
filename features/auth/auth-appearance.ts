/**
 * Clerk element overrides. Colours already come from the shadcn theme (it
 * reads the design tokens); these add the chunky card, field and button
 * shapes used across the app.
 */
export const authCardAppearance = {
  elements: {
    rootBox: "w-full",
    cardBox:
      "w-full rounded-2xl border-2 border-border shadow-[0_4px_0_var(--border-strong)]",
    card: "rounded-2xl shadow-none",
    formButtonPrimary:
      "h-11 rounded-xl text-sm font-bold shadow-[0_3px_0_var(--primary-edge)] active:translate-y-[2px] active:shadow-[0_1px_0_var(--primary-edge)]",
    socialButtonsBlockButton:
      "h-11 rounded-xl border-2 border-border shadow-[0_2px_0_var(--border-strong)]",
    formFieldInput: "h-11 rounded-xl border-2",
  },
}

/**
 * For pages framed by `AuthShell`, which supplies its own heading and
 * sign-in/sign-up link, so Clerk's card header and footer link are hidden.
 */
export const authAppearance = {
  elements: {
    ...authCardAppearance.elements,
    header: "hidden",
    footerAction: "hidden",
  },
}
