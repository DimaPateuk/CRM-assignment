export const InvoiceRegistryAbi = [
  {
    inputs: [
      {
        internalType: 'string',
        name: 'hash',
        type: 'string',
      },
    ],
    name: 'isInvoiceHashStored',
    outputs: [
      {
        internalType: 'bool',
        name: '',
        type: 'bool',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [
      {
        internalType: 'string',
        name: 'hash',
        type: 'string',
      },
    ],
    name: 'storeInvoiceHash',
    outputs: [],
    stateMutability: 'nonpayable',
    type: 'function',
  },
];
