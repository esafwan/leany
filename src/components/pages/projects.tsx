import { FolderDot, MoreHorizontal, Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { PROJECTS } from '@/lib/data'

export function ProjectsPage() {
    return (
        <div className="flex-1 flex flex-col h-full overflow-hidden">
            <header className="h-[44px] flex items-center justify-between px-6 border-b border-[var(--border-subtle)] shrink-0 bg-[var(--bg-app)]">
                <div className="flex items-center gap-2">
                    <FolderDot className="w-4 h-4 text-[var(--text-muted)]" />
                    <h1 className="font-semibold text-[14px] text-[var(--text-primary)]">Projects</h1>
                    <span className="text-[var(--text-muted)] text-[13px]">{PROJECTS.length}</span>
                </div>
                <Button variant="ghost" size="sm" className="h-7 text-[var(--text-muted)] gap-1.5 hover:text-[var(--text-primary)]">
                    <Plus className="w-3.5 h-3.5" /> New project
                </Button>
            </header>

            <div className="flex-1 overflow-y-auto">
                <div className="max-w-[900px] mx-auto px-6 py-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {PROJECTS.map(project => (
                            <div
                                key={project.name}
                                className="bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded-[var(--radius-md)] p-4 hover:border-[var(--border-strong)] transition-colors cursor-default group shadow-[var(--shadow-sm)]"
                            >
                                <div className="flex items-center justify-between mb-3">
                                    <div className="flex items-center gap-2.5">
                                        <div className={`w-3 h-3 rounded-[3px] ${project.color}`} />
                                        <span className="font-semibold text-[14px] text-[var(--text-primary)]">{project.name}</span>
                                    </div>
                                    <MoreHorizontal className="w-4 h-4 text-[var(--text-muted)] opacity-0 group-hover:opacity-100 transition-opacity" />
                                </div>

                                {/* Progress bar */}
                                <div className="w-full h-1.5 bg-[var(--bg-sidebar)] rounded-full overflow-hidden mb-2">
                                    <div
                                        className={`h-full rounded-full ${project.color} transition-all duration-300`}
                                        style={{ width: `${project.progress}%` }}
                                    />
                                </div>

                                <div className="flex items-center justify-between text-[11px] text-[var(--text-muted)]">
                                    <span>{project.progress}% complete</span>
                                    <span>{project.issueCount} issues</span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    )
}
