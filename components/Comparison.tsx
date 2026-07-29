import Section from './Section'
import { siteContent } from '../content/site-content'

export default function Comparison() {
  const { comparison } = siteContent

  return (
    <Section label={comparison.label} headline={comparison.headline}>
      <div className="reveal panel overflow-x-auto">
        <table className="w-full min-w-[40rem] border-collapse text-left">
          <thead>
            <tr className="border-b border-line">
              <th className="w-40 px-5 py-3.5" />
              <th className="border-l border-line px-5 py-3.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-deep-orange">
                {comparison.headers.tongo}
              </th>
              <th className="border-l border-line px-5 py-3.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-subtle">
                {comparison.headers.other}
              </th>
            </tr>
          </thead>
          <tbody>
            {comparison.rows.map((row) => (
              <tr
                key={row.label}
                className="border-b border-line transition-colors last:border-b-0 hover:bg-deep-orange/[0.04]"
              >
                <th
                  scope="row"
                  className="px-5 py-4 text-left font-mono text-sm font-normal text-subtle"
                >
                  {row.label}
                </th>
                <td className="border-l border-line px-5 py-4 font-mono text-sm text-white">
                  {row.tongo}
                </td>
                <td className="border-l border-line px-5 py-4 font-mono text-sm text-muted">
                  {row.other}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  )
}
