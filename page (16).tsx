import type { Metadata } from "next";
import { getSettings } from "@/lib/data";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default async function TermsPage() {
  const settings = await getSettings();
  return (
    <div className="mx-auto max-w-3xl px-6 py-20">
      <h1 className="font-display text-4xl text-charcoal">Terms & Conditions</h1>
      <p className="mt-6 text-stone">
        All product images, descriptions, and content on this website are the property of {settings.business_name} and
        may not be reproduced without permission. Product availability, dimensions, and finish may vary slightly as
        each piece is handcrafted. Pricing and final order details are shared directly via WhatsApp or email inquiry.
        By contacting us through this site, you agree to be reachable via the details you provide. For any disputes,
        please reach out to {settings.email} directly.
      </p>
    </div>
  );
}
