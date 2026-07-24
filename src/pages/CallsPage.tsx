import { useMemo } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { format } from 'date-fns'
import {
  children,
  getCallsForChild,
  getChild,
  getContact,
} from '../data/mockData'
import { formatDuration, initials } from '../lib/format'
import { RiskPill } from '../components/RiskPill'

export function CallsPage() {
  const [params, setParams] = useSearchParams()
  const childFilter = params.get('child') ?? ''

  const calls = useMemo(
    () => getCallsForChild(childFilter || undefined),
    [childFilter],
  )

  return (
    <div className="stack">
      <header className="topbar">
        <div>
          <h1>Call history</h1>
          <p>Review who your children called and who called them.</p>
        </div>
        <div className="filters">
          <label className="meta" htmlFor="child-filter">
            Child
          </label>
          <select
            id="child-filter"
            className="select"
            value={childFilter}
            onChange={(e) => {
              const next = new URLSearchParams(params)
              if (e.target.value) next.set('child', e.target.value)
              else next.delete('child')
              setParams(next)
            }}
          >
            <option value="">All children</option>
            {children.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        </div>
      </header>

      <section className="panel">
        <div className="panel-header">
          <h2>
            {calls.length} call{calls.length === 1 ? '' : 's'}
          </h2>
        </div>
        <div className="panel-body">
          {calls.length === 0 ? (
            <div className="empty">No calls for this filter.</div>
          ) : (
            calls.map((call) => {
              const contact = getContact(call.contactId)
              const child = getChild(call.childId)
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
                    <div className="list-title">
                      {contact?.name}{' '}
                      {!contact?.known && (
                        <span className="pill review">Unknown</span>
                      )}
                    </div>
                    <div className="list-sub">
                      {child?.name} · {call.direction} ·{' '}
                      {formatDuration(call.durationSeconds)}
                      {call.note ? ` · ${call.note}` : ''}
                    </div>
                    <div className="list-sub">
                      <Link to={`/app/children/${call.childId}`}>
                        View child profile
                      </Link>
                      {' · '}
                      {contact?.phone}
                    </div>
                  </div>
                  <div className="list-side">
                    <RiskPill risk={call.risk} />
                    <div style={{ marginTop: '0.35rem' }}>
                      {format(new Date(call.startedAt), 'MMM d · h:mm a')}
                    </div>
                  </div>
                </div>
              )
            })
          )}
        </div>
      </section>
    </div>
  )
}
