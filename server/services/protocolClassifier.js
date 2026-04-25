import { logger } from '../utils/logger.js'

// Protocol classification logic
export function classifyProtocol(packet) {
  if (!packet || !packet._source) return 'UNKNOWN'

  const layers = packet._source.layers
  if (!layers) return 'UNKNOWN'

  // Check layer by layer
  if (layers.http) return 'HTTP'
  if (layers.dns) return 'DNS'
  if (layers.icmp || layers['icmpv6']) return 'ICMP'
  if (layers.tcp) return 'TCP'
  if (layers.udp) return 'UDP'
  if (layers.ip) return 'IP'

  return 'UNKNOWN'
}

// Extract packet details
export function extractPacketInfo(packet) {
  if (!packet || !packet._source) return null

  const layers = packet._source.layers
  const frame = layers.frame

  // Get IPs
  let sourceIp = 'N/A'
  let destIp = 'N/A'
  let sourcePort = 'N/A'
  let destPort = 'N/A'

  if (layers.ip) {
    sourceIp = layers.ip['ip.src'] || 'N/A'
    destIp = layers.ip['ip.dst'] || 'N/A'
  }

  if (layers.tcp) {
    sourcePort = layers.tcp['tcp.srcport'] || 'N/A'
    destPort = layers.tcp['tcp.dstport'] || 'N/A'
  } else if (layers.udp) {
    sourcePort = layers.udp['udp.srcport'] || 'N/A'
    destPort = layers.udp['udp.dstport'] || 'N/A'
  }

  return {
    source_ip: sourceIp,
    destination_ip: destIp,
    source_port: sourcePort,
    destination_port: destPort,
    protocol: classifyProtocol(packet),
    length: parseInt(frame['frame.len']) || 0,
    timestamp: new Date(parseInt(frame['frame.time_epoch']) * 1000).toISOString(),
    info: frame['frame.protocols'] || ''
  }
}

export default {
  classifyProtocol,
  extractPacketInfo
}
