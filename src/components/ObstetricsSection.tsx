import { useState } from 'react';
import { ArrowUpRight, Calendar, ChevronDown, Check } from 'lucide-react';
import { CLINIC_IMAGES, DepartmentOption, OBSTETRICS_SERVICES } from '../data/clinicData';
import { ClinicImage } from './ClinicImage';
import { ServiceArtwork } from './ServiceArtwork';

interface ObstetricsSectionProps {
  onBookDepartment: (dept: DepartmentOption, serviceTitle?: string) => void;
}

const OBS_FILTERS = ['All Maternity', 'Early & Antenatal', 'Support & Postpartum'] as const;

export function ObstetricsSection({ onBookDepartment }: ObstetricsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<(typeof OBS_FILTERS)[number]>('All Maternity');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const visibleServices =
    activeFilter === 'All Maternity'
      ? OBSTETRICS_SERVICES
      : OBSTETRICS_SERVICES.filter((item) => item.category === activeFilter);

  const handleFilterClick = (filter: (typeof OBS_FILTERS)[number]) => {
    setActiveFilter(filter);
    const matching =
      filter === 'All Maternity'
        ? OBSTETRICS_SERVICES
        : OBSTETRICS_SERVICES.filter((item) => item.category === filter);
    setExpandedId(filter === 'All Maternity' ? null : matching[0]?.id ?? null);
    const gridEl = document.getElementById('obstetrics-services-grid');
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
      id="obstetrics"
      className="relative overflow-hidden bg-gradient-to-b from-[#EADFFF]/55 via-[#FFF0F8] to-white py-16 sm:py-20 lg:py-24 text-[#1D1242]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-20 right-0 h-80 w-80 rounded-full bg-[#FF35B8]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Top Asymmetric Split: Heading + Maternity Visual */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs sm:text-[13px] font-semibold tracking-wide text-[#7B2CFF]">
              Obstetrics <span aria-hidden="true">·</span> Pregnancy &amp; Maternity Care
            </p>
            <h2
              className="mt-3 font-display-heading font-semibold tracking-tight text-[#28166D]"
              style={{ fontSize: 'clamp(1.85rem, 3vw, 2.85rem)' }}
            >
              Your Pregnancy Journey, Supported With Care.
            </h2>
            <p className="mt-4 max-w-xl text-[15.5px] sm:text-base leading-relaxed text-[#3D2E6B]">
              From pregnancy consultations to ongoing maternal health guidance, receive compassionate support throughout
              your pregnancy journey.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onBookDepartment('Obstetrics', 'Pregnancy & Maternity Consultation')}
                className="btn-neon-magenta inline-flex min-h-[44px] items-center gap-2 rounded-xl px-5 py-2.5 text-sm font-semibold text-white cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#28166D]"
              >
                <Calendar className="h-4 w-4" aria-hidden="true" />
                <span>Book Maternity Consultation</span>
              </button>
              <span className="text-xs sm:text-sm font-medium text-[#524380] tabular-nums">
                OPD Hours: 4:30 PM – 7:00 PM
              </span>
            </div>

            {/* Interactive Maternity Stage Filter & Direct Service Links */}
            <div className="mt-7 space-y-3">
              <div
                role="group"
                aria-label="Filter obstetrics services"
                className="inline-flex flex-wrap items-center gap-1.5 rounded-xl border border-[#28166D]/12 bg-white/90 p-1.5 shadow-sm"
              >
                {OBS_FILTERS.map((filter) => {
                  const isActive = activeFilter === filter;
                  const count =
                    filter === 'All Maternity'
                      ? OBSTETRICS_SERVICES.length
                      : OBSTETRICS_SERVICES.filter((s) => s.category === filter).length;
                  return (
                    <button
                      key={filter}
                      type="button"
                      onClick={() => handleFilterClick(filter)}
                      aria-pressed={isActive}
                      className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#28166D] text-white shadow-sm'
                          : 'text-[#524380] hover:bg-[#EADFFF]/50 hover:text-[#28166D]'
                      }`}
                    >
                      {filter} ({count})
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#524380]">
                <span className="font-semibold text-[#28166D]">Jump to service:</span>
                {visibleServices.map((svc, idx) => (
                  <span key={svc.id} className="inline-flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => jumpToService(svc.id)}
                      className="font-medium text-[#7B2CFF] hover:text-[#FF35B8] transition-colors cursor-pointer text-left"
                    >
                      {svc.title}
                    </button>
                    {idx < visibleServices.length - 1 && <span aria-hidden="true">·</span>}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="relative w-full overflow-hidden rounded-2xl border border-[#7B2CFF]/15 bg-[#EADFFF] shadow-xl shadow-[#28166D]/10">
              <ClinicImage
                src={CLINIC_IMAGES.obstetrics}
                alt="Expecting mother receiving warm maternity consultation from a female obstetrician at Aureva Healthcare"
                fallbackTitle="Obstetrics & Maternity Care"
                className="h-full min-h-[260px] sm:min-h-[320px] w-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#28166D]/55 via-transparent to-transparent"
              />
              <p className="absolute bottom-4 left-5 right-5 text-xs sm:text-sm font-medium text-white">
                Trimester-by-trimester antenatal guidance and postpartum follow-up in Mohali
              </p>
            </div>
          </div>
        </div>

        {/* Interactive Visual Obstetrics Service Cards */}
        <div
          id="obstetrics-services-grid"
          className="scroll-mt-24 mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {visibleServices.map((service) => {
            const isExpanded = expandedId === service.id;
            return (
              <article
                id={service.id}
                key={service.id}
                className={`scroll-mt-24 group flex flex-col overflow-hidden rounded-2xl border bg-white transition-all duration-200 ${
                  isExpanded
                    ? 'border-[#FF35B8]/65 shadow-xl shadow-[#7B2CFF]/15 ring-1 ring-[#FF35B8]/25'
                    : 'border-[#7B2CFF]/15 shadow-sm hover:-translate-y-1 hover:border-[#FF35B8]/55 hover:shadow-xl hover:shadow-[#7B2CFF]/12'
                }`}
              >
                {/* Unique Service Visual Header */}
                <button
                  type="button"
                  onClick={() => toggleDetails(service.id)}
                  aria-expanded={isExpanded}
                  aria-label={`View care guide for ${service.title}`}
                  className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7B2CFF]"
                >
                  <ServiceArtwork service={service} theme="light" />
                </button>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <p className="text-xs font-medium text-[#7B2CFF]">{service.focusLine}</p>
                    <h3 className="mt-1.5 text-lg font-semibold leading-snug text-[#28166D]">{service.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#524380]">{service.description}</p>

                    {isExpanded && (
                      <div className="mt-4 rounded-xl border border-[#7B2CFF]/15 bg-[#FFF0F8]/70 p-4 text-xs sm:text-[13px] text-[#3D2E6B]">
                        <p className="font-semibold text-[#28166D]">When women commonly visit:</p>
                        <ul className="mt-2 space-y-1.5">
                          {service.whenToVisit.map((point) => (
                            <li key={point} className="flex items-start gap-2">
                              <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#FF35B8]" aria-hidden="true" />
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                        <p className="mt-3 border-t border-[#28166D]/10 pt-2.5 leading-relaxed text-[#524380]">
                          <strong className="font-semibold text-[#28166D]">Consultation: </strong>
                          {service.whatToExpect}
                        </p>
                      </div>
                    )}
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#28166D]/8 pt-4">
                    <button
                      type="button"
                      onClick={() => toggleDetails(service.id)}
                      aria-expanded={isExpanded}
                      className="inline-flex min-h-[36px] items-center gap-1 text-xs font-semibold text-[#524380] hover:text-[#28166D] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>{isExpanded ? 'Hide care guide' : 'Care guide'}</span>
                      <ChevronDown
                        className={`h-3.5 w-3.5 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                        aria-hidden="true"
                      />
                    </button>

                    <button
                      type="button"
                      onClick={() => onBookDepartment('Obstetrics', service.title)}
                      className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#EADFFF]/65 px-3 py-1.5 text-xs font-semibold text-[#28166D] transition-colors hover:bg-[#FF35B8] hover:text-white cursor-pointer whitespace-nowrap"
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
      </div>
    </section>
  );
}
