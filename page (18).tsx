import type { Metadata } from "next";
import { getSettings } from "@/lib/data";

export const metadata: Metadata = { title: "Privacy Policy" };

export default async function PrivacyPage() {
  const settings = await getSettings();
  return (
    <div className="mx-auto max-w-3xl px-6 py-20 prose-stone">
      <h1 className="font-display text-4xl text-charcoal">Privacy Policy</h1>
      <p className="mt-6 text-stone">
        {settings.business_name} respects your privacy. We collect only the information you choose to share with us
        through contact forms or WhatsApp inquiries, such as your name and message content, solely to respond to your
        request. We do not sell or share your personal information with third parties. Our website may use cookies
        and analytics tools to understand site usage and improve your experience. By using this website, you consent
        to this policy. For any questions, contact us at {settings.email}.
      </p>
    </div>
  );
}
