"use client";

import Link from "next/link";
import { useRef, useState } from "react";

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

export function LandsEndHeader() {
  const menuRef = useRef<HTMLDetailsElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    if (menuRef.current) menuRef.current.open = false;
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-forest text-cream shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 sm:px-8">
        <a href="#top" className="flex flex-col leading-none text-cream no-underline">
          <span className="font-display text-2xl font-semibold sm:text-3xl">Land&apos;s End</span>
          <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">The Last Resort</span>
        </a>
        <nav aria-label="Main" className="hidden items-center gap-6 text-sm lg:flex">
          <a href="#visit" className="text-cream no-underline hover:text-gold">Visit</a>
          <a href="#experiences" className="text-cream no-underline hover:text-gold">Experiences</a>
          <a href="#stay" className="text-cream no-underline hover:text-gold">Stay</a>
          <a href="#schools" className="text-cream no-underline hover:text-gold">Schools</a>
          <a href="#events" className="text-cream no-underline hover:text-gold">Events</a>
          <a href="#contact" className="text-cream no-underline hover:text-gold">Contact</a>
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
              <a href="#visit" onClick={closeMenu} className="rounded-lg px-4 py-3 text-cream no-underline hover:bg-cream/10">Visit</a>
              <a href="#experiences" onClick={closeMenu} className="rounded-lg px-4 py-3 text-cream no-underline hover:bg-cream/10">Experiences</a>
              <a href="#stay" onClick={closeMenu} className="rounded-lg px-4 py-3 text-cream no-underline hover:bg-cream/10">Stay</a>
              <a href="#schools" onClick={closeMenu} className="rounded-lg px-4 py-3 text-cream no-underline hover:bg-cream/10">Schools</a>
              <a href="#events" onClick={closeMenu} className="rounded-lg px-4 py-3 text-cream no-underline hover:bg-cream/10">Events</a>
              <a href="#contact" onClick={closeMenu} className="rounded-lg px-4 py-3 text-cream no-underline hover:bg-cream/10">Contact</a>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}
