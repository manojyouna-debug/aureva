import { useState } from 'react';
import { ArrowUpRight, Calendar, ChevronDown, Check } from 'lucide-react';
import { CLINIC_IMAGES, DepartmentOption, GYNECOLOGY_SERVICES } from '../data/clinicData';
import { ClinicImage } from './ClinicImage';
import { ServiceArtwork } from './ServiceArtwork';

interface GynecologySectionProps {
  onBookDepartment: (dept: DepartmentOption, serviceTitle?: string) => void;
}

const GYN_FILTERS = [
  'All Services',
  'Cycle & Hormonal',
  'Counselling & Wellness',
  'Specialist Care',
] as const;

export function GynecologySection({ onBookDepartment }: GynecologySectionProps) {
  const [activeFilter, setActiveFilter] = useState<(typeof GYN_FILTERS)[number]>('All Services');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const visibleServices =
    activeFilter === 'All Services'
      ? GYNECOLOGY_SERVICES
      : GYNECOLOGY_SERVICES.filter((item) => item.category === activeFilter);

  const handleFilterClick = (filter: (typeof GYN_FILTERS)[number]) => {
    setActiveFilter(filter);
    const matching =
      filter === 'All Services'
        ? GYNECOLOGY_SERVICES
        : GYNECOLOGY_SERVICES.filter((item) => item.category === filter);
    setExpandedId(filter === 'All Services' ? null : matching[0]?.id ?? null);
    const gridEl = document.getElementById('gynecology-services-grid');
    if (gridEl) {
      gridEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const jumpToService = (serviceId: string) => {
    setExpandedId(serviceId);
    setTimeout(() => {
      const cardEl = document.getElementById(serviceId);
      if (cardEl) {
        cardEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    }, 60);
  };

  const toggleDetails = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="gynecology"
      className="relative overflow-hidden bg-gradient-to-br from-[#28166D] via-[#351477] to-[#24105F] py-16 sm:py-20 lg:py-24 text-white"
    >
      {/* Subtle Ambient Purple & Magenta Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-28 top-1/3 h-96 w-96 rounded-full bg-[#7B2CFF]/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-12 h-80 w-80 rounded-full bg-[#FF35B8]/18 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Section Header + Authentic Gynecology Visual */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5 flex order-2 lg:order-1">
            <div className="relative w-full overflow-hidden rounded-2xl border border-[#EADFFF]/20 bg-[#28166D] shadow-2xl shadow-[#12073A]/60">
              <ClinicImage
                src={CLINIC_IMAGES.gynecology}
                alt="Woman having a private gynecological consultation with Dr. Akanksha Bansal at Aureva Healthcare"
                fallbackTitle="Gynecology & Women's Wellness"
                className="h-full min-h-[260px] sm:min-h-[340px] w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#28166D]/75 via-transparent to-transparent"
              />
              <p className="absolute bottom-4 left-5 right-5 text-xs sm:text-sm font-medium text-[#EADFFF]">
                Confidential, judgement-free consultations tailored to every stage of women’s wellness.
              </p>
            </div>
          </div>

          <div className="flex flex-col justify-center lg:col-span-7 order-1 lg:order-2">
            <p className="text-xs sm:text-[13px] font-semibold tracking-wide text-[#FF35B8]">
              Gynecology <span aria-hidden="true">·</span> Women&apos;s Health &amp; Wellness
            </p>
            <h2
              className="mt-3 font-display-heading font-semibold tracking-tight text-white"
              style={{ fontSize: 'clamp(1.95rem, 3.2vw, 3rem)' }}
            >
              Your Health. Your Comfort. Your Confidence.
            </h2>
            <p className="mt-4 max-w-2xl text-[15.5px] sm:text-base leading-relaxed text-[#EADFFF]/90">
              Every woman&apos;s health journey is unique. We provide a supportive and comfortable environment where
              you can discuss your concerns openly and receive personalised medical guidance.
            </p>
            <p className="mt-3 text-xs sm:text-sm text-[#EADFFF]/75">
              Surgical services are offered through specialist consultation and clinical evaluation by Dr. Akanksha
              Bansal.
            </p>

            {/* Interactive Gynecology Focus Filter & Direct Service Links */}
            <div className="mt-7 space-y-3">
              <div
                role="group"
                aria-label="Filter gynecology services"
                className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-[#EADFFF]/18 bg-white/[0.06] p-1.5 backdrop-blur-md"
              >
                {GYN_FILTERS.map((filter) => {
                  const isActive = activeFilter === filter;
                  const count =
                    filter === 'All Services'
                      ? GYNECOLOGY_SERVICES.length
                      : GYNECOLOGY_SERVICES.filter((s) => s.category === filter).length;
                  return (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => handleFilterClick(filter)}
                      aria-pressed={isActive}
                      className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#FF35B8] text-white shadow-[0_0_16px_rgba(255,53,184,0.45)]'
                          : 'text-[#EADFFF]/85 hover:bg-white/10 hover:text-white'
                      }`}
                    >
                      {filter} ({count})
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#EADFFF]/75">
                <span className="font-semibold text-white">Jump to service:</span>
                {visibleServices.map((svc, idx) => (
                  <span key={svc.id} className="inline-flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => jumpToService(svc.id)}
                      className="font-medium text-[#FF9BD8] hover:text-white transition-colors cursor-pointer text-left"
                    >
                      {svc.title}
                    </button>
                    {idx < visibleServices.length - 1 && <span aria-hidden="true">·</span>}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* 8 Interactive Visual Gynecology Consultation Cards */}
        <div
          id="gynecology-services-grid"
          className="scroll-mt-24 mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {visibleServices.map((service) => {
            const isExpanded = expandedId === service.id;
            return (
              <article
                id={service.id}
                key={service.id}
                className={`scroll-mt-24 glow-card-dark group flex flex-col overflow-hidden rounded-2xl transition-all duration-200 ${
                  isExpanded
                    ? 'border-[#FF35B8]/75 shadow-[0_18px_44px_-12px_rgba(255,53,184,0.3)] ring-1 ring-[#FF35B8]/35'
                    : 'hover:-translate-y-1 hover:border-[#FF35B8]/65 hover:shadow-[0_18px_44px_-14px_rgba(255,53,184,0.28)]'
                }`}
              >
                {/* Unique Visual Artwork */}
                <button
                  type="button"
                  onClick={() => toggleDetails(service.id)}
                  aria-expanded={isExpanded}
                  aria-label={`View care guide for ${service.title}`}
                  className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF35B8]"
                >
                  <ServiceArtwork service={service} theme="dark" />
                </button>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-[11.5px] font-medium text-[#FF9BD8]">{service.focusLine}</p>
                    <h3 className="mt-1.5 text-[16.5px] font-semibold leading-snug text-white">{service.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#EADFFF]/82">{service.description}</p>

                    {isExpanded && (
                      <div className="mt-4 rounded-xl border border-[#EADFFF]/18 bg-[#200F57]/75 p-3.5 text-xs text-[#EADFFF]">
                        <p className="font-semibold text-white">Common reasons women visit:</p>
                        <ul className="mt-2 space-y-1.5">
                          {service.whenToVisit.map((point) => (
                            <li key={point} className="flex items-start gap-2">
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF35B8]" aria-hidden="true" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                        <p className="mt-3 border-t border-white/12 pt-2.5 leading-relaxed text-[#EADFFF]/85">
                          <strong className="font-semibold text-white">Consultation: </strong>
                          {service.whatToExpect}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/12 pt-4">
                    <button
                      type="button"
                      onClick={() => toggleDetails(service.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-[#EADFFF]/85 hover:text-white transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>{isExpanded ? 'Hide guide' : 'Care guide'}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => onBookDepartment('Gynecology', service.title)}
                      className="inline-flex min-h-[36px] items-center gap-1 rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#FF35B8] cursor-pointer whitespace-nowrap"
                    >
                      <span>Book visit</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Prominent Gynecology CTA Banner */}
        <div className="mt-10 flex flex-col items-start justify-between gap-5 rounded-2xl border border-[#FF35B8]/35 bg-gradient-to-r from-[#351477] via-[#7B2CFF]/35 to-[#351477] p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h3 className="font-display-heading text-xl sm:text-2xl font-semibold text-white">
              Your Health Deserves Attention – Book a Consultation.
            </h3>
            <p className="mt-1.5 text-sm text-[#EADFFF]/85">
              Speak openly with Dr. Akanksha Bansal during evening OPD hours (4:30 PM – 7:00 PM) at Sector 117, Mohali.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onBookDepartment('Gynecology', 'Gynecology Consultation')}
            className="btn-neon-magenta inline-flex min-h-[46px] items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Calendar className="h-4 w-4" aria-hidden="true" />
            <span>Schedule Gynecology Visit</span>
          </button>
        </div>
      </div>
    </section>
  );
}
