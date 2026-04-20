import Link from 'next/link';
import { getMapEntities } from '@/lib/data/repository';
import { ArrowRight } from 'lucide-react';

/**
 * Decorative map preview for the homepage. Uses SVG (not Leaflet)
 * for maximum visual polish and zero JS weight. Positions entities
 * using a simplified projection against a 100x100 viewBox.
 */
export function HeroMapPreview() {
  const entities = getMapEntities().slice(0, 18);

  // Project real coordinates to a 100x100 viewBox
  // Our game-world bounds roughly: lat 24.5 - 28.0, lng -81.5 to -80.0
  const LAT_MIN = 24.5, LAT_MAX = 28.0;
  const LNG_MIN = -81.5, LNG_MAX = -80.0;

  const project = (lat: number, lng: number) => ({
    x: ((lng - LNG_MIN) / (LNG_MAX - LNG_MIN)) * 100,
    y: 100 - ((lat - LAT_MIN) / (LAT_MAX - LAT_MIN)) * 100,
  });

  const colorFor = (type: string) => ({
    location: '#ff2e93',
    vehicle: '#22e9ff',
    weapon: '#ffb347',
    character: '#8a2be2',
    activity: '#b8ff3d',
  }[type] ?? '#ff2e93');

  return (
    <div className="relative aspect-square w-full max-w-[560px] ml-auto">
      {/* Outer frame */}
      <div className="absolute inset-0 rounded-2xl glass-strong overflow-hidden neon-border">
        {/* Map grid background */}
        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
          <defs>
            <pattern id="mapgrid" width="5" height="5" patternUnits="userSpaceOnUse">
              <path d="M 5 0 L 0 0 0 5" fill="none" stroke="rgba(255, 46, 147, 0.08)" strokeWidth="0.1" />
            </pattern>
            <radialGradient id="mapglow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(255, 46, 147, 0.15)" />
              <stop offset="100%" stopColor="rgba(12, 7, 20, 0)" />
            </radialGradient>
          </defs>
          <rect width="100" height="100" fill="url(#mapgrid)" />
          <rect width="100" height="100" fill="url(#mapglow)" />

          {/* Stylized landmass */}
          <path
            d="M 15 20 Q 25 10, 45 15 T 75 18 Q 85 25, 82 40 Q 78 55, 70 60 Q 62 70, 55 72 Q 45 78, 35 75 Q 22 70, 18 58 Q 12 42, 15 20 Z"
            fill="rgba(255, 46, 147, 0.06)"
            stroke="rgba(255, 46, 147, 0.25)"
            strokeWidth="0.3"
          />
          <path
            d="M 55 80 Q 62 78, 70 82 Q 72 88, 65 90 Q 58 88, 55 80 Z"
            fill="rgba(255, 46, 147, 0.04)"
            stroke="rgba(255, 46, 147, 0.2)"
            strokeWidth="0.3"
          />

          {/* Markers */}
          {entities.map((e) => {
            const { x, y } = project(e.coordinates.lat, e.coordinates.lng);
            const color = colorFor(e.type);
            return (
              <g key={e.id}>
                <circle cx={x} cy={y} r="1.5" fill={color} opacity="0.3">
                  <animate attributeName="r" values="1.5;2.5;1.5" dur="3s" repeatCount="indefinite" />
                </circle>
                <circle cx={x} cy={y} r="0.8" fill={color} />
              </g>
            );
          })}

          {/* Crosshair */}
          <g opacity="0.3">
            <line x1="50" y1="0" x2="50" y2="100" stroke="rgba(255,255,255,0.1)" strokeWidth="0.1" strokeDasharray="2 2" />
            <line x1="0" y1="50" x2="100" y2="50" stroke="rgba(255,255,255,0.1)" strokeWidth="0.1" strokeDasharray="2 2" />
          </g>
        </svg>

        {/* HUD overlays */}
        <div className="absolute top-4 left-4 right-4 flex items-start justify-between">
          <div className="glass rounded-md px-2.5 py-1.5">
            <div className="text-[9px] uppercase tracking-widest text-white/40">Region</div>
            <div className="font-mono text-xs text-white">LEONIDA</div>
          </div>
          <div className="glass rounded-md px-2.5 py-1.5">
            <div className="text-[9px] uppercase tracking-widest text-white/40">Markers</div>
            <div className="font-mono text-xs text-neon-pink">{entities.length}</div>
          </div>
        </div>

        <div className="absolute bottom-4 left-4 right-4">
          <Link
            href="/map"
            className="group flex items-center justify-between gap-3 glass-strong rounded-lg px-4 py-3 hover:border-neon-pink/40 transition-colors"
          >
            <div>
              <div className="text-[10px] uppercase tracking-widest text-white/40">Open</div>
              <div className="font-display font-bold text-sm">Full Interactive Map</div>
            </div>
            <ArrowRight className="w-5 h-5 text-neon-pink group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>

        {/* Scan line */}
        <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-neon-pink to-transparent animate-scan" />

        {/* Corner markers */}
        {['top-2 left-2 border-l border-t', 'top-2 right-2 border-r border-t', 'bottom-2 left-2 border-l border-b', 'bottom-2 right-2 border-r border-b'].map((c) => (
          <div key={c} className={`absolute w-4 h-4 border-neon-pink/60 ${c}`} />
        ))}
      </div>
    </div>
  );
}
