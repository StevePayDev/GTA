/**
 * Core entity schema for GTA6 Atlas.
 *
 * Designed so every entity type shares a common base, and the JSON
 * files we ship today map 1:1 onto future Supabase tables (one table
 * per entity type, with a shared `entity_base` view for search).
 */

export type EntityType =
  | 'location'
  | 'vehicle'
  | 'weapon'
  | 'character'
  | 'activity';

export type Region =
  | 'vice-city'
  | 'leonida-keys'
  | 'port-gellhorn'
  | 'mount-kalaga'
  | 'grassrivers'
  | 'ambrosia';

export type Rarity = 'common' | 'uncommon' | 'rare' | 'epic' | 'legendary';

export interface Coordinates {
  /** Leaflet-style [lat, lng] in our custom game-world projection. */
  lat: number;
  lng: number;
}

export interface SeoMetadata {
  title?: string;
  description?: string;
  keywords?: string[];
  ogImage?: string;
}

/** Fields every entity has. */
export interface EntityBase {
  id: string;
  slug: string;
  name: string;
  type: EntityType;
  category: string;
  description: string;
  image: string;
  imageAlt?: string;
  tags: string[];
  region?: Region;
  coordinates?: Coordinates;
  rarity?: Rarity;
  /** IDs of related entities (any type). */
  related?: string[];
  /** ISO date. */
  updatedAt: string;
  featured?: boolean;
  seo?: SeoMetadata;
}

/* ---------- Specialised entities ---------- */

export interface LocationEntity extends EntityBase {
  type: 'location';
  category: 'district' | 'landmark' | 'business' | 'hideout' | 'mission' | 'collectible';
  openHours?: string;
  access?: 'public' | 'restricted' | 'story-gated';
}

export interface VehicleEntity extends EntityBase {
  type: 'vehicle';
  category: 'car' | 'motorcycle' | 'boat' | 'aircraft' | 'utility';
  manufacturer?: string;
  topSpeed?: number; // mph
  price?: number;    // in-game $
  stats?: {
    speed: number;    // 0-100
    acceleration: number;
    handling: number;
    braking: number;
  };
}

export interface WeaponEntity extends EntityBase {
  type: 'weapon';
  category: 'melee' | 'pistol' | 'smg' | 'rifle' | 'sniper' | 'heavy' | 'explosive' | 'throwable';
  damage?: number;
  fireRate?: number;
  range?: number;
  ammoCapacity?: number;
  unlockedBy?: string;
}

export interface CharacterEntity extends EntityBase {
  type: 'character';
  category: 'protagonist' | 'antagonist' | 'ally' | 'contact' | 'civilian';
  role?: string;
  affiliation?: string;
  voiceActor?: string;
}

export interface ActivityEntity extends EntityBase {
  type: 'activity';
  category: 'mission' | 'side-quest' | 'heist' | 'minigame' | 'race' | 'random-event';
  difficulty?: 'easy' | 'medium' | 'hard' | 'extreme';
  rewardCash?: number;
  rewardXp?: number;
  duration?: string;
}

export type Entity =
  | LocationEntity
  | VehicleEntity
  | WeaponEntity
  | CharacterEntity
  | ActivityEntity;

/** Map-only entities (everything with coordinates). */
export type MapEntity = Entity & { coordinates: Coordinates };

export function hasCoordinates(entity: Entity): entity is MapEntity {
  return !!entity.coordinates;
}
