# Cane Corso — Metal Band Website

Responsywna, jedno­stronicowa aplikacja Vue 3 dla zespołu metalowego. Projekt łączy industrialny, brutalistyczny język wizualny z modułową architekturą i dwujęzycznością PL/EN.

## Cel projektu

Szkielet strony zespołu przygotowany do dalszego rozwoju: sekcje wstępne, dyskografia, koncerty, kontakt, system tłumaczeń i wielokrotnego użycia komponenty UI.

## Technologie

- Vue 3 oraz Composition API
- TypeScript w trybie strict
- Vite
- Vue Router
- Pinia
- CSS3, CSS Variables i `clamp()`
- ESLint, Oxlint i Prettier

## Wymagania

- Node.js zgodny z deklaracją `package.json`: 22.18+ lub 24.12+
- npm

## Instalacja i uruchomienie

Skopiuj `.env.example` do `.env` i uzupełnij konfigurację Sanity:

```env
VITE_SANITY_PROJECT_ID=rsg1wv14
VITE_SANITY_DATASET=production
```

```sh
npm install
npm run dev
```

Budowa i podgląd wersji produkcyjnej:

```sh
npm run build
npm run preview
npm run type-check
npm run lint
```

## Struktura

```text
src/
  assets/styles/
  components/ui/
  components/layout/
  components/sections/
  composables/
  config/
  helpers/
  i18n/
  data/
  models/
  types/
  router/
  views/
  App.vue
  main.ts
public/
.github/agents/vue-developer.agent.md
```

### Główne katalogi

- `assets` — obrazy, ikony i globalny system styli.
- `components/ui` — niezależne podstawowe elementy interfejsu.
- `components/layout` — nawigacja i stopka.
- `components/sections` — sekcje strony One Page.
- `composables` — język, modal, przewijanie i media queries.
- `models` — modele danych używane przez komponenty, widoki, composables i serwisy.
- `config` — konfiguracja oraz współdzielone stałe i gotowe obiekty, w tym formatery dat; umieszczaj tu ustawienia i obiekty bez logiki przekształcającej dane.
- `helpers` — funkcje mapujące, przekształcające lub rzutujące dane dla komponentów, widoków, composables i serwisów; korzystają z konfiguracji z `config`, zamiast przechowywać ją lokalnie.
- `i18n` — słownik i typy tłumaczeń.
- `data` — przykładowe dane albumów, koncertów i social media.
- `types` — modele TypeScript.
- `router` — trasy aplikacji; błędy pobierania danych przekierowują do widoku `SIGNAL LOST`.
- `views` — widoki aplikacji.

## Komponenty UI

- `BaseButton` — warianty `primary`, `secondary`, `outline`; rozmiary `sm`, `md`, `lg`; propsy `disabled` i `type`.
- `BaseLink` — wewnętrzne i zewnętrzne linki, warianty `default` i `accent`.
- `BaseParagraph` — rozmiary `sm/md/lg`, kolory i wyrównanie.
- `BaseHeader` — numer, tytuł, podtytuł i wyrównanie.
- `BaseContent` — karta z slotami `image`, domyślnym i `footer`.
- `BaseModal` — modal sterowany przez `v-model`, Escape, overlay i focus trap.
- `BaseToggler` — rozwijana sekcja z obsługą klawiatury i ARIA.
- `BaseContainer` — centralny kontener z konfigurowalną szerokością i paddingiem.

## Layout i sekcje

- `TheNavbar` — sticky desktop/mobile navigation i przełącznik języka.
- `TheFooter` — logo, prawa autorskie i social media.
- `HeroSection` — główny baner, CTA i wskaźnik przewijania.
- `AboutSection` — historia, zdjęcie i modal.
- `DiscographySection` — albumy pobierane z `data/albums.ts`.
- `ConcertsSection` — lista demonstracyjnych koncertów z togglerami.
- `ContactSection` — e-mail i social media.

## Composables

- `useLanguage()` — bieżący język, tłumaczenia i localStorage.
- `useModal()` — stan otwarcia modala.
- `useScroll()` — płynne przewijanie do sekcji.
- `useResponsive()` — stan bieżącego media query.

## Dwujęzyczność

Teksty znajdują się wyłącznie w `src/i18n/translations.ts`. `useLanguage()` domyślnie używa polskiego, zapisuje wybór w `localStorage` i aktualizuje `document.documentElement.lang`.

