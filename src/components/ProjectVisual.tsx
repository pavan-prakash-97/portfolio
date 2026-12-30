import { CalendarCheck, FileText, Gift, Heart, Lock, Radio, Search, ShoppingBag, Sparkles, Star, Users, Video } from 'lucide-react'
import type { ProjectVisual as Kind } from '../data/portfolioData'

/**
 * Illustrated, code-drawn product previews (no screenshots needed).
 * Swap for real <img> screenshots later if you like — the card layout won't change.
 */
export function ProjectVisual({ kind }: { kind: Kind }) {
  return (
    <div className="relative h-full w-full overflow-hidden bg-jet">
      <div
        aria-hidden
        className="absolute inset-0 opacity-[0.12] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:28px_28px]"
      />
      <div aria-hidden className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-crimson/60 blur-3xl transition-transform duration-700 group-hover:scale-125" />
      {kind === 'agreement' && <Agreement />}
      {kind === 'streaming' && <Streaming />}
      {kind === 'notes' && <Notes />}
      {kind === 'mentorship' && <Mentorship />}
      {kind === 'commerce' && <Commerce />}
    </div>
  )
}

function Line({ w, light = false }: { w: string; light?: boolean }) {
  return <div className={`h-1.5 rounded-full ${light ? 'bg-paper/25' : 'bg-jet/15'}`} style={{ width: w }} />
}

function Agreement() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      {/* back sheet */}
      <div className="absolute h-[78%] w-[46%] -translate-x-10 rotate-[-8deg] rounded-lg bg-rose transition-transform duration-500 group-hover:-translate-x-14 group-hover:rotate-[-12deg]" />
      {/* front sheet */}
      <div className="relative flex h-[80%] w-[48%] flex-col gap-2 rounded-lg bg-peach p-4 shadow-card transition-transform duration-500 group-hover:-translate-y-2 group-hover:rotate-[2deg]">
        <div className="flex items-center gap-2">
          <span className="grid h-6 w-6 place-items-center rounded bg-crimson text-paper">
            <FileText className="h-3.5 w-3.5" />
          </span>
          <span className="text-[9px] font-bold tracking-[0.18em] text-jet">AGREEMENT</span>
        </div>
        <div className="mt-1 space-y-1.5">
          <Line w="90%" />
          <Line w="75%" />
          <Line w="85%" />
          <Line w="60%" />
          <Line w="80%" />
        </div>
        <div className="mt-auto flex items-end justify-between">
          <svg viewBox="0 0 80 24" className="h-6 w-20 text-jet" aria-hidden>
            <path d="M2 18c8-14 12-14 14-4s6 6 10-2 6-6 8 2 8 4 14-6 10 0 30 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          <span className="rounded bg-jet px-1.5 py-0.5 text-[8px] font-bold text-paper">PDF</span>
        </div>
      </div>
      <div className="absolute bottom-4 right-4 rounded-full bg-crimson px-3 py-1 text-[10px] font-bold tracking-wider text-paper">
        &lt; 5 MIN
      </div>
    </div>
  )
}

function Streaming() {
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-4">
      <div className="relative h-[86%] w-[30%] min-w-[110px] overflow-hidden rounded-[22px] border-4 border-paper/90 bg-gradient-to-b from-rose to-jet shadow-card transition-transform duration-500 group-hover:-translate-y-2">
        <div className="absolute left-2 top-2 flex items-center gap-1 rounded-full bg-crimson px-1.5 py-0.5 text-[8px] font-bold text-paper ring-1 ring-paper/50">
          <Radio className="h-2.5 w-2.5" /> LIVE
        </div>
        <div className="absolute right-2 top-2 rounded-full bg-jet/60 px-1.5 py-0.5 text-[8px] text-paper">
          <Users className="mr-0.5 inline h-2.5 w-2.5" />
          2.4k
        </div>
        <div className="absolute left-1/2 top-[34%] h-12 w-12 -translate-x-1/2 rounded-full bg-jet/80 ring-2 ring-paper/60" />
        <div className="absolute bottom-3 left-2 right-2 space-y-1">
          <div className="h-1.5 w-3/4 rounded-full bg-paper/50" />
          <div className="h-1.5 w-1/2 rounded-full bg-paper/30" />
        </div>
        {[0, 1, 2].map((i) => (
          <Heart
            key={i}
            className="absolute right-3 h-3.5 w-3.5 fill-paper text-paper opacity-0 group-hover:animate-[float-up_1.6s_ease-out_infinite]"
            style={{ bottom: 30, animationDelay: `${i * 0.45}s` }}
          />
        ))}
      </div>
      {/* moderation dashboard */}
      <div className="hidden h-[70%] w-[46%] flex-col gap-2 rounded-xl bg-peach p-3 shadow-card transition-transform duration-500 group-hover:translate-x-1 sm:flex">
        <div className="flex items-center justify-between">
          <span className="text-[8px] font-bold tracking-[0.18em] text-jet">MODERATION</span>
          <Gift className="h-3 w-3 text-crimson" />
        </div>
        {[0, 1, 2, 3].map((r) => (
          <div key={r} className="flex items-center gap-2 rounded-md bg-jet/5 p-1.5">
            <span className="h-4 w-4 shrink-0 rounded-full bg-jet/80" />
            <span className="h-1.5 flex-1 rounded-full bg-jet/15" />
            <span className={`h-2.5 w-6 rounded-full ${r === 1 ? 'bg-crimson' : 'bg-jet/20'}`} />
          </div>
        ))}
      </div>
    </div>
  )
}

