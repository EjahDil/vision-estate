# RC-1: Frontend Structure + VR Catalogue Requirements

## Summary
This RC-1 document defines the frontend goals, structure, and requirements for delivering a VR-style product catalogue experience using React, TypeScript, and Tailwind CSS. It focuses on the Vision Estates catalogue browsing experience and the technical foundation needed to support immersive, performant listings exploration.

## Product Aims
- Deliver a premium, immersive catalogue browsing experience for property listings.
- Support both standard web browsing and immersive 360° virtual tours (VR/AR) with smooth, room-by-room navigation and graceful fallback when WebXR is unavailable.
- Provide an advanced filtering and search system, including price, area, property type, and geographic criteria (city, neighborhood, radius), with sorting by relevance, price, date, or popularity.
- Enable users to save favorite searches and receive automatic email/SMS alerts for new listings matching their criteria.
- Integrate securely with the FastAPI backend for listings, authentication, feedback, and real-time updates.
Ensure responsive performance across desktop and mobile devices.


## Scope
- In scope:
  - React + TypeScript frontend with Tailwind CSS styling.
  - Catalogue browsing (listing cards, filters, details).
  - VR-style scene with 3D “rooms” or carousel-like gallery for listings.
  - Auth screens for login/register and optional 2FA flow.
  - Feedback submission flow (buyer-only).
- Out of scope (RC-1):
  - Real-time chat or agent scheduling.
  - Payments, escrow, or contract workflows.
  - Full CMS for listings management.

## Frontend Project Structure (Proposed)
```
frontend/
  public/
  src/
    app/
      App.tsx
      routes.tsx
      providers/
        QueryProvider.tsx
        AuthProvider.tsx
    components/
      layout/
      ui/
      listings/
      auth/
      feedback/
      vr/
    features/
      listings/
        api.ts
        hooks.ts
        types.ts
        components/
      auth/
        api.ts
        hooks.ts
        types.ts
        components/
      feedback/
        api.ts
        hooks.ts
        types.ts
        components/
    pages/
      Home.tsx
      Listings.tsx
      ListingDetail.tsx
      VRGallery.tsx
      Login.tsx
      Register.tsx
      Feedback.tsx
    services/
      apiClient.ts
      authStorage.ts
    styles/
      globals.css
    utils/
      formatters.ts
      guards.ts
  tailwind.config.ts
  tsconfig.json
  vite.config.ts
```

## Required Technology Stack
- React 18 + TypeScript
- Tailwind CSS (utility-first with custom theme tokens)
- Vite for bundling
- React Router for navigation
- TanStack Query (data fetching/caching)
- Axios or Fetch wrapper for API
- Three.js + React Three Fiber for VR-style scenes
- Optional: @react-three/drei for helpers (controls, environment)

## Required Backend Contracts
- `GET /user-view/public-listings`
- `GET /user-view/listings` (auth)
- `POST /auth/register`
- `POST /auth/login`
- `POST /auth/login/2fa`
- `POST /auth/enable-2fa`
- `POST /user-view/feedback`

## VR Catalogue Requirements
- Scene layout: gallery or “showroom” environment with listing cards as 3D panels.
- Movement:
  - Desktop: mouse orbit + keyboard navigation.
  - Mobile: touch drag + pinch zoom.
  - Optional WebXR if supported.
- Interactions:
  - Hover/Focus highlight cards.
  - Click to open listing detail modal or route.
  - Smooth transitions when switching listing focus.
- Performance:
  - Maintain 60fps on modern desktops, 30fps on mid-tier mobile.
  - Use instancing or low-poly geometry for cards and environment.
  - Lazy-load listing textures and images.

## UI Requirements (Non-VR Mode)
- Listings grid with filters (price, rooms, location).
- Listing detail page with image carousel and contact CTA.
- Auth/2FA flow with clear feedback states.
- Feedback form gated by role.

## Design System (Tailwind)
- Use Tailwind theme tokens for:
  - Primary / Accent / Neutral colors
  - Typography scale
  - Spacing + border radius
- All components must reference theme tokens (no hardcoded colors).

## Data & State
- API client with base URL configurable via `VITE_API_BASE_URL`.
- Centralized auth state (JWT in localStorage or secure cookie if server supports).
- React Query caching for listings and details.

## Accessibility Requirements
- Keyboard navigation for all critical flows.
- ARIA roles for modals and navigation.
- Color contrast minimum AA for text.
- Reduce motion support for VR transitions when prefers-reduced-motion is set.

## Milestones
1. **M1 – Core UI**
   - Base layout, listings grid, listing detail page.
2. **M2 – Auth + Feedback**
   - Login/register/2FA, feedback form, protected views.
3. **M3 – VR Gallery (MVP)**
   - 3D scene, cards, basic navigation.
4. **M4 – Performance Pass**
   - Optimize textures, lazy loading, frame-rate checks.

