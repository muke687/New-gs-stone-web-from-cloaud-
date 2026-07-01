-- GS Stone Crafts — Supabase schema
-- Run this in Supabase SQL editor (Project > SQL Editor > New query)

create extension if not exists "uuid-ossp";

-- ───────────────────────────────────────────
-- SITE SETTINGS (single row, everything editable from admin)
-- ───────────────────────────────────────────
create table if not exists site_settings (
  id int primary key default 1,
  business_name text default 'GS Stone Crafts',
  tagline text default 'Artisian Galleria — Marble Crafted to Perfection',
  logo_url text,
  favicon_url text,
  hero_image_url text,
  hero_heading text default 'Timeless Marble, Handcrafted Forever',
  hero_subtext text default 'Curated marble handicrafts shaped by generations of artisans.',
  about_heading text default 'Our Craft',
  about_text text default 'For generations, GS Stone Crafts has shaped fine marble into heirloom pieces.',
  about_image_url text,
  phone text default '+91 99999 99999',
  whatsapp_number text default '919999999999',
  email text default 'info@gsstonecrafts.com',
  address text default 'Makrana, Rajasthan, India',
  instagram_url text default 'https://instagram.com',
  facebook_url text default 'https://facebook.com',
  youtube_url text default '',
  google_map_embed text default '',
  meta_title text default 'GS Stone Crafts | Premium Marble Handicrafts',
  meta_description text default 'Handcrafted marble statues, inlay art, and decor — Artisian Galleria by GS Stone Crafts.',
  og_image_url text,
  google_analytics_id text default '',
  whatsapp_message_template text default 'Hello, I am interested in {product_name}. Could you share more details?',
  primary_color text default '#B08D57',
  updated_at timestamptz default now()
);
insert into site_settings (id) values (1) on conflict (id) do nothing;

-- ───────────────────────────────────────────
-- CATEGORIES
-- ───────────────────────────────────────────
create table if not exists categories (
  id uuid primary key default uuid_generate_v4(),
  name text not null,
  slug text unique not null,
  image_url text,
  description text,
  meta_title text,
  meta_description text,
  sort_order int default 0,
  is_visible boolean default true,
  created_at timestamptz default now()
);

-- ───────────────────────────────────────────
-- SUBCATEGORIES
-- ───────────────────────────────────────────
create table if not exists subcategories (
  id uuid primary key default uuid_generate_v4(),
  category_id uuid references categories(id) on delete cascade,
  name text not null,
  slug text unique not null,
  image_url text,
  meta_title text,
  meta_description text,
  sort_order int default 0,
  is_visible boolean default true,
  created_at timestamptz default now()
);

-- ───────────────────────────────────────────
-- PRODUCTS
-- ───────────────────────────────────────────
create table if not exists products (
  id uuid primary key default uuid_generate_v4(),
  category_id uuid references categories(id) on delete set null,
  subcategory_id uuid references subcategories(id) on delete set null,
  name text not null,
  slug text unique not null,
  description text,
  dimensions text,
  material text default 'Marble',
  weight text,
  finish text,
  images text[] default '{}',
  is_featured boolean default false,
  is_available boolean default true,
  sort_order int default 0,
  meta_title text,
  meta_description text,
  whatsapp_message text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index if not exists idx_products_category on products(category_id);
create index if not exists idx_products_subcategory on products(subcategory_id);
create index if not exists idx_products_slug on products(slug);
create index if not exists idx_categories_slug on categories(slug);
create index if not exists idx_subcategories_slug on subcategories(slug);

-- ───────────────────────────────────────────
-- ROW LEVEL SECURITY
-- Public can READ visible/available content.
-- Only authenticated admin users (Supabase Auth) can write.
-- ───────────────────────────────────────────
alter table site_settings enable row level security;
alter table categories enable row level security;
alter table subcategories enable row level security;
alter table products enable row level security;

create policy "public read settings" on site_settings for select using (true);
create policy "admin write settings" on site_settings for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

create policy "public read visible categories" on categories for select using (true);
create policy "admin write categories" on categories for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

create policy "public read visible subcategories" on subcategories for select using (true);
create policy "admin write subcategories" on subcategories for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

create policy "public read products" on products for select using (true);
create policy "admin write products" on products for all using (auth.role() = 'authenticated') with check (auth.role() = 'authenticated');

-- ───────────────────────────────────────────
-- ADMIN USER
-- Create the admin login from Supabase Dashboard:
-- Authentication > Users > Add User (email + password)
-- Do NOT use Supabase public sign-up — admin accounts are created manually only.
-- ───────────────────────────────────────────
