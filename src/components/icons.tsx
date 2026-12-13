export function UcCoin({
  className = "",
  style,
}: {
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <svg viewBox="0 0 64 64" className={className} style={style} aria-hidden="true">
      <defs>
        <linearGradient id="uc-g1" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#fff3b0" />
          <stop offset=".45" stopColor="#f6c443" />
          <stop offset="1" stopColor="#b9770e" />
        </linearGradient>
        <linearGradient id="uc-g2" x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor="#c98a12" />
          <stop offset="1" stopColor="#ffe17a" />
        </linearGradient>
      </defs>
      <circle cx="32" cy="32" r="30" fill="url(#uc-g1)" />
      <circle cx="32" cy="32" r="23" fill="url(#uc-g2)" stroke="#fff6c9" strokeOpacity=".6" strokeWidth="1.5" />
      <text
        x="32"
        y="39.5"
        textAnchor="middle"
        fontSize="20"
        fontWeight="900"
        fontFamily="system-ui, sans-serif"
        fill="#6b4100"
      >
        UC
      </text>
    </svg>
  );
}

export function TelegramIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M21.94 4.6 18.9 19.04c-.23 1.02-.83 1.27-1.68.79l-4.64-3.42-2.24 2.16c-.25.25-.46.46-.94.46l.33-4.73 8.62-7.79c.37-.33-.08-.52-.58-.19L7.12 13.03l-4.58-1.43c-1-.31-1.01-1 .21-1.48l17.9-6.9c.83-.3 1.56.2 1.29 1.38Z" />
    </svg>
  );
}
