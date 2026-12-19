import type { ComponentProps, ReactNode } from "react";

/** Small section label with a marigold bar. */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-2.5 text-[15px] font-bold before:h-1 before:w-8 before:bg-marigold lg:gap-3 lg:text-base lg:before:w-10">
      {children}
    </p>
  );
}

export function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <h2 className="display text-[28px] leading-[1.12] lg:text-[40px] lg:leading-[1.1]">
      {children}
    </h2>
  );
}

/** Marigold triangle in a section's top-left corner. Size it with className. */
export function Corner({ className }: { className: string }) {
  return (
    <div
      aria-hidden="true"
      className={`absolute top-0 left-0 bg-marigold [clip-path:polygon(0_0,100%_0,0_100%)] ${className}`}
    />
  );
}

/**
 * Link to a contact channel. Until its detail is filled in (lib/site.ts) it
 * looks the same but is exposed as a disabled link, not a dead "#".
 */
export function ContactLink({
  href,
  ...props
}: Omit<ComponentProps<"a">, "href"> & { href: string | null }) {
  if (!href) return <a role="link" aria-disabled="true" {...props} />;
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      {...(external && { target: "_blank", rel: "noopener noreferrer" })}
      {...props}
    />
  );
}

/** Tinted box standing in for a picture that has not been supplied yet. */
export function PicturePlaceholder({
  children,
  className,
}: {
  children: ReactNode;
  className: string;
}) {
  return (
    <div
      className={`flex items-center justify-center rounded-md bg-sky-light text-center font-semibold text-muted ${className}`}
    >
      {children}
    </div>
  );
}
