import type { Language } from '@/types/common.types'
import type { TranslationSchema } from './types'

export const translations: Record<Language, TranslationSchema> = {
  pl: {
    nav: { home: 'Start', about: 'O nas', discography: 'Dyskografia', concerts: 'Koncerty', contact: 'Kontakt' },
    hero: { name: 'CANE CORSO', tagline: 'Industrialny metal z ciężarem lądowego pancernika.', cta: 'Poznaj zespół', scroll: 'Przewiń w dół' },
    about: {
      title: 'O zespole',
      subtitle: 'Brutalna energia. Precyzyjne rzemiosło.',
      history: 'Cane Corso to metal zbudowany na kontraście: mechanicznej precyzji i instynktownej sile. Każdy riff ma swój ciężar. Każda cisza — swoje napięcie.',
      music: 'Industrialne faktury, nisko strojone gitary i bezkompromisowy puls składają się na dźwięk, który nie prosi o uwagę. Zajmuje przestrzeń.',
      more: 'Poznaj nasz manifest',
      modalTitle: 'Manifest Cane Corso',
      modalText: 'Nie interesuje nas hałas dla samego hałasu. Szukamy punktu, w którym stal spotyka się z emocją — w riffach, rytmie i scenicznym napięciu. Cane Corso to niezależność, dyscyplina i ciężar, który zostaje z tobą po ostatnim uderzeniu.',
      lineupTitle: 'Źródła ciężaru',
      members: [
        { name: 'Wokal', role: 'Głos / sprzężenie' },
        { name: 'Gitara', role: 'Riffy / tekstura' },
        { name: 'Perkusja', role: 'Uderzenie / tempo' },
      ],
    },
    discography: { title: 'Dyskografia', subtitle: 'Albumy i epizody dźwiękowej ekspedycji.', demoLabel: 'Materiał demonstracyjny', listen: 'Słuchaj' },
    concerts: { title: 'Koncerty', subtitle: 'Najbliższe występy — dane przykładowe.', demoLabel: 'Przykładowa lista koncertów', details: 'Szczegóły', tickets: 'Bilety' },
    contact: { title: 'Kontakt', subtitle: 'Zacznij rozmowę lub otwórz kanał współpracy.', emailLabel: 'E-mail', socialLabel: 'Media społecznościowe' },
    footer: { rights: 'Wszelkie prawa zastrzeżone.', backToTop: 'Wróć na górę' },
    common: { close: 'Zamknij', openMenu: 'Otwórz menu', closeMenu: 'Zamknij menu' },
  },
  en: {
    nav: { home: 'Home', about: 'About', discography: 'Discography', concerts: 'Shows', contact: 'Contact' },
    hero: { name: 'CANE CORSO', tagline: 'Industrial metal with the weight of a battle tank.', cta: 'Meet the band', scroll: 'Scroll down' },
    about: {
      title: 'About',
      subtitle: 'Brutal energy. Precise craftsmanship.',
      history: 'Cane Corso is metal built on contrast: mechanical precision and instinctive force. Every riff carries its own weight. Every silence has its own tension.',
      music: 'Industrial textures, low-tuned guitars and an uncompromising pulse combine into a sound that does not ask for attention. It takes up space.',
      more: 'Read our manifesto',
      modalTitle: 'The Cane Corso manifesto',
      modalText: 'We are not interested in noise for its own sake. We search for the point where steel meets emotion — in riffs, rhythm and stage tension. Cane Corso is independence, discipline and a weight that stays with you after the final hit.',
      lineupTitle: 'Sources of weight',
      members: [
        { name: 'Vocals', role: 'Voice / feedback' },
        { name: 'Guitar', role: 'Riffs / texture' },
        { name: 'Drums', role: 'Impact / tempo' },
      ],
    },
    discography: { title: 'Discography', subtitle: 'Albums from a sonic campaign.', demoLabel: 'Demonstration content', listen: 'Listen' },
    concerts: { title: 'Shows', subtitle: 'Upcoming appearances — demonstration data.', demoLabel: 'Example concert listing', details: 'Details', tickets: 'Tickets' },
    contact: { title: 'Contact', subtitle: 'Start a conversation or open a collaboration channel.', emailLabel: 'Email', socialLabel: 'Social media' },
    footer: { rights: 'All rights reserved.', backToTop: 'Back to top' },
    common: { close: 'Close', openMenu: 'Open menu', closeMenu: 'Close menu' },
  },
}

