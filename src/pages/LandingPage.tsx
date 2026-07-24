import { Link } from 'react-router-dom'
import { Brand } from '../components/Brand'

export function LandingPage() {
  return (
    <div className="landing app-shell">
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <header className="landing-nav">
        <Brand />
        <div className="nav-actions">
          <Link className="btn btn-ghost" to="/app">
            Open dashboard
          </Link>
          <Link className="btn btn-primary" to="/app">
            Start monitoring
          </Link>
        </div>
      </header>

      <section className="hero" aria-labelledby="hero-brand">
        <div className="hero-visual" aria-hidden="true" />
        <div className="hero-content">
          <p id="hero-brand" className="hero-brand">
            Nestline
          </p>
          <h1>See the calls and conversations that keep your kids safe.</h1>
          <p>
            A parent dashboard for children under 18 — call history, message
            threads, and safety alerts, with clear family disclosure.
          </p>
          <div className="hero-ctas">
            <Link className="btn btn-primary" to="/app">
              View parent dashboard
            </Link>
            <a className="btn btn-secondary" href="#how">
              How it works
            </a>
          </div>
        </div>
      </section>

      <section className="section" id="how">
        <div className="section-inner">
          <h2>Built for parents of minors</h2>
          <p className="section-lead">
            Nestline helps you review who your children call and message —
            without turning family trust into secret surveillance.
          </p>
          <div className="feature-list">
            <article className="feature">
              <h3>Call activity</h3>
              <p>
                Incoming, outgoing, and missed calls with duration, contact
                status, and flags for unknown numbers.
              </p>
            </article>
            <article className="feature">
              <h3>Conversation review</h3>
              <p>
                Read SMS and messaging threads, with automatic highlighting when
                someone asks to keep secrets from parents.
              </p>
            </article>
            <article className="feature">
              <h3>Safety alerts</h3>
              <p>
                Get nudged when something needs attention — then open the related
                call or conversation in one tap.
              </p>
            </article>
          </div>
          <aside className="notice" role="note">
            <strong>Important:</strong> Nestline is designed for parental
            monitoring of minors under 18 in your care. Children should know
            monitoring is on. Do not use this app to secretly monitor adults or
            anyone without legal authority and consent where required.
          </aside>
        </div>
      </section>

      <footer className="landing-footer">
        Nestline demo · Family safety monitoring for children under 18
      </footer>
    </div>
  )
}
