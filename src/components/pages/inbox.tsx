import { Inbox as InboxIcon, Circle, MessageCircle, ArrowRight } from 'lucide-react'
import { INBOX_ITEMS } from '@/lib/data'

export function InboxPage() {
    const unreadCount = INBOX_ITEMS.filter(i => !i.read).length

    return (
        <div className="flex-1 flex flex-col h-full overflow-hidden">
            <header className="h-[44px] flex items-center px-6 border-b border-[var(--border-subtle)] shrink-0 bg-[var(--bg-app)]">
                <InboxIcon className="w-4 h-4 text-[var(--text-muted)] mr-2" />
                <h1 className="font-semibold text-[14px] text-[var(--text-primary)]">Inbox</h1>
                {unreadCount > 0 && (
                    <span className="ml-2 bg-[var(--accent-indigo)] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full min-w-[18px] text-center">{unreadCount}</span>
                )}
            </header>

            <div className="flex-1 overflow-y-auto">
                <div className="max-w-[700px] mx-auto px-6 py-4">
                    {INBOX_ITEMS.map(item => {
                        const TypeIcon = item.type === 'status' ? ArrowRight : item.type === 'assignment' ? Circle : MessageCircle
                        return (
                            <div
                                key={item.id}
                                className={`flex items-start gap-3 px-3 py-3 rounded-[var(--radius-sm)] hover:bg-[var(--bg-hover)] transition-colors cursor-default group ${!item.read ? 'bg-[var(--accent-indigo)]/[0.04]' : ''
                                    }`}
                            >
                                {!item.read && (
                                    <div className="w-2 h-2 rounded-full bg-[var(--accent-indigo)] mt-1.5 shrink-0" />
                                )}
                                {item.read && <div className="w-2 shrink-0" />}
                                <TypeIcon className="w-4 h-4 text-[var(--text-muted)] mt-0.5 shrink-0" />
                                <div className="flex-1 min-w-0">
                                    <p className={`text-[13px] ${!item.read ? 'text-[var(--text-primary)] font-medium' : 'text-[var(--text-secondary)]'}`}>
                                        {item.title}
                                    </p>
                                </div>
                                <span className="text-[11px] text-[var(--text-muted)] shrink-0 tabular-nums">{item.time}</span>
                            </div>
                        )
                    })}

                    {INBOX_ITEMS.length === 0 && (
                        <div className="flex flex-col items-center justify-center py-20 text-[var(--text-muted)]">
                            <InboxIcon className="w-10 h-10 mb-3 opacity-30" />
                            <p className="text-[14px]">No notifications</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}
