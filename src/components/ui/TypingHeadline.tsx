import { useEffect, useMemo, useState } from 'react'
import { usePrefersReducedMotion } from '../../hooks/useMediaQuery'

export interface TypingLine {
  text: string
  className: string
  /** Optional per-line typing speed (ms per character); falls back to the component's `speed`. */
  speed?: number
}

/**
 * Types several lines one character at a time.
 * Every character is rendered from the start (just invisible), so the layout
 * never shifts while typing. Screen readers get the full text immediately.
 */
export function TypingHeadline({
  lines,
  className = '',
  speed = 70,
  linePause = 320,
  startDelay = 350,
}: {
  lines: TypingLine[]
  className?: string
  speed?: number
  linePause?: number
  startDelay?: number
}) {
  const reducedMotion = usePrefersReducedMotion()
  const total = useMemo(() => lines.reduce((n, l) => n + l.text.length, 0), [lines])
  const [typed, setTyped] = useState(0)
  const shown = reducedMotion ? total : typed

  // Start offset of each line within the full character sequence.
  const starts = useMemo(() => {
    const out: number[] = []
    lines.reduce((n, l) => (out.push(n), n + l.text.length), 0)
    return out
  }, [lines])

  useEffect(() => {
    if (reducedMotion || typed >= total) return
    // Pause a little longer at the start of each new line.
    const atLineStart = starts.includes(typed)
    // Speed of the line the next character belongs to.
    let lineIdx = 0
    for (let i = 0; i < starts.length; i++) if (typed >= starts[i]) lineIdx = i
    const charDelay = lines[lineIdx].speed ?? speed
    const delay = typed === 0 ? startDelay : atLineStart ? linePause : charDelay
    const t = setTimeout(() => setTyped((n) => n + 1), delay)
    return () => clearTimeout(t)
  }, [typed, total, starts, lines, speed, linePause, startDelay, reducedMotion])

  const label = lines.map((l) => l.text).join(' ')

  return (
    <h1 className={className} aria-label={label}>
      {lines.map((line, li) => {
        const start = starts[li]
        return (
          <span key={li} aria-hidden className={`block ${line.className}`}>
            {Array.from(line.text).map((ch, ci) => (
              <span key={ci} className={start + ci < shown ? 'opacity-100' : 'opacity-0'}>
                {ch === ' ' ? '\u00a0' : ch}
              </span>
            ))}
          </span>
        )
      })}
    </h1>
  )
}
