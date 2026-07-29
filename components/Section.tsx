import type { ReactNode } from 'react'

type SectionProps = {
  id?: string
  label: string
  headline?: string
  description?: string
  children?: ReactNode
  bordered?: boolean
  className?: string
}

/**
 * Every section shares one header rhythm: bracketed eyebrow, headline, lede.
 * Headlines may contain `\n` to force a line break.
 */
export default function Section({
  id,
  label,
  headline,
  description,
  children,
  bordered = true,
  className = '',
}: SectionProps) {
  return (
    <section
      id={id}
      className={`relative px-6 py-20 md:py-28 ${bordered ? 'border-t border-line' : ''} ${className}`}
    >
      <div className="mx-auto max-w-page">
        <div className="reveal mb-12 md:mb-16">
          <span className="eyebrow block">{label}</span>
          {headline && (
            <h2 className="h-section mt-5 max-w-3xl">
              {headline.split('\n').map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </h2>
          )}
          {description && <p className="lede mt-5 max-w-2xl">{description}</p>}
        </div>

        {children}
      </div>
    </section>
  )
}
