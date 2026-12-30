import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

export function SectionHeading({
  overline,
  title,
  aside,
}: {
  overline: string
  title: ReactNode
  aside?: ReactNode
}) {
  return (
    <div className="mb-10 flex flex-col gap-6 md:mb-14 md:flex-row md:items-end md:justify-between">
      <Reveal>
        <p className="eyebrow mb-4">{overline}</p>
        <h2 className="display text-5xl text-jet sm:text-6xl lg:text-7xl">{title}</h2>
      </Reveal>
      {aside && <Reveal delay={0.1}>{aside}</Reveal>}
    </div>
  )
}
