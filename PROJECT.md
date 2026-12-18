# Kyrgyzstan Tourism Map — Project Overview

## Concept
An immersive, fullscreen interactive topographic map of Kyrgyzstan inspired by video game world navigation, pairing natural alpine geography and a spring palette with premium minimalism.

## Stack
- **Framework**: Next.js 15 (App Router), React 19
- **Language**: TypeScript (strict)
- **Styling**: Tailwind CSS v4
- **Graphics & Animation**: SVG + GSAP (`gsap` viewBox camera interpolation)

## Visual Palette
- Background: `#F8F7F2`
- Map base: `#DCE5D5`
- Accent / Hover: `#93AC82`
- Selected region: `#355944`
- Primary text: `#262D28`

## Geographic & Terrain Data Provenance
- **Administrative Boundaries (ADM1)**: `geoBoundaries-KGZ-ADM1` (`gbOpen`, licensed under CC BY 4.0) covering all seven regions (`Batken`, `Talas`, `Jalal-Abad`, `Osh`, `Chuy`, `Naryn`, `Issyk-Kul`). Topologically simplified to preserve shared borders without gaps.
- **Topographic Contours**: Derived from SRTM / GMTED2010 elevation rasters via Mapzen/AWS Open Data Terrarium tiles (`z=6`), extracted at `1200m`, `1650m`, `2200m`, `2800m`, `3400m`, and `4000m` bands.
- **Projection**: Cosine-scaled equirectangular centered at `41.22°N, 74.75°E` to preserve true geographic aspect ratio.

## Architecture (`src/`)
- `types/map.ts` — Shared region, contour, and bounding box types.
- `data/kyrgyzstanMapData.ts` — Pre-projected SVG path data for the 7 regions and 6 elevation contour bands.
- `lib/camera.ts` — Viewport-aware SVG `viewBox` framing with safe overlay insets.
- `hooks/usePrefersReducedMotion.ts` — Reduced-motion media query hook.
- `components/KyrgyzstanMap.tsx` — Interactive SVG map, GSAP camera controller, touch and keyboard navigation.
- `components/OverlaySidebar.tsx` — Minimal overlay navigation (`Explore` active; `Tours`, `About`, `Contact` explicitly disabled until implemented).
- `components/MapControls.tsx` — Region readout and `Full map` reset button.
- `components/MapExperience.tsx` — Client state coordinator.
