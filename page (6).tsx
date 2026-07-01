"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import AdminSidebar from "@/components/AdminSidebar";
import { useAdminAuth } from "@/lib/admin-auth";
import { supabaseBrowser } from "@/lib/supabase-browser";
import toast, { Toaster } from "react-hot-toast";
import type { Category } from "@/types";

export default function AdminCategoriesPage() {
  const { loading } = useAdminAuth();
  const [cats, setCats] = useState<Category[]>([]);

  async function fetchCats() {
    const sb = supabaseBrowser();
    const { data } = await sb.from("categories").select("*").order("sort_order");
    setCats((data as Category[]) || []);
  }

  useEffect(() => { fetchCats(); }, []);

  async function toggleVisibility(cat: Category) {
    const sb = supabaseBrowser();
    await sb.from("categories").update({ is_visible: !cat.is_visible }).eq("id", cat.id);
    toast.success("Visibility updated");
    fetchCats();
  }

  async function deleteCategory(id: string) {
    if (!confirm("Delete this category and all its products?")) return;
    const sb = supabaseBrowser();
    await sb.from("categories").delete().eq("id", id);
    toast.success("Deleted");
    fetchCats();
  }

  async function moveOrder(cat: Category, dir: -1 | 1) {
    const sb = supabaseBrowser();
    await sb.from("categories").update({ sort_order: cat.sort_order + dir }).eq("id", cat.id);
    fetchCats();
  }

  if (loading) return <div className="flex h-screen items-center justify-center bg-[#0a0a0a] text-white/40 text-sm">Loading…</div>;

  return (
    <div className="flex">
      <Toaster position="top-right" />
      <AdminSidebar />
      <div className="flex-1 p-10">
        <div className="flex items-center justify-between">
          <h1 className="font-serif text-2xl text-white">Categories</h1>
          <Link href="/admin/categories/new" className="bg-[#B08D57] px-5 py-2 text-xs uppercase tracking-widest text-white">
            + Add Category
          </Link>
        </div>

        <div className="mt-8 overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-white/10 text-left text-xs uppercase tracking-widest text-white/30">
                <th className="pb-3 pr-6">Name</th>
                <th className="pb-3 pr-6">Slug</th>
                <th className="pb-3 pr-6">Order</th>
                <th className="pb-3 pr-6">Visible</th>
                <th className="pb-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {cats.length === 0 && (
                <tr><td colSpan={5} className="py-8 text-center text-white/30">No categories yet. Add one!</td></tr>
              )}
              {cats.map((c) => (
                <tr key={c.id} className="border-b border-white/5 hover:bg-white/5">
                  <td className="py-3 pr-6 text-white">{c.name}</td>
                  <td className="py-3 pr-6 text-white/40">{c.slug}</td>
                  <td className="py-3 pr-6">
                    <div className="flex gap-1">
                      <button onClick={() => moveOrder(c, -1)} className="px-1 text-white/30 hover:text-white">↑</button>
                      <span className="text-white/40">{c.sort_order}</span>
                      <button onClick={() => moveOrder(c, 1)} className="px-1 text-white/30 hover:text-white">↓</button>
                    </div>
                  </td>
                  <td className="py-3 pr-6">
                    <button onClick={() => toggleVisibility(c)} className={`text-xs ${c.is_visible ? "text-green-400" : "text-white/30"}`}>
                      {c.is_visible ? "Visible" : "Hidden"}
                    </button>
                  </td>
                  <td className="py-3 flex gap-3">
                    <Link href={`/admin/categories/${c.id}/edit`} className="text-xs text-[#B08D57] hover:underline">Edit</Link>
                    <button onClick={() => deleteCategory(c.id)} className="text-xs text-red-400 hover:underline">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
