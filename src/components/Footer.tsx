import { Instagram, MapPin, Phone } from 'lucide-react';
import { CLINIC_INFO } from '../data/clinicData';

export function Footer() {
  return (
    <footer className="bg-[#28166D] text-[#EADFFF] border-t border-white/10">
      <div className="mx-auto max-w-[1320px] px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a href="#home" className="group inline-flex items-center gap-4 rounded-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF35B8]">
              <img
                src={CLINIC_INFO.logoSrc}
                alt="Aureva Healthcare – Multispeciality Clinics logo"
                referrerPolicy="no-referrer"
                className="h-24 w-24 sm:h-28 sm:w-28 rounded-2xl object-contain bg-[#251366] p-1 ring-1 ring-[#EADFFF]/35 shadow-[0_12px_32px_-8px_rgba(255,53,184,0.35)] transition-all duration-200 group-hover:ring-[#FF35B8]/75 group-hover:shadow-[0_14px_36px_-6px_rgba(255,53,184,0.5)] shrink-0"
              />
              <div>
                <p className="font-display-heading text-xl font-semibold text-white">{CLINIC_INFO.shortName}</p>
                <p className="mt-0.5 text-xs tracking-wide text-[#EADFFF]/80">{CLINIC_INFO.tagline}</p>
              </div>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#EADFFF]/80">
              Dedicated Obstetrics, Gynecology, and General Outpatient Care in TDI South Ex 2, Sector 117, Mohali.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h3 className="text-sm font-semibold text-white">Clinic Sections</h3>
            <ul className="mt-3 space-y-2 text-sm text-[#EADFFF]/80">
              <li>
                <a href="#about" className="hover:text-[#FF35B8] transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#obstetrics" className="hover:text-[#FF35B8] transition-colors">
                  Obstetrics &amp; Maternity
                </a>
              </li>
              <li>
                <a href="#gynecology" className="hover:text-[#FF35B8] transition-colors">
                  Gynecology &amp; Wellness
                </a>
              </li>
              <li>
                <a href="#general-opd" className="hover:text-[#FF35B8] transition-colors">
                  General Outpatient Care
                </a>
              </li>
              <li>
                <a href="#doctor" className="hover:text-[#FF35B8] transition-colors">
                  Dr. Akanksha Bansal
                </a>
              </li>
              <li>
                <a href="#memories" className="hover:text-[#FF35B8] transition-colors">
                  Patient Memories
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Summary */}
          <div className="md:col-span-4">
            <h3 className="text-sm font-semibold text-white">Visit &amp; Connect</h3>
            <ul className="mt-3 space-y-2.5 text-sm text-[#EADFFF]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#FF35B8]" aria-hidden="true" />
                <span>{CLINIC_INFO.address}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#FF35B8]" aria-hidden="true" />
                <a href={CLINIC_INFO.phoneHref} className="hover:text-white tabular-nums">
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-4 pt-1">
                <a
                  href={CLINIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-white hover:text-[#FF35B8] transition-colors"
                >
                  <Instagram className="h-4 w-4 text-[#FF35B8]" aria-hidden="true" />
                  <span>Instagram</span>
                </a>
                <a
                  href={CLINIC_INFO.googleMapsShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-medium text-white hover:text-[#FF35B8] transition-colors"
                >
                  Google Maps
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-3 border-t border-white/12 pt-6 text-xs text-[#EADFFF]/70 sm:flex-row sm:items-center">
          <p>
            &copy; {new Date().getFullYear()} {CLINIC_INFO.name}. All rights reserved.
          </p>
          <p>Sector 117, Sahibzada Ajit Singh Nagar, Punjab – 160055</p>
        </div>
      </div>
    </footer>
  );
}
