import type { CallLog, Child, Contact, Conversation, SafetyAlert } from '../types'

export const parentName = 'Alex Rivera'

export const children: Child[] = [
  {
    id: 'child-maya',
    name: 'Maya Rivera',
    age: 14,
    avatarColor: '#2A6F68',
    deviceName: "Maya's iPhone",
    lastActiveAt: '2026-07-24T18:42:00',
    monitoringEnabled: true,
    disclosureAcknowledged: true,
  },
  {
    id: 'child-leo',
    name: 'Leo Rivera',
    age: 11,
    avatarColor: '#3D5A80',
    deviceName: "Leo's Android",
    lastActiveAt: '2026-07-24T17:15:00',
    monitoringEnabled: true,
    disclosureAcknowledged: true,
  },
]

export const contacts: Contact[] = [
  { id: 'c-jordan', name: 'Jordan Lee', phone: '+1 (555) 014-2211', known: true },
  { id: 'c-sam', name: 'Sam Chen', phone: '+1 (555) 019-8840', known: true },
  { id: 'c-grandma', name: 'Grandma Rosa', phone: '+1 (555) 010-4500', known: true },
  { id: 'c-coach', name: 'Coach Patel', phone: '+1 (555) 016-3302', known: true },
  { id: 'c-unknown', name: 'Unknown number', phone: '+1 (555) 028-1199', known: false },
  { id: 'c-riley', name: 'Riley Brooks', phone: '+1 (555) 017-6621', known: true },
]

export const calls: CallLog[] = [
  {
    id: 'call-1',
    childId: 'child-maya',
    contactId: 'c-jordan',
    direction: 'outgoing',
    startedAt: '2026-07-24T18:20:00',
    durationSeconds: 742,
    risk: 'safe',
  },
  {
    id: 'call-2',
    childId: 'child-maya',
    contactId: 'c-unknown',
    direction: 'incoming',
    startedAt: '2026-07-24T16:05:00',
    durationSeconds: 48,
    risk: 'review',
    note: 'Unknown caller — short conversation after school hours.',
  },
  {
    id: 'call-3',
    childId: 'child-leo',
    contactId: 'c-grandma',
    direction: 'incoming',
    startedAt: '2026-07-24T15:40:00',
    durationSeconds: 1260,
    risk: 'safe',
  },
  {
    id: 'call-4',
    childId: 'child-leo',
    contactId: 'c-coach',
    direction: 'outgoing',
    startedAt: '2026-07-24T12:10:00',
    durationSeconds: 185,
    risk: 'safe',
  },
  {
    id: 'call-5',
    childId: 'child-maya',
    contactId: 'c-sam',
    direction: 'missed',
    startedAt: '2026-07-23T21:55:00',
    durationSeconds: 0,
    risk: 'safe',
  },
  {
    id: 'call-6',
    childId: 'child-maya',
    contactId: 'c-riley',
    direction: 'outgoing',
    startedAt: '2026-07-23T19:12:00',
    durationSeconds: 2104,
    risk: 'safe',
  },
  {
    id: 'call-7',
    childId: 'child-leo',
    contactId: 'c-unknown',
    direction: 'incoming',
    startedAt: '2026-07-23T14:22:00',
    durationSeconds: 0,
    risk: 'urgent',
    note: 'Repeated missed calls from an unknown number.',
  },
]

