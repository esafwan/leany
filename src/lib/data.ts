import type { LucideIcon } from 'lucide-react'
import { AlertCircle, ArrowUp, ArrowDown, Minus } from 'lucide-react'

// ─── Types ──────────────────────────────────────────────────
export type IssueStatus = 'Backlog' | 'Todo' | 'In Progress' | 'Done' | 'Cancelled'
export type IssuePriority = 'Urgent' | 'High' | 'Medium' | 'Low' | 'None'
export type ViewMode = 'list' | 'board'
export type IssueFilter = 'all' | 'active' | 'backlog'
export type SidebarPage = 'inbox' | 'my-issues' | 'projects' | 'views' | 'issues' | 'cycles'

export interface Issue {
    id: string
    title: string
    description?: string
    date: string
    priority: IssuePriority
    status: IssueStatus
    assignee: string | null
    labels?: string[]
    project?: string
}

// ─── Priority Config ────────────────────────────────────────
export const PRIORITY_CONFIG: Record<IssuePriority, { icon: LucideIcon; color: string; label: string }> = {
    Urgent: { icon: AlertCircle, color: 'text-orange-500', label: 'Urgent' },
    High: { icon: ArrowUp, color: 'text-orange-400', label: 'High' },
    Medium: { icon: Minus, color: 'text-yellow-500', label: 'Medium' },
    Low: { icon: ArrowDown, color: 'text-blue-400', label: 'Low' },
    None: { icon: Minus, color: 'text-[var(--text-muted)]', label: 'No priority' },
}

export const STATUS_CONFIG: Record<IssueStatus, { color: string; bgColor: string; label: string }> = {
    'Backlog': { color: 'border-[var(--text-muted)]', bgColor: 'bg-transparent', label: 'Backlog' },
    'Todo': { color: 'border-[var(--text-muted)]', bgColor: 'bg-transparent', label: 'Todo' },
    'In Progress': { color: 'border-yellow-500', bgColor: 'bg-yellow-500/20', label: 'In Progress' },
    'Done': { color: 'border-green-500', bgColor: 'bg-green-500', label: 'Done' },
    'Cancelled': { color: 'border-red-400', bgColor: 'bg-red-400/20', label: 'Cancelled' },
}

export const STATUS_ORDER: IssueStatus[] = ['In Progress', 'Todo', 'Backlog', 'Done', 'Cancelled']

// ─── Dummy Data ─────────────────────────────────────────────
export const ALL_ISSUES: Issue[] = [
    { id: 'KIM-1', title: 'Get familiar with Linear', date: 'Mar 4', priority: 'High', status: 'Todo', assignee: 'S', labels: ['onboarding'], project: 'Onboarding' },
    { id: 'KIM-2', title: 'Set up your teams', date: 'Mar 4', priority: 'Medium', status: 'Todo', assignee: 'S', labels: ['setup'], project: 'Onboarding' },
    { id: 'KIM-3', title: 'Connect your tools', date: 'Mar 4', priority: 'Low', status: 'Todo', assignee: null, labels: ['integrations'], project: 'Integrations' },
    { id: 'KIM-4', title: 'Import your data', date: 'Mar 4', priority: 'None', status: 'Todo', assignee: null, labels: ['data'], project: 'Onboarding' },
    { id: 'KIM-5', title: 'Customize workspace settings', date: 'Mar 3', priority: 'Medium', status: 'In Progress', assignee: 'S', labels: ['settings'], project: 'Settings' },
    { id: 'KIM-6', title: 'Invite team members', date: 'Mar 3', priority: 'High', status: 'In Progress', assignee: null, labels: ['team'], project: 'Onboarding' },
    { id: 'KIM-7', title: 'Configure CI/CD pipeline', date: 'Mar 2', priority: 'Urgent', status: 'In Progress', assignee: 'S', labels: ['devops'], project: 'Infrastructure' },
    { id: 'KIM-8', title: 'Review API documentation', date: 'Mar 2', priority: 'Low', status: 'Backlog', assignee: null, labels: ['docs'], project: 'Documentation' },
    { id: 'KIM-9', title: 'Set up monitoring and alerts', date: 'Mar 1', priority: 'High', status: 'Backlog', assignee: null, labels: ['devops'], project: 'Infrastructure' },
    { id: 'KIM-10', title: 'Design system component audit', date: 'Mar 1', priority: 'Medium', status: 'Backlog', assignee: 'S', labels: ['design'], project: 'Design System' },
    { id: 'KIM-11', title: 'Write unit tests for auth module', date: 'Feb 28', priority: 'High', status: 'Done', assignee: 'S', labels: ['testing'], project: 'Auth' },
    { id: 'KIM-12', title: 'Deploy staging environment', date: 'Feb 28', priority: 'Medium', status: 'Done', assignee: 'S', labels: ['devops'], project: 'Infrastructure' },
]

export const PROJECTS = [
    { name: 'Onboarding', color: 'bg-blue-500', progress: 25, issueCount: 4 },
    { name: 'Infrastructure', color: 'bg-purple-500', progress: 50, issueCount: 3 },
    { name: 'Integrations', color: 'bg-green-500', progress: 0, issueCount: 1 },
    { name: 'Design System', color: 'bg-pink-500', progress: 10, issueCount: 1 },
    { name: 'Auth', color: 'bg-orange-500', progress: 100, issueCount: 1 },
    { name: 'Documentation', color: 'bg-cyan-500', progress: 0, issueCount: 1 },
    { name: 'Settings', color: 'bg-yellow-500', progress: 60, issueCount: 1 },
]

export const VIEWS = [
    { name: 'Active bugs', filter: 'Bug', icon: 'bug' },
    { name: 'High priority', filter: 'High', icon: 'alert' },
    { name: 'My assignments', filter: 'assigned', icon: 'user' },
    { name: 'Recently updated', filter: 'recent', icon: 'clock' },
]

export const INBOX_ITEMS = [
    { id: 1, title: 'KIM-7 was moved to In Progress', time: '2h ago', read: false, type: 'status' as const },
    { id: 2, title: 'You were assigned to KIM-1', time: '4h ago', read: false, type: 'assignment' as const },
    { id: 3, title: 'KIM-11 was completed', time: '1d ago', read: true, type: 'status' as const },
    { id: 4, title: 'New comment on KIM-5', time: '1d ago', read: true, type: 'comment' as const },
    { id: 5, title: 'KIM-12 deployment succeeded', time: '2d ago', read: true, type: 'status' as const },
]

// ─── Filter helpers ─────────────────────────────────────────
export function filterIssues(issues: Issue[], filter: IssueFilter): Issue[] {
    switch (filter) {
        case 'active':
            return issues.filter(i => ['Todo', 'In Progress'].includes(i.status))
        case 'backlog':
            return issues.filter(i => i.status === 'Backlog')
        case 'all':
        default:
            return issues
    }
}

export function groupIssuesByStatus(issues: Issue[]): Record<IssueStatus, Issue[]> {
    const grouped: Record<IssueStatus, Issue[]> = {
        'Backlog': [],
        'Todo': [],
        'In Progress': [],
        'Done': [],
        'Cancelled': [],
    }
    for (const issue of issues) {
        grouped[issue.status].push(issue)
    }
    return grouped
}