/** Shared phone frame for the mobile previews. */
function Phone({ className = '', children }: { className?: string; children: React.ReactNode }) {
  return (
    <div
      className={`relative h-[86%] w-[30%] min-w-[110px] overflow-hidden rounded-[22px] border-4 border-paper/90 bg-jet p-2.5 shadow-card transition-transform duration-500 ${className}`}
    >
      {children}
    </div>
  )
}

function Notes() {
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-5">
      {/* login screen */}
      <Phone className="hidden -rotate-6 sm:block group-hover:-translate-x-1 group-hover:-rotate-[9deg]">
        <div className="mx-auto mt-3 grid h-8 w-8 place-items-center rounded-xl bg-rose text-paper">
          <Lock className="h-4 w-4" />
        </div>
        <div className="mt-4 space-y-2">
          <div className="h-5 rounded-md bg-paper/15" />
          <div className="h-5 rounded-md bg-paper/15" />
          <div className="h-5 rounded-md bg-peach" />
        </div>
      </Phone>
      {/* notes list */}
      <Phone className="group-hover:-translate-y-2">
        <div className="flex items-center gap-1.5 rounded-md bg-paper/10 px-2 py-1.5">
          <Search className="h-3 w-3 text-paper/60" />
          <span className="h-1.5 w-1/2 rounded-full bg-paper/30" />
        </div>
        <div className="mt-2.5 space-y-2">
          {['bg-peach', 'bg-rose', 'bg-paper/15'].map((c, i) => (
            <div key={i} className={`rounded-lg p-2 ${c}`}>
              <div className={`h-1.5 w-3/4 rounded-full ${i === 2 ? 'bg-paper/40' : 'bg-jet/40'}`} />
              <div className={`mt-1.5 h-1 w-1/2 rounded-full ${i === 2 ? 'bg-paper/25' : 'bg-jet/20'}`} />
            </div>
          ))}
        </div>
        <div className="absolute bottom-3 right-3 grid h-7 w-7 place-items-center rounded-full bg-crimson text-sm font-bold text-paper">+</div>
      </Phone>
    </div>
  )
}

function Commerce() {
  return (
    <div className="absolute inset-0 flex items-center justify-center gap-5">
      {/* product feed */}
      <Phone className="group-hover:-translate-y-2">
        <div className="flex items-center justify-between">
          <span className="h-1.5 w-1/3 rounded-full bg-paper/40" />
          <ShoppingBag className="h-3.5 w-3.5 text-peach" />
        </div>
        <div className="mt-2.5 grid grid-cols-2 gap-1.5">
          {['bg-rose', 'bg-peach', 'bg-peach', 'bg-rose'].map((c, i) => (
            <div key={i} className="rounded-md bg-paper/10 p-1">
              <div className={`h-9 rounded ${c}`} />
              <div className="mt-1 h-1 w-3/4 rounded-full bg-paper/30" />
            </div>
          ))}
        </div>
        <div className="mt-2 flex items-center gap-1 text-peach">
          {[0, 1, 2, 3].map((i) => (
            <Star key={i} className="h-2.5 w-2.5 fill-current" />
          ))}
        </div>
      </Phone>
      {/* product detail */}
      <Phone className="hidden rotate-6 sm:block group-hover:translate-x-1 group-hover:rotate-[9deg]">
        <div className="h-[45%] rounded-lg bg-gradient-to-br from-peach to-rose" />
        <div className="mt-2 h-1.5 w-2/3 rounded-full bg-paper/50" />
        <div className="mt-1.5 h-1 w-1/3 rounded-full bg-paper/30" />
        <div className="absolute bottom-3 left-2.5 right-2.5 rounded-md bg-crimson py-1.5 text-center text-[8px] font-bold tracking-wider text-paper">
          BUY NOW
        </div>
      </Phone>
    </div>
  )
}

function Mentorship() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      {/* browser */}
      <div className="relative h-[70%] w-[78%] overflow-hidden rounded-xl bg-peach shadow-card transition-transform duration-500 group-hover:-translate-y-1">
        <div className="flex items-center gap-1 bg-jet/10 px-2 py-1.5">
          {[0, 1, 2].map((d) => (
            <span key={d} className="h-1.5 w-1.5 rounded-full bg-jet/40" />
          ))}
          <span className="ml-2 h-2 w-1/2 rounded-full bg-jet/10" />
        </div>
        <div className="grid grid-cols-3 gap-2 p-3">
          {[0, 1, 2].map((c) => (
            <div key={c} className="flex flex-col items-center gap-1.5 rounded-lg bg-jet/5 p-2">
              <span className={`h-6 w-6 rounded-full ${c === 1 ? 'bg-crimson' : 'bg-jet/70'}`} />
              <span className="h-1 w-3/4 rounded-full bg-jet/20" />
              <span className="h-1 w-1/2 rounded-full bg-jet/10" />
            </div>
          ))}
        </div>
        <div className="mx-3 flex items-center gap-2 rounded-lg bg-crimson p-2 text-paper">
          <CalendarCheck className="h-3.5 w-3.5" />
          <span className="h-1.5 w-1/2 rounded-full bg-paper/60" />
        </div>
      </div>
      {/* floating session card */}
      <div className="absolute bottom-[12%] right-[8%] flex items-center gap-2 rounded-xl bg-jet px-3 py-2 shadow-card transition-transform duration-500 group-hover:-translate-y-2">
        <span className="grid h-6 w-6 place-items-center rounded-full bg-rose text-paper">
          <Video className="h-3 w-3" />
        </span>
        <span>
          <span className="block h-1.5 w-14 rounded-full bg-paper/60" />
          <span className="mt-1 block h-1 w-9 rounded-full bg-paper/30" />
        </span>
        <Sparkles className="h-3 w-3 text-peach" />
      </div>
    </div>
  )
}
