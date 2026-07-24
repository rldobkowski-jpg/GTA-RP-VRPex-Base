import { Link } from 'react-router-dom'
import { format } from 'date-fns'
import { getAlertsForChild, getChild } from '../data/mockData'
import { RiskPill } from '../components/RiskPill'

export function AlertsPage() {
  const alerts = getAlertsForChild()

  return (
    <div className="stack">
      <header className="topbar">
        <div>
          <h1>Safety alerts</h1>
          <p>
            Automatic flags for unknown callers, secrecy requests, and other
            risk signals.
          </p>
        </div>
      </header>

      <section className="panel">
        <div className="panel-header">
          <h2>
            {alerts.filter((a) => !a.resolved).length} open ·{' '}
            {alerts.filter((a) => a.resolved).length} resolved
          </h2>
        </div>
        <div className="panel-body">
          {alerts.map((alert) => {
            const child = getChild(alert.childId)
            const href = alert.relatedConversationId
              ? `/app/conversations/${alert.relatedConversationId}`
              : alert.relatedCallId
                ? '/app/calls'
                : `/app/children/${alert.childId}`

            return (
              <div key={alert.id} className="alert-item">
                <div className="pill-row">
                  <RiskPill risk={alert.risk} />
                  <span className={`pill ${alert.resolved ? 'safe' : 'review'}`}>
                    {alert.resolved ? 'Resolved' : 'Open'}
                  </span>
                </div>
                <div className="alert-title">{alert.title}</div>
                <div className="alert-detail">
                  {child?.name} · {alert.detail}
                </div>
                <div className="list-sub" style={{ marginTop: '0.55rem' }}>
                  {format(new Date(alert.createdAt), 'MMM d · h:mm a')} ·{' '}
                  <Link to={href}>Open related activity</Link>
                </div>
              </div>
            )
          })}
        </div>
      </section>
    </div>
  )
}
