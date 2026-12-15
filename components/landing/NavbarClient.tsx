"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, Check, ChevronDown, Menu, Star, X } from "lucide-react";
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
  const [mobileCategory, setMobileCategory] = useState<string | null>(
    groups.find((g) => g.categories)?.categories?.[0]?.id ?? null,
  );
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
        // Return focus to the menu's trigger when it was inside the menu.
        const active = document.activeElement;
        const panel = active?.closest<HTMLElement>("[id^='menu-']");
        if (panel) {
          document
            .querySelector<HTMLButtonElement>(`[aria-controls="${panel.id}"]`)
            ?.focus();
        }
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
                // Keyboard: close when focus moves to an element outside.
                onBlur={(e) => {
                  const next = e.relatedTarget as Node | null;
                  if (next && !e.currentTarget.contains(next)) {
                    setOpenId((id) => (id === group.id ? null : id));
                  }
                }}
              >
                {group.labelHref ? (
                  // Split control: the label is a link to the section page,
                  // the chevron is a separate button that toggles the menu.
                  <span className="inline-flex items-center">
                    <Link
                      href={group.labelHref}
                      aria-current={
                        pathname === group.labelHref ? "page" : undefined
                      }
                      className={`whitespace-nowrap rounded-full py-2 pl-2 pr-0.5 transition-colors 2xl:pl-3 hover:text-cream ${
                        open || pathname === group.labelHref ? "text-cream" : ""
                      }`}
                    >
                      {group.label}
                    </Link>
                    <button
                      type="button"
                      aria-label={`${open ? "Hide" : "Show"} ${group.label} menu`}
                      aria-expanded={open}
                      aria-controls={`menu-${group.id}`}
                      onClick={() => setOpenId(open ? null : group.id)}
                      className={`grid size-7 place-items-center rounded-full transition-colors hover:bg-white/[0.06] hover:text-cream 2xl:mr-1 ${
                        open ? "text-cream" : ""
                      }`}
                    >
                      <ChevronDown
                        aria-hidden="true"
                        className={`size-3.5 transition-transform ${open ? "rotate-180" : ""}`}
                      />
                    </button>
                  </span>
                ) : (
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
                )}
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
                {group.labelHref ? (
                  <div className="flex items-center">
                    <Link
                      href={group.labelHref}
                      onClick={() => setMobileOpen(false)}
                      aria-current={
                        pathname === group.labelHref ? "page" : undefined
                      }
                      className="flex-1 px-3 py-4 font-semibold text-cream"
                    >
                      {group.label}
                    </Link>
                    <button
                      type="button"
                      aria-label={`${open ? "Hide" : "Show"} ${group.label} links`}
                      aria-controls={`mobile-${group.id}`}
                      aria-expanded={open}
                      onClick={() => setMobileSection(open ? null : group.id)}
                      className="grid size-12 place-items-center rounded-full text-cream hover:bg-white/5"
                    >
                      <ChevronDown
                        aria-hidden="true"
                        className={`size-4 transition-transform ${open ? "rotate-180" : ""}`}
                      />
                    </button>
                  </div>
                ) : (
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
                )}
                {group.categories ? (
                  <div
                    id={`mobile-${group.id}`}
                    className={`${open ? "block" : "hidden"} space-y-1 px-1 pb-3`}
                  >
                    {group.hub && group.hub.href !== group.labelHref ? (
                      <Link
                        href={group.hub.href}
                        prefetch={false}
                        onClick={() => setMobileOpen(false)}
                        className="flex min-h-11 items-center px-2 text-sm font-semibold text-hot-pink"
                      >
                        {group.hub.label} →
                      </Link>
                    ) : null}
                    {group.categories.map((category, index) => {
                      const expanded = mobileCategory === category.id;
                      return (
                        <div
                          key={category.id}
                          className="rounded-2xl bg-white/[0.03] ring-1 ring-white/[0.06]"
                        >
                          {category.href ? (
                            // Category with its own page: the name links to
                            // it, the chevron expands the list.
                            <div className="flex min-h-12 items-center gap-3 pl-3 text-sm font-semibold text-cream">
                              <span className="text-[11px] font-bold tabular-nums text-hot-pink">
                                {String(index + 1).padStart(2, "0")}
                              </span>
                              <Link
                                href={category.href}
                                prefetch={false}
                                aria-current={
                                  pathname === category.href
                                    ? "page"
                                    : undefined
                                }
                                onClick={() => setMobileOpen(false)}
                                className="flex min-h-12 flex-1 items-center gap-1.5"
                              >
                                {category.label}
                                <ArrowRight
                                  aria-hidden="true"
                                  className="size-3.5 text-hot-pink"
                                />
                              </Link>
                              <span className="text-xs font-medium text-cream/40">
                                {category.links.length}
                              </span>
                              <button
                                type="button"
                                aria-label={`${expanded ? "Hide" : "Show"} ${category.label} services`}
                                aria-expanded={expanded}
                                aria-controls={`mobile-cat-${category.id}`}
                                onClick={() =>
                                  setMobileCategory(
                                    expanded ? null : category.id,
                                  )
                                }
                                className="grid size-12 shrink-0 place-items-center rounded-full hover:bg-white/5"
                              >
                                <ChevronDown
                                  aria-hidden="true"
                                  className={`size-4 text-cream/60 transition-transform ${expanded ? "rotate-180" : ""}`}
                                />
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              aria-expanded={expanded}
                              aria-controls={`mobile-cat-${category.id}`}
                              onClick={() =>
                                setMobileCategory(expanded ? null : category.id)
                              }
                              className="flex min-h-12 w-full items-center gap-3 px-3 text-left text-sm font-semibold text-cream"
                            >
                              <span className="text-[11px] font-bold tabular-nums text-hot-pink">
                                {String(index + 1).padStart(2, "0")}
                              </span>
                              <span className="flex-1">{category.label}</span>
                              <span className="text-xs font-medium text-cream/40">
                                {category.links.length}
                              </span>
                              <ChevronDown
                                aria-hidden="true"
                                className={`size-4 text-cream/60 transition-transform ${expanded ? "rotate-180" : ""}`}
                              />
                            </button>
                          )}
                          <ul
                            id={`mobile-cat-${category.id}`}
                            className={`${expanded ? "block" : "hidden"} px-1 pb-2`}
                          >
                            {index === 0 ? (
                              // First category: the pillar page, with its
                              // services nested under it.
                              <MobilePillar
                                pillar={category.links[0]}
                                services={category.links.slice(1)}
                                pathname={pathname}
                                onNavigate={() => setMobileOpen(false)}
                              />
                            ) : (
                              category.links.map((link) => (
                                <li key={link.href}>
                                  <Link
                                    href={link.href}
                                    prefetch={false}
                                    aria-current={
                                      pathname === link.href
                                        ? "page"
                                        : undefined
                                    }
                                    onClick={() => setMobileOpen(false)}
                                    className="flex items-center gap-3 rounded-xl px-2 py-2.5 text-sm text-cream/80 hover:bg-white/5 hover:text-cream"
                                  >
                                    <MenuIcon href={link.href} small />
                                    {link.label}
                                  </Link>
                                </li>
                              ))
                            )}
                          </ul>
                        </div>
                      );
                    })}
                  </div>
                ) : group.columns ? (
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
                        {column.href ? (
                          <Link
                            href={column.href}
                            prefetch={false}
                            onClick={() => setMobileOpen(false)}
                            className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cream/45 hover:text-hot-pink"
                          >
                            {column.heading} →
                          </Link>
                        ) : (
                          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-cream/45">
                            {column.heading}
                          </p>
                        )}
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
      className={`group/item flex items-start gap-3 rounded-2xl p-3 transition-colors hover:bg-white/[0.05] focus-visible:bg-white/[0.05] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hot-pink/70 ${
        current ? "bg-white/[0.04]" : ""
      }`}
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
  if (group.categories) {
    return <ServicesPanel group={group} pathname={pathname} />;
  }
  if (group.variant === "solutions") {
    return <SolutionsPanel group={group} pathname={pathname} />;
  }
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
            className="group relative flex flex-col justify-end overflow-hidden rounded-[1.4rem] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0b0d] bg-gradient-to-br from-pink-strong via-hot-pink to-electric p-6 text-white"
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
                  {column.href ? (
                    <Link
                      href={column.href}
                      prefetch={false}
                      className="group/head inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-hot-pink hover:text-cream"
                    >
                      {column.heading}
                      <ArrowRight
                        aria-hidden="true"
                        className="size-3 transition-transform group-hover/head:translate-x-0.5"
                      />
                    </Link>
                  ) : (
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-hot-pink">
                      {column.heading}
                    </p>
                  )}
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

/**
 * Solutions mega menu: gradient promo card on the left, nine solutions in a
 * three-column grid (filled column by column), and an action bar below.
 */
function SolutionsPanel({
  group,
  pathname,
}: {
  group: NavGroup;
  pathname: string;
}) {
  const feature = group.feature;
  return (
    <div className="animate-menu-in mx-auto max-h-[calc(100vh-7rem)] overflow-y-auto rounded-[1.75rem] border border-white/10 bg-[#0b0b0d] shadow-[0_40px_120px_-30px_rgba(0,0,0,0.8)]">
      <div className="grid grid-cols-[300px_1fr]">
        {feature ? (
          <div className="relative m-2 mr-0 flex flex-col overflow-hidden rounded-[1.25rem] bg-gradient-to-br from-pink-strong via-hot-pink to-electric p-6 pr-5 text-white">
            <div
              aria-hidden="true"
              className="absolute inset-0 opacity-25"
              style={{
                backgroundImage:
                  "radial-gradient(circle, rgba(255,255,255,0.85) 1px, transparent 1.2px)",
                backgroundSize: "16px 16px",
                maskImage: "linear-gradient(to bottom, black, transparent 85%)",
              }}
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 size-48 rounded-full bg-white/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -left-10 size-44 rounded-full bg-electric/60 blur-3xl"
            />
            <span className="relative inline-flex w-fit items-center gap-2 rounded-full border border-white/25 bg-white/10 px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-white/90">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-white"
              />
              {group.label}
            </span>
            <p className="relative mt-5 font-display text-[24px] font-extrabold leading-[1.12]">
              {feature.title}
            </p>
            <p className="relative mt-3 text-[13.5px] leading-relaxed text-white/85">
              {feature.body}
            </p>
            <div className="relative mt-auto pt-8">
              <Link
                href={feature.href}
                prefetch={false}
                className="group inline-flex w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-white px-4 py-2.5 text-[13.5px] font-semibold text-ink shadow-[0_10px_30px_-10px_rgba(0,0,0,0.5)] transition-transform hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-pink-strong"
              >
                {feature.cta}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>
        ) : null}

        <div className="min-w-0 px-5 py-5">
          <ul
            aria-label={`${group.label} menu`}
            className="grid grid-flow-col grid-cols-3 grid-rows-3 gap-x-2 gap-y-1"
          >
            {group.links.map((link) => (
              <li key={link.href}>
                <SolutionLink link={link} current={pathname === link.href} />
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-white/[0.06] px-7 py-3.5">
        {group.hub ? (
          <Link
            href={group.hub.href}
            prefetch={false}
            className="group inline-flex items-center gap-1.5 rounded text-sm font-semibold text-hot-pink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hot-pink/60"
          >
            {group.hub.label}
            <ArrowRight
              aria-hidden="true"
              className="size-4 transition-transform group-hover:translate-x-0.5"
            />
          </Link>
        ) : (
          <span />
        )}
        <Link
          href="/contact"
          prefetch={false}
          className="group inline-flex items-center gap-1.5 rounded text-sm text-cream/55 transition-colors hover:text-cream focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hot-pink/60"
        >
          Not sure where to start?
          <span className="font-semibold text-cream">Talk to an engineer</span>
          <ArrowRight
            aria-hidden="true"
            className="size-4 text-hot-pink transition-transform group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </div>
  );
}

/** One solution: dark icon tile, title, one-line description, hover arrow. */
function SolutionLink({ link, current }: { link: NavLink; current: boolean }) {
  const Icon = iconFor(link.href);
  return (
    <Link
      href={link.href}
      prefetch={false}
      aria-current={current ? "page" : undefined}
      className={`group/sol relative flex items-start gap-3 rounded-2xl p-3 pr-8 transition-colors hover:bg-white/[0.045] focus-visible:bg-white/[0.045] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hot-pink/60 ${
        current ? "bg-white/[0.04]" : ""
      }`}
    >
      <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-[#17171b] text-hot-pink ring-1 ring-white/[0.08] transition-all duration-200 group-hover/sol:bg-gradient-to-br group-hover/sol:from-pink-strong group-hover/sol:to-electric group-hover/sol:text-white group-hover/sol:ring-transparent">
        <Icon aria-hidden="true" className="size-[18px]" />
      </span>
      <span className="min-w-0">
        <span className="block text-[14px] font-semibold leading-snug text-cream">
          {link.label}
        </span>
        {link.blurb ? (
          <span className="mt-1 block text-[12.5px] leading-snug text-cream/50">
            {link.blurb}
          </span>
        ) : null}
      </span>
      <ArrowRight
        aria-hidden="true"
        className="absolute right-3 top-3.5 size-3.5 -translate-x-1 text-hot-pink opacity-0 transition-all duration-200 group-hover/sol:translate-x-0 group-hover/sol:opacity-100"
      />
    </Link>
  );
}

/** Label that marks the pillar page (decorative; hierarchy is in the markup). */
function PillarBadge() {
  return (
    <span
      aria-hidden="true"
      className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-pink-strong to-electric px-2 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] text-white"
    >
      <Star className="size-2.5 fill-current" />
      Pillar Page
    </span>
  );
}

/** Mobile: the pillar page highlighted, with its services nested under it. */
function MobilePillar({
  pillar,
  services,
  pathname,
  onNavigate,
}: {
  pillar: NavLink;
  services: NavLink[];
  pathname: string;
  onNavigate: () => void;
}) {
  return (
    <li>
      <Link
        href={pillar.href}
        prefetch={false}
        aria-current={pathname === pillar.href ? "page" : undefined}
        onClick={onNavigate}
        className="block rounded-xl bg-gradient-to-r from-pink-strong via-hot-pink to-electric p-px"
      >
        <span className="flex items-center gap-3 rounded-[11px] bg-[#141016] px-2 py-2.5">
          <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-pink-strong to-electric text-white">
            {(() => {
              const Icon = iconFor(pillar.href);
              return <Icon aria-hidden="true" className="size-4" />;
            })()}
          </span>
          <span className="min-w-0">
            <PillarBadge />
            <span className="mt-0.5 block text-sm font-semibold text-cream">
              {pillar.label}
            </span>
          </span>
        </span>
      </Link>
      <ul
        aria-label={`${pillar.label} services`}
        className="ml-[25px] mt-1 border-l border-hot-pink/25 pl-3"
      >
        {services.map((link) => (
          <li
            key={link.href}
            className="relative before:absolute before:-left-3 before:top-1/2 before:h-px before:w-2 before:bg-hot-pink/25"
          >
            <Link
              href={link.href}
              prefetch={false}
              aria-current={pathname === link.href ? "page" : undefined}
              onClick={onNavigate}
              className="flex items-center gap-3 rounded-xl px-2 py-2.5 text-sm text-cream/80 hover:bg-white/5 hover:text-cream"
            >
              <MenuIcon href={link.href} small />
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </li>
  );
}

function CategoryHeading({
  id,
  index,
  label,
  href,
  pathname,
}: {
  id: string;
  index: number;
  label: string;
  /** Category page: the label becomes a link to it. */
  href?: string;
  pathname?: string;
}) {
  return (
    <p
      id={id}
      className="mb-2 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-cream/45"
    >
      <span className="tabular-nums text-hot-pink">
        {String(index + 1).padStart(2, "0")}
      </span>
      {href ? (
        <Link
          href={href}
          prefetch={false}
          aria-current={pathname === href ? "page" : undefined}
          className="group/cat inline-flex items-center gap-1.5 rounded text-cream/75 transition-colors hover:text-hot-pink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hot-pink/60"
        >
          {label}
          <ArrowRight
            aria-hidden="true"
            className="size-3 transition-transform group-hover/cat:translate-x-0.5"
          />
        </Link>
      ) : (
        label
      )}
      <span aria-hidden="true" className="h-px flex-1 bg-white/[0.06]" />
    </p>
  );
}

/** One service row: quiet icon tile, title, one-line description. */
function ServiceLink({ link, current }: { link: NavLink; current: boolean }) {
  const Icon = iconFor(link.href);
  return (
    <Link
      href={link.href}
      prefetch={false}
      aria-current={current ? "page" : undefined}
      className={`group/item -mx-2 flex items-center gap-3 rounded-xl px-2 py-2 transition-colors hover:bg-white/[0.04] focus-visible:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hot-pink/60 ${
        current ? "bg-white/[0.04]" : ""
      }`}
    >
      <span
        className={`grid size-9 shrink-0 place-items-center rounded-lg border transition-colors ${
          current
            ? "border-hot-pink/40 bg-hot-pink/10 text-hot-pink"
            : "border-white/[0.08] bg-white/[0.03] text-cream/60 group-hover/item:border-hot-pink/40 group-hover/item:text-hot-pink"
        }`}
      >
        <Icon aria-hidden="true" className="size-4" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-center gap-1.5 text-[13.5px] font-semibold text-cream">
          {link.label}
          <ArrowRight
            aria-hidden="true"
            className="size-3 -translate-x-1 text-hot-pink opacity-0 transition-all group-hover/item:translate-x-0 group-hover/item:opacity-100"
          />
        </span>
        {link.blurb ? (
          <span className="mt-0.5 block text-xs leading-snug text-cream/45">
            {link.blurb}
          </span>
        ) : null}
      </span>
    </Link>
  );
}

/**
 * Services mega menu: a quiet feature card on the left, then two balanced
 * columns. Category 01 (pillar page first, emphasized) fills the left
 * column; categories 02-04 stack in the right column.
 */
function ServicesPanel({
  group,
  pathname,
}: {
  group: NavGroup;
  pathname: string;
}) {
  const [primary, ...supporting] = group.categories ?? [];
  const [pillar, ...primaryLinks] = primary.links;
  const PillarIcon = iconFor(pillar.href);
  const feature = group.feature;
  return (
    <div className="animate-menu-in mx-auto max-h-[calc(100vh-7rem)] overflow-y-auto rounded-[1.75rem] border border-white/10 bg-[#0b0b0d] shadow-[0_40px_120px_-30px_rgba(0,0,0,0.8)]">
      <div className="grid grid-cols-[272px_1fr]">
        {feature ? (
          <div className="relative m-2 mr-0 flex flex-col overflow-hidden rounded-[1.25rem] border border-white/[0.08] bg-[#131317] p-6">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -left-20 -top-24 size-64 rounded-full bg-pink-strong/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-28 -right-24 size-64 rounded-full bg-electric/20 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-hot-pink/70 to-transparent"
            />
            <span className="relative inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 text-[10.5px] font-semibold uppercase tracking-[0.18em] text-cream/70">
              <span
                aria-hidden="true"
                className="size-1.5 rounded-full bg-hot-pink"
              />
              {group.label}
            </span>
            <p className="relative mt-5 font-display text-[22px] font-extrabold leading-[1.15] text-cream">
              {feature.title}
            </p>
            <p className="relative mt-3 text-[13px] leading-relaxed text-cream/60">
              {feature.body}
            </p>
            {feature.points?.length ? (
              <ul className="relative mt-5 space-y-2">
                {feature.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2 text-[12.5px] text-cream/70"
                  >
                    <Check
                      aria-hidden="true"
                      className="size-3.5 text-hot-pink"
                    />
                    {point}
                  </li>
                ))}
              </ul>
            ) : null}
            <div className="relative mt-auto pt-6">
              <Link
                href={feature.href}
                prefetch={false}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-pink-strong px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-hot-pink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#131317]"
              >
                {feature.cta}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </div>
          </div>
        ) : null}

        <div className="grid min-w-0 grid-cols-[1.08fr_1fr] gap-x-8 px-7 py-6">
          <div>
            <CategoryHeading
              id={`svc-cat-${primary.id}`}
              index={0}
              label={primary.label}
              href={primary.href}
              pathname={pathname}
            />
            <ul
              aria-labelledby={`svc-cat-${primary.id}`}
              className="space-y-0.5"
            >
              <li>
                <Link
                  href={pillar.href}
                  prefetch={false}
                  aria-current={pathname === pillar.href ? "page" : undefined}
                  className="group/item block rounded-2xl bg-gradient-to-r from-pink-strong via-hot-pink to-electric p-px shadow-[0_18px_40px_-24px_rgba(219,39,119,0.7)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-hot-pink/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0b0d]"
                >
                  <span className="flex items-center gap-3.5 rounded-[15px] bg-[#141016] p-3.5 transition-colors group-hover/item:bg-[#1a131d]">
                    <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-pink-strong to-electric text-white">
                      <PillarIcon aria-hidden="true" className="size-5" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <PillarBadge />
                      <span className="mt-1 block text-[15px] font-semibold text-cream">
                        {pillar.label}
                      </span>
                      {pillar.blurb ? (
                        <span className="mt-0.5 block text-[12.5px] leading-snug text-cream/55">
                          {pillar.blurb}
                        </span>
                      ) : null}
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 shrink-0 text-cream/40 transition-all group-hover/item:translate-x-0.5 group-hover/item:text-hot-pink"
                    />
                  </span>
                </Link>
                {/* Services under the pillar, drawn as branches of it. */}
                <ul
                  aria-label={`${pillar.label} services`}
                  className="ml-[37px] mt-1 border-l border-hot-pink/25 pl-4"
                >
                  {primaryLinks.map((link) => (
                    <li
                      key={link.href}
                      className="relative before:absolute before:-left-4 before:top-1/2 before:h-px before:w-3 before:bg-hot-pink/25"
                    >
                      <ServiceLink
                        link={link}
                        current={pathname === link.href}
                      />
                    </li>
                  ))}
                </ul>
              </li>
            </ul>
          </div>

          <div className="space-y-5 border-l border-white/[0.06] pl-8">
            {supporting.map((category, i) => (
              <div key={category.id}>
                <CategoryHeading
                  id={`svc-cat-${category.id}`}
                  index={i + 1}
                  label={category.label}
                  href={category.href}
                  pathname={pathname}
                />
                <ul
                  aria-labelledby={`svc-cat-${category.id}`}
                  className="space-y-0.5"
                >
                  {category.links.map((link) => (
                    <li key={link.href}>
                      <ServiceLink
                        link={link}
                        current={pathname === link.href}
                      />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.06] px-7 py-3.5 text-[13px]">
        <p className="text-cream/50">
          Not sure which service fits your project?{" "}
          <Link
            href="/contact"
            prefetch={false}
            className="font-semibold text-cream hover:text-hot-pink"
          >
            Talk to an engineer
          </Link>
        </p>
        {group.hub && group.hub.href !== feature?.href ? (
          <Link
            href={group.hub.href}
            prefetch={false}
            className="inline-flex items-center gap-1.5 font-semibold text-hot-pink hover:underline"
          >
            {group.hub.label}
            <ArrowRight aria-hidden="true" className="size-3.5" />
          </Link>
        ) : (
          <span className="text-cream/40">
            iOS · Android · Flutter · React Native
          </span>
        )}
      </div>
    </div>
  );
}