### Dodawanie języka

1. Dodaj kod języka do typu `Language`.
2. Dodaj słownik o tym samym schemacie do `translations`.
3. Dodaj obsługę formatu w przełączniku i formatowaniu dat.

## Design system

W `src/assets/styles/variables.css` znajdują się kolory, typografia, odstępy, promienie i przejścia. Nie dubluj wartości lokalnie, gdy istnieje odpowiednia zmienna.

Breakpointy:

- 375 px — small mobile
- 576 px — mobile landscape
- 768 px — tablet
- 1024 px — laptop
- 1440 px — desktop

Layout jest Mobile First i korzysta z `100svh`, elastycznych gridów, safe-area-inset oraz minimalnych obszarów dotykowych 44 × 44 px.

## Przykłady komponentów

### BaseButton

```vue
<BaseButton variant="outline" size="lg" type="button">
  Dowiedz się więcej
</BaseButton>
```

### BaseContent

```vue
<BaseContent variant="bordered" padding="lg">
  <template #image>
    <img src="/images/album-black-iron.svg" alt="Okładka albumu" loading="lazy" />
  </template>
  Treść karty
  <template #footer>Stopka karty</template>
</BaseContent>
```

### BaseModal

```vue
<BaseModal v-model="isOpen" title="Historia zespołu">
  <p>Treść modala</p>
</BaseModal>
```

### BaseToggler

```vue
<BaseToggler :default-open="false">
  <template #trigger="{ open }">
    <span>{{ open ? 'Zwiń' : 'Rozwiń' }}</span>
  </template>
  <p>Szczegóły</p>
</BaseToggler>
```

### useLanguage

```ts
const { language, t, setLanguage } = useLanguage()
setLanguage('en')
console.log(t.value.hero.cta)
```

## Dodawanie albumu

Dodaj obiekt do `src/data/albums.ts` zgodnie z interfejsem `Album`:

```ts
{
  id: 'album-04',
  title: 'Nowy album',
  year: 2027,
  cover: '/images/album-new.svg',
  description: {
    pl: 'Opis po polsku.',
    en: 'Description in English.',
  },
  streamingLinks: { spotify: 'https://open.spotify.com/' },
}
```

## Dodawanie koncertu

Dodaj obiekt do `src/data/concerts.ts`; wszystkie informacje o lokalizacji są dwujęzyczne:

```ts
{
  id: 'concert-03',
  date: '2027-06-12',
  city: { pl: 'Kraków', en: 'Krakow' },
  venue: { pl: 'Sala', en: 'Venue' },
  country: { pl: 'Polska', en: 'Poland' },
  ticketUrl: 'https://example.com/tickets',
  description: { pl: 'Opis.', en: 'Description.' },
}
```

## Tworzenie nowych komponentów

Twórz jeden plik Vue w PascalCase, używaj `<script setup lang="ts">`, typowanych propsów i slotów. Umieść wspólny komponent w `components/ui`, layout w `components/layout`, a sekcję strony w `components/sections`.

## Dostępność

- Hierarchia nagłówków i semantyczny HTML5.
- Widoczny focus, minimum 44 px obszarów interaktywnych.
- ARIA dla nawigacji, dialogów i toggle.
- Escape i przywracanie fokusu w modalu.
- `prefers-reduced-motion` oraz kontrast zgodny z WCAG 2.2 AA.

## Checklist przed wdrożeniem

- [ ] Sprawdzono 320, 375, 390, 430, 768, 1024, 1280, 1440 i 1920 px.
- [ ] Sprawdzono poziomy overflow i sticky navigation.
- [ ] Przetestowano przełącznik języka i zapamiętanie wyboru.
- [ ] Przetestowano modal, toggler i menu mobilne klawiaturą.
- [ ] Zmieniono placeholdery demonstracyjne na prawdziwe dane zespołu.
- [ ] Dodano rzeczywiste obrazy i alt text.
- [ ] Zaktualizowano meta title, description i Open Graph.
- [ ] Uruchomiono `npm run type-check`.
- [ ] Uruchomiono `npm run lint`.
- [ ] Uruchomiono `npm run build`.

## Dalszy rozwój

Integracja CMS, formularz kontaktowy, prawdziwa dyskografia, API koncertów, testy E2E, testy jednostkowe komponentów, PWA oraz routing stron.
