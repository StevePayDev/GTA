import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import type { Entity, EntityType, Rarity } from '@/lib/types';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Type guard — narrows to entities that have a rarity field. */
export function hasRarity(e: Entity): e is Entity & { rarity: Rarity } {
  return 'rarity' in e && !!e.rarity;
}

export function entityTypeLabel(type: EntityType): string {
  return {
    location: 'Location',
    vehicle: 'Vehicle',
    weapon: 'Weapon',
    character: 'Character',
    activity: 'Activity',
  }[type];
}

export function entityTypePlural(type: EntityType): string {
  return {
    location: 'locations',
    vehicle: 'vehicles',
    weapon: 'weapons',
    character: 'characters',
    activity: 'activities',
  }[type];
}

export function entityHref(type: EntityType, slug: string): string {
  return `/${entityTypePlural(type)}/${slug}`;
}

export function formatMoney(n: number): string {
  if (n >= 1_000_000) return `$${(n / 1_000_000).toFixed(2)}M`;
  if (n >= 1_000) return `$${(n / 1_000).toFixed(0)}k`;
  return `$${n}`;
}

export function formatDate(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export function relativeDate(iso: string): string {
  const diff = Date.now() - new Date(iso).getTime();
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  if (days < 1) return 'today';
  if (days < 2) return 'yesterday';
  if (days < 7) return `${days} days ago`;
  if (days < 30) return `${Math.floor(days / 7)}w ago`;
  return `${Math.floor(days / 30)}mo ago`;
}

export function rarityColor(rarity?: string): string {
  switch (rarity) {
    case 'legendary': return 'text-neon-amber border-neon-amber/40 bg-neon-amber/10';
    case 'epic':      return 'text-neon-violet border-neon-violet/40 bg-neon-violet/10';
    case 'rare':      return 'text-neon-cyan border-neon-cyan/40 bg-neon-cyan/10';
    case 'uncommon':  return 'text-neon-lime border-neon-lime/40 bg-neon-lime/10';
    default:          return 'text-white/70 border-white/20 bg-white/5';
  }
}
