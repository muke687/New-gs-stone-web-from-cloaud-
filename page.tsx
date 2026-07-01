"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AdminSidebar from "@/components/AdminSidebar";
import { useAdminAuth } from "@/lib/admin-auth";
import { supabaseBrowser } from "@/lib/supabase-browser";
import { uploadToCloudinary } from "@/lib/cloudinary";
import toast, { Toaster } from "react-hot-toast";
import type { Category } from "@/types";

function slugify(str: string) { return str.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, ""); }

export default function NewSubcategoryPage() {
  const { loading } = useAdminAuth();
  const router = useRouter();
  const [cats, setCats] = useState<Category[]>([]);
  const [form, setForm] = useState({ name: "", slug: "", category_id: "" });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    supabaseBrowser().from("categories").select("id,name").then(({ data }) => setCats((data as Category[]) || []));
  }, []);

  function handleName(v: string) { setForm(f => ({ ...f, name: v, slug: slugify(v) })); }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      let image_url = null;
      if (imageFile) image_url = await uploadToCloudinary(imageFile);
      const sb = supabaseBrowser();
      const { error } = await sb.from("subcategories").insert({ ...form, image_url });
      if (error) throw error;
      toast.success("Subcategory created!");
      router.push("/admin/subcategories");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Error");
    }
    setSaving(false);
  }

  if (loading) return null;

  return (
    <div className="flex">
      <Toaster position="top-right" />
      <AdminSidebar />
      <div className="flex-1 p-10 max-w-2xl">
        <h1 className="font-serif text-2xl text-white">New Subcategory</h1>
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label className="block text-xs uppercase tracking-widest text-white/50">Parent Category *</label>
            <select required value={form.category_id} onChange={e => setForm(f => ({ ...f, category_id: e.target.value }))}
              className="mt-2 w-full border border-white/10 bg-[#1a1a1a] px-4 py-2.5 text-sm text-white outline-none focus:border-[#B08D57]">
              <option value="">Select category…</option>
              {cats.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-white/50">Name *</label>
            <input required value={form.name} onChange={e => handleName(e.target.value)}
              className="mt-2 w-full border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none focus:border-[#B08D57]" />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-white/50">Slug</label>
            <input value={form.slug} onChange={e => setForm(f => ({ ...f, slug: e.target.value }))}
              className="mt-2 w-full border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none focus:border-[#B08D57]" />
          </div>
          <div>
            <label className="block text-xs uppercase tracking-widest text-white/50">Image</label>
            <input type="file" accept="image/*" onChange={e => { const f = e.target.files?.[0]; if(f){setImageFile(f);setImagePreview(URL.createObjectURL(f));} }}
              className="mt-2 text-sm text-white/60" />
            {imagePreview && <img src={imagePreview} className="mt-3 h-28 w-40 object-cover border border-white/10" />}
          </div>
          <div className="flex gap-4 pt-2">
            <button type="submit" disabled={saving} className="bg-[#B08D57] px-6 py-2 text-xs uppercase tracking-widest text-white disabled:opacity-50">
              {saving ? "Saving…" : "Create"}
            </button>
            <button type="button" onClick={() => router.back()} className="text-xs uppercase tracking-widest text-white/40 hover:text-white">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}
