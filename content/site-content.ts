export const siteContent = {
  nav: {
    status: 'mainnet',
    links: [
      { label: 'Protocol', href: '#protocol' },
      { label: 'Assets', href: '#assets' },
      { label: 'SDK', href: 'https://www.npmjs.com/package/@fatsolutions/tongo-sdk', external: true },
      { label: 'Docs', href: 'https://docs.tongo.cash', external: true },
      { label: 'GitHub', href: 'https://github.com/fatlabsxyz/tongo', external: true },
    ],
    cta: 'Launch demo',
  },

  hero: {
    label: '[ live on starknet mainnet ]',
    headline: 'Confidential payments.\nPurely on-chain.',
    tagline: 'no trusted setup. no oracles. no TEEs. no external servers.',
    description:
      'ElGamal encryption and zero-knowledge proofs wrap any ERC-20. Proven client-side, fees paid in-protocol — no blockchain account needed.',
    buttons: {
      demo: 'Try demo',
      docs: 'Read docs',
    },
    stats: [
      { value: '~1s', label: 'to prove, in your browser' },
      { value: '0', label: 'trusted parties — all client-side' },
    ],
    terminal: {
      title: 'relayed transfer',
      lines: [
        { text: 'import { Account, RelayerAccount } from "@fatsolutions/tongo-sdk"', kind: 'dim' },
        { text: '', kind: 'plain' },
        { text: 'const account = new Account(tongoKey, tongoAddress, provider)', kind: 'plain' },
        { text: 'const relayer = new RelayerAccount(', kind: 'plain' },
        { text: '  tongoAddress, relayerAddress, paymasterUrl, provider,', kind: 'plain' },
        { text: ')', kind: 'plain' },
        { text: '', kind: 'plain' },
        { text: 'const op        = account.transfer(to, amount, { feeToSender })', kind: 'plain' },
        { text: 'const prepared  = relayer.buildTransactionToSign(op, snip9Nonce)', kind: 'plain' },
        { text: 'const signature = account.signMessage(prepared)', kind: 'accent' },
        { text: 'await relayer.execute(prepared, signature)', kind: 'accent' },
        { text: '', kind: 'plain' },
        { text: '// proven in-browser · fee paid in the transferred asset', kind: 'comment' },
      ],
    },
  },

  capabilities: {
    label: '[ capabilities ]',
    headline: 'Protocol features.',
    description: 'Confidential transfers with hidden amounts, proved client-side in under a second.',
  },

  howItWorks: {
    label: '[ execution flow ]',
    headline: 'Five operations.',
    operations: [
      { code: 'fund()', description: 'Move ERC-20 into an encrypted balance.' },
      { code: 'transfer()', description: 'Send a hidden amount.' },
      { code: 'withdraw()', description: 'Convert back to standard ERC-20.' },
      { code: 'rollover()', description: 'Move pending funds into your spendable balance.' },
      { code: 'ragequit()', description: 'Exit your full balance, revealing it.' },
    ],
  },

  architecture: {
    label: '[ architecture ]',
    headline: 'Vault, Ledger, Relayer.',
    description:
      'A Vault holds the reserve, Tongo Ledgers hold encrypted state and verify proofs, and an optional Relayer covers gas.',
    flowLabel: 'How a payment moves',
    flow: [
      {
        step: '01',
        node: 'You',
        tag: 'in your browser',
        detail: 'A Tongo key — fresh or derived from one you hold — encrypts the amount, builds the proof, and signs. All in your browser.',
      },
      {
        step: '02',
        node: 'Relayer',
        tag: 'optional',
        detail: 'Submits the operation on-chain and pays gas, taking its fee from the operation itself. Skip it and submit directly instead.',
      },
      {
        step: '03',
        node: 'Tongo Ledger',
        tag: 'always',
        detail: 'Checks the proof and updates encrypted balances. Invalid proofs are rejected.',
      },
      {
        step: '04',
        node: 'Vault',
        tag: 'fund / withdraw only',
        detail: 'Moves the real ERC-20 in or out of the reserve.',
      },
    ],
    nodes: [
      {
        name: 'Vault',
        role: 'per asset',
        points: [
          'Custodies the ERC-20 reserve and shared config',
          'Deploys ledgers via deploy_tongo(owner, tag, auditorKey?)',
          'Enables confidential transfers between its ledgers',
        ],
      },
      {
        name: 'Tongo Ledger',
        role: 'per instance',
        points: [
          'Holds encrypted balances and audit data',
          'Verifies the proof of every operation',
        ],
      },
      {
        name: 'Relayer',
        role: 'optional, gasless',
        points: [
          'Executes via SNIP-9, gas paid by the AVNU paymaster',
          'Reimbursed in ERC-20 from the operation fee',
        ],
      },
    ],
    note: 'Replay is prevented by a SNIP-9 nonce derived from the account’s current nonce.',
  },

  assets: {
    label: '[ mainnet instances ]',
    headline: 'Mainnet assets.',
    columns: { asset: 'Asset', address: 'Tongo ledger', decimals: 'Decimals', rate: 'Rate' },
    rows: [
      { asset: 'USDC', note: 'native', address: '0x00b32618c475b2fb50b0facd2c49136be6e77281834dc86bdae652680faad4d3', decimals: '6', rate: '1e3' },
      { asset: 'STRK', note: '', address: '0x07e3601b8a5123d601df41bdaba953c0baf6072dca7b9b877901b10a674c5691', decimals: '18', rate: '1e16' },
      { asset: 'ETH', note: '', address: '0x04bd49a293fd461996bbb6c3fb121372368e084381180a090f32ee5d9bd91ab7', decimals: '18', rate: '1e12' },
      { asset: 'USDT', note: '', address: '0x00f7caef0285a79f7771c6ba5212cd60566f5bf8422f82d0e92da66904a82c94', decimals: '6', rate: '1e3' },
      { asset: 'WBTC', note: '', address: '0x01c20dc3b0881cb7c2841fe28007273e3562db0f50b6fe3547576ac3711917e1', decimals: '8', rate: '1e1' },
    ],
    relayer: {
      label: 'Mainnet relayer',
      address: '0x038aa8efb4e76b524c4a49b92284187b229174de5f431f288bbd7c8e0e441c12',
    },
    footnote: 'Sepolia, Vault and ERC-20 addresses, and the class hashes live in the docs.',
  },

  comparison: {
    label: '[ comparison matrix ]',
    headline: 'ElGamal encryption.\nVerified on-chain.',
    headers: {
      tongo: 'Tongo',
      other: 'FHE / TEE solutions',
    },
    rows: [
      { label: 'Setup', tongo: 'No trusted ceremony', other: 'Trusted setup / TEEs' },
      { label: 'Verification', tongo: 'On-chain, by the contract itself', other: 'External coprocessors' },
      { label: 'Proving', tongo: 'Client-side, t < 1s', other: 'Delegated encryption' },
      { label: 'Gas', tongo: 'Relayer + paymaster, no account', other: 'Funded account required' },
      { label: 'Compliance', tongo: 'Auditor keys + selective disclosure', other: 'Vendor-dependent' },
    ],
  },

  useCases: {
    label: '[ use cases ]',
    cases: [
      { title: 'Payroll', description: 'Private salary payments' },
      { title: 'Compliance', description: 'Auditable private transfers' },
      { title: 'DeFi', description: 'Hidden trade amounts' },
      { title: 'Treasury', description: 'Confidential DAO spending' },
    ],
  },

  sdk: {
    label: '[ sdk ]',
    headline: 'No new wallets. No new tokens.',
    description: 'Tongo works with the ERC-20s you already use. Install the SDK, point it at a ledger, start moving.',
    install: 'pnpm add @fatsolutions/tongo-sdk',
    apis: [
      { name: 'Account', description: 'Read encrypted state and build every operation.' },
      { name: 'RelayerAccount', description: 'The gasless flow: estimate, prepare, sign, execute.' },
    ],
    features: [
      'No blockchain account',
      'Fees paid in-protocol',
      'Client-side proving',
      'Existing ERC-20s',
      'Optional auditor keys',
    ],
  },

  cta: {
    label: '[ ready ]',
    headline: 'Client-side confidentiality.',
    description: 'Try the demo or understand the protocol.',
    buttonText: 'Try demo',
    secondaryText: 'Read docs',
  },

  footer: {
    tagline: 'Confidential payments for ERC-20 tokens on Starknet.',
    groups: [
      {
        title: 'Product',
        links: [
          { label: 'Demo', href: 'https://demo.tongo.cash' },
          { label: 'Docs', href: 'https://docs.tongo.cash' },
        ],
      },
      {
        title: 'Build',
        links: [
          { label: 'GitHub', href: 'https://github.com/fatlabsxyz/tongo' },
          { label: 'npm', href: 'https://www.npmjs.com/package/@fatsolutions/tongo-sdk' },
        ],
      },
      {
        title: 'Community',
        links: [
          { label: 'Telegram', href: 'https://t.me/tongoxyz' },
          { label: 'X / Twitter', href: 'https://twitter.com/tongoxyz' },
        ],
      },
    ],
    credits: 'Built by Fat Solutions',
    fatSolutionsWebsite: 'https://fatsolutions.xyz/',
    fatTwitter: 'https://twitter.com/fatsolutionsxyz',
    fatTwitterHandle: '@fatsolutionsxyz',
  },

  urls: {
    demo: 'https://demo.tongo.cash',
    docs: 'https://docs.tongo.cash',
    github: 'https://github.com/fatlabsxyz/tongo',
    twitter: 'https://twitter.com/tongoxyz',
  },
}
