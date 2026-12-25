import { useState } from 'react';
import { MapPin, Navigation, HeartHandshake, MessageCircleHeart, Sparkles, ShieldCheck, Stethoscope } from 'lucide-react';
import { ABOUT_HIGHLIGHTS, CLINIC_INFO } from '../data/clinicData';

const PILLAR_ICONS = [HeartHandshake, MessageCircleHeart, Sparkles, ShieldCheck, Stethoscope];

export function AboutSection() {
  const [activePillar, setActivePillar] = useState(0);

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-gradient-to-b from-[#FFF0F8] via-[#FFFFFF] to-[#EADFFF]/35 py-16 sm:py-20 lg:py-24 text-[#1D1242]"
    >
      {/* Subtle Ambient Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#FF35B8]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 right-0 h-96 w-96 rounded-full bg-[#7B2CFF]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-14 items-stretch">
          {/* Left Brand Narrative Column */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-sm sm:text-[15px] font-semibold tracking-wide text-[#524380]">
                About{' '}
                <span className="bg-gradient-to-r from-[#28166D] via-[#7B2CFF] to-[#FF35B8] bg-clip-text text-transparent font-bold">
                  Aureva Healthcare
                </span>{' '}
                <span aria-hidden="true">·</span> Sector 117, Mohali
              </p>

              <h2
                className="mt-3 font-display-heading font-semibold tracking-tight text-[#28166D]"
                style={{ fontSize: 'clamp(1.95rem, 3.2vw, 2.9rem)' }}
              >
                Healthcare That Understands You.
              </h2>

              {/* Highlighted Brand Message */}
              <div className="mt-6 rounded-2xl border border-[#7B2CFF]/15 bg-white/90 p-5 sm:p-6 shadow-[0_14px_34px_-22px_rgba(40,22,109,0.25)]">
                <p className="text-[15.5px] sm:text-base leading-relaxed text-[#2F2159]">
                  At{' '}
                  <strong className="rounded-md bg-[#EADFFF]/80 px-1.5 py-0.5 font-semibold text-[#28166D] no-underline">
                    Aureva Healthcare
                  </strong>
                  , we believe every patient deserves to be heard, understood and cared for. Our patient-first approach
                  combines modern medical expertise with personalised attention to make every healthcare experience
                  comfortable and reassuring.
                </p>
              </div>

              <p className="mt-5 text-[15px] leading-relaxed text-[#524380]">
                Nestled in the heart of TDI South Ex 2, Sector 117, Sahibzada Ajit Singh Nagar, our multispeciality
                clinic is dedicated to Obstetrics, Gynecology, and General Outpatient Care — serving women and families
                across Mohali and the Tricity with attentive, respectful medical guidance.
              </p>
            </div>

            {/* Highlighted Clinic Identity & Location Lockup */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between border-t border-[#28166D]/12 pt-6">
              <div className="flex items-center gap-4">
                <img
                  src={CLINIC_INFO.logoSrc}
                  alt="Aureva Healthcare emblem"
                  referrerPolicy="no-referrer"
                  className="h-14 w-14 sm:h-16 sm:w-16 rounded-xl object-contain bg-[#251366] p-1 ring-1 ring-[#7B2CFF]/30 shadow-md shrink-0"
                />
                <div>
                  <p className="text-base font-bold bg-gradient-to-r from-[#28166D] via-[#7B2CFF] to-[#FF35B8] bg-clip-text text-transparent">
                    Aureva Healthcare
                  </p>
                  <p className="text-xs font-medium text-[#524380]">Multispeciality Clinics</p>
                  <p className="mt-1 flex items-center gap-1.5 text-xs text-[#3D2E6B]">
                    <MapPin className="h-3.5 w-3.5 text-[#FF35B8] shrink-0" aria-hidden="true" />
                    <span>SCO-419, TDI South Ex 2, Sector 117</span>
                  </p>
                </div>
              </div>

              <a
                href={CLINIC_INFO.googleMapsShareUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 self-start sm:self-center rounded-xl border border-[#28166D]/18 bg-white px-4 py-2 text-xs font-semibold text-[#28166D] transition-colors hover:border-[#FF35B8] hover:text-[#FF35B8] whitespace-nowrap shrink-0"
              >
                <Navigation className="h-3.5 w-3.5 text-[#FF35B8]" aria-hidden="true" />
                <span>View on Maps</span>
              </a>
            </div>
          </div>

          {/* Right Interactive Care Philosophy Showcase */}
          <div className="lg:col-span-6 flex">
            <div className="flex w-full flex-col justify-between rounded-3xl border border-[#28166D]/12 bg-white p-6 sm:p-8 shadow-[0_24px_56px_-26px_rgba(40,22,109,0.28)]">
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-[#28166D]/10 pb-5">
                  <div>
                    <h3 className="font-display-heading text-xl sm:text-2xl font-semibold text-[#28166D]">
                      Our Care Philosophy
                    </h3>
                    <p className="mt-1 text-sm text-[#524380]">
                      Built around unhurried listening, privacy, and clear clinical communication.
                    </p>
                  </div>
                  <span className="text-xs font-semibold text-[#7B2CFF] tabular-nums shrink-0">
                    0{activePillar + 1} / 0{ABOUT_HIGHLIGHTS.length}
                  </span>
                </div>

                <ul className="mt-4 space-y-2">
                  {ABOUT_HIGHLIGHTS.map((item, idx) => {
                    const Icon = PILLAR_ICONS[idx % PILLAR_ICONS.length];
                    const isActive = activePillar === idx;
                    return (
                      <li key={item.title}>
                        <button
                          type="button"
                          onClick={() => setActivePillar(idx)}
                          onMouseEnter={() => setActivePillar(idx)}
                          className={`group flex w-full items-start gap-4 rounded-2xl p-3.5 sm:p-4 text-left transition-all duration-200 cursor-pointer ${
                            isActive
                              ? 'bg-gradient-to-r from-[#28166D] to-[#351477] text-white shadow-lg shadow-[#28166D]/20'
                              : 'bg-transparent text-[#1D1242] hover:bg-[#FFF0F8]'
                          }`}
                        >
                          <span
                            className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors duration-200 ${
                              isActive
                                ? 'bg-[#FF35B8] text-white shadow-[0_0_16px_rgba(255,53,184,0.5)]'
                                : 'bg-[#EADFFF]/80 text-[#7B2CFF] group-hover:bg-[#FF35B8]/15 group-hover:text-[#FF35B8]'
                            }`}
                          >
                            <Icon className="h-4 w-4" aria-hidden="true" />
                          </span>

                          <div className="min-w-0 flex-1">
                            <div className="flex items-center justify-between gap-2">
                              <p
                                className={`text-sm sm:text-[15px] font-semibold transition-colors ${
                                  isActive ? 'text-white' : 'text-[#28166D]'
                                }`}
                              >
                                {item.title}
                              </p>
                              <span
                                className={`text-[11px] font-semibold tabular-nums ${
                                  isActive ? 'text-[#FF9BD8]' : 'text-[#7B2CFF]/70'
                                }`}
                              >
                                0{idx + 1}
                              </span>
                            </div>
                            <p
                              className={`mt-1 text-xs sm:text-sm leading-relaxed transition-colors ${
                                isActive ? 'text-[#EADFFF]/90' : 'text-[#524380]'
                              }`}
                            >
                              {item.detail}
                            </p>
                          </div>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
