import { ArrowUpRight, Calendar } from 'lucide-react';
import { CLINIC_IMAGES, DepartmentOption, GENERAL_OPD_SERVICES } from '../data/clinicData';
import { ClinicImage } from './ClinicImage';

interface GeneralOpdSectionProps {
  onBookDepartment: (dept: DepartmentOption) => void;
}

export function GeneralOpdSection({ onBookDepartment }: GeneralOpdSectionProps) {
  return (
    <section id="general-opd" className="bg-white py-16 sm:py-20 lg:py-24 text-[#1D1242]">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Top Layout */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-xs sm:text-[13px] font-semibold tracking-wide text-[#7B2CFF]">
              General Outpatient Care <span aria-hidden="true">·</span> Mon–Sun 10:30 AM – 7:00 PM
            </p>
            <h2
              className="mt-3 font-display-heading font-semibold tracking-tight text-[#28166D]"
              style={{ fontSize: 'clamp(1.85rem, 3vw, 2.75rem)' }}
            >
              Everyday Healthcare, With a Personal Touch.
            </h2>
            <p className="mt-4 max-w-xl text-[15.5px] sm:text-base leading-relaxed text-[#3D2E6B]">
              Your everyday health concerns deserve the right attention. Visit Aureva Healthcare for accessible
              outpatient consultations and personalised medical guidance.
            </p>

            <div className="mt-6">
              <button
                type="button"
                onClick={() => onBookDepartment('General OPD')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-[#28166D] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#7B2CFF] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF35B8]"
              >
                <Calendar className="h-4 w-4 text-[#FF35B8]" aria-hidden="true" />
                <span>Book General OPD Visit</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 flex">
            <div className="relative w-full overflow-hidden rounded-2xl border border-[#28166D]/12 bg-[#EADFFF]/40 shadow-lg shadow-[#28166D]/8">
              <ClinicImage
                src={CLINIC_IMAGES.generalOpd}
                alt="Accessible general outpatient medical consultation at Aureva Healthcare in Mohali"
                fallbackTitle="General Outpatient Care"
                className="h-full min-h-[260px] sm:min-h-[320px] w-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* Clean 6-Card General OPD Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GENERAL_OPD_SERVICES.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between rounded-2xl border border-[#28166D]/10 bg-[#FFF0F8]/55 p-6 transition-all duration-200 hover:border-[#7B2CFF]/45 hover:bg-white hover:shadow-md hover:shadow-[#28166D]/8"
            >
              <div>
                <span className="text-xs font-semibold tracking-wider text-[#7B2CFF] tabular-nums">
                  {service.number}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-[#28166D]">{service.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#524380]">{service.description}</p>
              </div>
              <div className="mt-5 pt-4 border-t border-[#28166D]/8">
                <button
                  type="button"
                  onClick={() => onBookDepartment('General OPD')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#28166D] hover:text-[#FF35B8] transition-colors cursor-pointer"
                >
                  <span>Enquire for OPD visit</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
