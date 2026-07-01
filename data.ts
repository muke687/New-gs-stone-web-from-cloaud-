import { supabaseServer } from "./supabase-server";
import type { SiteSettings, Category, Subcategory, Product } from "@/types";

export const DEFAULT_SETTINGS: SiteSettings = {
  id: 1,
  business_name: "GS Stone Crafts",
  tagline: "Artisian Galleria — Marble Crafted to Perfection",
  logo_url: null,
  favicon_url: null,
  hero_image_url: null,
  hero_heading: "Timeless Marble, Handcrafted Forever",
  hero_subtext: "Curated marble handicrafts shaped by generations of artisans.",
  about_heading: "Our Craft",
  about_text: "For generations, GS Stone Crafts has shaped fine marble into heirloom pieces — statues, inlay art, and decor carried from Rajasthan's quarries to homes around the world.",
  about_image_url: null,
  phone: "+91 99999 99999",
  whatsapp_number: "919999999999",
  email: "info@gsstonecrafts.com",
  address: "Makrana, Rajasthan, India",
  instagram_url: "https://instagram.com",
  facebook_url: "https://facebook.com",
  youtube_url: "",
  google_map_embed: "",
  meta_title: "GS Stone Crafts | Premium Marble Handicrafts",
  meta_description: "Handcrafted marble statues, inlay art, and decor — Artisian Galleria by GS Stone Crafts.",
  og_image_url: null,
  google_analytics_id: "",
  whatsapp_message_template: "Hello, I am interested in {product_name}. Could you share more details?",
  primary_color: "#B08D57",
};

export async function getSettings(): Promise<SiteSettings> {
  try {
    const supabase = supabaseServer();
    const { data } = await supabase.from("site_settings").select("*").eq("id", 1).single();
    return (data as SiteSettings) || DEFAULT_SETTINGS;
  } catch {
    return DEFAULT_SETTINGS;
  }
}

export async function getCategories(): Promise<Category[]> {
  try {
    const supabase = supabaseServer();
    const { data } = await supabase
      .from("categories")
      .select("*")
      .eq("is_visible", true)
      .order("sort_order", { ascending: true });
    return (data as Category[]) || [];
  } catch {
    return [];
  }
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  try {
    const supabase = supabaseServer();
    const { data } = await supabase.from("categories").select("*").eq("slug", slug).single();
    return (data as Category) || null;
  } catch {
    return null;
  }
}

export async function getSubcategories(categoryId?: string): Promise<Subcategory[]> {
  try {
    const supabase = supabaseServer();
    let query = supabase.from("subcategories").select("*").eq("is_visible", true).order("sort_order");
    if (categoryId) query = query.eq("category_id", categoryId);
    const { data } = await query;
    return (data as Subcategory[]) || [];
  } catch {
    return [];
  }
}

export async function getProducts(filters?: { categoryId?: string; subcategoryId?: string; featured?: boolean }): Promise<Product[]> {
  try {
    const supabase = supabaseServer();
    let query = supabase.from("products").select("*").order("sort_order");
    if (filters?.categoryId) query = query.eq("category_id", filters.categoryId);
    if (filters?.subcategoryId) query = query.eq("subcategory_id", filters.subcategoryId);
    if (filters?.featured) query = query.eq("is_featured", true);
    const { data } = await query;
    return (data as Product[]) || [];
  } catch {
    return [];
  }
}

export async function getProductBySlug(slug: string): Promise<Product | null> {
  try {
    const supabase = supabaseServer();
    const { data } = await supabase.from("products").select("*").eq("slug", slug).single();
    return (data as Product) || null;
  } catch {
    return null;
  }
}

export async function searchProducts(q: string): Promise<Product[]> {
  try {
    const supabase = supabaseServer();
    const { data } = await supabase
      .from("products")
      .select("*")
      .ilike("name", `%${q}%`)
      .limit(40);
    return (data as Product[]) || [];
  } catch {
    return [];
  }
}
