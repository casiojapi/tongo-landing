import Section from './Section'
import { siteContent } from '../content/site-content'

export default function Sdk() {
  const { sdk } = siteContent

  return (
    <Section
      id="sdk"
      label={sdk.label}
      headline={sdk.headline}
      description={sdk.description}
    >
      <div className="grid gap-px border border-line bg-line lg:grid-cols-2">
        <div className="reveal bg-jet p-7 md:p-9">
          <div className="panel bg-jet-deep/90 px-4 py-3.5">
            <code className="font-mono text-xs text-soft-gray md:text-sm">
              <span className="text-deep-orange">$</span> {sdk.install}
            </code>
          </div>

          <dl className="mt-8 space-y-6">
            {sdk.apis.map((api) => (
              <div key={api.name}>
                <dt className="font-mono text-sm font-bold text-warm-coral">{api.name}</dt>
                <dd className="body-text mt-1.5">{api.description}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Grid rather than flex so the rows stretch and no gap colour shows. */}
        <div className="reveal grid auto-rows-fr gap-px bg-line">
          {sdk.features.map((feature) => (
            <div key={feature} className="flex items-center gap-3 bg-jet px-7 py-5">
              <span className="h-1.5 w-1.5 shrink-0 bg-deep-orange" aria-hidden />
              <span className="font-mono text-sm text-white">{feature}</span>
            </div>
          ))}
        </div>
      </div>
    </Section>
  )
}
