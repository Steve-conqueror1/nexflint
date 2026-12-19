import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import { Corner, Eyebrow } from "@/components/ui";
import { services } from "@/lib/services";
import { quoteHref } from "@/lib/site";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Freight, regional transport, supply chain management, cargo handling, warehousing, business deliveries and import–export support in Kenya.",
};

export default function Services() {
  return (
    <>
      <section className="relative overflow-hidden bg-sky-light">
        <Corner className="size-[60px] lg:size-[110px]" />
        <div className="container-page relative pt-10 pb-7 lg:pt-[88px] lg:pb-14">
          <Eyebrow>Our Services</Eyebrow>
          <h1 className="display mt-3 max-w-[820px] text-4xl leading-[1.06] lg:mt-3.5 lg:text-[60px] lg:leading-[1.04] lg:tracking-[-1px]">
            Seven Ways We Move Your Business
          </h1>
          <p className="mt-3.5 max-w-[640px] leading-[1.55] text-body lg:mt-[18px] lg:text-[19px] lg:leading-[1.6]">
            Each service below says who it&apos;s for. Not sure which fits? Tell
            us what&apos;s moving and we&apos;ll recommend the right option.
          </p>
          <nav
            aria-label="Jump to a service"
            className="mt-8 hidden flex-wrap gap-2.5 lg:flex"
          >
            {services.map(({ slug, name }) => (
              <a
                key={slug}
                href={`#${slug}`}
                className="rounded-full border-[1.5px] border-navy bg-white px-4 py-2.5 text-sm font-semibold hover:bg-navy hover:text-chalk"
              >
                {name}
              </a>
            ))}
          </nav>
        </div>
      </section>

      <section className="container-page pb-9 lg:pt-6 lg:pb-[72px]">
        <ul>
          {services.map(
            ({ slug, name, description, audience, image }, index) => (
              <li
                key={slug}
                id={slug}
                className="border-b border-line py-7 md:flex md:items-center md:gap-8 md:even:flex-row-reverse lg:gap-14 lg:py-11"
              >
                <div className="relative aspect-16/10 overflow-hidden rounded-md md:aspect-4/3 md:w-[38%] md:shrink-0">
                  <Image
                    src={image}
                    alt=""
                    fill
                    sizes="(min-width: 48rem) 38vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <div className="max-md:mt-4 md:flex-1">
                  <span className="display text-sm text-bronze lg:text-base">
                    0{index + 1}
                  </span>
                  <h2 className="display mt-1 text-[23px] leading-[1.18] lg:mt-1.5 lg:text-[32px] lg:leading-[1.15]">
                    {name}
                  </h2>
                  <p className="mt-2.5 max-w-[560px] leading-[1.55] text-body lg:mt-3 lg:text-lg lg:leading-[1.6]">
                    {description}
                  </p>
                  <p className="mt-3.5 max-w-[560px] border-l-4 border-marigold bg-mist px-3.5 py-3 text-[15px] leading-normal lg:mt-[18px] lg:px-[18px] lg:py-3.5 lg:text-base lg:leading-normal">
                    <strong>Who it&apos;s for:</strong> {audience}
                  </p>
                  <Link
                    href={quoteHref}
                    className="text-link mt-3 inline-block py-2.5 lg:mt-[18px] lg:py-2 lg:decoration-2"
                  >
                    Request a quote for this →
                  </Link>
                </div>
              </li>
            ),
          )}
        </ul>
      </section>

      <CtaBand
        title="Not Sure Which Service You Need?"
        text="Tell us the pickup, destination and cargo. We'll take it from there."
      />
    </>
  );
}
