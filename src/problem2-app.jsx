import React from 'react';
import Problem2TreeTable from './problem2-tree-table';

const sampleData = [
  {
    name: 'Aerospace Parts',
    subCategory1: [
      {
        name: 'Structural',
        subCategory2: [
          {
            name: 'Support strut for seat mounting',
            items: [
              { itemCode: 'ITEM-1234', description: 'Aerospace parts flying', quantity: 20, rate: 40 },
              { itemCode: 'ITEM-1235', description: 'Aerospace parts flying', quantity: 10, rate: 20 },
            ],
          },
        ],
      },
      {
        name: 'Brackets',
        subCategory2: [
          {
            name: 'Support strut for seat mounting',
            items: [
              { itemCode: 'ITEM-1236', description: 'Aerospace parts flying', quantity: 30, rate: 10 },
              { itemCode: 'ITEM-1237', description: 'Aerospace parts flying', quantity: 40, rate: 70 },
            ],
          },
        ],
      },
      {
        name: 'Rods',
        subCategory2: [
          {
            name: 'Titanium pushrod threaded both ends',
            items: [{ itemCode: 'ITEM-1238', description: 'Titanium pushrod threaded both ends', quantity: 35, rate: 125 }],
          },
        ],
      },
      {
        name: 'Clips',
        subCategory2: [
          {
            name: 'Cable support P-clip',
            items: [{ itemCode: 'ITEM-1239', description: 'Cable support P-clip', quantity: 300, rate: 4.50 }],
          },
        ],
      },
      {
        name: 'Plates',
        subCategory2: [
          {
            name: 'Reinforcement plate drilled',
            items: [{ itemCode: 'ITEM-1240', description: 'Reinforcement plate drilled', quantity: 30, rate: 95 }],
          },
        ],
      },
      {
        name: 'Lugs',
        subCategory2: [
          {
            name: 'Clevis lug forged',
            items: [{ itemCode: 'ITEM-1241', description: 'Clevis lug forged', quantity: 40, rate: 85 }],
          },
        ],
      },
      {
        name: 'Channels',
        subCategory2: [
          {
            name: 'Structural channel section',
            items: [{ itemCode: 'ITEM-1242', description: 'Structural channel section', quantity: 20, rate: 165 }],
          },
        ],
      },
      {
        name: 'Terminals',
        subCategory2: [
          {
            name: 'Electrical bus bar terminal',
            items: [{ itemCode: 'ITEM-1243', description: 'Electrical bus bar terminal', quantity: 80, rate: 28 }],
          },
        ],
      },
    ],
  },
  {
    name: 'Precision Components',
    subCategory1: [
      {
        name: 'Fasteners',
        subCategory2: [
          {
            name: 'Titanium aerospace bolt',
            items: [
              { itemCode: 'ITEM-2122', description: 'Aerospace parts flying', quantity: 30, rate: 50 },
              { itemCode: 'ITEM-2123', description: 'Aerospace parts flying', quantity: 40, rate: 21 },
            ],
          },
        ],
      },
      {
        name: 'Bearings',
        subCategory2: [
          {
            name: 'Self-lubricating spherical bearing',
            items: [{ itemCode: 'ITEM-2124', description: 'Self-lubricating spherical bearing', quantity: 50, rate: 180 }],
          },
        ],
      },
      {
        name: 'Bushings',
        subCategory2: [
          {
            name: 'Bronze control bushing',
            items: [{ itemCode: 'ITEM-2125', description: 'Bronze control bushing', quantity: 100, rate: 12 }],
          },
        ],
      },
    ],
  },
  {
    name: 'Sheet Metal',
    subCategory1: [
      {
        name: 'Panels',
        subCategory2: [
          {
            name: 'Aluminum skin panel',
            items: [{ itemCode: 'ITEM-3001', description: 'Aluminum skin panel', quantity: 15, rate: 450 }],
          },
        ],
      },
      {
        name: 'Covers',
        subCategory2: [
          {
            name: 'Access cover formed',
            items: [{ itemCode: 'ITEM-3002', description: 'Access cover formed', quantity: 25, rate: 85 }],
          },
        ],
      },
    ],
  },
  {
    name: 'Machined Parts',
    subCategory1: [
      {
        name: 'Fittings',
        subCategory2: [
          {
            name: 'Hydraulic line fitting',
            items: [{ itemCode: 'ITEM-4001', description: 'Hydraulic line fitting', quantity: 60, rate: 95 }],
          },
        ],
      },
      {
        name: 'Adapters',
        subCategory2: [
          {
            name: 'Fuel system adapter',
            items: [{ itemCode: 'ITEM-4002', description: 'Fuel system adapter', quantity: 45, rate: 120 }],
          },
        ],
      },
    ],
  },
];

export default function Problem2App() {
  return <Problem2TreeTable data={sampleData} />;
}
