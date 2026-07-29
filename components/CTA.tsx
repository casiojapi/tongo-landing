import { siteContent } from '../content/site-content'

export default function CTA() {
  const { cta, urls } = siteContent

  return (
    <section className="relative border-t border-line px-6 py-24 md:py-32">
      <div className="mx-auto max-w-page">
        <div className="reveal panel bracket px-7 py-16 text-center md:px-12 md:py-20">
          <span className="eyebrow block">{cta.label}</span>

          <h2 className="h-section mx-auto mt-6 max-w-3xl">
            {cta.headline.split('\n').map((line, i) => (
              <span key={i} className="block">
                {line}
              </span>
            ))}
          </h2>

          <p className="body-text mx-auto mt-6 max-w-lg">{cta.description}</p>

          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <a
              href={urls.demo}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 border border-deep-orange bg-deep-orange px-8 py-4 font-mono text-xs uppercase tracking-[0.16em] text-jet transition-colors hover:border-warm-coral hover:bg-warm-coral"
            >
              {cta.buttonText}
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" aria-hidden>
                <path strokeLinecap="square" strokeLinejoin="miter" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </a>
            <a
              href={urls.docs}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center border border-line-strong px-8 py-4 font-mono text-xs uppercase tracking-[0.16em] text-soft-gray transition-colors hover:border-deep-orange hover:text-white"
            >
              {cta.secondaryText}
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
