import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Suspense } from "react"
import { RegistrationForm } from "@/components/registration-form"

export const metadata: Metadata = {
  title: "Apply — Ownership Network | Jeffrey Itepu",
  description:
    "Apply to join the Abode Ownership Network: structured training, clear systems and performance-based rewards in real estate.",
  alternates: {
    canonical: "/ownership-network/apply",
  },
  openGraph: {
    title: "Apply — Ownership Network | Jeffrey Itepu",
    description:
      "Apply to join the Abode Ownership Network: structured training, clear systems and performance-based rewards in real estate.",
    url: "/ownership-network/apply",
  },
}

export default function OwnershipNetworkApplyPage() {
  return (
    <div id="register-root" className="bg-[#f6f7fb] lg:flex">
      {/* ── Left panel (desktop only) ── */}
      <aside className="hidden lg:sticky lg:top-0 lg:flex lg:h-dvh lg:w-[420px] lg:shrink-0 lg:flex-col lg:justify-between lg:border-r lg:border-[#E0EAF1] lg:bg-white lg:px-12 lg:py-12 xl:w-[480px]">
        <div>
          <div className="flex items-center gap-3">
            <Image src="/assets/icon.svg" alt="Logo" width={14} height={20} className="h-5 w-auto" />
            <span className="font-(family-name:--font-agrandir) text-base font-bold tracking-tight text-[#233a4a]">
              JEFFREY ITEPU
            </span>
            <span className="rounded-full bg-primary/10 px-2.5 py-1 font-sans text-[10px] font-bold uppercase tracking-widest text-primary">
              Apply
            </span>
          </div>

          <h1 className="mt-10 font-(family-name:--font-agrandir) text-4xl font-bold leading-tight tracking-tight text-[#233a4a] xl:text-5xl">
            Build your career<br />
            in real estate<br />
            <span className="text-primary">with structure.</span>
          </h1>

          <p className="mt-5 font-sans text-base leading-relaxed text-[#4E545B]">
            Apply to join the Abode Ownership Network. We review every application and reach out within 24–48 hours.
          </p>

          <div className="mt-8 space-y-3 rounded-xl border border-[#E0EAF1] bg-[#f6f7fb] p-5">
            <div className="flex items-center gap-3">
              <span className="text-base">🎓</span>
              <span className="font-sans text-sm text-[#4E545B]">Structured training and support</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-base">🏆</span>
              <span className="font-sans text-sm text-[#4E545B]">Performance-based rewards</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-base">🕒</span>
              <span className="font-sans text-sm text-[#4E545B]">Start part-time and grow</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-base">📍</span>
              <span className="font-sans text-sm text-[#4E545B]">Lagos, Nigeria and beyond</span>
            </div>
          </div>
        </div>

        <blockquote className="mt-12 border-l-2 border-primary/40 pl-5">
          <p className="font-sans text-sm italic leading-relaxed text-[#4E545B]">
            &quot;Before joining, I had interest but no structure. The training gave me clarity and direction.&quot;
          </p>
          <footer className="mt-3 font-sans text-xs text-[#505153]">
            — Ayodeji Ojo, Sales Associate
          </footer>
        </blockquote>
      </aside>

      {/* ── Right panel ── */}
      <main className="register-main flex-1 px-4 py-4 sm:px-6 sm:py-5 lg:px-12 lg:py-10 [&_p]:text-sm [&_p]:leading-normal">
        {/* Mobile header */}
        <div className="mb-4 shrink-0 lg:hidden">
          <div className="flex items-center justify-between">
            <Link href="/ownership-network" className="flex items-center gap-2">
              <Image src="/assets/icon.svg" alt="Logo" width={14} height={20} className="h-5 w-auto" />
              <span className="font-(family-name:--font-agrandir) text-base font-bold tracking-tight text-[#233a4a]">
                JEFFREY ITEPU
              </span>
            </Link>
            <span className="rounded-full bg-primary/10 px-2.5 py-1 font-sans text-[10px] font-bold uppercase tracking-widest text-primary">
              Apply
            </span>
          </div>
          <p className="mt-2 font-sans text-xs text-[#505153]">Abode Ownership Network</p>
        </div>

        {/* Panel header — desktop only */}
        <div className="mb-5 hidden max-w-lg shrink-0 lg:block">
          <span className="inline-block rounded-full border border-[#E0EAF1] px-4 py-1.5 font-sans text-xs uppercase tracking-widest text-[#505153]">
            Application
          </span>
          <p className="mt-2 font-sans text-sm text-[#505153]">
            Ownership Network. We&apos;ll reach out within 24–48 hours.
          </p>
        </div>

        <Suspense fallback={<div className="text-sm text-[#B1B1B1]">Loading form...</div>}>
          <RegistrationForm variant="ownership-network" />
        </Suspense>
      </main>
    </div>
  )
}
