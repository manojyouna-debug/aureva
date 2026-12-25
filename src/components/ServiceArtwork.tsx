import { ServiceItem } from '../data/clinicData';
import { ClinicImage } from './ClinicImage';

interface ServiceArtworkProps {
  service: ServiceItem;
  theme?: 'light' | 'dark';
}

export function ServiceArtwork({ service, theme = 'light' }: ServiceArtworkProps) {
  if (service.imageSrc) {
    return (
      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#28166D]">
        <ClinicImage
          src={service.imageSrc}
          alt={`${service.title} illustration at Aureva Healthcare`}
          fallbackTitle={service.title}
          className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 ${
            theme === 'dark'
              ? 'bg-gradient-to-t from-[#28166D]/85 via-[#28166D]/15 to-transparent'
              : 'bg-gradient-to-t from-[#28166D]/60 via-transparent to-transparent'
          }`}
        />
        <span className="absolute top-3 left-3 rounded-lg bg-[#28166D]/80 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-[#FF35B8] backdrop-blur-md border border-white/15 tabular-nums">
          {service.number}
        </span>
      </div>
    );
  }

  return (
    <div
      className={`relative aspect-[4/3] w-full overflow-hidden ${
        theme === 'dark'
          ? 'bg-gradient-to-br from-[#23115E] via-[#351477] to-[#4A1C9E]'
          : 'bg-gradient-to-br from-[#2D1878] via-[#3E1C8A] to-[#6B26C9]'
      }`}
    >
      {/* Subtle Ambient Radial Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-10 -right-10 h-40 w-40 rounded-full bg-[#FF35B8]/30 blur-2xl transition-transform duration-500 group-hover:scale-125"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 -left-10 h-36 w-36 rounded-full bg-[#EADFFF]/20 blur-2xl"
      />

      <span className="relative z-10 inline-block m-3 rounded-lg bg-[#28166D]/80 px-2.5 py-1 text-[11px] font-semibold tracking-wider text-[#FF35B8] backdrop-blur-md border border-white/15 tabular-nums">
        {service.number}
      </span>

      <div className="absolute inset-0 flex items-center justify-center p-4">
        <CustomServiceSvg id={service.id} />
      </div>
    </div>
  );
}

function CustomServiceSvg({ id }: { id: string }) {
  switch (id) {
    // Obstetrics 03: Maternal Health Guidance (Nutrition, Sun, Leaves, Care)
    case 'obs-maternal':
      return (
        <svg viewBox="0 0 320 220" className="h-full w-full transition-transform duration-500 group-hover:scale-105" aria-hidden="true">
          <defs>
            <radialGradient id="matSun" cx="50%" cy="45%" r="50%">
              <stop offset="0%" stopColor="#FF9BD8" stopOpacity="0.95" />
              <stop offset="65%" stopColor="#FF35B8" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#7B2CFF" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="matGold" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FFE4F4" />
              <stop offset="100%" stopColor="#FF35B8" />
            </linearGradient>
          </defs>
          <circle cx="160" cy="98" r="78" fill="url(#matSun)" />
          <circle cx="160" cy="98" r="46" fill="none" stroke="#EADFFF" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 6" />
          {/* Botanical nourishing leaves */}
          <path d="M160 175 C135 150, 95 142, 78 108 C108 104, 140 124, 160 162 Z" fill="#EADFFF" fillOpacity="0.85" />
          <path d="M160 175 C185 150, 225 142, 242 108 C212 104, 180 124, 160 162 Z" fill="#FF9BD8" fillOpacity="0.85" />
          {/* Mother wellness silhouette & heart aura */}
          <circle cx="160" cy="68" r="14" fill="#FFF0F8" />
          <path d="M142 94 C142 84, 178 84, 178 94 L184 148 C184 158, 136 158, 136 148 Z" fill="url(#matGold)" />
          {/* Delicate nutrition/hydration droplet accents */}
          <path d="M96 68 C96 68, 86 82, 86 88 A10 10 0 0 0 106 88 C106 82, 96 68, 96 68 Z" fill="#EADFFF" fillOpacity="0.7" />
          <path d="M224 68 C224 68, 214 82, 214 88 A10 10 0 0 0 234 88 C234 82, 224 68, 224 68 Z" fill="#FF35B8" fillOpacity="0.75" />
        </svg>
      );

    // Obstetrics 04: Pregnancy-Related Concerns (Protective Shield + Pulse + Comfort)
    case 'obs-concerns':
      return (
        <svg viewBox="0 0 320 220" className="h-full w-full transition-transform duration-500 group-hover:scale-105" aria-hidden="true">
          <defs>
            <linearGradient id="shieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#EADFFF" stopOpacity="0.28" />
              <stop offset="100%" stopColor="#FF35B8" stopOpacity="0.45" />
            </linearGradient>
          </defs>
          <circle cx="160" cy="110" r="80" fill="#7B2CFF" fillOpacity="0.22" />
          {/* Protective Shield */}
          <path
            d="M160 34 L224 58 V112 C224 152 192 178 160 190 C128 178 96 152 96 112 V58 Z"
            fill="url(#shieldGrad)"
            stroke="#EADFFF"
            strokeOpacity="0.7"
            strokeWidth="2"
          />
          {/* Inner Heart */}
          <path
            d="M160 144 C160 144 126 122 126 98 C126 86 136 78 147 78 C153 78 158 82 160 86 C162 82 167 78 173 78 C184 78 194 86 194 98 C194 122 160 144 160 144 Z"
            fill="#FF35B8"
            fillOpacity="0.88"
          />
          {/* Reassuring Heartbeat Wave */}
          <path
            d="M70 112 H128 L138 92 L152 132 L166 86 L178 118 L188 112 H250"
            fill="none"
            stroke="#FFFFFF"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );

    // Obstetrics 06: Women's Reproductive Health Guidance (Blooming Lotus + Moon Cycle Arcs)
    case 'obs-reproductive':
      return (
        <svg viewBox="0 0 320 220" className="h-full w-full transition-transform duration-500 group-hover:scale-105" aria-hidden="true">
          <circle cx="160" cy="112" r="74" fill="none" stroke="#EADFFF" strokeOpacity="0.3" strokeWidth="1.5" />
          <circle cx="160" cy="112" r="56" fill="none" stroke="#FF35B8" strokeOpacity="0.55" strokeWidth="1.5" strokeDasharray="6 5" />
          {/* Lotus Petals */}
          <path d="M160 54 C180 82 180 120 160 146 C140 120 140 82 160 54 Z" fill="#FFF0F8" fillOpacity="0.95" />
          <path d="M160 146 C126 132 108 102 114 74 C138 82 152 110 160 146 Z" fill="#EADFFF" fillOpacity="0.85" />
          <path d="M160 146 C194 132 212 102 206 74 C182 82 168 110 160 146 Z" fill="#FF9BD8" fillOpacity="0.88" />
          <path d="M160 150 C112 148 86 128 84 102 C112 104 138 122 160 150 Z" fill="#7B2CFF" fillOpacity="0.7" />
          <path d="M160 150 C208 148 234 128 236 102 C208 104 182 122 160 150 Z" fill="#FF35B8" fillOpacity="0.7" />
          {/* Orbiting cycle nodes */}
          <circle cx="160" cy="38" r="5" fill="#FF35B8" />
          <circle cx="224" cy="76" r="4" fill="#EADFFF" />
          <circle cx="96" cy="76" r="4" fill="#EADFFF" />
          <path d="M105 170 Q160 155 215 170" fill="none" stroke="#EADFFF" strokeOpacity="0.6" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    // Gynecology 02: Menstrual Health & Period-Related Concerns (28-day Lunar Cycle Ring)
    case 'gyn-menstrual':
      return (
        <svg viewBox="0 0 320 220" className="h-full w-full transition-transform duration-500 group-hover:scale-105" aria-hidden="true">
          <circle cx="160" cy="110" r="68" fill="none" stroke="#EADFFF" strokeOpacity="0.22" strokeWidth="10" />
          {/* Highlighted cycle phase arc */}
          <path
            d="M160 42 A68 68 0 0 1 226 126"
            fill="none"
            stroke="#FF35B8"
            strokeWidth="10"
            strokeLinecap="round"
          />
          <path
            d="M210 158 A68 68 0 0 1 98 138"
            fill="none"
            stroke="#7B2CFF"
            strokeWidth="10"
            strokeLinecap="round"
          />
          {/* Inner Crescent Moon & Botanical Drop */}
          <circle cx="160" cy="110" r="42" fill="#28166D" fillOpacity="0.75" stroke="#EADFFF" strokeOpacity="0.3" strokeWidth="1.5" />
          <path d="M166 86 A22 22 0 1 0 182 124 A18 18 0 1 1 166 86 Z" fill="#FFF0F8" />
          <path d="M142 104 C142 104 134 116 134 121 A8 8 0 0 0 150 121 C150 116 142 104 142 104 Z" fill="#FF35B8" />
          {/* Cycle day marker dots */}
          <circle cx="160" cy="42" r="4.5" fill="#FFFFFF" />
          <circle cx="226" cy="126" r="4.5" fill="#FF9BD8" />
          <circle cx="98" cy="138" r="4.5" fill="#EADFFF" />
        </svg>
      );

    // Gynecology 04: Hormonal Health Concerns (Equilibrium Scale + Butterfly/Endocrine Symmetry)
    case 'gyn-hormonal':
      return (
        <svg viewBox="0 0 320 220" className="h-full w-full transition-transform duration-500 group-hover:scale-105" aria-hidden="true">
          {/* Flowing Endocrine Wave */}
          <path d="M40 125 Q100 75 160 115 T280 95" fill="none" stroke="#FF35B8" strokeOpacity="0.55" strokeWidth="3" />
          <path d="M40 140 Q100 175 160 125 T280 145" fill="none" stroke="#EADFFF" strokeOpacity="0.4" strokeWidth="2" />
          {/* Butterfly / Thyroid Symmetry Emblem */}
          <path d="M160 112 C136 74 92 68 90 100 C88 122 126 132 160 118 Z" fill="#EADFFF" fillOpacity="0.88" />
          <path d="M160 112 C184 74 228 68 230 100 C232 122 194 132 160 118 Z" fill="#FF9BD8" fillOpacity="0.9" />
          <path d="M160 118 C134 128 110 152 124 166 C140 174 156 150 160 124 Z" fill="#7B2CFF" fillOpacity="0.85" />
          <path d="M160 118 C186 128 210 152 196 166 C180 174 164 150 160 124 Z" fill="#FF35B8" fillOpacity="0.85" />
          <line x1="160" y1="68" x2="160" y2="166" stroke="#FFFFFF" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="160" cy="64" r="5" fill="#FF35B8" />
        </svg>
      );

    // Gynecology 05: Contraception & Family Planning Counselling (Protective Arch + Choice Pathways)
    case 'gyn-contraception':
      return (
        <svg viewBox="0 0 320 220" className="h-full w-full transition-transform duration-500 group-hover:scale-105" aria-hidden="true">
          {/* Protective Umbrella / Canopy */}
          <path
            d="M72 114 C72 64 112 42 160 42 C208 42 248 64 248 114 C224 104 202 104 184 114 C168 104 152 104 136 114 C118 104 96 104 72 114 Z"
            fill="#FF35B8"
            fillOpacity="0.82"
            stroke="#FFF0F8"
            strokeWidth="1.5"
          />
          <path d="M160 110 V172 C160 184 146 186 142 178" fill="none" stroke="#EADFFF" strokeWidth="3" strokeLinecap="round" />
          {/* Two supportive figures / balanced spheres under canopy */}
          <circle cx="122" cy="144" r="14" fill="#EADFFF" fillOpacity="0.9" />
          <circle cx="198" cy="144" r="14" fill="#FF9BD8" fillOpacity="0.9" />
          <path d="M100 182 C100 166 144 166 144 182" fill="#EADFFF" fillOpacity="0.7" />
          <path d="M176 182 C176 166 220 166 220 182" fill="#FF9BD8" fillOpacity="0.7" />
          <circle cx="160" cy="36" r="4" fill="#FFFFFF" />
        </svg>
      );

    // Gynecology 06: Reproductive Health Counselling (Supportive Hands Cradling Radiant Bloom)
    case 'gyn-reproductive':
      return (
        <svg viewBox="0 0 320 220" className="h-full w-full transition-transform duration-500 group-hover:scale-105" aria-hidden="true">
          <circle cx="160" cy="96" r="56" fill="#FF35B8" fillOpacity="0.2" />
          <circle cx="160" cy="96" r="38" fill="none" stroke="#EADFFF" strokeOpacity="0.45" strokeWidth="1.5" />
          {/* Radiant Lotus Bud */}
          <path d="M160 54 C174 78 174 108 160 124 C146 108 146 78 160 54 Z" fill="#FFF0F8" />
          <path d="M160 124 C136 112 124 90 130 70 C148 78 156 100 160 124 Z" fill="#FF9BD8" />
          <path d="M160 124 C184 112 196 90 190 70 C172 78 164 100 160 124 Z" fill="#EADFFF" />
          {/* Cradling Hands */}
          <path
            d="M84 134 C102 134 122 152 156 158 C134 176 96 172 76 148 Z"
            fill="#EADFFF"
            fillOpacity="0.88"
          />
          <path
            d="M236 134 C218 134 198 152 164 158 C186 176 224 172 244 148 Z"
            fill="#FF9BD8"
            fillOpacity="0.88"
          />
        </svg>
      );

    // Gynecology 07: Menopause-Related Consultations (Serene Horizon + Orchid Bloom + Cooling Waves)
    case 'gyn-menopause':
    default:
      return (
        <svg viewBox="0 0 320 220" className="h-full w-full transition-transform duration-500 group-hover:scale-105" aria-hidden="true">
          {/* Calm Horizon Glow */}
          <path d="M84 136 A76 76 0 0 1 236 136 Z" fill="#FF35B8" fillOpacity="0.32" />
          <path d="M108 136 A52 52 0 0 1 212 136 Z" fill="#EADFFF" fillOpacity="0.35" />
          {/* Graceful Orchid Bloom */}
          <ellipse cx="160" cy="82" rx="18" ry="28" fill="#FFF0F8" fillOpacity="0.95" />
          <ellipse cx="130" cy="100" rx="24" ry="14" transform="rotate(-24 130 100)" fill="#EADFFF" fillOpacity="0.9" />
          <ellipse cx="190" cy="100" rx="24" ry="14" transform="rotate(24 190 100)" fill="#FF9BD8" fillOpacity="0.9" />
          <circle cx="160" cy="104" r="10" fill="#FF35B8" />
          {/* Cooling Horizon Waves */}
          <path d="M64 152 Q112 142 160 152 T256 152" fill="none" stroke="#EADFFF" strokeWidth="2.5" strokeLinecap="round" />
          <path d="M82 170 Q122 160 160 170 T238 170" fill="none" stroke="#FF9BD8" strokeOpacity="0.75" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
  }
}
