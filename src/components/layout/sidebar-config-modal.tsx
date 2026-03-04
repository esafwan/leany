import { useState, useCallback } from 'react'
import { Dialog, DialogContent } from '@/components/ui/dialog'
import { SortableConfigList, type SortableConfigGroup, type ItemVisibility } from '@/components/ui/sortable-config-list'
import { ChevronDown, Check, Inbox, CircleDot, FileText, FolderDot, Layers, Users, UserPlus } from 'lucide-react'

// ─── Types ──────────────────────────────────────────────────
type BadgeStyle = 'count' | 'dot'

interface SidebarConfigModalProps {
    open: boolean
    onOpenChange: (open: boolean) => void
}

// ─── Default sidebar config ─────────────────────────────────
const DEFAULT_GROUPS: SortableConfigGroup[] = [
    {
        id: 'personal',
        label: 'Personal',
        items: [
            { id: 'inbox', label: 'Inbox', icon: Inbox, visibility: 'always' },
            { id: 'my-issues', label: 'My issues', icon: CircleDot, visibility: 'always' },
            { id: 'drafts', label: 'Drafts', icon: FileText, visibility: 'when-badged' },
        ]
    },
    {
        id: 'workspace',
        label: 'Workspace',
        items: [
            { id: 'projects', label: 'Projects', icon: FolderDot, visibility: 'always' },
            { id: 'views', label: 'Views', icon: Layers, visibility: 'always' },
            { id: 'teams', label: 'Teams', icon: Users, visibility: 'hidden' },
            { id: 'members', label: 'Members', icon: UserPlus, visibility: 'hidden' },
        ]
    }
]

// ─── Component ──────────────────────────────────────────────
export function SidebarConfigModal({ open, onOpenChange }: SidebarConfigModalProps) {
    const [groups, setGroups] = useState<SortableConfigGroup[]>(DEFAULT_GROUPS)
    const [badgeStyle, setBadgeStyle] = useState<BadgeStyle>('count')
    const [badgeDropdownOpen, setBadgeDropdownOpen] = useState(false)

    // Reorder items within a group
    const handleReorder = useCallback((groupId: string, fromIndex: number, toIndex: number) => {
        setGroups(prev => prev.map(g => {
            if (g.id !== groupId) return g
            const newItems = [...g.items]
            const [moved] = newItems.splice(fromIndex, 1)
            newItems.splice(toIndex, 0, moved)
            return { ...g, items: newItems }
        }))
    }, [])

    // Change visibility for an item
    const handleVisibilityChange = useCallback((groupId: string, itemId: string, visibility: ItemVisibility) => {
        setGroups(prev => prev.map(g => {
            if (g.id !== groupId) return g
            return {
                ...g,
                items: g.items.map(item =>
                    item.id === itemId ? { ...item, visibility } : item
                )
            }
        }))
    }, [])

    return (
        <Dialog open={open} onOpenChange={onOpenChange}>
            <DialogContent className="p-0 border-[var(--border-strong)]! bg-[var(--bg-elevated)] shadow-[var(--shadow-modal)]! overflow-hidden max-w-[520px]!">
                {/* Header */}
                <div className="px-5 pt-5 pb-0">
                    <h2 className="text-[16px] font-semibold text-[var(--text-primary)]">Customize sidebar</h2>
                </div>

                {/* Badge style selector */}
                <div className="mx-5 mt-3 flex items-center justify-between px-4 py-3 rounded-[var(--radius-md)] border border-[var(--border-subtle)] bg-[var(--bg-app)]">
                    <span className="text-[13px] font-medium text-[var(--text-primary)]">Default badge style</span>
                    <div className="relative">
                        <button
                            onClick={() => setBadgeDropdownOpen(!badgeDropdownOpen)}
                            className="flex items-center gap-1.5 text-[12px] text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors"
                        >
                            {/* Badge preview */}
                            {badgeStyle === 'count' ? (
                                <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] bg-[var(--accent-indigo)] text-white text-[10px] font-bold rounded-full px-1">1</span>
                            ) : (
                                <span className="w-2 h-2 rounded-full bg-[var(--accent-indigo)]" />
                            )}
                            <span className="capitalize font-medium text-[var(--text-primary)]">{badgeStyle}</span>
                            <ChevronDown className="w-3 h-3" />
                        </button>

                        {badgeDropdownOpen && (
                            <>
                                <div className="fixed inset-0 z-40" onClick={() => setBadgeDropdownOpen(false)} />
                                <div className="absolute right-0 top-7 z-50 w-[140px] bg-[var(--bg-elevated)] border border-[var(--border-strong)] rounded-[var(--radius-md)] shadow-[var(--shadow-dropdown)] py-1">
                                    {(['count', 'dot'] as BadgeStyle[]).map(style => (
                                        <button
                                            key={style}
                                            onClick={() => { setBadgeStyle(style); setBadgeDropdownOpen(false) }}
                                            className="w-full flex items-center gap-2 px-3 py-[6px] text-[13px] text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors"
                                        >
                                            <div className="w-4 flex items-center justify-center">
                                                {badgeStyle === style && <Check className="w-3.5 h-3.5 text-[var(--accent-indigo)]" />}
                                            </div>
                                            <span className="capitalize font-medium">{style}</span>
                                            {style === 'count' ? (
                                                <span className="ml-auto inline-flex items-center justify-center min-w-[16px] h-[16px] bg-[var(--accent-indigo)] text-white text-[9px] font-bold rounded-full px-0.5">3</span>
                                            ) : (
                                                <span className="ml-auto w-2 h-2 rounded-full bg-[var(--accent-indigo)]" />
                                            )}
                                        </button>
                                    ))}
                                </div>
                            </>
                        )}
                    </div>
                </div>

                {/* Sortable lists */}
                <div className="px-5 pb-5 pt-2">
                    <SortableConfigList
                        groups={groups}
                        onReorder={handleReorder}
                        onVisibilityChange={handleVisibilityChange}
                    />
                </div>
            </DialogContent>
        </Dialog>
    )
}
