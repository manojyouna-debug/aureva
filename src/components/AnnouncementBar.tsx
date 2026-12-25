import { useState } from 'react';
import { Clock, MapPin, Phone, Stethoscope } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

function AnnouncementItems() {
  return (
    <div className="flex items-center gap-8 pr-8 text-xs font-medium text-[#EADFFF] whitespace-nowrap">
      <span className="inline-flex items-center gap-2">
        <Stethoscope className="h-3.5 w-3.5 text-[#FF35B8] shrink-0" aria-hidden="true" />
        <span>
          <strong className="font-semibold text-white">Dr. Akanksha Bansal OPD:</strong>{' '}
          <span className="tabular-nums">{CLINIC_INFO.doctorOpdTimings}</span>
        </span>
      </span>

      <span aria-hidden="true" className="text-[#FF35B8]">
        ·
      </span>

      <span className="inline-flex items-center gap-2">
        <Clock className="h-3.5 w-3.5 text-[#FF35B8] shrink-0" aria-hidden="true" />
        <span>
          <strong className="font-semibold text-white">Clinic Hours:</strong>{' '}
          <span className="tabular-nums">Mon–Sun 10:30 AM – 7:00 PM</span> (Call ahead on Sundays)
        </span>
      </span>

      <span aria-hidden="true" className="text-[#FF35B8]">
        ·
      </span>

      <a
        href={CLINIC_INFO.googleMapsShareUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center gap-2 hover:text-white transition-colors"
      >
        <MapPin className="h-3.5 w-3.5 text-[#FF35B8] shrink-0" aria-hidden="true" />
        <span>SCO-419, TDI South Ex 2, Sector 117, Mohali</span>
      </a>

      <span aria-hidden="true" className="text-[#FF35B8]">
        ·
      </span>

      <a
        href={CLINIC_INFO.phoneHref}
        className="inline-flex items-center gap-2 font-semibold text-white hover:text-[#FF9BD8] transition-colors tabular-nums"
      >
        <Phone className="h-3.5 w-3.5 text-[#FF35B8] shrink-0" aria-hidden="true" />
        <span>Appointments: {CLINIC_INFO.phoneDisplay}</span>
      </a>

      <span aria-hidden="true" className="text-[#FF35B8]">
        ·
      </span>
    </div>
  );
}

export function AnnouncementBar() {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div
      role="region"
      aria-label="Clinic announcements"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      className="relative z-40 overflow-hidden bg-[#180A45] border-b border-[#FF35B8]/25 py-2"
    >
      <div className="marquee-edge-fade w-full overflow-hidden">
        <div
          className="animate-aureva-announcement flex w-max items-center"
          style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
        >
          <AnnouncementItems />
          <div aria-hidden="true" className="flex items-center">
            <AnnouncementItems />
          </div>
        </div>
      </div>
    </div>
  );
}
