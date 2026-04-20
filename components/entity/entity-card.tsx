import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Entity } from '@/lib/types';
import { cn, entityHref, entityTypeLabel, rarityColor, hasRarity } from '@/lib/utils';

interface Props {
  entity: Entity;
  className?: string;
  compact?: boolean;
}

const typeAccent: Record<string, string> = {
  location:  'after:bg-neon-pink',
  vehicle:   'after:bg-neon-cyan',
  weapon:    'after:bg-neon-amber',
  character: 'after:bg-neon-violet',
  activity:  'after:bg-neon-lime',
};

export function EntityCard({ entity, className, compact }: Props) {
  return (
    <Link
      href={entityHref(entity.type, entity.slug)}
      className={cn(
        'group relative block overflow-hidden rounded-xl glass transition-all duration-300',
        'hover:-translate-y-1 hover:border-neon-pink/30',
        'after:content-[""] after:absolute after:inset-x-0 after:top-0 after:h-[2px]',
        typeAccent[entity.type],
        'after:opacity-0 group-hover:after:opacity-100 after:transition-opacity',
        className,
      )}
    >
      {/* Image */}
      <div className={cn('relative overflow-hidden', compact ? 'aspect-[16/9]' : 'aspect-[4/3]')}>
        {/* Gradient placeholder — we've defined image paths but they won't exist in scaffold */}
        <div className="absolute inset-0 bg-gradient-to-br from-ink-700 via-ink-800 to-ink-900" />
        <div className="absolute inset-0 bg-gradient-to-tr from-neon-pink/20 via-transparent to-neon-cyan/10 opacity-60" />

        {/* Name stamp as fallback */}
        <div className="absolute inset-0 flex items-center justify-center p-4">
          <div className="font-display text-4xl font-bold text-white/10 text-center leading-none tracking-tight">
            {entity.name.split(' ').slice(0, 2).join(' ')}
          </div>
        </div>

        {/* Type badge */}
        <div className="absolute top-3 left-3">
          <span className="chip text-[10px] !py-0.5 backdrop-blur-md bg-ink-900/70">{entityTypeLabel(entity.type)}</span>
        </div>

        {/* Rarity */}
        {hasRarity(entity) && (
          <div className="absolute top-3 right-3">
            <span className={cn('chip text-[10px] !py-0.5 backdrop-blur-md', rarityColor(entity.rarity))}>
              {entity.rarity}
            </span>
          </div>
        )}

        {/* Bottom gradient */}
        <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink-900 to-transparent" />
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-display font-bold text-lg leading-tight tracking-tight group-hover:text-neon-pink transition-colors">
            {entity.name}
          </h3>
          <ArrowUpRight className="w-4 h-4 text-white/30 group-hover:text-neon-pink group-hover:-translate-y-0.5 group-hover:translate-x-0.5 transition-all shrink-0 mt-1" />
        </div>

        {!compact && (
          <p className="text-sm text-white/60 leading-relaxed line-clamp-2 mb-4">
            {entity.description}
          </p>
        )}

        {/* Tags */}
        <div className="flex flex-wrap gap-1.5">
          {entity.tags.slice(0, 3).map((tag) => (
            <span key={tag} className="text-[10px] uppercase tracking-wider text-white/50 font-mono">
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}
