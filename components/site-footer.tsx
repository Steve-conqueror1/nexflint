import Image from "next/image";
import Link from "next/link";
import { navLinks, site } from "@/lib/site";
import { FacebookIcon, LinkedInIcon, YouTubeIcon } from "./icons";
import { ContactLink } from "./ui";

const socials = [
  { name: "Facebook", href: site.facebook, Icon: FacebookIcon },
  { name: "LinkedIn", href: site.linkedin, Icon: LinkedInIcon },
  { name: "YouTube", href: site.youtube, Icon: YouTubeIcon },
];

export function SiteFooter() {
  return (
    <footer className="bg-white">
      {/* Extra right padding keeps the icons clear of the floating buttons. */}
      <div className="mx-auto flex max-w-[86rem] flex-col items-center justify-between gap-[18px] px-5 pt-7 lg:flex-row lg:gap-8 lg:py-9 lg:pr-24 lg:pl-8 2xl:pr-8">
        <Image
          src="/logo/logo.png"
          alt="Nexflint Logistics. Moving Your Business Forward."
          width={1475}
          height={609}
          sizes="195px"
          className="h-[72px] w-auto lg:h-20"
        />
        <nav
          aria-label="Footer"
          className="flex flex-wrap justify-center gap-x-[18px] text-[15px] font-semibold lg:gap-x-7 lg:text-base"
        >
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="py-2.5 underline-offset-4 hover:underline lg:py-2"
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="hidden gap-2.5 lg:flex">
          {socials.map(({ name, href, Icon }) => (
            <ContactLink
              key={name}
              href={href}
              aria-label={`Nexflint on ${name}`}
              className="flex size-11 items-center justify-center rounded-full bg-navy text-chalk"
            >
              <Icon width={20} height={20} />
            </ContactLink>
          ))}
        </div>
      </div>
      <p className="px-5 pt-[18px] pb-5 text-center text-[13px] text-muted lg:border-t lg:border-line lg:px-8 lg:pt-4 lg:pb-6 lg:text-sm">
        © 2026 Nexflint Logistics · Kenya
        <span className="hidden lg:inline"> · Your Cargo. Our Commitment.</span>
      </p>
    </footer>
  );
}
