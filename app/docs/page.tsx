'use client'

import { useTranslation } from '@/lib/LanguageContext'
import { Book, Terminal, Code, Settings, Zap, Shield } from 'lucide-react'

export default function DocsPage() {
    const { t } = useTranslation()

    const sections = [
        {
            title: t('docsEndpoint'),
            icon: Terminal,
            content: t('docsEndpointDesc')
        },
        {
            title: t('docsResponseTitle'),
            icon: Code,
            content: t('docsResponseDesc')
        },
        {
            title: t('docsNetworkTitle'),
            icon: Zap,
            content: t('docsNetworkDesc')
        },
        {
            title: t('docsTesting'),
            icon: Settings,
            content: t('docsTestingDesc')
        }
    ]

    return (
        <div className="max-w-4xl mx-auto space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="space-y-4">
                <div className="flex items-center gap-3">
                    <Book className="w-8 h-8 text-primary" />
                    <h1 className="text-4xl font-bold tracking-tight text-foreground">{t('documentation')}</h1>
                </div>
                <p className="text-lg text-gray-500 leading-relaxed">
                    {t('docsIntro')}
                </p>
            </div>

            <div className="grid grid-cols-1 gap-8">
                {sections.map((section, idx) => (
                    <div key={idx} className="glass-card p-8 group hover:border-primary/30 transition-all duration-300">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="p-3 rounded-xl bg-primary/10 text-primary border border-primary/20 group-hover:scale-110 transition-transform">
                                <section.icon className="w-6 h-6" />
                            </div>
                            <h2 className="text-2xl font-bold tracking-tight text-foreground">{section.title}</h2>
                        </div>
                        <div className="flex items-start gap-4 text-gray-500 leading-relaxed">
                            <div className="mt-2.5 w-1.5 h-1.5 rounded-full bg-primary/40 shrink-0" />
                            <p>{section.content}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="bg-primary/5 border border-primary/10 rounded-2xl p-8 flex items-center gap-6">
                <Shield className="w-12 h-12 text-primary/50 shrink-0" />
                <div className="space-y-1">
                    <h3 className="text-lg font-bold text-foreground">{t('docsLocalOnlyTitle')}</h3>
                    <p className="text-sm text-gray-500">
                        {t('docsLocalOnlyDesc')}
                    </p>
                </div>
            </div>
        </div>
    )
}
