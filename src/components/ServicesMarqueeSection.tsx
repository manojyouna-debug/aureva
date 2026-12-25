import { useState } from 'react';
import { ArrowUpRight, Baby, HeartPulse, Pause, Play, Stethoscope } from 'lucide-react';
import {
  DepartmentOption,
  GENERAL_OPD_SERVICES,
  GYNECOLOGY_SERVICES,
  OBSTETRICS_SERVICES,
  ServiceItem,
} from '../data/clinicData';
import { ClinicImage } from './ClinicImage';

interface ServicesMarqueeSectionProps {
  onBookDepartment: (dept: DepartmentOption, serviceTitle?: string) => void;
}

const ALL_SERVICES: ServiceItem[] = [
  ...OBSTETRICS_SERVICES,
  ...GYNECOLOGY_SERVICES,
  ...GENERAL_OPD_SERVICES,
];

const MARQUEE_FILTERS: { label: string; value: 'All' | DepartmentOption; count: number }[] = [
  { label: 'All Services', value: 'All', count: ALL_SERVICES.length },
  { label: 'Obstetrics', value: 'Obstetrics', count: OBSTETRICS_SERVICES.length },
  { label: 'Gynecology', value: 'Gynecology', count: GYNECOLOGY_SERVICES.length },
  { label: 'General OPD', value: 'General OPD', count: GENERAL_OPD_SERVICES.length },
];

function getDepartmentSectionId(service: ServiceItem): string {
  if (service.department === 'General OPD') return 'general-opd';
  return service.id;
}

function getDepartmentIcon(department: DepartmentOption) {
  if (department === 'Obstetrics') return Baby;
  if (department === 'Gynecology') return HeartPulse;
  return Stethoscope;
}

