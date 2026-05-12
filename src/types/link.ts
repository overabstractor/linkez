export interface Link {
  id: string
  title: string
  url: string
  icon?: string
  description?: string
  order: number
  isActive: boolean
  clicks: number
}
