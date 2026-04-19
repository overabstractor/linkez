import { motion } from 'framer-motion'
import { Sparkles } from 'lucide-react'

export function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 1 }}
      className="mt-12 pb-8 text-center"
    >
      <a
        href="/"
        className="inline-flex items-center gap-1.5 text-text-muted hover:text-text-secondary transition-colors text-xs"
      >
        <Sparkles size={12} />
        Powered by OverAbstractor Links
      </a>
    </motion.footer>
  )
}
