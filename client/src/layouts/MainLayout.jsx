import Navigation from '../components/Navigation'
import Sidebar from '../components/Sidebar'
import { Outlet } from 'react-router-dom'
import '../styles/layout.css'

export default function MainLayout() {
  return (
    <div className="layout-container">
      <Navigation />
      <div className="layout-content">
        <Sidebar />
        <main className="main-view">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
