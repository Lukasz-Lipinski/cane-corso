import type { Concert } from '@/types/concert.types'

export const concerts: Concert[] = [
  { id: 'demo-01', date: '2027-02-12', city: { pl: 'Warszawa', en: 'Warsaw' }, venue: { pl: 'Sala Demonstracyjna', en: 'Demo Hall' }, country: { pl: 'Polska', en: 'Poland' }, ticketUrl: '#contact', description: { pl: 'Przykładowe wydarzenie. Miejsce i termin nie są oficjalnym koncertem.', en: 'Example event. The venue and date are not an official concert.' } },
  { id: 'demo-02', date: '2027-03-20', city: { pl: 'Berlin', en: 'Berlin' }, venue: { pl: 'Demo Club', en: 'Demo Club' }, country: { pl: 'Niemcy', en: 'Germany' }, ticketUrl: '#contact', description: { pl: 'Przykładowy koncert demonstracyjny.', en: 'Example demonstration show.' } },
]

