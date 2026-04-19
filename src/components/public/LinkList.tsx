import { AnimatePresence } from 'framer-motion'
import { LinkCard } from './LinkCard'
import type { Link } from '@/types/link'

interface LinkListProps {
  links: Link[]
  userId: string
  cardStyle?: 'glass' | 'solid' | 'outline' | 'graffiti'
  primaryColor?: string
}

export function LinkList({ links, userId, cardStyle, primaryColor }: LinkListProps) {
  if (links.length === 0) {
    return (
      <div className="text-center py-12 text-text-muted">
        <p className="text-lg">No links yet</p>
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-3 w-full">
      <AnimatePresence mode="popLayout">
        {links.map((link, index) => (
          <LinkCard
            key={link.id}
            link={link}
            index={index}
            userId={userId}
            cardStyle={cardStyle}
            primaryColor={primaryColor}
          />
        ))}
      </AnimatePresence>
    </div>
  )
}
