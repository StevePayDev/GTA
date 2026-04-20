'use client';

import { useEffect, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, useMap } from 'react-leaflet';
import MarkerClusterGroup from 'react-leaflet-cluster';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

import type { MapEntity, EntityType, Region } from '@/lib/types';
import { useMapStore } from '@/lib/hooks/use-map-store';
import { MapSidebar } from './map-sidebar';
import { MapDetailPanel } from './map-detail-panel';

const TYPE_COLORS: Record<EntityType, string> = {
  location: '#ff2e93',
  vehicle: '#22e9ff',
  weapon: '#ffb347',
  character: '#8a2be2',
  activity: '#b8ff3d',
};

function createMarkerIcon(type: EntityType, active: boolean) {
  const color = TYPE_COLORS[type];
  const size = active ? 36 : 28;
  return L.divIcon({
    className: '!bg-transparent !border-0',
    html: `
      <div style="position: relative; width: ${size}px; height: ${size}px;">
        <div style="
          position: absolute; inset: 0;
          background: ${color};
          opacity: 0.25;
          border-radius: 9999px;
          animation: pulse 2.4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        "></div>
        <div style="
          position: absolute; inset: ${size * 0.18}px;
          background: ${color};
          border: 2px solid rgba(255,255,255,0.9);
          border-radius: 9999px;
          box-shadow: 0 0 12px ${color}, 0 0 24px ${color}80;
        "></div>
      </div>
    `,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
}

function createClusterIcon(count: number) {
  const size = count > 20 ? 52 : count > 10 ? 44 : 36;
  return L.divIcon({
    className: 'marker-cluster-custom',
    html: `<div style="width:${size}px;height:${size}px;display:flex;align-items:center;justify-content:center;">${count}</div>`,
    iconSize: L.point(size, size),
  });
}

function FlyToSelected({ entities }: { entities: MapEntity[] }) {
  const map = useMap();
  const selectedId = useMapStore((s) => s.selectedId);
  useEffect(() => {
    if (!selectedId) return;
    const e = entities.find((x) => x.id === selectedId);
    if (!e) return;
    map.flyTo([e.coordinates.lat, e.coordinates.lng], Math.max(map.getZoom(), 12), {
      duration: 0.8,
    });
  }, [selectedId, entities, map]);
  return null;
}

export function MapExperience({ entities }: { entities: MapEntity[] }) {
  const visible = useMapStore((s) => s.visibleEntities(entities));
  const selectedId = useMapStore((s) => s.selectedId);
  const select = useMapStore((s) => s.select);

  // URL state sync: read on mount, write on change
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const params = new URLSearchParams(window.location.search);
    const typesParam = params.get('types');
    const regionsParam = params.get('regions');
    const qParam = params.get('q');
    const sel = params.get('id');

    const store = useMapStore.getState();
    if (typesParam) {
      const types = typesParam.split(',').filter(Boolean) as EntityType[];
      store.activeTypes.clear();
      types.forEach((t) => store.activeTypes.add(t));
    }
    if (regionsParam) {
      regionsParam.split(',').filter(Boolean).forEach((r) => store.activeRegions.add(r as Region));
    }
    if (qParam) store.setQuery(qParam);
    if (sel) store.select(sel);
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const unsub = useMapStore.subscribe(() => {
      const s = useMapStore.getState();
      const params = new URLSearchParams();
      if (s.activeTypes.size < 5) params.set('types', Array.from(s.activeTypes).join(','));
      if (s.activeRegions.size > 0) params.set('regions', Array.from(s.activeRegions).join(','));
      if (s.query) params.set('q', s.query);
      if (s.selectedId) params.set('id', s.selectedId);
      const qs = params.toString();
      const url = qs ? `/map?${qs}` : '/map';
      window.history.replaceState(null, '', url);
    });
    return unsub;
  }, []);

  const selected = useMemo(
    () => (selectedId ? entities.find((e) => e.id === selectedId) ?? null : null),
    [selectedId, entities],
  );

  return (
    <div className="relative h-full w-full flex">
      <MapSidebar entities={entities} visibleCount={visible.length} />

      <div className="flex-1 relative">
        <MapContainer
          center={[26.0, -80.4]}
          zoom={8}
          minZoom={7}
          maxZoom={15}
          className="h-full w-full"
          zoomControl={false}
          attributionControl={true}
        >
          <TileLayer
            url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OSM</a> &copy; <a href="https://carto.com/">CARTO</a>'
          />

          <MarkerClusterGroup
            chunkedLoading
            iconCreateFunction={(cluster: any) => createClusterIcon(cluster.getChildCount())}
            showCoverageOnHover={false}
            maxClusterRadius={50}
          >
            {visible.map((e) => (
              <Marker
                key={e.id}
                position={[e.coordinates.lat, e.coordinates.lng]}
                icon={createMarkerIcon(e.type, e.id === selectedId)}
                eventHandlers={{
                  click: () => select(e.id),
                }}
              />
            ))}
          </MarkerClusterGroup>

          <FlyToSelected entities={entities} />
        </MapContainer>

        {/* Detail panel */}
        {selected && <MapDetailPanel entity={selected} onClose={() => select(null)} />}

        {/* Stats overlay */}
        <div className="absolute top-4 left-4 glass rounded-md px-3 py-2 font-mono text-xs pointer-events-none z-[400]">
          <span className="text-white/40">Showing</span>{' '}
          <span className="text-neon-pink font-bold">{visible.length}</span>{' '}
          <span className="text-white/40">of {entities.length}</span>
        </div>
      </div>
    </div>
  );
}
