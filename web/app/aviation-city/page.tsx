import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { aviationCity, EstatePage } from "@/features/estates";

const title = "Aviation City — A Development by Abode";

export const metadata: Metadata = {
  title,
  description: aviationCity.metaDescription,
  alternates: {
    canonical: "/aviation-city",
  },
  openGraph: {
    title,
    description: aviationCity.metaDescription,
    url: "/aviation-city",
    images: [{ url: "/estates/aviation-city/aerial-ridge.webp", width: 2000, height: 1125, alt: "Aviation City from the air" }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description: aviationCity.metaDescription,
  },
};

export default function AviationCityPage() {
  return (
    <div className="min-h-screen overflow-x-clip bg-white">
      <Navbar />
      <main className="w-full overflow-x-clip">
        <EstatePage estate={aviationCity} />
      </main>
      <Footer />
    </div>
  );
}
