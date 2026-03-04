import { useState, useRef } from 'react'
import { ChevronRight, ChevronLeft, Search, Check } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

// ─── Types ──────────────────────────────────────────────────
export interface CascadingMenuItem {
    id: string
    label: string
    icon?: LucideIcon
    /** If true, shows a checkbox */
    checkable?: boolean
    /** Current checked state (only relevant if checkable) */
    checked?: boolean
    /** Sub-items for a nested menu level */
    children?: CascadingMenuItem[]
    /** Whether the sub-menu has a search input */
    searchable?: boolean
    /** Separator before this item */
    separator?: boolean
    /** Disabled / grayed out */
    disabled?: boolean
    /** Called on click (leaf items) */
    onSelect?: () => void
}

export type SubmenuDirection = 'left' | 'right'

interface CascadingMenuProps {
    items: CascadingMenuItem[]
    /** Currently opened submenu id (managed externally for flexibility) */
    openSubmenuId?: string | null
    onSubmenuChange?: (id: string | null) => void
    /** Called when a checkable item is toggled */
    onCheck?: (itemId: string, parentId: string | null, checked: boolean) => void
    /** Optional header content (e.g. search input) */
    header?: React.ReactNode
    /** Width of the menu */
    width?: number
    /** Direction submenus open towards */
    direction?: SubmenuDirection
    className?: string
}

export function CascadingMenu({
    items,
    openSubmenuId: controlledSubmenuId,
    onSubmenuChange,
    onCheck,
    header,
    width = 240,
    direction = 'right',
    className = '',
}: CascadingMenuProps) {
    const [internalSubmenuId, setInternalSubmenuId] = useState<string | null>(null)
    const openSubmenuId = controlledSubmenuId !== undefined ? controlledSubmenuId : internalSubmenuId
    const setOpenSubmenuId = onSubmenuChange || setInternalSubmenuId

    return (
        <div
            className={`bg-[var(--bg-elevated)] border border-[var(--border-strong)] rounded-[var(--radius-md)] shadow-[var(--shadow-dropdown)] py-1 ${className}`}
            style={{ width }}
        >
            {header}

            {items.map((item) => (
                <CascadingMenuItemRow
                    key={item.id}
                    item={item}
                    isSubmenuOpen={openSubmenuId === item.id}
                    onSubmenuOpen={() => setOpenSubmenuId(item.id)}
                    onSubmenuClose={() => setOpenSubmenuId(null)}
                    onCheck={onCheck}
                    parentId={null}
                    direction={direction}
                />
            ))}
        </div>
    )
}

// ─── Menu Item Row ──────────────────────────────────────────
function CascadingMenuItemRow({
    item,
    isSubmenuOpen,
    onSubmenuOpen,
    onSubmenuClose,
    onCheck,
    parentId,
    direction,
}: {
    item: CascadingMenuItem
    isSubmenuOpen: boolean
    onSubmenuOpen: () => void
    onSubmenuClose: () => void
    onCheck?: (itemId: string, parentId: string | null, checked: boolean) => void
    parentId: string | null
    direction: SubmenuDirection
}) {
    const rowRef = useRef<HTMLDivElement>(null)
    const hasChildren = item.children && item.children.length > 0
    const ChevronIcon = direction === 'left' ? ChevronLeft : ChevronRight

    const handleClick = () => {
        if (item.disabled) return
        if (item.checkable && onCheck) {
            onCheck(item.id, parentId, !item.checked)
        } else if (hasChildren) {
            isSubmenuOpen ? onSubmenuClose() : onSubmenuOpen()
        } else if (item.onSelect) {
            item.onSelect()
        }
    }

    return (
        <>
            {item.separator && <div className="my-1 border-t border-[var(--border-subtle)]" />}
            <div className="relative" ref={rowRef}>
                <button
                    onClick={handleClick}
                    onMouseEnter={hasChildren ? onSubmenuOpen : undefined}
                    className={`w-full flex items-center gap-2.5 px-3 py-[6px] text-[13px] transition-colors ${item.disabled
                        ? 'text-[var(--text-muted)] cursor-default opacity-50'
                        : isSubmenuOpen
                            ? 'bg-[var(--accent-indigo)]/10 text-[var(--text-primary)]'
                            : 'text-[var(--text-primary)] hover:bg-[var(--bg-hover)] cursor-default'
                        }`}
                >
                    {/* Left-side chevron for left direction */}
                    {direction === 'left' && hasChildren && (
                        <ChevronIcon className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" />
                    )}

                    {/* Checkbox */}
                    {item.checkable && (
                        <div className={`w-3.5 h-3.5 rounded-[3px] border flex items-center justify-center shrink-0 transition-colors ${item.checked
                            ? 'bg-[var(--accent-indigo)] border-[var(--accent-indigo)]'
                            : 'border-[var(--border-strong)] bg-transparent'
                            }`}>
                            {item.checked && <Check className="w-2.5 h-2.5 text-white" strokeWidth={3} />}
                        </div>
                    )}

                    {/* Icon */}
                    {item.icon && (
                        <item.icon className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                    )}

                    {/* Label */}
                    <span className="flex-1 text-left truncate font-medium">{item.label}</span>

                    {/* Right-side chevron for right direction */}
                    {direction === 'right' && hasChildren && (
                        <ChevronIcon className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" />
                    )}
                </button>

                {/* Submenu popup */}
                {hasChildren && isSubmenuOpen && (
                    <SubmenuPanel
                        items={item.children!}
                        parentId={item.id}
                        searchable={item.searchable}
                        onCheck={onCheck}
                        direction={direction}
                    />
                )}
            </div>
        </>
    )
}

