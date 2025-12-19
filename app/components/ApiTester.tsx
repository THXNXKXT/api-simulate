'use client'

import React, { useState } from 'react'
import { Play, Clock, CheckCircle, AlertCircle } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useTranslation } from '@/lib/LanguageContext'

interface ApiTesterProps {
    path: string
    method: string
}

export default function ApiTester({ path, method }: ApiTesterProps) {
    const { t } = useTranslation()
    const [response, setResponse] = useState<unknown>(null)
    const [status, setStatus] = useState<number | null>(null)
    const [loading, setLoading] = useState(false)
    const [time, setTime] = useState<number | null>(null)

    const testApi = async () => {
        setLoading(true)
        const startTime = Date.now()
        try {
            const res = await fetch(`/api/mock${path}`, { method })
            const data = await res.json()
            setStatus(res.status)
            setResponse(data)
        } catch {
            setResponse({ error: 'Failed to fetch' })
            setStatus(500)
        } finally {
            setTime(Date.now() - startTime)
            setLoading(false)
        }
    }

    return (
        <div className="mt-4 space-y-4 border-t border-border-glass pt-4">
            <div className="flex items-center justify-between">
                <h4 className="text-[11px] font-bold uppercase tracking-widest text-primary/70">{t('apiTester')}</h4>
                <button
                    onClick={testApi}
                    disabled={loading}
                    className="flex items-center gap-2 rounded-lg bg-primary/10 px-3 py-1.5 text-xs font-bold text-primary transition-all hover:bg-primary/20 disabled:opacity-50"
                >
                    {loading ? t('loading') : (
                        <>
                            <Play className="h-3 w-3 fill-current" />
                            {t('sendRequest')}
                        </>
                    )}
                </button>
            </div>

            {status !== null && (
                <div className="space-y-3 animate-in fade-in slide-in-from-top-2 duration-300">
                    <div className="flex items-center gap-4 text-[11px]">
                        <div className={cn(
                            "flex items-center gap-1 px-2 py-0.5 rounded-md border",
                            status >= 200 && status < 300 ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20" : "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20"
                        )}>
                            {status >= 200 && status < 300 ? <CheckCircle className="h-3 w-3" /> : <AlertCircle className="h-3 w-3" />}
                            <span>Status: {status}</span>
                        </div>
                        <div className="flex items-center gap-1 text-gray-500 dark:text-gray-400">
                            <Clock className="h-3 w-3" />
                            <span>{time}ms</span>
                        </div>
                    </div>
                    <div className="relative">
                        <pre className="max-h-60 overflow-auto rounded-xl bg-slate-950 p-4 text-[12px] font-mono leading-relaxed text-slate-100 border border-border-glass scrollbar-thin scrollbar-thumb-white/10 shadow-inner">
                            {JSON.stringify(response, null, 2)}
                        </pre>
                    </div>
                </div>
            )}
        </div>
    )
}
