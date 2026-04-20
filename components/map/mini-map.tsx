'use client';

import { MapContainer, TileLayer, Marker } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

const icon = L.divIcon({
  className: '!bg-transparent !border-0',
  html: `
    <div style="position:relative;width:32px;height:32px;">
      <div style="position:absolute;inset:0;background:#ff2e93;opacity:0.25;border-radius:9999px;animation:pulse 2s infinite;"></div>
      <div style="position:absolute;inset:6px;background:#ff2e93;border:2px solid white;border-radius:9999px;box-shadow:0 0 12px #ff2e93;"></div>
    </div>
  `,
  iconSize: [32, 32],
  iconAnchor: [16, 16],
});

export function MiniMap({ lat, lng, name }: { lat: number; lng: number; name: string }) {
  return (
    <div className="h-[360px] w-full relative">
      <MapContainer
        center={[lat, lng]}
        zoom={12}
        scrollWheelZoom={false}
        className="h-full w-full"
        attributionControl={false}
      >
        <TileLayer url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png" />
        <Marker position={[lat, lng]} icon={icon} />
      </MapContainer>

      <div className="absolute top-3 left-3 glass rounded-md px-3 py-1.5 font-mono text-xs z-[400]">
        <span className="text-white/40">PIN:</span>{' '}
        <span className="text-neon-pink">{lat.toFixed(4)}, {lng.toFixed(4)}</span>
      </div>
    </div>
  );
}
