import { useMemo } from 'react'
import { useAuth } from '../context/AuthContext'
import { getNetGuardDemoData } from '../lib/netguardDemo'

export default function NetGuardSettings() {
  const { user } = useAuth()
  const demo = useMemo(() => getNetGuardDemoData(user), [user])

  const settings = {
    captureEnabled: true,
    autoUpdateIntel: true,
    retentionDays: 30,
    alertThreshold: 'Medium',
    quarantineMode: 'Auto (High/Critical)',
    interfaces: demo.sensors.length
  }

  return (
    <div>
      <h1 className="ng-title" style={{ marginBottom: 8 }}>
        Settings
      </h1>
      <p className="ng-page-sub">System configuration snapshot (demo mode)</p>

      <div className="ng-grid-2 equal">
        <section className="ng-card" aria-label="Capture settings">
          <div className="ng-card-header">
            <div>
              <h2 className="ng-card-title">Capture</h2>
              <p className="ng-card-sub">Packet capture and retention policy</p>
            </div>
            <span className={`ng-badge ${settings.captureEnabled ? 'green' : 'red'}`}>
              <i className={`bi ${settings.captureEnabled ? 'bi-broadcast' : 'bi-stop-circle'}`}></i> {settings.captureEnabled ? 'Enabled' : 'Disabled'}
            </span>
          </div>

          <div className="ng-list">
            <div className="ng-list-item">
              <div className="ng-list-main">
                <span className="ng-row-icon ng-row-blue">
                  <i className="bi bi-hdd-network"></i>
                </span>
                <div>
                  <div className="ng-list-title">Interfaces</div>
                  <div className="ng-list-sub">{settings.interfaces} active capture points</div>
                </div>
              </div>
              <span className="ng-badge blue">live</span>
            </div>

            <div className="ng-list-item">
              <div className="ng-list-main">
                <span className="ng-row-icon ng-row-gray">
                  <i className="bi bi-archive"></i>
                </span>
                <div>
                  <div className="ng-list-title">Retention</div>
                  <div className="ng-list-sub">Keep raw flows for {settings.retentionDays} days</div>
                </div>
              </div>
              <span className="ng-badge gray">policy</span>
            </div>

            <div className="ng-list-item">
              <div className="ng-list-main">
                <span className="ng-row-icon ng-row-yellow">
                  <i className="bi bi-clock-history"></i>
                </span>
                <div>
                  <div className="ng-list-title">Rotation</div>
                  <div className="ng-list-sub">Index rollover every 15 minutes</div>
                </div>
              </div>
              <span className="ng-badge yellow">scheduled</span>
            </div>
          </div>
        </section>

        <section className="ng-card" aria-label="Detection settings">
          <div className="ng-card-header">
            <div>
              <h2 className="ng-card-title">Detection</h2>
              <p className="ng-card-sub">Alert thresholds and response actions</p>
            </div>
            <span className="ng-badge blue">
              <i className="bi bi-sliders"></i> {settings.alertThreshold}
            </span>
          </div>

          <div className="ng-list">
            <div className="ng-list-item">
              <div className="ng-list-main">
                <span className="ng-row-icon ng-row-red">
                  <i className="bi bi-shield-exclamation"></i>
                </span>
                <div>
                  <div className="ng-list-title">Quarantine Mode</div>
                  <div className="ng-list-sub">{settings.quarantineMode}</div>
                </div>
              </div>
              <span className="ng-badge red">armed</span>
            </div>

            <div className="ng-list-item">
              <div className="ng-list-main">
                <span className="ng-row-icon ng-row-blue">
                  <i className="bi bi-arrow-repeat"></i>
                </span>
                <div>
                  <div className="ng-list-title">Intel Updates</div>
                  <div className="ng-list-sub">{settings.autoUpdateIntel ? 'Auto-update enabled' : 'Manual updates'}</div>
                </div>
              </div>
              <span className={`ng-badge ${settings.autoUpdateIntel ? 'green' : 'gray'}`}>{settings.autoUpdateIntel ? 'auto' : 'manual'}</span>
            </div>

            <div className="ng-list-item">
              <div className="ng-list-main">
                <span className="ng-row-icon ng-row-gray">
                  <i className="bi bi-key"></i>
                </span>
                <div>
                  <div className="ng-list-title">API Access</div>
                  <div className="ng-list-sub">Token-based integration (read-only)</div>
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

