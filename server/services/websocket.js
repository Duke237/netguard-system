import { logger } from '../utils/logger.js'

let io = null
const connectedClients = new Set()

export function initSocket(socketIO) {
  io = socketIO

  io.on('connection', (socket) => {
    logger.info(`Client connected: ${socket.id}`)
    connectedClients.add(socket.id)

    socket.on('disconnect', () => {
      logger.info(`Client disconnected: ${socket.id}`)
      connectedClients.delete(socket.id)
    })

    socket.on('subscribe_packets', () => {
      socket.join('packets')
      logger.info(`Client subscribed to packets: ${socket.id}`)
    })

    socket.on('subscribe_alerts', () => {
      socket.join('alerts')
      logger.info(`Client subscribed to alerts: ${socket.id}`)
    })

    socket.on('unsubscribe_packets', () => {
      socket.leave('packets')
    })

    socket.on('unsubscribe_alerts', () => {
      socket.leave('alerts')
    })
  })
}

/**
 * Broadcast packets to connected clients
 */
export function broadcastPackets(packets) {
  if (!io) return

  io.to('packets').emit('new_packets', {
    packets: packets,
    timestamp: new Date().toISOString(),
    count: packets.length
  })
}

/**
 * Broadcast single alert
 */
export function broadcastAlert(alert) {
  if (!io) return

  io.to('alerts').emit('new_alert', {
    alert: alert,
    timestamp: new Date().toISOString()
  })
}

/**
 * Broadcast dashboard stats update
 */
export function broadcastStats(stats) {
  if (!io) return

  io.emit('stats_update', {
    stats: stats,
    timestamp: new Date().toISOString()
  })
}

/**
 * Get connected client count
 */
export function getConnectedClientCount() {
  return connectedClients.size
}

export default {
  initSocket,
  broadcastPackets,
  broadcastAlert,
  broadcastStats,
  getConnectedClientCount
}
