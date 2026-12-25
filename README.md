# LifeOS

A premium, dark-first AI-powered personal operating system built with **React Native**, **Expo**, **TypeScript**, and **Expo Router**.

## Phase 1 — Foundation & UI Prototype

- **Splash & Onboarding**: Animated launch screen and 3-step onboarding with focus-area selection.
- **Dashboard (`Home`)**: Time-of-day greeting, current date, daily progress ring, quick actions, sample AI daily insight card, today's tasks, habit completion bar, and upcoming events.
- **Tasks**: Filter tabs (`All`, `Today`, `Upcoming`, `Completed`), interactive completion toggles, delete action, and an `Add Task` bottom-sheet modal.
- **AI Assistant**: Clean conversational UI prototype wired to a typed `aiService` contract for the future **FastAPI** backend. No API keys are embedded and no fake AI responses are generated.
- **Habits**: Interactive habit cards with streaks, 7-day completion bars, and summary stats.
- **Goals**: Dedicated Goals screen accessible from the Dashboard, Habits, and Profile with interactive milestone tracking.
- **Profile & Settings**: Focus areas, Goals shortcut, replay onboarding, haptic & daily briefing toggles, and Phase 2 integration status.

## Tech Stack

- **Expo SDK 58** & **React Native 0.88**
- **Expo Router** (file-based navigation & typed routes)
- **TypeScript** (strict mode)
- **Future Backend (Phase 2)**: Supabase (auth & database) and FastAPI (AI engine)

## Folder Structure

```text
LifeOS/
├── app/                      # Expo Router screens
│   ├── _layout.tsx           # Root Stack & LifeOSProvider
│   ├── index.tsx             # Animated Splash screen
│   ├── onboarding.tsx        # Onboarding flow
│   ├── goals.tsx             # Goals & milestones
│   └── (tabs)/               # Bottom tabs: Home, Tasks, AI, Habits, Profile
├── src/
│   ├── components/           # Reusable UI & domain components
│   │   ├── ui/               # Card, Button, Badge, ProgressRing, ProgressBar, etc.
│   │   ├── dashboard/
│   │   ├── tasks/
│   │   ├── habits/
│   │   └── goals/
│   ├── data/                 # Phase 1 mock data
│   ├── services/             # Future FastAPI & Supabase config stubs
│   ├── state/                # LifeOSContext (in-memory state)
│   ├── theme/                # Design tokens (colors, spacing, typography)
│   ├── types/                # Shared TypeScript interfaces
│   └── utils/                # Date & greeting helpers
└── assets/
```

## Getting Started

```bash
npm install
npm start
```

Other useful commands:

```bash
npm run typecheck   # TypeScript check
npm run web         # Launch in browser
npm run android     # Launch on Android emulator / device
npm run ios         # Launch on iOS simulator / device
```

A premium, dark-first AI-powered personal operating system built with **React Native**, **Expo**, **TypeScript**, and **Expo Router**.

## Phase 1 — Foundation & UI Prototype

- **Splash & Onboarding**: Animated launch screen and 3-step onboarding with focus-area selection.
- **Dashboard (`Home`)**: Time-of-day greeting, current date, daily progress ring, quick actions, sample AI daily insight card, today's tasks, habit completion bar, and upcoming events.
- **Tasks**: Filter tabs (`All`, `Today`, `Upcoming`, `Completed`), interactive completion toggles, delete action, and an `Add Task` bottom-sheet modal.
- **AI Assistant**: Clean conversational UI prototype wired to a typed `aiService` contract for the future **FastAPI** backend. No API keys are embedded and no fake AI responses are generated.
- **Habits**: Interactive habit cards with streaks, 7-day completion bars, and summary stats.
- **Goals**: Dedicated Goals screen accessible from the Dashboard, Habits, and Profile with interactive milestone tracking.
- **Profile & Settings**: Focus areas, Goals shortcut, replay onboarding, haptic & daily briefing toggles, and Phase 2 integration status.

## Tech Stack

- **Expo SDK 58** & **React Native 0.88**
- **Expo Router** (file-based navigation & typed routes)
- **TypeScript** (strict mode)
- **Future Backend (Phase 2)**: Supabase (auth & database) and FastAPI (AI engine)

## Folder Structure

```text
LifeOS/
├── app/                      # Expo Router screens
│   ├── _layout.tsx           # Root Stack & LifeOSProvider
│   ├── index.tsx             # Animated Splash screen
│   ├── onboarding.tsx        # Onboarding flow
│   ├── goals.tsx             # Goals & milestones
│   └── (tabs)/               # Bottom tabs: Home, Tasks, AI, Habits, Profile
├── src/
│   ├── components/           # Reusable UI & domain components
│   │   ├── ui/               # Card, Button, Badge, ProgressRing, ProgressBar, etc.
│   │   ├── dashboard/
│   │   ├── tasks/
│   │   ├── habits/
│   │   └── goals/
│   ├── data/                 # Phase 1 mock data
│   ├── services/             # Future FastAPI & Supabase config stubs
│   ├── state/                # LifeOSContext (in-memory state)
│   ├── theme/                # Design tokens (colors, spacing, typography)
│   ├── types/                # Shared TypeScript interfaces
│   └── utils/                # Date & greeting helpers
└── assets/
```

## Getting Started

```bash
npm install
npm start
```

Other useful commands:

```bash
npm run typecheck   # TypeScript check
npm run web         # Launch in browser
npm run android     # Launch on Android emulator / device
npm run ios         # Launch on iOS simulator / device
```
