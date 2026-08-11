interface DividerProps {
  className?: string
}

/** Fine horizontal rule used to separate editorial bands. */
export function Divider({ className = '' }: DividerProps) {
  return <hr aria-hidden className={`border-0 h-px w-full bg-line ${className}`} />
}
