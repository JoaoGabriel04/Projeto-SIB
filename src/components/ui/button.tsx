import { Button as ButtonPrimitive } from "@base-ui/react/button"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"

const buttonVariants = cva(
  "inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-xl font-semibold whitespace-nowrap select-none transition-[background-color,transform] duration-150 active:scale-97 disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-5 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-tinta text-white hover:bg-folha",
        outline: "border-2 border-tinta bg-white text-tinta hover:bg-menta-clara",
        secondary: "bg-menta text-tinta hover:bg-menta-funda",
        ghost: "text-tinta hover:bg-menta-clara",
        destructive: "bg-vermelho text-white hover:bg-vermelho/85",
      },
      size: { default: "h-12 px-5 text-base", sm: "h-11 px-4 text-base", icon: "size-11" },
    },
    defaultVariants: { variant: "default", size: "default" },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  ...props
}: ButtonPrimitive.Props & VariantProps<typeof buttonVariants>) {
  return (
    <ButtonPrimitive
      data-slot="button"
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
