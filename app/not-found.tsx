import Link from "next/link";

export default function NotFound() {
  return (
    <section className="shell flex min-h-[80dvh] flex-col justify-end pb-24 pt-40">
      <p className="t-label text-muted">404</p>
      <h1 className="t-h1 mt-4 max-w-4xl">This page doesn&apos;t exist, or has moved.</h1>
      <div className="mt-10 flex flex-wrap gap-3">
        <Link href="/" className="btn btn-ink">Back to home</Link>
        <Link href="/services" className="btn btn-line">Explore services</Link>
      </div>
    </section>
  );
}
