import type { Metadata } from 'next'
import './globals.css'

const shareTitle = 'Tongo — Confidential payments, purely on-chain'
const description =
  'Confidential ERC-20 payments on Starknet. ElGamal encryption and zero-knowledge proofs hide transfer amounts while every operation stays verifiable on-chain. Everything is proven client-side, fees are paid in-protocol, and no blockchain account is required.'

export const metadata: Metadata = {
  metadataBase: new URL('https://tongo.cash'),
  title: 'tongo',
  description,
  keywords: [
    'confidential payments',
    'zero-knowledge',
    'Starknet',
    'ERC-20',
    'ElGamal',
    'privacy',
    'gasless',
  ],
  icons: {
    icon: [
      { url: '/favicon.svg', type: 'image/svg+xml' },
      { url: '/favicon.png', type: 'image/png', sizes: '512x512' },
    ],
    apple: '/favicon.png',
  },
  openGraph: {
    title: shareTitle,
    description,
    type: 'website',
    url: 'https://tongo.cash',
    siteName: 'Tongo',
  },
  twitter: {
    card: 'summary_large_image',
    title: shareTitle,
    description,
    creator: '@tongoxyz',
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
