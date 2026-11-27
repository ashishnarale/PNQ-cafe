# Cafe PNQ — Premium Luxury Cafe Website

Frontend-only Next.js website for **Cafe PNQ**: public marketing pages, table booking UI, customer account UI, and a full admin dashboard with owner/staff demo role switching.

> This phase is **frontend only**. No backend, database, authentication, WhatsApp, email, or payment gateway is connected. Demo interactions use local React state / localStorage preferences only.

## Tech stack

- Next.js (App Router)
- React + TypeScript
- CSS Modules + global design tokens
- Framer Motion
- Lucide React

## Getting started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start development server |
| `npm run build` | Production build |
| `npm run start` | Start production server |
| `npm run lint` | ESLint |

## Main routes

### Public
- `/` Home
- `/about` About
- `/menu` Menu (filter, search, sort, multi-currency display)
- `/gallery` Gallery + lightbox
- `/booking` Online table booking (demo confirmation)
- `/contact` Contact + enquiry form
- `/blog` Blog listing
- `/blog/[slug]` Blog detail
- `/offers` Offers & loyalty UI
- `/account` Customer account (demo data)

### Admin
- `/admin` Dashboard overview
- `/admin/bookings` Booking management
- `/admin/tables` Table management
- `/admin/timeslots` Time slot management
- `/admin/customers` Customers
- `/admin/menu` Menu management
- `/admin/gallery` Gallery management
- `/admin/offers` Offers
- `/admin/blog` Blog management
- `/admin/reviews` Reviews
- `/admin/enquiries` Enquiries
- `/admin/loyalty` Loyalty
- `/admin/payments` Payments
- `/admin/refunds` Refunds
- `/admin/analytics` Analytics
- `/admin/staff` Staff (owner only)
- `/admin/activity` Activity logs
- `/admin/notifications` Notifications
- `/admin/settings` Settings (owner only)
- `/admin/profile` Profile & security

Use the **Demo role** switcher in the admin sidebar to toggle Owner / Staff navigation. This is frontend-only and not secure.

## Languages & currency

- Languages: English, Hindi, Marathi (navbar selector)
- Currencies: INR (source), USD, EUR, GBP (approximate demo conversion rates in `src/config/currencies.ts`)

## Vercel deployment

1. Push this project to a Git repository.
2. Import the repo in [Vercel](https://vercel.com).
3. Framework preset: **Next.js** (auto-detected).
4. Build command: `npm run build`
5. Output: default Next.js output (no special config required).
6. Deploy.

Optional: set `siteConfig.url` in `src/config/site.ts` to your production domain for accurate sitemap/OG URLs.

## Project structure

```text
src/
  app/           # App Router pages
  components/    # UI components (common, layout, home, menu, gallery, booking, dashboard)
  config/        # Site + currency config
  context/       # Locale, currency, role providers
  data/          # Demo data
  hooks/
  i18n/          # en / hi / mr dictionaries
  lib/
  styles/        # Design tokens
  types/
```

## Notes

- Contact details and business history use editable placeholders.
- Booking submissions generate a clearly labelled **DEMO** reference with status **Pending Admin Approval**.
- Images are loaded from Unsplash for prototype visuals.
