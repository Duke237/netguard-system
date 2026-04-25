import { NavLink, Outlet, useNavigate } from 'react-router-dom'
import { useMemo, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { getNetGuardDemoData } from '../lib/netguardDemo'
import '../styles/netguard.css'

function cx(...parts) {
  return parts.filter(Boolean).join(' ')
}

export default function NetGuardLayout() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()
  const [showNotice, setShowNotice] = useState(true)

  const demo = useMemo(() => getNetGuardDemoData(user), [user])
  const openAlerts = demo.alerts.filter((a) => a.status === 'active' || a.status === 'investigating').length
  const sensorsOffline = demo.sensors.filter((s) => s.status === 'offline').length
  const reportsGenerating = demo.reports.filter((r) => r.status === 'generating').length
  const reportsReady = demo.reports.filter((r) => r.status === 'ready').length

  const profile = useMemo(() => {
    const email = user?.email || 'admin@netguard.com'
    const name =
      user?.firstName || user?.lastName
        ? `${user?.firstName || ''} ${user?.lastName || ''}`.trim()
        : 'Security Admin'

    return { name, email }
  }, [user])

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
    window.location.replace('/login')
  }

  return (
    <div className="ng-bg">
      <div className="ng-frame">
        <div className="ng-app">
          <aside className="ng-sidebar">
            <div className="ng-brand">
              <i className="bi bi-shield"></i>
              <span>NetGuard</span>
            </div>

            <button className="ng-newscan" type="button">
              <span>New Scan</span>
              <span className="ng-newscan-plus">
                <i className="bi bi-plus"></i>
              </span>
            </button>

            <nav className="ng-nav" aria-label="NetGuard navigation">
              <div className="ng-nav-section">MAIN</div>

              <NavLink end to="/dashboard" className={({ isActive }) => cx('ng-nav-link', isActive && 'active')}>
                <i className="bi bi-grid"></i>
                <span>Dashboard</span>
                <span className="ng-badge blue ng-nav-badge">live</span>
              </NavLink>

              <NavLink to="/dashboard/monitoring" className={({ isActive }) => cx('ng-nav-link', isActive && 'active')}>
                <i className="bi bi-activity"></i>
                <span>Live Monitoring</span>
                <span className={`ng-badge ${sensorsOffline > 0 ? 'red' : 'green'} ng-nav-badge`}>
                  {sensorsOffline > 0 ? `${sensorsOffline} off` : 'ok'}
                </span>
              </NavLink>

              <NavLink to="/dashboard/alerts" className={({ isActive }) => cx('ng-nav-link', isActive && 'active')}>
                <i className="bi bi-bell"></i>
                <span>Alerts</span>
                <span className={`ng-badge ${openAlerts > 0 ? 'red' : 'green'} ng-nav-badge`}>{openAlerts}</span>
              </NavLink>

              <NavLink to="/dashboard/reports" className={({ isActive }) => cx('ng-nav-link', isActive && 'active')}>
                <i className="bi bi-file-earmark-text"></i>
                <span>Reports</span>
                <span className={`ng-badge ${reportsGenerating > 0 ? 'yellow' : 'blue'} ng-nav-badge`}>
                  {reportsGenerating > 0 ? `${reportsGenerating} gen` : `${reportsReady} ready`}
                </span>
              </NavLink>

              <div className="ng-nav-section">INSIGHTS</div>
              <NavLink to="/dashboard/analytics" className={({ isActive }) => cx('ng-nav-link', isActive && 'active')}>
                <i className="bi bi-clock"></i>
                <span>Analytics</span>
                <span className="ng-badge gray ng-nav-badge">2h</span>
              </NavLink>

              <div className="ng-nav-section">SYSTEM</div>
              <NavLink to="/dashboard/settings" className={({ isActive }) => cx('ng-nav-link', isActive && 'active')}>
                <i className="bi bi-gear"></i>
                <span>Settings</span>
                <span className="ng-badge gray ng-nav-badge">demo</span>
              </NavLink>

              <div className="ng-nav-section">USER</div>
              <NavLink to="/dashboard/profile" className={({ isActive }) => cx('ng-nav-link', isActive && 'active')}>
                <i className="bi bi-person"></i>
                <span>Profile</span>
                <span className="ng-badge gray ng-nav-badge">admin</span>
              </NavLink>

              <button
                type="button"
                className="ng-nav-link"
                onClick={handleLogout}
                style={{ border: 0, background: 'transparent', textAlign: 'left' }}
              >
                <i className="bi bi-box-arrow-right"></i>
                <span>Logout</span>
              </button>
            </nav>

            <div className="ng-sidebar-footer">
              <div className="ng-admin">
                <div>
                  <div>Admin</div>
                  <small>System Ready</small>
                </div>
                <i className="bi bi-chevron-down ng-admin-chevron"></i>
              </div>
            </div>
          </aside>

          <div className="ng-center">
            <div className="ng-topbar">
              <div className="ng-searchbox">
                <i className="bi bi-search"></i>
                <input placeholder="Search packets, IPs, or alerts..." />
              </div>

              <div className="ng-top-actions">
                <button className="ng-icon-btn" type="button" aria-label="Grid view">
                  <i className="bi bi-grid"></i>
                </button>
                <button className="ng-icon-btn" type="button" aria-label="Filters">
                  <i className="bi bi-sliders"></i>
                </button>
              </div>
            </div>

            {showNotice && (
              <div className="ng-notice" role="status">
                <div className="ng-notice-left">
                  <i className="bi bi-info-circle"></i>
                  <span>New threat definitions available. Update now to ensure maximum security.</span>
                </div>
                <button className="ng-notice-close" type="button" aria-label="Dismiss" onClick={() => setShowNotice(false)}>
                  <i className="bi bi-x"></i>
                </button>
              </div>
            )}

            <main className="ng-main">
              <Outlet />
            </main>
          </div>

          <aside className="ng-rightpanel">
            <div className="ng-profile">
              <div className="ng-profile-left">
                <img className="ng-avatar ng-avatar-face" src="/images/netguard-hero.png" alt="avatar" />
                <div style={{ minWidth: 0 }}>
                  <div className="ng-profile-name">{profile.name}</div>
                  <div className="ng-profile-email">{profile.email}</div>
                </div>
              </div>
              <button className="ng-gear-btn" type="button" aria-label="Settings">
                <i className="bi bi-gear"></i>
              </button>
            </div>

            <div className="ng-usage">
              <div className="ng-usage-title">
                <strong>14.2 GB</strong>
                <span>processed of 100 GB</span>
              </div>
              <div className="ng-usage-bar" aria-label="Data usage">
                <div className="ng-seg ng-seg-green" style={{ width: '40%' }} />
                <div className="ng-seg ng-seg-blue" style={{ width: '30%' }} />
                <div className="ng-seg ng-seg-yellow" style={{ width: '20%' }} />
                <div className="ng-seg ng-seg-red" style={{ width: '10%' }} />
              </div>
            </div>

            <div className="ng-protocols">
              <h3>Protocol Distribution</h3>

              <div className="ng-protocol-row">
                <div className="ng-protocol-left">
                  <div className="ng-protocol-ico ng-proto-green">
                    <i className="bi bi-activity"></i>
                  </div>
                  <div className="ng-protocol-meta">
                    <strong>TCP</strong>
                    <span>45% traffic</span>
                  </div>
                </div>
                <div className="ng-protocol-value">6.5 GB</div>
              </div>

              <div className="ng-protocol-row">
                <div className="ng-protocol-left">
                  <div className="ng-protocol-ico ng-proto-blue">
                    <i className="bi bi-wifi"></i>
                  </div>
                  <div className="ng-protocol-meta">
                    <strong>UDP</strong>
                    <span>30% traffic</span>
                  </div>
                </div>
                <div className="ng-protocol-value">4.2 GB</div>
              </div>

              <div className="ng-protocol-row">
                <div className="ng-protocol-left">
                  <div className="ng-protocol-ico ng-proto-yellow">
                    <i className="bi bi-arrow-repeat"></i>
                  </div>
                  <div className="ng-protocol-meta">
                    <strong>ICMP</strong>
                    <span>15% traffic</span>
                  </div>
                </div>
                <div className="ng-protocol-value">2.1 GB</div>
              </div>

              <div className="ng-protocol-row">
                <div className="ng-protocol-left">
                  <div className="ng-protocol-ico ng-proto-red">
                    <i className="bi bi-exclamation-circle"></i>
                  </div>
                  <div className="ng-protocol-meta">
                    <strong>Others</strong>
                    <span>10% traffic</span>
                  </div>
                </div>
                <div className="ng-protocol-value">1.4 GB</div>
              </div>
            </div>

            <div className="ng-status-card">
              <h4>
                System Status: <span style={{ color: 'var(--ng-blue)' }}>Secure</span>
              </h4>
              <p>All threat detection systems are active. Upgrade for advanced ML analysis.</p>
              <button className="ng-upgrade" type="button">
                Upgrade System
              </button>
            </div>
          </aside>
        </div>
      </div>
    </div>
  )
}
