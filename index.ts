export interface SiteSettings {
  id: number;
  business_name: string;
  tagline: string;
  logo_url: string | null;
  favicon_url: string | null;
  hero_image_url: string | null;
  hero_heading: string;
  hero_subtext: string;
  about_heading: string;
  about_text: string;
  about_image_url: string | null;
  phone: string;
  whatsapp_number: string;
  email: string;
  address: string;
  instagram_url: string;
  facebook_url: string;
  youtube_url: string;
  google_map_embed: string;
  meta_title: string;
  meta_description: string;
  og_image_url: string | null;
  google_analytics_id: string;
  whatsapp_message_template: string;
  primary_color: string;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  image_url: string | null;
  description: string | null;
  meta_title: string | null;
  meta_description: string | null;
  sort_order: number;
  is_visible: boolean;
}

export interface Subcategory {
  id: string;
  category_id: string;
  name: string;
  slug: string;
  image_url: string | null;
  meta_title: string | null;
  meta_description: string | null;
  sort_order: number;
  is_visible: boolean;
}

export interface Product {
  id: string;
  category_id: string | null;
  subcategory_id: string | null;
  name: string;
  slug: string;
  description: string | null;
  dimensions: string | null;
  material: string | null;
  weight: string | null;
  finish: string | null;
  images: string[];
  is_featured: boolean;
  is_available: boolean;
  sort_order: number;
  meta_title: string | null;
  meta_description: string | null;
  whatsapp_message: string | null;
}
