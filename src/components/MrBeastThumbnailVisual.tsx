interface MrBeastThumbnailVisualProps {
  rawMode?: boolean;
  compact?: boolean;
}

export function MrBeastThumbnailVisual({
  rawMode = false,
  compact = false,
}: MrBeastThumbnailVisualProps) {
  return (
    <div
      className="relative h-full w-full overflow-hidden select-none bg-[#0d0a08]"
      style={{
        filter: rawMode ? 'saturate(0.32) contrast(0.8) brightness(1.05)' : 'saturate(1.18) contrast(1.08)',
      }}
    >
      {/* Dramatic MrBeast-style Sunburst Gold & Crimson Backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_72%_45%,rgba(250,204,21,0.55)_0%,rgba(234,88,12,0.35)_38%,rgba(185,28,28,0.45)_68%,#090807_100%)]"
      />

      {/* Radial Light Rays */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-35 bg-[repeating-conic-gradient(from_0deg_at_70%_50%,rgba(253,224,71,0.28)_0deg_12deg,transparent_12deg_24deg)]"
      />

      {/* Creator Subject Cutout Plate */}
      <img
        src="/src/assets/images/work_thumbnail_design_1797259505565.jpg"
        alt="MrBeast style high-CTR YouTube challenge thumbnail composite"
        referrerPolicy="no-referrer"
        className="absolute inset-y-0 left-0 h-full w-[72%] object-cover object-top mix-blend-lighten opacity-95"
      />

      {/* Rim Glow Separation */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/75 via-transparent to-black/60"
      />

      {/* Golden Challenge Vault Graphic on Right */}
      <div
        className={`absolute right-4 sm:right-6 top-1/2 -translate-y-1/2 flex flex-col items-end text-right ${
          compact ? 'gap-1.5' : 'gap-2.5'
        }`}
      >
        {/* Glowing Prize Stack SVG */}
        <svg
          viewBox="0 0 120 74"
          className={`${compact ? 'w-20 h-12' : 'w-28 h-16 sm:w-36 sm:h-20'} drop-shadow-[0_8px_18px_rgba(250,204,21,0.55)]`}
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="goldBar" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="50%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
          </defs>
          <rect x="10" y="38" width="44" height="24" rx="4" fill="url(#goldBar)" stroke="#FFFBEB" strokeWidth="1.5" />
          <rect x="60" y="38" width="44" height="24" rx="4" fill="url(#goldBar)" stroke="#FFFBEB" strokeWidth="1.5" />
          <rect x="35" y="16" width="46" height="24" rx="4" fill="url(#goldBar)" stroke="#FFFBEB" strokeWidth="1.5" />
          <text x="58" y="32" textAnchor="middle" fill="#451A03" fontSize="12" fontWeight="900" fontFamily="Outfit, sans-serif">
            $100K
          </text>
        </svg>

        {/* Bold High-CTR Viral Hook Typography */}
        <div className="flex flex-col items-end">
          <span
            className={`font-display font-extrabold tracking-tight uppercase leading-none text-amber-300 drop-shadow-[0_4px_0_rgba(0,0,0,0.95)] ${
              compact ? 'text-xl sm:text-2xl' : 'text-3xl sm:text-5xl'
            }`}
          >
            $100,000
          </span>
          <span
            className={`mt-1 font-display font-extrabold tracking-tight uppercase leading-none text-white drop-shadow-[0_4px_0_rgba(185,28,28,0.95)] ${
              compact ? 'text-lg sm:text-xl' : 'text-2xl sm:text-4xl'
            }`}
          >
            LAST TO LEAVE
          </span>
        </div>

        {/* Iconic Red Directional Arrow */}
        <svg
          viewBox="0 0 80 34"
          className={`${compact ? 'w-14 h-6' : 'w-20 h-8'} -rotate-6 drop-shadow-[0_4px_10px_rgba(220,38,38,0.8)]`}
          aria-hidden="true"
        >
          <path
            d="M4 17 H52 L42 6 L74 17 L42 28 L52 17"
            fill="#EF4444"
            stroke="#FFFFFF"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}
