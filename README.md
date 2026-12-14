# Aureole Process Equipment website

Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion + Lucide.

## Run
    npm install
    cp .env.example .env.local   # then fill in values
    npm run dev                   # http://localhost:3000
    npm run build && npm start

## Structure
- `app/` pages (home, about, products, products/[slug], industries, infrastructure, quality, gallery, blog, contact), `api/enquiry`, `sitemap.ts`, `robots.ts`
- `components/` Header (mega menu), Footer, ProductCard, ProductBrowser (search + filter), EnquiryForm, Counter, Reveal, Placeholder
- `lib/data.ts` all products, industries, stats and contact details (edit here)

## Before launch
- Replace `Placeholder` components with real photos (`next/image`, files in `public/`).
- Set `NEXT_PUBLIC_SITE_URL`, and `RESEND_API_KEY` / `ENQUIRY_TO` / `ENQUIRY_FROM` so enquiries are emailed. Without them the form says delivery is not configured and offers a direct email link.
- Add verified technical specifications and certifications; none are invented here.
- Confirm the statistics and the draft vision/mission wording with the company.
