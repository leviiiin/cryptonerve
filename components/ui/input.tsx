import * as React from "react"

import { cn } from "@/utils/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "w-full min-w-0 px-2 py-1 text-[11px] outline-none",
        "bg-white text-black",
        "border-t-2 border-l-2 border-r-2 border-b-2",
        "border-t-[#808080] border-l-[#808080] border-r-white border-b-white",
        "[box-shadow:inset_1px_1px_0_#404040]",
        "placeholder:text-[#808080]",
        "disabled:pointer-events-none disabled:opacity-50 disabled:bg-[#d4d0c8]",
        "focus:outline-none",
        className
      )}
      style={{
        fontFamily: "Tahoma, 'MS Sans Serif', sans-serif",
        fontSize: "11px",
        borderRadius: 0,
        height: "22px",
      }}
      {...props}
    />
  )
}

export { Input }
