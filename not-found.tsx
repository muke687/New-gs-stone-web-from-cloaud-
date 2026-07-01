import Link from "next/link";

export default function NotFound() {
  return (
    <html lang="en">
      <body className="flex min-h-screen flex-col items-center justify-center bg-ivory px-6 text-center font-body text-charcoal">
        <p className="font-label text-xs uppercase tracking-widest2 text-gold">Error 404</p>
        <h1 className="mt-4 font-serif text-5xl">This Piece Isn't Here</h1>
        <p className="mt-4 max-w-md text-stone">
          The page you're looking for may have been moved or no longer exists. Explore our marble collections instead.
        </p>
        <Link href="/" className="mt-8 inline-flex border border-charcoal px-7 py-3 font-label text-xs uppercase tracking-widest2 hover:border-gold hover:text-gold">
          Back to Home
        </Link>
      </body>
    </html>
  );
}
