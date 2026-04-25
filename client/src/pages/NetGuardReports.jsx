import { useMemo } from 'react'
import { useAuth } from '../context/AuthContext'
import { getNetGuardDemoData } from '../lib/netguardDemo'

export default function NetGuardReports() {
  const { user } = useAuth()
  const demo = useMemo(() => getNetGuardDemoData(user), [user])

  const ready = demo.reports.filter((r) => r.status === 'ready').length
  const generating = demo.reports.filter((r) => r.status === 'generating').length
  const lastReady = demo.reports.find((r) => r.status === 'ready')

  const tiles = [
    { label: 'Reports\nReady', value: ready.toLocaleString(), icon: 'bi-file-earmark-check', tone: 'ng-icon-green' },
    { label: 'Generating', value: generating.toLocaleString(), icon: 'bi-hourglass-split', tone: 'ng-icon-blue' },
    { label: 'Retention', value: '30 days', icon: 'bi-calendar2-week', tone: 'ng-icon-blue' },
    { label: 'Export\nStatus', value: 'Operational', icon: 'bi-cloud-arrow-down', tone: 'ng-icon-green' }
  ]

  const statusTone = (status) => (status === 'ready' ? 'green' : status === 'generating' ? 'yellow' : 'gray')

  return (
    <div>
      <h1 className="ng-title" style={{ marginBottom: 8 }}>
        Reports
      </h1>
      <p className="ng-page-sub">Automated exports and forensic summaries (demo mode)</p>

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
        <section className="ng-card" aria-label="Recent reports">
          <div className="ng-card-header">
            <div>
              <h2 className="ng-card-title">Recent Reports</h2>
              <p className="ng-card-sub">Latest generated artifacts</p>
            </div>
            <span className="ng-badge blue">
              <i className="bi bi-file-earmark-text"></i> {ready} ready
            </span>
          </div>

          <table className="ng-table ng-table-compact">
            <thead>
              <tr>
                <th>Name</th>
                <th>Type</th>
                <th>Range</th>
                <th>Status</th>
                <th>Size</th>
              </tr>
            </thead>
            <tbody>
              {demo.reports.map((r) => (
                <tr key={r.id}>
                  <td>
                    <div className="ng-list-title">{r.name}</div>
                    <div className="ng-list-sub">{new Date(r.at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                  </td>
                  <td className="ng-table-muted">{r.type}</td>
                  <td className="ng-table-muted">{r.range}</td>
                  <td>
                    <span className={`ng-badge ${statusTone(r.status)}`}>{r.status}</span>
                  </td>
                  <td className="ng-table-muted">{r.size}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="ng-card" aria-label="Report status">
          <div className="ng-card-header">
            <div>
              <h2 className="ng-card-title">Reporting Pipeline</h2>
              <p className="ng-card-sub">Generator health and export queue</p>
            </div>
            <span className={`ng-badge ${generating > 0 ? 'yellow' : 'green'}`}>
              <i className={`bi ${generating > 0 ? 'bi-hourglass-split' : 'bi-check2-circle'}`}></i> {generating > 0 ? 'Processing' : 'Idle'}
            </span>
          </div>

          <div className="ng-list">
            <div className="ng-list-item">
              <div className="ng-list-main">
                <span className="ng-row-icon ng-row-blue">
                  <i className="bi bi-database"></i>
                </span>
                <div>
                  <div className="ng-list-title">Storage & Index</div>
                  <div className="ng-list-sub">Rolling indexes ready • snapshot every 15 minutes</div>
                </div>
              </div>
              <span className="ng-badge green">healthy</span>
            </div>

            <div className="ng-list-item">
              <div className="ng-list-main">
                <span className="ng-row-icon ng-row-gray">
                  <i className="bi bi-arrow-repeat"></i>
                </span>
                <div>
                  <div className="ng-list-title">Last Completed</div>
                  <div className="ng-list-sub">{lastReady ? `${lastReady.name} • ${lastReady.size}` : '—'}</div>
                </div>
              </div>
              <span className="ng-badge blue">synced</span>
            </div>

            <div className="ng-list-item">
              <div className="ng-list-main">
                <span className="ng-row-icon ng-row-yellow">
                  <i className="bi bi-archive"></i>
                </span>
                <div>
                  <div className="ng-list-title">Exports</div>
                  <div className="ng-list-sub">PDF + JSON packages queued automatically</div>
                </div>
              </div>
              <span className="ng-badge gray">demo</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

