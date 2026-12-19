import Link from "next/link";
import { phoneHref, quoteHref, whatsappHref } from "@/lib/site";
import { DocumentIcon, PhoneIcon, WhatsAppIcon } from "./icons";
import { ContactLink } from "./ui";

const barItem = "flex flex-col items-center justify-center gap-[3px]";
const bubble =
  "flex size-[60px] items-center justify-center rounded-full shadow-[0_6px_16px_rgb(11_24_48/0.25)]";

/** Always-visible contact: a bottom bar on small screens, bubbles on large. */
export function QuickContact() {
  return (
    <>
      <nav
        aria-label="Quick contact"
        className="fixed inset-x-0 bottom-0 z-20 grid h-[68px] grid-cols-3 border-t border-line bg-white text-sm font-bold shadow-[0_-4px_14px_rgb(11_24_48/0.12)] lg:hidden"
      >
        <ContactLink
          href={whatsappHref()}
          className={`${barItem} text-whatsapp`}
        >
          <WhatsAppIcon width={24} height={24} />
          WhatsApp
        </ContactLink>
        <ContactLink href={phoneHref} className={barItem}>
          <PhoneIcon width={24} height={24} />
          Call
        </ContactLink>
        <Link href={quoteHref} className={`${barItem} bg-marigold`}>
          <DocumentIcon width={24} height={24} />
          Get a quote
        </Link>
      </nav>

      <div className="fixed right-6 bottom-6 z-20 hidden flex-col gap-3 lg:flex">
        <ContactLink
          href={whatsappHref()}
          aria-label="WhatsApp us"
          className={`${bubble} bg-whatsapp text-white`}
        >
          <WhatsAppIcon width={30} height={30} />
        </ContactLink>
        <ContactLink
          href={phoneHref}
          aria-label="Call us"
          className={`${bubble} bg-marigold`}
        >
          <PhoneIcon width={28} height={28} strokeWidth="2.2" />
        </ContactLink>
      </div>
    </>
  );
}
