import Image from 'next/image'
import { siteContent } from '../content/site-content'

export default function Footer() {
  const { footer } = siteContent

  return (
    <footer className="relative border-t border-line bg-jet-deep/60 px-6 py-16">
      <div className="mx-auto max-w-page">
        <div className="grid gap-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <div>
            <div className="flex items-center gap-3">
              <Image
                src="/tongo-mark.png"
                alt=""
                width={24}
                height={24}
                style={{ imageRendering: 'pixelated' }}
              />
              <Image
                src="/tongo-wordmark.png"
                alt="Tongo"
                width={72}
                height={23}
                style={{ imageRendering: 'pixelated' }}
              />
            </div>
            <p className="body-text mt-5 max-w-xs">{footer.tagline}</p>
          </div>

          {footer.groups.map((group) => (
            <div key={group.title}>
              <h3 className="eyebrow">{group.title}</h3>
              <ul className="mt-5 space-y-3">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-xs uppercase tracking-[0.12em] text-muted transition-colors hover:text-deep-orange"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-line pt-7 sm:flex-row sm:items-center">
          <a
            href={footer.fatSolutionsWebsite}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs uppercase tracking-[0.12em] text-subtle transition-colors hover:text-deep-orange"
          >
            {footer.credits}
          </a>
          <a
            href={footer.fatTwitter}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs tracking-[0.08em] text-subtle transition-colors hover:text-deep-orange"
          >
            {footer.fatTwitterHandle}
          </a>
        </div>
      </div>
    </footer>
  )
}
