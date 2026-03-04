import { useTheme } from "next-themes"
import { Toaster as Sonner } from "sonner"

type ToasterProps = React.ComponentProps<typeof Sonner>

const Toaster = ({ ...props }: ToasterProps) => {
    const { theme = "system" } = useTheme()

    return (
        <Sonner
            theme={theme as ToasterProps["theme"]}
            className="toaster group"
            toastOptions={{
                classNames: {
                    toast:
                        "group toast group-[.toaster]:bg-[var(--bg-elevated)] group-[.toaster]:text-[var(--text-primary)] group-[.toaster]:border-[var(--border-strong)] group-[.toaster]:shadow-[var(--shadow-md)]",
                    description: "group-[.toast]:text-[var(--text-muted)]",
                    actionButton:
                        "group-[.toast]:bg-[var(--accent-indigo)] group-[.toast]:text-white",
                    cancelButton:
                        "group-[.toast]:bg-[var(--bg-hover)] group-[.toast]:text-[var(--text-secondary)]",
                },
            }}
            {...props}
        />
    )
}

export { Toaster }
