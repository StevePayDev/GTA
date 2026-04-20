/**
 * Repository layer.
 *
 * All data access goes through these functions. Pages and components
 * never import the JSON files directly. When we migrate to Supabase,
 * only this file changes — swap the `loadAll*` functions to query the
 * database, keep the public API identical.
 */

import locationsData from '@/data/entities/locations.json';
import vehiclesData from '@/data/entities/vehicles.json';
import weaponsData from '@/data/entities/weapons.json';
import charactersData from '@/data/entities/characters.json';
import activitiesData from '@/data/entities/activities.json';

import type {
  Entity,
  EntityType,
  LocationEntity,
  VehicleEntity,
  WeaponEntity,
  CharacterEntity,
  ActivityEntity,
  MapEntity,
  Region,
} from '@/lib/types';

const locations = locationsData as LocationEntity[];
const vehicles = vehiclesData as VehicleEntity[];
const weapons = weaponsData as WeaponEntity[];
const characters = charactersData as CharacterEntity[];
const activities = activitiesData as ActivityEntity[];

/* ---------- Basic loaders ---------- */

export function getAllEntities(): Entity[] {
  return [...locations, ...vehicles, ...weapons, ...characters, ...activities];
}

export function getEntitiesByType(type: EntityType): Entity[] {
  switch (type) {
    case 'location': return locations;
    case 'vehicle': return vehicles;
    case 'weapon': return weapons;
    case 'character': return characters;
    case 'activity': return activities;
  }
}

export function getLocations(): LocationEntity[] { return locations; }
export function getVehicles(): VehicleEntity[] { return vehicles; }
export function getWeapons(): WeaponEntity[] { return weapons; }
export function getCharacters(): CharacterEntity[] { return characters; }
export function getActivities(): ActivityEntity[] { return activities; }

/* ---------- Lookups ---------- */

export function getEntityBySlug(type: EntityType, slug: string): Entity | null {
  return getEntitiesByType(type).find((e) => e.slug === slug) ?? null;
}

export function getEntityById(id: string): Entity | null {
  return getAllEntities().find((e) => e.id === id) ?? null;
}

export function getRelated(entity: Entity): Entity[] {
  if (!entity.related?.length) return [];
  return entity.related
    .map((id) => getEntityById(id))
    .filter((e): e is Entity => e !== null);
}

/* ---------- Map ---------- */

export function getMapEntities(): MapEntity[] {
  return getAllEntities().filter(
    (e): e is MapEntity => !!e.coordinates,
  );
}

/* ---------- Feeds ---------- */

export function getFeaturedEntities(limit = 6): Entity[] {
  return getAllEntities()
    .filter((e) => e.featured)
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, limit);
}

export function getLatestUpdates(limit = 8): Entity[] {
  return getAllEntities()
    .sort((a, b) => b.updatedAt.localeCompare(a.updatedAt))
    .slice(0, limit);
}

export function getTrending(limit = 6): Entity[] {
  // Stand-in for now — in production this reads from analytics.
  // Deterministic so SSR/hydration match.
  const all = getAllEntities();
  const sorted = [...all].sort((a, b) =>
    (a.tags.length + a.id.length * 7) - (b.tags.length + b.id.length * 7),
  );
  return sorted.slice(0, limit);
}

/* ---------- Search ---------- */

export interface SearchResult {
  entity: Entity;
  score: number;
}

export function searchEntities(query: string, limit = 10): SearchResult[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const all = getAllEntities();
  const results: SearchResult[] = [];

  for (const entity of all) {
    let score = 0;
    const name = entity.name.toLowerCase();
    const desc = entity.description.toLowerCase();
    const tags = entity.tags.join(' ').toLowerCase();

    if (name === q) score += 100;
    else if (name.startsWith(q)) score += 60;
    else if (name.includes(q)) score += 30;

    if (tags.includes(q)) score += 20;
    if (desc.includes(q)) score += 10;
    if (entity.category.toLowerCase().includes(q)) score += 15;

    if (score > 0) results.push({ entity, score });
  }

  return results
    .sort((a, b) => b.score - a.score)
    .slice(0, limit);
}

/* ---------- Filters ---------- */

export interface EntityFilters {
  query?: string;
  category?: string;
  region?: Region;
  rarity?: string;
  tags?: string[];
  sort?: 'name-asc' | 'name-desc' | 'newest' | 'oldest';
}

export function filterEntities<T extends Entity>(
  entities: T[],
  filters: EntityFilters,
): T[] {
  let result = [...entities];

  if (filters.query) {
    const q = filters.query.toLowerCase();
    result = result.filter(
      (e) =>
        e.name.toLowerCase().includes(q) ||
        e.description.toLowerCase().includes(q) ||
        e.tags.some((t) => t.toLowerCase().includes(q)),
    );
  }

  if (filters.category) {
    result = result.filter((e) => e.category === filters.category);
  }

  if (filters.region) {
    result = result.filter((e) => e.region === filters.region);
  }

  if (filters.rarity) {
    result = result.filter((e) => 'rarity' in e && e.rarity === filters.rarity);
  }

  if (filters.tags?.length) {
    result = result.filter((e) =>
      filters.tags!.every((t) => e.tags.includes(t)),
    );
  }

  switch (filters.sort) {
    case 'name-asc':  result.sort((a, b) => a.name.localeCompare(b.name)); break;
    case 'name-desc': result.sort((a, b) => b.name.localeCompare(a.name)); break;
    case 'newest':    result.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)); break;
    case 'oldest':    result.sort((a, b) => a.updatedAt.localeCompare(b.updatedAt)); break;
  }

  return result;
}

/* ---------- Facet helpers for UI filters ---------- */

export function getCategories(type: EntityType): string[] {
  return Array.from(
    new Set(getEntitiesByType(type).map((e) => e.category)),
  ).sort();
}

export function getRegions(): Region[] {
  return Array.from(
    new Set(
      getAllEntities()
        .map((e) => e.region)
        .filter((r): r is Region => !!r),
    ),
  );
}

/* ---------- Static-params helpers for Next.js ---------- */

export function getAllSlugsByType(type: EntityType): string[] {
  return getEntitiesByType(type).map((e) => e.slug);
}
