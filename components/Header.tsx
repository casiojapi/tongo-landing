import Image from 'next/image'
import { siteContent } from '../content/site-content'

export default function Header() {
  const { nav, urls } = siteContent

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-jet/80 backdrop-blur-md">
      <div className="mx-auto flex max-w-page items-center justify-between gap-6 px-6 py-3.5">
        <a href="/" className="flex items-center gap-3" aria-label="Tongo home">
          <Image
            src="/tongo-mark.png"
            alt=""
            width={26}
            height={26}
            priority
            style={{ imageRendering: 'pixelated' }}
          />
          <Image
            src="/tongo-wordmark.png"
            alt="Tongo"
            width={78}
            height={25}
            priority
            style={{ imageRendering: 'pixelated' }}
          />
          <span className="inline-flex items-center gap-1.5 border border-line-strong px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.18em] text-muted">
            <span className="h-1 w-1 bg-deep-orange" aria-hidden />
            {nav.status}
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {nav.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              {...(link.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              className="font-mono text-xs uppercase tracking-[0.14em] text-muted transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={urls.demo}
          target="_blank"
          rel="noopener noreferrer"
          className="border border-deep-orange px-4 py-2 font-mono text-[11px] uppercase tracking-[0.14em] text-white transition-colors hover:bg-deep-orange hover:text-jet"
        >
          {nav.cta}
        </a>
      </div>
    </header>
  )
}
