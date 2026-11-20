import type { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/SiteHeader";

export const metadata: Metadata = {
  title: "Page not found",
  description: "This page doesn’t exist. The rest of the site is still here.",
  robots: { index: false, follow: true },
  // Don't inherit the home page's og:url and title.
  openGraph: null,
  twitter: null,
};

export default function NotFound() {
  return (
    <>
      <SiteHeader />
      <main id="main" className="wrap notfound">
        <h1>This page isn’t on the map.</h1>
        <p>The link is wrong or the page moved. The rest of the site is still here.</p>
        <p>
          <Link className="btn" href="/">
            Back to the home page
          </Link>
        </p>
      </main>
    </>
  );
}
