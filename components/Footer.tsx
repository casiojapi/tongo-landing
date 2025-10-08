'use client'

import { siteContent } from '../content/site-content'

const FatSolutionsBadge = () => (
  <svg
    width="32"
    height="32"
    viewBox="0 0 8 8"
    xmlns="http://www.w3.org/2000/svg"
    className="inline-block"
    style={{ imageRendering: 'pixelated' }}
  >
    <rect width="8" height="8" fill="#0d0d0d" />
    <rect x="1" y="1" width="6" height="1" fill="#ff4d00" />
    <rect x="1" y="3" width="4" height="1" fill="#ff4d00" />
    <rect x="1" y="5" width="5" height="1" fill="#ff4d00" />
    <rect x="6" y="3" width="1" height="4" fill="#ff693a" />
    <rect x="5" y="6" width="1" height="1" fill="#ff693a" />
  </svg>
)

export default function Footer() {
  const { footer } = siteContent

  return (
    <footer className="relative py-16 px-6 border-t border-soft-gray/10">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex gap-6 items-center">
            <a
              href={footer.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-soft-gray hover:text-deep-orange transition-colors uppercase tracking-wider"
            >
              Github
            </a>
            <a
              href={footer.links.telegram}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-soft-gray hover:text-deep-orange transition-colors uppercase tracking-wider"
            >
              Telegram
            </a>
            <a
              href={footer.links.docs}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-soft-gray hover:text-deep-orange transition-colors uppercase tracking-wider"
            >
              Docs
            </a>
            <a
              href={footer.links.tongoTwitter}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-soft-gray hover:text-deep-orange transition-colors uppercase tracking-wider"
            >
              Twitter
            </a>
          </div>

          <div className="flex items-center gap-6">
            <a
              href={footer.links.fatSolutionsWebsite}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs uppercase tracking-wider text-soft-gray hover:text-deep-orange transition-colors"
            >
              {footer.credits}
            </a>
            <a
              href={footer.links.fatTwitter}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-xs text-soft-gray hover:text-deep-orange transition-colors uppercase tracking-wider"
            >
              {footer.fatTwitterHandle}
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
