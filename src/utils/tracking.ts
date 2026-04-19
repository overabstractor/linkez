import type { VisitorMetadata } from '@/types/analytics'

export function getVisitorMetadata(): VisitorMetadata {
  const ua = navigator.userAgent

  return {
    referrer: document.referrer || 'direct',
    device: getDeviceType(),
    browser: getBrowser(ua),
    os: getOS(ua),
    utmSource: getUrlParam('utm_source') || undefined,
    utmMedium: getUrlParam('utm_medium') || undefined,
    utmCampaign: getUrlParam('utm_campaign') || undefined,
    visitorId: getVisitorId(),
  }
}

function getDeviceType(): string {
  const width = window.innerWidth
  if (width < 768) return 'mobile'
  if (width < 1024) return 'tablet'
  return 'desktop'
}

function getBrowser(ua: string): string {
  if (ua.includes('Firefox')) return 'Firefox'
  if (ua.includes('Edg')) return 'Edge'
  if (ua.includes('Chrome')) return 'Chrome'
  if (ua.includes('Safari')) return 'Safari'
  if (ua.includes('Opera') || ua.includes('OPR')) return 'Opera'
  return 'Other'
}

function getOS(ua: string): string {
  if (ua.includes('Windows')) return 'Windows'
  if (ua.includes('Mac')) return 'macOS'
  if (ua.includes('Linux')) return 'Linux'
  if (ua.includes('Android')) return 'Android'
  if (ua.includes('iPhone') || ua.includes('iPad')) return 'iOS'
  return 'Other'
}

function getUrlParam(name: string): string | null {
  return new URLSearchParams(window.location.search).get(name)
}

function getVisitorId(): string {
  const existing = sessionStorage.getItem('visitor_id')
  if (existing) return existing

  // Privacy-friendly session hash
  const raw = `${navigator.userAgent}-${screen.width}x${screen.height}-${Intl.DateTimeFormat().resolvedOptions().timeZone}`
  let hash = 0
  for (let i = 0; i < raw.length; i++) {
    const char = raw.charCodeAt(i)
    hash = ((hash << 5) - hash) + char
    hash |= 0
  }
  const id = Math.abs(hash).toString(36)
  sessionStorage.setItem('visitor_id', id)
  return id
}
