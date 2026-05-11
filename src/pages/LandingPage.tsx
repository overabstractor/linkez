import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Link2, BarChart3, Radio, Palette, Smartphone, Bell,
  ArrowRight, Eye, Zap, Shield, Check,
} from 'lucide-react'
import { ThemeToggle } from '@/components/common/ThemeToggle'

const features = [
  {
    icon: Radio,
    title: 'Live Streaming',
    desc: 'Auto-embed Twitch, YouTube, or Kick the moment you go live. Your audience always knows.',
    accent: '#9146FF',
  },
  {
    icon: BarChart3,
    title: 'Deep Analytics',
    desc: 'Real-time views, click-through rates, device breakdowns. Know your audience intimately.',
    accent: '#E8FF47',
  },
  {
    icon: Palette,
    title: 'Full Customization',
    desc: 'Choose your accent color and card style. Make every element unmistakably yours.',
    accent: '#06b6d4',
  },
  {
    icon: Link2,
    title: 'Unlimited Links',
    desc: 'Add as many links as you need. Reorder them with drag & drop. Enable or disable in one click.',
    accent: '#f97316',
  },
  {
    icon: Bell,
    title: 'Go-Live Alerts',
    desc: 'Notify your followers instantly when you start streaming. Keep them in the loop.',
    accent: '#E8FF47',
  },
  {
    icon: Smartphone,
    title: 'Mobile-First',
    desc: 'Designed to look incredible on every screen. Optimized for the Instagram bio link.',
    accent: '#06b6d4',
  },
]

const steps = [
  { n: '01', title: 'Create your account', desc: 'Sign up in seconds. No credit card required.' },
  { n: '02', title: 'Add your links', desc: 'Paste your URLs — we detect the platform and icon automatically.' },
  { n: '03', title: 'Share everywhere', desc: 'One link for your entire digital presence. Put it in your bio.' },
]

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-50px' } as const,
}

