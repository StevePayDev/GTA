import dynamicimport from 'next/dynamic'
import { getMapEntities } from '@/lib/data/repository';
import type { Metadata } from 'next';

export const dynamic = 'force-dynamic'
export const metadata: Metadata = {
  title: 'Interactive Map — Every Location in GTA VI',
  description: 'Explore every location, mission, and point of interest in Grand Theft Auto VI on our fully interactive map of Leonida.',
};

// Leaflet needs `window` — load entirely client-side
const MapExperience = dynamicimport(
  () => import('@/components/map/map-experience').then((m) => m.MapExperience),
  {
    ssr: false,
    loading: () => <MapLoader />,
  },
);

export default function MapPage() {
  const entities = getMapEntities();
  return (
    <div className="h-[calc(100vh-4rem)] w-full relative">
      <MapExperience entities={entities} />
    </div>
  );
}

function MapLoader() {
  return (
    <div className="h-full w-full flex items-center justify-center bg-ink-950">
      <div className="flex flex-col items-center gap-4">
        <div className="relative">
          <div className="w-12 h-12 rounded-full border-2 border-neon-pink/20 border-t-neon-pink animate-spin" />
          <div className="absolute inset-0 w-12 h-12 rounded-full border-2 border-neon-cyan/10 border-b-neon-cyan animate-spin" style={{ animationDuration: '1.5s' }} />
        </div>
        <div className="font-mono text-xs uppercase tracking-widest text-white/40">Loading Leonida…</div>
      </div>
    </div>
  );
}
