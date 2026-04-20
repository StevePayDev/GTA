'use client';

import { create } from 'zustand';
import type { EntityType, MapEntity, Region } from '@/lib/types';

interface MapState {
  // Filters
  activeTypes: Set<EntityType>;
  activeRegions: Set<Region>;
  query: string;

  // Selection
  selectedId: string | null;

  // Actions
  toggleType: (t: EntityType) => void;
  toggleRegion: (r: Region) => void;
  setQuery: (q: string) => void;
  select: (id: string | null) => void;
  reset: () => void;

  // Derived helper
  visibleEntities: (all: MapEntity[]) => MapEntity[];
}

const ALL_TYPES: EntityType[] = ['location', 'vehicle', 'weapon', 'character', 'activity'];

export const useMapStore = create<MapState>((set, get) => ({
  activeTypes: new Set(ALL_TYPES),
  activeRegions: new Set(),
  query: '',
  selectedId: null,

  toggleType: (t) => set((s) => {
    const next = new Set(s.activeTypes);
    next.has(t) ? next.delete(t) : next.add(t);
    return { activeTypes: next };
  }),

  toggleRegion: (r) => set((s) => {
    const next = new Set(s.activeRegions);
    next.has(r) ? next.delete(r) : next.add(r);
    return { activeRegions: next };
  }),

  setQuery: (q) => set({ query: q }),
  select: (id) => set({ selectedId: id }),

  reset: () => set({
    activeTypes: new Set(ALL_TYPES),
    activeRegions: new Set(),
    query: '',
    selectedId: null,
  }),

  visibleEntities: (all) => {
    const { activeTypes, activeRegions, query } = get();
    const q = query.trim().toLowerCase();
    return all.filter((e) => {
      if (!activeTypes.has(e.type)) return false;
      if (activeRegions.size > 0 && e.region && !activeRegions.has(e.region)) return false;
      if (q) {
        const hay = `${e.name} ${e.description} ${e.tags.join(' ')}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  },
}));
