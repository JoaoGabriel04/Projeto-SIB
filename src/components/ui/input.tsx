import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"
import { cn } from "cn"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-12 w-full min-w-0 rounded-xl border-2 border-tinta bg-white px-4 text-base placeholder:text-tinta-suave disabled:opacity-50 aria-invalid:border-vermelho",
        className
      )}
      {...props}
    />
  )
}

export { Input }
