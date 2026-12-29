import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { OwnershipNetworkAnnualPage } from "@/features/ownership-network";

export const metadata: Metadata = {
  title: "Ownership Network — Jeffrey Itepu",
  description:
    "Join the Abode Ownership Network. Connect with fellow investors, access exclusive deals, and build wealth through real estate ownership.",
  alternates: {
    canonical: "/ownership-network",
  },
  openGraph: {
    title: "Ownership Network — Jeffrey Itepu",
    description:
      "Join the Abode Ownership Network. Connect with fellow investors, access exclusive deals, and build wealth through real estate ownership.",
    url: "/ownership-network",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ownership Network — Jeffrey Itepu",
    description:
      "Join the Abode Ownership Network. Connect with fellow investors, access exclusive deals, and build wealth through real estate ownership.",
  },
};

export default function OwnershipNetworkPage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#E9EEF2]">
      <Navbar />

      <main className="w-full overflow-x-clip">
        <OwnershipNetworkAnnualPage />
        <div className="bg-white">
          <ContactSection />
        </div>
      </main>
      <Footer />
    </div>
  );
}
