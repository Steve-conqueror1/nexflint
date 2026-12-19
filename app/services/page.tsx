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
      <section className="relative overflow-hidden bg-sky-light lg:[clip-path:polygon(0_0,100%_0,100%_100%,0_calc(100%-48px))]">
        <Corner className="size-[60px] lg:size-[110px]" />
        <div className="container-page relative z-10 pt-10 pb-7 lg:pt-[88px] lg:pb-[124px]">
          <div className="lg:max-w-[46%]">
            <Eyebrow>Our Services</Eyebrow>
            <h1 className="display mt-3 text-4xl leading-[1.06] lg:mt-3.5 lg:text-[min(54px,4.2vw)] lg:leading-[1.04] lg:tracking-[-1px]">
              Seven Ways We Move Your Business
            </h1>
            <p className="mt-3.5 max-w-[520px] leading-[1.55] text-body lg:mt-[18px] lg:text-[19px] lg:leading-[1.6]">
              Each service below says who it&apos;s for. Not sure which fits?
              Tell us what&apos;s moving and we&apos;ll recommend the right
              option.
            </p>
            <Link
              href={quoteHref}
              className="btn btn-primary mt-6 sm:inline-flex lg:mt-7"
            >
              Request a Quote →
            </Link>
          </div>
        </div>
        <div className="relative aspect-video [clip-path:polygon(0_12%,100%_0,100%_100%,0_100%)] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-1/2 lg:[clip-path:polygon(14%_0,100%_0,100%_100%,0_100%)]">
          <Image
            src="/images/services-hero.jpg"
            alt="Cranes unloading a container ship at a port, seen from above"
            fill
            preload
            sizes="(min-width: 64rem) 60vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="container-page py-10 lg:pt-14 lg:pb-[88px]">
        {/* The first service is a wide card, so the other six fill even rows. */}
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
          {services.map(({ slug, name, description, audience, image }) => (
            <li
              key={slug}
              id={slug}
              className="group flex scroll-mt-6 flex-col overflow-hidden rounded-md border border-line bg-white target:border-navy md:first:col-span-full md:first:flex-row"
            >
              <div className="relative aspect-3/2 shrink-0 [clip-path:polygon(0_0,100%_0,100%_100%,0_92%)] md:group-first:w-1/2 md:group-first:[clip-path:polygon(0_0,100%_0,92%_100%,0_100%)]">
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes={
                    slug === services[0].slug
                      ? "(min-width: 82rem) 624px, (min-width: 48rem) 50vw, 100vw"
                      : "(min-width: 82rem) 400px, (min-width: 64rem) 33vw, (min-width: 48rem) 50vw, 100vw"
                  }
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col px-5 pt-4 pb-4 lg:px-6 lg:pb-5 md:group-first:justify-center lg:group-first:px-10">
                <h2 className="display text-[22px] leading-[1.18] lg:group-first:text-[34px] lg:group-first:leading-[1.12]">
                  {name}
                </h2>
                <p className="mt-2.5 leading-[1.55] text-body lg:group-first:mt-3.5 lg:group-first:text-lg">
                  {description}
                </p>
                <p className="mt-4 border-t border-line pt-3.5 text-[15px] leading-normal text-body lg:group-first:text-base">
                  <strong className="block text-navy">Who it&apos;s for</strong>
                  {audience}
                </p>
                <Link
                  href={quoteHref}
                  aria-label={`Request a quote for ${name}`}
                  className="text-link mt-auto self-start pt-4 pb-2 decoration-marigold decoration-[3px] hover:decoration-navy md:group-first:mt-0"
                >
                  Request a quote →
                </Link>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand
        title="Not Sure Which Service You Need?"
        text="Tell us the pickup, destination and cargo. We'll take it from there."
      />
    </>
  );
}
