import { Phone, Calendar, ArrowRight, HeartPulse, ShieldCheck, Baby, Plus, Star } from 'lucide-react';
import { CLINIC_INFO, DOCTOR_PROFILE, DepartmentOption, PATIENT_AVATARS } from '../data/clinicData';
import { ClinicImage } from './ClinicImage';

interface HeroSectionProps {
  onBookDepartment: (dept?: DepartmentOption) => void;
}

const HERO_HIGHLIGHTS: {
  title: string;
  subtitle: string;
  href: string;
  department: DepartmentOption;
}[] = [
  {
    title: 'Obstetrics & Pregnancy Care',
    subtitle: 'Antenatal, maternal & postpartum guidance',
    href: '#obstetrics',
    department: 'Obstetrics',
  },
  {
    title: "Gynecology & Women's Wellness",
    subtitle: 'PCOS, menstrual, hormonal & laparoscopic consults',
    href: '#gynecology',
    department: 'Gynecology',
  },
  {
    title: 'General Outpatient Care',
    subtitle: 'Everyday physician & preventive guidance',
    href: '#general-opd',
    department: 'General OPD',
  },
];

export function HeroSection({ onBookDepartment }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-br from-[#28166D] via-[#351477] to-[#23105E] text-white"
    >
      {/* Subtle Ambient Purple-Magenta Lighting & Floating Medical Symbols */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-24 h-96 w-96 rounded-full bg-[#7B2CFF]/30 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/4 -right-24 h-[420px] w-[420px] rounded-full bg-[#FF35B8]/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#FF35B8]/40 to-transparent"
      />

      {/* Subtle Floating Medical Line Icons (decorative only) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden opacity-25">
        <HeartPulse className="animate-aureva-float absolute top-16 left-[7%] h-7 w-7 text-[#FF35B8]" />
        <Plus className="animate-aureva-float-slow absolute top-32 left-[44%] h-6 w-6 text-[#EADFFF]" />
        <ShieldCheck className="animate-aureva-float absolute bottom-32 left-[12%] h-6 w-6 text-[#7B2CFF]" />
        <Baby className="animate-aureva-float-slow hidden lg:block absolute top-20 right-[6%] h-7 w-7 text-[#FF35B8]" />
      </div>

      <div className="relative mx-auto max-w-[1320px] px-4 pt-[104px] pb-12 sm:px-6 sm:pt-[118px] lg:px-8 lg:pt-[128px] lg:pb-16">
        {/* 2-Column Balanced Split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy Column */}
          <div className="flex flex-col justify-center lg:col-span-6 animate-aureva-fade-up">
            <p className="text-xs sm:text-[13px] font-medium tracking-wide text-[#EADFFF]/85">
              Aureva Healthcare – Multispeciality Clinics <span aria-hidden="true">·</span> Sector 117, TDI Mohali
            </p>

            <h1
              className="mt-4 font-display-heading font-semibold tracking-tight text-white leading-[1.12]"
              style={{ fontSize: 'clamp(2.25rem, 4vw, 3.65rem)' }}
            >
              Compassionate Care for Every Stage of Womanhood.
            </h1>

            <p className="mt-5 max-w-xl text-[15.5px] sm:text-base leading-relaxed text-[#EADFFF]/90">
              Your health, comfort and confidence matter. Experience personalised healthcare with expert guidance,
              compassionate support and a patient-first approach.
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onBookDepartment('Gynecology')}
                className="btn-neon-magenta inline-flex min-h-[46px] items-center gap-2.5 rounded-xl px-6 py-3 text-sm font-semibold text-white cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Book an Appointment</span>
              </button>

              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex min-h-[46px] items-center gap-2.5 rounded-xl border border-[#EADFFF]/30 bg-white/8 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-150 hover:border-[#FF35B8]/70 hover:bg-white/14 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF35B8]"
              >
                <Phone className="h-4 w-4 text-[#FF35B8]" aria-hidden="true" />
                <span className="tabular-nums">Call Us Now · {CLINIC_INFO.phoneDisplay}</span>
              </a>
            </div>

            {/* Overlapping Patient Avatars + 5.0 Google Rating Social Proof */}
            <a
              href="#reviews"
              className="group mt-7 inline-flex flex-wrap items-center gap-3.5 self-start rounded-xl py-1 pr-2 transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF35B8]"
            >
              <div className="flex items-center -space-x-3">
                {PATIENT_AVATARS.map((avatar, index) => (
                  <img
                    key={avatar.src}
                    src={avatar.src}
                    alt={avatar.alt}
                    referrerPolicy="no-referrer"
                    style={{ zIndex: PATIENT_AVATARS.length - index }}
                    className="h-10 w-10 sm:h-11 sm:w-11 rounded-full object-cover object-top ring-2 ring-[#28166D] shadow-md transition-transform duration-200 group-hover:scale-[1.04]"
                  />
                ))}
                <span
                  aria-hidden="true"
                  className="relative z-0 flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-white text-xs font-bold text-[#28166D] ring-2 ring-[#28166D] shadow-md"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5">
                    <path
                      fill="#4285F4"
                      d="M23.745 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-8.97Z"
                    />
                    <path
                      fill="#34A853"
                      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
                    />
                    <path
                      fill="#FBBC05"
                      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
                    />
                    <path
                      fill="#EA4335"
                      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
                    />
                  </svg>
                </span>
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-1" aria-label="Rated 5 out of 5 stars on Google">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star
                      key={star}
                      className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]"
                      aria-hidden="true"
                    />
                  ))}
                  <span className="ml-1 text-xs font-semibold text-[#FFF0F8] tabular-nums">
                    {CLINIC_INFO.googleRating} / 5.0
                  </span>
                </div>
                <p className="mt-0.5 text-sm text-[#EADFFF]">
                  <strong className="font-semibold text-white group-hover:text-[#FF9BD8] transition-colors">
                    {CLINIC_INFO.googleReviewCount} Google Reviews
                  </strong>{' '}
                  <span className="text-[#EADFFF]/80">from happy patients in Mohali</span>
                </p>
              </div>
            </a>

            {/* Three Prominent Service Highlights */}
            <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {HERO_HIGHLIGHTS.map((item) => (
                <a
                  key={item.title}
                  href={item.href}
                  className="group rounded-xl border border-[#EADFFF]/18 bg-white/[0.06] p-3.5 transition-all duration-200 hover:border-[#FF35B8]/60 hover:bg-white/[0.11] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF35B8]"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h2 className="font-sans text-[13.5px] font-semibold leading-snug text-white">
                      {item.title}
                    </h2>
                    <ArrowRight
                      className="h-4 w-4 shrink-0 text-[#FF35B8] transition-transform duration-200 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#EADFFF]/75">{item.subtitle}</p>
                </a>
              ))}
            </div>
          </div>

          {/* Right Authentic Doctor Portrait Visual */}
          <div className="lg:col-span-6 flex">
            <div className="group relative w-full overflow-hidden rounded-2xl border border-[#EADFFF]/20 bg-[#351477] shadow-2xl shadow-[#12073A]/70">
              <ClinicImage
                src={DOCTOR_PROFILE.imageSrc}
                alt="Dr. Akanksha Bansal, Obstetrician & Gynaecologist at Aureva Healthcare in Sector 117, Mohali"
                fallbackTitle={DOCTOR_PROFILE.name}
                fallbackSubtitle={DOCTOR_PROFILE.specialisation}
                className="h-full min-h-[300px] sm:min-h-[380px] lg:min-h-[470px] w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
              />
              {/* Measured Contrast Scrim + Refined Heartbeat Line Motif */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#28166D]/88 via-[#28166D]/18 to-transparent"
              />
              <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-[#EADFFF]/85">
                      Dr. Akanksha Bansal <span aria-hidden="true">·</span> Obstetrician &amp; Gynaecologist
                    </p>
                    <p className="mt-1 text-sm sm:text-base font-medium text-white">
                      Attentive, unrushed consultations in a comforting clinical space.
                    </p>
                  </div>
                  <svg
                    viewBox="0 0 120 32"
                    className="hidden sm:block h-8 w-28 shrink-0"
                    aria-hidden="true"
                  >
                    <path
                      d="M0 16 H26 L34 6 L42 26 L50 10 L56 16 H120"
                      fill="none"
                      stroke="#FF35B8"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="animate-aureva-pulse-line"
                    />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
