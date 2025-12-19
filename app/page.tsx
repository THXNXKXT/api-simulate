'use client'

import { useEffect, useState } from 'react'
import { Plus, Trash2, Globe, Clock, CheckCircle } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils'
import ApiTester from './components/ApiTester'
import { useTranslation } from '@/lib/LanguageContext'

interface Endpoint {
  id: string
  name: string
  path: string
  method: string
  statusCode: number
  delay: number
  isActive: boolean
}

export default function Home() {
  const { t } = useTranslation()
  const [endpoints, setEndpoints] = useState<Endpoint[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('/api/endpoints')
      .then((res) => res.json())
      .then((data) => {
        setEndpoints(data)
        setLoading(false)
      })
  }, [])

  const deleteEndpoint = async (id: string) => {
    if (!confirm(t('deleteConfirm'))) return
    await fetch(`/api/endpoints/${id}`, { method: 'DELETE' })
    setEndpoints(endpoints.filter((e) => e.id !== id))
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-glow tracking-tight text-foreground">{t('dashboard')}</h1>
          <p className="text-gray-500 mt-1">{t('manageMonitor')}</p>
        </div>
        <Link href="/new" className="btn-primary flex items-center gap-2">
          <Plus className="w-4 h-4" />
          {t('newEndpoint')}
        </Link>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 4].map((i) => (
            <div key={i} className="h-64 glass-card animate-pulse bg-primary/5" />
          ))}
        </div>
      ) : endpoints.length === 0 ? (
        <div className="glass-card p-20 text-center space-y-6">
          <div className="w-20 h-20 bg-primary/5 rounded-full flex items-center justify-center mx-auto border border-primary/10">
            <Globe className="w-10 h-10 text-primary/50" />
          </div>
          <div className="space-y-2">
            <h2 className="text-2xl font-bold tracking-tight text-foreground">{t('noEndpoints')}</h2>
            <p className="text-gray-500 max-w-sm mx-auto">{t('noEndpointsDesc')}</p>
          </div>
          <Link href="/new" className="inline-flex items-center text-primary font-semibold hover:text-primary-glow transition-all">
            {t('createFirst')} &rarr;
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {endpoints.map((endpoint) => (
            <div key={endpoint.id} className="glass-card p-6 flex flex-col group hover:border-primary/30 transition-all duration-300">
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <span className={cn(
                    "px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider",
                    endpoint.method === 'GET' ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20' :
                      endpoint.method === 'POST' ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20' :
                        'bg-amber-500/10 text-amber-400 border border-amber-500/20'
                  )}>
                    {endpoint.method}
                  </span>
                  <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button
                      onClick={() => deleteEndpoint(endpoint.id)}
                      className="p-2 hover:bg-red-500/10 hover:text-red-400 rounded-lg transition-colors text-gray-500"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
                <h3 className="mt-5 text-xl font-bold truncate tracking-tight text-foreground">{endpoint.name}</h3>
                <code className="text-[13px] text-gray-500 bg-primary/5 px-2 py-0.5 rounded mt-2 inline-block truncate max-w-full font-mono">
                  {endpoint.path}
                </code>

                <div className="mt-6 flex items-center gap-5">
                  <div className="flex items-center gap-1.5 text-xs text-gray-500">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{endpoint.delay}ms</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-gray-500">
                    <CheckCircle className="w-3.5 h-3.5" />
                    <span>{endpoint.statusCode}</span>
                  </div>
                </div>
              </div>

              <ApiTester path={endpoint.path} method={endpoint.method} />
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
