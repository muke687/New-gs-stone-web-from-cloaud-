"use client";
import { useEffect, useState } from "react";
import AdminSidebar from "@/components/AdminSidebar";
import { useAdminAuth } from "@/lib/admin-auth";
import { supabaseBrowser } from "@/lib/supabase-browser";
import { uploadToCloudinary } from "@/lib/cloudinary";
import toast, { Toaster } from "react-hot-toast";
import type { SiteSettings } from "@/types";

type SettingsForm = Omit<SiteSettings, "id">;

export default function AdminSettingsPage() {
  const { loading } = useAdminAuth();
  const [form, setForm] = useState<Partial<SettingsForm>>({});
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [heroFile, setHeroFile] = useState<File | null>(null);
  const [aboutFile, setAboutFile] = useState<File | null>(null);
  const [ogFile, setOgFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [tab, setTab] = useState<"general" | "hero" | "about" | "contact" | "seo" | "social">("general");

  useEffect(() => {
    const sb = supabaseBrowser();
    sb.from("site_settings").select("*").eq("id", 1).single().then(({ data }) => {
      if (data) setForm(data as SettingsForm);
    });
  }, []);

  function set(key: keyof SettingsForm, value: string | boolean) {
    setForm(f => ({ ...f, [key]: value }));
  }

  async function handleSave() {
    setSaving(true);
    try {
      const updates: Partial<SettingsForm> = { ...form };
      if (logoFile) updates.logo_url = await uploadToCloudinary(logoFile);
      if (heroFile) updates.hero_image_url = await uploadToCloudinary(heroFile);
      if (aboutFile) updates.about_image_url = await uploadToCloudinary(aboutFile);
      if (ogFile) updates.og_image_url = await uploadToCloudinary(ogFile);
      const sb = supabaseBrowser();
      const { error } = await sb.from("site_settings").update({ ...updates, updated_at: new Date().toISOString() }).eq("id", 1);
      if (error) throw error;
      toast.success("Settings saved!");
    } catch (err: unknown) {
      toast.error(err instanceof Error ? err.message : "Save failed");
    }
    setSaving(false);
  }

  const inp = "mt-2 w-full border border-white/10 bg-white/5 px-4 py-2.5 text-sm text-white outline-none focus:border-[#B08D57]";
  const lab = "block text-xs uppercase tracking-widest text-white/50";
  const tabs: Array<typeof tab> = ["general", "hero", "about", "contact", "seo", "social"];

  if (loading) return null;

  return (
    <div className="flex">
      <Toaster position="top-right" />
      <AdminSidebar />
      <div className="flex-1 overflow-y-auto p-10">
        <div className="flex items-center justify-between">
          <h1 className="font-serif text-2xl text-white">Site Settings</h1>
          <button onClick={handleSave} disabled={saving} className="bg-[#B08D57] px-6 py-2 text-xs uppercase tracking-widest text-white disabled:opacity-50">
            {saving ? "Saving…" : "Save All Settings"}
          </button>
        </div>

        {/* Tabs */}
        <div className="mt-8 flex gap-1 border-b border-white/10">
          {tabs.map(t => (
            <button key={t} onClick={() => setTab(t)}
              className={`px-5 py-2 text-xs uppercase tracking-widest transition-colors ${tab === t ? "border-b-2 border-[#B08D57] text-[#B08D57]" : "text-white/40 hover:text-white"}`}>
              {t}
            </button>
          ))}
        </div>

        <div className="mt-8 max-w-2xl space-y-6">
          {/* GENERAL */}
          {tab === "general" && <>
            <div>
              <label className={lab}>Business Name</label>
              <input value={form.business_name || ""} onChange={e => set("business_name", e.target.value)} className={inp} />
            </div>
            <div>
              <label className={lab}>Tagline</label>
              <input value={form.tagline || ""} onChange={e => set("tagline", e.target.value)} className={inp} />
            </div>
            <div>
              <label className={lab}>Logo Image</label>
              <input type="file" accept="image/*" onChange={e => setLogoFile(e.target.files?.[0] || null)} className="mt-2 text-sm text-white/60" />
              {form.logo_url && <img src={form.logo_url} alt="logo" className="mt-3 h-16 border border-white/10" />}
            </div>
            <div>
              <label className={lab}>WhatsApp Message Template</label>
              <input value={form.whatsapp_message_template || ""} onChange={e => set("whatsapp_message_template", e.target.value)} className={inp} />
              <p className="mt-1 text-xs text-white/30">Use {"{product_name}"} as placeholder.</p>
            </div>
            <div>
              <label className={lab}>Google Analytics ID (e.g. G-XXXXXXXX)</label>
              <input value={form.google_analytics_id || ""} onChange={e => set("google_analytics_id", e.target.value)} className={inp} />
            </div>
          </>}

          {/* HERO */}
          {tab === "hero" && <>
            <div>
              <label className={lab}>Hero Heading</label>
              <input value={form.hero_heading || ""} onChange={e => set("hero_heading", e.target.value)} className={inp} />
            </div>
            <div>
              <label className={lab}>Hero Subtext</label>
              <textarea value={form.hero_subtext || ""} onChange={e => set("hero_subtext", e.target.value)} rows={3} className={inp} />
            </div>
            <div>
              <label className={lab}>Hero Background Image</label>
              <input type="file" accept="image/*" onChange={e => setHeroFile(e.target.files?.[0] || null)} className="mt-2 text-sm text-white/60" />
              {form.hero_image_url && <img src={form.hero_image_url} alt="hero" className="mt-3 h-28 w-48 object-cover border border-white/10" />}
            </div>
          </>}

          {/* ABOUT */}
          {tab === "about" && <>
            <div>
              <label className={lab}>About Heading</label>
              <input value={form.about_heading || ""} onChange={e => set("about_heading", e.target.value)} className={inp} />
            </div>
            <div>
              <label className={lab}>About Story</label>
              <textarea value={form.about_text || ""} onChange={e => set("about_text", e.target.value)} rows={8} className={inp} />
            </div>
            <div>
              <label className={lab}>About Image</label>
              <input type="file" accept="image/*" onChange={e => setAboutFile(e.target.files?.[0] || null)} className="mt-2 text-sm text-white/60" />
              {form.about_image_url && <img src={form.about_image_url} alt="about" className="mt-3 h-28 w-40 object-cover border border-white/10" />}
            </div>
          </>}

          {/* CONTACT */}
          {tab === "contact" && <>
            {[
              { key: "phone", label: "Phone" },
              { key: "whatsapp_number", label: "WhatsApp Number (digits only, with country code, e.g. 919999999999)" },
              { key: "email", label: "Email" },
              { key: "address", label: "Address" },
            ].map(({ key, label }) => (
              <div key={key}>
                <label className={lab}>{label}</label>
                <input value={(form as Record<string, string>)[key] || ""} onChange={e => set(key as keyof SettingsForm, e.target.value)} className={inp} />
              </div>
            ))}
            <div>
              <label className={lab}>Google Map Embed HTML (iframe)</label>
              <textarea value={form.google_map_embed || ""} onChange={e => set("google_map_embed", e.target.value)} rows={4} className={inp}
                placeholder='<iframe src="https://maps.google.com/..." ></iframe>' />
            </div>
          </>}

          {/* SEO */}
          {tab === "seo" && <>
            <div>
              <label className={lab}>Meta Title</label>
              <input value={form.meta_title || ""} onChange={e => set("meta_title", e.target.value)} className={inp} />
            </div>
            <div>
              <label className={lab}>Meta Description</label>
              <textarea value={form.meta_description || ""} onChange={e => set("meta_description", e.target.value)} rows={3} className={inp} />
            </div>
            <div>
              <label className={lab}>OG / Social Share Image</label>
              <input type="file" accept="image/*" onChange={e => setOgFile(e.target.files?.[0] || null)} className="mt-2 text-sm text-white/60" />
              {form.og_image_url && <img src={form.og_image_url} alt="og" className="mt-3 h-24 w-48 object-cover border border-white/10" />}
            </div>
          </>}

          {/* SOCIAL */}
          {tab === "social" && <>
            {[
              { key: "instagram_url", label: "Instagram URL" },
              { key: "facebook_url", label: "Facebook URL" },
              { key: "youtube_url", label: "YouTube URL (optional)" },
            ].map(({ key, label }) => (
              <div key={key}>
                <label className={lab}>{label}</label>
                <input value={(form as Record<string, string>)[key] || ""} onChange={e => set(key as keyof SettingsForm, e.target.value)} className={inp} />
              </div>
            ))}
          </>}
        </div>

        <div className="mt-10">
          <button onClick={handleSave} disabled={saving} className="bg-[#B08D57] px-8 py-3 text-xs uppercase tracking-widest text-white disabled:opacity-50">
            {saving ? "Saving…" : "Save All Settings"}
          </button>
        </div>
      </div>
    </div>
  );
}
