import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Phone,
  MessagesSquare,
  ShieldAlert,
  Users,
  Settings,
} from 'lucide-react'
import { Brand } from './Brand'
import { parentName } from '../data/mockData'

const links = [
  { to: '/app', end: true, label: 'Overview', icon: LayoutDashboard },
  { to: '/app/children', label: 'Children', icon: Users },
  { to: '/app/calls', label: 'Calls', icon: Phone },
  { to: '/app/conversations', label: 'Conversations', icon: MessagesSquare },
  { to: '/app/alerts', label: 'Alerts', icon: ShieldAlert },
  { to: '/app/settings', label: 'Settings', icon: Settings },
]

export function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="dash app-shell">
      <aside className="sidebar">
        <Brand />
        <nav aria-label="Parent dashboard">
          {links.map(({ to, end, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) =>
                `side-link${isActive ? ' active' : ''}`
              }
            >
              <Icon size={18} aria-hidden="true" />
              {label}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar-foot">
          Signed in as <strong>{parentName}</strong>
          <br />
          Monitoring only children under 18 with family disclosure.
        </div>
      </aside>

      <div>
        <main id="main" className="main">
          {children}
        </main>
        <nav className="mobile-nav" aria-label="Mobile">
          {links.slice(0, 5).map(({ to, end, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={end}
              className={({ isActive }) => (isActive ? 'active' : undefined)}
            >
              <Icon size={18} aria-hidden="true" />
              {label}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  )
}
