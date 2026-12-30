const wiredSubnet = {
  network: '192.168.10.0/25',
  mask: '255.255.255.128',
  gateway: '192.168.10.1',
  devices: [
    { name: 'PC 1', ip: '192.168.10.10' },
    { name: 'PC 2', ip: '192.168.10.11' },
    { name: 'PC 3', ip: '192.168.10.12' },
    { name: 'PC 4', ip: '192.168.10.13' },
    { name: 'Printer', ip: '192.168.10.20' }
  ]
};

const wirelessSubnet = {
  network: '192.168.10.128/25',
  mask: '255.255.255.128',
  gateway: '192.168.10.129',
  devices: [
    { name: 'Wi-Fi AP', ip: '192.168.10.130' },
    { name: 'Laptop', ip: '192.168.10.135' },
    { name: 'Phone', ip: '192.168.10.136' }
  ]
};

console.log('Wired Subnet:', wiredSubnet);
console.log('Wireless Subnet:', wirelessSubnet);
console.log('DHCP Role: Automatically assigns IP, subnet mask, gateway, and DNS.');
