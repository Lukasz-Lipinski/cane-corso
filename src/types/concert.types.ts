export interface Concert {
  id: string
  date: string
  city: Record<'pl' | 'en', string>
  venue: Record<'pl' | 'en', string>
  country: Record<'pl' | 'en', string>
  ticketUrl: string
  description: Record<'pl' | 'en', string>
}

