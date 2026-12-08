# Mourish Antony C — Freelance website

Single-page, fully static Next.js 16 + Tailwind v4 site: hero (open to freelance work), about, services (quote-based), GK Tours & Travels case study, process, contact.

## Edit content
All text lives in `lib/site.ts` (services, case study, contact details). Images: `public/portrait.webp`, `public/work/gk-*.webp`.
Testimonials are intentionally absent — add only real client quotes.

## Run
```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Contact form
Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_WEB3FORMS_KEY` (free key from web3forms.com, delivered to your email).
Without a key the form opens the visitor's email app with the message prefilled. WhatsApp and email links always work.

## Deploy (Vercel)
Import the repo in Vercel, add `NEXT_PUBLIC_WEB3FORMS_KEY` as an env var, deploy. Then update `SITE.url` in `lib/site.ts` to the final domain.
