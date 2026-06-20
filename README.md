# AORI

AORI is een mobile-first Progressive Web App die gebruikers helpt met reflectie, journaling, persoonlijke groei en het herkennen van patronen. De app combineert een AI reflectie-chat, daily challenges, growth journeys, een journal en een identity profiel.

## Features

- Eenmalige onboarding met naam, achternaam, geboortedatum en e-mail
- Home dashboard met active journey, daily challenge, identity preview en journal shortcut
- Reflect pagina met AORI AI-chat
- Grow pagina met growth journeys, detailpagina's en eigen journey creation
- Journal pagina met Daily, Gratitude en Affirmations
- Identity pagina met Growth Web radar chart en Identity Vault
- Lokale opslag via `localStorage`
- PWA setup met manifest en service worker

## Tech Stack

- React
- Vite
- Tailwind CSS
- React Router
- Framer Motion
- Lucide React
- Recharts
- Vite PWA

## Installatie

Installeer dependencies:

```bash
npm install
```

Start de development server:

```bash
npm run dev
```

Maak een production build:

```bash
npm run build
```

Controleer linting:

```bash
npm run lint
```

## Environment Variables

Voor de Reflect AI-chat kun je een OpenAI API key toevoegen in `.env.local`.

Gebruik `.env.example` als voorbeeld:

```env
VITE_OPENAI_API_KEY=
VITE_OPENAI_MODEL=gpt-4.1-mini
```

Let op: een key in een Vite frontend is zichtbaar in de browser. Dit is prima voor een prototype, maar voor productie hoort de API call via een backend te lopen.

## Belangrijke Pagina's

- `src/pages/Onboarding.jsx`
- `src/pages/Home.jsx`
- `src/pages/Reflect.jsx`
- `src/pages/Grow.jsx`
- `src/pages/Journal.jsx`
- `src/pages/Identity.jsx`

## Belangrijke Componenten

- `src/components/AppLayout.jsx`
- `src/components/BottomNav.jsx`
- `src/components/HomeScreen.tsx`
- `src/components/ReflectionScreen.tsx`
- `src/components/GrowScreen.tsx`
- `src/components/GrowthRadar.tsx`
- `src/components/challenge/ChallengeOfTheDay.tsx`
- `src/components/journal/DailyJournal.tsx`
- `src/components/journal/GratitudeJournal.tsx`
- `src/components/journal/AffirmationsJournal.tsx`

## LocalStorage

De app bewaart prototype-data lokaal in de browser.

Gebruikte keys:

- `aori-user-profile`
- `aori-journal-entries`
- `aori-gratitude-entries`
- `aori-growth-scores`
- `aori-identity-vault`

## Documentatie

Meer uitleg over wat er per pagina is gebouwd en waarom bepaalde technologiekeuzes zijn gemaakt staat in:

```txt
DOCUMENTATIE.md
```
