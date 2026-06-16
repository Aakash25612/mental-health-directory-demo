# MindConnect — Mental Health Directory Demo

A **frontend-only** React demo showcasing the UI for a niche mental health professional directory with subscription billing. Built as a portfolio piece for a custom web directory project (Phase 1 scope).

## What's Included

### Public Directory (no account required)
- Searchable professional listings
- Filters: topic, location, price, session format, accreditation status
- Individual listing detail pages

### Professional Portal
- Sign in / sign up with plan selection (Basic $29/mo, Professional $59/mo)
- Dashboard with listing stats
- Listing submission and management
- Subscription management UI (Stripe placeholder)

### Admin Portal
- Overview dashboard
- Listing approval workflow
- Account management
- Tag taxonomy management

## Tech Stack

- React 19 + Vite
- React Router
- Lucide icons
- CSS (no UI framework — custom design system)

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:5173](http://localhost:5173)

## Demo Routes

| Route | Description |
|-------|-------------|
| `/` | Public directory |
| `/listing/:id` | Listing detail |
| `/trainer/login` | Professional sign in |
| `/trainer/signup` | Account creation + pricing |
| `/trainer/dashboard` | Professional dashboard |
| `/trainer/listings` | Manage listings |
| `/trainer/listings/new` | Submit new listing |
| `/trainer/subscription` | Subscription & billing |
| `/admin` | Admin overview |
| `/admin/approvals` | Pending listing approvals |
| `/admin/accounts` | Subscriber accounts |
| `/admin/tags` | Tag taxonomy |

## Not Included (Phase 1 Backend)

- Stripe integration & webhooks
- Authentication / database
- Transactional emails
- Real search indexing

All data is mock/static for UI demonstration purposes.
