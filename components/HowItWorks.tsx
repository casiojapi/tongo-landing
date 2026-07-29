import Section from './Section'
import { siteContent } from '../content/site-content'

export default function HowItWorks() {
  const { howItWorks } = siteContent

  return (
    <Section label={howItWorks.label} headline={howItWorks.headline}>
      <div className="reveal divide-y divide-line border border-line">
        {howItWorks.operations.map((op) => (
          <div
            key={op.code}
            className="flex flex-col gap-1 bg-jet px-6 py-4 sm:flex-row sm:items-baseline sm:gap-6"
          >
            <code className="shrink-0 font-mono text-sm font-bold text-deep-orange sm:w-32">
              {op.code}
            </code>
            <p className="body-text">{op.description}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}
