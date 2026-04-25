import { Link, useLocation } from 'react-router-dom'
import '../styles/sidebar.css'

export default function Sidebar() {
  const location = useLocation()
  const isDashboard = location.pathname.startsWith('/dashboard')

  if (!isDashboard) return null

  const menuItems = [
    { path: '/dashboard', label: 'Dashboard', icon: 'bi-speedometer2' },
    { path: '/dashboard/packets', label: 'Live Traffic', icon: 'bi-activity' },
    { path: '/dashboard/alerts', label: 'Alerts', icon: 'bi-bell' },
    { path: '/dashboard/threats', label: 'Threats', icon: 'bi-shield-exclamation' },
    { path: '/dashboard/analytics', label: 'Analytics', icon: 'bi-graph-up' },
    { path: '/dashboard/logs', label: 'Logs', icon: 'bi-file-earmark-text' }
  ]

  return (
    <aside className="sidebar">
      <div className="sidebar-content">
        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`sidebar-link ${
                location.pathname === item.path || 
                (item.path === '/dashboard' && location.pathname === '/dashboard') 
                  ? 'active' 
                  : ''
              }`}
              title={item.label}
            >
              <span className="sidebar-icon">
                <i className={`bi ${item.icon}`}></i>
              </span>
              <span className="sidebar-label">{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className="sidebar-footer">
          <Link to="/dashboard/settings" className="sidebar-link">
            <span className="sidebar-icon">
              <i className="bi bi-gear"></i>
            </span>
            <span className="sidebar-label">Settings</span>
          </Link>
          <div className="sidebar-divider"></div>
          <button className="sidebar-help">
            <i className="bi bi-question-circle"></i>
            <span>Help & Support</span>
          </button>
        </div>
      </div>
    </aside>
  )
}
