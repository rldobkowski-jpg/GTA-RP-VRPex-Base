import { useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { format } from 'date-fns'
import {
  children,
  conversations,
  getChild,
  getContact,
  getConversationsForChild,
} from '../data/mockData'
import { channelLabel, initials } from '../lib/format'
import { RiskPill } from '../components/RiskPill'

export function ConversationsPage() {
  const [params, setParams] = useSearchParams()
  const childFilter = params.get('child') ?? ''
  const list = useMemo(
    () => getConversationsForChild(childFilter || undefined),
    [childFilter],
  )

  return (
    <div className="stack">
      <header className="topbar">
        <div>
          <h1>Conversations</h1>
          <p>Read message threads and open anything flagged for review.</p>
        </div>
        <div className="filters">
          <label className="meta" htmlFor="conv-child-filter">
            Child
          </label>
          <select
            id="conv-child-filter"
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
            {list.length} thread{list.length === 1 ? '' : 's'}
          </h2>
        </div>
        <div className="panel-body">
          {list.map((conv) => {
            const contact = getContact(conv.contactId)
            const child = getChild(conv.childId)
            const preview = conv.messages[conv.messages.length - 1]
            return (
              <Link
                key={conv.id}
                to={`/app/conversations/${conv.id}`}
                className="list-row"
              >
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
                    {contact?.name}
                    {conv.unreadForParent ? (
                      <>
                        {' '}
                        <span className="pill review">Unread</span>
                      </>
                    ) : null}
                  </div>
                  <div className="list-sub">
                    {child?.name} · {channelLabel(conv.channel)} ·{' '}
                    {preview?.body}
                  </div>
                </div>
                <div className="list-side">
                  <RiskPill risk={conv.risk} />
                  <div style={{ marginTop: '0.35rem' }}>
                    {format(new Date(conv.lastMessageAt), 'MMM d · h:mm a')}
                  </div>
                </div>
              </Link>
            )
          })}
        </div>
      </section>
    </div>
  )
}

export function ConversationDetailPage() {
  const { conversationId = '' } = useParams()
  const conversation = conversations.find((c) => c.id === conversationId)
  const [resolvedNote, setResolvedNote] = useState('')

  if (!conversation) {
    return (
      <div className="stack">
        <header className="topbar">
          <div>
            <h1>Conversation not found</h1>
            <p>
              <Link to="/app/conversations">Back to conversations</Link>
            </p>
          </div>
        </header>
      </div>
    )
  }

  const child = getChild(conversation.childId)
  const contact = getContact(conversation.contactId)

  return (
    <div className="stack">
      <header className="topbar">
        <div>
          <p className="meta" style={{ marginBottom: '0.35rem' }}>
            <Link to="/app/conversations">Conversations</Link> / {contact?.name}
          </p>
          <h1>{contact?.name}</h1>
          <p>
            {child?.name} · {channelLabel(conversation.channel)} ·{' '}
            {contact?.phone}
          </p>
        </div>
        <div className="pill-row">
          <RiskPill risk={conversation.risk} />
          {!contact?.known && <span className="pill review">Unknown contact</span>}
        </div>
      </header>

      <section className="panel">
        <div className="panel-header">
          <h2>Thread</h2>
          <span className="meta">
            Flagged lines are highlighted for parent review
          </span>
        </div>
        <div className="thread">
          {conversation.messages.map((message) => (
            <div
              key={message.id}
              className={`bubble ${message.sender}${message.flagged ? ' flagged' : ''}`}
            >
              <div>{message.body}</div>
              <div className="bubble-meta">
                {message.sender === 'child' ? child?.name : contact?.name} ·{' '}
                {format(new Date(message.sentAt), 'MMM d · h:mm a')}
                {message.flagged ? ' · flagged' : ''}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="panel">
        <div className="panel-header">
          <h2>Parent note</h2>
        </div>
        <div style={{ padding: '1rem 1.15rem' }}>
          <label className="meta" htmlFor="parent-note">
            Save a private note about this conversation
          </label>
          <textarea
            id="parent-note"
            value={resolvedNote}
            onChange={(e) => setResolvedNote(e.target.value)}
            rows={3}
            style={{
              width: '100%',
              marginTop: '0.5rem',
              borderRadius: '12px',
              border: '1px solid var(--line)',
              padding: '0.75rem',
              font: 'inherit',
              resize: 'vertical',
              background: 'white',
            }}
            placeholder="e.g. Talked with Maya tonight — she blocked the number."
          />
        </div>
      </section>
    </div>
  )
}
