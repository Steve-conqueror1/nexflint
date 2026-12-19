import Link from "next/link";
import type { ReactNode } from "react";
import { quoteHref, teamHref } from "@/lib/site";

/**
 * Closing call to action. With children (contact details) the buttons sit under
 * the text and the children take the right-hand side.
 */
export function CtaBand({
  title,
  text,
  children,
}: {
  title: string;
  text: string;
  children?: ReactNode;
}) {
  const buttons = (
    <div
      className={`mt-[22px] flex shrink-0 flex-col gap-3 sm:flex-row lg:gap-3.5 ${children ? "lg:mt-7" : "lg:mt-0"}`}
    >
      <Link href={quoteHref} className="btn btn-primary">
        Request a Quote →
      </Link>
      <Link href={teamHref} className="btn btn-outline-light">
        Contact Our Team
      </Link>
    </div>
  );

  return (
    <section className="relative overflow-hidden bg-navy text-chalk">
      <div
        aria-hidden="true"
        className="absolute right-0 bottom-0 size-[72px] bg-marigold [clip-path:polygon(100%_0,100%_100%,0_100%)] lg:size-[140px]"
      />
      <div className="container-page relative pt-10 pb-11 lg:flex lg:items-center lg:justify-between lg:gap-12 lg:py-16">
        <div className={children ? "lg:flex-1" : undefined}>
          <h2
            className={`display text-[28px] leading-[1.12] lg:leading-[1.1] ${children ? "lg:text-[40px]" : "lg:text-4xl"}`}
          >
            {title}
          </h2>
          <p className="mt-2 text-[17px] text-ice lg:mt-2.5 lg:text-xl">
            {text}
          </p>
          {children && buttons}
        </div>
        {children ?? buttons}
      </div>
    </section>
  );
}
