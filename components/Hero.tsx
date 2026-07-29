import { siteContent } from '../content/site-content'

const lineTone: Record<string, string> = {
  plain: 'text-soft-gray',
  dim: 'text-muted',
  accent: 'text-warm-coral',
  comment: 'text-subtle',
}

export default function Hero() {
  const { hero, urls } = siteContent

  return (
    <section className="relative px-6 pb-16 pt-16 md:pb-20 md:pt-24">
      <div className="mx-auto max-w-page">
        <div className="grid items-center gap-14 lg:grid-cols-[1fr_1.05fr] lg:gap-14">
          <div className="min-w-0">
            <span className="rise eyebrow inline-flex items-center gap-2 border border-line px-3 py-1.5 text-deep-orange">
              <span className="h-1.5 w-1.5 bg-deep-orange" />
              {hero.label}
            </span>

            <h1
              className="h-display rise mt-8"
              style={{ animationDelay: '60ms' }}
            >
              {hero.headline.split('\n').map((line, i, arr) => (
                <span key={i} className="block">
                  {line}
                  {i === arr.length - 1 && <span className="caret" />}
                </span>
              ))}
            </h1>

            <p
              className="rise mt-7 font-mono text-sm text-warm-coral md:text-base"
              style={{ animationDelay: '110ms' }}
            >
              {hero.tagline}
            </p>

            <p className="lede rise mt-4 max-w-xl" style={{ animationDelay: '150ms' }}>
              {hero.description}
            </p>

            <div
              className="rise mt-10 flex flex-col gap-3 sm:flex-row"
              style={{ animationDelay: '200ms' }}
            >
              <a
                href={urls.demo}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-deep-orange bg-deep-orange px-7 py-3.5 text-center font-mono text-xs uppercase tracking-[0.16em] text-jet transition-colors hover:border-warm-coral hover:bg-warm-coral"
              >
                {hero.buttons.demo}
              </a>
              <a
                href={urls.docs}
                target="_blank"
                rel="noopener noreferrer"
                className="border border-line-strong px-7 py-3.5 text-center font-mono text-xs uppercase tracking-[0.16em] text-soft-gray transition-colors hover:border-deep-orange hover:text-white"
              >
                {hero.buttons.docs}
              </a>
            </div>
          </div>

          <div className="rise min-w-0" style={{ animationDelay: '260ms' }}>
            <div className="panel bg-jet-deep/90">
              <div className="flex items-center gap-2 border-b border-line px-4 py-2.5">
                <span className="h-2 w-2 shrink-0 bg-deep-orange" />
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-subtle">
                  {hero.terminal.title}
                </span>
              </div>
              <pre className="overflow-x-auto px-4 py-5 font-mono text-[11px] leading-[1.9] md:text-xs">
                <code>
                  {hero.terminal.lines.map((line, i) => (
                    <span key={i} className={`block ${lineTone[line.kind] ?? lineTone.plain}`}>
                      {line.text || ' '}
                    </span>
                  ))}
                </code>
              </pre>
            </div>
          </div>
        </div>

        {/* Full-width stat strip so the labels get room to breathe. */}
        <dl
          className="rise mt-16 grid gap-px border border-line bg-line sm:grid-cols-2"
          style={{ animationDelay: '320ms' }}
        >
          {hero.stats.map((stat) => (
            <div key={stat.label} className="bg-jet px-6 py-6">
              <dt className="font-mono text-[1.75rem] font-bold leading-none text-white">
                {stat.value}
              </dt>
              <dd className="mt-2.5 font-mono text-[10px] uppercase tracking-[0.14em] text-subtle">
                {stat.label}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
