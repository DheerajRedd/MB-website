# MICROBASE COMPUTERS — Website Brainstorm & Plan

> **Status:** Planning phase — no implementation yet.  
> **Goal:** Align on structure, design, tech, and content before building.

---

## 1. Company Summary (from your brief)

| Item         | Detail                                                                            |
| ------------ | --------------------------------------------------------------------------------- |
| **Name**     | MICROBASE COMPUTERS                                                               |
| **Est.**     | 1996                                                                              |
| **Focus**    | Hardware, Software, Networking — Enterprise to SOHO                               |
| **Team**     | ~20 (Hardware, Software, Network Engineers)                                       |
| **Notable**  | Exclusive/Preferred partner for Dr Reddy's Labs, Defense, Institutions, Corporate |
| **Growth**   | “200% growth every year” (Rupee/Dollar)                                           |
| **Services** | AMC for computers & peripherals; full IT solutions                                |

**Partnerships / Credentials:**

- HP India — Authorized Business Partner (Best Account Management, FTPP, E-points)
- HP India — Authorized Service Provider (Laptops, Servers, Desktops, Printers till 2010)
- TVS Electronics — Authorized Dealer (Excellency Award)
- Genuine INTEL Dealer
- IBM Business Partner
- Channel partner: Cisco, IBM, Samsung, D-Link, Toshiba
- Recognized Small Scale Industry

**Product categories (examples):** Servers, Workstations, Desktops, Notebooks, Routers, LCD Monitors, LaserJet Printers (Colour/Mono), Scanjets, Digital Sender, Backup solutions, Modems, Jet direct cards, etc.

---

## 2. Brand & Logo — Highlighted

The MICROBASE COMPUTERS logo is the primary brand identifier and **must be highlighted and prominent** across the site.

### Logo asset

- **File:** `assets/.../WhatsApp_Image_2023-12-28_at_11.54.38_AM-ec6845c8-df4f-436d-b3cb-ea53ba1d1828.png`  
  (Copy to project as e.g. `public/logo-microbase.png` or `public/logo-microbase.svg` for use in code.)
- **Composition:** Geometric faceted “M” symbol (multi-tone red) + company name “MICROBASE COMPUTERS” (leading “M” in red, rest in white), on dark/black.
- **Style:** Modern, angular, high-contrast; red + white on black.

### Where the logo must be highlighted

1. **Header (all pages)** — Logo left-aligned, always visible; sticky/fixed so it stays on scroll. Link to Home. Slightly larger than “just nav” so it reads as the brand anchor.
2. **Home — Hero** — Logo (or logo + tagline) featured in the hero section so the first thing visitors see is the brand.
3. **Footer** — Logo in footer (e.g. above or beside address/links) for consistency and trust on every page.
4. **Favicon** — Use the “M” symbol or logo mark as favicon for browser tab identity.

### Logo usage rules (implementation)

- Use the provided asset at sufficient size so the geometric “M” and text are crisp (e.g. min height 40–48px in header, larger in hero).
- Prefer PNG with transparency (or SVG if available) so the logo can sit on both dark and light backgrounds; on light sections use a version on dark strip or ensure contrast (e.g. dark nav bar behind logo).
- Do not stretch, add effects, or change colours; keep red/white/black as in the asset.
- Optional: subtle hover or focus state on the header logo (e.g. slight scale or opacity) to show it’s clickable.

### Brand colours (from logo)

- **Primary:** Red (multi-tones from the “M” — use main red for buttons/accents).
- **Secondary:** White (text and “COMPUTERS” part of wordmark).
- **Base:** Black / near-black (backgrounds where logo appears, header/footer, hero option).
- **Contrast:** Ensure WCAG contrast when using red/white on black (the logo already does this).

---

## 3. Site Structure & Pages

### Core pages

| Page                     | Purpose                              | Main content                                                                         |
| ------------------------ | ------------------------------------ | ------------------------------------------------------------------------------------ |
| **Home**                 | First impression, value prop, trust  | Hero, “About us” snippet, key solutions, partners, CTA to Solutions/Services/Contact |
| **Solutions**            | What you solve (by segment/use-case) | Enterprise, SOHO, Institutions, Defense; hardware + software + networking            |
| **Services**             | What you deliver operationally       | AMC, support, sales, implementation, maintenance; “200% growth” story                |
| **Products / Catalogue** | Browse & filter 500+ products        | Categories, filters, search, product cards, optional “Request quote”                 |
| **Contact**              | Get in touch                         | Address, phone, email, map, simple form (or link to email)                           |

