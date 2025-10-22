type Lang = 'zh' | 'en'

const dictionaries: Record<Lang, Record<string, string>> = {
  zh: {
    'home.title': '今天吃什么',
    'home.instructions': '点击随机按钮，根据筛选条件获取推荐',
    'home.deploy': '立即部署',
    'home.docs': '文档',
    'lang.toggle': '语言',
    'lang.zh': '中文',
    'lang.en': '英文',
  },
  en: {
    'home.title': 'What to eat today',
    'home.instructions': 'Click Random to get a suggestion based on your filters',
    'home.deploy': 'Deploy Now',
    'home.docs': 'Documentation',
    'lang.toggle': 'Language',
    'lang.zh': 'Chinese',
    'lang.en': 'English',
  },
}

let currentLang: Lang = 'zh'
let initialized = false

function safeGetLocalStorage(key: string): string | null {
  if (typeof window === 'undefined') return null
  try {
    return window.localStorage.getItem(key)
  } catch {
    return null
  }
}

function safeSetLocalStorage(key: string, value: string) {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(key, value)
  } catch {
    // ignore
  }
}

export function getLang(): Lang {
  if (!initialized) {
    const saved = safeGetLocalStorage('lang')
    if (saved === 'zh' || saved === 'en') {
      currentLang = saved
    }
    initialized = true
  }
  return currentLang
}

export function setLang(lang: Lang) {
  currentLang = lang
  safeSetLocalStorage('lang', lang)
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new CustomEvent('langchange', { detail: lang }))
  }
}

export function t(key: string): string {
  const lang = getLang()
  const dict = dictionaries[lang] || {}
  return dict[key] ?? key
}

export const i18n = { t, getLang, setLang }
