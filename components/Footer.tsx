import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { site } from "@/content/site";
import { groups, industries, getService } from "@/lib/content";
import { Logo, Wordmark } from "./Logo";

export function Footer() {
  return (
    <footer className="overflow-hidden bg-night text-paper">
      <div className="shell pb-10 pt-20 md:pt-28">
        <div className="grid-12 gap-y-14">
          <div className="col-span-12 lg:col-span-4">
            <Logo inverted />
            <p className="mt-6 max-w-sm text-paper/70">
              A multidisciplinary technology company bringing together branding, digital media, visualisation, engineering, software, AI and digital twins.
            </p>
            <div className="mt-8 space-y-1 text-paper/90">
              <a href={`mailto:${site.email}`} className="ulink block text-xl tracking-tight">{site.email}</a>
              <p className="text-paper/60">{site.address.locality} – {site.address.postalCode}, {site.address.country}</p>
            </div>
          </div>

          <nav aria-label="Footer services" className="col-span-12 grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-8 xl:grid-cols-5">
            {groups.map((g) => (
              <div key={g.id}>
                <p className="t-label text-paper/50">{g.index} / {g.verb}</p>
                <ul className="mt-4 space-y-2.5">
                  {g.services.map((s) => (
                    <li key={s}>
                      <Link href={`/services/${s}`} className="ulink inline-block py-1 text-sm text-paper/80 hover:text-paper">{getService(s)!.shortName}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          <nav aria-label="Footer industries" className="col-span-12 border-t border-night-line pt-8 lg:col-span-8 lg:col-start-5">
            <p className="t-label text-paper/50">Industries</p>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2.5">
              {industries.map((i) => (
                <li key={i.slug}>
                  <Link href={`/industries/${i.slug}`} className="ulink inline-block py-1 text-sm text-paper/80 hover:text-paper">{i.shortName}</Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-24 flex flex-col gap-8 border-t border-night-line pt-8 md:flex-row md:items-end md:justify-between">
          <Link href="/contact" className="group flex items-end gap-4">
            <span className="t-h2">Start a conversation</span>
            <ArrowUpRight className="mb-2 size-10 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1" strokeWidth={1.2} />
          </Link>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-paper/60">
            <li><Link href="/about" className="ulink hover:text-paper">About</Link></li>
            <li><Link href="/work" className="ulink hover:text-paper">Our Work</Link></li>
            <li><Link href="/insights" className="ulink hover:text-paper">Insights</Link></li>
            <li><Link href="/contact" className="ulink hover:text-paper">Contact</Link></li>
            <li><Link href="/privacy" className="ulink hover:text-paper">Privacy</Link></li>
          </ul>
        </div>
        <p className="mt-10 text-xs text-paper/60">© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
        <div aria-hidden className="mt-14 select-none opacity-[0.08]">
          <Wordmark className="w-full" color="#f5f3ef" />
        </div>
      </div>
    </footer>
  );
}
