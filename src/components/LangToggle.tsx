"use client"
import { useEffect, useState } from 'react'
import { getLang, setLang } from '@/i18n'

export default function LangToggle() {
  const [lang, setLangState] = useState(getLang())

  useEffect(() => {
    const onChange = (e: Event) => {
      const detail = (e as CustomEvent).detail as 'zh' | 'en'
      setLangState(detail)
    }
    window.addEventListener('langchange', onChange as EventListener)
    return () => window.removeEventListener('langchange', onChange as EventListener)
  }, [])

  return (
    <select
      aria-label="Language"
      className="rounded border px-2 py-1 text-sm"
      value={lang}
      onChange={(e) => setLang(e.target.value as 'zh' | 'en')}
    >
      <option value="zh">中文</option>
      <option value="en">English</option>
    </select>
  )
}
