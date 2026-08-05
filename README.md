# Collector's Hub

A responsive web app for collectors to browse a marketplace, discover community posts, and manage
a personal collection of collectibles — built for the React Web Developer Internship assignment.

The visual language borrows from museum specimen catalogs: items are tagged with a catalog number,
a condition "grading stamp," and a brass price ticket, set against a warm parchment / deep ledger-green
palette with a dark mode.

## Setup instructions

Requires Node.js 18+.

```bash
npm install
npm run dev       # start the dev server (http://localhost:5173)
npm run build     # type-check and produce a production build in dist/
npm run preview   # preview the production build locally
```

No backend, API key, or environment variables are required — all data is local mock data and
authentication is not implemented, per the assignment brief.

## Project structure

```
src/
  components/
    layout/       Navbar, page shell
    common/        Shared UI: search, filters, empty/error/skeleton states, toasts, lazy images
    marketplace/   Marketplace-specific card + filter toolbar
    community/     Feed post card + filter toolbar
    collection/    Collection card, tabs, move-item modal
  context/         Global app state (collections, favorites, likes, saves, dark mode, toasts)
  data/            Mock catalog: items, community posts, sellers, users
  lib/             Small hooks/utilities: debounce, localStorage, infinite scroll, mock fetch, image URLs
  pages/           One page per route (Marketplace, Item Detail, Community, Post Detail, My Collection, 404)
  types/           Shared TypeScript types
```

## Assumptions made

- **No backend / auth.** All data lives in `src/data` as typed mock objects. A `mockFetch` helper
  (`src/lib/mockApi.ts`) wraps this data in a simulated network call with latency and an ~8% random
  failure rate, so the app has to genuinely handle loading and error states rather than assume
  success — refresh a page a few times to see the error state and retry flow.
- **Images** are placeholder photos loaded from `picsum.photos` by seed, so every item/post/avatar
  gets a stable, distinct image without hosting real assets. One marketplace item and one community
  post are deliberately wired to a broken image URL to exercise the "missing image" fallback state.
- **"Add to Wishlist" and "My Collection → Wishlist" are the same collection.** Adding an item to
  the wishlist from the Marketplace populates the Wishlist tab in My Collection directly, rather than
  keeping two separate wishlist concepts.
- **"Favorites" (bonus)** is a separate, lighter-weight heart toggle on marketplace items, distinct
  from the formal Wishlist collection — useful for quickly flagging items you're keeping an eye on
  without committing them to a collection.
- **Estimated Value** for collection items is captured as the item's listed price at the moment it's
  added, since there's no live pricing feed in this assignment's scope.
- **Persistence** uses `localStorage` (collections, favorites, likes, saved posts, dark mode). There's
  no user account, so this is scoped to the browser rather than a synced account.
- Comment counts on community posts are static mock numbers (no comment-writing UI), since the brief
  asks for "number of comments" to be displayed, not a comments feature.

## Libraries used

| Library | Purpose |
|---|---|
| React + TypeScript | UI and type safety |
| React Router (`react-router-dom`) | Client-side routing, nested layout, URL-persisted filters |
| Tailwind CSS v4 | Styling, design tokens (`src/index.css`), dark mode |
| lucide-react | Icon set |
| Vite | Dev server and build tooling |

No component library (MUI/Chakra/Ant) was used — components are hand-built to match the custom
"specimen catalog" visual direction.

## Functional requirements implemented

**Marketplace** — browse, search by title (debounced), filter by category and condition, sort by
price or newest, product detail page, add to Collection, add to Wishlist, grid/list toggle, infinite
scroll.

**Community Feed** — browse, search posts/captions, filter by category, like a post (optimistic UI),
save a post, open post detail, infinite scroll.

**My Collection** — three default collections (Owned / Wishlist / Selling) with tab counts, search,
category filter, sort (recently added, oldest, value, title), remove item, move item between
collections via a modal.

## Logical requirements implemented

- Duplicate prevention: adding an item already in a given collection shows a toast instead of a
  second entry; moving an item to a collection it's already in is blocked the same way.
- Meaningful empty states for: empty collections, no search results, no filter matches (each with a
  "clear filters" action where relevant).
- Missing/broken images fall back to a labeled placeholder instead of a broken `<img>`.
- Selected filters, search terms, active collection tab, and grid/list view persist in the URL query
  string, so they survive navigating to a detail page and back, refreshing, or sharing the link.
- Loading indicators (skeleton grids) while the simulated network request is in flight.
- Error states with a "Try again" retry action if the simulated request fails.
- All interactive actions (favorite, wishlist, like, save, add/remove/move) give immediate feedback,
  either via toast or an inline state change.

## Bonus features implemented

- Infinite scrolling (Marketplace and Community Feed, via `IntersectionObserver`)
- Dark mode (persisted, toggle in the navbar)
- Skeleton loaders (grid and detail pages)
- Favorites (separate from Wishlist — see Assumptions)
- Grid/List toggle (Marketplace)
- Lazy loading images (`loading="lazy"` + a loading skeleton per image)
- Local persistence (localStorage) for collections, favorites, likes, saves, dark mode
- Debounced search (300ms, all three modules)
- Optimistic UI updates (likes and saves update instantly, no spinner)
- Smooth, minimal transitions on hover/active states (deliberately restrained per the brief's
  preference for a polished experience over heavy animation)

## Responsive design

Layouts use a 2-column grid on mobile, 3 on tablet, and 4 on desktop for cards, with the navbar tabs
scrolling horizontally on narrow screens and no fixed-width elements that would force horizontal
page scrolling.

## What wasn't included

Everything in the functional, logical, and bonus lists above was implemented. The one bonus feature
given lighter treatment is animation — kept intentionally minimal (hover states, fade-in on image
load) in line with the brief's note that a polished, intuitive experience is preferred over
"excessive animations or visual effects."
