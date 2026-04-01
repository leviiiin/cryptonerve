import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/utils/utils"

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium disabled:pointer-events-none disabled:opacity-40 [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4 shrink-0 [&_svg]:shrink-0 outline-none cursor-pointer",
  {
    variants: {
      variant: {
        default: [
          "bg-[#d4d0c8] text-black",
          "border-t-2 border-l-2 border-r-2 border-b-2",
          "border-t-white border-l-white border-r-[#808080] border-b-[#808080]",
          "[box-shadow:inset_-1px_-1px_0_#404040,inset_1px_1px_0_#dfdfdf]",
          "active:[box-shadow:inset_1px_1px_0_#404040,inset_-1px_-1px_0_#dfdfdf]",
          "active:border-t-[#808080] active:border-l-[#808080] active:border-r-white active:border-b-white",
          "hover:bg-[#e8e6df]",
        ].join(" "),
        destructive: [
          "bg-[#d4d0c8] text-[#cc0000]",
          "border-t-2 border-l-2 border-r-2 border-b-2",
          "border-t-white border-l-white border-r-[#808080] border-b-[#808080]",
          "[box-shadow:inset_-1px_-1px_0_#404040,inset_1px_1px_0_#dfdfdf]",
        ].join(" "),
        outline: [
          "bg-[#d4d0c8] text-black",
          "border-t-2 border-l-2 border-r-2 border-b-2",
          "border-t-white border-l-white border-r-[#808080] border-b-[#808080]",
          "[box-shadow:inset_-1px_-1px_0_#404040,inset_1px_1px_0_#dfdfdf]",
        ].join(" "),
        secondary: [
          "bg-[#d4d0c8] text-black",
          "border-t-2 border-l-2 border-r-2 border-b-2",
          "border-t-white border-l-white border-r-[#808080] border-b-[#808080]",
        ].join(" "),
        ghost: "bg-transparent hover:bg-[#e8e6df] text-black",
        link: "text-[#000080] underline-offset-4 hover:underline",
      },
      size: {
        default: "h-[23px] px-4 py-0.5 text-[11px]",
        sm: "h-[21px] gap-1 px-2 text-[11px]",
        lg: "h-[25px] px-6 text-[12px]",
        icon: "size-[23px]",
        "icon-sm": "size-[21px]",
        "icon-lg": "size-[25px]",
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
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      style={{
        fontFamily: "Tahoma, 'MS Sans Serif', sans-serif",
      }}
      {...props}
    />
  )
}

export { Button, buttonVariants }
