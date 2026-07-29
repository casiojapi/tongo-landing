import Section from './Section'
import { siteContent } from '../content/site-content'

export default function Capabilities() {
  const { capabilities } = siteContent

  return (
    <Section
      id="capabilities"
      label={capabilities.label}
      headline={capabilities.headline}
      description={capabilities.description}
    />
  )
}
