import { logger } from '../utils/logger.js'

// Threat detection thresholds
const THRESHOLDS = {
  HIGH_FREQUENCY_THRESHOLD: 100, // packets from same IP in 1 second
  SYN_FLOOD_THRESHOLD: 50, // SYN packets in 5 seconds
  PORT_SCAN_THRESHOLD: 20, // connections to different ports in 10 seconds
  FAILED_CONNECTION_THRESHOLD: 10 // failed connections in 1 minute
}

// In-memory tracking for detection
const ipTracker = new Map() // IP -> { count, timestamps, ports, flags }

/**
 * Classify traffic as NORMAL, SUSPICIOUS, or DANGEROUS
 */
export function classifyThreat(packet) {
  const score = calculateThreatScore(packet)

  if (score >= 80) return 'DANGEROUS'
  if (score >= 40) return 'SUSPICIOUS'
  return 'NORMAL'
}

/**
 * Calculate threat score (0-100)
 */
export function calculateThreatScore(packet) {
  let score = 0

  // Check for high-frequency requests
  if (isHighFrequency(packet)) score += 40

  // Check for SYN flood
  if (isSynFlood(packet)) score += 35

  // Check for port scanning
  if (isPortScanning(packet)) score += 30

  // Check for unusual protocol patterns
  if (isUnusualProtocol(packet)) score += 15

  return Math.min(score, 100)
}

/**
 * Detect high-frequency packets from same source IP
 */
function isHighFrequency(packet) {
  const ip = packet.source_ip
  if (!ip || ip === 'N/A') return false

  const now = Date.now()
  const timeWindow = 1000 // 1 second

  if (!ipTracker.has(ip)) {
    ipTracker.set(ip, { count: 0, timestamps: [], ports: new Set() })
  }

  const tracker = ipTracker.get(ip)

  // Clear old timestamps
  tracker.timestamps = tracker.timestamps.filter(ts => now - ts < timeWindow)
  tracker.timestamps.push(now)

  // High frequency if > threshold in time window
  return tracker.timestamps.length > THRESHOLDS.HIGH_FREQUENCY_THRESHOLD
}

/**
 * Detect SYN flood pattern
 */
function isSynFlood(packet) {
  // Check if this is a TCP SYN packet (would need flags field)
  // Simplified: flag suspicious rapid TCP connections
  if (packet.protocol !== 'TCP') return false

  const ip = packet.source_ip
  if (!ip || ip === 'N/A') return false

  const now = Date.now()
  const timeWindow = 5000 // 5 seconds

  if (!ipTracker.has(ip)) {
    ipTracker.set(ip, { count: 0, timestamps: [], ports: new Set() })
  }

  const tracker = ipTracker.get(ip)
  tracker.timestamps = tracker.timestamps.filter(ts => now - ts < timeWindow)
  tracker.timestamps.push(now)

  return tracker.timestamps.length > THRESHOLDS.SYN_FLOOD_THRESHOLD
}

/**
 * Detect port scanning (many different ports from same IP)
 */
function isPortScanning(packet) {
  if (packet.protocol !== 'TCP') return false

  const ip = packet.source_ip
  const port = packet.destination_port

  if (!ip || ip === 'N/A' || !port || port === 'N/A') return false

  if (!ipTracker.has(ip)) {
    ipTracker.set(ip, { count: 0, timestamps: [], ports: new Set() })
  }

  const tracker = ipTracker.get(ip)
  tracker.ports.add(port)

  // Clear ports after time window
  if (!tracker.portClearTime || Date.now() - tracker.portClearTime > 10000) {
    tracker.portClearTime = Date.now()
  }

  return tracker.ports.size > THRESHOLDS.PORT_SCAN_THRESHOLD
}

/**
 * Detect unusual protocol combinations
 */
function isUnusualProtocol(packet) {
  // Flag rare protocols mixed with common ones
  const protocol = packet.protocol

  // ICMP from random IPs could be reconnaissance
  if (protocol === 'ICMP') {
    return true // Mark as slightly suspicious
  }

  return false
}

/**
 * Cleanup old tracker data periodically
 */
export function cleanupTrackers() {
  const now = Date.now()
  const maxAge = 5 * 60 * 1000 // 5 minutes

  for (const [ip, tracker] of ipTracker.entries()) {
    if (now - (tracker.lastAccess || now) > maxAge) {
      ipTracker.delete(ip)
    }
  }
}

// Cleanup every 5 minutes
setInterval(cleanupTrackers, 5 * 60 * 1000)

export default {
  classifyThreat,
  calculateThreatScore,
  cleanupTrackers
}
