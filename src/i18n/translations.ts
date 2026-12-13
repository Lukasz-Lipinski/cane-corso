import type { Language } from '@/types/common.types'
import type { TranslationSchema } from './types'

export const translations: Record<Language, TranslationSchema> = {
  pl: {
    nav: { home: 'Start', about: 'O nas', discography: 'Dyskografia', concerts: 'Koncerty', contact: 'Kontakt' },
    hero: { name: 'CANE CORSO', tagline: 'Modern deathcore w nowym wykonaniu', cta: 'Poznaj zespół', scroll: 'Przewiń w dół' },
    about: {
      title: 'O zespole',
      subtitle: 'Brutalna energia. Precyzyjne rzemiosło.',
      history: 'Odkryj nowy wymiar deathcore\'a z Cane Corso',
      music: 'Cane Corso to deathcore założony w lipcy 2026 roku z inicjatywy Jana Piszczocha oraz Łukasza Lipińskiego, którzy grali wcześniej razem w Far From Grace. Niedługo skład uzupełnił Jakub Hamkało zasiadając na perkusji. Jeszcze tego samego roku zespół nagrał i wydał debiutancki numer "Devil\'s Horns" promujący debutancki album "Nucleus".',
      more: 'Poznaj nas',
      modalTitle: 'O Cane Corso',
      modalText: 'Nisko strojone gitary i brutalne riffy, połączone z dynamiczną, rytmiczną perkusją, tworzą wyjątkowo ciężkie brzmienie pełne groove’u. Całość dopełniają sample i elektroniczne efekty, kontrastujące z chwytliwymi partiami gitary prowadzącej. Muzyczną całość uzupełnia połączenie niskich, gutturalnych growli, wysokich screamów oraz melodyjnego śpiewu, nadające kompozycjom różnorodności i charakterystycznej dynamiki.',
      lineupTitle: 'Skład zespołu',
      members: [
        { name: 'Łukasz Lipiński', role: 'Wokal' },
        { name: 'Jan Piszczoch', role: 'Gitara' },
        { name: 'Jakub Hamkało', role: 'Perkusja' },
      ],
    },
    discography: { title: 'Dyskografia', subtitle: 'Albumy i epizody dźwiękowej ekspedycji.', demoLabel: 'Materiał demonstracyjny', listen: 'Słuchaj' },
    concerts: { title: 'Koncerty', subtitle: 'Najbliższe wydarzenia', demoLabel: 'Lista koncertów', details: 'Szczegóły', tickets: 'Bilety' },
    contact: { title: 'Kontakt', subtitle: 'Zacznij rozmowę lub otwórz kanał współpracy.', emailLabel: 'E-mail', socialLabel: 'Media społecznościowe' },
    footer: { rights: 'Wszelkie prawa zastrzeżone.', backToTop: 'Wróć na górę' },
    common: { close: 'Zamknij', openMenu: 'Otwórz menu', closeMenu: 'Zamknij menu' },
  },
  en: {
    nav: { home: 'Home', about: 'About', discography: 'Discography', concerts: 'Concerts', contact: 'Contact' },
    hero: { name: 'CANE CORSO', tagline: 'Modern deathcore, reimagined', cta: 'Meet the band', scroll: 'Scroll down' },
    about: {
      title: 'About the band',
      subtitle: 'Brutal energy. Precise craftsmanship.',
      history: 'Discover a new dimension of deathcore with Cane Corso.',
      music: 'Cane Corso is a deathcore band founded in July 2026 by Jan Piszczoch and Łukasz Lipiński, who previously played together in Far From Grace. Jakub Hamkało soon joined the lineup on drums. Later that same year, the band recorded and released its debut track, "Devil\'s Horns," to promote its debut album, "Nucleus."',
      more: 'Get to know us',
      modalTitle: 'About Cane Corso',
      modalText: 'Low-tuned guitars and brutal riffs, combined with dynamic, rhythmic drumming, create an exceptionally heavy sound full of groove. Samples and electronic effects round out the sound, contrasting with catchy lead guitar parts. The sound is further enriched by deep guttural growls, high screams and melodic singing, giving the compositions variety and a distinctive dynamic.',
      lineupTitle: 'Band lineup',
      members: [
        { name: 'Jan Piszczoch', role: 'Vocals' },
        { name: 'Łukasz Lipiński', role: 'Guitar' },
        { name: 'Jakub Hamkało', role: 'Drums' },
      ],
    },
    discography: { title: 'Discography', subtitle: 'Albums and chapters in a sonic expedition.', demoLabel: 'Demo material', listen: 'Listen' },
    concerts: { title: 'Concerts', subtitle: 'Upcoming events', demoLabel: 'Concert listings', details: 'Details', tickets: 'Tickets' },
    contact: { title: 'Contact', subtitle: 'Start a conversation or open a collaboration channel.', emailLabel: 'Email', socialLabel: 'Social media' },
    footer: { rights: 'All rights reserved.', backToTop: 'Back to top' },
    common: { close: 'Close', openMenu: 'Open menu', closeMenu: 'Close menu' },
  },
}