function PhoneMockup() {
  const mockLinks = [
    { name: 'Watch on Twitch', color: '#9146FF', emoji: '🎮' },
    { name: 'Latest YouTube', color: '#FF0000', emoji: '▶' },
    { name: 'Join Discord', color: '#5865F2', emoji: '💬' },
    { name: 'My Portfolio', color: '#E8FF47', emoji: '✦' },
  ]

  return (
    <div className="relative flex items-center justify-center py-10">
      {/* Ambient glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(ellipse at 50% 55%, rgba(232,255,71,0.07) 0%, rgba(0,212,255,0.04) 45%, transparent 70%)',
          filter: 'blur(32px)',
          transform: 'scale(1.3)',
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        className="relative w-[248px]"
      >
        {/* Phone shell */}
        <div
          className="rounded-[2.6rem] overflow-hidden"
          style={{
            background: '#0c0c0c',
            border: '1.5px solid rgba(255,255,255,0.07)',
            boxShadow: '0 48px 96px rgba(0,0,0,0.75), 0 0 0 1px rgba(255,255,255,0.025), inset 0 1px 0 rgba(255,255,255,0.05)',
          }}
        >
          {/* Dynamic island */}
          <div className="flex justify-center pt-3.5 pb-0.5">
            <div
              className="w-[88px] h-[26px] rounded-full flex items-center justify-center gap-2"
              style={{ background: '#000' }}
            >
              <div className="w-2 h-2 rounded-full" style={{ background: '#1a1a1a' }} />
              <div className="w-3.5 h-3.5 rounded-full" style={{ background: '#1a1a1a' }} />
            </div>
          </div>

          {/* Status bar */}
          <div
            className="flex justify-between px-6 pb-2 text-[9px] font-medium"
            style={{ color: 'rgba(255,255,255,0.22)' }}
          >
            <span>9:41</span>
            <span>●●●</span>
          </div>

          {/* Profile content */}
          <div className="px-3.5 pb-8">
            {/* Header */}
            <div className="text-center py-4">
              <div
                className="w-[54px] h-[54px] rounded-full mx-auto mb-3 flex items-center justify-center"
                style={{
                  background: 'linear-gradient(135deg, #1e1e1e, #262626)',
                  border: '2px solid rgba(232,255,71,0.25)',
                  boxShadow: '0 0 20px rgba(232,255,71,0.08)',
                  fontSize: '22px',
                }}
              >
                🎮
              </div>
              <div className="font-heading font-bold text-[12.5px] text-white leading-tight">
                Alex Rivera
              </div>
              <div
                className="text-[9.5px] mt-0.5 leading-tight"
                style={{ color: 'rgba(255,255,255,0.35)' }}
              >
                Streamer · Digital Artist
              </div>
              <div
                className="inline-flex items-center gap-1 mt-2 px-2.5 py-0.5 rounded-full"
                style={{
                  background: 'rgba(239,68,68,0.12)',
                  border: '1px solid rgba(239,68,68,0.25)',
                  fontSize: '8px',
                  fontWeight: 700,
                  letterSpacing: '0.08em',
                  color: '#ef4444',
                }}
              >
                <span
                  className="w-1.5 h-1.5 rounded-full animate-pulse-glow"
                  style={{ background: '#ef4444' }}
                />
                LIVE NOW
              </div>
            </div>

            {/* Links */}
            <div className="flex flex-col gap-1.5">
              {mockLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.45 + i * 0.07, duration: 0.35 }}
                  className="rounded-xl px-3 py-2.5 flex items-center gap-2.5"
                  style={{
                    background: 'rgba(255,255,255,0.03)',
                    border: '1px solid rgba(255,255,255,0.05)',
                  }}
                >
                  <div
                    className="w-6 h-6 rounded-lg shrink-0 flex items-center justify-center"
                    style={{
                      background: `${link.color}1a`,
                      fontSize: '11px',
                    }}
                  >
                    {link.emoji}
                  </div>
                  <span
                    className="text-[10.5px] font-medium flex-1 truncate"
                    style={{ color: 'rgba(255,255,255,0.65)' }}
                  >
                    {link.name}
                  </span>
                  <div
                    className="w-2.5 h-2.5 rounded shrink-0"
                    style={{ background: 'rgba(255,255,255,0.05)' }}
                  />
                </motion.div>
              ))}
            </div>

            {/* Branding */}
            <div className="text-center mt-4">
              <span
                style={{
                  fontSize: '7.5px',
                  fontWeight: 600,
                  letterSpacing: '0.18em',
                  color: 'rgba(255,255,255,0.13)',
                }}
              >
                POWERED BY LINKEZ
              </span>
            </div>
          </div>
        </div>

        {/* Floating stat — top right */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6, x: 12 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ delay: 0.85, duration: 0.45, type: 'spring', stiffness: 260 }}
          className="absolute -top-1 -right-14 px-3 py-2.5 rounded-2xl"
          style={{
            background: 'rgba(10,10,10,0.92)',
            border: '1px solid rgba(255,255,255,0.07)',
            backdropFilter: 'blur(14px)',
            boxShadow: '0 8px 28px rgba(0,0,0,0.55)',
          }}
        >
          <div
            className="text-[9px] font-medium mb-0.5"
            style={{ color: 'rgba(255,255,255,0.35)' }}
          >
            Today
          </div>
          <div className="font-heading font-bold text-sm" style={{ color: '#22c55e' }}>
            +247 views
          </div>
        </motion.div>

        {/* Floating stat — bottom left */}
        <motion.div
          initial={{ opacity: 0, scale: 0.6, x: -12 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ delay: 1.05, duration: 0.45, type: 'spring', stiffness: 260 }}
          className="absolute bottom-20 -left-14 px-3 py-2.5 rounded-2xl"
          style={{
            background: 'rgba(10,10,10,0.92)',
            border: '1px solid rgba(255,255,255,0.07)',
            backdropFilter: 'blur(14px)',
            boxShadow: '0 8px 28px rgba(0,0,0,0.55)',
          }}
        >
          <div
            className="text-[9px] font-medium mb-0.5"
            style={{ color: 'rgba(255,255,255,0.35)' }}
          >
            Click rate
          </div>
          <div className="font-heading font-bold text-sm text-white">38.4%</div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-base overflow-hidden">

      {/* ── Ambient background ───────────────────────── */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[700px]"
          style={{
            background: 'radial-gradient(ellipse at 50% 0%, rgba(232,255,71,0.04) 0%, transparent 60%)',
          }}
        />
        <div
          className="absolute top-1/3 -right-48 w-[600px] h-[600px]"
          style={{
            background: 'radial-gradient(circle, rgba(6,182,212,0.025) 0%, transparent 70%)',
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-[500px] h-[500px]"
          style={{
            background: 'radial-gradient(circle, rgba(168,85,247,0.025) 0%, transparent 70%)',
          }}
        />
        {/* Subtle grid */}
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              'linear-gradient(var(--grid-line) 1px, transparent 1px), linear-gradient(90deg, var(--grid-line) 1px, transparent 1px)',
            backgroundSize: '72px 72px',
          }}
        />
        {/* Grain */}
        <div
          className="absolute inset-0 opacity-[0.018]"
          style={{
            backgroundImage:
              "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E\")",
            backgroundRepeat: 'repeat',
            backgroundSize: '200px',
          }}
        />
      </div>

      {/* ── Nav ─────────────────────────────────────── */}
      <nav className="relative z-20 flex items-center justify-between max-w-6xl mx-auto px-6 py-5">
        <div className="flex items-center gap-2.5">
          <div
            className="w-7 h-7 rounded-lg flex items-center justify-center"
            style={{
              background: '#E8FF47',
              boxShadow: '0 0 14px rgba(232,255,71,0.35)',
            }}
          >
            <Link2 size={14} style={{ color: '#080808' }} strokeWidth={2.5} />
          </div>
          <span className="font-graffiti font-bold text-base text-text-primary tracking-tight">
            Linkez
          </span>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Link to="/admin">
            <button className="px-4 py-2 text-sm font-medium text-text-secondary hover:text-text-primary transition-colors rounded-lg"
              style={{ background: 'transparent' }}
            >
              Sign in
            </button>
          </Link>
          <Link to="/admin">
            <button
              className="px-4 py-2 rounded-full text-sm font-semibold transition-all duration-200 hover:opacity-90 active:scale-95"
              style={{
                background: '#E8FF47',
                color: '#080808',
                boxShadow: '0 0 0 1px rgba(232,255,71,0.25), 0 4px 14px rgba(232,255,71,0.15)',
              }}
            >
              Get started free
            </button>
          </Link>
        </div>
      </nav>

      {/* ── Hero ────────────────────────────────────── */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pt-10 md:pt-16 pb-6">
        <div className="grid md:grid-cols-2 gap-8 md:gap-12 items-center">

          {/* Left — Copy */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Badge */}
            <div
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-semibold mb-7"
              style={{
                background: 'var(--badge-bg)',
                border: '1px solid var(--badge-border)',
                color: 'var(--badge-text)',
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: 'var(--badge-text)', boxShadow: 'var(--badge-dot-shadow)' }}
              />
              The link-in-bio that actually scales with you
            </div>

            {/* Headline */}
            <h1
              className="font-graffiti font-extrabold leading-[1.04] tracking-tight text-text-primary mb-6"
              style={{ fontSize: 'clamp(2.75rem, 6vw, 4.5rem)' }}
            >
              One link.
              <br />
              <span className="accent-text-gradient">
                Your whole world.
              </span>
            </h1>

            {/* Subtext */}
            <p className="text-text-secondary text-lg leading-relaxed mb-9 max-w-[420px]">
              Links, streams, and analytics unified in a single page that represents{' '}
              <em className="not-italic text-text-primary font-medium">you</em> — not a generic template.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 items-center mb-10">
              <Link to="/admin">
                <button
                  className="flex items-center gap-2 px-6 py-3 rounded-full font-semibold text-sm transition-all duration-200 hover:opacity-90 active:scale-95"
                  style={{
                    background: '#E8FF47',
                    color: '#080808',
                    boxShadow: '0 0 0 1px rgba(232,255,71,0.35), 0 8px 28px rgba(232,255,71,0.2)',
                  }}
                >
                  Create your Linkez — free
                  <ArrowRight size={15} strokeWidth={2.5} />
                </button>
              </Link>
              <a href="/overabstractor">
                <button
                  className="flex items-center gap-2 px-6 py-3 rounded-full font-medium text-sm transition-all duration-200"
                  style={{
                    background: 'var(--ghost-btn-bg)',
                    border: '1px solid var(--ghost-btn-border)',
                    color: 'var(--ghost-btn-text)',
                  }}
                >
                  <Eye size={14} />
                  See a live example
                </button>
              </a>
            </div>

            {/* Mini stats */}
            <div className="flex gap-8 flex-wrap">
              {[
                { value: '0%', label: 'Transaction fees' },
                { value: '< 1s', label: 'Load time' },
                { value: '∞', label: 'Links' },
              ].map(({ value, label }) => (
                <div key={label}>
                  <div className="font-graffiti font-extrabold text-2xl text-text-primary leading-none">
                    {value}
                  </div>
                  <div className="text-xs text-text-muted mt-1">{label}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — Phone mockup */}
          <div className="flex justify-center md:justify-end">
            <PhoneMockup />
          </div>
        </div>
      </section>

      {/* ── Platform support strip ───────────────────── */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 py-8">
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.5 }}
          className="rounded-2xl px-7 py-4 flex items-center gap-5 overflow-hidden flex-wrap"
          style={{
            background: 'var(--surface-card)',
            border: '1px solid var(--surface-card-border)',
          }}
        >
          <span className="text-[10px] font-semibold uppercase tracking-widest shrink-0 text-text-muted">
            Supports
          </span>
          {[
            'Twitch', 'YouTube', 'Instagram', 'TikTok', 'Discord',
            'Spotify', 'GitHub', 'Kick', 'X', 'Patreon', '+ more',
          ].map((p) => (
            <span key={p} className="text-sm text-text-muted hover:text-text-secondary transition-colors">
              {p}
            </span>
          ))}
        </motion.div>
      </section>

      {/* ── Features ────────────────────────────────── */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 py-12">
        <motion.div {...fadeUp} transition={{ duration: 0.55 }} className="mb-12">
          <h2
            className="font-graffiti font-extrabold tracking-tight text-text-primary mb-3"
            style={{ fontSize: 'clamp(1.9rem, 4vw, 2.75rem)' }}
          >
            Everything your audience needs.
          </h2>
          <p className="text-text-secondary text-lg max-w-lg">
            Built for creators who want more than a basic list of URLs.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {features.map(({ icon: Icon, title, desc, accent }, i) => (
            <motion.div
              key={title}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.06, duration: 0.45 }}
              className="group rounded-2xl p-6 cursor-default transition-all duration-300"
              style={{
                background: 'var(--surface-card)',
                border: '1px solid var(--surface-card-border)',
              }}
              onMouseEnter={(e) => {
                const el = e.currentTarget as HTMLDivElement
                el.style.background = 'var(--surface-card-hover)'
                el.style.borderColor = `${accent}28`
              }}
              onMouseLeave={(e) => {
                const el = e.currentTarget as HTMLDivElement
                el.style.background = 'var(--surface-card)'
                el.style.borderColor = 'var(--surface-card-border)'
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
                style={{ background: `${accent}14`, color: accent }}
              >
                <Icon size={19} strokeWidth={1.75} />
              </div>
              <h3 className="font-graffiti font-bold text-base text-text-primary mb-2">
                {title}
              </h3>
              <p className="text-sm text-text-secondary leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── How it works ────────────────────────────── */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 py-12">
        <motion.div {...fadeUp} transition={{ duration: 0.55 }} className="mb-12">
          <h2
            className="font-graffiti font-extrabold tracking-tight text-text-primary"
            style={{ fontSize: 'clamp(1.9rem, 4vw, 2.75rem)' }}
          >
            Up in 60 seconds.
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-10">
          {steps.map(({ n, title, desc }, i) => (
            <motion.div
              key={n}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.12, duration: 0.45 }}
            >
              <div
                className="font-graffiti font-extrabold text-[4.5rem] leading-none mb-5 select-none text-border-light"
              >
                {n}
              </div>
              <h3 className="font-graffiti font-semibold text-lg text-text-primary mb-2">
                {title}
              </h3>
              <p className="text-text-secondary text-sm leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────── */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-20 pt-4">
        <motion.div
          {...fadeUp}
          transition={{ duration: 0.55 }}
          className="rounded-3xl px-10 py-14 md:py-16 text-center overflow-hidden relative"
          style={{
            background: 'var(--cta-bg)',
            border: '1px solid var(--cta-border)',
          }}
        >
          {/* Decorative glow */}
          <div
            className="absolute top-0 right-0 w-72 h-72 pointer-events-none"
            style={{ background: 'var(--cta-glow)' }}
          />

          <h2
            className="font-graffiti font-extrabold tracking-tight text-text-primary mb-4 relative z-10"
            style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
          >
            Ready to stand out?
          </h2>
          <p className="text-text-secondary text-lg mb-9 max-w-sm mx-auto relative z-10">
            Stop settling for generic. Build something that actually looks like you.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 relative z-10">
            <Link to="/admin">
              <button
                className="flex items-center gap-2 px-8 py-3.5 rounded-full font-semibold transition-all duration-200 hover:opacity-90 active:scale-95"
                style={{
                  background: '#E8FF47',
                  color: '#080808',
                  fontSize: '15px',
                  boxShadow: '0 0 0 1px rgba(232,255,71,0.4), 0 10px 36px rgba(232,255,71,0.25)',
                }}
              >
                <Zap size={17} strokeWidth={2.5} />
                Get started — it's free
              </button>
            </Link>

            <div className="flex items-center gap-4 text-text-muted text-sm flex-wrap justify-center">
              {['No credit card', 'Unlimited links', 'Always free'].map((item) => (
                <span key={item} className="flex items-center gap-1.5">
                  <Check size={12} style={{ color: 'rgba(255,255,255,0.3)' }} />
                  {item}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── Footer ──────────────────────────────────── */}
      <footer
        className="relative z-10 py-8"
        style={{ borderTop: '1px solid var(--surface-card-border)' }}
      >
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div
              className="w-5 h-5 rounded-md flex items-center justify-center"
              style={{ background: '#E8FF47' }}
            >
              <Link2 size={10} style={{ color: '#080808' }} strokeWidth={2.5} />
            </div>
            <span className="font-graffiti text-sm font-semibold text-text-muted">Linkez</span>
          </div>

          <div className="flex items-center gap-5 text-sm text-text-muted">
            <a href="/overabstractor" className="hover:text-text-secondary transition-colors">
              Demo
            </a>
            <Link to="/admin" className="hover:text-text-secondary transition-colors">
              Sign In
            </Link>
          </div>

          <div className="flex items-center gap-1.5 text-text-muted text-xs">
            <Shield size={11} />
            <span>Privacy-first · No third-party tracking</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
