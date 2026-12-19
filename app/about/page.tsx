import type { Metadata } from "next";
import Image from "next/image";
import { CtaBand } from "@/components/cta-band";
import {
  Corner,
  Eyebrow,
  PicturePlaceholder,
  SectionHeading,
} from "@/components/ui";

export const metadata: Metadata = {
  title: "About",
  description:
    "Nexflint Logistics is a logistics and transportation company based in Kenya. Meet the team, and read our vision, mission and values.",
};

const statements = [
  {
    label: "Our Vision",
    text: "To become a leading and trusted logistics and transportation company in Kenya and across the East African region.",
    border: "border-t-marigold",
  },
  {
    label: "Our Mission",
    text: "To provide reliable, affordable and efficient logistics solutions through professionalism, innovation and excellent customer service.",
    border: "border-t-navy",
  },
];

const values = [
  {
    name: "Integrity and transparency",
    text: "We tell you the price, the plan and any problem, plainly and early.",
  },
  {
    name: "Reliability and accountability",
    text: "We do what we agreed, and we own it when something goes wrong.",
  },
  {
    name: "Professionalism",
    text: "Careful handling, clear paperwork and courteous people at every step.",
  },
  {
    name: "Customer satisfaction",
    text: "Your deadline and the condition of your cargo are how we judge our work.",
  },
  {
    name: "Teamwork",
    text: "Drivers, handlers and office staff working as one crew on your load.",
  },
  {
    name: "Innovation and growth",
    text: "Better tools and better routes as we grow with our customers across East Africa.",
  },
];

const leaders = [
  { name: "Sylvester Kiptoo Jones", role: "Chief Executive Officer" },
  { name: "Yahya Hassan", role: "Director / Operations Manager" },
  { name: "Spency Chemutai", role: "Administration / Secretary" },
];

export default function About() {
  return (
    <>
      <section className="relative overflow-hidden bg-navy text-chalk lg:[clip-path:polygon(0_0,100%_0,100%_calc(100%-48px),0_100%)]">
        <Corner className="size-[60px] lg:size-[110px]" />
        <div className="container-page relative z-10 pt-10 pb-8 lg:pt-24 lg:pb-[120px]">
          {/* Width scales with the viewport so text stays clear of the photo. */}
          <div className="flex flex-col gap-3.5 lg:max-w-[min(620px,43vw)] lg:gap-[18px]">
            <Eyebrow>About Nexflint</Eyebrow>
            <h1 className="display text-[40px] leading-[1.04] lg:text-[60px] lg:tracking-[-1px]">
              Who We Are
            </h1>
            <p className="leading-[1.6] text-ice lg:text-[19px]">
              Nexflint Logistics is a logistics and transportation company based
              in Kenya. We move freight and cargo, handle and store goods, make
              business deliveries and support importers and exporters getting
              goods to and from the port.
            </p>
            <p className="leading-[1.6] text-ice lg:text-[19px]">
              We work for business owners, importers, exporters and individuals
              who need cargo moved properly, and who want to know where it is
              and what it costs.
            </p>
          </div>
        </div>
        <div className="relative aspect-16/10 [clip-path:polygon(0_10%,100%_0,100%_100%,0_100%)] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[46%] lg:[clip-path:polygon(16%_0,100%_0,100%_100%,0_100%)]">
          <Image
            src="/images/truck-highway.jpg"
            alt="A Nexflint truck with a marigold container on a Kenyan highway"
            fill
            preload
            sizes="(min-width: 64rem) 46vw, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="container-page grid gap-4 pt-10 pb-12 lg:grid-cols-2 lg:gap-8 lg:pt-20 lg:pb-[72px]">
        {statements.map(({ label, text, border }) => (
          <article
            key={label}
            className={`rounded-md border border-t-6 border-line bg-white px-[22px] py-6 lg:px-10 lg:py-9 ${border}`}
          >
            <Eyebrow>{label}</Eyebrow>
            <p className="mt-3 text-[21px] leading-[1.35] font-extrabold [font-stretch:112%] lg:mt-4 lg:text-[28px] lg:leading-[1.3]">
              {text}
            </p>
          </article>
        ))}
      </section>

      <section className="bg-mist">
        <div className="container-page pt-10 pb-11 lg:pt-[72px] lg:pb-20">
          <Eyebrow>Our Values</Eyebrow>
          <div className="mt-2.5">
            <SectionHeading>What You Can Expect From Us</SectionHeading>
          </div>
          <ol className="mt-6 grid gap-x-10 gap-y-[22px] md:grid-cols-2 lg:mt-10 lg:grid-cols-3 lg:gap-y-9">
            {values.map(({ name, text }, index) => (
              <li
                key={name}
                className="border-t-2 border-navy pt-3.5 lg:pt-[18px]"
              >
                <span className="display text-sm text-bronze lg:text-[15px]">
                  0{index + 1}
                </span>
                <h3 className="mt-1 text-[19px] font-extrabold lg:mt-2 lg:text-[21px]">
                  {name}
                </h3>
                <p className="mt-1.5 leading-normal text-body lg:mt-2 lg:leading-[1.55]">
                  {text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="container-page pt-10 pb-11 lg:pt-20 lg:pb-[88px]">
        <Eyebrow>Leadership</Eyebrow>
        <div className="mt-2.5">
          <SectionHeading>The People Behind Nexflint</SectionHeading>
        </div>
        <ul className="mt-6 grid gap-5 md:grid-cols-3 lg:mt-10 lg:gap-8">
          {leaders.map(({ name, role }) => (
            <li
              key={name}
              className="flex items-center gap-4 md:flex-col md:items-stretch md:gap-[18px]"
            >
              <PicturePlaceholder className="h-[140px] w-28 shrink-0 text-[13px] md:aspect-4/5 md:h-auto md:w-full md:text-[15px]">
                Portrait
              </PicturePlaceholder>
              <div>
                <h3 className="text-[19px] font-extrabold lg:text-[22px]">
                  {name}
                </h3>
                <p className="mt-1 text-[15px] text-body lg:text-base">
                  {role}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand
        title="Ready to Move Your Cargo?"
        text="Tell us what's moving and we'll come back with a price."
      />
    </>
  );
}
