import type { Metadata } from "next";
import {
  ClockIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
  WhatsAppIcon,
} from "@/components/icons";
import { QuoteForm } from "@/components/quote-form";
import { ContactLink, Corner, Eyebrow } from "@/components/ui";
import {
  emailHref,
  officeMap,
  phoneHref,
  site,
  whatsappHref,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact & Quote",
  description:
    "Request a quote from Nexflint Logistics. Tell us what's moving and we'll call or WhatsApp you with a price.",
};

const channels = [
  {
    label: "Call us",
    value: site.phone ?? "[Phone number]",
    href: phoneHref,
    isLink: true,
    Icon: PhoneIcon,
  },
  {
    label: "WhatsApp",
    value: site.whatsapp ?? "[WhatsApp number]",
    href: whatsappHref(),
    isLink: true,
    Icon: WhatsAppIcon,
  },
  {
    label: "Email",
    value: site.email ?? "[Email address]",
    href: emailHref,
    isLink: true,
    Icon: MailIcon,
  },
  {
    label: "Office",
    value: site.address ?? "[Street, building, town], Kenya",
    href: null,
    isLink: false,
    Icon: PinIcon,
  },
  {
    label: "Opening hours",
    value: site.hours ?? "[Days and hours]",
    href: null,
    isLink: false,
    Icon: ClockIcon,
  },
];

export default function Contact() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy text-chalk">
        <Corner className="size-[60px] lg:size-[110px]" />
        <div className="container-page relative pt-9 pb-24 lg:pt-20 lg:pb-[150px]">
          <Eyebrow>Contact &amp; Quote</Eyebrow>
          <h1 className="display mt-3 text-[38px] leading-[1.05] lg:mt-3.5 lg:text-[60px] lg:leading-[1.04] lg:tracking-[-1px]">
            Request a Quote
          </h1>
          <p className="mt-3 max-w-[600px] leading-[1.55] text-ice lg:mt-4 lg:text-[19px] lg:leading-[1.6]">
            Tell us what&apos;s moving. We&apos;ll call or WhatsApp you with a
            price.
            <span className="hidden lg:inline">
              {" "}
              Prefer to talk first? Our team is a call away.
            </span>
          </p>
        </div>
      </section>

      {/* Pulled up so the form overlaps the navy band. */}
      <div className="container-page relative -mt-[68px] max-lg:px-3 lg:-mt-[110px] lg:flex lg:items-start lg:gap-10 lg:pb-[88px]">
        <div className="lg:min-w-0 lg:flex-1">
          <QuoteForm />
        </div>
        <section
          id="team"
          aria-labelledby="team-title"
          className="scroll-mt-6 px-2 pt-9 pb-10 lg:w-[400px] lg:shrink-0 lg:rounded-md lg:border lg:border-line lg:bg-white lg:px-8 lg:pt-8 lg:pb-7"
        >
          <h2 id="team-title" className="display text-2xl">
            Contact Our Team
          </h2>
          <p className="mt-2 leading-normal text-body">
            For urgent loads, call or WhatsApp us directly.
          </p>
          {/* Small screens already have these in the fixed bottom bar. */}
          <div className="mt-5 hidden gap-2.5 lg:flex">
            <ContactLink
              href={whatsappHref()}
              className="btn flex-1 bg-whatsapp text-white"
            >
              WhatsApp
            </ContactLink>
            <ContactLink href={phoneHref} className="btn btn-outline flex-1">
              Call us
            </ContactLink>
          </div>
          <ul className="mt-2.5 lg:mt-3">
            {channels.map(({ label, value, href, isLink, Icon }) => (
              <li
                key={label}
                className="flex gap-4 border-b border-line py-[18px]"
              >
                <span
                  className={`flex size-11 shrink-0 items-center justify-center rounded-full bg-mist ${Icon === WhatsAppIcon ? "text-whatsapp" : ""}`}
                >
                  <Icon />
                </span>
                <span className="flex min-w-0 flex-col gap-0.5">
                  <strong className="text-[17px]">{label}</strong>
                  {isLink ? (
                    <ContactLink
                      href={href}
                      className="font-semibold break-words underline"
                    >
                      {value}
                    </ContactLink>
                  ) : (
                    <span className="text-body">{value}</span>
                  )}
                </span>
              </li>
            ))}
          </ul>
          <iframe
            src={officeMap.embed}
            title="Map of the Nexflint Logistics office"
            loading="lazy"
            allowFullScreen
            className="mt-5 aspect-16/10 w-full rounded-md bg-sky-light max-lg:max-w-lg lg:mt-[22px]"
          />
          <ContactLink
            href={officeMap.link}
            className="text-link mt-2 inline-block py-2"
          >
            Open in Google Maps →
          </ContactLink>
        </section>
      </div>
    </>
  );
}
