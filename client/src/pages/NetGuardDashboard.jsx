import { useMemo } from 'react'
import { useAuth } from '../context/AuthContext'
import { getNetGuardDemoData } from '../lib/netguardDemo'

export default function NetGuardDashboard() {
  const { user } = useAuth()
  const demo = useMemo(() => getNetGuardDemoData(user), [user])
  const chartMax = Math.max(1, ...demo.analytics.series.map((d) => d.value))

  return (
    <div>
      <h1 className="ng-title">System Metrics</h1>

      <div className="ng-metrics">
        {demo.metrics.map((m) => (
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

      <div className="ng-grid-2">
        <section className="ng-card" aria-label="Traffic overview">
          <div className="ng-card-header">
            <div>
              <h2 className="ng-card-title">Traffic Overview</h2>
              <p className="ng-card-sub">Last 2 hours • demo telemetry (Mbps)</p>
            </div>
            <span className="ng-badge blue">
              <i className="bi bi-broadcast"></i> Live
            </span>
          </div>

          <div className="ng-spark" role="img" aria-label="Traffic chart">
            {demo.analytics.series.map((pt) => (
              <div
                key={pt.label}
                className="ng-spark-bar"
                title={`${pt.label} • ${pt.value} Mbps`}
                style={{ height: `${Math.round((pt.value / chartMax) * 100)}%` }}
              />
            ))}
          </div>

          <div className="ng-spark-labels" aria-hidden="true">
            <span>{demo.analytics.series[0]?.label}</span>
            <span>{demo.analytics.series[Math.floor(demo.analytics.series.length / 2)]?.label}</span>
            <span>{demo.analytics.series[demo.analytics.series.length - 1]?.label}</span>
          </div>
        </section>

        <section className="ng-card" aria-label="Top talkers">
          <div className="ng-card-header">
            <div>
              <h2 className="ng-card-title">Top Talkers</h2>
              <p className="ng-card-sub">Highest outbound volume</p>
            </div>
            <span className="ng-badge gray">
              <i className="bi bi-arrow-up-right"></i> Trending
            </span>
          </div>

          <div className="ng-list">
            {demo.analytics.topTalkers.map((t) => (
              <div className="ng-list-item" key={t.id}>
                <div className="ng-list-main">
                  <span className="ng-row-icon ng-row-blue">
                    <i className="bi bi-pc-display"></i>
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div className="ng-list-title">{t.host}</div>
                    <div className="ng-list-sub">{t.volume} outbound</div>
                  </div>
                </div>
                <div className="ng-list-right" style={{ width: 120 }}>
                  <div className="ng-progress" aria-label={`Traffic share ${t.pct}%`}>
                    <div style={{ width: `${t.pct}%` }} />
                  </div>
                  <div className="ng-list-meta">{t.pct}%</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="ng-grid-2 equal">
        <section className="ng-card" aria-label="Sensor health">
          <div className="ng-card-header">
            <div>
              <h2 className="ng-card-title">Sensor Health</h2>
              <p className="ng-card-sub">Interfaces monitored: {demo.sensors.length}</p>
            </div>
            <span className="ng-badge green">
              <i className="bi bi-shield-check"></i> Protected
            </span>
          </div>

          <div className="ng-list">
            {demo.sensors.slice(0, 5).map((s) => {
              const badgeTone = s.status === 'online' ? 'green' : s.status === 'degraded' ? 'yellow' : 'red'
              return (
                <div className="ng-list-item" key={s.id}>
                  <div className="ng-list-main">
                    <span className={`ng-row-icon ${s.status === 'offline' ? 'ng-row-red' : 'ng-row-blue'}`}>
                      <i className={`bi ${s.status === 'offline' ? 'bi-plug' : 'bi-broadcast-pin'}`}></i>
                    </span>
                    <div style={{ minWidth: 0 }}>
                      <div className="ng-list-title">{s.name}</div>
                      <div className="ng-list-sub">
                        Throughput: {s.throughputMbps} Mbps • Loss: {s.packetLossPct}%
                      </div>
                    </div>
                  </div>
                  <span className={`ng-badge ${badgeTone}`}>{s.status}</span>
                </div>
              )
            })}
          </div>
        </section>

        <section className="ng-card" aria-label="Recent activity">
          <div className="ng-card-header">
            <div>
              <h2 className="ng-card-title">Activity & Notifications</h2>
              <p className="ng-card-sub">Automated actions, detections, and system messages</p>
            </div>
            <span className="ng-badge blue">
              <i className="bi bi-clock-history"></i> Updated
            </span>
          </div>

          <div className="ng-list">
            {demo.activities.map((a) => (
              <div className="ng-list-item" key={a.id}>
                <div className="ng-list-main">
                  <span
                    className={`ng-row-icon ${
                      a.level === 'warning' ? 'ng-row-yellow' : a.level === 'success' ? 'ng-row-gray' : 'ng-row-blue'
                    }`}
                  >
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

          <div className="ng-divider" />

          <div className="ng-list">
            {demo.notifications.map((n) => (
              <div className="ng-list-item" key={n.id}>
                <div className="ng-list-main">
                  <span className={`ng-row-icon ${n.level === 'critical' ? 'ng-row-red' : n.level === 'warning' ? 'ng-row-yellow' : 'ng-row-blue'}`}>
                    <i className={`bi ${n.icon}`}></i>
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div className="ng-list-title">{n.message}</div>
                    <div className="ng-list-sub">Notification • {new Date(n.at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</div>
                  </div>
                </div>
                <span className={`ng-badge ${n.level === 'critical' ? 'red' : n.level === 'warning' ? 'yellow' : 'blue'}`}>{n.level}</span>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="ng-section-row">
        <h2 className="ng-section-title">Network Traffic</h2>
        <div className="ng-view-actions" aria-label="Table view">
          <button className="ng-icon-btn" type="button" aria-label="Table view">
            <i className="bi bi-grid"></i>
          </button>
          <button className="ng-icon-btn" type="button" aria-label="List view">
            <i className="bi bi-list"></i>
          </button>
        </div>
      </div>

      <table className="ng-table">
        <thead>
          <tr>
            <th>Time</th>
            <th>Source IP ↑</th>
            <th>Destination IP</th>
            <th>Protocol</th>
            <th>Packet Size</th>
            <th>Risk</th>
          </tr>
        </thead>
        <tbody>
          {demo.traffic.map((row) => (
            <tr key={`${row.ts}-${row.src}-${row.dst}-${row.proto}`}>
              <td className="ng-table-muted">{row.time}</td>
              <td>
                <div className="ng-src-cell">
                  <span className={`ng-row-icon ${row.tone}`}>
                    <i className={`bi ${row.icon}`}></i>
                  </span>
                  <span>{row.src}</span>
                </div>
              </td>
              <td className="ng-table-muted">{row.dst}</td>
              <td className="ng-table-muted">{row.proto}</td>
              <td className="ng-table-muted">{row.size}</td>
              <td>
                <span
                  className={`ng-badge ${
                    row.risk === 'critical' ? 'red' : row.risk === 'high' ? 'yellow' : row.risk === 'medium' ? 'blue' : 'gray'
                  }`}
                >
                  {row.risk}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

