"use client";
import { useEffect, useState } from "react";
import AdminSidebar from "@/components/AdminSidebar";
import { useAdminAuth } from "@/lib/admin-auth";
import { supabaseBrowser } from "@/lib/supabase-browser";
import ProductForm from "@/components/ProductForm";
import { Toaster } from "react-hot-toast";
import type { Product } from "@/types";

export default function EditProductPage({ params }: { params: { id: string } }) {
  const { loading } = useAdminAuth();
  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    const sb = supabaseBrowser();
    sb.from("products").select("*").eq("id", params.id).single().then(({ data }) => setProduct(data as Product));
  }, [params.id]);

  if (loading || !product) return (
    <div className="flex h-screen items-center justify-center bg-[#0a0a0a] text-white/40 text-sm">
      {loading ? "Checking auth…" : "Loading product…"}
    </div>
  );

  return (
    <div className="flex">
      <Toaster position="top-right" />
      <AdminSidebar />
      <div className="flex-1 overflow-y-auto p-10 max-w-4xl">
        <h1 className="font-serif text-2xl text-white">Edit Product</h1>
        <ProductForm mode="edit" productId={params.id} initial={product} />
      </div>
    </div>
  );
}
