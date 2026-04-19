import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { NeonText } from '@/components/common/NeonText'
import { Button } from '@/components/common/Button'
import { GraffitiTexture } from '@/components/common/GraffitiTexture'
import {
  Link2, BarChart3, Bell, Radio, Palette, Smartphone,
  Zap, ArrowRight, Sparkles, Shield, Eye, MousePointerClick,
  Layers, Globe, ChevronRight,
} from 'lucide-react'

const features = [
  { icon: Link2, title: 'Unlimited Links', desc: 'All your important links in one beautiful page. No limits.', color: 'text-neon-purple' },
  { icon: Radio, title: 'Live Streaming', desc: 'Embed your Twitch, YouTube or Kick stream when you go live.', color: 'text-neon-magenta' },
  { icon: BarChart3, title: 'Built-in Analytics', desc: 'Track views, clicks, devices and traffic sources. No third-party tools.', color: 'text-neon-cyan' },
  { icon: Palette, title: 'Your Style', desc: 'Custom colors, graffiti vibes, and a design that screams you.', color: 'text-neon-lime' },
  { icon: Smartphone, title: 'Mobile Perfect', desc: 'Looks incredible on every screen. Designed mobile-first.', color: 'text-neon-orange' },
  { icon: Bell, title: 'Go Live Alerts', desc: 'Notify your audience instantly when you start streaming.', color: 'text-neon-purple' },
]

