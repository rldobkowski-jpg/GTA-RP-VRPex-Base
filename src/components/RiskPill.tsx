import type { RiskLevel } from '../types'

const labels: Record<RiskLevel, string> = {
  safe: 'Safe',
  review: 'Needs review',
  urgent: 'Urgent',
}

export function RiskPill({ risk }: { risk: RiskLevel }) {
  return <span className={`pill ${risk}`}>{labels[risk]}</span>
}
