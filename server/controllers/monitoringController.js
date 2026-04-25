import * as packetStorage from '../services/packetStorage.js'
import * as alertService from '../services/alertService.js'
import { logger } from '../utils/logger.js'

/**
 * GET /api/stats
 * Dashboard statistics
 */
export async function getStats(req, res) {
  try {
    const [packetStats, alertStats] = await Promise.all([
      packetStorage.getPacketStats(),
      alertService.getAlertStats()
    ])

    res.json({
      packets: packetStats,
      alerts: alertStats,
      timestamp: new Date().toISOString()
    })
  } catch (error) {
    logger.error('Get stats error:', error)
    res.status(500).json({ error: error.message })
  }
}

/**
 * GET /api/packets
 * Get recent packets with optional filtering
 */
export async function getPackets(req, res) {
  try {
    const { status, ip, limit = 100 } = req.query

    let packets

    if (ip) {
      packets = await packetStorage.getPacketsFromIP(ip, parseInt(limit))
    } else if (status) {
      packets = await packetStorage.getPacketsByStatus(status, parseInt(limit))
    } else {
      packets = await packetStorage.getRecentPackets(parseInt(limit))
    }

    res.json(packets)
  } catch (error) {
    logger.error('Get packets error:', error)
    res.status(500).json({ error: error.message })
  }
}

/**
 * GET /api/alerts
 * Get recent alerts with optional filtering
 */
export async function getAlerts(req, res) {
  try {
    const { severity, ip, limit = 100 } = req.query

    let alerts

    if (ip) {
      alerts = await alertService.getAlertsFromIP(ip, parseInt(limit))
    } else if (severity) {
      alerts = await alertService.getAlertsBySeverity(severity, parseInt(limit))
    } else {
      alerts = await alertService.getRecentAlerts(parseInt(limit))
    }

    res.json(alerts)
  } catch (error) {
    logger.error('Get alerts error:', error)
    res.status(500).json({ error: error.message })
  }
}

/**
 * GET /api/capture/status
 * Check capture status
 */
export async function getCaptureStatus(req, res) {
  try {
    // Import here to avoid circular dependency
    const packetCapture = await import('../services/packetCapture.js')

    res.json({
      status: packetCapture.isCapturingPackets() ? 'capturing' : 'stopped',
      connectedClients: 0 // Will be set by middleware
    })
  } catch (error) {
    logger.error('Get capture status error:', error)
    res.status(500).json({ error: error.message })
  }
}

export default {
  getStats,
  getPackets,
  getAlerts,
  getCaptureStatus
}
