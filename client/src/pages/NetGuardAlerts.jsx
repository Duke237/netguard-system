import { useMemo } from 'react'
import { useAuth } from '../context/AuthContext'
import { getNetGuardDemoData } from '../lib/netguardDemo'

export default function NetGuardAlerts() {
  const { user } = useAuth()
  const demo = useMemo(() => getNetGuardDemoData(user), [user])

  const critical = demo.alerts.filter((a) => a.severity === 'critical').length
  const high = demo.alerts.filter((a) => a.severity === 'high').length
  const active = demo.alerts.filter((a) => a.status === 'active' || a.status === 'investigating').length

  const tiles = [
    { label: 'Active\nAlerts', value: active.toLocaleString(), icon: 'bi-bell', tone: 'ng-icon-red' },
    { label: 'Critical', value: critical.toLocaleString(), icon: 'bi-exclamation-octagon', tone: 'ng-icon-red' },
    { label: 'High\nPriority', value: high.toLocaleString(), icon: 'bi-exclamation-triangle', tone: 'ng-icon-blue' },
    { label: 'Threats\nBlocked', value: demo.summary.blockedThreats.toLocaleString(), icon: 'bi-shield-check', tone: 'ng-icon-green' }
  ]

  const severityTone = (sev) => {
    if (sev === 'critical') return 'red'
    if (sev === 'high') return 'yellow'
    if (sev === 'medium') return 'blue'
    return 'gray'
  }

  const statusTone = (status) => {
    if (status === 'active') return 'red'
    if (status === 'investigating') return 'yellow'
    return 'green'
  }

  return (
    <div>
      <h1 className="ng-title" style={{ marginBottom: 8 }}>
        Alerts
      </h1>
      <p className="ng-page-sub">Threat detections and response workflow (demo mode)</p>

      <div className="ng-metrics">
        {tiles.map((m) => (
          <div className="ng-metric-card" key={m.label}>
            <div className={`ng-metric-icon ${m.tone}`}>
              <i className={`bi ${m.icon}`}></i>
            </div>
            <div className="ng-metric-label">
              {m.label.split('\n').map((line, idx) => (
                <div key={idx}>{line}</div>
              ))}
            </div>
            <div className="ng-metric-value">{m.value}</div>
          </div>
        ))}
      </div>

      <div className="ng-grid-2 equal">
        <section className="ng-card" aria-label="Alert queue">
          <div className="ng-card-header">
            <div>
              <h2 className="ng-card-title">Alert Queue</h2>
              <p className="ng-card-sub">Active, investigating, and contained</p>
            </div>
            <span className="ng-badge red">
              <i className="bi bi-shield-exclamation"></i> {active} open
            </span>
          </div>

          <table className="ng-table ng-table-compact">
            <thead>
              <tr>
                <th>Severity</th>
                <th>Alert</th>
                <th>Source</th>
                <th>Destination</th>
                <th>Confidence</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {demo.alerts.map((a) => (
                <tr key={a.id}>
                  <td>
                    <span className={`ng-badge ${severityTone(a.severity)}`}>{a.severity}</span>
                  </td>
                  <td>
                    <div className="ng-list-title">{a.title}</div>
                    <div className="ng-list-sub">{new Date(a.at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                  </td>
                  <td className="ng-table-muted">{a.src}</td>
                  <td className="ng-table-muted">{a.dst}</td>
                  <td className="ng-table-muted">{Math.round(a.confidence * 100)}%</td>
                  <td>
                    <span className={`ng-badge ${statusTone(a.status)}`}>{a.status}</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="ng-card" aria-label="Notifications">
          <div className="ng-card-header">
            <div>
              <h2 className="ng-card-title">Notifications</h2>
              <p className="ng-card-sub">System messages tied to detection & response</p>
            </div>
            <span className="ng-badge blue">
              <i className="bi bi-info-circle"></i> Live feed
            </span>
          </div>

          <div className="ng-list">
            {demo.notifications.map((n) => (
              <div className="ng-list-item" key={n.id}>
                <div className="ng-list-main">
                  <span className={`ng-row-icon ${n.level === 'critical' ? 'ng-row-red' : n.level === 'warning' ? 'ng-row-yellow' : 'ng-row-blue'}`}>
                    <i className={`bi ${n.icon}`}></i>
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div className="ng-list-title">{n.message}</div>
                    <div className="ng-list-sub">{new Date(n.at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                  </div>
                </div>
                <span className={`ng-badge ${n.level === 'critical' ? 'red' : n.level === 'warning' ? 'yellow' : 'blue'}`}>{n.level}</span>
              </div>
            ))}
          </div>

          <div className="ng-divider" />

          <div className="ng-list">
            {demo.activities.slice(0, 2).map((a) => (
              <div className="ng-list-item" key={a.id}>
                <div className="ng-list-main">
                  <span className={`ng-row-icon ${a.level === 'warning' ? 'ng-row-yellow' : a.level === 'success' ? 'ng-row-gray' : 'ng-row-blue'}`}>
                    <i className={`bi ${a.icon}`}></i>
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div className="ng-list-title">{a.title}</div>
                    <div className="ng-list-sub">{a.detail}</div>
                  </div>
                </div>
                <div className="ng-list-meta">{new Date(a.at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}

