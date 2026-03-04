import { useState, useRef, useCallback } from 'react'
import {
    Inbox as InboxIcon,
    Circle,
    MessageCircle,
    ArrowRight,
    MoreHorizontal,
    CheckCircle2,
    Clock,
    Tag,
    Milestone,
    Star,
    Bell,
    BellOff,
} from 'lucide-react'
import { Button } from '@/components/ui/button'

// ─── Types ──────────────────────────────────────────────────
interface InboxItem {
    id: number
    issueId: string
    title: string
    subtitle: string
    time: string
    read: boolean
    type: 'status' | 'assignment' | 'comment' | 'mention'
    // Detail content
    issueTitle: string
    issueDescription?: string
    issueStatus: string
    issuePriority: string
    issueAssignee: string | null
    issueProject: string
    issueLabels: string[]
    activity: ActivityItem[]
}

interface ActivityItem {
    user: string
    action: string
    time: string
    content?: string
}

// ─── Dummy Data ─────────────────────────────────────────────
const INBOX_DATA: InboxItem[] = [
    {
        id: 1,
        issueId: 'KIM-7',
        title: 'Configure CI/CD pipeline',
        subtitle: 'Mentioned in a reply by paco',
        time: '2h ago',
        read: false,
        type: 'mention',
        issueTitle: 'Configure CI/CD pipeline',
        issueDescription: 'Set up the continuous integration and deployment pipeline for the project.',
        issueStatus: 'In Progress',
        issuePriority: 'Urgent',
        issueAssignee: 'S',
        issueProject: 'Infrastructure',
        issueLabels: ['devops'],
        activity: [
            { user: 'safwan', action: 'created the issue', time: '3 days ago' },
            { user: 'paco', action: 'mentioned you in a comment', time: '2h ago', content: 'Hey @safwan, can you take a look at the pipeline config? I think we need to add caching for the build step.' },
        ],
    },
    {
        id: 2,
        issueId: 'KIM-1',
        title: 'Get familiar with Linear',
        subtitle: 'Marked as completed by romain',
        time: '4h ago',
        read: false,
        type: 'status',
        issueTitle: 'Get familiar with Linear',
        issueDescription: 'Go through the onboarding flow and explore all features.',
        issueStatus: 'Done',
        issuePriority: 'High',
        issueAssignee: 'S',
        issueProject: 'Onboarding',
        issueLabels: ['onboarding'],
        activity: [
            { user: 'safwan', action: 'created the issue', time: '1 week ago' },
            { user: 'romain', action: 'marked as completed', time: '4h ago' },
        ],
    },
    {
        id: 3,
        issueId: 'KIM-5',
        title: 'Customize workspace settings',
        subtitle: 'New comment from romain',
        time: '1d ago',
        read: true,
        type: 'comment',
        issueTitle: 'Customize workspace settings',
        issueDescription: 'Configure the workspace with team preferences and defaults.',
        issueStatus: 'In Progress',
        issuePriority: 'Medium',
        issueAssignee: 'S',
        issueProject: 'Settings',
        issueLabels: ['settings'],
        activity: [
            { user: 'safwan', action: 'created the issue', time: '5 days ago' },
            { user: 'romain', action: 'left a comment', time: '1d ago', content: 'We should also update the notification preferences while we are at it.' },
        ],
    },
    {
        id: 4,
        issueId: 'KIM-11',
        title: 'Write unit tests for auth module',
        subtitle: 'Marked as completed',
        time: '2d ago',
        read: true,
        type: 'status',
        issueTitle: 'Write unit tests for auth module',
        issueDescription: 'Add comprehensive test coverage for authentication flows.',
        issueStatus: 'Done',
        issuePriority: 'High',
        issueAssignee: 'S',
        issueProject: 'Auth',
        issueLabels: ['testing'],
        activity: [
            { user: 'safwan', action: 'created the issue', time: '2 weeks ago' },
            { user: 'safwan', action: 'marked as completed', time: '2d ago' },
        ],
    },
    {
        id: 5,
        issueId: 'KIM-6',
        title: 'Invite team members',
        subtitle: 'Assigned by edith',
        time: '3d ago',
        read: true,
        type: 'assignment',
        issueTitle: 'Invite team members',
        issueDescription: 'Send invitations to the rest of the team to join the workspace.',
        issueStatus: 'In Progress',
        issuePriority: 'High',
        issueAssignee: null,
        issueProject: 'Onboarding',
        issueLabels: ['team'],
        activity: [
            { user: 'edith', action: 'created the issue', time: '1 week ago' },
            { user: 'edith', action: 'assigned to you', time: '3d ago' },
        ],
    },
    {
        id: 6,
        issueId: 'KIM-12',
        title: 'Deploy staging environment',
        subtitle: 'New comment from paco',
        time: '4d ago',
        read: true,
        type: 'comment',
        issueTitle: 'Deploy staging environment',
        issueDescription: 'Set up and deploy the staging environment for QA testing.',
        issueStatus: 'Done',
        issuePriority: 'Medium',
        issueAssignee: 'S',
        issueProject: 'Infrastructure',
        issueLabels: ['devops'],
        activity: [
            { user: 'safwan', action: 'created the issue', time: '2 weeks ago' },
            { user: 'safwan', action: 'marked as completed', time: '5d ago' },
            { user: 'paco', action: 'left a comment', time: '4d ago', content: 'Staging is live and looking good! We can start QA testing.' },
        ],
    },
]

