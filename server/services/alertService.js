import { logger } from '../utils/logger.js'

// In-memory alerts store (no external DB)
const MAX_ALERTS = 2000
const alerts = []

function nowIso() {
  return new Date().toISOString()
}

function newId() {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`
}

function seedAlerts() {
  if (alerts.length > 0) return
  const seed = [
    {
      id: newId(),
      type: 'threat_detected',
      severity: 'high',
      source_ip: '192.168.1.100',
      description: 'Suspicious outbound traffic detected.',
      timestamp: nowIso()
    },
    {
      id: newId(),
      type: 'anomaly',
      severity: 'medium',
      source_ip: '10.0.0.5',
      description: 'Unusual UDP spike.',
      timestamp: nowIso()
    }
  ]
  seed.forEach((a) => alerts.unshift(a))
}

export async function createAlert(alert) {
  seedAlerts()
  const created = {
    id: newId(),
    type: alert?.type || 'threat_detected',
    severity: alert?.severity || 'medium',
    source_ip: alert?.source_ip || '0.0.0.0',
    description: alert?.description || '',
    timestamp: nowIso()
  }

  alerts.unshift(created)
  if (alerts.length > MAX_ALERTS) alerts.length = MAX_ALERTS
  logger.info(`Alert created (in-memory): ${created.severity} - ${created.type} from ${created.source_ip}`)
  return created
}

export async function getRecentAlerts(limit = 100) {
  seedAlerts()
  return alerts.slice(0, Math.max(0, Number(limit) || 0))
}

export async function getAlertsBySeverity(severity, limit = 100) {
  seedAlerts()
  return alerts
    .filter((a) => a.severity === severity)
    .slice(0, Math.max(0, Number(limit) || 0))
}

export async function getAlertsFromIP(ip, limit = 100) {
  seedAlerts()
  return alerts
    .filter((a) => a.source_ip === ip)
    .slice(0, Math.max(0, Number(limit) || 0))
}

export async function getAlertStats() {
  seedAlerts()
  const total = alerts.length
  const low = alerts.filter((a) => a.severity === 'low').length
  const medium = alerts.filter((a) => a.severity === 'medium').length
  const high = alerts.filter((a) => a.severity === 'high').length
  return { total, low, medium, high }
}

export default {
  createAlert,
  getRecentAlerts,
  getAlertsBySeverity,
  getAlertsFromIP,
  getAlertStats
}

