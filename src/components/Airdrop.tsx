// A supply crate that parachutes onto the selected pack, then lands with a
// little smoke. Original drawing.
export default function Airdrop({ className = "" }: { className?: string }) {
  return (
    <div className={`airdrop pointer-events-none ${className}`} aria-hidden="true">
      <svg viewBox="0 0 60 84" className="h-full w-full overflow-visible drop-shadow-[0_6px_10px_rgba(0,0,0,.5)]">
        {/* parachute */}
        <g className="airdrop-chute">
          <path d="M4 26 C4 8 56 8 56 26 Z" fill="#f97316" />
          <path d="M17 26 C17 12 30 8 30 8 C30 8 43 12 43 26 Z" fill="#fff7ed" />
          <path d="M4 26 Q10 22 17 26 Q23.5 22 30 26 Q36.5 22 43 26 Q49.5 22 56 26" fill="none" stroke="#c2410c" strokeWidth="1.2" />
          <path d="M5 26 L14 50 M17 26 L24 50 M43 26 L36 50 M55 26 L46 50" stroke="#fde68a" strokeOpacity=".8" strokeWidth=".9" />
        </g>
        {/* smoke after landing */}
        <circle className="airdrop-smoke" cx="48" cy="56" r="6" fill="#ef4444" fillOpacity=".55" />
        {/* crate */}
        <g>
          <rect x="9" y="50" width="42" height="32" rx="4" fill="#4d5b2c" />
          <rect x="9" y="50" width="42" height="8" rx="3" fill="#62743a" />
          <path d="M13 62h34M13 70h34" stroke="#3b4721" strokeWidth="1.5" />
          <rect x="27" y="50" width="6" height="32" fill="#facc15" />
          <rect x="9" y="63" width="42" height="5" fill="#facc15" />
          <rect x="9" y="50" width="42" height="32" rx="4" fill="none" stroke="#2f3a18" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}
