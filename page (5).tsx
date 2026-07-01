"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import AdminSidebar from "@/components/AdminSidebar";
import { useAdminAuth } from "@/lib/admin-auth";
import { supabaseBrowser } from "@/lib/supabase-browser";
import { uploadToCloudinary } from "@/lib/cloudinary";
import toast, { Toaster } from "react-hot-toast";
import type { Category } from "@/types";

export default function EditCategoryPage({ params }: { params: { id: string } }) {
  const { loading } = useAdminAuth();
  const router = useRouter();
  const [form, setForm] = useState({ name: "", slug: "", description: "", meta_title: "", meta_description: "" });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const sb = supabaseBrowser();
    sb.from("categories").select("*").eq("id", params.id).single().then(({ data }) => {
      if (data) {
        const c = data as Category;
        setForm({ name: c.name, slug: c.slug, description: c.description || "", meta_title: c.meta_title || "", meta_description: c.meta_description || "" });
        setImagePreview(c.image_url || "");
      }
    });
  }, [params.id]);

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const f = e.target.files?.[0];
    if (!f) return;
    setImageFile(f);
    setImagePreview(URL.createObjectURL(f));
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      let image_url: string | undefined;
      if (imageFile) image_url = await uploadToCloudinary(imageFile);
      const sb = supabaseBrowser();
      const update: Record<string, unknown> = { ...form };
      if (image_url) update.image_url = image_url;
      const { error } = await sb.from("categories").update(update).eq("id", params.id);
      if (error) throw error;
      toast.success("Saved!");
      router.push("/admin/categories");
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Save failed";
      toast.error(msg);
    }
    setSaving(false);
  }

  if (loading) return null;

  return (
    <div className="flex">
      <Toaster position="top-right" />
      <AdminSidebar />
      <div className="flex-1 p-10 max-w-2xl">
        <h1 className="font-serif text-2xl text-white">Edit Category</h1>
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          {[
            { key: "name", label: "Name" },
            { key: "slug", label: "Slug" },
            { key: "description", label: "Description" },
            { key: "meta_title", label: "Meta Title" },
            { key: "meta_description", label: "Meta Description" },
          ].map(({ key, label }) => (
            <div key={key}>
              <label className="block text-xs uppercase tracking-widest text-white/50">{label}</label>
              <input
                value={form[key as keyof typeof form]}
                onChange={e => setForm(f => ({ ...f, [key]: e.target.value }))}
                className="mt-2 w-full border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none focus:border-[#B08D57]"
              />
            </div>
          ))}
          <div>
            <label className="block text-xs uppercase tracking-widest text-white/50">Image</label>
            <input type="file" accept="image/*" onChange={handleFile} className="mt-2 text-sm text-white/60" />
            {imagePreview && <img src={imagePreview} alt="preview" className="mt-3 h-32 w-48 object-cover border border-white/10" />}
          </div>
          <div className="flex gap-4 pt-2">
            <button type="submit" disabled={saving} className="bg-[#B08D57] px-6 py-2 text-xs uppercase tracking-widest text-white disabled:opacity-50">
              {saving ? "Saving…" : "Save Changes"}
            </button>
            <button type="button" onClick={() => router.back()} className="text-xs uppercase tracking-widest text-white/40 hover:text-white">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}
