type BrandMarkProps = {
  size?: "sm" | "md" | "lg";
  showWordmark?: boolean;
  dark?: boolean;
};

const sizeClasses = {
  sm: "h-9 w-9",
  md: "h-11 w-11",
  lg: "h-16 w-16"
};

export function BrandMark({ size = "md", showWordmark = false, dark = false }: BrandMarkProps) {
  return (
    <div className="inline-flex items-center gap-3">
      <div className={`${sizeClasses[size]} brand-mark relative shrink-0 overflow-hidden rounded-2xl shadow-soft`}>
        <svg viewBox="0 0 64 64" role="img" aria-label="MiTienda GT" className="h-full w-full">
          <defs>
            <linearGradient id="brandGradient" x1="10" x2="54" y1="8" y2="58" gradientUnits="userSpaceOnUse">
              <stop stopColor="#2563eb" />
              <stop offset="1" stopColor="#16a34a" />
            </linearGradient>
          </defs>
          <rect width="64" height="64" rx="18" fill="url(#brandGradient)" />
          <path d="M16 28.5L22.5 20h19L48 28.5v4.5c0 2.2-1.8 4-4 4-1.7 0-3.1-1-3.7-2.4A4.04 4.04 0 0 1 36.6 37c-1.9 0-3.5-1.3-3.9-3.1A4 4 0 0 1 28.8 37c-1.7 0-3.2-1.1-3.8-2.6A4.03 4.03 0 0 1 21.2 37c-2.9 0-5.2-2.3-5.2-5.2v-3.3Z" fill="white" opacity=".96" />
          <path d="M20 37.5h24v12H20v-12Z" fill="white" opacity=".9" />
          <path d="M27 49.5V40h10v9.5" fill="#dbeafe" />
          <path d="M44 17.5c4 0 7.2 3.2 7.2 7.2 0 5.1-7.2 12.1-7.2 12.1s-7.2-7-7.2-12.1c0-4 3.2-7.2 7.2-7.2Z" fill="#0f172a" opacity=".88" />
          <circle cx="44" cy="24.7" r="2.5" fill="white" />
          <rect x="23" y="45" width="3" height="6" rx="1.5" fill="#2563eb" />
          <rect x="30.5" y="42" width="3" height="9" rx="1.5" fill="#16a34a" />
          <rect x="38" y="46.5" width="3" height="4.5" rx="1.5" fill="#2563eb" />
        </svg>
      </div>
      {showWordmark && (
        <div>
          <p className={`text-lg font-semibold tracking-tight ${dark ? "text-white" : "text-slate-950"}`}>MiTienda GT</p>
          <p className={`text-xs font-semibold uppercase tracking-[0.16em] ${dark ? "text-blue-100" : "text-primary"}`}>
            Comercio inteligente local
          </p>
        </div>
      )}
    </div>
  );
}
