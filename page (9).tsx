"use client";
import AdminSidebar from "@/components/AdminSidebar";
import { useAdminAuth } from "@/lib/admin-auth";
import ProductForm from "@/components/ProductForm";
import { Toaster } from "react-hot-toast";

export default function NewProductPage() {
  const { loading } = useAdminAuth();
  if (loading) return null;
  return (
    <div className="flex">
      <Toaster position="top-right" />
      <AdminSidebar />
      <div className="flex-1 overflow-y-auto p-10 max-w-4xl">
        <h1 className="font-serif text-2xl text-white">New Product</h1>
        <ProductForm mode="new" />
      </div>
    </div>
  );
}
