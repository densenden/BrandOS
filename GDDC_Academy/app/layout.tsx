import type { Metadata } from "next";
import "../styles/globals.css";
import { SiteHeader } from "@/components/marketing/SiteHeader";
import { SiteFooter } from "@/components/marketing/SiteFooter";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://academy.gddc-sh.de"),
  title: {
    default: "GDDC Academy — Drohnen-Ausbildung nach EU 2019/947",
    template: "%s · GDDC Academy",
  },
  description:
    "Drohnen-Ausbildung von A1/A3 über A2 bis STS-01/STS-02 und Spezialisten-Kurse. PStF-0022 anerkannt. Praxis vor Ort und online — von der GDDC GmbH in Eckernförde.",
  applicationName: "GDDC Academy",
  openGraph: {
    type: "website",
    locale: "de_DE",
    siteName: "GDDC Academy",
    images: ["/brand/og-default.jpg"],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de">
      <body className="min-h-screen flex flex-col bg-bg text-ink">
        <SiteHeader />
        <main className="flex-1">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
