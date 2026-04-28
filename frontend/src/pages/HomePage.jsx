import { ArrowRight, Bell, Bot, Cloud, FileCheck, Lock, MessageSquare, ShieldCheck } from "lucide-react";
import { faqs, plans, services } from "../data/landing.js";

export function HomePage({ onLogin, onSignup }) {
  return (
    <main>
      <nav className="top-nav">
        <div className="brand-mark"><ShieldCheck /> TaxPilot</div>
        <div className="nav-actions">
          <button className="ghost-button">Book Consultation</button>
          <button className="secondary-button small" onClick={onSignup}>Sign Up</button>
          <button className="primary-button small" onClick={onLogin}>Login</button>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">GST, ITR, TDS and business compliance</p>
          <h1>Digital compliance command center for growing Indian businesses</h1>
          <p>
            Manage filings, reminders, documents, accountant collaboration, invoices, and compliance risk from one secure dashboard.
          </p>
          <div className="hero-actions">
            <button className="primary-button" onClick={onLogin}>Get Started <ArrowRight size={18} /></button>
            <button className="secondary-button" onClick={onSignup}>Create Account</button>
            <button className="secondary-button" onClick={onLogin}>Login</button>
          </div>
        </div>
        <DashboardPreview />
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">Services</p>
          <h2>Everything your compliance team handles every month</h2>
        </div>
        <div className="service-grid">
          {services.map((service) => <article className="service-card" key={service}><FileCheck /><span>{service}</span></article>)}
        </div>
      </section>

      <section className="feature-band">
        {[
          [Bot, "Automation", "Workflow status, due-date logic, and repeat reminders."],
          [Bell, "Smart reminders", "GST 11th, 20th/24th, ITR and quarterly TDS calendars."],
          [Cloud, "Cloud vault", "Month-wise uploads and acknowledgements."],
          [Lock, "Secure access", "JWT authentication and role-based authorization."]
        ].map(([Icon, title, text]) => (
          <div className="feature" key={title}><Icon /><h3>{title}</h3><p>{text}</p></div>
        ))}
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">Pricing</p>
          <h2>Plans for consultants, startups, and multi-entity businesses</h2>
        </div>
        <div className="pricing-grid">
          {plans.map((plan) => (
            <article className="price-card" key={plan.name}>
              <h3>{plan.name}</h3>
              <strong>{plan.price}</strong>
              {plan.features.map((feature) => <p key={feature}>✓ {feature}</p>)}
            </article>
          ))}
        </div>
      </section>

      <section className="testimonial">
        <MessageSquare />
        <blockquote>TaxPilot gives our finance team a single view of monthly filings, uploaded documents, pending invoices, and accountant updates.</blockquote>
        <span>Finance Head, Retail SME</span>
      </section>

      <section className="section">
        <div className="section-heading">
          <p className="eyebrow">FAQ</p>
          <h2>Common questions</h2>
        </div>
        <div className="faq-list">
          {faqs.map(([q, a]) => <details key={q}><summary>{q}</summary><p>{a}</p></details>)}
        </div>
      </section>

      <footer className="footer">
        <div className="brand-mark"><ShieldCheck /> TaxPilot</div>
        <span>GST Filing</span><span>ITR Filing</span><span>TDS</span><span>Company Registration</span><span>Support</span>
      </footer>
    </main>
  );
}

function DashboardPreview() {
  return (
    <aside className="preview-panel">
      <div className="preview-header"><span>Compliance Dashboard</span><strong>92%</strong></div>
      <div className="status-row"><span>GSTR-1</span><b className="chip amber">In Process</b></div>
      <div className="status-row"><span>GSTR-3B</span><b className="chip red">Pending</b></div>
      <div className="status-row"><span>ITR FY 2025-26</span><b className="chip green">Ready</b></div>
      <div className="upload-drop">12 files uploaded this month</div>
      <div className="mini-chart"><i style={{height:"58%"}} /><i style={{height:"78%"}} /><i style={{height:"42%"}} /><i style={{height:"88%"}} /></div>
    </aside>
  );
}
