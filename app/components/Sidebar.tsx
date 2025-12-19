'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { LayoutDashboard, PlusCircle, Terminal, Github, Menu, X, BookOpen } from 'lucide-react'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { useTranslation } from '@/lib/LanguageContext'

interface SidebarContentProps {
    navigation: { name: string; href: string; icon: React.ElementType }[]
    pathname: string
    setIsOpen: (open: boolean) => void
}

const SidebarContent = ({ navigation, pathname, setIsOpen }: SidebarContentProps) => (
    <div className="flex grow flex-col gap-y-5 overflow-y-auto glass-card border-l-0 border-y-0 rounded-none px-6 pb-4">
        <div className="flex h-16 shrink-0 items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center border border-primary/30">
                <Terminal className="w-5 h-5 text-primary" />
            </div>
            <span className="text-xl font-bold tracking-tight text-glow text-foreground">API Simulate</span>
        </div>
        <nav className="flex flex-1 flex-col">
            <ul role="list" className="flex flex-1 flex-col gap-y-7">
                <li>
                    <ul role="list" className="-mx-2 space-y-1">
                        {navigation.map((item) => {
                            const isActive = pathname === item.href
                            return (
                                <li key={item.name}>
                                    <Link
                                        href={item.href}
                                        onClick={() => setIsOpen(false)}
                                        className={cn(
                                            isActive
                                                ? 'bg-primary/10 text-primary border border-primary/20'
                                                : 'text-gray-500 hover:text-primary hover:bg-primary/5',
                                            'group flex gap-x-3 rounded-xl p-3 text-sm font-semibold leading-6 transition-all duration-200'
                                        )}
                                    >
                                        <item.icon
                                            className={cn(
                                                isActive ? 'text-primary' : 'text-gray-500 group-hover:text-primary',
                                                'h-6 w-6 shrink-0'
                                            )}
                                            aria-hidden="true"
                                        />
                                        {item.name}
                                    </Link>
                                </li>
                            )
                        })}
                    </ul>
                </li>

                <li className="mt-auto">
                    <div className="p-4 rounded-2xl bg-primary/5 border border-primary/10 space-y-3">
                        <p className="text-[10px] text-primary/60 font-bold uppercase tracking-widest">Resources</p>
                        <div className="grid gap-2">
                            <a href="https://github.com/THXNXKXT" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-sm text-gray-500 hover:text-primary transition-colors">
                                <Github className="w-4 h-4" />
                                GitHub
                            </a>
                        </div>
                    </div>
                </li>
            </ul>
        </nav>
    </div>
)

export default function Sidebar() {
    const pathname = usePathname()
    const { t } = useTranslation()
    const [isOpen, setIsOpen] = useState(false)

    const navigation = [
        { name: t('dashboard'), href: '/', icon: LayoutDashboard },
        { name: t('newEndpoint'), href: '/new', icon: PlusCircle },
        { name: t('documentation'), href: '/docs', icon: BookOpen },
    ]

    return (
        <>
            {/* Mobile Header Toggle */}
            <div className="fixed top-0 left-0 right-0 h-16 bg-background/50 backdrop-blur-md border-b border-border-glass z-[60] flex items-center px-4 lg:hidden">
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="p-2 text-gray-500 hover:text-primary transition-colors"
                >
                    {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                </button>
                <div className="ml-2 flex items-center gap-2">
                    <Terminal className="w-5 h-5 text-primary" />
                    <span className="font-bold text-foreground">API Simulate</span>
                </div>
            </div>

            {/* Desktop Sidebar */}
            <div className="hidden lg:fixed lg:inset-y-0 lg:flex lg:w-72 lg:flex-col lg:z-50">
                <SidebarContent navigation={navigation} pathname={pathname} setIsOpen={setIsOpen} />
            </div>

            {/* Mobile Sidebar Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[55] lg:hidden"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Mobile Sidebar Content */}
            <div className={cn(
                "fixed inset-y-0 left-0 w-72 bg-background z-[56] transform transition-transform duration-300 lg:hidden",
                isOpen ? "translate-x-0" : "-translate-x-full"
            )}>
                <SidebarContent navigation={navigation} pathname={pathname} setIsOpen={setIsOpen} />
            </div>
        </>
    )
}
