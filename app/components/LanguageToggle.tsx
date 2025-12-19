'use client'

import { useTranslation } from '@/lib/LanguageContext'
import { Languages } from 'lucide-react'

export default function LanguageToggle() {
    const { lang, setLang } = useTranslation()

    return (
        <button
            onClick={() => setLang(lang === 'EN' ? 'TH' : 'EN')}
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-primary/10 text-xs font-bold text-gray-400 hover:text-primary transition-all duration-300 border border-transparent hover:border-primary/20"
        >
            <Languages className="w-4 h-4" />
            <span>{lang}</span>
        </button>
    )
}
