# Sri Balaji Bhavan — 3D Website & Native Mobile App

Interactive pure vegetarian South Indian restaurant website and installable native mobile application for **Sri Balaji Bhavan, Bazaar Street, Renigunta - 517520** (`+91 8309826985`).

Built with **React**, **TypeScript**, **Three.js (`@react-three/fiber` & `@react-three/drei`)**, **Vite**, and **Capacitor** for Android/iOS packaging.

## Features

- **Interactive 3D Dish Customizer** — Rotate every signature South Indian dish 360° on a ribbed banana leaf or burnished temple brass thali, complete with rising steam wisps and dynamic add-ons that pop onto the platter.
- **Portion Scaling in 3D** — Switch between `Single`, `Combo`, and `Family` portions with live price updates and smooth 3D scaling.
- **Service Mode Switching** — Takeaway Parcel, Dine-In, and Home Delivery with live fee calculation.
- **One-Tap WhatsApp Ordering** — Generates a clean itemized order slip and opens WhatsApp directly to `8309826985` (plus one-click copy).
- **Order History & Favorites** — Persisted locally on device with instant one-tap reorder.
- **Owner Menu & Price Manager** — Live price editing, adding new dishes, removing items, and updating service fees.
- **Progressive Web App (PWA) & Native Android APK** — Offline-capable service worker, web app manifest, and Capacitor configuration ready to package as a native Android APK.

## Local Development

```bash
bun install   # or npm install
bun run dev   # starts Vite dev server on http://localhost:5173
```

## Production Build & Server

```bash
bun run build
npm start     # serves dist/ on PORT (default 8080)
```

## Build Native Android APK (Capacitor)

```bash
npm install
npx cap add android
npm run cap:sync
npm run cap:android
```

Inside Android Studio, choose **Build → Build Bundle(s) / APK(s) → Build APK(s)**.
