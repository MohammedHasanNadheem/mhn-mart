export const demoData = {
  parties: [
    { id: 1, name: 'Kumar Traders', phone: '98427 11422', area: 'Perundurai', type: 'Supplier', balance: 12400 },
    { id: 2, name: 'Sri Lakshmi Textiles', phone: '97888 20202', area: 'Chithode', type: 'Supplier', balance: 0 },
    { id: 3, name: 'Erode Metal Works', phone: '98943 76511', area: 'Surampatti', type: 'Buyer', balance: -18500 },
    { id: 4, name: 'Green Recyclers', phone: '94421 88310', area: 'Bhavani', type: 'Buyer', balance: 7200 }
  ],
  purchases: [
    { id: 101, party: 'Kumar Traders', material: 'Copper', weight: 86, rate: 712, amount: 61232, paid: 48832, date: '2026-12-06', status: 'Pending' },
    { id: 102, party: 'Sri Lakshmi Textiles', material: 'Textile Waste', weight: 310, rate: 42, amount: 13020, paid: 13020, date: '2026-12-05', status: 'Paid' },
    { id: 103, party: 'Kumar Traders', material: 'Aluminium', weight: 155, rate: 188, amount: 29140, paid: 29140, date: '2026-12-04', status: 'Paid' }
  ],
  sales: [
    { id: 201, party: 'Erode Metal Works', material: 'Copper', weight: 64, rate: 756, amount: 48384, paid: 48384, date: '2026-12-06', status: 'Paid' },
    { id: 202, party: 'Green Recyclers', material: 'Textile Waste', weight: 180, rate: 51, amount: 9180, paid: 1980, date: '2026-12-03', status: 'Pending' }
  ],
  expenses: [{ id: 301, title: 'Lorry fuel', amount: 2400, date: '2026-12-06' }, { id: 302, title: 'Loading labour', amount: 1800, date: '2026-12-05' }],
  rates: [
    { material: 'Copper', unit: 'kg', rate: 712, change: '+2.4%', tone: 'up' },
    { material: 'Aluminium', unit: 'kg', rate: 188, change: '-1.1%', tone: 'down' },
    { material: 'Iron', unit: 'kg', rate: 38, change: '+0.8%', tone: 'up' },
    { material: 'Textile Waste', unit: 'kg', rate: 42, change: '+3.2%', tone: 'up' },
    { material: 'Plastic', unit: 'kg', rate: 31, change: '-0.5%', tone: 'down' }
  ]
};
