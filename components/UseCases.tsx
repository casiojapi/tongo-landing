import Section from './Section'
import { siteContent } from '../content/site-content'

export default function UseCases() {
  const { useCases } = siteContent

  return (
    <Section label={useCases.label}>
      <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {useCases.cases.map((useCase) => (
          <article key={useCase.title} className="bracket reveal relative bg-jet p-7">
            <h3 className="h-card">{useCase.title}</h3>
            <p className="body-text mt-2">{useCase.description}</p>
          </article>
        ))}
      </div>
    </Section>
  )
}
