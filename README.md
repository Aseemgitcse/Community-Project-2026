# LocalRoots AI — Immersive 3D India UI & Cultural Collage System

> "Every Place Has a Story. Every Story Has a Root."

Standalone Next.js App Router frontend module prepared for **LocalRoots AI**, combining:
- **Hero — Enter India** with lazy-loaded Three.js / React Three Fiber 3D topographical India relief and graceful 2D fallback (`Hero2DFallback.tsx`)
- **12-Scene Cinematic Scroll Journey** coordinated with GSAP `ScrollTrigger`
- **State-wise Editorial Cultural Collages + Dynamic 3D Object System** (`FLOAT`, `ROTATE`, `APPROACH`, `DEPART`, `ORBIT`, `REVEAL`, `SCATTER`, `ASSEMBLE`, `MORPH`, `PARALLAX`)
- **All 28 States & 8 Union Territories (36 regions)** in structured TypeScript data separated from geographic provenance & live business records
- **Interactive India Explorer**, **"Discover What's Local"** search hierarchy (`Country → State/UT → District → City → Locality → PIN Code`), **Floating LocalRoots AI Assistant**, and **Customer / Vendor / Admin** portal views

## Running Locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

## TypeScript & Build Verification

```bash
npm run typecheck
npm run lint
npm run build
```

## Integrating With Your Existing Repository

Copy `src/types/`, `src/data/india/`, `src/components/3d/`, `src/components/cultural/`, `src/components/platform/`, and `src/lib/discovery/` into your existing Next.js + Supabase repository without overwriting your existing `supabase/` migrations, auth helpers, or database repositories.
