# UI Flow Overview

## Global UX
The app is a luxury real-estate VR marketplace with a premium, editorial UI. It supports light/dark themes and English/French i18n with a consistent top navigation and hero-driven landing. AI assistance is positioned as a recommender engine across listings, agent insights, and VR scene guidance.

## Visitor (Unauthenticated) Journey
1. **Home**: Immersive hero + curated listings + value props; primary CTAs to Catalogue and VR Gallery.
2. **Catalogue**: Filtered listing grid with VR entry point.
3. **Listing Detail**: Listing story + features + map section + contact/save CTAs.
4. **Compare Listings**: Side-by-side comparison table.
5. **Map Search**: Map overview + card preview.
6. **About / Contact**: Brand story and lead capture.

## Authentication Flow
1. **Register**: Role selection (buyer/agent) + email/password.
2. **Login**: Session restore, with support for 2FA.
3. **Verify Identity (2FA)**: Code verification to complete sign-in.

## Buyer Journey (Post-Login)
1. **Saved Properties**: Saved listings list with quick view actions.
2. **Feedback History**: Buyer feedback log per listing.
3. **Offer Flow**: Offer Details → Final Offer Review → Offer Submitted.
4. **Counter-Offer Flow**: Counter-Offer Received → Counter-Offer Negotiation.
5. **Closing & Verification**: Closing Checklist + Purchase Verification.
6. **Post-Viewing Feedback**: Rating + comments for a specific listing.

## Agent Journey (Post-Login)
1. **Listing Management**: Search listings, view/delete, link to analytics.
2. **Listing Analytics**: Views, VR time, inquiries, traffic sources.
3. **Offer Management**: Offer table + market insights + AI suggestions.
4. **Offer Review**: Accept/reject or move to counter-offer.
5. **Messages**: Conversations + live messaging.
6. **Schedule Viewing**: Create and track appointments.
7. **New Listing Media**: Create listing basics + placeholders for media/VR assets.

## VR / AI Experience
1. **VR Gallery**: Browse listings and hotspot configuration UI.
2. **VR Configurator**: AI personalization hints and VR scene save action.

AI recommender messaging is integrated across the dashboard and VR flows.

# Route → API Mapping

## Public Routes
| Route | UI Intent | Frontend Calls | Backend Endpoints |
| --- | --- | --- | --- |
| `/` | Hero + curated listings | `listListings({ limit: 3 })` | `GET /listings` |
| `/catalogue` | Filtered catalogue | `listListings(filters)` | `GET /listings` |
| `/catalogue/compare` | Compare listings | `listListings({ limit: 3 })` | `GET /listings` |
| `/catalogue/:id` | Listing details + save | `getListing(id)`, `saveListing(id)`, `recordAnalyticsEvent` | `GET /listings/:id`, `POST /listings/:id/save`, `POST /analytics/listings/events` |
| `/vr-gallery` | VR search + hotspot UI | `listListings({ location })` | `GET /listings` |
| `/vr-configurator` | VR setup + AI | `listListings({ location })`, `personalizeExperience()`, `upsertVrScene` | `GET /listings`, `POST /ai/personalize`, `POST /listings/:id/vr` |
| `/map-search` | Map preview | `listListings({ limit: 1 })` | `GET /listings` |
| `/about` | Brand story | none | none |
| `/contact` | Lead capture | none | none |
| `/register` | Account creation | `registerUser` | `POST /auth/register` |
| `/login` | Authentication | `loginUser` | `POST /auth/login` |
| `/verify` | 2FA verification | `verifyTwoFactor` | `POST /auth/login/2fa` |

## Protected Routes
| Route | UI Intent | Frontend Calls | Backend Endpoints |
| --- | --- | --- | --- |
| `/closing-checklist` | Closing task tracker | `getChecklist`, `createChecklist`, `updateClosingTask` | `GET /closings/:id`, `POST /closings`, `PATCH /closings/:id/tasks/:taskId` |
| `/purchase-verification` | Purchase request + upload | `submitPurchaseRequest` | `POST /transactions/buy` |
| `/saved` | Saved listings | `listSavedListings` | `GET /listings/saved/me` |
| `/feedback-history` | Buyer feedback list | `listMyFeedback` | `GET /feedback/me` |
| `/post-viewing-feedback` | Submit feedback | `submitFeedback` | `POST /feedback` |
| `/offer-details` | Offer form (state) | none | none |
| `/final-offer-review` | Submit offer | `createOffer` | `POST /offers` |
| `/offer-submitted` | Confirmation page | none | none |
| `/counter-offer-received` | Counter-offer view | `getOffer`, `getCounterOffer` | `GET /offers/:id`, `GET /offers/:id/counter` |
| `/counter-offer-negotiation` | Send counter-offer | `createCounterOffer` | `POST /offers/:id/counter` |
| `/schedule-viewing` | Schedule appointments | `listAppointments`, `createAppointment` | `GET /appointments`, `POST /appointments` |
| `/messages` | Conversations + chat | `listConversations`, `createConversation`, `listMessages`, `createMessage` | `GET /messages/conversations`, `POST /messages/conversations`, `GET /messages`, `POST /messages` |
| `/listing-management` | Listings admin | `listListings`, `deleteListing` | `GET /listings`, `DELETE /listings/:id` |
| `/listing-analytics` | Listing stats | `getListingAnalytics`, `listListings` | `GET /analytics/listings/:id`, `GET /listings` |
| `/offer-management` | Offer overview + AI | `listOffers(false)`, `recommendAgents` | `GET /offers?mine=false`, `POST /ai/recommendations/agents` |
| `/offer-review/:offerId?` | Offer decision | `getOffer`, `updateOffer` | `GET /offers/:id`, `PATCH /offers/:id` |
| `/agent-performance` | Agent metrics | `getAgentPerformance` | `GET /analytics/agents/performance` |
| `/new-listing-media` | Create listing | `createListing` | `POST /listings` |

# URL Parameters Used
- `/catalogue/:id` uses `id`.
- `/offer-review/:offerId?` uses `offerId` when present.
- `/counter-offer-received?offerId=...` uses `offerId`.
- `/counter-offer-negotiation?offerId=...` uses `offerId`.
- `/listing-analytics?listingId=...` uses `listingId`.
- `/closing-checklist?listingId=...` uses `listingId`.
- `/messages?listingId=...&agent=...` uses `listingId` and `agent` to seed a conversation.

# Session & Auth Notes
- Auth sessions are stored in `localStorage` (see `frontend/src/api/session.ts`).
- Protected routes require a valid bearer token in the API client interceptor. If missing, the UI redirects to `/login`.

