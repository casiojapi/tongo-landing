import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Tongo – Confidential Payments, Pure On-Chain',
  description: 'Tongo makes private ERC-20 transfers directly on Starknet. No oracles, no TEEs, no servers. Just math, verified on-chain.',
  keywords: ['blockchain', 'privacy', 'confidential payments', 'zero-knowledge', 'Starknet', 'ERC-20'],
  openGraph: {
    title: 'Tongo – Confidential Payments, Pure On-Chain',
    description: 'Private ERC-20 transfers with zero-knowledge proofs. No oracles, no TEEs, no servers.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Tongo – Confidential Payments, Pure On-Chain',
    description: 'Private ERC-20 transfers with zero-knowledge proofs. No oracles, no TEEs, no servers.',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
