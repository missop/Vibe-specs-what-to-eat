"use client"

export interface RandomButtonProps {
  onClick: () => void
  disabled?: boolean
  label?: string
}

export default function RandomButton({ onClick, disabled, label }: RandomButtonProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      aria-label={label ?? 'Random'}
      className="flex h-12 items-center justify-center gap-2 rounded-full bg-foreground px-5 text-background transition-colors hover:bg-[#383838] disabled:opacity-60 dark:hover:bg-[#ccc] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-black dark:focus-visible:outline-white"
      aria-disabled={disabled}
    >
      {label ?? 'Random'}
    </button>
  )
}
