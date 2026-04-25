import { useMemo } from 'react'
import { useAuth } from '../context/AuthContext'
import { getNetGuardDemoData } from '../lib/netguardDemo'

export default function NetGuardProfile() {
  const { user } = useAuth()
  const demo = useMemo(() => getNetGuardDemoData(user), [user])

  const displayName =
    user?.firstName || user?.lastName ? `${user?.firstName || ''} ${user?.lastName || ''}`.trim() : 'Security Admin'

  const createdAt = user?.id ? new Date(user.id) : null

  return (
    <div>
      <h1 className="ng-title" style={{ marginBottom: 8 }}>
        Profile
      </h1>
      <p className="ng-page-sub">Account details and operational summary (localStorage auth)</p>

      <div className="ng-grid-2 equal">
        <section className="ng-card" aria-label="Account">
          <div className="ng-card-header">
            <div>
              <h2 className="ng-card-title">Account</h2>
              <p className="ng-card-sub">Authenticated locally (demo mode)</p>
            </div>
            <span className="ng-badge green">
              <i className="bi bi-check2-circle"></i> Authenticated
            </span>
          </div>

          <div className="ng-list">
            <div className="ng-list-item">
              <div className="ng-list-main">
                <span className="ng-row-icon ng-row-blue">
                  <i className="bi bi-person"></i>
                </span>
                <div>
                  <div className="ng-list-title">{displayName}</div>
                  <div className="ng-list-sub">Role: Security Administrator</div>
                </div>
              </div>
              <span className="ng-badge gray">admin</span>
            </div>

            <div className="ng-list-item">
              <div className="ng-list-main">
                <span className="ng-row-icon ng-row-gray">
                  <i className="bi bi-envelope"></i>
                </span>
                <div>
                  <div className="ng-list-title">{user?.email || 'admin@netguard.com'}</div>
                  <div className="ng-list-sub">Primary email</div>
                </div>
              </div>
              <span className="ng-badge blue">verified</span>
            </div>

            <div className="ng-list-item">
              <div className="ng-list-main">
                <span className="ng-row-icon ng-row-yellow">
                  <i className="bi bi-telephone"></i>
                </span>
                <div>
                  <div className="ng-list-title">{user?.contact || '675867645'}</div>
                  <div className="ng-list-sub">Contact (9 digits)</div>
                </div>
              </div>
              <span className="ng-badge gray">local</span>
            </div>

            <div className="ng-list-item">
              <div className="ng-list-main">
                <span className="ng-row-icon ng-row-blue">
                  <i className="bi bi-calendar2-week"></i>
                </span>
                <div>
                  <div className="ng-list-title">Created</div>
                  <div className="ng-list-sub">{createdAt ? createdAt.toLocaleString() : '—'}</div>
                </div>
              </div>
              <span className="ng-badge gray">user</span>
            </div>
          </div>
        </section>

        <section className="ng-card" aria-label="Operational summary">
          <div className="ng-card-header">
            <div>
              <h2 className="ng-card-title">Operational Summary</h2>
              <p className="ng-card-sub">Demo monitoring statistics</p>
            </div>
            <span className="ng-badge blue">
              <i className="bi bi-activity"></i> Live
            </span>
          </div>

          <div className="ng-list">
            <div className="ng-list-item">
              <div className="ng-list-main">
                <span className="ng-row-icon ng-row-blue">
                  <i className="bi bi-hdd-network"></i>
                </span>
                <div>
                  <div className="ng-list-title">Monitored Hosts</div>
                  <div className="ng-list-sub">{demo.summary.monitoredHosts.toLocaleString()} assets under watch</div>
                </div>
              </div>
              <span className="ng-badge gray">fleet</span>
            </div>

            <div className="ng-list-item">
              <div className="ng-list-main">
                <span className="ng-row-icon ng-row-green">
                  <i className="bi bi-shield-check"></i>
                </span>
                <div>
                  <div className="ng-list-title">Threats Blocked</div>
                  <div className="ng-list-sub">{demo.summary.blockedThreats.toLocaleString()} mitigations applied</div>
                </div>
              </div>
              <span className="ng-badge green">safe</span>
            </div>

            <div className="ng-list-item">
              <div className="ng-list-main">
                <span className="ng-row-icon ng-row-yellow">
                  <i className="bi bi-exclamation-triangle"></i>
                </span>
                <div>
                  <div className="ng-list-title">Open Alerts</div>
                  <div className="ng-list-sub">{demo.summary.activeAlerts.toLocaleString()} currently active</div>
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

