import { useMemo } from 'react'
import { useAuth } from '../context/AuthContext'
import { getNetGuardDemoData } from '../lib/netguardDemo'

export default function NetGuardMonitoring() {
  const { user } = useAuth()
  const demo = useMemo(() => getNetGuardDemoData(user), [user])

  const sensorsOnline = demo.sensors.filter((s) => s.status !== 'offline').length
  const sensorsDegraded = demo.sensors.filter((s) => s.status === 'degraded').length
  const sensorsOffline = demo.sensors.filter((s) => s.status === 'offline').length
  const totalThroughput = demo.sensors.reduce((acc, s) => acc + (s.throughputMbps || 0), 0)
  const worstLoss = Math.max(0, ...demo.sensors.map((s) => s.packetLossPct || 0))

  const tiles = [
    { label: 'Sensors\nOnline', value: `${sensorsOnline}/${demo.sensors.length}`, icon: 'bi-broadcast-pin', tone: 'ng-icon-green' },
    { label: 'Total\nThroughput', value: `${totalThroughput} Mbps`, icon: 'bi-speedometer2', tone: 'ng-icon-blue' },
    { label: 'Degraded\nLinks', value: sensorsDegraded.toLocaleString(), icon: 'bi-exclamation-triangle', tone: 'ng-icon-red' },
    { label: 'Worst\nPacket Loss', value: `${worstLoss}%`, icon: 'bi-activity', tone: 'ng-icon-blue' }
  ]

  const statusTone = (status) => {
    if (status === 'online') return 'green'
    if (status === 'degraded') return 'yellow'
    return 'red'
  }

  return (
    <div>
      <h1 className="ng-title" style={{ marginBottom: 8 }}>
        Live Monitoring
      </h1>
      <p className="ng-page-sub">Real-time capture and sensor health (demo mode)</p>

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
        <section className="ng-card" aria-label="Sensors">
          <div className="ng-card-header">
            <div>
              <h2 className="ng-card-title">Sensors</h2>
              <p className="ng-card-sub">Interface status and telemetry</p>
            </div>
            <span className={`ng-badge ${sensorsOffline > 0 ? 'red' : 'green'}`}>
              <i className={`bi ${sensorsOffline > 0 ? 'bi-plug' : 'bi-check2-circle'}`}></i> {sensorsOffline > 0 ? `${sensorsOffline} offline` : 'All online'}
            </span>
          </div>

          <table className="ng-table ng-table-compact">
            <thead>
              <tr>
                <th>Sensor</th>
                <th>Status</th>
                <th>Throughput</th>
                <th>Loss</th>
                <th>Last Seen</th>
              </tr>
            </thead>
            <tbody>
              {demo.sensors.map((s) => (
                <tr key={s.id}>
                  <td>
                    <div className="ng-src-cell">
                      <span className={`ng-row-icon ${s.status === 'offline' ? 'ng-row-red' : 'ng-row-blue'}`}>
                        <i className={`bi ${s.status === 'offline' ? 'bi-plug' : 'bi-broadcast-pin'}`}></i>
                      </span>
                      <span>{s.name}</span>
                    </div>
                  </td>
                  <td>
                    <span className={`ng-badge ${statusTone(s.status)}`}>{s.status}</span>
                  </td>
                  <td className="ng-table-muted">{s.throughputMbps} Mbps</td>
                  <td className="ng-table-muted">{s.packetLossPct}%</td>
                  <td className="ng-table-muted">
                    {new Date(s.lastSeenAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>

        <section className="ng-card" aria-label="Recent packets">
          <div className="ng-card-header">
            <div>
              <h2 className="ng-card-title">Recent Packets</h2>
              <p className="ng-card-sub">Latest observed flows</p>
            </div>
            <span className="ng-badge blue">
              <i className="bi bi-ethernet"></i> Capturing
            </span>
          </div>

          <table className="ng-table ng-table-compact">
            <thead>
              <tr>
                <th>Time</th>
                <th>Source</th>
                <th>Destination</th>
                <th>Proto</th>
                <th>Size</th>
                <th>Risk</th>
              </tr>
            </thead>
            <tbody>
              {demo.traffic.slice(0, 8).map((p) => (
                <tr key={`${p.ts}-${p.src}-${p.dst}-${p.proto}`}>
                  <td className="ng-table-muted">{p.time}</td>
                  <td>
                    <div className="ng-src-cell">
                      <span className={`ng-row-icon ${p.tone}`}>
                        <i className={`bi ${p.icon}`}></i>
                      </span>
                      <span>{p.src}</span>
                    </div>
                  </td>
                  <td className="ng-table-muted">{p.dst}</td>
                  <td className="ng-table-muted">{p.proto}</td>
                  <td className="ng-table-muted">{p.size}</td>
                  <td>
                    <span
                      className={`ng-badge ${
                        p.risk === 'critical' ? 'red' : p.risk === 'high' ? 'yellow' : p.risk === 'medium' ? 'blue' : 'gray'
                      }`}
                    >
                      {p.risk}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  )
}

