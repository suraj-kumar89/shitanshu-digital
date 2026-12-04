# shitanshu.digital (Next.js)

The homepage, `/thank-you/` and `/meeting-booked/`, converted from the static HTML files to Next.js 16 (App Router, TypeScript). The pages look and behave the same as the originals.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build, all three pages are static
npm start
```

Deploys to Vercel as is (import the folder or push it to a Git repo).

## Where things live

1. `app/(home)/` is the homepage: `page.tsx` (metadata, schema, section order), `layout.tsx`, `home.css`.
2. `app/(confirm)/` holds `/thank-you/` and `/meeting-booked/`, which share `layout.tsx` (header, footer) and `confirm.css`.
3. `components/home/` has one file per homepage section (Hero, Results, Person, WhatIWorkOn, WhyWorkWithMe, HowIThink, ProblemPrompt, Testimonials, WhoThisIsFor, StartForm, Faq, Footer, StickyBar, WhatsAppButton, CtaDock). Edit copy here.
4. `lib/home/behaviour.ts` holds the homepage interactions (count up, diagrams, carousel, tabs, forms, sticky bar, mobile dock). `HomeBehaviour.tsx` runs it.
5. `lib/promptConfig.ts` holds the title, chips and typed examples for the "biggest problem" prompt, per page. Use `<ProblemPrompt context="google-ads" />` on a service page.
6. `components/shared/Analytics.tsx` holds Google Tag Manager (GTM-5NDG85R) and HubSpot.
7. `components/confirm/` holds the GTM conversion events (`enquiry_received`, `meeting_booked`) and the Calendly embed with its `ty_*` events.
8. `public/images/` holds every image (previously base64 inside the HTML), named by what they show. `public/fonts/` holds Overused Grotesk.

The two route groups are separate root layouts on purpose: the homepage and confirmation stylesheets use the same class names (`.hd`, `.ft`, `.sub`), so they must never load together.

## Still to do (same as the original HTML)

1. Both homepage forms only log to the console. Wire `submitEnquiry()` in `lib/home/behaviour.ts` to HubSpot or your CRM, then redirect to `/thank-you/`.
2. Upload `og-image.jpg` (1200x630) to `public/`.
3. Footer and service links (`/google-ads/`, `/privacy/` etc.) point to pages that do not exist yet.
