export type RiskLevel = 'safe' | 'review' | 'urgent'

export type CallDirection = 'incoming' | 'outgoing' | 'missed'

export interface Child {
  id: string
  name: string
  age: number
  avatarColor: string
  deviceName: string
  lastActiveAt: string
  monitoringEnabled: boolean
  disclosureAcknowledged: boolean
}

export interface Contact {
  id: string
  name: string
  phone: string
  known: boolean
}

export interface CallLog {
  id: string
  childId: string
  contactId: string
  direction: CallDirection
  startedAt: string
  durationSeconds: number
  risk: RiskLevel
  note?: string
}

export interface Message {
  id: string
  sender: 'child' | 'contact'
  body: string
  sentAt: string
  flagged?: boolean
}

export interface Conversation {
  id: string
  childId: string
  contactId: string
  channel: 'sms' | 'imessage' | 'whatsapp'
  lastMessageAt: string
  risk: RiskLevel
  unreadForParent: boolean
  messages: Message[]
}

export interface SafetyAlert {
  id: string
  childId: string
  createdAt: string
  title: string
  detail: string
  risk: RiskLevel
  relatedCallId?: string
  relatedConversationId?: string
  resolved: boolean
}
