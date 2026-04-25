const DEMO_STORAGE_KEY = 'netguard_demo_v1'

function safeJsonParse(value, fallback) {
  try {
    if (value == null) return fallback
    return JSON.parse(value)
  } catch {
    return fallback
  }
}

function hashSeed(input) {
  const str = String(input || '')
  let h = 2166136261
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

function createRng(seedInput) {
  let seed = hashSeed(seedInput)
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0
    return seed / 4294967296
  }
}

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n))
}

function randInt(rng, min, max) {
  return Math.floor(rng() * (max - min + 1)) + min
}

function pick(rng, items) {
  return items[Math.floor(rng() * items.length)]
}

function pad2(n) {
  return String(n).padStart(2, '0')
}

function formatTimeHHMM(date) {
  const d = new Date(date)
  return `${pad2(d.getHours())}:${pad2(d.getMinutes())}`
}

function minutesAgo(base, minutes) {
  return new Date(new Date(base).getTime() - minutes * 60 * 1000)
}

function buildDemoData(user, now) {
  const seed = user?.id || user?.email || 'netguard-demo'
  const rng = createRng(seed)

  const packetsCaptured = randInt(rng, 12450, 68540)
  const activeConnections = randInt(rng, 220, 980)
  const suspiciousActivities = randInt(rng, 6, 34)
  const activeAlerts = randInt(rng, 2, 9)
  const blockedThreats = randInt(rng, 120, 980)
  const monitoredHosts = randInt(rng, 48, 260)
  const sensorsOnline = randInt(rng, 5, 12)
  const sensorsOffline = clamp(randInt(rng, 0, 2), 0, Math.max(0, sensorsOnline - 1))

  const metrics = [
    { label: 'Total Packets\nCaptured', value: packetsCaptured.toLocaleString(), icon: 'bi-activity', tone: 'ng-icon-blue' },
    { label: 'Active\nConnections', value: activeConnections.toLocaleString(), icon: 'bi-diagram-3', tone: 'ng-icon-red' },
    { label: 'Suspicious\nEvents', value: suspiciousActivities.toLocaleString(), icon: 'bi-exclamation-triangle', tone: 'ng-icon-blue' },
    { label: 'Active Alerts', value: activeAlerts.toLocaleString(), icon: 'bi-bell', tone: 'ng-icon-green' }
  ]

  const protoOptions = ['TCP', 'UDP', 'ICMP', 'TLS', 'DNS', 'HTTP']
  const rowToneByRisk = {
    low: 'ng-row-gray',
    medium: 'ng-row-blue',
    high: 'ng-row-yellow',
    critical: 'ng-row-red'
  }

  const iconByProto = {
    TCP: 'bi-ethernet',
    UDP: 'bi-wifi',
    ICMP: 'bi-arrow-repeat',
    TLS: 'bi-lock',
    DNS: 'bi-globe2',
    HTTP: 'bi-cloud-arrow-down'
  }

  const riskOptions = ['low', 'low', 'medium', 'medium', 'high', 'critical']

  const traffic = Array.from({ length: 10 }).map((_, idx) => {
    const proto = pick(rng, protoOptions)
    const risk = pick(rng, riskOptions)
    const sizeKb = randInt(rng, 1, 9200) / 10
    const src = `192.168.${randInt(rng, 0, 2)}.${randInt(rng, 2, 254)}`
    const dst = pick(rng, ['8.8.8.8', '1.1.1.1', '45.33.22.11', '104.26.10.78', '172.67.3.2', '52.94.236.248'])
    const minutes = idx * randInt(rng, 1, 6) + randInt(rng, 0, 2)
    const ts = minutesAgo(now, minutes)

    return {
      ts: ts.toISOString(),
      time: formatTimeHHMM(ts),
      src,
      dst,
      proto,
      size: sizeKb > 1024 ? `${(sizeKb / 1024).toFixed(1)} MB` : `${Math.round(sizeKb)} KB`,
      risk,
      icon: iconByProto[proto] || 'bi-file-earmark',
      tone: rowToneByRisk[risk] || 'ng-row-blue'
    }
  })

  const sensors = Array.from({ length: sensorsOnline + sensorsOffline }).map((_, idx) => {
    const offline = idx < sensorsOffline
    const locations = ['Core Switch', 'DMZ Gateway', 'Branch Router', 'VPN Concentrator', 'WiFi Controller', 'Database VLAN', 'Edge Firewall']
    const name = `${pick(rng, locations)} • Sensor-${idx + 1}`
    const throughput = offline ? 0 : randInt(rng, 18, 420)
    const loss = offline ? randInt(rng, 9, 22) : randInt(rng, 0, 3)
    const status = offline ? 'offline' : loss >= 2 ? 'degraded' : 'online'
    const lastSeen = offline ? minutesAgo(now, randInt(rng, 12, 70)) : minutesAgo(now, randInt(rng, 0, 4))
    return {
      id: `sensor-${idx + 1}`,
      name,
      status,
      throughputMbps: throughput,
      packetLossPct: loss,
      lastSeenAt: lastSeen.toISOString()
    }
  })

  const activities = [
    {
      id: 'act-1',
      level: 'info',
      icon: 'bi-shield-check',
      title: 'Threat definitions updated',
      detail: 'Applied incremental signatures from feed "NG-Intel".',
      at: minutesAgo(now, 9).toISOString()
    },
    {
      id: 'act-2',
      level: 'warning',
      icon: 'bi-exclamation-triangle',
      title: 'Anomalous DNS burst detected',
      detail: 'Host 192.168.1.100 generated 412 queries in 60s.',
      at: minutesAgo(now, 18).toISOString()
    },
    {
      id: 'act-3',
      level: 'success',
      icon: 'bi-check2-circle',
      title: 'Auto-mitigation applied',
      detail: 'Rate-limited outbound traffic for 192.168.0.42 (10 min).',
      at: minutesAgo(now, 26).toISOString()
    },
    {
      id: 'act-4',
      level: 'info',
      icon: 'bi-activity',
      title: 'Capture session running',
      detail: 'Packet capture active on 7 interfaces.',
      at: minutesAgo(now, 41).toISOString()
    }
  ]

  const notifications = [
    {
      id: 'note-1',
      level: 'critical',
      icon: 'bi-bell-fill',
      message: 'New high-confidence alert: Possible credential stuffing against VPN portal.',
      at: minutesAgo(now, 7).toISOString()
    },
    {
      id: 'note-2',
      level: 'warning',
      icon: 'bi-exclamation-circle',
      message: 'Sensor-2 reported intermittent packet loss (2.4%).',
      at: minutesAgo(now, 22).toISOString()
    },
    {
      id: 'note-3',
      level: 'info',
      icon: 'bi-info-circle',
      message: 'Scheduled report generated: Weekly network posture summary.',
      at: minutesAgo(now, 55).toISOString()
    }
  ]

  const alerts = [
    {
      id: 'al-1',
      severity: 'critical',
      title: 'Brute force attempt (VPN)',
      src: '45.33.22.11',
      dst: '10.0.0.5',
      confidence: 0.92,
      status: 'active',
      at: minutesAgo(now, 6).toISOString()
    },
    {
      id: 'al-2',
      severity: 'high',
      title: 'Suspicious outbound TLS to rare ASN',
      src: '192.168.1.100',
      dst: '104.26.10.78',
      confidence: 0.81,
      status: 'investigating',
      at: minutesAgo(now, 19).toISOString()
    },
    {
      id: 'al-3',
      severity: 'medium',
      title: 'Port scan detected',
      src: '10.0.0.42',
      dst: '192.168.0.0/24',
      confidence: 0.67,
      status: 'contained',
      at: minutesAgo(now, 44).toISOString()
    }
  ]

  const reports = [
    {
      id: 'rep-1',
      name: 'Weekly Posture Summary',
      type: 'Summary',
      range: 'Last 7 days',
      status: 'ready',
      size: '2.4 MB',
      at: minutesAgo(now, 58).toISOString()
    },
    {
      id: 'rep-2',
      name: 'Top Talkers & Destinations',
      type: 'Analytics',
      range: 'Last 24 hours',
      status: 'ready',
      size: '1.1 MB',
      at: minutesAgo(now, 86).toISOString()
    },
    {
      id: 'rep-3',
      name: 'Incident Timeline (VPN)',
      type: 'Forensics',
      range: 'Today',
      status: 'generating',
      size: '—',
      at: minutesAgo(now, 4).toISOString()
    }
  ]

  const series = Array.from({ length: 12 }).map((_, i) => {
    const minutes = (11 - i) * 10
    const ts = minutesAgo(now, minutes)
    const baseline = 60 + i * randInt(rng, 1, 7)
    const spike = i === 9 ? randInt(rng, 40, 90) : randInt(rng, -10, 18)
    const value = clamp(baseline + spike, 25, 160)
    return { label: formatTimeHHMM(ts), value }
  })

  const topTalkers = Array.from({ length: 6 }).map((_, i) => {
    const host = `192.168.1.${randInt(rng, 10, 230)}`
    const mb = randInt(rng, 320, 4200) / 10
    const pct = clamp(Math.round((mb / 420) * 10), 2, 48)
    return { id: `talker-${i + 1}`, host, volume: `${mb.toFixed(1)} MB`, pct }
  })

  return {
    generatedAt: now.toISOString(),
    summary: {
      packetsCaptured,
      activeConnections,
      suspiciousActivities,
      activeAlerts,
      blockedThreats,
      monitoredHosts
    },
    metrics,
    traffic,
    sensors,
    activities,
    notifications,
    alerts,
    reports,
    analytics: {
      series,
      topTalkers
    }
  }
}

export function getNetGuardDemoData(user) {
  const userKey = String(user?.id || user?.email || 'netguard-demo')
  const now = new Date()

  try {
    const stored = safeJsonParse(localStorage.getItem(DEMO_STORAGE_KEY), null)
    if (stored?.userKey === userKey && stored?.data) {
      // Keep demo UI feeling active by bumping the "generatedAt" timestamp.
      return { ...stored.data, generatedAt: now.toISOString() }
    }
  } catch {
    // ignore read errors
  }

  const data = buildDemoData(user, now)
  try {
    localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify({ userKey, data }))
  } catch {
    // ignore write errors
  }
  return data
}

