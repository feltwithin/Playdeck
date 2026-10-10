import { cva, type VariantProps } from "class-variance-authority"

/*
 * Flat, minimal buttons: a solid fill with no edge or drop shadow. Hover fades
 * in a soft tint overlay (::after); press shrinks the button a touch.
 * Corner shape (squircle) comes from the global corner-shape rule in
 * styles.css, so the fill, tint overlay and focus ring all follow the curve.
 */
const flat =
  "active:not-aria-[haspopup]:scale-[0.98] active:not-aria-[haspopup]:duration-100"

const tint =
  "[--btn-tint:oklch(1_0_0/0.16)] after:pointer-events-none after:absolute after:-inset-0.5 after:rounded-[inherit] after:bg-(--btn-tint) after:opacity-0 after:transition-opacity after:duration-200 after:ease-(--ease-smooth) hover:after:opacity-100 active:after:opacity-0"

const buttonVariants = cva(
  "group/button relative inline-flex shrink-0 items-center justify-center rounded-full border-2 border-transparent text-sm font-bold whitespace-nowrap transition-[color,background-color,border-color,box-shadow,transform] duration-200 ease-(--ease-smooth) outline-none select-none focus-visible:ring-4 focus-visible:ring-ring/35 disabled:pointer-events-none disabled:opacity-45 aria-invalid:border-destructive aria-invalid:ring-2 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default: `bg-primary text-primary-foreground ${tint} dark:[--btn-tint:oklch(0_0_0/0.07)] ${flat}`,
        brand: `bg-brand text-brand-foreground ${tint} ${flat}`,
        success: `bg-success text-success-foreground ${tint} ${flat}`,
        warning: `bg-warning text-warning-foreground ${tint} ${flat}`,
        outline: `border-border-strong bg-card text-foreground hover:border-brand/40 hover:bg-brand-soft/60 aria-expanded:bg-muted aria-expanded:text-foreground ${flat}`,
        secondary: `bg-secondary text-secondary-foreground hover:bg-secondary/70 aria-expanded:bg-secondary aria-expanded:text-secondary-foreground ${flat}`,
        ghost:
          "font-semibold hover:bg-muted hover:text-foreground active:scale-[0.97] aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
        destructive:
          "bg-destructive-soft text-destructive hover:bg-destructive/15 active:scale-[0.97] focus-visible:ring-destructive/25",
        link: "font-semibold text-brand underline-offset-4 hover:underline",
      },
      size: {
        default:
          "h-10 gap-1.5 px-4 has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3",
        xs: "h-7 gap-1 px-2.5 text-xs has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-8 gap-1 px-3 text-[0.8125rem] has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5 [&_svg:not([class*='size-'])]:size-3.5",
        lg: "h-12 gap-2 px-6 text-base has-data-[icon=inline-end]:pr-5 has-data-[icon=inline-start]:pl-5 [&_svg:not([class*='size-'])]:size-5",
        icon: "size-10",
        "icon-xs":
          "size-7 [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-8",
        "icon-lg": "size-12 [&_svg:not([class*='size-'])]:size-5",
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
