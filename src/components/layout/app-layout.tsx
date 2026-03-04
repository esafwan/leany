import { Sidebar } from './sidebar'
import type { SidebarPage } from '@/lib/data'

interface AppLayoutProps {
    children: React.ReactNode
    activePage: SidebarPage
    onPageChange: (page: SidebarPage) => void
}

export function AppLayout({ children, activePage, onPageChange }: AppLayoutProps) {
    return (
        <div className="flex h-screen w-full bg-background overflow-hidden">
            <Sidebar activePage={activePage} onPageChange={onPageChange} />
            <main className="flex-1 flex flex-col h-full overflow-hidden bg-background">
                {children}
            </main>
        </div>
    )
}
