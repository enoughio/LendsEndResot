"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { leDisplay, leSans } from "@/components/landing/lands-end-fonts";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/gallery", label: "Gallery" },
  { href: "/events", label: "Events" },
  { href: "/contact", label: "Contact" },
];

function MenuIcon({ open }: { open: boolean }) {
  if (open) {
    return (
      <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <path d="M6 6l12 12M18 6L6 18" />
      </svg>
    );
  }
  return (
    <svg className="size-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <path d="M4 7h16M4 12h16M4 17h16" />
    </svg>
  );
}

function isCurrent(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteNav() {
  const pathname = usePathname();
  const menuRef = useRef<HTMLDetailsElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    if (menuRef.current) menuRef.current.open = false;
    setMenuOpen(false);
  };

  useEffect(() => {
    closeMenu();
  }, [pathname]);

  if (pathname.startsWith("/admin")) return null;

  return (
    <header className={`${leSans.className} sticky top-0 z-40 bg-forest text-cream shadow-sm`}>
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <Link href="/" className="flex flex-col leading-none text-cream no-underline">
          <span className={`${leDisplay.className} text-2xl font-semibold sm:text-3xl`}>Land&apos;s End</span>
          <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">The Last Resort</span>
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-6 text-sm lg:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isCurrent(pathname, link.href) ? "page" : undefined}
              className={`no-underline hover:text-gold ${isCurrent(pathname, link.href) ? "text-gold" : "text-cream"}`}
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link href="/booking" className="inline-flex min-h-11 items-center justify-center rounded-full bg-gold px-4 text-sm font-semibold text-forest no-underline hover:bg-wheat sm:px-6">
            Book<span className="hidden sm:inline">&nbsp;an experience</span>
          </Link>
          <details
            ref={menuRef}
            className="group relative lg:hidden"
            onToggle={(event) => setMenuOpen(event.currentTarget.open)}
          >
            <summary className="flex size-11 cursor-pointer list-none items-center justify-center rounded-full border border-cream/30 [&::-webkit-details-marker]:hidden" aria-label="Menu">
              <MenuIcon open={menuOpen} />
            </summary>
            <nav aria-label="Mobile" className="absolute right-0 top-14 flex w-56 flex-col rounded-xl bg-forest p-2 shadow-xl ring-1 ring-cream/15">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={closeMenu}
                  className="rounded-lg px-4 py-3 text-cream no-underline hover:bg-cream/10"
                >
                  {link.label}
                </Link>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
