"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { supabaseBrowser } from "@/lib/supabase-browser";
import { uploadToCloudinary } from "@/lib/cloudinary";
import toast from "react-hot-toast";
import type { Category, Subcategory, Product } from "@/types";

function slugify(str: string) { return str.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }

interface ProductFormProps {
  initial?: Partial<Product>;
  productId?: string;
  mode: "new" | "edit";
}

export default function ProductForm({ initial, productId, mode }: ProductFormProps) {
  const router = useRouter();
  const [cats, setCats] = useState<Category[]>([]);
  const [subs, setSubs] = useState<Subcategory[]>([]);
  const [filteredSubs, setFilteredSubs] = useState<Subcategory[]>([]);
  const [imageFiles, setImageFiles] = useState<File[]>([]);
  const [existingImages, setExistingImages] = useState<string[]>(initial?.images || []);
  const [imagePreviews, setImagePreviews] = useState<string[]>([]);
  const [saving, setSaving] = useState(false);

  const [form, setForm] = useState({
    name: initial?.name || "",
    slug: initial?.slug || "",
    description: initial?.description || "",
    category_id: initial?.category_id || "",
    subcategory_id: initial?.subcategory_id || "",
    dimensions: initial?.dimensions || "",
    material: initial?.material || "Marble",
    weight: initial?.weight || "",
    finish: initial?.finish || "",
    is_featured: initial?.is_featured || false,
    is_available: initial?.is_available !== false,
    sort_order: initial?.sort_order || 0,
    meta_title: initial?.meta_title || "",
    meta_description: initial?.meta_description || "",
    whatsapp_message: initial?.whatsapp_message || "",
  });

  useEffect(() => {
    const sb = supabaseBrowser();
    Promise.all([
      sb.from("categories").select("id,name").order("name"),
      sb.from("subcategories").select("*").order("name"),
    ]).then(([{ data: c }, { data: s }]) => {
      setCats((c as Category[]) || []);
      setSubs((s as Subcategory[]) || []);
    });
  }, []);

  useEffect(() => {
    if (form.category_id) {
      setFilteredSubs(subs.filter(s => s.category_id === form.category_id));
    } else {
      setFilteredSubs(subs);
    }
  }, [form.category_id, subs]);

  function handleName(v: string) { setForm(f => ({ ...f, name: v, slug: mode === "new" ? slugify(v) : f.slug })); }

  function handleFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files || []);
    setImageFiles(prev => [...prev, ...files]);
    setImagePreviews(prev => [...prev, ...files.map(f => URL.createObjectURL(f))]);
  }

  function removeExistingImage(url: string) {
    setExistingImages(prev => prev.filter(i => i !== url));
  }

  function removeNewImage(idx: number) {
    setImageFiles(prev => prev.filter((_, i) => i !== idx));
    setImagePreviews(prev => prev.filter((_, i) => i !== idx));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const uploadedUrls = await Promise.all(imageFiles.map(f => uploadToCloudinary(f)));
      const allImages = [...existingImages, ...uploadedUrls];

      const payload = { ...form, images: allImages };
      const sb = supabaseBrowser();

      if (mode === "new") {
        const { error } = await sb.from("products").insert(payload);
        if (error) throw error;
        toast.success("Product created!");
      } else {
        const { error } = await sb.from("products").update({ ...payload, updated_at: new Date().toISOString() }).eq("id", productId!);
        if (error) throw error;
        toast.success("Saved!");
      }
      router.push("/admin/products");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Save failed");
    }
    setSaving(false);
  }

  const inp = "mt-2 w-full border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none focus:border-[#B08D57]";
  const sel = "mt-2 w-full border border-white/10 bg-[#1a1a1a] px-4 py-2.5 text-sm text-white outline-none focus:border-[#B08D57]";
  const lab = "block text-xs uppercase tracking-widest text-white/50";

  return (
    <form onSubmit={handleSubmit} className="mt-8 space-y-6">
      {/* Name & Slug */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={lab}>Product Name *</label>
          <input required value={form.name} onChange={e => handleName(e.target.value)} className={inp} />
        </div>
        <div>
          <label className={lab}>Slug</label>
          <input value={form.slug} onChange={e => setForm(f => ({ ...f, slug: e.target.value }))} className={inp} />
        </div>
      </div>

      {/* Category & Subcategory */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={lab}>Category</label>
          <select value={form.category_id} onChange={e => setForm(f => ({ ...f, category_id: e.target.value, subcategory_id: "" }))} className={sel}>
            <option value="">No category</option>
            {cats.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div>
          <label className={lab}>Subcategory</label>
          <select value={form.subcategory_id} onChange={e => setForm(f => ({ ...f, subcategory_id: e.target.value }))} className={sel}>
            <option value="">No subcategory</option>
            {filteredSubs.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </div>
      </div>

      {/* Description */}
      <div>
        <label className={lab}>Description</label>
        <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} rows={5} className={inp} />
      </div>

      {/* Specs */}
      <div className="grid gap-5 sm:grid-cols-2 md:grid-cols-4">
        {[
          { key: "dimensions", label: "Dimensions (e.g. 12×8×6 in)" },
          { key: "material", label: "Material" },
          { key: "weight", label: "Weight" },
          { key: "finish", label: "Finish" },
        ].map(({ key, label }) => (
          <div key={key}>
            <label className={lab}>{label}</label>
            <input value={form[key as keyof typeof form] as string} onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))} className={inp} />
          </div>
        ))}
      </div>

      {/* Toggles */}
      <div className="flex flex-wrap gap-8">
        <label className="flex items-center gap-3 cursor-pointer">
          <input type="checkbox" checked={form.is_featured} onChange={e => setForm(f => ({ ...f, is_featured: e.target.checked }))} className="h-4 w-4 accent-[#B08D57]" />
          <span className="text-sm text-white/70">Featured on homepage</span>
        </label>
        <label className="flex items-center gap-3 cursor-pointer">
          <input type="checkbox" checked={form.is_available} onChange={e => setForm(f => ({ ...f, is_available: e.target.checked }))} className="h-4 w-4 accent-[#B08D57]" />
          <span className="text-sm text-white/70">In Stock (uncheck = Made to Order)</span>
        </label>
      </div>

      {/* WhatsApp message */}
      <div>
        <label className={lab}>Custom WhatsApp Message (leave blank for default)</label>
        <input value={form.whatsapp_message} onChange={e => setForm(f => ({ ...f, whatsapp_message: e.target.value }))} className={inp} placeholder="Hello, I am interested in {product_name}…" />
      </div>

      {/* SEO */}
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={lab}>Meta Title</label>
          <input value={form.meta_title} onChange={e => setForm(f => ({ ...f, meta_title: e.target.value }))} className={inp} />
        </div>
        <div>
          <label className={lab}>Meta Description</label>
          <input value={form.meta_description} onChange={e => setForm(f => ({ ...f, meta_description: e.target.value }))} className={inp} />
        </div>
      </div>

      {/* Images */}
      <div>
        <label className={lab}>Product Images</label>
        <input type="file" accept="image/*" multiple onChange={handleFiles}
          className="mt-2 w-full border border-dashed border-white/20 bg-white/5 p-4 text-sm text-white/50 file:mr-4 file:bg-[#B08D57] file:text-white file:text-xs file:uppercase file:tracking-widest file:border-0 file:px-4 file:py-2 cursor-pointer" />
        <p className="mt-1 text-xs text-white/30">You can select multiple images. First image = cover.</p>

        <div className="mt-4 flex flex-wrap gap-3">
          {existingImages.map(url => (
            <div key={url} className="relative">
              <Image src={url} alt="" width={100} height={100} className="h-24 w-24 object-cover border border-white/10" />
              <button type="button" onClick={() => removeExistingImage(url)}
                className="absolute -right-2 -top-2 h-5 w-5 rounded-full bg-red-500 text-xs text-white leading-5 text-center">×</button>
            </div>
          ))}
          {imagePreviews.map((src, i) => (
            <div key={src + i} className="relative">
              <img src={src} alt="" className="h-24 w-24 object-cover border border-[#B08D57]/40" />
              <button type="button" onClick={() => removeNewImage(i)}
                className="absolute -right-2 -top-2 h-5 w-5 rounded-full bg-red-500 text-xs text-white leading-5 text-center">×</button>
              <span className="absolute bottom-0 left-0 bg-[#B08D57] px-1 text-[10px] text-white">New</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex gap-4 pt-2">
        <button type="submit" disabled={saving} className="bg-[#B08D57] px-8 py-3 text-xs uppercase tracking-widest text-white disabled:opacity-50">
          {saving ? "Saving & Uploading…" : mode === "new" ? "Create Product" : "Save Changes"}
        </button>
        <button type="button" onClick={() => router.back()} className="text-xs uppercase tracking-widest text-white/40 hover:text-white">Cancel</button>
      </div>
    </form>
  );
}
