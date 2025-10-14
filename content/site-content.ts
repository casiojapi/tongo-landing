export const siteContent = {
  hero: {
    label: '[finally, confidential ERC-20s]',
    headline: 'Confidential payments.\nPurely on-chain.',
    tagline: 'no trusted setup. no oracles. no TEEs. no external servers.',
    description: 'ElGamal encryption + zero-knowledge proofs.\nHidden amounts. Optional auditor keys.',
    buttons: {
      demo: 'Try demo',
      docs: 'Read docs',
    },
  },

  howItWorks: {
    label: '[execution flow]',
    steps: [
      {
        number: '01',
        code: 'fund()',
        title: 'Fund',
        description: 'convert ERC-20 to encrypted balance.',
      },
      {
        number: '02',
        code: 'transfer()',
        title: 'Transfer',
        description: 'send hidden amounts. ~0.005¢ per transfer.',
      },
      {
        number: '03',
        code: 'withdraw()',
        title: 'Withdraw',
        description: 'convert back to standard ERC-20.',
      },
    ],
  },

  comparison: {
    label: '[comparison matrix]',
    headline: 'ElGamal encryption.\nVerified on-chain.',
    headers: {
      tongo: 'Tongo',
      other: 'FHE/TEE solutions',
    },
    rows: [
      { label: 'Setup', tongo: 'No trusted ceremony', other: 'Trusted setup / TEEs' },
      { label: 'Verification', tongo: '~120K Cairo steps', other: 'External coprocessors' },
      { label: 'Privacy', tongo: 'client-side proving (t < 1s)', other: 'Delegated encryption' },
      { label: 'Compliance', tongo: 'Auditor keys + selective disclosure', other: 'Vendor-dependent' },
    ],
  },

  useCases: {
    label: '[use cases]',
    cases: [
      { title: 'Payroll', description: 'Private salary payments' },
      { title: 'Compliance', description: 'Auditable private transfers' },
      { title: 'DeFi', description: 'Hidden trade amounts' },
      { title: 'Treasury', description: 'Confidential DAO spending' },
    ],
  },

  simplicity: {
    label: '[built for simplicity]',
    headline: 'No new wallets. No new tokens.',
    description: 'Tongo works with the ERC-20s you already use.',
    features: ['Standard wallets', 'Existing ERC-20s', 'Zero setup'],
  },

  cta: {
    headline: 'Experience confidentiality,\ndone right.',
    buttonText: 'Try demo',
    link: 'demo.tongo.cash',
  },

  footer: {
    links: {
      github: 'https://github.com/fatlabsxyz',
      telegram: 'https://t.me/tongoxyz',
      docs: 'https://docs.tongo.cash',
      tongoTwitter: 'https://twitter.com/tongoxyz',
      fatTwitter: 'https://twitter.com/fatsolutionsxyz',
      fatSolutionsWebsite: 'https://fatsolutions.xyz/',
    },
    credits: 'Built by Fat Solutions',
    fatTwitterHandle: '@fatsolutionsxyz',
  },

  urls: {
    demo: 'https://demo.tongo.cash',
    docs: 'https://docs.tongo.cash',
  },

  matrixEasterEggs: [
    'FAT',
    'fat',
    'the',
    'numerone',
    'vllc',
    'indus',
    'trial',
    'revo',
    'lution',
    'and',
    'its',
    'conse',
    'quences',
  ],
}
