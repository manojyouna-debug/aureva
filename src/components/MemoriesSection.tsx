import { useEffect, useState } from 'react';
import {
  Heart,
  X,
  ChevronLeft,
  ChevronRight,
  Expand,
  LayoutGrid,
  Film,
  ExternalLink,
  Pause,
  Play,
} from 'lucide-react';
import { CLINIC_INFO, MemoryItem, PATIENT_MEMORIES } from '../data/clinicData';

interface MemoryPhotoProps {
  memory: MemoryItem;
  className?: string;
}

/**
 * Tries the crisp high-res Google Photos variant first, falls back to the exact
 * user-provided URL if needed, and finally renders a styled fallback card if
 * external access is blocked or a signed token expires.
 */
function MemoryPhoto({ memory, className = '' }: MemoryPhotoProps) {
  const [stage, setStage] = useState<'high' | 'original' | 'fallback'>('high');

  useEffect(() => {
    setStage('high');
  }, [memory.id]);

  if (stage === 'fallback') {
    return (
      <div
        role="img"
        aria-label={memory.alt}
        className={`flex flex-col items-center justify-center p-5 text-center bg-gradient-to-br from-[#28166D] via-[#351477] to-[#7B2CFF]/85 text-white ${className}`}
      >
        <div className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 border border-[#FF35B8]/40">
          <Heart className="h-5 w-5 text-[#FF35B8]" aria-hidden="true" />
        </div>
        <p className="font-display-heading text-sm font-semibold text-white">{memory.caption}</p>
        <p className="mt-1 text-[11px] text-[#EADFFF]/75">Dr. Akanksha Bansal · Aureva Healthcare</p>
      </div>
    );
  }

  return (
    <img
      src={stage === 'high' ? memory.highResUrl : memory.originalUrl}
      alt={memory.alt}
      loading="lazy"
      referrerPolicy="no-referrer"
      onError={() => setStage((prev) => (prev === 'high' ? 'original' : 'fallback'))}
      className={className}
    />
  );
}

function getAspectClass(orientation: MemoryItem['orientation'], featured?: boolean): string {
  if (featured) return 'aspect-[4/3] lg:aspect-auto lg:h-full lg:min-h-[420px]';
  if (orientation === 'tall') return 'aspect-[3/4]';
  if (orientation === 'portrait') return 'aspect-[4/5]';
  return 'aspect-[4/3]';
}

export function MemoriesSection() {
  const [viewMode, setViewMode] = useState<'collage' | 'reel'>('collage');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [reelPaused, setReelPaused] = useState(false);
  const [reelHovered, setReelHovered] = useState(false);

  const total = PATIENT_MEMORIES.length;
  const featured = PATIENT_MEMORIES[0];
  const rest = PATIENT_MEMORIES.slice(1);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);

  const showPrev = () => {
    setLightboxIndex((prev) => (prev === null ? null : (prev - 1 + total) % total));
  };

  const showNext = () => {
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % total));
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showPrev();
      if (e.key === 'ArrowRight') showNext();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex]);

  const activeMemory = lightboxIndex !== null ? PATIENT_MEMORIES[lightboxIndex] : null;
  const pauseReel = reelPaused || reelHovered;

  return (
    <section
      id="memories"
      className="relative overflow-hidden bg-gradient-to-b from-[#EADFFF]/45 via-[#FFF0F8] to-white py-16 sm:py-20 lg:py-24 text-[#1D1242]"
    >
      {/* Soft Ambient Aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#FF35B8]/12 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 -left-24 h-80 w-80 rounded-full bg-[#7B2CFF]/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        {/* Section Header + Mode Switcher */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-semibold tracking-wide text-[#7B2CFF]">
              <Heart className="h-3.5 w-3.5 fill-[#FF35B8] text-[#FF35B8]" aria-hidden="true" />
              <span>Heartfelt Moments</span>
              <span aria-hidden="true">·</span>
              <span>With Dr. Akanksha Bansal</span>
            </p>
            <h2
              className="mt-2 font-display-heading font-semibold tracking-tight text-[#28166D]"
              style={{ fontSize: 'clamp(1.85rem, 3vw, 2.75rem)' }}
            >
              Warm Memories &amp; Cherished Patient Bonds.
            </h2>
            <p className="mt-3 text-[15px] sm:text-base leading-relaxed text-[#524380]">
              Every consultation carries a human story. From joyful smiles to heartfelt thank-you moments, explore real
              memories shared between Dr. Akanksha Bansal and the families who place their trust in Aureva Healthcare.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Interactive View Switcher */}
            <div
              role="group"
              aria-label="Gallery view mode"
              className="inline-flex items-center gap-1 rounded-xl border border-[#28166D]/12 bg-white/90 p-1 shadow-sm"
            >
              <button
                type="button"
                onClick={() => setViewMode('collage')}
                aria-pressed={viewMode === 'collage'}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'collage'
                    ? 'bg-[#28166D] text-white shadow-sm'
                    : 'text-[#524380] hover:bg-[#EADFFF]/50 hover:text-[#28166D]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Collage</span>
              </button>
              <button
                type="button"
                onClick={() => setViewMode('reel')}
                aria-pressed={viewMode === 'reel'}
                className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  viewMode === 'reel'
                    ? 'bg-[#28166D] text-white shadow-sm'
                    : 'text-[#524380] hover:bg-[#EADFFF]/50 hover:text-[#28166D]'
                }`}
              >
                <Film className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Memory Reel</span>
              </button>
            </div>

            {viewMode === 'reel' && (
              <button
                type="button"
                onClick={() => setReelPaused((prev) => !prev)}
                aria-pressed={reelPaused}
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#28166D]/15 bg-white px-3 py-1.5 text-xs font-semibold text-[#28166D] hover:border-[#FF35B8] hover:text-[#FF35B8] transition-colors cursor-pointer"
              >
                {reelPaused ? (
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
            )}

            <a
              href={CLINIC_INFO.googleMapsPlaceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-xl border border-[#28166D]/18 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#28166D] hover:border-[#FF35B8] hover:text-[#FF35B8] transition-colors whitespace-nowrap shrink-0"
            >
              <span>More on Google</span>
              <ExternalLink className="h-3.5 w-3.5 text-[#FF35B8]" aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* Mode 1: Featured Spotlight + Editorial Masonry Collage */}
        {viewMode === 'collage' && (
          <div className="mt-10 space-y-6">
            {/* Top Featured Spotlight Row */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 items-stretch">
              <button
                type="button"
                onClick={() => openLightbox(0)}
                aria-label={`Open photo: ${featured.caption}`}
                className="group relative overflow-hidden rounded-3xl border border-[#28166D]/12 bg-white p-2 shadow-[0_18px_46px_-22px_rgba(40,22,109,0.28)] transition-all duration-300 hover:border-[#FF35B8]/60 hover:shadow-[0_24px_54px_-18px_rgba(123,44,255,0.3)] lg:col-span-7 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7B2CFF]"
              >
                <div className="relative overflow-hidden rounded-2xl h-full">
                  <MemoryPhoto
                    memory={featured}
                    className={`${getAspectClass(featured.orientation, true)} w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]`}
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#28166D]/80 via-[#28166D]/15 to-transparent"
                  />
                  <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 sm:p-6">
                    <div>
                      <p className="text-xs font-medium text-[#FF9BD8]">
                        {featured.tag} <span aria-hidden="true">·</span> Aureva Healthcare, Mohali
                      </p>
                      <p className="mt-1 font-display-heading text-lg sm:text-xl font-semibold text-white">
                        {featured.caption}
                      </p>
                    </div>
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur-md border border-white/25 transition-colors group-hover:bg-[#FF35B8]">
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>
                </div>
              </button>

              {/* Companion Portrait Duo + Editorial Quote */}
              <div className="lg:col-span-5 flex flex-col gap-5 justify-between">
                <div className="grid grid-cols-2 gap-4 flex-1">
                  {rest.slice(0, 2).map((item, idx) => {
                    const memoryIdx = idx + 1;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => openLightbox(memoryIdx)}
                        aria-label={`Open photo: ${item.caption}`}
                        className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#28166D]/12 bg-white p-2 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#FF35B8]/60 hover:shadow-lg hover:shadow-[#7B2CFF]/15 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7B2CFF]"
                      >
                        <div className="relative overflow-hidden rounded-xl flex-1 w-full bg-[#28166D]">
                          <MemoryPhoto
                            memory={item}
                            className="h-full min-h-[190px] w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                          />
                          <div
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#28166D]/70 via-transparent to-transparent opacity-85"
                          />
                          <span className="absolute bottom-2.5 left-2.5 right-2.5 text-xs font-medium text-white line-clamp-2">
                            {item.caption}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Warm Keepsake Story Card */}
                <div className="rounded-2xl border border-[#7B2CFF]/18 bg-gradient-to-br from-[#28166D] via-[#351477] to-[#23105E] p-6 text-white shadow-lg shadow-[#28166D]/15">
                  <p className="font-display-heading text-lg sm:text-xl leading-snug text-white">
                    &ldquo;Beyond every consultation is a relationship built on listening, kindness, and lifelong
                    trust.&rdquo;
                  </p>
                  <p className="mt-3 text-xs font-medium text-[#EADFFF]/80 tabular-nums">
                    {total} shared clinic memories <span aria-hidden="true">·</span> Click any photo to view full size
                  </p>
                </div>
              </div>
            </div>

            {/* Responsive Editorial Masonry Grid (Remaining 11 Unique Memories) */}
            <div className="columns-2 gap-4 sm:columns-3 lg:columns-4 sm:gap-5 space-y-4 sm:space-y-5">
              {rest.slice(2).map((memory, idx) => {
                const memoryIdx = idx + 3;
                const slightRotate = idx % 3 === 0 ? 'hover:-rotate-1' : idx % 3 === 1 ? 'hover:rotate-1' : '';
                return (
                  <button
                    key={memory.id}
                    type="button"
                    onClick={() => openLightbox(memoryIdx)}
                    aria-label={`Open photo: ${memory.caption}`}
                    className={`group relative break-inside-avoid block w-full overflow-hidden rounded-2xl border border-[#28166D]/12 bg-white p-2 pb-3 shadow-[0_10px_28px_-18px_rgba(40,22,109,0.26)] transition-all duration-300 hover:-translate-y-1 hover:border-[#FF35B8]/60 hover:shadow-[0_18px_40px_-16px_rgba(123,44,255,0.28)] ${slightRotate} text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7B2CFF]`}
                  >
                    <div className="relative overflow-hidden rounded-xl bg-[#28166D]">
                      <MemoryPhoto
                        memory={memory}
                        className={`${getAspectClass(memory.orientation)} w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105`}
                      />
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-2.5 right-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#28166D]/70 text-white opacity-0 backdrop-blur-md transition-opacity duration-200 group-hover:opacity-100"
                      >
                        <Expand className="h-3.5 w-3.5" />
                      </span>
                    </div>

                    <div className="mt-2.5 px-1">
                      <p className="text-[11px] font-semibold text-[#7B2CFF]">
                        {memory.tag}
                      </p>
                      <p className="mt-0.5 text-xs sm:text-[13px] font-medium leading-snug text-[#28166D]">
                        {memory.caption}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Mode 2: Smooth Continuous Looping Memory Reel */}
      {viewMode === 'reel' && (
        <div
          className="marquee-edge-fade mt-10 w-full overflow-hidden py-4"
          onMouseEnter={() => setReelHovered(true)}
          onMouseLeave={() => setReelHovered(false)}
          onFocus={() => setReelHovered(true)}
          onBlur={() => setReelHovered(false)}
        >
          <div
            className="animate-aureva-marquee-slow flex w-max items-center"
            style={{ animationPlayState: pauseReel ? 'paused' : 'running' }}
          >
            {[0, 1].map((copy) => (
              <div
                key={copy}
                aria-hidden={copy === 1 ? true : undefined}
                className="flex items-center gap-5 pr-5"
              >
                {PATIENT_MEMORIES.map((memory, idx) => (
                  <button
                    key={`reel-${copy}-${memory.id}`}
                    type="button"
                    tabIndex={copy === 1 ? -1 : undefined}
                    onClick={() => openLightbox(idx)}
                    aria-label={`Open photo: ${memory.caption}`}
                    className={`group relative w-[240px] sm:w-[270px] shrink-0 overflow-hidden rounded-2xl border border-[#28166D]/12 bg-white p-2.5 pb-4 shadow-[0_14px_34px_-18px_rgba(40,22,109,0.28)] transition-all duration-300 hover:-translate-y-1.5 hover:border-[#FF35B8]/65 hover:shadow-[0_22px_46px_-16px_rgba(123,44,255,0.3)] text-left cursor-pointer ${
                      idx % 2 === 0 ? '-rotate-1 hover:rotate-0' : 'rotate-1 hover:rotate-0'
                    }`}
                  >
                    <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-[#28166D]">
                      <MemoryPhoto
                        memory={memory}
                        className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                      />
                    </div>
                    <div className="mt-3 px-1">
                      <p className="text-[11px] font-semibold text-[#7B2CFF]">{memory.tag}</p>
                      <p className="mt-0.5 text-xs font-medium text-[#28166D] line-clamp-1">{memory.caption}</p>
                    </div>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Full-Screen Interactive Lightbox */}
      {activeMemory && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Patient memory ${lightboxIndex + 1} of ${total}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#140836]/92 p-4 sm:p-6 backdrop-blur-md"
          onClick={closeLightbox}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-[#EADFFF]/20 bg-[#23115E] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Top Bar */}
            <div className="flex items-center justify-between gap-4 border-b border-white/12 px-5 py-3.5 text-white">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-[#FF9BD8] tabular-nums">
                  {lightboxIndex + 1} / {total} <span aria-hidden="true">·</span> {activeMemory.tag}
                </p>
                <p className="truncate text-sm font-medium text-white">{activeMemory.caption}</p>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close photo viewer"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10 text-white hover:bg-[#FF35B8] hover:border-[#FF35B8] transition-colors cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Image Stage */}
            <div className="relative flex flex-1 items-center justify-center bg-[#170B3D] p-3 sm:p-6 min-h-[280px] max-h-[72vh]">
              <MemoryPhoto
                memory={activeMemory}
                className="max-h-[64vh] w-auto max-w-full rounded-xl object-contain shadow-2xl"
              />

              <button
                type="button"
                onClick={showPrev}
                aria-label="Previous memory photo"
                className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#28166D]/80 text-white backdrop-blur-md hover:bg-[#FF35B8] hover:border-[#FF35B8] transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>

              <button
                type="button"
                onClick={showNext}
                aria-label="Next memory photo"
                className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-[#28166D]/80 text-white backdrop-blur-md hover:bg-[#FF35B8] hover:border-[#FF35B8] transition-colors cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            {/* Bottom Note */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/12 px-5 py-3 text-xs text-[#EADFFF]/80">
              <span>{activeMemory.alt}</span>
              <a
                href={activeMemory.originalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#FF9BD8] hover:text-white transition-colors whitespace-nowrap"
              >
                <span>Open original</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