const stats = [
  { icon: Eye, value: 'Real-time', label: 'Analytics' },
  { icon: MousePointerClick, value: '0%', label: 'Transaction fees' },
  { icon: Layers, value: '∞', label: 'Links' },
  { icon: Globe, value: '< 1s', label: 'Load time' },
]

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
}

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-base overflow-hidden">
      {/* Background decorations */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-20 -left-20 w-96 h-96">
          <GraffitiTexture variant="splatter" color="text-neon-purple" opacity={0.03} />
        </div>
        <div className="absolute top-1/2 -right-32 w-72 h-72">
          <GraffitiTexture variant="spray" color="text-neon-magenta" opacity={0.04} />
        </div>
        <div className="absolute bottom-40 left-1/4 w-48 h-48">
          <GraffitiTexture variant="dots" color="text-neon-cyan" opacity={0.05} />
        </div>
        {/* Gradient orbs */}
        <div className="absolute top-32 right-1/4 w-[500px] h-[500px] bg-neon-purple/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-20 left-1/3 w-[400px] h-[400px] bg-neon-magenta/5 rounded-full blur-[100px]" />
      </div>

      {/* ── Nav ─────────────────────────────────────────── */}
      <nav className="relative z-10 flex items-center justify-between max-w-6xl mx-auto px-6 py-5">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-neon-purple flex items-center justify-center">
            <Link2 size={16} className="text-white" />
          </div>
          <span className="font-graffiti text-xl text-text-primary">Linkez</span>
        </div>
        <div className="flex items-center gap-3">
          <Link to="/admin">
            <Button variant="ghost" size="sm">Sign In</Button>
          </Link>
          <Link to="/admin">
            <Button variant="primary" size="sm">Get Started</Button>
          </Link>
        </div>
      </nav>

      {/* ── Hero ────────────────────────────────────────── */}
      <section className="relative z-10 max-w-5xl mx-auto px-6 pt-16 md:pt-24 pb-24 text-center">
        <motion.div {...fadeUp} transition={{ duration: 0.8 }}>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-neon-purple/10 border border-neon-purple/20 text-neon-purple text-sm mb-8">
            <Sparkles size={14} />
            <span>The link-in-bio for creators who dare to be different</span>
          </div>

          <h1 className="font-graffiti text-5xl sm:text-6xl md:text-8xl leading-[1.1] mb-6 tracking-tight">
            <span className="text-text-primary">One link.</span>
            <br />
            <NeonText color="magenta" as="span">Every</NeonText>{' '}
            <NeonText color="cyan" as="span">thing.</NeonText>
          </h1>

          <p className="text-text-secondary text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            Your links, your streams, your analytics — all in one page that
            actually looks like <em className="text-neon-lime not-italic font-semibold">you</em>.
          </p>

          <div className="flex items-center justify-center gap-4 flex-wrap">
            <Link to="/admin">
              <Button variant="primary" size="lg" icon={<ArrowRight size={18} />}>
                Create your Linkez — free
              </Button>
            </Link>
            <a href="/overabstractor">
              <Button variant="neon" neonColor="cyan" size="lg" icon={<Eye size={18} />}>
                See it in action
              </Button>
            </a>
          </div>
        </motion.div>
      </section>

      {/* ── Stats bar ───────────────────────────────────── */}
      <section className="relative z-10 max-w-4xl mx-auto px-6 pb-20">
        <motion.div {...fadeUp} transition={{ duration: 0.6, delay: 0.2 }}
          className="glass rounded-2xl p-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map(({ icon: Icon, value, label }) => (
            <div key={label} className="text-center">
              <Icon size={20} className="text-neon-purple mx-auto mb-2" />
              <p className="text-2xl font-bold text-text-primary">{value}</p>
              <p className="text-xs text-text-muted">{label}</p>
            </div>
          ))}
        </motion.div>
      </section>

      {/* ── Features ────────────────────────────────────── */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-24">
        <motion.div {...fadeUp} className="text-center mb-16">
          <NeonText as="h2" color="lime" graffiti className="text-3xl md:text-4xl mb-3">
            Everything you need
          </NeonText>
          <p className="text-text-muted text-lg">No compromises. No hidden fees.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {features.map(({ icon: Icon, title, desc, color }, i) => (
            <motion.div key={title}
              initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.08 }}
              className="glass rounded-xl p-6 hover:bg-white/[0.04] transition-all duration-300 group"
            >
              <div className={`w-11 h-11 rounded-xl bg-surface-elevated flex items-center justify-center mb-4 ${color} group-hover:scale-110 transition-transform`}>
                <Icon size={20} />
              </div>
              <h3 className="font-semibold text-lg mb-1.5">{title}</h3>
              <p className="text-sm text-text-muted leading-relaxed">{desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── How it works ────────────────────────────────── */}
      <section className="relative z-10 max-w-4xl mx-auto px-6 pb-24">
        <motion.div {...fadeUp} className="text-center mb-12">
          <NeonText as="h2" color="cyan" graffiti className="text-3xl md:text-4xl mb-3">
            3 steps. 60 seconds.
          </NeonText>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {[
            { step: '01', title: 'Sign up', desc: 'Create your account in seconds.', color: 'text-neon-purple' },
            { step: '02', title: 'Add your links', desc: 'Drop in your socials, streams, and anything else.', color: 'text-neon-magenta' },
            { step: '03', title: 'Share your Linkez', desc: 'One URL for everything. Put it in your bio.', color: 'text-neon-cyan' },
          ].map(({ step, title, desc, color }, i) => (
            <motion.div key={step}
              initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }} transition={{ delay: i * 0.15 }}
              className="flex gap-4 items-start"
            >
              <span className={`font-graffiti text-4xl ${color} opacity-40 shrink-0`}>{step}</span>
              <div>
                <h3 className="font-semibold mb-1">{title}</h3>
                <p className="text-sm text-text-muted">{desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ── CTA ─────────────────────────────────────────── */}
      <section className="relative z-10 max-w-3xl mx-auto px-6 pb-20">
        <motion.div {...fadeUp}
          className="glass rounded-2xl p-10 md:p-14 text-center relative overflow-hidden"
        >
          <div className="absolute -top-8 -right-8 w-32 h-32 opacity-10">
            <GraffitiTexture variant="splatter" color="text-neon-magenta" />
          </div>

          <NeonText as="h2" color="purple" graffiti className="text-3xl md:text-4xl mb-4">
            Ready to stand out?
          </NeonText>
          <p className="text-text-secondary text-lg mb-8 max-w-md mx-auto">
            Stop blending in with generic link pages. Create something that actually represents you.
          </p>
          <Link to="/admin">
            <Button variant="primary" size="lg" icon={<Zap size={18} />}>
              Get started — it's free
            </Button>
          </Link>
        </motion.div>
      </section>

      {/* ── Footer ──────────────────────────────────────── */}
      <footer className="relative z-10 border-t border-border py-8">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded bg-neon-purple flex items-center justify-center">
              <Link2 size={12} className="text-white" />
            </div>
            <span className="font-graffiti text-sm text-text-muted">Linkez</span>
          </div>
          <div className="flex items-center gap-6 text-sm text-text-muted">
            <a href="/overabstractor" className="hover:text-text-secondary transition-colors">Demo</a>
            <Link to="/admin" className="hover:text-text-secondary transition-colors">Sign In</Link>
          </div>
          <div className="flex items-center gap-2 text-text-muted text-xs">
            <Shield size={12} />
            <span>Built with privacy in mind</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
