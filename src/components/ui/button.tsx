import * as React from "react"
import { Slot } from "@radix-ui/react-slot"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "@/lib/utils"

const buttonVariants = cva(
    "inline-flex items-center justify-center whitespace-nowrap rounded-[var(--radius-sm)] text-[13px] font-medium transition-transform active:scale-[0.98] disabled:pointer-events-none disabled:opacity-50 hover:-translate-y-[0.5px]",
    {
        variants: {
            variant: {
                default:
                    "bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-sm hover:bg-[var(--bg-hover)] border border-[var(--border-strong)]",
                primary:
                    "bg-[var(--accent-indigo)] hover:bg-[var(--accent-indigo-hover)] text-white border-0 shadow-sm",
                secondary:
                    "bg-[var(--bg-app)] text-[var(--text-primary)] shadow-sm hover:bg-[var(--bg-hover)] border border-[var(--border-subtle)]",
                danger:
                    "bg-red-500 text-white shadow-sm hover:bg-red-600 border-0",
                destructive:
                    "bg-red-500 text-white shadow-sm hover:bg-red-500/90",
                outline:
                    "border border-[var(--border-strong)] bg-transparent shadow-sm hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]",
                ghost: "hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]",
                link: "text-[var(--accent-indigo)] underline-offset-4 hover:underline",
            },
            size: {
                default: "h-7 px-3 py-1",
                sm: "h-6 rounded-md px-2 text-xs",
                lg: "h-9 rounded-md px-4",
                icon: "h-7 w-7",
            },
        },
        defaultVariants: {
            variant: "default",
            size: "default",
        },
    }
)

export interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
    asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className, variant, size, asChild = false, ...props }, ref) => {
        const Comp = asChild ? Slot : "button"
        return (
            <Comp
                className={cn(buttonVariants({ variant, size, className }))}
                ref={ref}
                {...props}
            />
        )
    }
)
Button.displayName = "Button"

export { Button, buttonVariants }
