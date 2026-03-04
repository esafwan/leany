import { useState } from 'react'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Plus, Target, Users, Calendar, FolderDot, ChevronRight, Milestone } from 'lucide-react'
import { toast } from 'sonner'

export function ProjectCreationModal({ open, onOpenChange }: { open: boolean, onOpenChange: (open: boolean) => void }) {
    const handleCreate = () => {
        onOpenChange(false)
        toast.success('Project created successfully')
    }

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="p-0 border-[var(--border-strong)]! bg-[var(--bg-elevated)] shadow-[var(--shadow-modal)]! overflow-hidden sm:max-w-[700px]">
                {/* Header Metadata */}
                <div className="flex items-center gap-2 px-4 py-2.5 text-[var(--text-muted)] text-[12px] font-medium border-b border-[var(--border-subtle)]">
                    <span className="text-[var(--text-secondary)]">New project</span>
                </div>

                <div className="flex h-[400px]">
                    {/* Left: Main details */}
                    <div className="flex-1 flex flex-col px-6 py-5 border-r border-[var(--border-subtle)]">
                        <div className="flex gap-3 mb-4">
                            {/* Icon Selector Button */}
                            <button className="w-10 h-10 shrink-0 border border-[var(--border-subtle)] bg-[var(--bg-app)] hover:bg-[var(--bg-hover)] rounded-[var(--radius-sm)] flex items-center justify-center transition-colors">
                                <FolderDot className="w-5 h-5 text-[var(--text-secondary)]" />
                            </button>
                            <div className="flex-1 flex flex-col gap-1">
                                <input
                                    autoFocus
                                    type="text"
                                    placeholder="Project Title"
                                    className="w-full bg-transparent border-none outline-none text-[18px] font-semibold text-[var(--text-primary)] placeholder-[var(--text-muted)] mt-1"
                                />
                                <div className="flex items-center gap-2 text-[12px] text-[var(--text-muted)] mt-1">
                                    <span>KMI-XXX</span>
                                </div>
                            </div>
                        </div>

                        <textarea
                            placeholder="Add description..."
                            className="w-full flex-1 bg-transparent border-none outline-none resize-none text-[14px] text-[var(--text-primary)] placeholder-[var(--text-muted)] opacity-60 focus:ring-0 leading-relaxed mb-4"
                        />
                    </div>

                    {/* Right: Metadata & Milestones */}
                    <div className="w-[240px] shrink-0 bg-[var(--bg-app)] flex flex-col h-full">
                        <div className="p-4 space-y-4 flex-1 overflow-y-auto">
                            <div className="space-y-1">
                                <div className="text-[11px] font-semibold text-[var(--text-muted)] uppercase tracking-wider px-1">Details</div>
                                <MetadataRow icon={Target} label="Lead" value="safwan" />
                                <MetadataRow icon={Users} label="Members" value="Add members..." />
                            </div>

                            <div className="space-y-1">
                                <div className="text-[11px] font-semibold text-[var(--text-muted)] uppercase tracking-wider px-1 mb-1.5 flex items-center justify-between">
                                    <span>Milestones</span>
                                    <button className="opacity-60 hover:opacity-100 transition-opacity">
                                        <Plus className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                                <div className="text-[12px] text-[var(--text-muted)] border border-dashed border-[var(--border-subtle)] rounded-[var(--radius-sm)] p-3 text-center flex flex-col items-center gap-1">
                                    <Milestone className="w-4 h-4 opacity-50" />
                                    <span>No milestones added</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Controls */}
                <div className="flex items-center justify-between px-4 py-3 border-t border-[var(--border-subtle)] bg-[var(--bg-sidebar)]/40">
                    <div />
                    <div className="flex items-center gap-2">
                        <Button variant="ghost" className="h-7 text-xs px-3" onClick={() => onOpenChange(false)}>
                            Cancel
                        </Button>
                        <Button variant="primary" className="h-7 text-xs px-4" onClick={handleCreate}>
                            Create project
                        </Button>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}

function MetadataRow({ icon: Icon, label, value }: { icon: any, label: string, value: string }) {
    return (
        <button className="w-full flex items-center justify-between px-2 py-1.5 rounded-[var(--radius-sm)] hover:bg-[var(--bg-hover)] transition-colors text-[12px] group">
            <span className="flex items-center gap-2 text-[var(--text-muted)]">
                <Icon className="w-3.5 h-3.5" />
                <span>{label}</span>
            </span>
            <span className="flex items-center gap-1 text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]">
                {value}
                <ChevronRight className="w-3 h-3 opacity-40 group-hover:opacity-100 transition-opacity" />
            </span>
        </button>
    )
}
