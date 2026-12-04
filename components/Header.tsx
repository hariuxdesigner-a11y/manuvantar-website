"use client";

import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Plus, Minus } from "lucide-react";
import { nav } from "@/content/site";
import { groups, industries, getService } from "@/lib/content";
import { Logo } from "./Logo";

type MenuKey = "services" | "industries" | null;
const ease = [0.16, 1, 0.3, 1] as const;

export function Header() {
  const pathname = usePathname();
  const reduce = useSafeReducedMotion();
  const [open, setOpen] = useState<MenuKey>(null);
  const [mobile, setMobile] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hover, setHover] = useState<string | null>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastY = useRef(0);

  useEffect(() => {
    setOpen(null);
    setMobile(false);
  }, [pathname]);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 8);
      setHidden(y > 160 && y > lastY.current && !open);
      lastY.current = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [open]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(null);
        setMobile(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    document.documentElement.style.overflow = mobile ? "hidden" : "";
  }, [mobile]);

  const enter = (k: MenuKey) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpen(k);
  };
  const leave = () => {
    closeTimer.current = setTimeout(() => setOpen(null), 160);
  };

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + "/");
  const indicator = hover ?? nav.find((n) => isActive(n.href))?.href ?? null;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ${hidden && !mobile ? "-translate-y-full" : ""}`}
      style={{ transitionTimingFunction: "cubic-bezier(.16,1,.3,1)" }}
      onMouseLeave={leave}
    >
      <div
        className={`relative z-20 border-b transition-colors duration-300 ${
          scrolled || open || mobile ? "border-line bg-paper" : "border-transparent bg-transparent"
        }`}
      >
        <div className="shell flex h-[4.5rem] items-center justify-between gap-6">
          <Link href="/" aria-label="Manuvantar Technologies, home" className="shrink-0">
            <Logo />
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <ul className="flex items-center gap-1" onMouseLeave={() => setHover(null)}>
              {nav.map((item) => (
                <li
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => {
                    setHover(item.href);
                    enter(item.menu ?? null);
                  }}
                >
                  {item.menu ? (
                    <div className="flex items-center">
                      <Link
                        href={item.href}
                        className="relative block px-3.5 py-2 text-[0.95rem] tracking-[-0.01em]"
                        aria-current={isActive(item.href) ? "page" : undefined}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        className="-ml-1 grid size-8 place-items-center rounded-full text-muted hover:bg-paper-2 hover:text-ink"
                        aria-expanded={open === item.menu}
                        aria-controls={`menu-${item.menu}`}
                        aria-label={`Show ${item.label} menu`}
                        onClick={() => setOpen(open === item.menu ? null : item.menu!)}
                        onFocus={() => enter(item.menu!)}
                      >
                        <Plus size={12} className={`transition-transform duration-300 ${open === item.menu ? "rotate-45" : ""}`} />
                      </button>
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      className="relative block px-3.5 py-2 text-[0.95rem] tracking-[-0.01em]"
                      aria-current={isActive(item.href) ? "page" : undefined}
                      onFocus={() => setOpen(null)}
                    >
                      {item.label}
                    </Link>
                  )}
                  {indicator === item.href && (
                    <motion.span
                      layoutId="nav-indicator"
                      className="absolute bottom-0 left-3.5 right-3.5 h-px bg-ink"
                      transition={reduce ? { duration: 0 } : { duration: 0.5, ease }}
                    />
                  )}
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <Link href="/contact" className="btn btn-ink hidden !h-11 sm:inline-flex" onMouseEnter={() => enter(null)}>
              Discuss your project <ArrowUpRight size={16} className="arrow" />
            </Link>
            <button
              type="button"
              className="grid size-11 place-items-center rounded-full border border-line-strong lg:hidden"
              aria-expanded={mobile}
              aria-controls="mobile-menu"
              aria-label={mobile ? "Close menu" : "Open menu"}
              onClick={() => setMobile((m) => !m)}
            >
              <span className="relative block h-3 w-5">
                <span className={`absolute left-0 h-px w-5 bg-ink transition-all duration-300 ${mobile ? "top-1.5 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-px w-5 bg-ink transition-all duration-300 ${mobile ? "top-1.5 -rotate-45" : "top-3"}`} />
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Desktop mega menus */}
      <AnimatePresence>
        {open && (
          <motion.div
            key={open}
            id={`menu-${open}`}
            className="absolute inset-x-0 top-full z-10 hidden border-b border-line bg-paper lg:block"
            initial={reduce ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease }}
            onMouseEnter={() => enter(open)}
          >
            {open === "services" ? <ServicesMenu /> : <IndustriesMenu />}
          </motion.div>
        )}
      </AnimatePresence>
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 top-[4.5rem] -z-10 hidden bg-ink/10 lg:block"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(null)}
            aria-hidden
          />
        )}
      </AnimatePresence>

      {/* Mobile menu */}
      <AnimatePresence>{mobile && <MobileMenu />}</AnimatePresence>
    </header>
  );
}

