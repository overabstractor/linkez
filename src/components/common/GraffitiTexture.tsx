import clsx from 'clsx'

interface GraffitiTextureProps {
  variant?: 'splatter' | 'drip' | 'dots' | 'spray'
  color?: string
  className?: string
  opacity?: number
}

const splatters = [
  // Splatter 1 - asymmetric blob
  <svg key="s1" viewBox="0 0 200 200" className="w-full h-full">
    <circle cx="100" cy="100" r="60" fill="currentColor" />
    <circle cx="145" cy="75" r="20" fill="currentColor" />
    <circle cx="55" cy="130" r="15" fill="currentColor" />
    <circle cx="130" cy="140" r="12" fill="currentColor" />
    <circle cx="65" cy="70" r="18" fill="currentColor" />
    <circle cx="160" cy="110" r="8" fill="currentColor" />
    <circle cx="40" cy="95" r="10" fill="currentColor" />
  </svg>,
]

const drips = [
  <svg key="d1" viewBox="0 0 40 120" className="w-full h-full">
    <path d="M20 0 Q20 0 20 80 Q20 110 20 120 Q15 110 15 95 Q15 80 20 0 Z" fill="currentColor" />
    <circle cx="20" cy="115" r="8" fill="currentColor" />
  </svg>,
]

const dots = [
  <svg key="dt1" viewBox="0 0 200 50" className="w-full h-full">
    {Array.from({ length: 15 }, (_, i) => (
      <circle
        key={i}
        cx={10 + Math.random() * 180}
        cy={10 + Math.random() * 30}
        r={1 + Math.random() * 3}
        fill="currentColor"
      />
    ))}
  </svg>,
]

const sprays = [
  <svg key="sp1" viewBox="0 0 100 100" className="w-full h-full">
    {Array.from({ length: 30 }, (_, i) => {
      const angle = Math.random() * Math.PI * 2
      const dist = Math.random() * 40
      return (
        <circle
          key={i}
          cx={50 + Math.cos(angle) * dist}
          cy={50 + Math.sin(angle) * dist}
          r={0.5 + Math.random() * 2}
          fill="currentColor"
          opacity={0.3 + Math.random() * 0.7}
        />
      )
    })}
  </svg>,
]

const variants = { splatter: splatters, drip: drips, dots, spray: sprays }

export function GraffitiTexture({
  variant = 'splatter',
  color = 'text-neon-purple',
  className,
  opacity = 0.15,
}: GraffitiTextureProps) {
  const elements = variants[variant]
  const element = elements[0]

  return (
    <div
      className={clsx('pointer-events-none select-none', color, className)}
      style={{ opacity }}
      aria-hidden="true"
    >
      {element}
    </div>
  )
}
