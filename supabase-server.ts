import { createServerComponentClient, createRouteHandlerClient } from "@supabase/auth-helpers-nextjs";
import { cookies } from "next/headers";

export function supabaseServer() {
  return createServerComponentClient({ cookies });
}
export function supabaseRoute() {
  return createRouteHandlerClient({ cookies });
}
