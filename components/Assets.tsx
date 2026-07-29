import Section from './Section'
import { siteContent } from '../content/site-content'

/** Addresses are long; show head and tail so the row stays scannable. */
function truncate(address: string) {
  return `${address.slice(0, 12)}…${address.slice(-8)}`
}

export default function Assets() {
  const { assets } = siteContent

  return (
    <Section
      id="assets"
      label={assets.label}
      headline={assets.headline}
      description={assets.description}
    >
      <div className="reveal panel overflow-x-auto">
        <table className="w-full min-w-[42rem] border-collapse text-left">
          <thead>
            <tr className="border-b border-line">
              {[assets.columns.asset, assets.columns.address, assets.columns.decimals, assets.columns.rate].map(
                (col) => (
                  <th
                    key={col}
                    className="px-5 py-3.5 font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-subtle"
                  >
                    {col}
                  </th>
                ),
              )}
            </tr>
          </thead>
          <tbody>
            {assets.rows.map((row) => (
              <tr
                key={row.asset}
                className="border-b border-line transition-colors last:border-b-0 hover:bg-deep-orange/[0.04]"
              >
                <td className="whitespace-nowrap px-5 py-4">
                  <span className="font-mono text-sm font-bold text-white">{row.asset}</span>
                  {row.note && (
                    <span className="ml-2 font-mono text-[10px] uppercase tracking-[0.1em] text-subtle">
                      {row.note}
                    </span>
                  )}
                </td>
                <td
                  className="whitespace-nowrap px-5 py-4 font-mono text-xs text-muted"
                  title={row.address}
                >
                  {truncate(row.address)}
                </td>
                <td className="px-5 py-4 font-mono text-xs text-muted">{row.decimals}</td>
                <td className="px-5 py-4 font-mono text-xs text-muted">{row.rate}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="reveal mt-px flex flex-col gap-2 border border-t-0 border-line px-5 py-4 sm:flex-row sm:items-center sm:gap-5">
        <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-deep-orange">
          {assets.relayer.label}
        </span>
        <code className="break-all font-mono text-xs text-muted">{assets.relayer.address}</code>
      </div>

      <p className="reveal mt-6 text-xs text-subtle">{assets.footnote}</p>
    </Section>
  )
}
