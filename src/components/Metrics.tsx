import { CalendarClock, Layers, Rocket, ShieldCheck } from 'lucide-react'
import { metrics } from '../data/portfolioData'
import { CountUp } from './ui/CountUp'
import { Reveal } from './ui/Reveal'

const icons = { calendar: CalendarClock, rocket: Rocket, layers: Layers, shield: ShieldCheck }

export function Metrics() {
  return (
    <section aria-label="Key metrics" className="relative z-10 -mt-px">
      <div className="shell">
        <div className="glass grid grid-cols-2 overflow-hidden rounded-3xl lg:grid-cols-4">
          {metrics.map((m, i) => {
            const Icon = icons[m.icon]
            return (
              <Reveal
                key={m.label}
                delay={i * 0.08}
                className={`group flex items-center gap-4 p-5 transition-colors duration-300 hover:bg-paper sm:p-7 ${i % 2 === 1 ? 'border-l border-paper/15' : ''} ${
                  i >= 2 ? 'border-t border-paper/15 lg:border-t-0' : ''
                } ${i === 2 ? 'lg:border-l' : ''}`}
              >
                <span className="hidden h-12 w-12 shrink-0 place-items-center rounded-2xl border border-paper/15 text-paper transition-colors duration-300 group-hover:border-jet group-hover:bg-jet sm:grid">
                  <Icon className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-display text-4xl leading-none text-paper transition-colors duration-300 group-hover:text-jet sm:text-5xl">
                    <CountUp to={m.value} suffix={m.suffix} />
                  </p>
                  <p className="mt-2 text-[10px] font-semibold tracking-[0.2em] text-paper/75 uppercase transition-colors duration-300 group-hover:text-crimson sm:text-[11px]">
                    {m.label}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
