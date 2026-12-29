import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { camelot, EstatePage } from "@/features/estates";

const title = "Camelot — An Abode Estate";

export const metadata: Metadata = {
  title,
  description: camelot.metaDescription,
  alternates: {
    canonical: "/camelot",
  },
  openGraph: {
    title,
    description: camelot.metaDescription,
    url: "/camelot",
    images: [{ url: "/estates/camelot/aerial-plots.webp", width: 2000, height: 1125, alt: "Camelot from the air" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: camelot.metaDescription,
  },
};

export default function CamelotPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-white">
      <Navbar />
      <main className="w-full overflow-x-clip">
        <EstatePage estate={camelot} />
      </main>
      <Footer />
    </div>
  );
}
