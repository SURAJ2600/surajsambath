import { ArrowUpRight, Quote } from 'lucide-react'
import { SectionHeader } from './SectionHeader'
import { Reveal } from './Reveal'
import { recommendations, type Recommendation } from '@/lib/data'

const LINKEDIN_RECOMMENDATIONS = 'https://www.linkedin.com/in/surajsambath/details/recommendations/'

export function Recommendations() {
  return (
    <section id="recommendations" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <SectionHeader
          index="05"
          title="Recommendations"
          subtitle="What people I&rsquo;ve worked with say."
        />
      </Reveal>

      {/* Masonry: CSS columns let each card keep its own height (no stretched gaps). */}
      <div className="gap-5 md:columns-2">
        {recommendations.map((r, idx) => (
          <Reveal key={r.name} delay={idx * 80} className="mb-5 break-inside-avoid">
            <Card r={r} />
          </Reveal>
        ))}
      </div>

      <Reveal delay={160}>
        <a
          href={LINKEDIN_RECOMMENDATIONS}
          target="_blank"
          rel="noreferrer"
          className="group mt-6 inline-flex items-center gap-1.5 font-mono text-xs text-muted transition-colors hover:text-accent"
        >
          See all recommendations on LinkedIn
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </Reveal>
    </section>
  )
}

function Card({ r }: { r: Recommendation }) {
  return (
    <figure className="flex flex-col rounded-xl border border-line bg-panel/40 p-6 md:p-8">
      <Quote className="mb-4 h-5 w-5 text-accent" />
      <blockquote className="space-y-4 text-pretty text-sm leading-relaxed text-ink/90 md:text-base">
        {r.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </blockquote>
      <figcaption className="mt-6 border-t border-line pt-4">
        <div className="font-semibold text-ink">{r.name}</div>
        <div className="text-sm text-muted">{r.title}</div>
        <div className="mt-1 font-mono text-[11px] text-muted">
          {r.relationship} · {r.date}
        </div>
      </figcaption>
    </figure>
  )
}
