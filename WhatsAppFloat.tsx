"use client";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export default function WhatsAppFloat({
  number,
  template,
}: {
  number: string;
  template: string;
}) {
  const href = buildWhatsAppLink(number, "Hello, I'd like to know more about your marble collections.");
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp"
      className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg shadow-charcoal/20 transition-transform hover:scale-105"
    >
      <svg viewBox="0 0 24 24" className="h-7 w-7 fill-white">
        <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.77.46 3.45 1.27 4.92L2 22l5.31-1.36a9.9 9.9 0 0 0 4.73 1.2h.01c5.46 0 9.9-4.45 9.9-9.92C21.95 6.45 17.5 2 12.04 2zm5.83 14.07c-.25.7-1.24 1.28-2.02 1.45-.55.12-1.27.21-3.69-.79-3.1-1.28-5.1-4.41-5.26-4.62-.15-.2-1.26-1.68-1.26-3.2 0-1.53.8-2.28 1.08-2.59.28-.31.62-.39.82-.39.21 0 .41 0 .59.01.19.01.44-.07.69.53.25.6.86 2.09.93 2.24.08.15.13.33.02.53-.1.2-.16.33-.31.5-.15.18-.32.4-.46.54-.15.15-.31.31-.13.61.18.31.81 1.34 1.74 2.17 1.2 1.07 2.21 1.4 2.52 1.56.31.15.49.13.67-.08.18-.2.78-.91.99-1.22.2-.31.41-.26.69-.15.28.1 1.77.84 2.07.99.31.15.51.23.59.36.08.13.08.74-.18 1.43z" />
      </svg>
    </a>
  );
}
