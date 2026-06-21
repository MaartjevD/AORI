# AORI

AORI is een mobiele-first Progressive Web App voor zelfreflectie, journaling en persoonlijke groei. De app ondersteunt gebruikers met een AI reflectie-chat, dagelijkse challenges, growth journeys, een journal en een identity overzicht. Zo kan de gebruiker onbewuste patronen veranderen en de beste innerlijke versie van zichzelf worden.

## Wat deze app bevat

- Onboarding met een profiel in de browser
- Dashboard met actieve journey, challenge en journal shortcuts
- Reflect pagina met AI-ondersteunde zelfreflectie
- Grow pagina met growth journeys en eigen focus-opties
- Journal pagina met Daily, Gratitude en Affirmations
- Identity pagina met growth radar en Identity Vault
- Lokale opslag via `localStorage`
- PWA-ondersteuning met manifest en service worker

## Gebruikte technologieën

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

Maak een productieversie:

```bash
npm run build
```

Controleer linting:

```bash
npm run lint
```

## OpenAI setup

Voor de Reflect AI-chat is een OpenAI API-sleutel nodig in `.env.local`.

Gebruik dit voorbeeld:

```env
VITE_OPENAI_API_KEY=
VITE_OPENAI_MODEL=gpt-4.1-mini
```

Let op: in dit project staat de API-call vanuit de frontend. Dit is acceptabel voor een prototype, maar voor een echte app is een backend veiliger.

## AI Reflectie

De Reflect-module gebruikt OpenAI om:

- Verdiepende vragen te stellen
- Patronen te herkennen
- Reflecties samen te vatten
- Groei-inzichten te genereren

## Belangrijke bestanden

- `src/pages/Onboarding.jsx`
- `src/pages/Home.jsx`
- `src/pages/Reflect.jsx`
- `src/pages/Grow.jsx`
- `src/pages/Journal.jsx`
- `src/pages/Identity.jsx`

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

De app gebruikt lokale opslag voor prototype-data:

- `aori-user-profile`
- `aori-journal-entries`
- `aori-gratitude-entries`
- `aori-growth-scores`
- `aori-identity-vault`

## Notitie

Deze README geeft een korte uitleg over de opbouw van het project en de belangrijkste technische keuzes.

## Roadmap

- [ ] Backend met gebruikersaccounts
- [ ] Cloud synchronisatie
- [ ] Push notificaties
- [ ] AI memory systeem
- [ ] Community challenges
- [ ] Premium abonnement