## Deliverables (RC-1)
- React + TS + Tailwind project scaffold with design tokens.
- Listings catalogue + detail views wired to API.
- Auth + feedback flows wired to API.
- VR gallery MVP page and interaction model.
- Documentation for running and configuring the frontend.

## Risks & Mitigations
- **Performance on mobile**: use low-poly assets, limit dynamic lighting.
- **WebXR availability**: provide fallback to non-VR mode.
- **Backend latency**: caching and skeleton loading states.

## Definition of Done
- All required endpoints integrated.
- VR scene renders in supported browsers.
- Accessibility checks pass for core flows.
- Lighthouse performance score 85+ on listings page.
- Clean build on CI with TypeScript strict mode.

---

## UI/UX Spec (RC-1)
### Visual Direction
- Mood: modern, warm, premium real estate catalogue.
- Feel: calm, spatial depth, high trust, low friction.
- UI tone: editorial + showroom.

### Typography
- Primary font: `Space Grotesk` (headings, UI labels).
- Secondary font: `Source Sans 3` (body, long-form text).
- Fallbacks: `system-ui, -apple-system, Segoe UI, sans-serif`.

### Theme Tokens (Tailwind)
**Color Palette**
- `primary`: `#1B3A57` (navy, trust)
- `accent`: `#D9A441` (gold, premium highlight)
- `surface`: `#FAF7F2` (warm white)
- `muted`: `#9BA4AE` (neutral gray)
- `ink`: `#1B1F23` (text)
- `success`: `#1F7A4D`
- `danger`: `#B23A48`

**Radiuses**
- `sm`: 6px, `md`: 10px, `lg`: 16px, `xl`: 24px

**Shadows**
- `soft`: `0 4px 16px rgba(15, 23, 42, 0.08)`
- `lift`: `0 12px 40px rgba(15, 23, 42, 0.12)`

**Tailwind Config Snippet (example)**
```ts
export default {
  theme: {
    extend: {
      colors: {
        primary: "#1B3A57",
        accent: "#D9A441",
        surface: "#FAF7F2",
        muted: "#9BA4AE",
        ink: "#1B1F23",
        success: "#1F7A4D",
        danger: "#B23A48"
      },
      boxShadow: {
        soft: "0 4px 16px rgba(15, 23, 42, 0.08)",
        lift: "0 12px 40px rgba(15, 23, 42, 0.12)"
      },
      borderRadius: {
        sm: "6px",
        md: "10px",
        lg: "16px",
        xl: "24px"
      },
      fontFamily: {
        heading: ["Space Grotesk", "system-ui", "sans-serif"],
        body: ["Source Sans 3", "system-ui", "sans-serif"]
      }
    }
  }
};
```

### UI Layout Standards
- Global grid: 12 columns, max width 1200px, 24px gutters.
- Page vertical rhythm: 24px baseline increments.
- Cards: solid surface, subtle border, soft shadow on hover.
- Buttons: primary (navy), accent (gold), ghost (ink + border).

---

## Information Architecture (IA)
### Primary Navigation
- Home
- Catalogue
- VR Gallery
- About
- Login / Account

### Role-Based Navigation (Authenticated)
- Buyer:
  - Saved Listings
  - Feedback
- Owner/Agent:
  - My Listings (future scope)
- Admin:
  - Admin Dashboard (future scope)

### Content Hierarchy
1. Catalogue Discovery (search + filters)
2. Listing Detail + Immersive Preview
3. Action (contact, save, feedback)
4. Trust Signals (verification badges, reviews)

---

## UI Flows
### 1) Guest Browsing Flow
1. Home → Catalogue
2. Apply filters → open listing
3. Explore gallery or VR preview
4. Call-to-action: login/register to save or leave feedback

### 2) Auth Flow
1. Login/Register
2. Optional 2FA verification
3. Redirect to last visited page

### 3) Buyer Feedback Flow
1. Listing detail → “Leave Feedback”
2. Submit rating + comment
3. Confirmation state with summary

### 4) VR Gallery Flow
1. Catalogue → “Enter VR Gallery”
2. 3D space loads, cards arranged in showroom
3. User selects a card → detail modal
4. Option to open full listing page

---

## Sitemap (RC-1)
- `/` Home
- `/catalogue` Listings grid + filters
- `/catalogue/:id` Listing detail
- `/vr` VR gallery
- `/login`
- `/register`
- `/feedback` (protected)
- `/account` (protected, placeholder)
- `/about`

---

## Wireframe Notes (Textual)
- **Home**: hero banner, featured listings carousel, CTA to catalogue + VR.
- **Catalogue**: left filter panel, right grid, pagination, sticky filter summary.
- **Listing Detail**: image carousel, pricing card, features list, CTA row.
- **VR Gallery**: full-screen canvas with overlay UI (exit, filters, help).
- **Auth**: split layout with brand panel + form panel.
