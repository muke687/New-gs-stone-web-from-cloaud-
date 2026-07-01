"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabaseBrowser } from "@/lib/supabase-browser";

export function useAdminAuth() {
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const supabase = supabaseBrowser();
    supabase.auth.getSession().then(({ data }) => {
      if (!data.session) {
        router.replace("/admin/login");
      } else {
        setLoading(false);
      }
    });
  }, [router]);

  return { loading };
}

export async function adminSignOut() {
  const supabase = supabaseBrowser();
  await supabase.auth.signOut();
  window.location.href = "/admin/login";
}
