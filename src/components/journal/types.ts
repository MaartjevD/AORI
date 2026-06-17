export type JournalTab = 'daily' | 'gratitude' | 'affirmations'

export interface JournalEntry {
  id: string
  title: string
  date: string
  preview: string
}

export interface GratitudeEntry {
  id: string
  period: 'morning' | 'evening'
  date: string
  items: string[]
}

export interface Affirmation {
  id: string
  text: string
}
