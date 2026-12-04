import Link from "next/link";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import type { ReactNode } from "react";
import type { Faq } from "@/content/types";
import { JsonLd } from "./JsonLd";
import { breadcrumbLd } from "@/lib/seo";
import { Reveal, LineReveal } from "./Reveal";

export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <>
      <JsonLd data={breadcrumbLd(items)} />
      <nav aria-label="Breadcrumb" className="t-label text-muted">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {items.map((it, i) => (
            <li key={it.path} className="flex items-center gap-2">
              {i < items.length - 1 ? (
                <>
                  <Link href={it.path} className="ulink hover:text-ink">{it.name}</Link>
                  <span aria-hidden>/</span>
                </>
              ) : (
                <span aria-current="page" className="text-ink">{it.name}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}

/** Two-column editorial section header: label on the left, heading/intro on the right. */
export function SectionHead({
  label,
  title,
  intro,
  id,
  as = "h2",
  children,
}: {
  label: string;
  title: string | string[];
  intro?: ReactNode;
  id?: string;
  as?: "h1" | "h2";
  children?: ReactNode;
}) {
  return (
    <div className="grid-12 gap-y-6" id={id}>
      <div className="col-span-12 md:col-span-3">
        <p className="t-label flex items-center gap-2 text-muted">
          <span className="inline-block size-1.5 rounded-full bg-accent" aria-hidden />
          {label}
        </p>
      </div>
      <div className="col-span-12 md:col-span-9">
        <LineReveal as={as} className={as === "h1" ? "t-h1" : "t-h2"} lines={Array.isArray(title) ? title : [title]} />
        {intro &&
          (as === "h1" ? (
            // Page hero: show the intro at once (it is the page's main paint).
            <div className="t-lead mt-6 max-w-3xl text-ink-2">{intro}</div>
          ) : (
            <Reveal delay={0.1}>
              <div className="t-lead mt-6 max-w-3xl text-ink-2">{intro}</div>
            </Reveal>
          ))}
        {children}
      </div>
    </div>
  );
}

export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="border-t border-line">
      {faqs.map((f) => (
        <details key={f.q} className="group border-b border-line">
          <summary className="flex cursor-pointer items-start justify-between gap-6 py-6 text-lg tracking-tight md:text-xl">
            <span>{f.q}</span>
            <Plus className="mt-1 size-5 shrink-0 transition-transform duration-300 group-open:rotate-45" strokeWidth={1.4} />
          </summary>
          <p className="t-body max-w-3xl pb-7 text-ink-2">{f.a}</p>
        </details>
      ))}
    </div>
  );
}

export function CtaBand({
  heading = "Have a Project in Mind? Let's Make It Happen.",
  text = "Whether you are looking for a digital solution, engineering support, product visualisation, software development, AI automation or an ongoing technology partner, let's discuss your requirements.",
  cta = "Start a Conversation",
}: {
  heading?: string;
  text?: string;
  cta?: string;
}) {
  return (
    <section className="bg-accent text-paper" aria-labelledby="cta-heading">
      <div className="shell grid-12 gap-y-10 py-24 md:py-32">
        <div className="col-span-12 lg:col-span-8">
          <h2 id="cta-heading" className="t-h1">{heading}</h2>
        </div>
        <div className="col-span-12 flex flex-col justify-end gap-8 lg:col-span-4">
          <p className="t-lead text-paper/85">{text}</p>
          <Link href="/contact" className="btn btn-paper self-start">
            {cta} <ArrowUpRight size={16} className="arrow" />
          </Link>
        </div>
      </div>
    </section>
  );
}

/** Large editorial row link used for service and industry lists. */
export function RowLink({
  href,
  index,
  title,
  text,
  meta,
}: {
  href: string;
  index?: string;
  title: string;
  text?: string;
  meta?: string;
}) {
  return (
    <Link href={href} className="group grid grid-cols-12 items-baseline gap-x-4 border-b border-line py-6 md:py-7">
      {index && <span className="t-label col-span-2 text-muted md:col-span-1">{index}</span>}
      <span className={`${index ? "col-span-10 md:col-span-5" : "col-span-12 md:col-span-6"} t-h3 transition-colors duration-300 group-hover:text-accent`}>
        {title}
      </span>
      {text && (
        <span className={`${index ? "col-span-10 col-start-3 md:col-span-5 md:col-start-auto" : "col-span-12 md:col-span-5"} mt-2 text-ink-2 md:mt-0`}>
          {text}
          {meta && <span className="t-label mt-2 block text-muted">{meta}</span>}
        </span>
      )}
      <span className="col-span-1 hidden justify-self-end md:block">
        <ArrowRight className="size-5 -translate-x-2 opacity-0 transition-all duration-500 group-hover:translate-x-0 group-hover:opacity-100" strokeWidth={1.4} />
      </span>
    </Link>
  );
}
