import { logger } from '../utils/logger.js'

// In-memory packet store (no external DB)
const MAX_PACKETS = 5000
const packets = []

function nowIso() {
  return new Date().toISOString()
}

function newId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
}

function normalizePacket(packet) {
  return {
    id: packet?.id || newId(),
    source_ip: packet?.source_ip || packet?.src || '0.0.0.0',
    destination_ip: packet?.destination_ip || packet?.dst || '0.0.0.0',
    protocol: packet?.protocol || 'TCP',
    length: Number(packet?.length ?? packet?.size ?? 0),
    source_port: packet?.source_port ?? null,
    destination_port: packet?.destination_port ?? null,
    status: packet?.status || 'normal',
    timestamp: packet?.timestamp || nowIso()
  }
}

function seedPackets() {
  if (packets.length > 0) return
  const seed = [
    { source_ip: '192.168.1.1', destination_ip: '8.8.8.8', protocol: 'TCP', length: 512, status: 'normal' },
    { source_ip: '10.0.0.5', destination_ip: '192.168.1.254', protocol: 'UDP', length: 1200, status: 'normal' },
    { source_ip: '172.16.0.10', destination_ip: '1.1.1.1', protocol: 'ICMP', length: 64, status: 'normal' },
    { source_ip: '192.168.1.100', destination_ip: '45.33.22.11', protocol: 'TCP', length: 4500000, status: 'suspicious' },
    { source_ip: '10.0.0.2', destination_ip: '10.0.0.3', protocol: 'TCP', length: 128, status: 'normal' }
  ]
  seed.forEach((p) => packets.unshift(normalizePacket(p)))
}

/**
 * Store packet in memory
 */
export async function storePacket(packet) {
  seedPackets()
  const stored = normalizePacket(packet)
  packets.unshift(stored)
  if (packets.length > MAX_PACKETS) packets.length = MAX_PACKETS
  return stored
}

/**
 * Store multiple packets in batch
 */
export async function storePacketsBatch(batch) {
  seedPackets()
  const normalized = (batch || []).map(normalizePacket)
  normalized.forEach((p) => packets.unshift(p))
  if (packets.length > MAX_PACKETS) packets.length = MAX_PACKETS
  logger.info(`Stored ${normalized.length} packets (in-memory)`)
}

/**
 * Get recent packets
 */
export async function getRecentPackets(limit = 100) {
  seedPackets()
  return packets.slice(0, Math.max(0, Number(limit) || 0))
}

/**
 * Get packets by status
 */
export async function getPacketsByStatus(status, limit = 100) {
  seedPackets()
  return packets
    .filter((p) => p.status === status)
    .slice(0, Math.max(0, Number(limit) || 0))
}

/**
 * Get packets from specific IP (source or destination)
 */
export async function getPacketsFromIP(ip, limit = 100) {
  seedPackets()
  return packets
    .filter((p) => p.source_ip === ip || p.destination_ip === ip)
    .slice(0, Math.max(0, Number(limit) || 0))
}

/**
 * Get packet statistics for dashboard
 */
export async function getPacketStats() {
  seedPackets()
  const total = packets.length
  const normal = packets.filter((p) => p.status === 'normal').length
  const suspicious = packets.filter((p) => p.status === 'suspicious').length
  const dangerous = packets.filter((p) => p.status === 'dangerous').length

  return { total, normal, suspicious, dangerous }
}

export default {
  storePacket,
  storePacketsBatch,
  getRecentPackets,
  getPacketsByStatus,
  getPacketsFromIP,
  getPacketStats
}

