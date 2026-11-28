import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grid min-h-[60vh] place-items-center px-4 text-center">
      <div>
        <p className="text-8xl font-bold text-brand/20">404</p>
        <h1 className="mt-2 text-3xl font-bold">This page went out for delivery</h1>
        <p className="mt-3 text-muted">We couldn&apos;t find what you were looking for.</p>
        <Link href="/" className="mt-8 inline-block rounded-xl bg-brand px-8 py-3.5 font-bold text-white transition-colors hover:bg-brand-deep">Back to home</Link>
      </div>
    </section>
  );
}
