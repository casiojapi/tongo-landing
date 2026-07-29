import Section from './Section'
import { siteContent } from '../content/site-content'

export default function Architecture() {
  const { architecture } = siteContent

  return (
    <Section
      id="protocol"
      label={architecture.label}
      headline={architecture.headline}
      description={architecture.description}
    >
      {/* Ordered path a payment takes. Vertical, because each hop needs a real
          sentence to be understandable — a row of boxes with two-word captions
          reads like a diagram but explains nothing. */}
      <div className="reveal border border-line">
        <div className="border-b border-line px-6 py-3.5">
          <span className="eyebrow">{architecture.flowLabel}</span>
        </div>

        <ol className="px-6 py-2 md:px-8">
          {architecture.flow.map((hop, i) => (
            <li key={hop.step} className="relative flex gap-5 pb-8 pt-8 md:gap-7">
              {/* Connector rail: starts right below the numbered box (pt-8 +
                  box height), not through it, and stops at the last hop. */}
              {i < architecture.flow.length - 1 && (
                <span
                  aria-hidden
                  className="absolute bottom-0 left-[15px] top-16 w-px bg-line-strong md:left-[19px] md:top-[72px]"
                />
              )}

              <span className="relative z-10 flex h-8 w-8 shrink-0 items-center justify-center border border-deep-orange bg-jet font-mono text-[11px] text-deep-orange md:h-10 md:w-10 md:text-xs">
                {hop.step}
              </span>

              <div className="min-w-0 pt-1">
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="h-card">{hop.node}</h3>
                  <span className="border border-line px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.12em] text-subtle">
                    {hop.tag}
                  </span>
                </div>
                <p className="body-text mt-2 max-w-2xl">{hop.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* What each contract actually owns. */}
      <div className="mt-px grid gap-px border border-t-0 border-line bg-line lg:grid-cols-3">
        {architecture.nodes.map((node) => (
          <article key={node.name} className="bracket reveal relative bg-jet p-7">
            <div className="flex items-baseline justify-between gap-3 border-b border-line pb-4">
              <h3 className="h-card">{node.name}</h3>
              <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-deep-orange">
                {node.role}
              </span>
            </div>
            <ul className="mt-5 space-y-3.5">
              {node.points.map((point) => (
                <li key={point} className="body-text flex gap-3">
                  <span className="mt-[0.55rem] h-1 w-1 shrink-0 bg-deep-orange" aria-hidden />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <p className="reveal mt-6 border-l-2 border-deep-orange/40 pl-4 text-sm leading-relaxed text-subtle">
        {architecture.note}
      </p>
    </Section>
  )
}
