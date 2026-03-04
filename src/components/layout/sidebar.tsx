import { useState, useCallback } from 'react'
import {
    Inbox,
    CircleDot,
    Layers,
    FolderDot,
    CheckCircle2,
    Search,
    Settings,
    Moon,
    Sun,
    Hash,
    ChevronDown,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { useTheme } from 'next-themes'
import type { SidebarPage } from '@/lib/data'
import { SidebarConfigModal } from './sidebar-config-modal'

interface SidebarItem {
    name: string
    icon: LucideIcon
    page: SidebarPage
    shortcut?: string
    count?: number
    team?: string
}

interface SidebarGroup {
    name: string | null
    items: SidebarItem[]
}

const SIDEBAR_GROUPS: SidebarGroup[] = [
    {
        name: null,
        items: [
            { name: 'Inbox', icon: Inbox, page: 'inbox', shortcut: 'G I', count: 3 },
            { name: 'My issues', icon: CircleDot, page: 'my-issues', shortcut: 'G M', count: 12 },
        ]
    },
    {
        name: 'Workspace',
        items: [
            { name: 'Projects', icon: FolderDot, page: 'projects' },
            { name: 'Views', icon: Layers, page: 'views' },
        ]
    },
    {
        name: 'Your teams',
        items: [
            { name: 'Issues', icon: CheckCircle2, page: 'issues', team: 'KIM' },
            { name: 'Cycles', icon: Hash, page: 'cycles', team: 'KIM' },
        ]
    }
]

interface SidebarProps {
    activePage: SidebarPage
    onPageChange: (page: SidebarPage) => void
}

export function Sidebar({ activePage, onPageChange }: SidebarProps) {
    const { theme, setTheme } = useTheme()
    const [configOpen, setConfigOpen] = useState(false)
    const [collapsedSections, setCollapsedSections] = useState<Record<string, boolean>>({})
    const toggleSection = useCallback((name: string) => {
        setCollapsedSections(prev => ({ ...prev, [name]: !prev[name] }))
    }, [])

    return (
        <aside className="w-[var(--sidebar-width)] h-full bg-[var(--bg-sidebar)] border-r border-[var(--border-subtle)] flex flex-col pt-3 pb-2 select-none shrink-0">

            {/* Workspace Header */}
            <div className="px-4 pb-3 flex items-center justify-between">
                <div className="flex items-center gap-2 group cursor-pointer hover:opacity-80 transition-opacity">
                    <div className="w-5 h-5 bg-gradient-to-br from-orange-400 to-orange-500 rounded-[var(--radius-xs)] flex items-center justify-center text-white font-bold text-[10px] shadow-sm">
                        KI
                    </div>
                    <span className="font-semibold text-[14px] text-[var(--text-primary)]">Kimi</span>
                </div>
                <div className="flex gap-0.5 text-[var(--text-muted)]">
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 rounded-[var(--radius-xs)] hover:bg-[var(--bg-hover)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                        onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
                    >
                        {theme === 'dark' ? <Sun className="w-[14px] h-[14px]" /> : <Moon className="w-[14px] h-[14px]" />}
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 rounded-[var(--radius-xs)] hover:bg-[var(--bg-hover)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                        onClick={() => document.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', metaKey: true }))}
                    >
                        <Search className="w-[14px] h-[14px]" />
                    </Button>
                    <Button
                        variant="ghost"
                        size="icon"
                        className="h-6 w-6 rounded-[var(--radius-xs)] hover:bg-[var(--bg-hover)] text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
                        onClick={() => setConfigOpen(true)}
                    >
                        <Settings className="w-[14px] h-[14px]" />
                    </Button>
                </div>
            </div>

            {/* Navigation Groups */}
            <nav className="flex-1 overflow-y-auto px-2 space-y-4">
                {SIDEBAR_GROUPS.map((group, idx) => (
                    <CollapsibleGroup
                        key={idx}
                        group={group}
                        activePage={activePage}
                        onPageChange={onPageChange}
                        collapsedSections={collapsedSections}
                        onToggleCollapse={toggleSection}
                    />
                ))}
            </nav>

            {/* Bottom User Section */}
            <div className="px-2 pt-2 border-t border-[var(--border-subtle)]">
                <button className="w-full flex items-center gap-2.5 px-2 py-[5px] rounded-[var(--radius-sm)] text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)] transition-all duration-100">
                    <div className="w-5 h-5 rounded-full bg-gradient-to-br from-violet-400 to-violet-600 flex items-center justify-center text-white text-[9px] font-bold">
                        S
                    </div>
                    <span className="text-[13px] truncate">safwan</span>
                </button>
            </div>

            <SidebarConfigModal open={configOpen} onOpenChange={setConfigOpen} />
        </aside>
    )
}

// ─── Collapsible Group ──────────────────────────────────────
function CollapsibleGroup({
    group,
    activePage,
    onPageChange,
    collapsedSections,
    onToggleCollapse,
}: {
    group: SidebarGroup
    activePage: SidebarPage
    onPageChange: (page: SidebarPage) => void
    collapsedSections: Record<string, boolean>
    onToggleCollapse: (name: string) => void
}) {
    const isCollapsed = group.name ? collapsedSections[group.name] : false

    return (
        <div>
            {group.name ? (
                <button
                    onClick={() => onToggleCollapse(group.name!)}
                    className="w-full flex items-center gap-1 px-2 mb-1 text-[11px] font-semibold text-[var(--text-muted)] uppercase tracking-wider opacity-70 hover:opacity-100 transition-opacity cursor-default"
                >
                    <ChevronDown className={`w-3 h-3 transition-transform duration-150 ${isCollapsed ? '-rotate-90' : ''}`} />
                    <span>{group.name}</span>
                </button>
            ) : null}

            {!isCollapsed && (
                <ul className="space-y-[1px]">
                    {group.items.map((item, itemIdx) => {
                        const isActive = activePage === item.page
                        return (
                            <li key={itemIdx}>
                                <button
                                    onClick={() => onPageChange(item.page)}
                                    className={`w-full flex items-center gap-2.5 px-2 py-[5px] rounded-[var(--radius-sm)] transition-all duration-100 group ${isActive
                                        ? 'bg-[var(--bg-hover)] text-[var(--text-primary)]'
                                        : 'text-[var(--text-secondary)] hover:bg-[var(--bg-hover)] hover:text-[var(--text-primary)]'
                                        }`}
                                >
                                    <item.icon className={`w-[15px] h-[15px] shrink-0 ${isActive ? 'opacity-100' : 'opacity-60 group-hover:opacity-90'} transition-opacity`} />
                                    <span className="truncate text-[13px]">{item.name}</span>
                                    {item.count != null && (
                                        <span className="ml-auto text-[11px] text-[var(--text-muted)] tabular-nums">{item.count}</span>
                                    )}
                                </button>
                            </li>
                        )
                    })}
                </ul>
            )}
        </div>
    )
}
