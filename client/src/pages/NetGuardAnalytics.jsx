import { useMemo } from 'react'
import { useAuth } from '../context/AuthContext'
import { getNetGuardDemoData } from '../lib/netguardDemo'

function countBy(items, keyFn) {
  return items.reduce((acc, item) => {
    const key = keyFn(item)
    acc[key] = (acc[key] || 0) + 1
    return acc
  }, {})
}

export default function NetGuardAnalytics() {
  const { user } = useAuth()
  const demo = useMemo(() => getNetGuardDemoData(user), [user])
  const chartMax = Math.max(1, ...demo.analytics.series.map((d) => d.value))

  const riskCounts = countBy(demo.traffic, (t) => t.risk)
  const riskTotal = demo.traffic.length || 1

  const riskRows = [
    { key: 'critical', label: 'Critical', tone: 'red' },
    { key: 'high', label: 'High', tone: 'yellow' },
    { key: 'medium', label: 'Medium', tone: 'blue' },
    { key: 'low', label: 'Low', tone: 'gray' }
  ].map((r) => {
    const count = riskCounts[r.key] || 0
    const pct = Math.round((count / riskTotal) * 100)
    return { ...r, count, pct }
  })

  return (
    <div>
      <h1 className="ng-title" style={{ marginBottom: 8 }}>
        Analytics
      </h1>
      <p className="ng-page-sub">Trends, top talkers, and risk distribution (demo mode)</p>

      <div className="ng-grid-2">
        <section className="ng-card" aria-label="Traffic trend">
          <div className="ng-card-header">
            <div>
              <h2 className="ng-card-title">Traffic Trend</h2>
              <p className="ng-card-sub">Throughput over time (Mbps)</p>
            </div>
            <span className="ng-badge blue">
              <i className="bi bi-graph-up"></i> 2h window
            </span>
          </div>

          <div className="ng-spark" role="img" aria-label="Traffic trend chart">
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

        <section className="ng-card" aria-label="Risk distribution">
          <div className="ng-card-header">
            <div>
              <h2 className="ng-card-title">Risk Distribution</h2>
              <p className="ng-card-sub">Recent traffic classification</p>
            </div>
            <span className="ng-badge gray">
              <i className="bi bi-funnel"></i> {demo.traffic.length} samples
            </span>
          </div>

          <div className="ng-list">
            {riskRows.map((r) => (
              <div className="ng-list-item" key={r.key}>
                <div className="ng-list-main">
                  <span className={`ng-badge ${r.tone}`}>{r.label}</span>
                  <div className="ng-list-sub" style={{ marginTop: 2 }}>
                    {r.count} events
                  </div>
                </div>
                <div className="ng-list-right" style={{ width: 160 }}>
                  <div className="ng-progress" aria-label={`${r.label} ${r.pct}%`}>
                    <div style={{ width: `${r.pct}%` }} />
                  </div>
                  <div className="ng-list-meta">{r.pct}%</div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="ng-grid-2 equal">
        <section className="ng-card" aria-label="Top talkers">
          <div className="ng-card-header">
            <div>
              <h2 className="ng-card-title">Top Talkers</h2>
              <p className="ng-card-sub">Hosts with highest outbound volume</p>
            </div>
            <span className="ng-badge gray">
              <i className="bi bi-arrow-up-right"></i> Top 6
            </span>
          </div>

          <div className="ng-list">
            {demo.analytics.topTalkers.map((t) => (
              <div className="ng-list-item" key={t.id}>
                <div className="ng-list-main">
                  <span className="ng-row-icon ng-row-blue">
                    <i className="bi bi-hdd-network"></i>
                  </span>
                  <div style={{ minWidth: 0 }}>
                    <div className="ng-list-title">{t.host}</div>
                    <div className="ng-list-sub">{t.volume}</div>
                  </div>
                </div>
                <div className="ng-list-right" style={{ width: 120 }}>
                  <div className="ng-progress" aria-label={`Volume share ${t.pct}%`}>
                    <div style={{ width: `${t.pct}%` }} />
                  </div>
                  <div className="ng-list-meta">{t.pct}%</div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="ng-card" aria-label="Summary metrics">
          <div className="ng-card-header">
            <div>
              <h2 className="ng-card-title">Summary Metrics</h2>
              <p className="ng-card-sub">Operational highlights</p>
            </div>
            <span className="ng-badge green">
              <i className="bi bi-shield-check"></i> Secure
            </span>
          </div>

          <div className="ng-list">
            <div className="ng-list-item">
              <div className="ng-list-main">
                <span className="ng-row-icon ng-row-gray">
                  <i className="bi bi-pie-chart"></i>
                </span>
                <div>
                  <div className="ng-list-title">Monitored Hosts</div>
                  <div className="ng-list-sub">{demo.summary.monitoredHosts.toLocaleString()} active assets</div>
                </div>
              </div>
              <span className="ng-badge blue">tracked</span>
            </div>

            <div className="ng-list-item">
              <div className="ng-list-main">
                <span className="ng-row-icon ng-row-blue">
                  <i className="bi bi-activity"></i>
                </span>
                <div>
                  <div className="ng-list-title">Active Connections</div>
                  <div className="ng-list-sub">{demo.summary.activeConnections.toLocaleString()} live sessions</div>
                </div>
              </div>
              <span className="ng-badge gray">live</span>
            </div>

            <div className="ng-list-item">
              <div className="ng-list-main">
                <span className="ng-row-icon ng-row-yellow">
                  <i className="bi bi-exclamation-triangle"></i>
                </span>
                <div>
                  <div className="ng-list-title">Suspicious Events</div>
                  <div className="ng-list-sub">{demo.summary.suspiciousActivities.toLocaleString()} flagged signals</div>
                </div>
              </div>
              <span className="ng-badge yellow">review</span>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