function MarqueeServiceCard({
  service,
  onBookDepartment,
}: {
  service: ServiceItem;
  onBookDepartment: (dept: DepartmentOption, serviceTitle?: string) => void;
}) {
  const DeptIcon = getDepartmentIcon(service.department);

  const handleInspectService = () => {
    const targetId = getDepartmentSectionId(service);
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  return (
    <article className="group flex w-[285px] sm:w-[320px] shrink-0 flex-col justify-between rounded-2xl border border-[#28166D]/12 bg-white p-4 shadow-[0_12px_30px_-20px_rgba(40,22,109,0.25)] transition-all duration-200 hover:-translate-y-1 hover:border-[#FF35B8]/60 hover:shadow-[0_18px_38px_-16px_rgba(123,44,255,0.28)]">
      <div className="flex items-start gap-3.5">
        {/* Compact Visual Thumbnail */}
        {service.imageSrc ? (
          <div className="h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-[#7B2CFF]/20 bg-[#28166D]">
            <ClinicImage
              src={service.imageSrc}
              alt={service.title}
              fallbackTitle={service.title}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
        ) : (
          <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#28166D] via-[#351477] to-[#7B2CFF] text-white shadow-sm transition-transform duration-300 group-hover:scale-105">
            <DeptIcon className="h-6 w-6 text-[#FF35B8]" aria-hidden="true" />
          </div>
        )}

        <div className="min-w-0 flex-1">
          <p className="text-[11px] font-semibold tracking-wide text-[#7B2CFF]">
            {service.department} <span aria-hidden="true">·</span>{' '}
            <span className="tabular-nums text-[#FF35B8]">{service.number}</span>
          </p>
          <h3 className="mt-1 line-clamp-2 text-[15px] font-semibold leading-snug text-[#28166D]">
            {service.title}
          </h3>
        </div>
      </div>

      <p className="mt-3 text-xs leading-relaxed text-[#524380] line-clamp-2">{service.focusLine}</p>

      <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#28166D]/8 pt-3">
        <button
          type="button"
          onClick={handleInspectService}
          className="text-xs font-semibold text-[#524380] hover:text-[#28166D] transition-colors cursor-pointer whitespace-nowrap"
        >
          View details
        </button>

        <button
          type="button"
          onClick={() => onBookDepartment(service.department, service.title)}
          className="inline-flex items-center gap-1 rounded-lg bg-[#EADFFF]/65 px-2.5 py-1.5 text-xs font-semibold text-[#28166D] transition-colors hover:bg-[#FF35B8] hover:text-white cursor-pointer whitespace-nowrap"
        >
          <span>Book</span>
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </article>
  );
}

export function ServicesMarqueeSection({ onBookDepartment }: ServicesMarqueeSectionProps) {
  const [selectedDept, setSelectedDept] = useState<'All' | DepartmentOption>('All');
  const [isPaused, setIsPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const shouldPause = isPaused || isHovered;

  const filteredServices =
    selectedDept === 'All' ? ALL_SERVICES : ALL_SERVICES.filter((item) => item.department === selectedDept);

  const rowOneServices = selectedDept === 'All' ? ALL_SERVICES.slice(0, 10) : filteredServices;
  const rowTwoServices = selectedDept === 'All' ? ALL_SERVICES.slice(10) : [];

  return (
    <section
      id="services-overview"
      aria-label="All clinical services marquee"
      className="relative overflow-hidden bg-gradient-to-b from-[#EADFFF]/55 via-white to-[#FFF0F8] py-12 sm:py-16 text-[#1D1242] border-b border-[#28166D]/8"
    >
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs sm:text-[13px] font-semibold tracking-wide text-[#7B2CFF]">
              Complete Care Directory <span aria-hidden="true">·</span> 20 Clinical Consultations
            </p>
            <h2
              className="mt-2 font-display-heading font-semibold tracking-tight text-[#28166D]"
              style={{ fontSize: 'clamp(1.65rem, 2.7vw, 2.35rem)' }}
            >
              Every Consultation Under One Roof.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Department Filter Controls */}
            <div
              role="group"
              aria-label="Filter services marquee by department"
              className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#28166D]/12 bg-white/90 p-1 shadow-sm"
            >
              {MARQUEE_FILTERS.map((filter) => {
                const active = selectedDept === filter.value;
                return (
                  <button
                    key={filter.value}
                    type="button"
                    onClick={() => setSelectedDept(filter.value)}
                    aria-pressed={active}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#28166D] text-white shadow-sm'
                        : 'text-[#524380] hover:bg-[#EADFFF]/50 hover:text-[#28166D]'
                    }`}
                  >
                    {filter.label} ({filter.count})
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setIsPaused((prev) => !prev)}
              aria-pressed={isPaused}
              aria-label={isPaused ? 'Resume services flow' : 'Pause services flow'}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#28166D]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#28166D] transition-colors hover:border-[#FF35B8] hover:text-[#FF35B8] cursor-pointer whitespace-nowrap shrink-0"
            >
              {isPaused ? (
                <>
                  <Play className="h-3.5 w-3.5 text-[#FF35B8]" aria-hidden="true" />
                  <span>Play</span>
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5 text-[#7B2CFF]" aria-hidden="true" />
                  <span>Pause</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Smooth Continuous Opposing Marquee Tracks */}
      <div
        className="marquee-edge-fade mt-8 space-y-4 overflow-hidden py-2"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsHovered(true)}
        onBlur={() => setIsHovered(false)}
      >
        {/* Row 1: Leftward Flow */}
        <div
          className="animate-aureva-marquee-slow flex w-max items-stretch"
          style={{ animationPlayState: shouldPause ? 'paused' : 'running' }}
        >
          <div className="flex items-stretch gap-4 pr-4">
            {rowOneServices.map((service) => (
              <MarqueeServiceCard
                key={`r1-a-${service.id}`}
                service={service}
                onBookDepartment={onBookDepartment}
              />
            ))}
          </div>
          <div aria-hidden="true" className="flex items-stretch gap-4 pr-4">
            {rowOneServices.map((service) => (
              <MarqueeServiceCard
                key={`r1-b-${service.id}`}
                service={service}
                onBookDepartment={onBookDepartment}
              />
            ))}
          </div>
        </div>

        {/* Row 2: Rightward Counter-Flow (shown when All Services selected) */}
        {rowTwoServices.length > 0 && (
          <div
            className="animate-aureva-marquee-reverse flex w-max items-stretch"
            style={{ animationPlayState: shouldPause ? 'paused' : 'running' }}
          >
            <div className="flex items-stretch gap-4 pr-4">
              {rowTwoServices.map((service) => (
                <MarqueeServiceCard
                  key={`r2-a-${service.id}`}
                  service={service}
                  onBookDepartment={onBookDepartment}
                />
              ))}
            </div>
            <div aria-hidden="true" className="flex items-stretch gap-4 pr-4">
              {rowTwoServices.map((service) => (
                <MarqueeServiceCard
                  key={`r2-b-${service.id}`}
                  service={service}
                  onBookDepartment={onBookDepartment}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
