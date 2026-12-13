// Glowing sparks drifting up through the hero, like embers over Miramar.
// Fixed positions (no randomness) so the server and browser render the same.
const EMBERS = [
  { left: 4, size: 4, delay: 0, duration: 7, drift: 40 },
  { left: 11, size: 3, delay: 2.4, duration: 9, drift: -20 },
  { left: 18, size: 5, delay: 4.1, duration: 8, drift: 30 },
  { left: 26, size: 3, delay: 1.2, duration: 10, drift: 50 },
  { left: 33, size: 4, delay: 5.5, duration: 7.5, drift: -35 },
  { left: 41, size: 2, delay: 3.3, duration: 9.5, drift: 25 },
  { left: 48, size: 5, delay: 0.8, duration: 8.5, drift: -15 },
  { left: 55, size: 3, delay: 6.2, duration: 7, drift: 45 },
  { left: 62, size: 4, delay: 2.9, duration: 10.5, drift: -40 },
  { left: 69, size: 2, delay: 4.7, duration: 8, drift: 20 },
  { left: 76, size: 5, delay: 1.7, duration: 9, drift: -25 },
  { left: 83, size: 3, delay: 3.8, duration: 7.8, drift: 35 },
  { left: 90, size: 4, delay: 0.4, duration: 9.8, drift: -30 },
  { left: 96, size: 3, delay: 5.1, duration: 8.6, drift: 15 },
];

export default function Embers() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {EMBERS.map((e, i) => (
        <span
          key={i}
          className="ember"
          style={
            {
              left: `${e.left}%`,
              width: e.size,
              height: e.size,
              animationDelay: `${e.delay}s`,
              animationDuration: `${e.duration}s`,
              "--drift": `${e.drift}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
