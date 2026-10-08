import { cva, type VariantProps } from "class-variance-authority"

/*
 * Solid variants are "chunky": a darker edge sits under the button as a solid
 * offset shadow, and on press the button sinks into it (translate-y matches
 * the edge depth). Depth comes from --btn-depth, set per size, so small
 * toolbar buttons get a thinner edge than large call-to-action buttons.
 */
const chunky =
  "shadow-[0_var(--btn-depth)_0_var(--btn-edge)] active:not-aria-[haspopup]:translate-y-(--btn-depth) active:not-aria-[haspopup]:shadow-none"

const buttonVariants = cva(
  "group/button relative inline-flex shrink-0 items-center justify-center rounded-full border-2 border-transparent text-sm font-bold whitespace-nowrap transition-[color,background-color,border-color,box-shadow,transform,filter] duration-150 ease-(--ease-out) outline-none select-none [--btn-depth:3px] [--btn-edge:transparent] focus-visible:ring-4 focus-visible:ring-ring/35 disabled:pointer-events-none disabled:opacity-45 disabled:shadow-none aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: `bg-primary text-primary-foreground [--btn-edge:var(--primary-edge)] hover:bg-primary/90 ${chunky}`,
        brand: `bg-brand text-brand-foreground [--btn-edge:var(--brand-edge)] hover:brightness-105 ${chunky}`,
        success: `bg-success text-success-foreground [--btn-edge:var(--success-edge)] hover:brightness-105 ${chunky}`,
        warning: `bg-warning text-warning-foreground [--btn-edge:var(--warning-edge)] hover:brightness-105 ${chunky}`,
        outline: `border-border-strong bg-card text-foreground [--btn-edge:var(--border-strong)] hover:border-brand/40 hover:bg-brand-soft/60 aria-expanded:bg-muted aria-expanded:text-foreground ${chunky}`,
        secondary: `bg-secondary text-secondary-foreground [--btn-edge:var(--secondary-edge)] hover:bg-secondary/70 aria-expanded:bg-secondary aria-expanded:text-secondary-foreground ${chunky}`,
        ghost:
          "font-semibold hover:bg-muted hover:text-foreground active:scale-[0.97] aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
        destructive:
          "bg-destructive-soft text-destructive hover:bg-destructive/15 active:scale-[0.97] focus-visible:ring-destructive/25",
        link: "font-semibold text-brand underline-offset-4 hover:underline",
      },
      size: {
        default:
          "h-10 gap-1.5 px-4 has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3",
        xs: "h-7 gap-1 px-2.5 text-xs [--btn-depth:2px] has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1 px-3 text-[0.8125rem] [--btn-depth:2px] has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-12 gap-2 px-6 text-base [--btn-depth:4px] has-data-[icon=inline-end]:pr-5 has-data-[icon=inline-start]:pl-5 [&_svg:not([class*='size-'])]:size-5",
        icon: "size-10",
        "icon-xs":
          "size-7 [--btn-depth:2px] [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8 [--btn-depth:2px]",
        "icon-lg": "size-12 [--btn-depth:4px] [&_svg:not([class*='size-'])]:size-5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

type ButtonVariants = VariantProps<typeof buttonVariants>

export { buttonVariants, type ButtonVariants }
