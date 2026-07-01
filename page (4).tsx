"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import AdminSidebar from "@/components/AdminSidebar";
import { useAdminAuth } from "@/lib/admin-auth";
import { supabaseBrowser } from "@/lib/supabase-browser";
import { uploadToCloudinary } from "@/lib/cloudinary";
import toast, { Toaster } from "react-hot-toast";

function slugify(str: string) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

export default function NewCategoryPage() {
  const { loading } = useAdminAuth();
  const router = useRouter();
  const [form, setForm] = useState({ name: "", slug: "", description: "", meta_title: "", meta_description: "" });
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState("");
  const [saving, setSaving] = useState(false);

  function handleName(v: string) { setForm(f => ({ ...f, name: v, slug: slugify(v) })); }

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
      let image_url = "";
      if (imageFile) image_url = await uploadToCloudinary(imageFile);
      const sb = supabaseBrowser();
      const { error } = await sb.from("categories").insert({ ...form, image_url: image_url || null });
      if (error) throw error;
      toast.success("Category created!");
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
        <h1 className="font-serif text-2xl text-white">New Category</h1>
        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <Field label="Name" required><input required value={form.name} onChange={e => handleName(e.target.value)} /></Field>
          <Field label="Slug (auto-generated)"><input value={form.slug} onChange={e => setForm(f => ({ ...f, slug: e.target.value }))} /></Field>
          <Field label="Description"><textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} rows={3} /></Field>
          <Field label="Meta Title"><input value={form.meta_title} onChange={e => setForm(f => ({ ...f, meta_title: e.target.value }))} /></Field>
          <Field label="Meta Description"><input value={form.meta_description} onChange={e => setForm(f => ({ ...f, meta_description: e.target.value }))} /></Field>
          <div>
            <label className="block text-xs uppercase tracking-widest text-white/50">Category Image</label>
            <input type="file" accept="image/*" onChange={handleFile} className="mt-2 text-sm text-white/60" />
            {imagePreview && <img src={imagePreview} alt="preview" className="mt-3 h-32 w-48 object-cover border border-white/10" />}
          </div>
          <div className="flex gap-4 pt-2">
            <button type="submit" disabled={saving} className="bg-[#B08D57] px-6 py-2 text-xs uppercase tracking-widest text-white disabled:opacity-50">
              {saving ? "Saving…" : "Create Category"}
            </button>
            <button type="button" onClick={() => router.back()} className="text-xs uppercase tracking-widest text-white/40 hover:text-white">Cancel</button>
          </div>
        </form>
      </div>
    </div>
  );
}

function Field({ label, children, required }: { label: string; children: React.ReactNode; required?: boolean }) {
  return (
    <div>
      <label className="block text-xs uppercase tracking-widest text-white/50">{label}{required && " *"}</label>
      <div className="[&_input]:mt-2 [&_input]:w-full [&_input]:border [&_input]:border-white/10 [&_input]:bg-white/5 [&_input]:px-4 [&_input]:py-2.5 [&_input]:text-sm [&_input]:text-white [&_input]:outline-none focus-within:[&_input]:border-[#B08D57] [&_textarea]:mt-2 [&_textarea]:w-full [&_textarea]:border [&_textarea]:border-white/10 [&_textarea]:bg-white/5 [&_textarea]:px-4 [&_textarea]:py-2.5 [&_textarea]:text-sm [&_textarea]:text-white [&_textarea]:outline-none focus-within:[&_textarea]:border-[#B08D57]">
        {children}
      </div>
    </div>
  );
}
