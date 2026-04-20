'use client';

import Link from 'next/link';
import { X, ArrowUpRight, MapPin } from 'lucide-react';
import type { Entity } from '@/lib/types';
import { entityHref, entityTypeLabel, rarityColor, cn, hasRarity } from '@/lib/utils';

export function MapDetailPanel({ entity, onClose }: { entity: Entity; onClose: () => void }) {
  return (
    <div className="absolute top-4 right-4 bottom-4 w-[360px] z-[500] glass-strong rounded-xl border border-white/10 flex flex-col overflow-hidden animate-reveal">
      {/* Hero */}
      <div className="relative h-40 shrink-0 bg-gradient-to-br from-ink-700 to-ink-900 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-neon-pink/20 via-transparent to-neon-cyan/10" />
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <div className="font-display text-3xl font-bold text-white/15 text-center leading-tight">
            {entity.name.split(' ').slice(0, 3).join(' ')}
          </div>
        </div>
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink-900 to-transparent" />

        <button
          onClick={onClose}
          className="absolute top-3 right-3 w-8 h-8 rounded-md glass hover:bg-neon-pink/20 flex items-center justify-center transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="absolute top-3 left-3 flex gap-2">
          <span className="chip text-[10px] backdrop-blur-md bg-ink-900/70">{entityTypeLabel(entity.type)}</span>
          {hasRarity(entity) && (
            <span className={cn('chip text-[10px] backdrop-blur-md', rarityColor(entity.rarity))}>{entity.rarity}</span>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-5 space-y-4">
        <div>
          <h3 className="font-display text-2xl font-bold leading-tight">{entity.name}</h3>
          <div className="text-xs text-white/40 uppercase tracking-widest mt-1">{entity.category.replace('-', ' ')}</div>
        </div>

        <p className="text-sm text-white/70 leading-relaxed">{entity.description}</p>

        {entity.coordinates && (
          <div className="flex items-center gap-2 text-xs text-white/50 font-mono">
            <MapPin className="w-3 h-3 text-neon-pink" />
            {entity.coordinates.lat.toFixed(4)}, {entity.coordinates.lng.toFixed(4)}
          </div>
        )}

        {entity.region && (
          <div className="text-xs text-white/40">
            <span className="uppercase tracking-widest">Region:</span>{' '}
            <span className="text-white/70">{entity.region.replace('-', ' ')}</span>
          </div>
        )}

        {/* Tags */}
        {entity.tags.length > 0 && (
          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
            {entity.tags.map((tag) => (
              <span key={tag} className="chip">{tag}</span>
            ))}
          </div>
        )}
      </div>

      {/* Footer CTA */}
      <Link
        href={entityHref(entity.type, entity.slug)}
        className="group flex items-center justify-between gap-2 px-5 py-4 border-t border-white/10 bg-neon-pink/10 hover:bg-neon-pink/20 transition-colors"
      >
        <span className="font-medium text-sm uppercase tracking-widest text-neon-pink">Full Details</span>
        <ArrowUpRight className="w-4 h-4 text-neon-pink group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-transform" />
      </Link>
    </div>
  );
}
