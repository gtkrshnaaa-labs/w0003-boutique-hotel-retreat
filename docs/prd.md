# Product Requirements Document: Casa Lumen Boutique Retreat

- Repository: `w0003-boutique-hotel-retreat`
- Concept: Boutique hotel microsite
- Owner: gtkrshnaaa
- Status: Implemented (v1)
- Design direction: Warm minimal soft sage

## 1. Product Summary
Casa Lumen is a design stock microsite for a small boutique retreat. It focuses on room comparison, a calm sense of place, neighborhood guidance, and a low-friction visit inquiry without pretending to be a full booking engine.

## 2. Goals
- Communicate the atmosphere and practical room differences quickly.
- Make each room feel distinct through editorial detail pages.
- Help guests plan arrival and explore the neighborhood on foot.
- Offer a clear inquiry path without payment integration.

## 3. Non-Goals
- No real-time availability calendar or booking engine.
- No payment processing or guest account management.
- No review scraping or third-party booking widgets.

## 4. Target Audience
Weekend travelers, remote workers on short stays, and couples looking for a design-led small hotel.

## 5. Brand and Visual Direction
Warm minimal soft sage palette on a bone canvas, Fraunces display type, DM Sans interface text, generous spacing, hairline borders, and calm photography or illustration placeholders.

## 6. Routes and Information Architecture
| Route | Purpose |
| --- | --- |
| `index.html` | Home with hero, featured rooms, neighborhood teaser, and visit CTA |
| `pages/rooms.html` | Room comparison catalog |
| `pages/rooms/<slug>.html` | Room detail with amenities and inquiry action |
| `pages/neighborhood.html` | Curated local guide |
| `pages/journal.html` | House journal index |
| `pages/visit.html` | Arrival details, hours, directions, and inquiry form placeholder |

## 7. Content Model
- Room: name, slug, summary, size, bedding, occupancy, outlook, rate, amenities, gallery.
- Place: name, category, distance, walking time, note.
- Journal post: title, slug, date, category, excerpt, body.
- Inquiry: name, email, dates, guests, room preference, message.

## 8. MVP Features
- Room catalog with guest count and layout filters.
- Room detail pages with amenity blocks and related rooms.
- Neighborhood guide cards with walking time badges.
- Visit inquiry drawer with local draft persistence and toast confirmation.

## 9. Future Features
- Seasonal package pages.
- Availability request form validation.
- Exportable stay summary.

## 10. Interaction and State
- Storage keys: `casa-lumen-inquiry`, `casa-lumen-favorites`.
- Filters update counts live and include a reset state.
- Dialogs trap focus and restore focus on close.

## 11. Accessibility and Performance
- Semantic landmarks, skip link, visible focus states, and descriptive link labels.
- Images use intrinsic dimensions and lazy loading below the fold.
- Axe checks and Playwright route tests are required after implementation.

## 12. Technical Constraints
- Static HTML, modular CSS, classic deferred JavaScript under `window.CasaLumenApp`.
- Must work from `file://` and from the unprivileged nginx container.
- Deployment scripts enforce the dynamic 50% host CPU and memory budget.

## 13. Scaffold Status
This repository contains the PRD, themed shell, placeholder routes, Docker files, and lifecycle scripts. Room data, content, interactions, and tests are intentionally deferred.

## 14. Implementation Status
All PRD routes, data models, interactions, Three.js item renders, automated Playwright checks, and verification evidence are implemented in v1.
