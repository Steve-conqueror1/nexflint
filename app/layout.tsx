import type { Metadata, Viewport } from "next";
import { Archivo } from "next/font/google";
import { QuickContact } from "@/components/quick-contact";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  axes: ["wdth"],
});

export const metadata: Metadata = {
  title: {
    default: "Nexflint Logistics | Moving Your Business Forward",
    template: "%s | Nexflint Logistics",
  },
  description:
    "Freight, warehousing, distribution and import–export support for businesses and individuals across Kenya.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${archivo.variable} antialiased`}>
      {/* Bottom padding clears the fixed contact bar on small screens. */}
      <body className="pb-[72px] lg:pb-0">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <QuickContact />
      </body>
    </html>
  );
}
