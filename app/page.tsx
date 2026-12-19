import Image from "next/image";
import Link from "next/link";
import { CtaBand } from "@/components/cta-band";
import {
  CheckIcon,
  ClockIcon,
  DocumentIcon,
  HeadsetIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
  TruckIcon,
} from "@/components/icons";
import { Corner, Eyebrow, SectionHeading } from "@/components/ui";
import { services } from "@/lib/services";
import { quoteHref, site, teamHref } from "@/lib/site";

const reasons = [
  "Customer-focused service",
  "Efficient coordination",
  "Professional management",
  "Transparent communication",
  "Reliability",
  "Flexible solutions",
];

const steps = [
  {
    title: "Request a Quote",
    text: "Tell us what's moving, from where, to where.",
    Icon: DocumentIcon,
  },
  {
    title: "Talk to Our Team",
    text: "We confirm the details and the price.",
    Icon: HeadsetIcon,
  },
  {
    title: "We Deliver",
    text: "We collect, move and hand over your cargo.",
    Icon: TruckIcon,
  },
];

const details = [
  { label: "Office", value: site.address ?? "[Office address]", Icon: PinIcon },
  {
    label: "Opening hours",
    value: site.hours ?? "[Days and hours]",
    Icon: ClockIcon,
  },
  { label: "Email", value: site.email ?? "[Email address]", Icon: MailIcon },
  {
    label: "Phone and WhatsApp",
    value: `${site.phone ?? "[Phone number]"} · ${site.whatsapp ?? "[WhatsApp number]"}`,
    Icon: PhoneIcon,
  },
];

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-sky-light lg:[clip-path:polygon(0_0,100%_0,100%_100%,0_calc(100%-56px))]">
        <Corner className="size-16 lg:size-[120px]" />
        <div className="container-page relative z-10 pt-10 pb-7 lg:pt-28 lg:pb-[152px]">
          {/* Widths scale with the viewport so text stays clear of the photo. */}
          <div className="flex flex-col gap-3.5 lg:max-w-[min(600px,42vw)] lg:gap-[22px]">
            <h1 className="display text-[40px] leading-[1.04] tracking-[-1px] lg:text-[min(64px,4.45vw)] lg:leading-[1.02] lg:tracking-[-1.5px]">
              Moving Your Business Forward.
            </h1>
            <p className="text-xl font-bold lg:text-[26px]">
              Your Cargo. Our Commitment.
            </p>
            <p className="leading-normal text-body lg:max-w-[min(480px,33vw)] lg:text-lg lg:leading-[1.55]">
              Freight, warehousing, distribution and import–export support for
              businesses and individuals across Kenya.
            </p>
            <div className="mt-1.5 flex flex-col gap-3.5 sm:flex-row lg:mt-2 lg:items-center lg:gap-5">
              <Link
                href={quoteHref}
                className="btn btn-primary lg:min-h-14 lg:text-[17px]"
              >
                Request a Quote →
              </Link>
              <Link href={teamHref} className="btn btn-outline lg:hidden">
                Contact Our Team
              </Link>
              <Link
                href={teamHref}
                className="text-link hidden py-3 text-[17px] decoration-2 underline-offset-8 lg:block"
              >
                Contact Our Team →
              </Link>
            </div>
          </div>
        </div>
        <div className="relative aspect-4/3 [clip-path:polygon(0_12%,100%_0,100%_100%,0_100%)] sm:aspect-video lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[58%] lg:[clip-path:polygon(14%_0,100%_0,100%_100%,0_100%)]">
          <Image
            src="/images/hero-port.jpg"
            alt="A marigold Nexflint container lifted by a crane at the port, watched by a Nexflint team member in hi-vis"
            fill
            preload
            sizes="(min-width: 64rem) 58vw, 100vw"
            className="object-cover lg:object-[30%_40%]"
          />
        </div>
      </section>

      <section className="container-page pt-11 pb-12 lg:pt-[72px] lg:pb-[88px]">
        <Eyebrow>Our Services</Eyebrow>
        <div className="mt-2.5 flex items-end justify-between gap-6">
          <div>
            <SectionHeading>Complete Logistics Solutions</SectionHeading>
            <p className="mt-2 text-body lg:mt-2.5 lg:text-[19px]">
              From port to hinterland, we move what matters.
            </p>
          </div>
          <Link
            href="/services"
            className="text-link hidden shrink-0 py-2.5 lg:block"
          >
            All services and who they&apos;re for →
          </Link>
        </div>
        <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4 lg:mt-9 lg:gap-4 xl:grid-cols-7">
          {services.map(({ slug, name, image }) => (
            <li key={slug} className="group max-md:last:col-span-2">
              <Link
                href={`/services#${slug}`}
                className="flex h-full flex-col overflow-hidden rounded-md border border-line bg-white hover:border-navy max-md:group-last:flex-row max-md:group-last:items-center"
              >
                <Image
                  src={image}
                  alt=""
                  width={1600}
                  height={1067}
                  sizes="(min-width: 80rem) 180px, (min-width: 48rem) 25vw, 50vw"
                  className="aspect-4/3 w-full object-cover max-md:group-last:w-1/2"
                />
                <span className="px-2.5 pt-2.5 pb-3 text-center text-sm leading-[1.3] font-bold max-md:group-last:px-3.5 max-md:group-last:text-left lg:px-3 lg:pt-3.5 lg:pb-4 lg:text-[15px]">
                  {name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/services"
          className="text-link mt-[18px] inline-block py-2.5 lg:hidden"
        >
          All services and who they&apos;re for →
        </Link>
      </section>

      <section className="bg-mist lg:flex">
        <div className="relative aspect-16/10 overflow-hidden lg:aspect-auto lg:min-h-[420px] lg:flex-1">
          <Image
            src="/images/truck-highway.jpg"
            alt="A Nexflint truck carrying a marigold container on a Kenyan highway, Mount Kilimanjaro behind"
            fill
            sizes="(min-width: 64rem) 50vw, 100vw"
            className="object-cover lg:[clip-path:polygon(0_0,92%_0,100%_100%,0_100%)]"
          />
          <Corner className="h-20 w-[60px] lg:h-[150px] lg:w-[110px]" />
        </div>
        <div className="flex flex-col justify-center gap-3 px-5 pt-8 pb-10 lg:flex-1 lg:gap-4 lg:py-[72px] lg:pr-16 lg:pl-12">
          <Eyebrow>Why Choose Us</Eyebrow>
          <SectionHeading>Reliable. Professional. Kenyan.</SectionHeading>
          <p className="max-w-[560px] leading-[1.55] text-body lg:text-lg lg:leading-[1.55]">
            We provide reliable, affordable and efficient logistics solutions
            through professionalism, innovation and excellent customer service.
          </p>
          <ul className="mt-2 grid max-w-[600px] gap-x-8 gap-y-3.5 font-semibold sm:grid-cols-2 lg:mt-3 lg:gap-y-4">
            {reasons.map((reason) => (
              <li key={reason} className="flex items-center gap-3">
                <CheckIcon className="size-6 shrink-0 lg:size-[26px]" />
                {reason}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="container-page pt-11 pb-12 lg:pt-20 lg:pb-[88px]">
        <Eyebrow>How It Works</Eyebrow>
        <div className="mt-2.5">
          <SectionHeading>
            Get Your Cargo Moving in 3 Simple Steps
          </SectionHeading>
        </div>
        <ol className="mt-7 flex flex-col gap-6 lg:mt-12 lg:flex-row">
          {steps.map(({ title, text, Icon }, index) => (
            <li
              key={title}
              className="relative flex gap-4 lg:flex-1 lg:flex-col lg:items-center lg:gap-[18px] lg:text-center"
            >
              {index > 0 && (
                <svg
                  viewBox="0 0 40 28"
                  aria-hidden="true"
                  className="absolute top-6 -left-8 hidden w-10 fill-none stroke-[#8fb4c4] stroke-3 lg:block"
                >
                  <path d="M2 14h34M26 4l10 10-10 10" />
                </svg>
              )}
              <span className="flex size-14 shrink-0 items-center justify-center rounded-full bg-marigold lg:size-[76px]">
                <Icon className="size-[26px] lg:size-[34px]" />
              </span>
              <div>
                <h3 className="mt-1 text-lg font-extrabold lg:mt-0 lg:text-xl">
                  {index + 1}. {title}
                </h3>
                <p className="mt-1 text-body lg:mt-2.5">{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <CtaBand
        title="Ready to Move Your Cargo?"
        text="Get in touch with Nexflint Logistics today."
      >
        <ul className="relative mt-7 flex flex-col gap-3.5 border-t border-muted pt-[22px] text-[15px] lg:mt-0 lg:w-[380px] lg:gap-[18px] lg:border-t-0 lg:border-l-2 lg:pt-0 lg:pl-10">
          {details.map(({ label, value, Icon }) => (
            <li key={label} className="flex gap-3.5">
              <Icon className="shrink-0 text-marigold" />
              <span>
                <strong className="block text-[17px]">{label}</strong>
                <span className="text-ice">{value}</span>
              </span>
            </li>
          ))}
        </ul>
      </CtaBand>
    </>
  );
}