### Optional (can add later)

- **About Us** — Full story, team, milestones (1996 → now)
- **Partners / Certifications** — Badges, logos, awards
- **Careers** — If you hire
- **Support / Downloads** — Drivers, manuals, FAQs

**Suggestion:** Start with the 5 core pages; add About, Partners, Careers when content is ready.

---

## 4. Design Direction (Fresh, modern, animated)

### Visual style

- **Look:** Professional, trustworthy, tech-forward — aligned with the logo’s sharp, geometric, modern feel.
- **Colours (from logo — see §2):**
  - Primary: **Red** (brand red from the “M”; use for CTAs, key accents, links).
  - Secondary: **White** (headings or body on dark areas; “COMPUTERS” in wordmark).
  - Base: **Black / near-black** (header, footer, hero option; ensures logo is always highlighted).
  - Neutrals on light sections: Off-white, light grey for backgrounds; dark grey/charcoal for body text.
  - No competing accent colour; red is the highlight.
- **Typography:**
  - Clear sans-serif for headings (e.g. Plus Jakarta Sans, DM Sans, Outfit).
  - Readable body font; good contrast and size for accessibility.
- **Imagery:**
  - Real photos (office, team, products) if available; otherwise quality stock (IT, teamwork, servers, devices).
  - Consistent style (e.g. same colour grade).

### “Latest” trends we can use

1. **Subtle motion**
   - Fade/slide on scroll (sections, cards).
   - Staggered animations for lists/cards.
   - Smooth hover states (lift, border/glow).
2. **Layout**
   - Clear sections with plenty of whitespace.
   - Optional: bento-grid or card grids for solutions/services.
   - Sticky or fixed header; optional mega-menu for Products.
3. **Trust**
   - Partner logos strip.
   - Short testimonials or “Trusted by” (e.g. Dr Reddy’s, institutions).
   - Certifications/badges (HP, Intel, IBM, etc.).
4. **Performance**
   - No heavy 3D or video unless needed; prefer CSS/lightweight JS animations.

### Animation stack (Next.js + React)

- **Framer Motion** — Scroll-triggered and hover animations, layout transitions.
- **CSS** — Transitions, simple keyframes (no extra JS).
- **Optional:** A light “cursor follow” or “magnetic” button only if it fits the brand.

**Principles:** Animations should feel fast (200–400 ms), purposeful, and not block content or SEO.

---

## 5. Tech Stack

| Layer               | Choice                           | Why                                    |
| ------------------- | -------------------------------- | -------------------------------------- |
| **Framework**       | Next.js 14+ (App Router)         | SSR/SSG, SEO, API routes, great DX     |
| **UI**              | React 18                         | Components, ecosystem                  |
| **Styling**         | Tailwind CSS                     | Fast, consistent, easy responsive      |
| **Animation**       | Framer Motion                    | Scroll + hover, layout animations      |
| **Forms**           | React Hook Form + Zod (optional) | Contact form validation                |
| **Data (products)** | JSON/MDX or CMS later            | Start simple; migrate to CMS if needed |
| **Hosting**         | Vercel (or similar)              | Fits Next.js, good performance         |

**Optimization (from day one):**

- Next.js Image for all images (responsive, lazy, WebP).
- Semantic HTML (header, main, section, nav, footer).
- Meta tags and Open Graph per page.
- Sitemap + robots.txt.
- Core Web Vitals focus (LCP, FID/INP, CLS).

---

## 5. Product Catalogue (500 products)

### Requirements

- Support **500+ products** without slowing the site.
- “Good showcase”: clear categories, filters, search, presentable cards.

### Data model (conceptual)

Each product could have:

- `id`, `name`, `slug`, `category`, `subcategory`
- `shortDescription`, `fullDescription` (optional)
- `image` (main), `gallery[]` (optional)
- `brand` (HP, Cisco, Intel, etc.)
- `attributes` (e.g. specs: RAM, storage, form factor) for filters
- `featured` (boolean) for “Featured products” on Home
- `price` or “Request quote” only (as you prefer)

### Implementation options

| Option                                    | Pros                                      | Cons                                                   |
| ----------------------------------------- | ----------------------------------------- | ------------------------------------------------------ |
| **A. JSON/MDX in repo**                   | No backend, simple, free                  | Edits = code deploy; 500 items = one big or many files |
| **B. Headless CMS (e.g. Sanity, Strapi)** | Non-dev can add/edit products, media      | Setup + hosting; need auth                             |
| **C. Spreadsheet → JSON (build time)**    | Easy to edit in Excel/Sheets; no CMS cost | Export step before deploy                              |