// ─── Submenu Panel ──────────────────────────────────────────
function SubmenuPanel({
    items,
    parentId,
    searchable,
    onCheck,
    direction,
}: {
    items: CascadingMenuItem[]
    parentId: string
    searchable?: boolean
    onCheck?: (itemId: string, parentId: string | null, checked: boolean) => void
    direction: SubmenuDirection
}) {
    const [search, setSearch] = useState('')

    const filtered = search
        ? items.filter(i => i.label.toLowerCase().includes(search.toLowerCase()))
        : items

    const positionClass = direction === 'left'
        ? 'right-full top-0 mr-1'
        : 'left-full top-0 ml-1'

    return (
        <div className={`absolute ${positionClass} z-50 w-[200px] bg-[var(--bg-elevated)] border border-[var(--border-strong)] rounded-[var(--radius-md)] shadow-[var(--shadow-dropdown)] py-1 animate-in fade-in zoom-in-95 duration-100 ease-out fill-mode-forwards`}>
            {/* Optional search input */}
            {searchable && (
                <div className="px-2 pb-1">
                    <div className="flex items-center gap-2 px-2 py-1.5 rounded-[var(--radius-sm)] border border-[var(--border-subtle)] bg-[var(--bg-app)]">
                        <Search className="w-3 h-3 text-[var(--text-muted)]" />
                        <input
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            placeholder="Filter..."
                            className="flex-1 bg-transparent text-[12px] text-[var(--text-primary)] placeholder-[var(--text-muted)] outline-none border-none"
                            autoFocus
                        />
                    </div>
                </div>
            )}

            {filtered.map(child => (
                <button
                    key={child.id}
                    onClick={() => {
                        if (child.checkable && onCheck) {
                            onCheck(child.id, parentId, !child.checked)
                        } else if (child.onSelect) {
                            child.onSelect()
                        }
                    }}
                    className="w-full flex items-center gap-2.5 px-3 py-[6px] text-[13px] text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors cursor-default"
                >
                    {child.checkable && (
                        <div className={`w-3.5 h-3.5 rounded-[3px] border flex items-center justify-center shrink-0 transition-colors ${child.checked
                            ? 'bg-[var(--accent-indigo)] border-[var(--accent-indigo)]'
                            : 'border-[var(--border-strong)] bg-transparent'
                            }`}>
                            {child.checked && <Check className="w-2.5 h-2.5 text-white" strokeWidth={3} />}
                        </div>
                    )}
                    {child.icon && <child.icon className="w-4 h-4 text-[var(--text-muted)] shrink-0" />}
                    <span className="flex-1 text-left truncate font-medium">{child.label}</span>
                </button>
            ))}

            {filtered.length === 0 && (
                <div className="px-3 py-4 text-center text-[12px] text-[var(--text-muted)]">No results</div>
            )}
        </div>
    )
}
