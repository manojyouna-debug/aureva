import { useState } from 'react';
import { Star, ExternalLink, Quote, Pause, Play } from 'lucide-react';
import { CLINIC_INFO, ReviewItem, VERIFIED_REVIEWS } from '../data/clinicData';

const FIVE_STAR_RATING_ONLY_NAMES = [
  'Sushil Sharma',
  'Abhishek Singh',
  'Ritu Thakur',
  'SURENDER SINGH',
  'Desi Village Fitness',
  'Tania Rayat',
  'Navneet Kaur',
  'Rajni Uam',
];

function GoogleMark() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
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
  );
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ''}${parts[1][0] ?? ''}`.toUpperCase();
}

function ReviewCard({ review }: { review: ReviewItem }) {
  return (
    <article className="group relative flex w-[300px] sm:w-[365px] lg:w-[400px] shrink-0 flex-col justify-between rounded-2xl border border-[#28166D]/12 bg-white p-6 shadow-[0_14px_36px_-22px_rgba(40,22,109,0.28)] transition-all duration-200 hover:-translate-y-1 hover:border-[#FF35B8]/60 hover:shadow-[0_22px_46px_-18px_rgba(123,44,255,0.3)]">
      <div>
        {/* Top Row: Stars + Google Indicator */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-1" aria-label={`${review.rating} star rating`}>
            {Array.from({ length: review.rating }).map((_, sIdx) => (
              <Star
                key={sIdx}
                className="h-4 w-4 fill-[#F59E0B] text-[#F59E0B]"
                aria-hidden="true"
              />
            ))}
          </div>

          <div className="flex items-center gap-1.5 text-xs font-medium text-[#524380]">
            <GoogleMark />
            <span>Google</span>
          </div>
        </div>

        {/* Decorative Quote Glyph + Review Text */}
        <div className="mt-4 relative">
          <Quote className="mb-2 h-5 w-5 text-[#FF35B8]/45" aria-hidden="true" />
          <p className="text-sm sm:text-[15px] leading-relaxed text-[#2F2159]">{review.text}</p>
        </div>
      </div>

      {/* Reviewer Footer */}
      <div className="mt-6 flex items-center gap-3 border-t border-[#28166D]/10 pt-4">
        <div
          aria-hidden="true"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#28166D] via-[#7B2CFF] to-[#FF35B8] text-xs font-semibold text-white shadow-sm"
        >
          {getInitials(review.author)}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-[#28166D]">{review.author}</p>
          <p className="truncate text-xs text-[#524380]">
            {review.meta} <span aria-hidden="true">·</span> {review.timeAgo}
          </p>
        </div>
      </div>
    </article>
  );
}

export function TestimonialsSection() {
  const [isAutoplayPaused, setIsAutoplayPaused] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const shouldPause = isAutoplayPaused || isHovered;

  return (
    <section
      id="reviews"
      className="relative overflow-hidden bg-gradient-to-b from-white via-[#FFF0F8]/70 to-[#EADFFF]/45 py-16 sm:py-20 lg:py-24 text-[#1D1242]"
    >
      {/* Subtle Ambient Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-80 w-[640px] -translate-x-1/2 rounded-full bg-[#7B2CFF]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Section Header + Google Rating Summary */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-[13px] font-semibold tracking-wide text-[#7B2CFF]">
              Patient Testimonials <span aria-hidden="true">·</span> Verified Google Reviews
            </p>
            <h2
              className="mt-2 font-display-heading font-semibold tracking-tight text-[#28166D]"
              style={{ fontSize: 'clamp(1.85rem, 3vw, 2.75rem)' }}
            >
              Trusted by Patients Across Mohali &amp; Tricity.
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#524380]">
              Compassionate Care <span aria-hidden="true">·</span> Patient Listening{' '}
              <span aria-hidden="true">·</span> Clear Explanations <span aria-hidden="true">·</span> Laparoscopic
              Precision
            </p>
          </div>

          {/* Right Controls & Rating Summary */}
          <div className="flex flex-wrap items-center gap-4">
            <div className="flex items-center gap-3 rounded-2xl border border-[#28166D]/12 bg-white px-4 py-2.5 shadow-sm">
              <GoogleMark />
              <div>
                <div className="flex items-center gap-1" aria-label="5 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((star) => (
                    <Star
                      key={star}
                      className="h-3.5 w-3.5 fill-[#F59E0B] text-[#F59E0B]"
                      aria-hidden="true"
                    />
                  ))}
                  <span className="ml-1 text-sm font-bold text-[#28166D] tabular-nums">
                    {CLINIC_INFO.googleRating}
                  </span>
                </div>
                <p className="text-xs text-[#524380] tabular-nums">
                  Based on {CLINIC_INFO.googleReviewCount} Google reviews
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsAutoplayPaused((prev) => !prev)}
              aria-pressed={isAutoplayPaused}
              aria-label={isAutoplayPaused ? 'Resume continuous review scroll' : 'Pause continuous review scroll'}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-[#28166D]/18 bg-white px-3.5 py-2 text-xs font-semibold text-[#28166D] transition-colors hover:border-[#7B2CFF] hover:text-[#7B2CFF] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7B2CFF]"
            >
              {isAutoplayPaused ? (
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

            <a
              href={CLINIC_INFO.googleMapsShareUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-neon-magenta inline-flex min-h-[44px] items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#28166D]"
            >
              <span>Read More Google Reviews</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>

      {/* Smooth Continuous Looping Autoplay Carousel Track */}
      <div
        className="marquee-edge-fade relative mt-10 w-full overflow-hidden py-3"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onFocus={() => setIsHovered(true)}
        onBlur={() => setIsHovered(false)}
        aria-label="Continuous patient reviews carousel"
      >
        <div
          className="animate-aureva-marquee flex w-max items-stretch"
          style={{ animationPlayState: shouldPause ? 'paused' : 'running' }}
        >
          {/* Track Copy 1 */}
          <div className="flex items-stretch gap-5 pr-5">
            {VERIFIED_REVIEWS.map((review) => (
              <ReviewCard key={`track-a-${review.id}`} review={review} />
            ))}
          </div>

          {/* Track Copy 2 (Seamless Loop Duplicate) */}
          <div className="flex items-stretch gap-5 pr-5" aria-hidden="true">
            {VERIFIED_REVIEWS.map((review) => (
              <ReviewCard key={`track-b-${review.id}`} review={review} />
            ))}
          </div>
        </div>
      </div>

      {/* Grounded Verified Reviewers Strip (All 14 Five-Star Reviewers) */}
      <div className="relative mx-auto mt-6 max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 rounded-2xl border border-[#28166D]/10 bg-white/75 px-5 py-4 text-xs text-[#524380] sm:flex-row sm:items-center sm:justify-between backdrop-blur-sm">
          <p className="leading-relaxed">
            <strong className="font-semibold text-[#28166D]">Additional 5-star Google ratings from:</strong>{' '}
            {FIVE_STAR_RATING_ONLY_NAMES.join(' · ')}
          </p>
          <span className="shrink-0 font-medium text-[#7B2CFF]">Hover any card to pause &amp; read</span>
        </div>
      </div>
    </section>
  );
}