export const conversations: Conversation[] = [
  {
    id: 'conv-1',
    childId: 'child-maya',
    contactId: 'c-jordan',
    channel: 'imessage',
    lastMessageAt: '2026-07-24T18:35:00',
    risk: 'safe',
    unreadForParent: false,
    messages: [
      {
        id: 'm1',
        sender: 'contact',
        body: 'Still on for the science project tonight?',
        sentAt: '2026-07-24T18:30:00',
      },
      {
        id: 'm2',
        sender: 'child',
        body: 'Yes! Mom said I can FaceTime after dinner.',
        sentAt: '2026-07-24T18:32:00',
      },
      {
        id: 'm3',
        sender: 'contact',
        body: 'Cool — I already finished the slides.',
        sentAt: '2026-07-24T18:35:00',
      },
    ],
  },
  {
    id: 'conv-2',
    childId: 'child-maya',
    contactId: 'c-unknown',
    channel: 'sms',
    lastMessageAt: '2026-07-24T16:08:00',
    risk: 'urgent',
    unreadForParent: true,
    messages: [
      {
        id: 'm4',
        sender: 'contact',
        body: 'Hey, is this Maya? We met online. Can you keep this between us?',
        sentAt: '2026-07-24T16:02:00',
        flagged: true,
      },
      {
        id: 'm5',
        sender: 'child',
        body: 'Who is this? I think you have the wrong number.',
        sentAt: '2026-07-24T16:04:00',
      },
      {
        id: 'm6',
        sender: 'contact',
        body: "Don't tell your parents. I just want to chat.",
        sentAt: '2026-07-24T16:08:00',
        flagged: true,
      },
    ],
  },
  {
    id: 'conv-3',
    childId: 'child-leo',
    contactId: 'c-sam',
    channel: 'whatsapp',
    lastMessageAt: '2026-07-24T17:10:00',
    risk: 'safe',
    unreadForParent: false,
    messages: [
      {
        id: 'm7',
        sender: 'child',
        body: 'Want to play soccer after school tomorrow?',
        sentAt: '2026-07-24T17:05:00',
      },
      {
        id: 'm8',
        sender: 'contact',
        body: 'Yeah! My dad can pick us up at 4.',
        sentAt: '2026-07-24T17:10:00',
      },
    ],
  },
  {
    id: 'conv-4',
    childId: 'child-leo',
    contactId: 'c-grandma',
    channel: 'sms',
    lastMessageAt: '2026-07-24T15:50:00',
    risk: 'safe',
    unreadForParent: false,
    messages: [
      {
        id: 'm9',
        sender: 'contact',
        body: 'Loved talking with you today, mi amor.',
        sentAt: '2026-07-24T15:48:00',
      },
      {
        id: 'm10',
        sender: 'child',
        body: 'Love you too Grandma 💚',
        sentAt: '2026-07-24T15:50:00',
      },
    ],
  },
  {
    id: 'conv-5',
    childId: 'child-maya',
    contactId: 'c-riley',
    channel: 'imessage',
    lastMessageAt: '2026-07-23T20:40:00',
    risk: 'review',
    unreadForParent: true,
    messages: [
      {
        id: 'm11',
        sender: 'contact',
        body: 'That party tonight might get wild. You coming?',
        sentAt: '2026-07-23T20:30:00',
        flagged: true,
      },
      {
        id: 'm12',
        sender: 'child',
        body: "I can't — I have a curfew and homework.",
        sentAt: '2026-07-23T20:35:00',
      },
      {
        id: 'm13',
        sender: 'contact',
        body: 'Boring lol. Fine, next time.',
        sentAt: '2026-07-23T20:40:00',
      },
    ],
  },
]

export const alerts: SafetyAlert[] = [
  {
    id: 'alert-1',
    childId: 'child-maya',
    createdAt: '2026-07-24T16:09:00',
    title: 'Secret-keeping request from unknown contact',
    detail:
      'An unknown number asked Maya to keep the conversation private and not tell parents.',
    risk: 'urgent',
    relatedConversationId: 'conv-2',
    resolved: false,
  },
  {
    id: 'alert-2',
    childId: 'child-leo',
    createdAt: '2026-07-23T14:25:00',
    title: 'Repeated calls from unknown number',
    detail: 'Leo received multiple missed calls from +1 (555) 028-1199.',
    risk: 'urgent',
    relatedCallId: 'call-7',
    resolved: false,
  },
  {
    id: 'alert-3',
    childId: 'child-maya',
    createdAt: '2026-07-23T20:41:00',
    title: 'Party invitation after curfew hours',
    detail: 'A message mentioned a late-night party. Maya declined.',
    risk: 'review',
    relatedConversationId: 'conv-5',
    resolved: true,
  },
]

export function getChild(id: string) {
  return children.find((c) => c.id === id)
}

export function getContact(id: string) {
  return contacts.find((c) => c.id === id)
}

export function getCallsForChild(childId?: string) {
  const list = childId ? calls.filter((c) => c.childId === childId) : calls
  return [...list].sort(
    (a, b) => new Date(b.startedAt).getTime() - new Date(a.startedAt).getTime(),
  )
}

export function getConversationsForChild(childId?: string) {
  const list = childId
    ? conversations.filter((c) => c.childId === childId)
    : conversations
  return [...list].sort(
    (a, b) =>
      new Date(b.lastMessageAt).getTime() - new Date(a.lastMessageAt).getTime(),
  )
}

export function getAlertsForChild(childId?: string) {
  const list = childId ? alerts.filter((a) => a.childId === childId) : alerts
  return [...list].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  )
}