**Recommendation for v1:**

- **Option A or C:** Store products as JSON (e.g. by category or one `products.json`).
- Use **pagination** (e.g. 24–48 per page) and **client-side or server-side filters** (category, brand, attributes).
- **Static generation:** Pre-build product listing pages (e.g. `/products`, `/products/[category]`, `/products/[category]/[slug]`) so the site stays fast.
- Later: move to a CMS if you need non-developers to manage 500+ products daily.

### Catalogue UX

- **Navigation:** Mega-menu or dropdown: Categories → Subcategories.
- **Listing:** Grid of cards (image, name, short desc, brand, “View” / “Request quote”).
- **Filters:** Sidebar or top bar: Category, Brand, key specs (e.g. “Server”, “Desktop”).
- **Search:** By name, brand, or tags (can be client-side for 500 items or server-side if you add an API).
- **Product detail page:** Full description, gallery, specs, CTA (Contact / Request quote).

---

## 7. Content Checklist (before implementation)

### Home

- [ ] Hero headline + subline (one sentence value prop).
- [ ] 2–3 short “About” paragraphs (from your brief).
- [ ] 3–6 “Solutions” teasers (with icons or images).
- [ ] Partner logos (HP, Intel, IBM, Cisco, Samsung, D-Link, Toshiba, TVS).
- [ ] One strong CTA (e.g. “Get a solution” → Solutions or Contact).

### Solutions

- [ ] Segment-based sections: Enterprise, SOHO, Institutions, Defense.
- [ ] For each: problem → your solution (hardware + software + networking).
- [ ] Optional: case snippet (e.g. “Dr Reddy’s Laboratories Ltd”) if allowed.

### Services

- [ ] List: AMC, support, sales, implementation, maintenance.
- [ ] Short “growth & commitment” message (200% growth, nourishment, etc.).
- [ ] Process or “How we work” (optional).

### Products

- [ ] Category list (Servers, Workstations, Desktops, Notebooks, Networking, Printers, etc.).
- [ ] Decision: real product data (CSV/JSON) now or placeholder structure + 20–30 sample products first.

### Contact

- [ ] Company name, address, phone, email.
- [ ] Map embed (Google Maps) or link.
- [ ] Contact form fields: Name, Email, Phone, Subject, Message.

---

## 7. SEO & Performance

- **SEO:** Unique `<title>` and meta description per page; semantic headings (one H1 per page).
- **Performance:** Next.js Image, minimal JS, lazy-load below fold; aim for 90+ Lighthouse performance.
- **Accessibility:** Contrast, focus states, alt text, ARIA where needed.

---

## 9. Open Decisions (to align on)

1. **Logo asset:** Use the provided PNG as-is, or do you have an SVG / higher-res version for sharper scaling?
2. **Product data:** Start with 20–50 real products + structure for 500, or prepare full 500 from day one?
3. **Contact:** Form that sends email (e.g. Resend, SendGrid) or mailto + phone only for v1?
4. **Languages:** English only for now, or plan for multi-language (e.g. Hindi) later?
5. **About / Partners:** Separate “About Us” and “Partners” pages in v1 or merge into Home?
6. **“Request quote” on products:** Button that goes to Contact with product pre-filled, or separate form?

---

## 9. Suggested Build Order (after we lock the plan)

1. **Setup:** Next.js, Tailwind, Framer Motion, folder structure.
2. **Design system:** Colours, typography, buttons, cards, section layout.
3. **Layout:** Header (nav) with **logo highlighted** (left, prominent, sticky), footer with logo, responsive.
4. **Home:** Hero with **logo featured**, about, solutions teaser, partners, footer.
5. **Solutions & Services:** Content + animations.
6. **Contact:** Page + form (or mailto).
7. **Products:** Data structure, listing (with filters/pagination), product detail page.
8. **Polish:** SEO, performance, accessibility, content tweaks.

---

## Next step

Once you’re happy with this plan (and any edits you want), we can:

- Lock the sitemap and page list.
- Decide product data approach and filters.
- Fix design direction (colours, one reference site you like).
- Then implement step by step as in Section 10.

If you tell me your preferences on the “Open Decisions” and any changes to structure or design, I’ll update this document and we can move to implementation when you say go.
