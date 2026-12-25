import { FormEvent, useEffect, useState } from 'react';
import {
  MapPin,
  Phone,
  Clock,
  Stethoscope,
  Instagram,
  Navigation,
  MessageCircle,
  CheckCircle2,
  Calendar,
  AlertCircle,
} from 'lucide-react';
import { CLINIC_INFO, DepartmentOption } from '../data/clinicData';

interface ContactSectionProps {
  selectedDepartment: DepartmentOption;
  selectedServiceNote: string;
  onSelectDepartment: (dept: DepartmentOption) => void;
}

interface FormState {
  patientName: string;
  phone: string;
  department: DepartmentOption;
  preferredDate: string;
  message: string;
}

interface SubmittedEnquiry extends FormState {
  whatsappHref: string;
}

function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function ContactSection({
  selectedDepartment,
  selectedServiceNote,
  onSelectDepartment,
}: ContactSectionProps) {
  const todayStr = getTodayDateString();

  const [form, setForm] = useState<FormState>({
    patientName: '',
    phone: '',
    department: selectedDepartment,
    preferredDate: todayStr,
    message: '',
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>({});
  const [submitted, setSubmitted] = useState<SubmittedEnquiry | null>(null);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      department: selectedDepartment,
      message: selectedServiceNote ? `Consultation enquiry: ${selectedServiceNote}` : prev.message,
    }));
  }, [selectedDepartment, selectedServiceNote]);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    const cleanedName = form.patientName.trim();
    const digitsOnly = form.phone.replace(/\D/g, '');

    if (cleanedName.length < 2) {
      nextErrors.patientName = 'Please enter the patient’s name (at least 2 characters).';
    }
    if (digitsOnly.length < 10 || digitsOnly.length > 15) {
      nextErrors.phone = 'Please enter a valid 10-digit phone or WhatsApp number.';
    }
    if (!form.preferredDate) {
      nextErrors.preferredDate = 'Please select a preferred appointment date.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    const noteText = form.message.trim() ? form.message.trim() : 'General consultation enquiry';
    const whatsappMessage = [
      'Hello Aureva Healthcare, I would like to request an appointment enquiry:',
      `Patient Name: ${form.patientName.trim()}`,
      `Phone: ${form.phone.trim()}`,
      `Department: ${form.department}`,
      `Preferred Date: ${form.preferredDate}`,
      `Concern / Note: ${noteText}`,
      '(Please confirm slot availability.)',
    ].join('\n');

    const whatsappHref = `${CLINIC_INFO.whatsappUrl}?text=${encodeURIComponent(whatsappMessage)}`;

    setSubmitted({
      ...form,
      patientName: form.patientName.trim(),
      phone: form.phone.trim(),
      message: noteText,
      whatsappHref,
    });
  };

  return (
    <section id="contact" className="bg-[#FFF0F8] py-16 sm:py-20 lg:py-24 text-[#1D1242]">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-[13px] font-semibold tracking-wide text-[#7B2CFF]">
            Contact &amp; Appointment Enquiry
          </p>
          <h2
            className="mt-2 font-display-heading font-semibold tracking-tight text-[#28166D]"
            style={{ fontSize: 'clamp(1.85rem, 3vw, 2.75rem)' }}
          >
            We&apos;re Here for Your Healthcare Needs.
          </h2>
          <p className="mt-3 text-[15.5px] leading-relaxed text-[#524380]">
            Reach out by phone, WhatsApp, or submit an appointment enquiry below. Our clinic desk will confirm your
            preferred slot.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 items-start">
          {/* Left Column: Clinic Details, Action Buttons & Map */}
          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-2xl border border-[#28166D]/12 bg-white p-6 sm:p-8 shadow-lg shadow-[#28166D]/6">
              <h3 className="font-display-heading text-xl font-semibold text-[#28166D]">{CLINIC_INFO.name}</h3>

              <dl className="mt-6 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#FF35B8]" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#28166D]">Clinic Address</dt>
                    <dd className="mt-1 text-[#524380] leading-relaxed">{CLINIC_INFO.address}</dd>
                    <dd className="mt-0.5 text-xs text-[#7B2CFF]">{CLINIC_INFO.landmarkNote}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#FF35B8]" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#28166D]">Phone &amp; WhatsApp</dt>
                    <dd className="mt-1">
                      <a
                        href={CLINIC_INFO.phoneHref}
                        className="font-semibold text-[#28166D] hover:text-[#FF35B8] transition-colors tabular-nums"
                      >
                        {CLINIC_INFO.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#FF35B8]" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#28166D]">Clinic Timings</dt>
                    <dd className="mt-1 text-[#524380] tabular-nums">{CLINIC_INFO.clinicTimings}</dd>
                    <dd className="mt-1 text-xs text-[#524380]">{CLINIC_INFO.sundayNote}</dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Stethoscope className="mt-0.5 h-5 w-5 shrink-0 text-[#FF35B8]" aria-hidden="true" />
                  <div>
                    <dt className="font-semibold text-[#28166D]">Doctor OPD (Dr. Akanksha Bansal)</dt>
                    <dd className="mt-1 text-[#524380] tabular-nums">
                      {CLINIC_INFO.doctorOpdTimings} <span aria-hidden="true">·</span> Consultation Fee: ₹600
                    </dd>
                  </div>
                </div>
              </dl>

              {/* Direct Interactive Links */}
              <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl bg-[#28166D] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#351477]"
                >
                  <Phone className="h-4 w-4 text-[#FF35B8]" aria-hidden="true" />
                  <span>Call {CLINIC_INFO.phoneDisplay}</span>
                </a>

                <a
                  href={CLINIC_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#7B2CFF]/30 bg-[#EADFFF]/45 px-4 py-2.5 text-sm font-semibold text-[#28166D] transition-colors hover:border-[#FF35B8] hover:bg-[#EADFFF]"
                >
                  <MessageCircle className="h-4 w-4 text-[#7B2CFF]" aria-hidden="true" />
                  <span>WhatsApp Enquiry</span>
                </a>

                <a
                  href={CLINIC_INFO.googleMapsShareUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#28166D]/15 bg-white px-4 py-2.5 text-sm font-semibold text-[#28166D] transition-colors hover:border-[#FF35B8]"
                >
                  <Navigation className="h-4 w-4 text-[#FF35B8]" aria-hidden="true" />
                  <span>Get Directions</span>
                </a>

                <a
                  href={CLINIC_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-xl border border-[#28166D]/15 bg-white px-4 py-2.5 text-sm font-semibold text-[#28166D] transition-colors hover:border-[#FF35B8]"
                >
                  <Instagram className="h-4 w-4 text-[#FF35B8]" aria-hidden="true" />
                  <span>{CLINIC_INFO.instagramHandle}</span>
                </a>
              </div>
            </div>

            {/* Embedded Google Map */}
            <div className="overflow-hidden rounded-2xl border border-[#28166D]/12 bg-white shadow-md shadow-[#28166D]/5">
              <iframe
                title="Aureva Healthcare – Multispeciality Clinics Google Map Location"
                src={CLINIC_INFO.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-64 sm:h-72 w-full border-0"
              />
            </div>
          </div>

          {/* Right Column: Functional Appointment Enquiry Form */}
          <div
            id="appointment-form"
            className="lg:col-span-6 rounded-2xl border border-[#28166D]/12 bg-white p-6 sm:p-8 shadow-xl shadow-[#28166D]/8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="font-display-heading text-2xl font-semibold text-[#28166D]">
                  Request an Appointment Enquiry
                </h3>
                <p className="mt-1.5 text-sm text-[#524380]">
                  Submit your preferred date and department. Our clinic staff will confirm availability with you.
                </p>
              </div>
              <Calendar className="h-6 w-6 shrink-0 text-[#FF35B8]" aria-hidden="true" />
            </div>

            {submitted ? (
              <div
                role="status"
                aria-live="polite"
                className="mt-6 rounded-2xl border border-[#7B2CFF]/25 bg-[#EADFFF]/35 p-6"
              >
                <div className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#7B2CFF]" aria-hidden="true" />
                  <div>
                    <h4 className="text-lg font-semibold text-[#28166D]">
                      Enquiry Ready — Pending Clinic Confirmation
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#3D2E6B]">
                      Thank you, <strong>{submitted.patientName}</strong>. Your appointment request is{' '}
                      <strong>not confirmed yet</strong> until Aureva Healthcare verifies slot availability. Send this
                      enquiry directly to our clinic WhatsApp desk below, or call{' '}
                      <a href={CLINIC_INFO.phoneHref} className="font-semibold underline text-[#28166D] tabular-nums">
                        {CLINIC_INFO.phoneDisplay}
                      </a>
                      .
                    </p>
                  </div>
                </div>

                <dl className="mt-5 grid grid-cols-1 gap-2 rounded-xl bg-white p-4 text-xs sm:grid-cols-2 border border-[#28166D]/10">
                  <div>
                    <dt className="text-[#524380]">Department</dt>
                    <dd className="mt-0.5 font-semibold text-[#28166D]">{submitted.department}</dd>
                  </div>
                  <div>
                    <dt className="text-[#524380]">Preferred Date</dt>
                    <dd className="mt-0.5 font-semibold text-[#28166D] tabular-nums">{submitted.preferredDate}</dd>
                  </div>
                  <div>
                    <dt className="text-[#524380]">Phone</dt>
                    <dd className="mt-0.5 font-semibold text-[#28166D] tabular-nums">{submitted.phone}</dd>
                  </div>
                  <div>
                    <dt className="text-[#524380]">Note</dt>
                    <dd className="mt-0.5 font-medium text-[#28166D] break-words">{submitted.message}</dd>
                  </div>
                </dl>

                <div className="mt-5 flex flex-wrap items-center gap-3">
                  <a
                    href={submitted.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-neon-magenta inline-flex min-h-[46px] items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Send Enquiry on WhatsApp</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="inline-flex min-h-[46px] items-center rounded-xl border border-[#28166D]/20 bg-white px-4 py-2.5 text-sm font-medium text-[#28166D] hover:bg-[#FFF0F8] transition-colors cursor-pointer"
                  >
                    Edit Details
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div>
                  <label htmlFor="patientName" className="block text-sm font-semibold text-[#28166D]">
                    Patient Name <span className="text-[#FF35B8]">*</span>
                  </label>
                  <input
                    id="patientName"
                    name="patientName"
                    type="text"
                    required
                    value={form.patientName}
                    onChange={(e) => {
                      setForm((prev) => ({ ...prev, patientName: e.target.value }));
                      if (errors.patientName) setErrors((prev) => ({ ...prev, patientName: undefined }));
                    }}
                    placeholder="Enter full name"
                    className="mt-1.5 w-full rounded-xl border border-[#28166D]/20 bg-[#FFF0F8]/35 px-4 py-3 text-sm text-[#1D1242] placeholder:text-[#7A6B9E] focus:border-[#7B2CFF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7B2CFF]/20"
                  />
                  {errors.patientName && (
                    <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600">
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.patientName}</span>
                    </p>
                  )}
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-[#28166D]">
                      Phone Number <span className="text-[#FF35B8]">*</span>
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, phone: e.target.value }));
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      placeholder="e.g. 98765 43210"
                      className="mt-1.5 w-full rounded-xl border border-[#28166D]/20 bg-[#FFF0F8]/35 px-4 py-3 text-sm text-[#1D1242] placeholder:text-[#7A6B9E] focus:border-[#7B2CFF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7B2CFF]/20 tabular-nums"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="preferredDate" className="block text-sm font-semibold text-[#28166D]">
                      Preferred Appointment Date <span className="text-[#FF35B8]">*</span>
                    </label>
                    <input
                      id="preferredDate"
                      name="preferredDate"
                      type="date"
                      required
                      min={todayStr}
                      value={form.preferredDate}
                      onChange={(e) => {
                        setForm((prev) => ({ ...prev, preferredDate: e.target.value }));
                        if (errors.preferredDate) setErrors((prev) => ({ ...prev, preferredDate: undefined }));
                      }}
                      className="mt-1.5 w-full rounded-xl border border-[#28166D]/20 bg-[#FFF0F8]/35 px-4 py-3 text-sm text-[#1D1242] focus:border-[#7B2CFF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7B2CFF]/20 tabular-nums"
                    />
                    {errors.preferredDate && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-rose-600">
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.preferredDate}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <span className="block text-sm font-semibold text-[#28166D]">
                    Preferred Department <span className="text-[#FF35B8]">*</span>
                  </span>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {(['Obstetrics', 'Gynecology', 'General OPD'] as DepartmentOption[]).map((dept) => {
                      const active = form.department === dept;
                      return (
                        <button
                          key={dept}
                          type="button"
                          onClick={() => {
                            setForm((prev) => ({ ...prev, department: dept }));
                            onSelectDepartment(dept);
                          }}
                          className={`min-h-[44px] rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                            active
                              ? 'bg-[#28166D] text-white shadow-sm'
                              : 'border border-[#28166D]/18 bg-[#FFF0F8]/50 text-[#28166D] hover:border-[#7B2CFF]'
                          }`}
                        >
                          {dept}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-[#28166D]">
                    Message / Brief Health Concern
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                    placeholder="Briefly mention your preferred time or general enquiry (avoid sharing sensitive medical reports here)."
                    className="mt-1.5 w-full rounded-xl border border-[#28166D]/20 bg-[#FFF0F8]/35 px-4 py-3 text-sm text-[#1D1242] placeholder:text-[#7A6B9E] focus:border-[#7B2CFF] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#7B2CFF]/20"
                  />
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    className="btn-neon-magenta w-full inline-flex min-h-[48px] items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-semibold text-white cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#28166D]"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Prepare WhatsApp Appointment Enquiry</span>
                  </button>
                  <p className="mt-2.5 text-xs text-center text-[#524380]">
                    Note: Submitting this form prepares your enquiry for WhatsApp; your appointment is confirmed only
                    after verification by Aureva Healthcare.
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
