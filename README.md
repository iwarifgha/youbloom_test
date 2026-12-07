# React MVVM Starter

Vite + React (JavaScript) + Tailwind CSS v4 + Zustand, organised as **MVVM**.

## Run it

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the production build
```

## Architecture

```
src/
├── models/          MODEL      Entities and business rules. Pure JS, no React.
├── repositories/    MODEL      Data access (localStorage today, API tomorrow).
├── viewmodels/      VIEWMODEL  Zustand stores + view-facing hooks.
└── views/           VIEW       React components. Render and forward events only.
    ├── pages/
    └── components/
```

Data flows one way:

```
View ──(user intent)──▶ ViewModel ──▶ Model / Repository
  ▲                         │
  └────(state via hook)─────┘
```

### Rules

1. **Views** import only from `viewmodels/` (plus `models/` constants like enums). They never call repositories or `fetch`.
2. **ViewModels** own UI state and actions. They never import React components or touch the DOM.
3. **Models and repositories** know nothing about React or Zustand, so they stay easy to test and reuse.
4. Each feature gets one store (`*.store.js`) and one hook (`use*ViewModel.js`). Views use the hook, not the store directly.

### Adding a feature

1. `models/thing.model.js` for the entity and its rules.
2. `repositories/thing.repository.js` for persistence.
3. `viewmodels/thing.store.js` and `useThingViewModel.js`.
4. `views/pages/ThingPage.jsx` and its components.

The `@` alias points to `src/` (configured in `vite.config.js` and `jsconfig.json`).
