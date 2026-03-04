import { useEffect, useState } from 'react'
import {
    CommandDialog,
    CommandInput,
    CommandList,
    CommandEmpty,
    CommandGroup,
    CommandItem,
} from "@/components/ui/command"
import { Monitor, PlusCircle, Inbox, FolderDot, Layers } from "lucide-react"
import { useTheme } from "next-themes"

export function CommandPalette() {
    const [open, setOpen] = useState(false)
    const { setTheme, theme } = useTheme()

    useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
                e.preventDefault()
                setOpen((open) => !open)
            }
        }

        document.addEventListener("keydown", down)
        return () => document.removeEventListener("keydown", down)
    }, [])

    return (
        <CommandDialog open={open} onOpenChange={setOpen}>
            <CommandInput placeholder="Type a command or search..." />
            <CommandList>
                <CommandEmpty>No results found.</CommandEmpty>

                <CommandGroup heading="Issues">
                    <CommandItem onSelect={() => setOpen(false)}>
                        <PlusCircle className="mr-2.5 h-4 w-4 opacity-60" />
                        <span>Create new issue...</span>
                        <ShortcutBadge keys={["C"]} />
                    </CommandItem>
                    <CommandItem onSelect={() => setOpen(false)}>
                        <Inbox className="mr-2.5 h-4 w-4 opacity-60" />
                        <span>Go to Inbox</span>
                        <ShortcutBadge keys={["G", "I"]} />
                    </CommandItem>
                    <CommandItem onSelect={() => setOpen(false)}>
                        <Layers className="mr-2.5 h-4 w-4 opacity-60" />
                        <span>Go to Views</span>
                        <ShortcutBadge keys={["G", "V"]} />
                    </CommandItem>
                </CommandGroup>

                <CommandGroup heading="Projects">
                    <CommandItem onSelect={() => setOpen(false)}>
                        <FolderDot className="mr-2.5 h-4 w-4 opacity-60" />
                        <span>Create new project...</span>
                        <div className="ml-auto flex items-center gap-1">
                            <kbd className="kbd-key">N</kbd>
                            <span className="text-[10px] text-[var(--text-muted)]">then</span>
                            <kbd className="kbd-key">P</kbd>
                        </div>
                    </CommandItem>
                </CommandGroup>

                <CommandGroup heading="Settings">
                    <CommandItem onSelect={() => { setTheme('light'); setOpen(false) }}>
                        <SunIcon className="mr-2.5 h-4 w-4 opacity-60" />
                        <span>Change theme to Light</span>
                        {theme === 'light' && <ActiveBadge />}
                    </CommandItem>
                    <CommandItem onSelect={() => { setTheme('dark'); setOpen(false) }}>
                        <MoonIcon className="mr-2.5 h-4 w-4 opacity-60" />
                        <span>Change theme to Dark</span>
                        {theme === 'dark' && <ActiveBadge />}
                    </CommandItem>
                    <CommandItem onSelect={() => { setTheme('system'); setOpen(false) }}>
                        <Monitor className="mr-2.5 h-4 w-4 opacity-60" />
                        <span>Change theme to System</span>
                    </CommandItem>
                </CommandGroup>
            </CommandList>
        </CommandDialog>
    )
}

function ShortcutBadge({ keys }: { keys: string[] }) {
    return (
        <div className="ml-auto flex items-center gap-1">
            {keys.map((key, idx) => (
                <kbd key={idx} className="kbd-key">{key}</kbd>
            ))}
        </div>
    )
}

function ActiveBadge() {
    return (
        <span className="ml-auto text-[11px] text-[var(--accent-indigo)] font-medium">Active</span>
    )
}

function SunIcon(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2" />
            <path d="M12 20v2" />
            <path d="m4.93 4.93 1.41 1.41" />
            <path d="m17.66 17.66 1.41 1.41" />
            <path d="M2 12h2" />
            <path d="M20 12h2" />
            <path d="m6.34 17.66-1.41 1.41" />
            <path d="m19.07 4.93-1.41 1.41" />
        </svg>
    )
}

function MoonIcon(props: any) {
    return (
        <svg
            {...props}
            xmlns="http://www.w3.org/2000/svg"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
        >
            <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
        </svg>
    )
}
