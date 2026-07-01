"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import AdminSidebar from "@/components/AdminSidebar";
import { useAdminAuth } from "@/lib/admin-auth";
import { supabaseBrowser } from "@/lib/supabase-browser";
import toast, { Toaster } from "react-hot-toast";
import type { Subcategory, Category } from "@/types";

export default function AdminSubcategoriesPage() {
  const { loading } = useAdminAuth();
  const [subs, setSubs] = useState<Subcategory[]>([]);
  const [cats, setCats] = useState<Category[]>([]);

  async function fetch() {
    const sb = supabaseBrowser();
    const [{ data: s }, { data: c }] = await Promise.all([
      sb.from("subcategories").select("*").order("sort_order"),
      sb.from("categories").select("id,name").order("name"),
    ]);
    setSubs((s as Subcategory[]) || []);
    setCats((c as Category[]) || []);
  }

  useEffect(() => { fetch(); }, []);

  async function deleteSub(id: string) {
    if (!confirm("Delete this subcategory?")) return;
    const sb = supabaseBrowser();
    await sb.from("subcategories").delete().eq("id", id);
    toast.success("Deleted");
    fetch();
  }

  async function toggleVisibility(sub: Subcategory) {
    const sb = supabaseBrowser();
    await sb.from("subcategories").update({ is_visible: !sub.is_visible }).eq("id", sub.id);
    fetch();
  }

  const catName = (id: string) => cats.find(c => c.id === id)?.name || "—";

  if (loading) return null;

  return (
    <div className="flex">
      <Toaster position="top-right" />
      <AdminSidebar />
      <div className="flex-1 p-10">
        <div className="flex items-center justify-between">
          <h1 className="font-serif text-2xl text-white">Subcategories</h1>
          <Link href="/admin/subcategories/new" className="bg-[#B08D57] px-5 py-2 text-xs uppercase tracking-widest text-white">
            + Add Subcategory
          </Link>
        </div>
        <table className="mt-8 w-full text-sm">
          <thead>
            <tr className="border-b border-white/10 text-left text-xs uppercase tracking-widest text-white/30">
              <th className="pb-3 pr-6">Name</th>
              <th className="pb-3 pr-6">Category</th>
              <th className="pb-3 pr-6">Slug</th>
              <th className="pb-3 pr-6">Visible</th>
              <th className="pb-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {subs.length === 0 && <tr><td colSpan={5} className="py-8 text-center text-white/30">No subcategories yet.</td></tr>}
            {subs.map(s => (
              <tr key={s.id} className="border-b border-white/5 hover:bg-white/5">
                <td className="py-3 pr-6 text-white">{s.name}</td>
                <td className="py-3 pr-6 text-white/40">{catName(s.category_id)}</td>
                <td className="py-3 pr-6 text-white/40">{s.slug}</td>
                <td className="py-3 pr-6">
                  <button onClick={() => toggleVisibility(s)} className={`text-xs ${s.is_visible ? "text-green-400" : "text-white/30"}`}>
                    {s.is_visible ? "Visible" : "Hidden"}
                  </button>
                </td>
                <td className="py-3 flex gap-3">
                  <Link href={`/admin/subcategories/${s.id}/edit`} className="text-xs text-[#B08D57] hover:underline">Edit</Link>
                  <button onClick={() => deleteSub(s.id)} className="text-xs text-red-400 hover:underline">Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