const TYPE_ICONS = {
    status: ArrowRight,
    assignment: Circle,
    comment: MessageCircle,
    mention: Circle,
}

// ─── Main Component ─────────────────────────────────────────
export function InboxPage() {
    const [selectedId, setSelectedId] = useState<number>(INBOX_DATA[0].id)
    const [listWidth, setListWidth] = useState(340)
    const [isResizing, setIsResizing] = useState(false)
    const resizeRef = useRef<{ startX: number; startWidth: number } | null>(null)

    const selectedItem = INBOX_DATA.find(i => i.id === selectedId)
    const unreadCount = INBOX_DATA.filter(i => !i.read).length

    // ─── Resize handler ─────────────────────────
    const handleResizeStart = useCallback((e: React.MouseEvent) => {
        e.preventDefault()
        resizeRef.current = { startX: e.clientX, startWidth: listWidth }
        setIsResizing(true)

        const handleMouseMove = (e: MouseEvent) => {
            if (!resizeRef.current) return
            const delta = e.clientX - resizeRef.current.startX
            const newWidth = Math.max(260, Math.min(600, resizeRef.current.startWidth + delta))
            setListWidth(newWidth)
        }

        const handleMouseUp = () => {
            setIsResizing(false)
            resizeRef.current = null
            document.removeEventListener('mousemove', handleMouseMove)
            document.removeEventListener('mouseup', handleMouseUp)
        }

        document.addEventListener('mousemove', handleMouseMove)
        document.addEventListener('mouseup', handleMouseUp)
    }, [listWidth])

    return (
        <div className="flex-1 flex h-full overflow-hidden">
            {/* ─── Left: Notification List (resizable) ─── */}
            <div className="flex flex-col h-full shrink-0 border-r border-[var(--border-subtle)]" style={{ width: listWidth }}>
                {/* Header */}
                <header className="h-[44px] flex items-center gap-2 px-4 border-b border-[var(--border-subtle)] shrink-0 bg-[var(--bg-app)]">
                    <InboxIcon className="w-4 h-4 text-[var(--text-muted)]" />
                    <span className="font-semibold text-[14px] text-[var(--text-primary)]">Inbox</span>
                    {unreadCount > 0 && (
                        <span className="inline-flex items-center justify-center min-w-[18px] h-[18px] bg-[var(--accent-indigo)] text-white text-[10px] font-bold rounded-full px-1">
                            {unreadCount}
                        </span>
                    )}
                </header>

                {/* Notification list */}
                <div className="flex-1 overflow-y-auto">
                    {INBOX_DATA.map(item => {
                        const TypeIcon = TYPE_ICONS[item.type]
                        const isSelected = selectedId === item.id
                        return (
                            <button
                                key={item.id}
                                onClick={() => setSelectedId(item.id)}
                                className={`w-full text-left px-4 py-3 border-b border-[var(--border-subtle)] transition-colors cursor-default ${isSelected
                                    ? 'bg-[var(--accent-indigo)]/8'
                                    : 'hover:bg-[var(--bg-hover)]'
                                    }`}
                            >
                                <div className="flex items-start gap-3">
                                    {/* Unread dot */}
                                    <div className="w-2 pt-1.5 shrink-0">
                                        {!item.read && <div className="w-2 h-2 rounded-full bg-[var(--accent-indigo)]" />}
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-0.5">
                                            <span className={`text-[13px] font-medium truncate ${item.read ? 'text-[var(--text-muted)]' : 'text-[var(--text-primary)]'}`}>
                                                {item.title}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-1.5">
                                            <TypeIcon className="w-3 h-3 text-[var(--text-muted)] shrink-0" />
                                            <span className="text-[12px] text-[var(--text-muted)] truncate">{item.subtitle}</span>
                                        </div>
                                    </div>

                                    {/* Time + Status */}
                                    <div className="flex items-center gap-2 shrink-0">
                                        <span className="text-[11px] text-[var(--text-muted)] tabular-nums">{item.time}</span>
                                        {item.type === 'status' && (
                                            <CheckCircle2 className={`w-3.5 h-3.5 ${item.issueStatus === 'Done' ? 'text-blue-500' : 'text-[var(--text-muted)]'}`} />
                                        )}
                                        {item.type === 'mention' && (
                                            <div className="w-3.5 h-3.5 rounded-full bg-orange-500/20 flex items-center justify-center">
                                                <span className="text-[7px] font-bold text-orange-400">@</span>
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </button>
                        )
                    })}
                </div>
            </div>

            {/* ─── Resize Handle ─── */}
            <div
                className={`w-[3px] shrink-0 cursor-col-resize group hover:bg-[var(--accent-indigo)]/30 transition-colors ${isResizing ? 'bg-[var(--accent-indigo)]/40' : ''}`}
                onMouseDown={handleResizeStart}
            />

            {/* ─── Center: Issue Detail ─── */}
            {selectedItem ? (
                <>
                    <div className="flex-1 flex flex-col h-full overflow-hidden min-w-0">
                        {/* Detail header */}
                        <header className="h-[44px] flex items-center justify-between px-5 border-b border-[var(--border-subtle)] shrink-0 bg-[var(--bg-app)]">
                            <div className="flex items-center gap-2 text-[12px] text-[var(--text-muted)]">
                                <span className="font-medium text-[var(--text-secondary)]">{selectedItem.issueProject}</span>
                                <span className="opacity-40">›</span>
                                <span className="font-mono">{selectedItem.issueId}</span>
                            </div>
                            <div className="flex items-center gap-1">
                                <Button variant="ghost" size="sm" className="h-7 text-[11px] gap-1 text-red-400 hover:text-red-300 hover:bg-red-500/10">
                                    <BellOff className="w-3 h-3" /> Delete notification
                                </Button>
                                <Button variant="ghost" size="sm" className="h-7 text-[11px] gap-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]">
                                    <Clock className="w-3 h-3" /> Snooze
                                </Button>
                                <Button variant="ghost" size="sm" className="h-7 text-[11px] gap-1 text-[var(--text-muted)] hover:text-[var(--text-primary)]">
                                    <Bell className="w-3 h-3" /> Unsubscribe
                                </Button>
                            </div>
                        </header>

                        {/* Detail body */}
                        <div className="flex-1 overflow-y-auto px-8 py-6">
                            {/* Issue title */}
                            <h1 className="text-[22px] font-semibold text-[var(--text-primary)] mb-2">
                                {selectedItem.issueTitle}
                            </h1>

                            {/* Description */}
                            {selectedItem.issueDescription && (
                                <p className="text-[14px] text-[var(--text-secondary)] leading-relaxed mb-6 opacity-60">
                                    {selectedItem.issueDescription}
                                </p>
                            )}

                            {/* Activity section */}
                            <div className="mt-6 border-t border-[var(--border-subtle)] pt-5">
                                <h3 className="text-[13px] font-semibold text-[var(--text-primary)] mb-4 flex items-center gap-2">
                                    Activity
                                </h3>
                                <div className="space-y-4">
                                    {selectedItem.activity.map((act, idx) => (
                                        <div key={idx} className="flex gap-3">
                                            {/* Avatar */}
                                            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-violet-400 to-violet-600 flex items-center justify-center text-white text-[9px] font-bold shrink-0 mt-0.5">
                                                {act.user[0].toUpperCase()}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2 text-[12px]">
                                                    <span className="font-semibold text-[var(--text-primary)]">{act.user}</span>
                                                    <span className="text-[var(--text-muted)]">{act.action}</span>
                                                    <span className="text-[var(--text-muted)] opacity-60 ml-auto shrink-0">{act.time}</span>
                                                </div>
                                                {act.content && (
                                                    <div className="mt-1.5 text-[13px] text-[var(--text-secondary)] leading-relaxed bg-[var(--bg-sidebar)] rounded-[var(--radius-md)] px-3 py-2 border border-[var(--border-subtle)]">
                                                        {act.content}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* ─── Right: Metadata Sidebar ─── */}
                    <div className="w-[260px] shrink-0 border-l border-[var(--border-subtle)] bg-[var(--bg-app)] h-full overflow-y-auto">
                        {/* Issue ID header */}
                        <div className="h-[44px] flex items-center justify-between px-4 border-b border-[var(--border-subtle)]">
                            <span className="font-mono text-[12px] text-[var(--text-muted)]">{selectedItem.issueId}</span>
                            <div className="flex items-center gap-1">
                                <Button variant="ghost" size="icon" className="w-6 h-6 text-[var(--text-muted)]">
                                    <Star className="w-3.5 h-3.5" />
                                </Button>
                                <Button variant="ghost" size="icon" className="w-6 h-6 text-[var(--text-muted)]">
                                    <MoreHorizontal className="w-3.5 h-3.5" />
                                </Button>
                            </div>
                        </div>

                        {/* Metadata rows */}
                        <div className="px-4 py-3 space-y-3">
                            <MetadataRow label="Status" value={selectedItem.issueStatus} />
                            <MetadataRow label="Priority" value={selectedItem.issuePriority} />
                            <MetadataRow
                                label="Assignee"
                                value={selectedItem.issueAssignee || 'Unassigned'}
                                avatar={selectedItem.issueAssignee}
                            />
                            <MetadataRow label="Labels" value={selectedItem.issueLabels.join(', ') || 'None'} icon={Tag} />
                            <MetadataRow label="Project" value={selectedItem.issueProject} icon={Milestone} />
                        </div>
                    </div>
                </>
            ) : (
                <div className="flex-1 flex items-center justify-center text-[var(--text-muted)] text-[14px]">
                    Select a notification to view details
                </div>
            )}
        </div>
    )
}

// ─── Metadata Row ───────────────────────────────────────────
function MetadataRow({
    label,
    value,
    avatar,
    icon: Icon,
}: {
    label: string
    value: string
    avatar?: string | null
    icon?: React.ElementType
}) {
    return (
        <div className="flex items-center justify-between py-1.5">
            <span className="text-[12px] text-[var(--text-muted)] shrink-0 w-[80px]">{label}</span>
            <div className="flex items-center gap-2 min-w-0">
                {avatar && (
                    <div className="w-4 h-4 rounded-full bg-gradient-to-br from-violet-400 to-violet-600 flex items-center justify-center text-white text-[7px] font-bold shrink-0">
                        {avatar}
                    </div>
                )}
                {Icon && <Icon className="w-3 h-3 text-[var(--text-muted)] shrink-0" />}
                <span className="text-[12px] text-[var(--text-primary)] font-medium truncate">{value}</span>
            </div>
        </div>
    )
}
