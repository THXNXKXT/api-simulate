'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, Save, Code, Info } from 'lucide-react'
import Link from 'next/link'
import { useTranslation } from '@/lib/LanguageContext'

export default function NewEndpoint() {
    const router = useRouter()
    const { t } = useTranslation()
    const [loading, setLoading] = useState(false)
    const [formData, setFormData] = useState({
        name: '',
        path: '',
        method: 'GET',
        statusCode: '200',
        delay: '0',
        responseBody: '{\n  "message": "Hello World"\n}'
    })

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setLoading(true)

        // Ensure path starts with /
        let cleanPath = formData.path
        if (!cleanPath.startsWith('/')) {
            cleanPath = '/' + cleanPath
        }

        try {
            const res = await fetch('/api/endpoints', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...formData,
                    path: cleanPath
                })
            })

            if (res.ok) {
                router.push('/')
                router.refresh()
            } else {
                const err = await res.json()
                alert(err.error || 'Failed to create endpoint')
            }
        } catch {
            alert('An error occurred')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700 pb-20">
            <div className="flex items-center gap-4">
                <Link href="/" className="p-2 hover:bg-primary/10 rounded-full transition-colors text-gray-400 hover:text-primary">
                    <ArrowLeft className="w-6 h-6" />
                </Link>
                <div>
                    <h1 className="text-3xl font-bold text-glow tracking-tight text-foreground">{t('createMock')}</h1>
                    <p className="text-gray-500 mt-1">{t('configNew')}</p>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="glass-card p-8 space-y-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="space-y-3">
                            <label className="text-[11px] font-bold text-primary/70 tracking-widest uppercase">{t('friendlyName')}</label>
                            <input
                                required
                                type="text"
                                placeholder="e.g. Get User Profile"
                                className="input-field w-full py-3 text-foreground"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            />
                        </div>
                        <div className="space-y-3">
                            <label className="text-[11px] font-bold text-primary/70 tracking-widest uppercase">{t('endpointPath')}</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-mono text-xs pointer-events-none">/api/mock</span>
                                <input
                                    required
                                    type="text"
                                    placeholder="/v1/users/1"
                                    className="input-field w-full pl-20 font-mono text-sm py-3 text-foreground"
                                    value={formData.path}
                                    onChange={(e) => setFormData({ ...formData, path: e.target.value })}
                                />
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="space-y-3">
                            <label className="text-[11px] font-bold text-primary/70 tracking-widest uppercase">{t('method')}</label>
                            <select
                                className="input-field w-full py-3 appearance-none cursor-pointer text-foreground"
                                value={formData.method}
                                onChange={(e) => setFormData({ ...formData, method: e.target.value })}
                            >
                                <option value="GET">GET</option>
                                <option value="POST">POST</option>
                                <option value="PUT">PUT</option>
                                <option value="DELETE">DELETE</option>
                                <option value="PATCH">PATCH</option>
                            </select>
                        </div>
                        <div className="space-y-3">
                            <label className="text-[11px] font-bold text-primary/70 tracking-widest uppercase">{t('statusCode')}</label>
                            <input
                                required
                                type="number"
                                className="input-field w-full py-3 text-foreground"
                                value={formData.statusCode}
                                onChange={(e) => setFormData({ ...formData, statusCode: e.target.value })}
                            />
                        </div>
                        <div className="space-y-3">
                            <label className="text-[11px] font-bold text-primary/70 tracking-widest uppercase">{t('delay')}</label>
                            <input
                                required
                                type="number"
                                className="input-field w-full py-3 text-foreground"
                                value={formData.delay}
                                onChange={(e) => setFormData({ ...formData, delay: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="space-y-3">
                        <label className="text-[11px] font-bold text-primary/70 tracking-widest uppercase flex items-center gap-2">
                            <Code className="w-4 h-4" />
                            {t('responseBody')}
                        </label>
                        <textarea
                            required
                            rows={12}
                            className="input-field w-full font-mono text-sm resize-none p-6 leading-relaxed text-foreground"
                            value={formData.responseBody}
                            onChange={(e) => setFormData({ ...formData, responseBody: e.target.value })}
                        />
                    </div>
                </div>

                <div className="flex items-center justify-between bg-card/40 backdrop-blur-md border border-border-glass p-6 rounded-2xl">
                    <div className="flex items-center gap-3 text-sm text-gray-500">
                        <Info className="w-5 h-5 text-primary/60" />
                        <span>Mock URL: <code className="text-primary bg-primary/10 px-2 py-0.5 rounded font-mono">/api/mock{formData.path.startsWith('/') ? formData.path : '/' + formData.path}</code></span>
                    </div>
                    <button
                        disabled={loading}
                        type="submit"
                        className="btn-primary flex items-center gap-2 px-10 py-3.5 font-bold disabled:opacity-50 hover:scale-[1.02] active:scale-[0.98] transition-all"
                    >
                        <Save className="w-5 h-5" />
                        {loading ? t('loading') : t('create')}
                    </button>
                </div>
            </form>
        </div>
    )
}
