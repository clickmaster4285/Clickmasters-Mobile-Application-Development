"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { useCmsNav } from "@/components/cms/CmsNavContext";
import type { NavGroup, NavLink } from "./nav-data";
import { iconFor } from "./nav-icons";
import { IndustryArt } from "./IndustryArt";

// 600px-wide copy of logo_white.webp (displayed at <=263 CSS px).
const logo = "/assets/logo_white_600.webp";

/**
 * Header with accessible mega menus. Menu panels are in the server HTML
 * (hidden until opened) so crawlers see every link; prefetch is off so
 * hidden links do not cost bandwidth. Opens on hover (pointer) or click,
 * closes on Escape, outside click, or navigation.
 */
export function NavbarClient({ groups }: { groups: NavGroup[] }) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSection, setMobileSection] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  // ERP header items are additive: appended after the site's own links,
  // skipping any whose URL the site already links to.
  const known = new Set(
    groups.flatMap((g) => [g.hub?.href, ...g.links.map((l) => l.href)]),
  );
  const cmsLinks = useCmsNav().header.filter((g) => !known.has(g.href));

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close menus on navigation.
  useEffect(() => {
    setOpenId(null);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenId(null);
        setMobileOpen(false);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenId(null);
      }
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onClick);
    };
  }, []);

  const openSoon = (id: string) => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    setOpenId(id);
  };
  const closeSoon = () => {
    if (closeTimer.current) clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpenId(null), 120);
  };

  return (
    <header
      ref={navRef}
      className="fixed top-3 inset-x-0 z-50 flex justify-center px-3 md:top-4 md:px-4"
    >
      <nav
        aria-label="Main"
        className={`relative flex w-full max-w-7xl items-center gap-2 rounded-full border px-3 py-2 transition-colors duration-300 md:px-5 md:py-2.5 ${
          scrolled || openId
            ? "border-white/10 bg-ink/95 shadow-[0_18px_60px_-20px_rgba(0,0,0,0.6)] backdrop-blur-xl"
            : "border-white/10 bg-ink/70 backdrop-blur-md"
        }`}
      >
        <Link
          href="/"
          className="flex shrink-0 items-center pl-1 pr-2"
          aria-label="ClickMasters home"
        >
          <img
            src={logo}
            alt="ClickMasters"
            width={600}
            height={73}
            className="h-4 w-auto md:h-5"
          />
        </Link>

        <ul className="hidden flex-1 items-center justify-center gap-0 text-[13.5px] font-medium text-cream/80 xl:flex">
          {groups.map((group) => {
            const open = openId === group.id;
            if (group.href) {
              return (
                <li key={group.id}>
                  <Link
                    href={group.href}
                    aria-current={pathname === group.href ? "page" : undefined}
                    className={`inline-flex whitespace-nowrap rounded-full px-2 py-2 transition-colors 2xl:px-3 hover:text-cream ${
                      pathname === group.href ? "text-cream" : ""
                    }`}
                  >
                    {group.label}
                  </Link>
                </li>
              );
            }
            return (
              <li
                key={group.id}
                // Hover opens menus for mouse users only; touch and pen use
                // the button tap, so a tap does not open and close at once.
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") openSoon(group.id);
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType === "mouse") closeSoon();
                }}
              >
                <button
                  type="button"
                  aria-expanded={open}
                  aria-controls={`menu-${group.id}`}
                  onClick={() => setOpenId(open ? null : group.id)}
                  className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-2 py-2 transition-colors 2xl:px-3 hover:text-cream ${
                    open ? "text-cream" : ""
                  }`}
                >
                  {group.label}
                  <ChevronDown
                    aria-hidden="true"
                    className={`size-3.5 transition-transform ${open ? "rotate-180" : ""}`}
                  />
                </button>
                <div
                  id={`menu-${group.id}`}
                  className={`${open ? "block" : "hidden"} absolute inset-x-0 top-full pt-3`}
                >
                  <MenuPanel group={group} pathname={pathname} />
                </div>
              </li>
            );
          })}

          {/* ERP CMS header navigation (empty unless set in the ERP) */}
          {cmsLinks.map((g) => (
            <li key={`cms-${g.href}-${g.label}`}>
              <a
                href={g.href}
                {...(g.target
                  ? { target: g.target, rel: "noopener noreferrer" }
                  : {})}
                className="rounded-full px-3 py-2 transition-colors hover:text-cream"
              >
                {g.label}
              </a>
            </li>
          ))}
        </ul>

        <Link
          href="/contact"
          className="ml-auto hidden shrink-0 items-center gap-1.5 rounded-full whitespace-nowrap bg-pink-strong px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-hot-pink sm:inline-flex xl:ml-0 xl:px-4 2xl:px-5"
        >
          Get a Free Consultation
        </Link>

        <button
          type="button"
          className="ml-auto p-2 text-cream sm:ml-1 xl:hidden"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          aria-controls="mobile-menu"
          onClick={() => setMobileOpen((v) => !v)}
        >
          {mobileOpen ? (
            <X className="size-5" aria-hidden="true" />
          ) : (
            <Menu className="size-5" aria-hidden="true" />
          )}
        </button>
      </nav>

      <div
        id="mobile-menu"
        className={`${mobileOpen ? "block" : "hidden"} animate-menu-in-down absolute inset-x-3 top-16 max-h-[calc(100vh-5rem)] overflow-y-auto rounded-3xl border border-white/10 bg-[#0b0b0d] p-3 sm:left-auto sm:w-[420px] xl:hidden`}
      >
        <ul className="divide-y divide-white/5">
          {groups.map((group) => {
            const open = mobileSection === group.id;
            if (group.href) {
              return (
                <li key={group.id}>
                  <Link
                    href={group.href}
                    onClick={() => setMobileOpen(false)}
                    className="block px-3 py-4 font-semibold text-cream"
                  >
                    {group.label}
                  </Link>
                </li>
              );
            }
            const mobileLinks = [
              ...(group.hub ? [group.hub] : []),
              ...group.links,
              ...(group.columns?.flatMap((c) => c.links) ?? []),
            ].filter(
              (link, i, all) =>
                all.findIndex((l) => l.href === link.href) === i,
            );
            return (
              <li key={group.id}>
                <button
                  type="button"
                  aria-controls={`mobile-${group.id}`}
                  aria-expanded={open}
                  onClick={() => setMobileSection(open ? null : group.id)}
                  className="flex w-full items-center justify-between px-3 py-4 text-left font-semibold text-cream"
                >
                  {group.label}
                  <ChevronDown
                    aria-hidden="true"
                    className={`size-4 transition-transform ${open ? "rotate-180" : ""}`}
                  />
                </button>
                {group.columns ? (
                  <div
                    id={`mobile-${group.id}`}
                    className={`${open ? "block" : "hidden"} space-y-4 px-3 pb-4`}
                  >
                    {group.hub ? (
                      <Link
                        href={group.hub.href}
                        prefetch={false}
                        onClick={() => setMobileOpen(false)}
                        className="block text-sm font-semibold text-hot-pink"
                      >
                        {group.hub.label} →
                      </Link>
                    ) : null}
                    {group.columns.map((column) => (
                      <div key={column.heading}>
                        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cream/45">
                          {column.heading}
                        </p>
                        <ul className="mt-2 flex flex-wrap gap-1.5">
                          {column.links.map((link) => (
                            <li key={link.label}>
                              <Link
                                href={link.href}
                                prefetch={false}
                                onClick={() => setMobileOpen(false)}
                                className="block rounded-full bg-white/[0.06] px-3 py-1.5 text-sm text-cream/80 hover:bg-white/10 hover:text-cream"
                              >
                                {link.label}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                ) : (
                  <ul
                    id={`mobile-${group.id}`}
                    className={`${open ? "block" : "hidden"} pb-3`}
                  >
                    {mobileLinks.map((link) => (
                      <li key={link.href}>
                        <Link
                          href={link.href}
                          prefetch={false}
                          onClick={() => setMobileOpen(false)}
                          className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-cream/80 hover:bg-white/5 hover:text-cream"
                        >
                          <MenuIcon href={link.href} small />
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
          {cmsLinks
            .flatMap((g) => [g, ...g.items])
            .map((l) => (
              <li key={`cms-m-${l.href}-${l.label}`}>
                <a
                  href={l.href}
                  {...(l.target
                    ? { target: l.target, rel: "noopener noreferrer" }
                    : {})}
                  className="block px-3 py-4 font-semibold text-cream"
                >
                  {l.label}
                </a>
              </li>
            ))}
        </ul>
        <Link
          href="/contact"
          onClick={() => setMobileOpen(false)}
          className="mt-3 flex items-center justify-center rounded-full bg-pink-strong px-5 py-3.5 font-semibold text-white"
        >
          Get a Free Consultation
        </Link>
      </div>
    </header>
  );
}

function MenuIcon({ href, small = false }: { href: string; small?: boolean }) {
  const Icon = iconFor(href);
  return (
    <span
      className={`grid shrink-0 place-items-center rounded-xl bg-gradient-to-br from-white/[0.12] to-white/[0.03] text-hot-pink ring-1 ring-white/10 transition-colors group-hover/item:from-pink-strong group-hover/item:to-hot-pink group-hover/item:text-white ${
        small ? "size-8" : "size-10"
      }`}
    >
      <Icon aria-hidden="true" className={small ? "size-4" : "size-[18px]"} />
    </span>
  );
}

function IconLink({ link, current }: { link: NavLink; current: boolean }) {
  return (
    <Link
      href={link.href}
      prefetch={false}
      aria-current={current ? "page" : undefined}
      className="group/item flex items-start gap-3 rounded-2xl p-3 transition-colors hover:bg-white/[0.05] focus-visible:bg-white/[0.05]"
    >
      <MenuIcon href={link.href} />
      <span className="min-w-0">
        <span className="block text-sm font-semibold text-cream">
          {link.label}
        </span>
        {link.blurb ? (
          <span className="mt-0.5 block text-xs leading-snug text-cream/50 line-clamp-2">
            {link.blurb}
          </span>
        ) : null}
      </span>
    </Link>
  );
}

function IndustryCard({ link, current }: { link: NavLink; current: boolean }) {
  const slug = link.href.split("/").pop() ?? "";
  return (
    <Link
      href={link.href}
      prefetch={false}
      aria-current={current ? "page" : undefined}
      className="group block overflow-hidden rounded-2xl bg-white/[0.04] ring-1 ring-white/10 transition-all hover:-translate-y-0.5 hover:ring-hot-pink/60"
    >
      <IndustryArt
        slug={slug}
        label={link.label}
        image={link.image}
        compact
        className="h-20 w-full"
      />
      <span className="block px-3 py-2.5 text-[13px] font-semibold leading-tight text-cream">
        {link.label}
      </span>
    </Link>
  );
}

function MenuPanel({ group, pathname }: { group: NavGroup; pathname: string }) {
  const industries = group.variant === "industries";
  const cols = industries
    ? "grid-cols-3 xl:grid-cols-4"
    : group.wide
      ? "grid-cols-2 xl:grid-cols-3"
      : group.links.length > 4
        ? "grid-cols-2"
        : "grid-cols-1";
  return (
    <div className="animate-menu-in mx-auto max-h-[calc(100vh-7rem)] overflow-y-auto rounded-[1.75rem] border border-white/10 bg-[#0b0b0d] p-3 shadow-[0_40px_120px_-30px_rgba(0,0,0,0.8)]">
      <div
        className={`grid gap-3 ${
          group.feature ? "grid-cols-[260px_1fr]" : "grid-cols-1"
        }`}
      >
        {group.feature ? (
          <Link
            href={group.feature.href}
            prefetch={false}
            className="group relative flex flex-col justify-end overflow-hidden rounded-[1.4rem] bg-gradient-to-br from-pink-strong via-hot-pink to-electric p-6 text-white"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  "radial-gradient(circle, rgba(255,255,255,0.8) 1px, transparent 1.2px)",
                backgroundSize: "16px 16px",
              }}
            />
            <div
              aria-hidden="true"
              className="absolute -right-10 -top-10 size-44 rounded-full bg-white/20 blur-2xl transition-transform duration-500 group-hover:scale-125"
            />
            <span className="relative text-[11px] font-semibold uppercase tracking-[0.2em] text-white/75">
              {group.label}
            </span>
            <span className="relative mt-2 font-display text-xl font-extrabold leading-tight">
              {group.feature.title}
            </span>
            <span className="relative mt-2 text-sm leading-relaxed text-white/80">
              {group.feature.body}
            </span>
            <span className="relative mt-5 inline-flex items-center gap-1.5 text-sm font-semibold">
              {group.feature.cta}
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover:translate-x-1"
              />
            </span>
          </Link>
        ) : null}

        <div className="min-w-0 p-2">
          {group.columns ? (
            <div className="grid grid-cols-4 gap-x-6 gap-y-6 p-2">
              {group.columns.map((column) => (
                <div key={column.heading}>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-hot-pink">
                    {column.heading}
                  </p>
                  <ul className="mt-3 space-y-1">
                    {column.links.map((link) => (
                      <li key={link.label}>
                        <Link
                          href={link.href}
                          prefetch={false}
                          className="group/tech -mx-2 flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-cream/75 transition-colors hover:bg-white/[0.05] hover:text-cream"
                        >
                          <span className="size-1 rounded-full bg-cream/30 transition-colors group-hover/tech:bg-hot-pink" />
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          ) : null}
          <ul
            className={`grid gap-1.5 ${cols} ${industries ? "gap-3" : ""} ${group.links.length ? "" : "hidden"}`}
          >
            {group.links.map((link) => (
              <li key={link.href}>
                {industries ? (
                  <IndustryCard link={link} current={pathname === link.href} />
                ) : (
                  <IconLink link={link} current={pathname === link.href} />
                )}
              </li>
            ))}
          </ul>

          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-white/[0.03] px-4 py-3">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {group.hub ? (
                <Link
                  href={group.hub.href}
                  prefetch={false}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-hot-pink hover:underline"
                >
                  {group.hub.label}
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              ) : null}
            </div>
            <Link
              href="/contact"
              prefetch={false}
              className="text-sm text-cream/60 hover:text-cream"
            >
              Not sure where to start? Talk to an engineer →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
