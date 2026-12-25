import { useState } from 'react';
import {
  Calendar,
  Clock,
  IndianRupee,
  GraduationCap,
  Award,
  Languages,
  HeartHandshake,
  UserCheck,
  Sparkles,
  Home,
  Stethoscope,
  MapPin,
  Building2,
  Star,
} from 'lucide-react';
import { CLINIC_INFO, DOCTOR_PROFILE, DepartmentOption, WHY_CHOOSE_ITEMS } from '../data/clinicData';

interface DoctorAndWhySectionProps {
  onBookDepartment: (dept?: DepartmentOption) => void;
}

const WHY_ICONS = [HeartHandshake, UserCheck, Stethoscope, Home, Sparkles, MapPin];

function DoctorPortrait() {
  const sources = [
    DOCTOR_PROFILE.imageSrc,
    DOCTOR_PROFILE.imageOriginalSrc,
    DOCTOR_PROFILE.imageLocalFallback,
  ];
  const [sourceIndex, setSourceIndex] = useState(0);
  const currentSrc = sources[sourceIndex];

  const handleError = () => {
    setSourceIndex((prev) => (prev < sources.length ? prev + 1 : prev));
  };

  if (sourceIndex >= sources.length) {
    return (
      <div
        role="img"
        aria-label={`${DOCTOR_PROFILE.name}, ${DOCTOR_PROFILE.specialisation} at Aureva Healthcare Mohali`}
        className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-[20px] bg-gradient-to-br from-[#28166D] via-[#351477] to-[#7B2CFF]/80 p-6 text-center text-white"
      >
        <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-[#FF35B8]/40 bg-white/10">
          <Stethoscope className="h-6 w-6 text-[#FF35B8]" aria-hidden="true" />
        </div>
        <p className="font-display-heading text-lg font-semibold text-white">{DOCTOR_PROFILE.name}</p>
        <p className="mt-1 text-xs text-[#EADFFF]/80">{DOCTOR_PROFILE.specialisation}</p>
      </div>
    );
  }

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[20px] bg-[#22105B]">
      <img
        src={currentSrc}
        alt={`${DOCTOR_PROFILE.name}, ${DOCTOR_PROFILE.specialisation} at Aureva Healthcare Mohali`}
        referrerPolicy="no-referrer"
        onError={handleError}
        className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
      />
      {/* Subtle tonal veil to blend the bright clinic wall harmoniously into the royal purple card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[20px] bg-gradient-to-t from-[#1B0B47]/30 via-transparent to-[#28166D]/10 ring-1 ring-inset ring-white/20"
      />
    </div>
  );
}

export function DoctorAndWhySection({ onBookDepartment }: DoctorAndWhySectionProps) {
  return (
    <>
      {/* F. Meet Our Doctor */}
      <section
        id="doctor"
        className="relative overflow-hidden bg-gradient-to-br from-[#28166D] via-[#351477] to-[#261162] py-16 sm:py-20 lg:py-24 text-white"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 top-0 h-96 w-96 rounded-full bg-[#FF35B8]/15 blur-3xl"
        />

        <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-[13px] font-semibold tracking-wide text-[#FF35B8]">
              Meet Our Specialist
            </p>
            <h2
              className="mt-2 font-display-heading font-semibold tracking-tight text-white"
              style={{ fontSize: 'clamp(1.85rem, 3vw, 2.75rem)' }}
            >
              Dedicated Women&apos;s Healthcare Specialist in Mohali.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 items-stretch overflow-hidden rounded-3xl border border-[#EADFFF]/20 bg-white/[0.06] backdrop-blur-md lg:grid-cols-12">
            {/* Portrait Column — Modern Luminous Glass Showcase */}
            <div className="lg:col-span-5 relative flex flex-col justify-center gap-6 overflow-hidden bg-gradient-to-br from-[#21105A] via-[#2F1570] to-[#1D0D4E] p-5 sm:p-7 lg:p-8 lg:border-r lg:border-white/10">
              {/* Soft Ambient Aura Behind Portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-16 -left-16 h-56 w-56 rounded-full bg-[#7B2CFF]/35 blur-3xl"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-20 -right-12 h-56 w-56 rounded-full bg-[#FF35B8]/25 blur-3xl"
              />

              {/* Layered Glass Photo Frame */}
              <div className="group relative">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -inset-1 rounded-[28px] bg-gradient-to-br from-[#FF35B8]/55 via-[#7B2CFF]/40 to-[#EADFFF]/35 opacity-60 blur-md transition-opacity duration-300 group-hover:opacity-90"
                />
                <div className="relative overflow-hidden rounded-[26px] border border-white/25 bg-white/[0.08] p-2 backdrop-blur-xl shadow-[0_24px_54px_-16px_rgba(12,4,40,0.82)]">
                  <div className="relative overflow-hidden rounded-[20px] bg-[#1C0D4A] ring-1 ring-white/15">
                    <DoctorPortrait />
                  </div>
                </div>
              </div>

              {/* Clean Glass Signature Card Beneath Portrait */}
              <div className="relative rounded-2xl border border-white/18 bg-white/[0.07] p-5 backdrop-blur-xl shadow-[0_14px_34px_-16px_rgba(12,4,40,0.65)]">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-5 top-0 h-px bg-gradient-to-r from-transparent via-[#FF9BD8]/70 to-transparent"
                />
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="font-display-heading text-lg font-semibold leading-snug text-white">
                      {DOCTOR_PROFILE.name}
                    </p>
                    <p className="mt-0.5 text-xs font-medium tracking-wide text-[#FF9BD8]">
                      MBBS · DNB (OBG) · FAGES
                    </p>
                  </div>
                  <div className="flex items-center gap-1 rounded-xl border border-white/15 bg-white/10 px-2.5 py-1.5 shrink-0">
                    <Star className="h-3.5 w-3.5 fill-[#FACC15] text-[#FACC15]" aria-hidden="true" />
                    <span className="text-xs font-bold text-white tabular-nums">{CLINIC_INFO.googleRating}</span>
                  </div>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 border-t border-white/12 pt-4 text-xs text-[#EADFFF]/88 sm:grid-cols-2">
                  <div className="flex items-center gap-2">
                    <Building2 className="h-3.5 w-3.5 text-[#FF35B8] shrink-0" aria-hidden="true" />
                    <span>Amar Hospital &amp; Aureva</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Award className="h-3.5 w-3.5 text-[#FF35B8] shrink-0" aria-hidden="true" />
                    <span className="tabular-nums">{DOCTOR_PROFILE.experience}</span>
                  </div>
                </div>

                <div className="mt-4 h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                  <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-[#7B2CFF] via-[#FF35B8] to-[#EADFFF]" />
                </div>
              </div>
            </div>

            {/* Profile Details Column */}
            <div className="lg:col-span-7 flex flex-col justify-between p-6 sm:p-8 lg:p-12">
              <div>
                <p className="text-xs font-medium tracking-wide text-[#EADFFF]/80">
                  Aureva Healthcare – Multispeciality Clinics
                </p>
                <h3 className="mt-2 font-display-heading text-2xl sm:text-3xl font-semibold text-white">
                  {DOCTOR_PROFILE.name}
                </h3>
                <p className="mt-2 text-base font-medium text-[#FF35B8]">{DOCTOR_PROFILE.specialisation}</p>

                <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-[#EADFFF]/92">
                  Dr. Akanksha Bansal is an obstetrician, gynecologist, and laparoscopic gynecologic surgeon practicing
                  in Mohali (SAS Nagar), Punjab, with affiliations at{' '}
                  <span className="font-semibold text-white">Amar Hospital</span> and{' '}
                  <span className="font-semibold text-white">Aureva Healthcare</span>.
                </p>

                {/* Qualifications & Experience */}
                <div className="mt-7 pt-6 border-t border-white/14">
                  <div className="flex items-center gap-2.5 text-sm font-semibold text-white">
                    <GraduationCap className="h-4 w-4 text-[#FF35B8] shrink-0" aria-hidden="true" />
                    <span>Qualifications &amp; Experience</span>
                  </div>

                  <ul className="mt-4 divide-y divide-white/10">
                    {DOCTOR_PROFILE.education.map((item, idx) => (
                      <li key={item.degree} className="flex items-baseline gap-3.5 py-2.5 first:pt-0 last:pb-0">
                        <span className="text-xs font-semibold text-[#FF9BD8] tabular-nums shrink-0">
                          0{idx + 1}
                        </span>
                        <div className="text-sm leading-relaxed">
                          <span className="font-semibold text-white">{item.degree}</span>
                          <span className="text-[#EADFFF]/70"> · </span>
                          <span className="text-[#EADFFF]/85">{item.institution}</span>
                        </div>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 grid grid-cols-1 gap-4 pt-5 border-t border-white/10 sm:grid-cols-2">
                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FF35B8]/18 text-[#FF35B8]">
                        <Award className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs text-[#EADFFF]/75">Clinical Experience</p>
                        <p className="mt-0.5 text-sm font-semibold text-white tabular-nums">
                          {DOCTOR_PROFILE.experience}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3">
                      <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#7B2CFF]/30 text-[#EADFFF]">
                        <Languages className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs text-[#EADFFF]/75">Languages Spoken</p>
                        <p className="mt-0.5 text-sm font-semibold text-white">
                          {DOCTOR_PROFILE.languages.join(' · ')}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Verified Consultation Metadata (Unboxed, Tabular Numerals) */}
                <div className="mt-7 grid grid-cols-1 gap-6 border-y border-white/14 py-5 sm:grid-cols-2">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#FF35B8]/18 text-[#FF35B8]">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs text-[#EADFFF]/75">Doctor OPD Timings</p>
                      <p className="mt-1 text-base font-semibold text-white tabular-nums">
                        {DOCTOR_PROFILE.opdTimings}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#7B2CFF]/30 text-[#EADFFF]">
                      <IndianRupee className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs text-[#EADFFF]/75">Consultation Fee</p>
                      <p className="mt-1 text-base font-semibold text-white tabular-nums">
                        {DOCTOR_PROFILE.consultationFee}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onBookDepartment('Gynecology')}
                  className="btn-neon-magenta inline-flex min-h-[46px] items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <Calendar className="h-4 w-4" aria-hidden="true" />
                  <span>Book Appointment</span>
                </button>
                <a
                  href="#reviews"
                  className="text-sm font-medium text-[#EADFFF] underline decoration-[#FF35B8]/60 underline-offset-4 hover:text-white transition-colors"
                >
                  Read verified patient experiences
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* G. Why Choose Aureva Healthcare? */}
      <section className="bg-[#EADFFF]/40 py-16 sm:py-20 text-[#1D1242]">
        <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-[13px] font-semibold tracking-wide text-[#7B2CFF]">
              Why Families Trust Us
            </p>
            <h2
              className="mt-2 font-display-heading font-semibold tracking-tight text-[#28166D]"
              style={{ fontSize: 'clamp(1.85rem, 3vw, 2.65rem)' }}
            >
              Why Choose Aureva Healthcare?
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {WHY_CHOOSE_ITEMS.map((item, idx) => {
              const Icon = WHY_ICONS[idx % WHY_ICONS.length];
              return (
                <div
                  key={item.title}
                  className="group rounded-2xl border border-[#28166D]/10 bg-white p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF35B8]/45 hover:shadow-lg hover:shadow-[#7B2CFF]/10"
                >
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-[#28166D] to-[#7B2CFF] text-white transition-transform duration-200 group-hover:scale-105">
                    <Icon className="h-5 w-5 text-[#FF35B8]" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-semibold text-[#28166D]">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#524380]">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