function ServicesMenu() {
  return (
    <div className="shell grid grid-cols-5 gap-6 py-10">
      {groups.map((g) => (
        <div key={g.id} className="border-t border-line pt-4">
          <Link href={`/services#${g.id}`} className="group block">
            <span className="t-label text-muted">{g.index} / {g.verb}</span>
            <span className="mt-2 block text-lg font-medium tracking-tight group-hover:text-accent">{g.name}</span>
          </Link>
          <ul className="mt-5 space-y-2.5">
            {g.services.map((s) => {
              const svc = getService(s)!;
              return (
                <li key={s}>
                  <Link href={`/services/${s}`} className="ulink text-[0.95rem] text-ink-2 hover:text-ink">
                    {svc.shortName}
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
      <div className="col-span-5 flex items-center justify-between border-t border-line pt-5">
        <p className="text-sm text-muted">Twelve services in five capability groups, each linked to the industries it serves.</p>
        <div className="flex gap-6 text-sm">
          <Link href="/services#capability-map" className="ulink">Service × industry map</Link>
          <Link href="/services" className="ulink">All services →</Link>
        </div>
      </div>
    </div>
  );
}

function IndustriesMenu() {
  return (
    <div className="shell grid grid-cols-12 gap-8 py-10">
      <div className="col-span-4 border-t border-line pt-4">
        <span className="t-label text-muted">Industries</span>
        <p className="mt-3 max-w-sm text-lg leading-snug tracking-tight">
          Each industry page shows only the services that genuinely apply to it, with practical use cases.
        </p>
        <Link href="/industries" className="ulink mt-6 inline-block text-sm">All industries →</Link>
      </div>
      <ul className="col-span-8 grid grid-cols-2 gap-x-8">
        {industries.map((ind, i) => (
          <li key={ind.slug} className="border-t border-line">
            <Link href={`/industries/${ind.slug}`} className="group flex items-baseline gap-4 py-3">
              <span className="t-label w-6 text-muted">{String(i + 1).padStart(2, "0")}</span>
              <span className="text-[0.98rem] group-hover:text-accent">{ind.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function MobileMenu() {
  const [section, setSection] = useState<string | null>(null);
  const toggle = (k: string) => setSection((s) => (s === k ? null : k));
  return (
    <motion.div
      id="mobile-menu"
      data-lenis-prevent
      className="fixed inset-0 top-[4.5rem] z-10 overflow-y-auto bg-paper lg:hidden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.25 }}
    >
      <nav aria-label="Mobile" className="shell pb-16 pt-4">
        <ul>
          <li className="border-b border-line">
            <button type="button" className="flex w-full items-center justify-between py-5 text-3xl tracking-tight" aria-expanded={section === "services"} onClick={() => toggle("services")}>
              Services {section === "services" ? <Minus size={20} /> : <Plus size={20} />}
            </button>
            {section === "services" && (
              <div className="pb-6">
                <Link href="/services" className="t-label mb-4 block text-accent">All services →</Link>
                {groups.map((g) => (
                  <div key={g.id} className="mb-5">
                    <p className="t-label text-muted">{g.index} / {g.name}</p>
                    <ul className="mt-2 space-y-2">
                      {g.services.map((s) => (
                        <li key={s}>
                          <Link href={`/services/${s}`} className="text-lg">{getService(s)!.name}</Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            )}
          </li>
          <li className="border-b border-line">
            <button type="button" className="flex w-full items-center justify-between py-5 text-3xl tracking-tight" aria-expanded={section === "industries"} onClick={() => toggle("industries")}>
              Industries {section === "industries" ? <Minus size={20} /> : <Plus size={20} />}
            </button>
            {section === "industries" && (
              <ul className="space-y-2 pb-6">
                <li><Link href="/industries" className="t-label mb-2 block text-accent">All industries →</Link></li>
                {industries.map((ind) => (
                  <li key={ind.slug}>
                    <Link href={`/industries/${ind.slug}`} className="text-lg">{ind.name}</Link>
                  </li>
                ))}
              </ul>
            )}
          </li>
          {[
            { label: "Our Work", href: "/work" },
            { label: "About", href: "/about" },
            { label: "Insights", href: "/insights" },
            { label: "Contact", href: "/contact" },
          ].map((n) => (
            <li key={n.href} className="border-b border-line">
              <Link href={n.href} className="block py-5 text-3xl tracking-tight">{n.label}</Link>
            </li>
          ))}
        </ul>
        <Link href="/contact" className="btn btn-ink mt-8 w-full justify-center">
          Discuss your project <ArrowUpRight size={16} />
        </Link>
      </nav>
    </motion.div>
  );
}
