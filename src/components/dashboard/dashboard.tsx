import { useState } from 'react'
import {
    Filter,
    SlidersHorizontal,
    Plus,
    MoreHorizontal,
    Circle,
    GripVertical,
    List,
    LayoutGrid,
    ChevronDown,
    Check
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import {
    type Issue,
    type IssueFilter,
    type ViewMode,
    type IssueStatus,
    ALL_ISSUES,
    PRIORITY_CONFIG,
    STATUS_CONFIG,
    STATUS_ORDER,
    filterIssues,
    groupIssuesByStatus,
} from '@/lib/data'
import { FilterPanel, type FilterState } from './filter-panel'

export function Dashboard() {
    const [filter, setFilter] = useState<IssueFilter>('active')
    const [viewMode, setViewMode] = useState<ViewMode>('list')
    const [displayOpen, setDisplayOpen] = useState(false)
    const [filterOpen, setFilterOpen] = useState(false)
    const [filterState, setFilterState] = useState<FilterState>({ priority: [], status: [], labels: [] })

    const filtered = filterIssues(ALL_ISSUES, filter)
    const grouped = groupIssuesByStatus(filtered)

    const activeFilterCount = Object.values(filterState).reduce((sum, arr) => sum + arr.length, 0)

    return (
        <div className="flex-1 flex flex-col h-full">
            {/* Top Header Bar */}
            <header className="h-[44px] flex items-center justify-between px-5 border-b border-[var(--border-subtle)] shrink-0 bg-[var(--bg-app)]">
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-0.5 bg-[var(--bg-sidebar)] rounded-[var(--radius-sm)] p-[3px] border border-[var(--border-subtle)]">
                        <TabButton active={filter === 'all'} onClick={() => setFilter('all')}>All issues</TabButton>
                        <TabButton active={filter === 'active'} onClick={() => setFilter('active')}>Active</TabButton>
                        <TabButton active={filter === 'backlog'} onClick={() => setFilter('backlog')}>Backlog</TabButton>
                    </div>
                    <Button variant="ghost" size="icon" className="h-6 w-6 text-[var(--text-muted)] hover:text-[var(--text-primary)]">
                        <Plus className="w-3.5 h-3.5" />
                    </Button>
                </div>

                <div className="flex items-center gap-1">
                    <div className="relative">
                        <Button
                            variant="ghost"
                            size="sm"
                            className={`h-7 gap-1.5 ${filterOpen || activeFilterCount > 0 ? 'text-[var(--text-primary)]' : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'}`}
                            onClick={() => setFilterOpen(!filterOpen)}
                        >
                            <Filter className="w-3.5 h-3.5" /> Filter
                            {activeFilterCount > 0 && (
                                <span className="ml-0.5 inline-flex items-center justify-center min-w-[16px] h-[16px] bg-[var(--accent-indigo)] text-white text-[9px] font-bold rounded-full px-1">{activeFilterCount}</span>
                            )}
                        </Button>
                        {filterOpen && (
                            <FilterPanel
                                filters={filterState}
                                onFiltersChange={setFilterState}
                                onClose={() => setFilterOpen(false)}
                            />
                        )}
                    </div>
                    <div className="w-px h-4 bg-[var(--border-subtle)]" />
                    <div className="relative">
                        <Button
                            variant="ghost"
                            size="sm"
                            className="h-7 text-[var(--text-muted)] gap-1.5 hover:text-[var(--text-primary)]"
                            onClick={() => setDisplayOpen(!displayOpen)}
                        >
                            <SlidersHorizontal className="w-3.5 h-3.5" /> Display <ChevronDown className="w-3 h-3 opacity-60" />
                        </Button>

                        {/* Display Dropdown */}
                        {displayOpen && (
                            <>
                                <div className="fixed inset-0 z-40" onClick={() => setDisplayOpen(false)} />
                                <div className="absolute right-0 top-9 z-50 w-[220px] bg-[var(--bg-elevated)] border border-[var(--border-strong)] rounded-[var(--radius-md)] shadow-[var(--shadow-dropdown)] py-1 animate-in fade-in slide-in-from-top-1 duration-100">
                                    <div className="px-3 py-2 text-[11px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">Layout</div>
                                    <DropdownItem
                                        icon={<List className="w-3.5 h-3.5" />}
                                        label="List"
                                        active={viewMode === 'list'}
                                        onClick={() => { setViewMode('list'); setDisplayOpen(false) }}
                                    />
                                    <DropdownItem
                                        icon={<LayoutGrid className="w-3.5 h-3.5" />}
                                        label="Board"
                                        active={viewMode === 'board'}
                                        onClick={() => { setViewMode('board'); setDisplayOpen(false) }}
                                    />
                                    <div className="my-1 border-t border-[var(--border-subtle)]" />
                                    <div className="px-3 py-2 text-[11px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">Grouping</div>
                                    <DropdownItem icon={null} label="Status" active={true} onClick={() => setDisplayOpen(false)} />
                                    <DropdownItem icon={null} label="Priority" active={false} onClick={() => setDisplayOpen(false)} />
                                    <DropdownItem icon={null} label="Assignee" active={false} onClick={() => setDisplayOpen(false)} />
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </header>

            {/* Main Content */}
            {viewMode === 'list' ? (
                <ListView grouped={grouped} />
            ) : (
                <BoardView grouped={grouped} />
            )}
        </div>
    )
}

// ─── Tab Button ─────────────────────────────────────────────
function TabButton({ active, children, onClick }: { active: boolean; children: React.ReactNode; onClick: () => void }) {
    return (
        <button
            onClick={onClick}
            className={`px-2.5 py-[3px] rounded-[3px] text-[12px] font-medium transition-all duration-100 ${active
                ? 'bg-[var(--bg-elevated)] text-[var(--text-primary)] shadow-[var(--shadow-sm)]'
                : 'text-[var(--text-muted)] hover:text-[var(--text-secondary)]'
                }`}
        >
            {children}
        </button>
    )
}

// ─── Dropdown Item ──────────────────────────────────────────
function DropdownItem({ icon, label, active, onClick }: { icon: React.ReactNode; label: string; active: boolean; onClick: () => void }) {
    return (
        <button
            onClick={onClick}
            className="w-full flex items-center gap-2.5 px-3 py-[6px] text-[13px] text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors"
        >
            {icon && <span className="text-[var(--text-muted)]">{icon}</span>}
            {!icon && <span className="w-3.5" />}
            <span className="flex-1 text-left">{label}</span>
            {active && <Check className="w-3.5 h-3.5 text-[var(--accent-indigo)]" />}
        </button>
    )
}

// ─── List View ──────────────────────────────────────────────
function ListView({ grouped }: { grouped: Record<IssueStatus, Issue[]> }) {
    return (
        <div className="flex-1 overflow-y-auto">
            <div className="w-full max-w-[1100px] mx-auto px-6 py-3">
                {STATUS_ORDER.map(status => {
                    const issues = grouped[status]
                    if (issues.length === 0) return null
                    const cfg = STATUS_CONFIG[status]
                    return (
                        <IssueGroup
                            key={status}
                            label={cfg.label}
                            count={issues.length}
                            statusColor={cfg.color}
                            statusBg={cfg.bgColor}
                            issues={issues}
                        />
                    )
                })}
            </div>
        </div>
    )
}

// ─── Board (Kanban) View ────────────────────────────────────
function BoardView({ grouped }: { grouped: Record<IssueStatus, Issue[]> }) {
    return (
        <div className="flex-1 overflow-x-auto overflow-y-hidden">
            <div className="flex gap-4 p-5 h-full min-w-max">
                {STATUS_ORDER.map(status => {
                    const issues = grouped[status]
                    const cfg = STATUS_CONFIG[status]
                    return (
                        <div key={status} className="w-[280px] flex flex-col shrink-0">
                            {/* Column Header */}
                            <div className="flex items-center gap-2 mb-3 px-1">
                                <div className={`w-3 h-3 rounded-full border-[1.5px] ${cfg.color} ${cfg.bgColor} shrink-0`} />
                                <span className="font-semibold text-[13px] text-[var(--text-primary)]">{cfg.label}</span>
                                <span className="text-[var(--text-muted)] text-[12px] tabular-nums">{issues.length}</span>
                                <Button variant="ghost" size="icon" className="ml-auto w-5 h-5 text-[var(--text-muted)] opacity-0 group-hover:opacity-100">
                                    <Plus className="w-3 h-3" />
                                </Button>
                            </div>

                            {/* Cards */}
                            <div className="flex-1 overflow-y-auto space-y-2 pr-1">
                                {issues.map(issue => (
                                    <BoardCard key={issue.id} issue={issue} />
                                ))}
                                {issues.length === 0 && (
                                    <div className="flex items-center justify-center py-8 text-[12px] text-[var(--text-muted)] border border-dashed border-[var(--border-subtle)] rounded-[var(--radius-md)]">
                                        No issues
                                    </div>
                                )}
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

// ─── Board Card ─────────────────────────────────────────────
function BoardCard({ issue }: { issue: Issue }) {
    const priority = PRIORITY_CONFIG[issue.priority]
    const PriorityIcon = priority.icon

    return (
        <div className="bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded-[var(--radius-md)] p-3 hover:border-[var(--border-strong)] transition-colors duration-200 cursor-default group shadow-[var(--shadow-sm)]">
            <div className="flex items-start justify-between gap-2 mb-2">
                <span className="font-mono text-[11px] text-[var(--text-muted)]">{issue.id}</span>
                <div className="flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity">
                    <MoreHorizontal className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                </div>
            </div>
            <p className="text-[13px] font-medium text-[var(--text-primary)] leading-snug mb-3">{issue.title}</p>
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <PriorityIcon className={`w-3.5 h-3.5 ${priority.color}`} />
                    {issue.labels?.[0] && (
                        <span className="text-[10px] font-medium text-[var(--text-muted)] bg-[var(--bg-sidebar)] border border-[var(--border-subtle)] px-1.5 py-0.5 rounded-[3px]">
                            {issue.labels[0]}
                        </span>
                    )}
                </div>
                {issue.assignee ? (
                    <div className="w-[18px] h-[18px] rounded-full bg-gradient-to-br from-violet-400 to-violet-600 flex items-center justify-center text-white text-[8px] font-bold">
                        {issue.assignee}
                    </div>
                ) : (
                    <div className="w-[18px] h-[18px] rounded-full border border-dashed border-[var(--border-strong)]" />
                )}
            </div>
        </div>
    )
}

// ─── Issue Group (List View) ────────────────────────────────
function IssueGroup({
    label,
    count,
    statusColor,
    statusBg,
    issues
}: {
    label: string
    count: number
    statusColor: string
    statusBg: string
    issues: Issue[]
}) {
    return (
        <div className="mb-5">
            <div className="flex items-center group mb-1 mt-2 cursor-pointer py-1">
                <div className="flex items-center gap-2 flex-1">
                    <div className={`w-3.5 h-3.5 rounded-full border-[1.5px] ${statusColor} ${statusBg} shrink-0`} />
                    <span className="font-semibold text-[14px] text-[var(--text-primary)]">{label}</span>
                    <span className="text-[var(--text-muted)] text-[13px] tabular-nums">{count}</span>
                </div>
                <Button variant="ghost" size="icon" className="w-6 h-6 opacity-0 group-hover:opacity-100 transition-opacity text-[var(--text-muted)]">
                    <Plus className="w-3.5 h-3.5" />
                </Button>
            </div>

            <div className="flex flex-col rounded-[var(--radius-md)] border border-[var(--border-subtle)] overflow-hidden divide-y divide-[var(--border-subtle)]">
                {issues.map((issue) => (
                    <IssueRow key={issue.id} issue={issue} />
                ))}
            </div>
        </div>
    )
}

// ─── Issue Row (List View) ──────────────────────────────────
function IssueRow({ issue }: { issue: Issue }) {
    const priority = PRIORITY_CONFIG[issue.priority]
    const PriorityIcon = priority.icon
    const statusCfg = STATUS_CONFIG[issue.status]

    return (
        <div className="group relative flex items-center gap-3 px-3 py-[7px] hover:bg-[var(--bg-hover)] transition-colors select-none cursor-default bg-[var(--bg-elevated)]">
            <div className="flex items-center justify-center w-4 opacity-0 group-hover:opacity-40 transition-opacity cursor-grab">
                <GripVertical className="w-3 h-3 text-[var(--text-muted)]" />
            </div>
            <div className="w-4 flex items-center justify-center shrink-0" title={priority.label}>
                <PriorityIcon className={`w-[14px] h-[14px] ${priority.color}`} />
            </div>
            <span className="w-[52px] font-mono text-[var(--text-muted)] text-[12px] tracking-tight shrink-0">{issue.id}</span>
            <div className={`w-3.5 h-3.5 rounded-full border-[1.5px] ${statusCfg.color} ${statusCfg.bgColor} shrink-0`} />
            <span className="flex-1 font-medium text-[var(--text-primary)] text-[13px] truncate">{issue.title}</span>

            {issue.labels?.[0] && (
                <span className="text-[10px] font-medium text-[var(--text-muted)] bg-[var(--bg-sidebar)] border border-[var(--border-subtle)] px-1.5 py-0.5 rounded-[3px] shrink-0">
                    {issue.labels[0]}
                </span>
            )}

            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                <button className="p-1 rounded hover:bg-[var(--bg-hover)]">
                    <MoreHorizontal className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                </button>
            </div>

            <div className="flex items-center gap-3 text-[12px] text-[var(--text-muted)] shrink-0">
                {issue.assignee ? (
                    <div className="w-[18px] h-[18px] rounded-full bg-gradient-to-br from-violet-400 to-violet-600 flex items-center justify-center text-white text-[8px] font-bold">
                        {issue.assignee}
                    </div>
                ) : (
                    <div className="w-[18px] h-[18px] rounded-full border border-dashed border-[var(--border-strong)] flex items-center justify-center">
                        <Circle className="w-2 h-2 text-[var(--text-muted)] opacity-40" />
                    </div>
                )}
                <span className="tabular-nums text-[11px]">{issue.date}</span>
            </div>
        </div>
    )
}
