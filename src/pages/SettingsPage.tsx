import { children, parentName } from '../data/mockData'

export function SettingsPage() {
  return (
    <div className="stack">
      <header className="topbar">
        <div>
          <h1>Settings & disclosure</h1>
          <p>Nestline is for parental monitoring of children under 18 only.</p>
        </div>
      </header>

      <section className="panel">
        <div className="panel-header">
          <h2>Family account</h2>
        </div>
        <div className="alert-item">
          <div className="list-title">Parent: {parentName}</div>
          <div className="list-sub">
            Demo account — connect a real auth provider before production use.
          </div>
        </div>
        {children.map((child) => (
          <div key={child.id} className="alert-item">
            <div className="list-title">
              {child.name} · age {child.age}
            </div>
            <div className="list-sub">
              Device: {child.deviceName} · Monitoring{' '}
              {child.monitoringEnabled ? 'on' : 'off'} · Disclosure{' '}
              {child.disclosureAcknowledged ? 'acknowledged' : 'required'}
            </div>
          </div>
        ))}
      </section>

      <section className="panel">
        <div className="panel-header">
          <h2>How monitoring works</h2>
        </div>
        <div className="alert-item">
          <div className="alert-detail">
            This web dashboard is the parent view. On a real deployment, a
            companion app on each child’s phone syncs call logs and permitted
            message channels using OS-approved permissions. Children under 18
            should be told monitoring is enabled.
          </div>
        </div>
        <div className="alert-item">
          <div className="alert-detail">
            <strong>Do not use Nestline</strong> to secretly record adults, spy
            on partners, or monitor anyone outside your legal parental or
            guardian authority. Local laws vary — confirm what is allowed where
            you live.
          </div>
        </div>
        <div className="alert-item">
          <div className="alert-detail">
            Demo data is fictional. No live phone or messaging accounts are
            connected in this prototype.
          </div>
        </div>
      </section>
    </div>
  )
}
