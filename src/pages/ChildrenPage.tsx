import { Link, useParams } from 'react-router-dom'
import { formatDistanceToNow } from 'date-fns'
import {
  children,
  getAlertsForChild,
  getCallsForChild,
  getChild,
  getContact,
  getConversationsForChild,
} from '../data/mockData'
import { channelLabel, formatDuration, initials } from '../lib/format'
import { RiskPill } from '../components/RiskPill'

export function ChildrenPage() {
  return (
    <div className="stack">
      <header className="topbar">
        <div>
          <h1>Children</h1>
          <p>Only profiles under 18 can be enrolled for monitoring.</p>
        </div>
      </header>
      <div className="child-grid">
        {children.map((child) => (
          <Link
            key={child.id}
            to={`/app/children/${child.id}`}
            className="child-tile"
          >
            <div className="child-head">
              <div className="avatar" style={{ background: child.avatarColor }}>
                {initials(child.name)}
              </div>
              <div>
                <div className="list-title">{child.name}</div>
                <div className="meta">
                  Age {child.age} · Last active{' '}
                  {formatDistanceToNow(new Date(child.lastActiveAt), {
                    addSuffix: true,
                  })}
                </div>
              </div>
            </div>
            <div className="pill-row">
              <span className="pill">{child.deviceName}</span>
              {child.disclosureAcknowledged ? (
                <span className="pill safe">Disclosure on</span>
              ) : (
                <span className="pill urgent">Disclosure needed</span>
              )}
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}

export function ChildDetailPage() {
  const { childId = '' } = useParams()
  const child = getChild(childId)

  if (!child) {
    return (
      <div className="stack">
        <header className="topbar">
          <div>
            <h1>Child not found</h1>
            <p>
              <Link to="/app/children">Back to children</Link>
            </p>
          </div>
        </header>
      </div>
    )
  }

  const calls = getCallsForChild(child.id).slice(0, 5)
  const conversations = getConversationsForChild(child.id).slice(0, 5)
  const alerts = getAlertsForChild(child.id).filter((a) => !a.resolved)

  return (
    <div className="stack">
      <header className="topbar">
        <div>
          <p className="meta" style={{ marginBottom: '0.35rem' }}>
            <Link to="/app/children">Children</Link> / {child.name}
          </p>
          <h1>{child.name}</h1>
          <p>
            Age {child.age} · {child.deviceName} · monitoring{' '}
            {child.monitoringEnabled ? 'enabled' : 'paused'}
          </p>
        </div>
        <div className="pill-row">
          <span className="pill safe">Under 18</span>
          {child.disclosureAcknowledged && (
            <span className="pill">Family disclosure acknowledged</span>
          )}
        </div>
      </header>

      {alerts.length > 0 && (
        <section className="panel">
          <div className="panel-header">
            <h2>Open alerts</h2>
          </div>
          <div className="panel-body">
            {alerts.map((alert) => (
              <div key={alert.id} className="alert-item">
                <RiskPill risk={alert.risk} />
                <div className="alert-title">{alert.title}</div>
                <div className="alert-detail">{alert.detail}</div>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="split">
        <section className="panel">
          <div className="panel-header">
            <h2>Recent calls</h2>
            <Link to={`/app/calls?child=${child.id}`}>View calls</Link>
          </div>
          <div className="panel-body">
            {calls.map((call) => {
              const contact = getContact(call.contactId)
              return (
                <div key={call.id} className="list-row">
                  <div
                    className="avatar"
                    style={{
                      background: child.avatarColor,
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
                      {call.direction} · {formatDuration(call.durationSeconds)}
                    </div>
                  </div>
                  <div className="list-side">
                    <RiskPill risk={call.risk} />
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        <section className="panel">
          <div className="panel-header">
            <h2>Conversations</h2>
            <Link to={`/app/conversations?child=${child.id}`}>View chats</Link>
          </div>
          <div className="panel-body">
            {conversations.map((conv) => {
              const contact = getContact(conv.contactId)
              return (
                <Link
                  key={conv.id}
                  to={`/app/conversations/${conv.id}`}
                  className="list-row"
                >
                  <div
                    className="avatar"
                    style={{
                      background: child.avatarColor,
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
                      {channelLabel(conv.channel)} ·{' '}
                      {conv.messages[conv.messages.length - 1]?.body}
                    </div>
                  </div>
                  <div className="list-side">
                    <RiskPill risk={conv.risk} />
                  </div>
                </Link>
              )
            })}
          </div>
        </section>
      </div>
    </div>
  )
}
