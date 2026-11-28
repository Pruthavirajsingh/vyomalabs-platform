import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const buttonVariants = cva(
  [
    "group/button relative inline-flex shrink-0 items-center justify-center",
    "rounded-lg border-0 bg-clip-padding text-sm font-medium whitespace-nowrap",
    "outline-none select-none cursor-pointer",
    "transition-[background-color,box-shadow,color] duration-200 ease-out",
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
    "disabled:pointer-events-none disabled:opacity-50",
    "aria-invalid:outline-destructive",
    "[&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  ].join(" "),
  {
    variants: {
      variant: {
        // Soft inner rim | inset line via ::after (inside the button)
        default: [
          "bg-primary text-primary-foreground relative",
          "after:pointer-events-none after:absolute after:inset-[2px] after:rounded-[inherit]",
          "after:border after:border-white/50",
          "after:transition-[border-color] after:duration-200 after:ease-out",
          "hover:bg-primary/90 hover:after:border-white/70",
        ].join(" "),
        outline: [
          "bg-background text-foreground relative",
          "shadow-[inset_0_0_0_1.5px_var(--border)]",
          "hover:bg-secondary hover:shadow-[inset_0_0_0_1.5px_color-mix(in_srgb,var(--brand)_40%,var(--border))]",
        ].join(" "),
        secondary: [
          "bg-secondary text-secondary-foreground relative",
          "shadow-[inset_0_0_0_1.5px_color-mix(in_srgb,var(--foreground)_12%,transparent)]",
          "hover:bg-secondary/80",
        ].join(" "),
        ghost: "hover:bg-muted hover:text-foreground",
        destructive: [
          "bg-destructive/10 text-destructive relative",
          "shadow-[inset_0_0_0_1.5px_color-mix(in_srgb,var(--destructive)_35%,transparent)]",
          "hover:bg-destructive/15",
        ].join(" "),
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default:
          "h-8 gap-1.5 px-2.5 has-data-[icon=inline-end]:pr-2 has-data-[icon=inline-start]:pl-2",
        xs: "h-6 gap-1 rounded-[min(var(--radius-md),10px)] px-2 text-xs has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3",
        sm: "h-7 gap-1 rounded-[min(var(--radius-md),12px)] px-2.5 text-[0.8rem] has-data-[icon=inline-end]:pr-1.5 has-data-[icon=inline-start]:pl-1.5 [&_svg:not([class*='size-'])]:size-3.5",
        md: "h-9 gap-1.5 px-3.5 has-data-[icon=inline-end]:pr-2.5 has-data-[icon=inline-start]:pl-2.5",
        lg: "h-10 gap-1.5 px-4 has-data-[icon=inline-end]:pr-3 has-data-[icon=inline-start]:pl-3",
        icon: "size-8",
        "icon-xs":
          "size-6 rounded-[min(var(--radius-md),10px)] [&_svg:not([class*='size-'])]:size-3",
        "icon-sm": "size-7 rounded-[min(var(--radius-md),12px)]",
        "icon-lg": "size-9",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  render,
  nativeButton,
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  const resolvedNativeButton = nativeButton ?? (render ? false : true)

  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      render={render}
      nativeButton={resolvedNativeButton}
      {...props}
    />
  )
}

export { Button, buttonVariants }
