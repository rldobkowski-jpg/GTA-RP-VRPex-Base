export function formatDuration(seconds: number): string {
  if (seconds <= 0) return '—'
  const m = Math.floor(seconds / 60)
  const s = seconds % 60
  if (m >= 60) {
    const h = Math.floor(m / 60)
    const rem = m % 60
    return `${h}h ${rem}m`
  }
  return `${m}m ${s.toString().padStart(2, '0')}s`
}

export function initials(name: string): string {
  return name
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('')
}

export function channelLabel(channel: string): string {
  switch (channel) {
    case 'sms':
      return 'SMS'
    case 'imessage':
      return 'iMessage'
    case 'whatsapp':
      return 'WhatsApp'
    default:
      return channel
  }
}
