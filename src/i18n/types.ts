export interface TranslationSchema {
  nav: { home: string; about: string; discography: string; concerts: string; contact: string }
  hero: { name: string; tagline: string; cta: string; scroll: string }
  about: {
    title: string
    subtitle: string
    history: string
    music: string
    more: string
    modalTitle: string
    modalText: string
    lineupTitle: string
    members: { name: string; role: string }[]
  }
  discography: { title: string; subtitle: string; demoLabel: string; listen: string; emptyMessage: string }
  errorPage: {
    systemAlert: string
    errorCode: string
    signalLost: string
    connectionInterrupted: string
    subtitle: string
    description: string
    connectionStatus: string
    offline: string
    technical: string
    retry: string
    homepage: string
    footer: string
  }
  concerts: { title: string; subtitle: string; demoLabel: string; details: string; tickets: string }
  contact: { title: string; subtitle: string; emailLabel: string; socialLabel: string }
  footer: { rights: string; backToTop: string }
  common: { close: string; openMenu: string; closeMenu: string }
}

