import Image from "next/image";
import { Suspense } from "react";
import { RegistrationForm } from "@/components/registration-form";

export function OwnershipNetworkApplySection() {
  return (
    <section id="apply" className="w-full scroll-mt-32 bg-[#F8FEFF] py-14 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-10">
        <div className="grid items-start gap-8 lg:grid-cols-2 lg:gap-12">
          <div className="lg:sticky lg:top-28">
            <h2
              className="text-left! text-[34px] font-bold leading-[110%] tracking-[-0.02em] text-[#233A4A] sm:text-[44px] lg:text-[52px]"
              style={{ fontFamily: "var(--font-agrandir)" }}
            >
              Interested in joining the network?
            </h2>
            <p
              className="mt-4 max-w-[520px] text-left text-[16px] leading-[160%] text-[#505153] sm:text-[18px]"
              style={{ fontFamily: "var(--font-delight)" }}
            >
              Apply in a few minutes. Selected applicants are contacted with onboarding information and next steps.
            </p>
            <div className="relative mt-8 hidden h-[360px] w-full overflow-hidden rounded-2xl lg:block xl:h-[420px]">
              <Image
                src="/assets/ownership-join-network.webp"
                alt="Network associates celebrating at an event"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </div>

          <div className="w-full rounded-[16px] border border-[#E6ECF2] bg-white p-5 sm:p-8">
            <Suspense fallback={<div className="text-sm text-[#B1B1B1]">Loading form...</div>}>
              <RegistrationForm variant="ownership-network" embedded />
            </Suspense>
          </div>
        </div>
      </div>
    </section>
  );
}
