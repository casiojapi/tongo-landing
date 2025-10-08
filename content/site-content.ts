export const siteContent = {
  hero: {
    label: '[zk payments protocol]',
    headline: 'Confidential payments.\nPurely on-chain.',
    tagline: 'No L3s. No oracles. No TEEs. Just zk proofs.',
    description: 'Confidential ERC-20 transfers.\nNo servers between you and your assets.',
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
        code: 'encrypt()',
        title: 'Encrypt locally',
        description: 'on your device. keys stay local.',
      },
      {
        number: '02',
        code: 'prove()',
        title: 'Prove on-chain',
        description: 'starknet verifies zk-proof(). no middleman.',
      },
      {
        number: '03',
        code: 'send()',
        title: 'Send privately',
        description: 'sub-second proofs. ~0.00066 USD per send.',
      },
    ],
  },

  comparison: {
    label: '[comparison matrix]',
    headline: 'Others rely on external compute.\nTongo runs purely on-chain.',
    headers: {
      tongo: 'Tongo',
      other: 'FHE/TEE (ZAMA, Inco, etc)',
    },
    rows: [
      { label: 'Architecture', tongo: 'Purely on-chain', other: 'External coprocessors' },
      { label: 'Trust', tongo: 'No servers - permissionless', other: 'Coprocessor fleet' },
      { label: 'Cost', tongo: 'Near-zero, predictable', other: 'Heavy, variable' },
      { label: 'Compliance', tongo: 'Optional auditor keys', other: 'Vendor-dependent' },
      { label: 'UX', tongo: 'ERC-20 native', other: 'Special stacks / bridges' },
    ],
  },

  useCases: {
    label: '[use cases]',
    cases: [
      { title: 'Payrolls', description: 'Confidential salaries for DAOs' },
      { title: 'Donations', description: 'Confidentiality + auditability' },
      { title: 'Transfers', description: 'Hidden ERC-20 balances' },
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
    link: 'tongo.cash',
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
    demo: 'https://tongo.cash',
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
