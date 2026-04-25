import { spawn } from 'child_process'
import { logger } from '../utils/logger.js'

// tshark configuration - adjust interface and filters as needed
const TSHARK_INTERFACE = 'eth0' // On Windows: use device name or '\Device\NPF_...'
const PACKET_FILTER = '' // Empty = capture all; or use: 'tcp.port == 443'
const PACKET_LIMIT = 50000 // Ringbuffer limit

let packetStream = null
let isCapturing = false
let packetBuffer = []
const BUFFER_SIZE = 100 // Batch packets before emitting

/**
 * Start packet capture
 * Returns packets via callback
 */
export async function startCapture(onPacketReceived) {
  if (isCapturing) {
    logger.warn('Packet capture already running')
    return
  }

  try {
    isCapturing = true
    logger.info(`Starting packet capture on interface: ${TSHARK_INTERFACE}`)

    // tshark command: capture packets and output as JSON
    const args = [
      '-i', TSHARK_INTERFACE,
      '-c', PACKET_LIMIT.toString(), // Stop after N packets
      '-l', // Flush output after each line
      '-j', // Include JSON
      '-J', 'http dns tcp udp icmp', // Filter layers
      '-T', 'json', // Output format
      ...(PACKET_FILTER ? ['-f', PACKET_FILTER] : [])
    ]

    packetStream = spawn('tshark', args)

    let buffer = ''

    packetStream.stdout.on('data', (data) => {
      buffer += data.toString()

      // Try to parse complete JSON objects
      const lines = buffer.split('\n')
      buffer = lines[lines.length - 1] // Keep incomplete line

      for (let i = 0; i < lines.length - 1; i++) {
        try {
          const packet = JSON.parse(lines[i])
          if (packet && Array.isArray(packet)) {
            // packet is array of packet objects
            packet.forEach(p => addToBuffer(p, onPacketReceived))
          } else if (packet) {
            addToBuffer(packet, onPacketReceived)
          }
        } catch (e) {
          // Skip malformed lines
        }
      }
    })

    packetStream.stderr.on('data', (data) => {
      logger.warn(`tshark: ${data.toString()}`)
    })

    packetStream.on('close', (code) => {
      isCapturing = false
      logger.info(`Packet capture stopped (exit code: ${code})`)
    })

    packetStream.on('error', (err) => {
      isCapturing = false
      logger.error('Packet capture error:', err.message)
      // Don't throw - just log. Packet capture is optional for dev.
    })
  } catch (error) {
    isCapturing = false
    logger.error('Failed to start packet capture:', error.message)
    // Don't throw - packet capture is optional for development
  }
}

function addToBuffer(packet, callback) {
  packetBuffer.push(packet)

  if (packetBuffer.length >= BUFFER_SIZE) {
    const batch = packetBuffer.splice(0, BUFFER_SIZE)
    callback(batch)
  }
}

export function flushBuffer(callback) {
  if (packetBuffer.length > 0) {
    const batch = [...packetBuffer]
    packetBuffer = []
    callback(batch)
  }
}

export function stopCapture() {
  if (packetStream) {
    isCapturing = false
    packetStream.kill()
    packetStream = null
    logger.info('Packet capture stopped')
  }
}

export function isCapturingPackets() {
  return isCapturing
}

export default {
  startCapture,
  stopCapture,
  flushBuffer,
  isCapturingPackets
}
