"use client"
import { createContext, useContext, useRef, useState, ReactNode } from 'react'

export interface Toast {
  id: number
  message: string
}

interface ToastCtx {
  toasts: Toast[]
  push: (message: string) => void
  remove: (id: number) => void
}

const Ctx = createContext<ToastCtx | null>(null)

export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])
  const nextId = useRef(1)

  const push = (message: string) => {
    const id = nextId.current++
    setToasts((prev) => [...prev, { id, message }])
    // auto-dismiss
    setTimeout(() => remove(id), 3000)
  }
  const remove = (id: number) => setToasts((prev) => prev.filter((t) => t.id !== id))

  return (
    <Ctx.Provider value={{ toasts, push, remove }}>
      {children}
      <div className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 space-y-2">
        {toasts.map((t) => (
          <div key={t.id} className="rounded bg-black px-3 py-2 text-sm text-white shadow dark:bg-white dark:text-black">
            {t.message}
          </div>
        ))}
      </div>
    </Ctx.Provider>
  )
}

export function useToast() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('ToastProvider missing')
  return ctx
}
