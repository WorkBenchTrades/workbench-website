const APP_URL = 'https://app.workbenchtrades.co.uk';

const COLORS = {
  bg: '#18181b',
  card: '#27272a',
  border: '#3f3f46',
  text: '#fafafa',
  textSecondary: '#d4d4d8',
  textMuted: '#a1a1aa',
  accent: '#f97316',
};

function Logo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <div style={{ width: 28, height: 28, borderRadius: 7, backgroundColor: COLORS.accent, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontSize: 15, fontWeight: 800, color: COLORS.bg }}>W</span>
      </div>
      <span style={{ fontSize: 19, fontWeight: 700, color: COLORS.text, letterSpacing: -0.3 }}>WorkBench</span>
    </div>
  );
}

function PhoneMockup() {
  const tabs = [
    { icon: '🏗', label: 'Overview' },
    { icon: '🔨', label: 'Phases' },
    { icon: '💰', label: 'Money' },
    { icon: '📔', label: 'Site file' },
    { icon: '💬', label: 'Chat' },
  ];
  const phases = [
    { name: 'First Fix', dates: '12–19 Jan', pct: 65 },
    { name: 'Plastering', dates: '20–24 Jan', pct: 20 },
    { name: 'Second Fix', dates: '27 Jan–3 Feb', pct: 0 },
  ];
  return (
    <div style={{ width: 300, backgroundColor: '#000', borderRadius: 36, padding: 10, boxShadow: '0 30px 60px -20px rgba(0,0,0,0.6)' }}>
      <div style={{ backgroundColor: COLORS.bg, borderRadius: 28, overflow: 'hidden', border: `1px solid ${COLORS.border}` }}>
        {/* Notch */}
        <div style={{ display: 'flex', justifyContent: 'center', paddingTop: 8 }}>
          <div style={{ width: 90, height: 18, backgroundColor: '#000', borderRadius: 10 }} />
        </div>
        {/* Header */}
        <div style={{ padding: '14px 16px 10px', display: 'flex', alignItems: 'center', gap: 10 }}>
          <span style={{ color: COLORS.textMuted, fontSize: 15 }}>←</span>
          <span style={{ color: COLORS.text, fontSize: 15, fontWeight: 700 }}>Bull Cottage</span>
        </div>
        {/* Tab bar */}
        <div style={{ display: 'flex', borderBottom: `1px solid ${COLORS.border}`, paddingBottom: 2 }}>
          {tabs.map(t => {
            const active = t.label === 'Phases';
            return (
              <div key={t.label} style={{ flex: 1, textAlign: 'center', paddingBottom: 8, borderBottom: active ? `2px solid ${COLORS.accent}` : '2px solid transparent' }}>
                <div style={{ fontSize: 13 }}>{t.icon}</div>
                <div style={{ fontSize: 8, color: active ? COLORS.accent : COLORS.textMuted, fontWeight: 600, marginTop: 2 }}>{t.label}</div>
              </div>
            );
          })}
        </div>
        {/* Pill switch */}
        <div style={{ display: 'flex', gap: 6, padding: '12px 16px 4px' }}>
          <div style={{ backgroundColor: COLORS.accent, borderRadius: 14, padding: '5px 12px' }}>
            <span style={{ fontSize: 11, fontWeight: 700, color: COLORS.bg }}>Phases</span>
          </div>
          <div style={{ backgroundColor: COLORS.card, borderRadius: 14, padding: '5px 12px', border: `1px solid ${COLORS.border}` }}>
            <span style={{ fontSize: 11, fontWeight: 600, color: COLORS.textMuted }}>Product List</span>
          </div>
        </div>
        {/* Phase list */}
        <div style={{ padding: '10px 16px 20px', display: 'flex', flexDirection: 'column', gap: 10 }}>
          {phases.map(p => (
            <div key={p.name} style={{ backgroundColor: COLORS.card, borderRadius: 12, padding: 12, border: `1px solid ${COLORS.border}` }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                <span style={{ color: COLORS.text, fontSize: 13, fontWeight: 700 }}>{p.name}</span>
                <span style={{ color: COLORS.accent, fontSize: 12, fontWeight: 700 }}>{p.pct}%</span>
              </div>
              <div style={{ height: 4, backgroundColor: COLORS.border, borderRadius: 2, marginBottom: 6 }}>
                <div style={{ height: 4, width: `${p.pct}%`, backgroundColor: COLORS.accent, borderRadius: 2 }} />
              </div>
              <span style={{ color: COLORS.textMuted, fontSize: 11 }}>{p.dates}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <main style={{ backgroundColor: COLORS.bg, color: COLORS.text, margin: 0, padding: 0, overflowX: 'hidden' }}>

      {/* NAV */}
      <nav className="wb-nav" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '18px 32px', borderBottom: `1px solid ${COLORS.border}`, position: 'sticky', top: 0, backgroundColor: `${COLORS.bg}ee`, backdropFilter: 'blur(16px)', zIndex: 100 }}>
        <Logo />
        <div className="wb-nav-links" style={{ display: 'flex', gap: 32, alignItems: 'center' }}>
          <a href="#features" style={{ color: COLORS.textSecondary, textDecoration: 'none', fontSize: 14, fontWeight: 500 }}>Features</a>
          <a href="#pricing" style={{ color: COLORS.textSecondary, textDecoration: 'none', fontSize: 14, fontWeight: 500 }}>Pricing</a>
          <a href={`${APP_URL}/auth`} style={{ color: COLORS.text, textDecoration: 'none', fontSize: 14, fontWeight: 600, display: 'inline-flex', alignItems: 'center', minHeight: 44 }}>Sign in</a>
        </div>
      </nav>

      {/* HERO */}
      <section style={{ maxWidth: 1200, margin: '0 auto', padding: '64px 32px 80px' }}>
        <div style={{ display: 'inline-block', backgroundColor: '#f9731622', border: `1px solid ${COLORS.accent}55`, borderRadius: 20, padding: '6px 16px', marginBottom: 28 }}>
          <span style={{ color: COLORS.accent, fontSize: 13, fontWeight: 600 }}>Founding offer: first 100 customers get 20% off for life</span>
        </div>

        <div className="wb-hero-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 340px', gap: 56, alignItems: 'center' }}>
          <div>
            <h1 className="wb-hero-h1" style={{ fontSize: 56, fontWeight: 700, lineHeight: 1.08, letterSpacing: -1.5, margin: '0 0 24px', color: COLORS.text }}>
              Built by a tradesman.<br />Made for every trade.
            </h1>
            <p style={{ fontSize: 18, color: COLORS.textSecondary, lineHeight: 1.7, maxWidth: 520, margin: '0 0 32px' }}>
              Whether you&apos;re a sole trader in any trade or a small building firm, WorkBench runs your jobs from your phone. Plan the job in phases, keep photos and hours in one place, and always know what&apos;s left to invoice.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center' }}>
              <a
                href={`${APP_URL}/auth?mode=signup`}
                style={{ backgroundColor: COLORS.accent, color: COLORS.bg, padding: '14px 28px', borderRadius: 8, textDecoration: 'none', fontWeight: 700, fontSize: 16, display: 'inline-flex', alignItems: 'center', minHeight: 44 }}
              >
                Start free trial
              </a>
              <span style={{ color: COLORS.textMuted, fontSize: 14 }}>£19 a month · 30-day free trial, no card needed · Cancel any time</span>
            </div>
          </div>

          <div className="wb-hero-phone" style={{ display: 'flex', justifyContent: 'center' }}>
            <PhoneMockup />
          </div>
        </div>
      </section>

      {/* FEATURES */}
      <section id="features" style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 32px 80px' }}>
        <h2 style={{ fontSize: 36, fontWeight: 700, letterSpacing: -1, margin: '0 0 40px', color: COLORS.text }}>
          Everything a job needs, in your pocket
        </h2>
        <div className="wb-features-grid" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 20 }}>
          {[
            { title: 'Plan it in phases', desc: 'Break the job into stages with dates and tick-off steps. Start from ready-made phases for your trade.' },
            { title: 'Photos, diary and hours together', desc: 'Log your day, snap the problem behind the old units and record who worked how long, all on the job.' },
            { title: "Know what's left to invoice", desc: 'Price, costs, variations and payments in one place, so you always know where the money stands.' },
          ].map(f => (
            <div key={f.title} style={{ backgroundColor: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 14, padding: 28 }}>
              <h3 style={{ fontSize: 18, fontWeight: 700, color: COLORS.text, margin: '0 0 10px' }}>{f.title}</h3>
              <p style={{ fontSize: 14, color: COLORS.textSecondary, lineHeight: 1.65, margin: 0 }}>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING */}
      <section id="pricing" style={{ maxWidth: 1200, margin: '0 auto', padding: '40px 32px 96px' }}>
        <h2 style={{ fontSize: 36, fontWeight: 700, letterSpacing: -1, margin: '0 0 40px', color: COLORS.text }}>
          One simple price
        </h2>
        <div style={{ maxWidth: 380, backgroundColor: COLORS.card, border: `1px solid ${COLORS.border}`, borderRadius: 16, padding: 36 }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: COLORS.textSecondary, marginBottom: 10 }}>WorkBench project manager</div>
          <div style={{ fontSize: 48, fontWeight: 700, color: COLORS.text, letterSpacing: -1.5, marginBottom: 4 }}>
            £19<span style={{ fontSize: 17, fontWeight: 500, color: COLORS.textMuted }}>/mo</span>
          </div>
          <div style={{ color: COLORS.accent, fontSize: 13, fontWeight: 700, marginBottom: 20 }}>Founding 100: 20% off for life</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 28 }}>
            <span style={{ color: COLORS.textSecondary, fontSize: 14 }}>✓ 30-day free trial, no card needed</span>
            <span style={{ color: COLORS.textSecondary, fontSize: 14 }}>✓ Cancel any time</span>
          </div>
          <a
            href={`${APP_URL}/auth?mode=signup`}
            style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: 44, backgroundColor: COLORS.accent, color: COLORS.bg, borderRadius: 8, textDecoration: 'none', fontWeight: 700, fontSize: 15 }}
          >
            Start free trial
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{ borderTop: `1px solid ${COLORS.border}`, padding: '28px 32px' }}>
        <div style={{ maxWidth: 1200, margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 16 }}>
          <span style={{ color: COLORS.textMuted, fontSize: 13 }}>© 2027 Toolbelt Software Ltd</span>
          <div style={{ display: 'flex', gap: 24 }}>
            <a href="/privacy" style={{ color: COLORS.textMuted, textDecoration: 'none', fontSize: 13 }}>Privacy</a>
            <a href="/terms" style={{ color: COLORS.textMuted, textDecoration: 'none', fontSize: 13 }}>Terms</a>
            <a href="mailto:toolbeltsoftware@gmail.com" style={{ color: COLORS.textMuted, textDecoration: 'none', fontSize: 13 }}>Contact</a>
          </div>
        </div>
      </footer>

    </main>
  );
}
