# GS Stone Crafts — Artisian Galleria
Premium marble handicraft website with a separate Admin Panel.

Built with: **Next.js 14 · TypeScript · Tailwind CSS · Supabase · Cloudinary**

---

## Quick Start

### 1 — Clone & Install

```bash
git clone https://github.com/YOUR_USERNAME/gs-stone-crafts.git
cd gs-stone-crafts
npm install
```

---

### 2 — Supabase Setup

1. Create a free project at [supabase.com](https://supabase.com)
2. Go to **SQL Editor → New Query** and paste the full contents of `supabase/schema.sql` → Run
3. Go to **Project Settings → API** and copy:
   - `Project URL`
   - `anon public` key
   - `service_role` key

**Create the admin user:**
- Supabase Dashboard → **Authentication → Users → Add User**
- Enter a strong email + password  
- ⚠️ Do NOT enable public sign-ups — admin accounts are created manually only

---

### 3 — Cloudinary Setup

1. Sign up free at [cloudinary.com](https://cloudinary.com)
2. Go to **Settings → Upload → Add upload preset**
   - Name it `gs_stone_unsigned`
   - Set to **Unsigned**
3. Copy your **Cloud Name** from the dashboard

---

### 4 — Environment Variables

Copy `.env.example` to `.env.local` and fill in:

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here

NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME=your_cloud_name
NEXT_PUBLIC_CLOUDINARY_UPLOAD_PRESET=gs_stone_unsigned

NEXT_PUBLIC_SITE_URL=https://your-domain.netlify.app
NEXT_PUBLIC_WHATSAPP_NUMBER=919999999999
```

---

### 5 — Run Locally

```bash
npm run dev
```

- Public site: [http://localhost:3000](http://localhost:3000)
- Admin panel: [http://localhost:3000/admin](http://localhost:3000/admin)

---

## Deploy to Netlify

### Option A — Netlify UI

1. Push this repo to GitHub
2. Go to [app.netlify.com](https://app.netlify.com) → **New site from Git**
3. Choose your repo
4. Build settings:
   - **Build command:** `npm run build`
   - **Publish directory:** `.next`
5. Add all env variables from `.env.local` under **Site settings → Environment variables**
6. Deploy!

### Option B — Netlify CLI

```bash
npm install -g netlify-cli
netlify login
netlify init
netlify env:import .env.local
netlify deploy --build --prod
```

---

## Admin Panel

URL: `https://your-domain.netlify.app/admin`

**The admin panel is completely hidden from the public website.** There are no links, buttons, or mentions of it anywhere on the customer-facing pages.

Admin features:
- ✅ Dashboard with stats
- ✅ Products — Create, Edit, Delete, Duplicate, Featured toggle, Availability toggle
- ✅ Multi-image upload per product (Cloudinary)
- ✅ Categories — Create, Edit, Delete, Show/Hide, Reorder
- ✅ Subcategories — Unlimited, linked to categories
- ✅ Site Settings — Everything editable: Business name, logo, hero, about, contact, social links, SEO, Google Analytics, WhatsApp template

---

## Public Website Pages

| Route | Description |
|-------|-------------|
| `/` | Home (hero, categories, featured products, about teaser) |
| `/collections` | All categories |
| `/collections/[slug]` | Category page with products |
| `/product/[slug]` | Product detail with gallery, specs, WhatsApp inquiry |
| `/about` | About page |
| `/contact` | Contact page with WhatsApp + map |
| `/search` | Instant product search |
| `/privacy` | Privacy policy |
| `/terms` | Terms & conditions |
| `/sitemap.xml` | Auto-generated sitemap |
| `/robots.txt` | SEO robots file |

---

## SEO Features

- ✅ Dynamic metadata per page/product/category
- ✅ Open Graph + Twitter Cards
- ✅ JSON-LD Schema (Store + Product)
- ✅ XML Sitemap (auto-generated, all products + categories)
- ✅ robots.txt (blocks /admin and /api)
- ✅ Canonical URLs
- ✅ Google Analytics support
- ✅ Image lazy loading (Next.js Image component)

---

## Folder Structure

```
gs-stone-crafts/
├── app/
│   ├── (site)/               # Public customer website
│   │   ├── layout.tsx        # Nav + footer + WhatsApp button
│   │   ├── page.tsx          # Homepage
│   │   ├── collections/      # Category pages
│   │   ├── product/[slug]/   # Product detail
│   │   ├── about/
│   │   ├── contact/
│   │   ├── search/
│   │   ├── privacy/
│   │   └── terms/
│   ├── admin/                # Admin panel (completely separate)
│   │   ├── login/
│   │   ├── dashboard/
│   │   ├── products/
│   │   ├── categories/
│   │   ├── subcategories/
│   │   └── settings/
│   ├── api/
│   │   └── search/
│   ├── not-found.tsx
│   ├── sitemap.ts
│   └── robots.ts
├── components/
│   ├── Navbar.tsx
│   ├── Footer.tsx
│   ├── MarbleVein.tsx        # Animated gold vein signature element
│   ├── WhatsAppFloat.tsx
│   ├── ProductCard.tsx
│   ├── ProductGallery.tsx    # Image zoom gallery
│   ├── ProductForm.tsx       # Admin product form (new/edit)
│   └── AdminSidebar.tsx
├── lib/
│   ├── data.ts               # Server-side data fetching
│   ├── supabase-server.ts
│   ├── supabase-browser.ts
│   ├── cloudinary.ts
│   ├── whatsapp.ts
│   └── admin-auth.ts
├── types/index.ts
├── supabase/schema.sql       # Full database schema
├── middleware.ts             # Admin route protection
├── .env.example
└── netlify.toml
```

---

## Customisation After Deployment

Everything is editable through the Admin Panel without touching code:
- Business name, logo, favicon
- Hero banner image and text
- About section text and photo
- Contact details (phone, WhatsApp, email, address)
- Social links (Instagram, Facebook, YouTube)
- Google Map embed
- SEO meta title + description
- OG share image
- Google Analytics ID
- WhatsApp message template
- All products, categories, subcategories

---

## Security

- Admin routes protected by Supabase Auth session middleware
- Row-Level Security (RLS) on all Supabase tables
- Admin is invisible from the public website (no links, no buttons)
- Images uploaded via unsigned Cloudinary preset (safe for client-side)
- No credentials ever exposed on the login page
