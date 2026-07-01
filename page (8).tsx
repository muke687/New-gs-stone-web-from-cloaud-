"use client";
import { useState } from "react";
import { supabaseBrowser } from "@/lib/supabase-browser";
import { useRouter } from "next/navigation";
import toast, { Toaster } from "react-hot-toast";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleLogin(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    const supabase = supabaseBrowser();
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) {
      toast.error("Invalid credentials. Please try again.");
    } else {
      router.push("/admin/dashboard");
    }
    setLoading(false);
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#0a0a0a]">
      <Toaster position="top-center" />
      <div className="w-full max-w-sm">
        <div className="border border-white/10 bg-[#111] p-10">
          <h1 className="text-center font-serif text-2xl tracking-wide text-white">GS Stone Crafts</h1>
          <p className="mt-1 text-center text-xs uppercase tracking-widest text-white/40">Admin Panel</p>

          <form onSubmit={handleLogin} className="mt-10 space-y-5">
            <div>
              <label className="block text-xs uppercase tracking-widest text-white/50">Email</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-2 w-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none focus:border-[#B08D57] placeholder-white/20"
                placeholder="admin@example.com"
              />
            </div>
            <div>
              <label className="block text-xs uppercase tracking-widest text-white/50">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-2 w-full border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none focus:border-[#B08D57] placeholder-white/20"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#B08D57] py-3 text-xs uppercase tracking-widest text-white disabled:opacity-50"
            >
              {loading ? "Signing in…" : "Sign In"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
