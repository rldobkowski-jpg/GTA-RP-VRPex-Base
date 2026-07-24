import { Link } from 'react-router-dom'
import { formatDistanceToNow } from 'date-fns'
import {
  alerts,
  children,
  getCallsForChild,
  getContact,
  getConversationsForChild,
} from '../data/mockData'
import { initials } from '../lib/format'
import { RiskPill } from '../components/RiskPill'

export function OverviewPage() {
  const recentCalls = getCallsForChild().slice(0, 4)
  const openAlerts = alerts.filter((a) => !a.resolved)
  const flaggedConversations = getConversationsForChild().filter(
    (c) => c.risk !== 'safe',
  )

  return (
    <div className="stack">
      <header className="topbar">
        <div>
          <h1>Family overview</h1>
          <p>Live demo data for your children’s calls and conversations.</p>
        </div>
        <Link className="btn btn-primary" to="/app/alerts">
          {openAlerts.length} open alerts
        </Link>
      </header>

      <div className="stat-grid">
        <div className="stat">
          <div className="stat-label">Children monitored</div>
          <div className="stat-value">{children.length}</div>
        </div>
        <div className="stat">
          <div className="stat-label">Calls today</div>
          <div className="stat-value">
            {
              getCallsForChild().filter((c) =>
                c.startedAt.startsWith('2026-07-24'),
              ).length
            }
          </div>
        </div>
        <div className="stat">
          <div className="stat-label">Conversations flagged</div>
          <div className="stat-value">{flaggedConversations.length}</div>
        </div>
        <div className="stat">
          <div className="stat-label">Open alerts</div>
          <div className="stat-value">{openAlerts.length}</div>
        </div>
      </div>

      <section>
        <div className="panel-header" style={{ paddingInline: 0, border: 0 }}>
          <h2>Children</h2>
          <Link to="/app/children">View all</Link>
        </div>
        <div className="child-grid">
          {children.map((child) => {
            const childAlerts = alerts.filter(
              (a) => a.childId === child.id && !a.resolved,
            ).length
            return (
              <Link
                key={child.id}
                to={`/app/children/${child.id}`}
                className="child-tile"
              >
                <div className="child-head">
                  <div
                    className="avatar"
                    style={{ background: child.avatarColor }}
                  >
                    {initials(child.name)}
                  </div>
                  <div>
                    <div className="list-title">{child.name}</div>
                    <div className="meta">
                      Age {child.age} · {child.deviceName}
                    </div>
                  </div>
                </div>
                <div className="pill-row">
                  <span className="pill">Monitoring on</span>
                  {childAlerts > 0 ? (
                    <span className="pill urgent">
                      {childAlerts} alert{childAlerts > 1 ? 's' : ''}
                    </span>
                  ) : (
                    <span className="pill safe">All clear</span>
                  )}
                </div>
              </Link>
            )
          })}
        </div>
      </section>

      <div className="split">
        <section className="panel">
          <div className="panel-header">
            <h2>Recent calls</h2>
            <Link to="/app/calls">All calls</Link>
          </div>
          <div className="panel-body">
            {recentCalls.map((call) => {
              const contact = getContact(call.contactId)
              const child = children.find((c) => c.id === call.childId)
              return (
                <div key={call.id} className="list-row">
                  <div
                    className="avatar"
                    style={{
                      background: child?.avatarColor ?? '#0f4c46',
                      width: '2.25rem',
                      height: '2.25rem',
                      fontSize: '0.8rem',
                    }}
                  >
                    {initials(contact?.name ?? '?')}
                  </div>
                  <div>
                    <div className="list-title">{contact?.name}</div>
                    <div className="list-sub">
                      {child?.name} · {call.direction}
                      {!contact?.known ? ' · unknown number' : ''}
                    </div>
                  </div>
                  <div className="list-side">
                    <RiskPill risk={call.risk} />
                    <div style={{ marginTop: '0.35rem' }}>
                      {formatDistanceToNow(new Date(call.startedAt), {
                        addSuffix: true,
                      })}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        <section className="panel">
          <div className="panel-header">
            <h2>Needs attention</h2>
            <Link to="/app/alerts">Alerts</Link>
          </div>
          <div className="panel-body">
            {openAlerts.length === 0 ? (
              <div className="empty">No open alerts.</div>
            ) : (
              openAlerts.map((alert) => {
                const child = children.find((c) => c.id === alert.childId)
                return (
                  <div key={alert.id} className="alert-item">
                    <RiskPill risk={alert.risk} />
                    <div className="alert-title">{alert.title}</div>
                    <div className="alert-detail">
                      {child?.name} · {alert.detail}
                    </div>
                  </div>
                )
              })
            )}
          </div>
        </section>
      </div>
    </div>
  )
}
