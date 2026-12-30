const packet = {
  srcIp: '192.168.10.135',
  destIp: '93.184.216.34',
  ttl: 64
};

const publicIp = '203.0.113.5';

console.log('1. Laptop creates packet:', packet);
console.log('2. Sent to Wi-Fi AP -> Switch -> Router (192.168.10.129)');
packet.ttl -= 1;
console.log('3. Router checks IP header and decrements TTL to:', packet.ttl);
console.log('4. Router checks routing table and forwards to ISP next hop');
packet.srcIp = publicIp;
console.log('5. NAT translates private IP to public IP:', packet);
console.log('6. Packet reaches external website');
