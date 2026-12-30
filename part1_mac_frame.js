const devices = [
  { name: 'Router (LAN1)', mac: '00:1A:2B:3C:4D:01' },
  { name: 'Router (LAN2)', mac: '00:1A:2B:3C:4D:02' },
  { name: 'Switch 1', mac: '00:1A:2B:3C:4D:10' },
  { name: 'Switch 2', mac: '00:1A:2B:3C:4D:20' },
  { name: 'PC 1', mac: 'AA:BB:CC:11:22:01' },
  { name: 'PC 2', mac: 'AA:BB:CC:11:22:02' },
  { name: 'PC 3', mac: 'AA:BB:CC:11:22:03' },
  { name: 'PC 4', mac: 'AA:BB:CC:11:22:04' },
  { name: 'Printer', mac: 'AA:BB:CC:11:22:05' },
  { name: 'Wi-Fi AP', mac: '00:1A:2B:3C:4D:30' },
  { name: 'Laptop', mac: 'DD:EE:FF:11:22:01' },
  { name: 'Phone', mac: 'DD:EE:FF:11:22:02' }
];

const frame = {
  preamble: '10101010...',
  destMac: 'AA:BB:CC:11:22:05',
  srcMac: 'AA:BB:CC:11:22:01',
  etherType: '0x0800',
  payload: 'Print Job Data',
  fcs: 'CRC-32'
};

console.log('Devices:', devices);
console.log('Frame from PC 1 to Printer:', frame);
console.log('Ethernet Collision Handling: CSMA/CD');
console.log('Wi-Fi Collision Handling: CSMA/CA');
