import { Layers, Plus, Bug, AlertTriangle, User, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { VIEWS } from '@/lib/data'

const VIEW_ICONS: Record<string, React.ElementType> = {
    bug: Bug,
    alert: AlertTriangle,
    user: User,
    clock: Clock,
}

export function ViewsPage() {
    return (
        <div className="flex-1 flex flex-col h-full overflow-hidden">
            <header className="h-[44px] flex items-center justify-between px-6 border-b border-[var(--border-subtle)] shrink-0 bg-[var(--bg-app)]">
                <div className="flex items-center gap-2">
                    <Layers className="w-4 h-4 text-[var(--text-muted)]" />
                    <h1 className="font-semibold text-[14px] text-[var(--text-primary)]">Views</h1>
                </div>
                <Button variant="ghost" size="sm" className="h-7 text-[var(--text-muted)] gap-1.5 hover:text-[var(--text-primary)]">
                    <Plus className="w-3.5 h-3.5" /> New view
                </Button>
            </header>

            <div className="flex-1 overflow-y-auto">
                <div className="max-w-[700px] mx-auto px-6 py-4 space-y-1">
                    {VIEWS.map(view => {
                        const Icon = VIEW_ICONS[view.icon] || Layers
                        return (
                            <div
                                key={view.name}
                                className="flex items-center gap-3 px-3 py-2.5 rounded-[var(--radius-sm)] hover:bg-[var(--bg-hover)] transition-colors cursor-default group"
                            >
                                <Icon className="w-4 h-4 text-[var(--text-muted)]" />
                                <span className="flex-1 text-[13px] font-medium text-[var(--text-primary)]">{view.name}</span>
                                <span className="text-[11px] text-[var(--text-muted)] bg-[var(--bg-sidebar)] border border-[var(--border-subtle)] px-2 py-0.5 rounded-[3px]">
                                    {view.filter}
                                </span>
                            </div>
                        )
                    })}

                    {VIEWS.length === 0 && (
                        <div className="flex flex-col items-center justify-center py-20 text-[var(--text-muted)]">
                            <Layers className="w-10 h-10 mb-3 opacity-30" />
                            <p className="text-[14px]">No saved views</p>
                            <p className="text-[12px] mt-1">Create a view to save a filtered issue list</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
