import { ShieldAlert, CheckCircle2, XCircle, BookOpen } from 'lucide-react';
import { EMERGENCY_CONTRACEPTION_MYTHS_FACTS } from '../data/clinicData';

export function AwarenessSection() {
  return (
    <section
      id="awareness"
      className="relative overflow-hidden bg-gradient-to-br from-[#351477] via-[#28166D] to-[#200F56] py-16 sm:py-20 lg:py-24 text-white"
    >
      {/* Subtle Neon-Magenta Aura Inspired by Clinic Awareness Posters */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/3 h-80 w-80 rounded-full bg-[#FF35B8]/18 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-semibold tracking-wide text-[#FF35B8]">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              <span>Women&apos;s Health Awareness</span>
            </p>
            <h2
              className="mt-2 font-display-heading font-semibold tracking-tight text-white"
              style={{ fontSize: 'clamp(1.85rem, 3vw, 2.75rem)' }}
            >
              Emergency Contraception: Myths vs Facts
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#EADFFF]/85">
              Clear, evidence-based reproductive health education to help replace common misconceptions with accurate
              medical understanding.
            </p>
          </div>
          <p className="text-xs text-[#EADFFF]/75 max-w-sm">
            Educational overview only — always consult a qualified clinician for individual medical guidance.
          </p>
        </div>

        {/* Split-Layout Myths vs Facts Grid */}
        <div className="mt-10 space-y-4">
          {EMERGENCY_CONTRACEPTION_MYTHS_FACTS.map((item) => (
            <div
              key={item.id}
              className="grid grid-cols-1 overflow-hidden rounded-2xl border border-[#EADFFF]/18 bg-white/[0.05] backdrop-blur-md lg:grid-cols-12"
            >
              {/* Myth Side */}
              <div className="p-5 sm:p-6 lg:col-span-5 border-b border-white/10 lg:border-b-0 lg:border-r lg:border-white/10 bg-[#28166D]/50">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#FF9BD8]">
                  <XCircle className="h-4 w-4 text-[#FF35B8] shrink-0" aria-hidden="true" />
                  <span>Myth · {item.topic}</span>
                </div>
                <p className="mt-2.5 text-base font-medium leading-snug text-white">{item.myth}</p>
              </div>

              {/* Fact Side */}
              <div className="p-5 sm:p-6 lg:col-span-7 bg-white/[0.03]">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-[#EADFFF]">
                  <CheckCircle2 className="h-4 w-4 text-emerald-300 shrink-0" aria-hidden="true" />
                  <span>Medical Fact</span>
                </div>
                <p className="mt-2.5 text-sm sm:text-[15px] leading-relaxed text-[#EADFFF]/90">{item.fact}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Medical Review Disclaimer */}
        <div className="mt-8 flex items-start gap-3 rounded-xl border border-[#EADFFF]/18 bg-[#28166D]/60 p-4 sm:p-5">
          <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#FF35B8]" aria-hidden="true" />
          <p className="text-xs sm:text-sm leading-relaxed text-[#EADFFF]/85">
            <strong className="font-semibold text-white">Medical Information Notice:</strong> The educational points
            above are intended solely for general awareness and should not be treated as personal medical advice or a
            substitute for an in-person clinical consultation. Please speak with Dr. Akanksha Bansal or a qualified
            healthcare professional for personalised contraception and reproductive health guidance.
          </p>
        </div>
      </div>
    </section>
  );
}
