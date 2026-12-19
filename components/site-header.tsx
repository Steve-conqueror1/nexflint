"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { navLinks, quoteHref, teamHref } from "@/lib/site";
import { CloseIcon, MenuIcon } from "./icons";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header
      className="relative z-30 border-b border-line bg-white"
      onKeyDown={(event) => event.key === "Escape" && close()}
    >
      <div className="mx-auto flex h-[72px] max-w-[86rem] items-center justify-between gap-6 pr-2 pl-4 lg:h-24 lg:px-8">
        <Link href="/" onClick={close} className="shrink-0">
          <Image
            src="/logo/logo.png"
            alt="Nexflint Logistics home"
            width={1475}
            height={609}
            sizes="175px"
            loading="eager"
            className="h-[52px] w-auto lg:h-[72px]"
          />
        </Link>

        <nav
          aria-label="Main"
          className="hidden items-center gap-8 font-semibold lg:flex"
        >
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              aria-current={pathname === href ? "page" : undefined}
              className="border-b-3 border-transparent py-2.5 hover:border-line aria-[current=page]:border-marigold"
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="hidden gap-3 lg:flex">
          <Link href={quoteHref} className="btn btn-primary">
            Request a Quote →
          </Link>
          {/* Not enough room beside the nav until xl. */}
          <Link href={teamHref} className="btn btn-outline max-xl:hidden">
            Contact Our Team
          </Link>
        </div>

        <button
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen(!open)}
          className="flex size-12 cursor-pointer items-center justify-center lg:hidden"
        >
          {open ? (
            <CloseIcon width={28} height={28} />
          ) : (
            <MenuIcon width={28} height={28} />
          )}
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Menu"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-white px-5 pt-2 pb-5 shadow-lg lg:hidden"
      >
        {navLinks.map(({ href, label }) => (
          <Link
            key={href}
            href={href}
            onClick={close}
            aria-current={pathname === href ? "page" : undefined}
            className="block border-b border-line py-4 text-lg font-semibold aria-[current=page]:border-b-3 aria-[current=page]:border-marigold"
          >
            {label}
          </Link>
        ))}
        <Link href={quoteHref} onClick={close} className="btn btn-primary mt-5">
          Request a Quote →
        </Link>
      </nav>
    </header>
  );
}
