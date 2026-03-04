import { useState } from 'react'
import { GripVertical, ChevronDown, Check } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

// ─── Types ──────────────────────────────────────────────────
export type ItemVisibility = 'always' | 'when-badged' | 'hidden'

export interface SortableConfigItem {
    id: string
    label: string
    icon?: LucideIcon
    visibility: ItemVisibility
}

export interface SortableConfigGroup {
    id: string
    label: string
    items: SortableConfigItem[]
}

interface SortableConfigListProps {
    groups: SortableConfigGroup[]
    onReorder: (groupId: string, fromIndex: number, toIndex: number) => void
    onVisibilityChange: (groupId: string, itemId: string, visibility: ItemVisibility) => void
}

const VISIBILITY_OPTIONS: { value: ItemVisibility; label: string }[] = [
    { value: 'always', label: 'Always show' },
    { value: 'when-badged', label: 'Show when badged' },
    { value: 'hidden', label: "Don't show" },
]

// ─── Sortable Config List ───────────────────────────────────
export function SortableConfigList({ groups, onReorder, onVisibilityChange }: SortableConfigListProps) {
    return (
        <div className="space-y-5">
            {groups.map(group => (
                <ConfigGroup
                    key={group.id}
                    group={group}
                    onReorder={(from, to) => onReorder(group.id, from, to)}
                    onVisibilityChange={(itemId, vis) => onVisibilityChange(group.id, itemId, vis)}
                />
            ))}
        </div>
    )
}

// ─── Config Group ───────────────────────────────────────────
function ConfigGroup({
    group,
    onReorder,
    onVisibilityChange,
}: {
    group: SortableConfigGroup
    onReorder: (from: number, to: number) => void
    onVisibilityChange: (itemId: string, visibility: ItemVisibility) => void
}) {
    const [draggingIndex, setDraggingIndex] = useState<number | null>(null)
    const [dragOverIndex, setDragOverIndex] = useState<number | null>(null)

    const handleDragStart = (idx: number) => {
        setDraggingIndex(idx)
    }

    const handleDragOver = (e: React.DragEvent, idx: number) => {
        e.preventDefault()
        setDragOverIndex(idx)
    }

    const handleDrop = (idx: number) => {
        if (draggingIndex !== null && draggingIndex !== idx) {
            onReorder(draggingIndex, idx)
        }
        setDraggingIndex(null)
        setDragOverIndex(null)
    }

    const handleDragEnd = () => {
        setDraggingIndex(null)
        setDragOverIndex(null)
    }

    return (
        <div>
            <h4 className="text-[13px] font-semibold text-[var(--text-primary)] mb-2 px-1">{group.label}</h4>
            <div className="rounded-[var(--radius-md)] border border-[var(--border-subtle)] overflow-hidden divide-y divide-[var(--border-subtle)]">
                {group.items.map((item, idx) => (
                    <ConfigItemRow
                        key={item.id}
                        item={item}
                        isDragging={draggingIndex === idx}
                        isDragOver={dragOverIndex === idx}
                        onDragStart={() => handleDragStart(idx)}
                        onDragOver={(e) => handleDragOver(e, idx)}
                        onDrop={() => handleDrop(idx)}
                        onDragEnd={handleDragEnd}
                        onVisibilityChange={(vis) => onVisibilityChange(item.id, vis)}
                    />
                ))}
            </div>
        </div>
    )
}

// ─── Config Item Row ────────────────────────────────────────
function ConfigItemRow({
    item,
    isDragging,
    isDragOver,
    onDragStart,
    onDragOver,
    onDrop,
    onDragEnd,
    onVisibilityChange,
}: {
    item: SortableConfigItem
    isDragging: boolean
    isDragOver: boolean
    onDragStart: () => void
    onDragOver: (e: React.DragEvent) => void
    onDrop: () => void
    onDragEnd: () => void
    onVisibilityChange: (visibility: ItemVisibility) => void
}) {
    const isHidden = item.visibility === 'hidden'

    return (
        <div
            draggable
            onDragStart={onDragStart}
            onDragOver={onDragOver}
            onDrop={onDrop}
            onDragEnd={onDragEnd}
            className={`flex items-center gap-2.5 px-3 py-[8px] bg-[var(--bg-elevated)] transition-all select-none ${isDragging ? 'opacity-40' : ''
                } ${isDragOver ? 'border-t-2 border-t-[var(--accent-indigo)]' : ''}`}
        >
            {/* Drag handle */}
            <div className="cursor-grab active:cursor-grabbing text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors">
                <GripVertical className="w-3.5 h-3.5" />
            </div>

            {/* Icon */}
            {item.icon && (
                <item.icon className={`w-4 h-4 shrink-0 ${isHidden ? 'text-[var(--text-muted)] opacity-40' : 'text-[var(--text-muted)]'}`} />
            )}

            {/* Label */}
            <span className={`flex-1 text-[13px] font-medium ${isHidden ? 'text-[var(--text-muted)]' : 'text-[var(--text-primary)]'}`}>
                {item.label}
            </span>

            {/* Visibility dropdown */}
            <VisibilityDropdown
                value={item.visibility}
                onChange={onVisibilityChange}
            />
        </div>
    )
}

// ─── Visibility Dropdown ────────────────────────────────────
function VisibilityDropdown({
    value,
    onChange,
}: {
    value: ItemVisibility
    onChange: (v: ItemVisibility) => void
}) {
    const [open, setOpen] = useState(false)
    const current = VISIBILITY_OPTIONS.find(o => o.value === value)

    return (
        <div className="relative">
            <button
                onClick={() => setOpen(!open)}
                className="flex items-center gap-1 text-[12px] text-[var(--text-muted)] hover:text-[var(--text-secondary)] transition-colors"
            >
                <span>{current?.label}</span>
                <ChevronDown className="w-3 h-3" />
            </button>

            {open && (
                <>
                    <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
                    <div className="absolute right-0 top-7 z-50 w-[180px] bg-[var(--bg-elevated)] border border-[var(--border-strong)] rounded-[var(--radius-md)] shadow-[var(--shadow-dropdown)] py-1">
                        {VISIBILITY_OPTIONS.map(option => (
                            <button
                                key={option.value}
                                onClick={() => {
                                    onChange(option.value)
                                    setOpen(false)
                                }}
                                className="w-full flex items-center gap-2 px-3 py-[6px] text-[13px] text-[var(--text-primary)] hover:bg-[var(--bg-hover)] transition-colors"
                            >
                                <div className="w-4 flex items-center justify-center">
                                    {value === option.value && <Check className="w-3.5 h-3.5 text-[var(--accent-indigo)]" />}
                                </div>
                                <span className="font-medium">{option.label}</span>
                            </button>
                        ))}
                    </div>
                </>
            )}
        </div>
    )
}
