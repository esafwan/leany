import { useEffect, useState } from 'react'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Circle, Tag, AlertCircle, User } from 'lucide-react'

export function NewIssueModal() {
    const [open, setOpen] = useState(false)

    useEffect(() => {
        const down = (e: KeyboardEvent) => {
            if (e.key === "c" && !['INPUT', 'TEXTAREA'].includes((e.target as HTMLElement).nodeName)) {
                e.preventDefault()
                setOpen((open) => !open)
            }
        }

        document.addEventListener("keydown", down)
        return () => document.removeEventListener("keydown", down)
    }, [])

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent className="p-0 border-[var(--border-strong)]! bg-[var(--bg-elevated)] shadow-[var(--shadow-modal)]! overflow-hidden">
                {/* Header Metadata */}
                <div className="flex items-center gap-2 px-4 py-2.5 text-[var(--text-muted)] text-[12px] font-medium border-b border-[var(--border-subtle)]">
                    <div className="flex items-center gap-1.5 bg-[var(--bg-sidebar)] border border-[var(--border-subtle)] rounded-[var(--radius-sm)] px-2 py-0.5">
                        <div className="w-2.5 h-2.5 bg-gradient-to-br from-orange-400 to-orange-500 rounded-sm" />
                        <span className="text-[var(--text-primary)] text-[12px] font-medium">KIM</span>
                    </div>
                    <span className="opacity-40 text-[14px]">›</span>
                    <span className="text-[var(--text-secondary)]">New issue</span>
                </div>

                {/* Inputs */}
                <div className="px-5 py-3 flex flex-col gap-1">
                    <input
                        autoFocus
                        type="text"
                        placeholder="Issue title"
                        className="w-full bg-transparent border-none outline-none text-[18px] font-semibold text-[var(--text-primary)] placeholder-[var(--text-muted)]"
                    />
                    <textarea
                        placeholder="Add description..."
                        className="w-full bg-transparent border-none outline-none resize-none text-[14px] min-h-[120px] text-[var(--text-primary)] placeholder-[var(--text-muted)] opacity-60 focus:ring-0 leading-relaxed"
                    />
                </div>

                {/* Bottom Metadata & Controls */}
                <div className="flex items-center justify-between px-4 py-2.5 border-t border-[var(--border-subtle)] bg-[var(--bg-sidebar)]/40">

                    <div className="flex items-center gap-1.5">
                        <MetadataButton icon={Circle} label="Todo" />
                        <MetadataButton icon={AlertCircle} label="Priority" />
                        <MetadataButton icon={User} label="Assignee" />
                        <MetadataButton icon={Tag} label="Label" />
                    </div>

                    <div className="flex items-center gap-3">
                        <label className="flex items-center gap-1.5 text-[11px] font-medium text-[var(--text-muted)] cursor-pointer hover:text-[var(--text-secondary)] transition-colors">
                            <input type="checkbox" className="w-3.5 h-3.5 rounded-[3px] bg-[var(--bg-sidebar)] border-[var(--border-strong)] accent-[var(--accent-indigo)]" />
                            Create more
                        </label>
                        <Button
                            onClick={() => setOpen(false)}
                            className="bg-[var(--accent-indigo)] hover:bg-[var(--accent-indigo-hover)] text-white font-semibold text-[13px] px-4 h-7 shadow-sm border-0 rounded-[var(--radius-sm)]"
                        >
                            Create issue
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}

function MetadataButton({ icon: Icon, label }: { icon: React.ElementType; label: string }) {
    return (
        <button className="flex items-center gap-1.5 px-2 py-1 rounded-[var(--radius-sm)] text-[11px] font-medium text-[var(--text-muted)] border border-[var(--border-subtle)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-secondary)] transition-all duration-100 bg-transparent">
            <Icon className="w-3 h-3" />
            {label}
        </button>
    )
}
