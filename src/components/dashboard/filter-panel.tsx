import { useState, useCallback } from 'react'
import {
    CascadingMenu,
    type CascadingMenuItem,
} from '@/components/ui/cascading-menu'
import {
    Search,
    Sparkles,
    SlidersHorizontal,
    CircleDot,
    BarChart3,
    Tag,
    UserCheck,
    Users,
    UserPlus,
    Heart,
    Calendar,
    FolderMinus,
    Milestone,
    GitBranch,
    File,
    Type,
    FolderDot,
    Minus,
    AlertCircle,
    ArrowUp,
    ArrowDown,
} from 'lucide-react'

// ─── Types ──────────────────────────────────────────────────
export interface FilterState {
    priority: string[]
    status: string[]
    labels: string[]
    [key: string]: string[]
}

interface FilterPanelProps {
    filters: FilterState
    onFiltersChange: (filters: FilterState) => void
    onClose: () => void
}

// ─── Priority / Status value configs ────────────────────────
const PRIORITY_VALUES = [
    { id: 'none', label: 'No priority', icon: Minus },
    { id: 'urgent', label: 'Urgent', icon: AlertCircle },
    { id: 'high', label: 'High', icon: ArrowUp },
    { id: 'medium', label: 'Medium', icon: BarChart3 },
    { id: 'low', label: 'Low', icon: ArrowDown },
]

const STATUS_VALUES = [
    { id: 'backlog', label: 'Backlog' },
    { id: 'todo', label: 'Todo' },
    { id: 'in-progress', label: 'In Progress' },
    { id: 'done', label: 'Done' },
    { id: 'cancelled', label: 'Cancelled' },
]

const LABEL_VALUES = [
    { id: 'bug', label: 'Bug' },
    { id: 'feature', label: 'Feature' },
    { id: 'improvement', label: 'Improvement' },
    { id: 'design', label: 'Design' },
    { id: 'docs', label: 'Documentation' },
]

// ─── Component ──────────────────────────────────────────────
export function FilterPanel({ filters, onFiltersChange, onClose }: FilterPanelProps) {
    const [openSubmenuId, setOpenSubmenuId] = useState<string | null>(null)

    const toggleFilter = useCallback((itemId: string, category: string | null, checked: boolean) => {
        if (!category) return
        const key = category as keyof FilterState
        onFiltersChange({
            ...filters,
            [key]: checked
                ? [...(filters[key] || []), itemId]
                : (filters[key] || []).filter(id => id !== itemId),
        })
    }, [filters, onFiltersChange])

    // Build menu items dynamically so we get live checked state from filters prop
    const menuItems: CascadingMenuItem[] = [
        {
            id: 'ai-filter',
            label: 'AI Filter',
            icon: Sparkles,
            onSelect: () => { },
        },
        {
            id: 'advanced',
            label: 'Advanced filter',
            icon: SlidersHorizontal,
            separator: true,
            onSelect: () => { },
        },
        {
            id: 'status',
            label: 'Status',
            icon: CircleDot,
            separator: true,
            searchable: true,
            children: STATUS_VALUES.map(s => ({
                id: s.id,
                label: s.label,
                checkable: true,
                checked: (filters.status || []).includes(s.id),
            })),
        },
        {
            id: 'priority',
            label: 'Priority',
            icon: BarChart3,
            searchable: true,
            children: PRIORITY_VALUES.map(p => ({
                id: p.id,
                label: p.label,
                icon: p.icon,
                checkable: true,
                checked: (filters.priority || []).includes(p.id),
            })),
        },
        {
            id: 'labels',
            label: 'Labels',
            icon: Tag,
            searchable: true,
            children: LABEL_VALUES.map(l => ({
                id: l.id,
                label: l.label,
                checkable: true,
                checked: (filters.labels || []).includes(l.id),
            })),
        },
        {
            id: 'lead',
            label: 'Lead',
            icon: UserCheck,
            children: [{ id: 'user-1', label: 'safwan', checkable: true, checked: false }],
        },
        {
            id: 'members',
            label: 'Members',
            icon: Users,
            children: [{ id: 'user-1', label: 'safwan', checkable: true, checked: false }],
        },
        {
            id: 'creator',
            label: 'Creator',
            icon: UserPlus,
            children: [{ id: 'user-1', label: 'safwan', checkable: true, checked: false }],
        },
        {
            id: 'health',
            label: 'Health',
            icon: Heart,
            children: [
                { id: 'on-track', label: 'On track', checkable: true, checked: false },
                { id: 'at-risk', label: 'At risk', checkable: true, checked: false },
                { id: 'off-track', label: 'Off track', checkable: true, checked: false },
            ],
        },
        {
            id: 'dates',
            label: 'Dates',
            icon: Calendar,
            children: [
                { id: 'this-week', label: 'This week', checkable: true, checked: false },
                { id: 'this-month', label: 'This month', checkable: true, checked: false },
                { id: 'overdue', label: 'Overdue', checkable: true, checked: false },
            ],
        },
        {
            id: 'no-initiatives',
            label: 'No initiatives',
            icon: FolderMinus,
            onSelect: () => { },
        },
        {
            id: 'milestones',
            label: 'Milestones',
            icon: Milestone,
            children: [
                { id: 'v1', label: 'v1.0', checkable: true, checked: false },
                { id: 'v2', label: 'v2.0', checkable: true, checked: false },
            ],
        },
        {
            id: 'relations',
            label: 'Relations',
            icon: GitBranch,
            children: [
                { id: 'blocks', label: 'Blocks', checkable: true, checked: false },
                { id: 'blocked-by', label: 'Blocked by', checkable: true, checked: false },
                { id: 'related', label: 'Related', checkable: true, checked: false },
            ],
        },
        {
            id: 'template',
            label: 'Template',
            icon: File,
            separator: true,
            children: [
                { id: 'bug-report', label: 'Bug report', checkable: true, checked: false },
                { id: 'feature-request', label: 'Feature request', checkable: true, checked: false },
            ],
        },
        {
            id: 'title-summary',
            label: 'Title & summary',
            icon: Type,
            onSelect: () => { },
        },
        {
            id: 'specific-project',
            label: 'Specific project',
            icon: FolderDot,
            children: [
                { id: 'onboarding', label: 'Onboarding', checkable: true, checked: false },
                { id: 'infrastructure', label: 'Infrastructure', checkable: true, checked: false },
            ],
        },
    ]

    // Search header
    const header = (
        <div className="px-2 pb-1 pt-1">
            <div className="flex items-center gap-2 px-2 py-1.5 text-[12px]">
                <Search className="w-3 h-3 text-[var(--text-muted)]" />
                <input
                    placeholder="Add Filter..."
                    className="flex-1 bg-transparent text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none border-none text-[13px]"
                />
                <kbd className="kbd-key">F</kbd>
            </div>
        </div>
    )

    return (
        <>
            <div className="fixed inset-0 z-40" onClick={onClose} />
            <div className="absolute right-0 top-9 z-50 animate-in fade-in slide-in-from-top-1 zoom-in-95 duration-100 ease-out fill-mode-forwards">
                <CascadingMenu
                    items={menuItems}
                    openSubmenuId={openSubmenuId}
                    onSubmenuChange={setOpenSubmenuId}
                    onCheck={toggleFilter}
                    header={header}
                    width={240}
                    direction="left"
                />
            </div>
        </>
    )
}
