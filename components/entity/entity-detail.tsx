import Link from 'next/link';
import dynamic from 'next/dynamic';
import { ChevronRight, Clock, MapPin, Tag, DollarSign, Zap, Gauge, Crosshair, type LucideIcon } from 'lucide-react';
import type { Entity } from '@/lib/types';
import { getRelated } from '@/lib/data/repository';
import { entityHref, entityTypeLabel, entityTypePlural, formatMoney, formatDate, rarityColor, cn, hasRarity } from '@/lib/utils';
import { EntityCard } from './entity-card';

// Map preview client-only
const MiniMap = dynamic(() => import('@/components/map/mini-map').then((m) => m.MiniMap), {
  ssr: false,
  loading: () => <div className="aspect-video rounded-lg bg-ink-800 animate-pulse" />,
});

export function EntityDetail({ entity }: { entity: Entity }) {
  const related = getRelated(entity);

  // Build structured data for SEO
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Thing',
    name: entity.name,
    description: entity.description,
    image: entity.image,
    identifier: entity.id,
    keywords: entity.tags.join(', '),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* Breadcrumbs */}
      <div className="container pt-6">
        <nav className="flex items-center gap-2 text-xs text-white/40">
          <Link href="/" className="hover:text-neon-pink transition-colors">Home</Link>
          <ChevronRight className="w-3 h-3" />
          <Link href={`/${entityTypePlural(entity.type)}`} className="hover:text-neon-pink transition-colors capitalize">
            {entityTypePlural(entity.type)}
          </Link>
          <ChevronRight className="w-3 h-3" />
          <span className="text-white/70">{entity.name}</span>
        </nav>
      </div>

      {/* Hero */}
      <section className="container py-10">
        <div className="grid lg:grid-cols-[1.2fr_1fr] gap-10">
          {/* Image */}
          <div className="relative aspect-[16/10] rounded-2xl overflow-hidden glass">
            <div className="absolute inset-0 bg-gradient-to-br from-ink-700 to-ink-900" />
            <div className="absolute inset-0 bg-gradient-to-tr from-neon-pink/20 via-transparent to-neon-cyan/10" />
            <div className="absolute inset-0 flex items-center justify-center p-8">
              <div className="font-display text-6xl font-bold text-white/10 text-center leading-tight tracking-tight">
                {entity.name.split(' ').slice(0, 3).join(' ')}
              </div>
            </div>
            <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-ink-900/80 to-transparent" />

            {/* Corner markers */}
            {['top-3 left-3 border-l border-t', 'top-3 right-3 border-r border-t', 'bottom-3 left-3 border-l border-b', 'bottom-3 right-3 border-r border-b'].map((c) => (
              <div key={c} className={`absolute w-4 h-4 border-neon-pink/60 ${c}`} />
            ))}
          </div>

          {/* Info */}
          <div className="flex flex-col">
            <div className="flex items-center gap-2 mb-4">
              <span className="chip-neon">{entityTypeLabel(entity.type)}</span>
              <span className="chip capitalize">{entity.category.replace('-', ' ')}</span>
              {hasRarity(entity) && (
                <span className={cn('chip', rarityColor(entity.rarity))}>{entity.rarity}</span>
              )}
            </div>

            <h1 className="font-display text-display-lg mb-4">{entity.name}</h1>

            <p className="text-lg text-white/70 leading-relaxed mb-6">{entity.description}</p>

            {/* Stats panel */}
            <div className="glass rounded-xl p-5 space-y-3 mb-6">
              <StatRow label="Last updated" value={formatDate(entity.updatedAt)} icon={Clock} />
              {entity.region && <StatRow label="Region" value={entity.region.replace('-', ' ')} icon={MapPin} />}
              {entity.coordinates && (
                <StatRow
                  label="Coordinates"
                  value={`${entity.coordinates.lat.toFixed(4)}, ${entity.coordinates.lng.toFixed(4)}`}
                  icon={MapPin}
                  mono
                />
              )}

              {/* Type-specific */}
              {entity.type === 'vehicle' && (
                <>
                  {entity.manufacturer && <StatRow label="Manufacturer" value={entity.manufacturer} icon={Tag} />}
                  {entity.topSpeed && <StatRow label="Top speed" value={`${entity.topSpeed} mph`} icon={Gauge} />}
                  {entity.price && <StatRow label="Price" value={formatMoney(entity.price)} icon={DollarSign} />}
                </>
              )}
              {entity.type === 'weapon' && (
                <>
                  {entity.damage && <StatRow label="Damage" value={String(entity.damage)} icon={Crosshair} />}
                  {entity.fireRate !== undefined && <StatRow label="Fire rate" value={`${entity.fireRate}/100`} icon={Zap} />}
                  {entity.range && <StatRow label="Range" value={`${entity.range}m`} icon={Gauge} />}
                </>
              )}
              {entity.type === 'activity' && (
                <>
                  {entity.difficulty && <StatRow label="Difficulty" value={entity.difficulty} icon={Zap} />}
                  {entity.rewardCash && <StatRow label="Reward" value={formatMoney(entity.rewardCash)} icon={DollarSign} />}
                  {entity.duration && <StatRow label="Duration" value={entity.duration} icon={Clock} />}
                </>
              )}
              {entity.type === 'character' && (
                <>
                  {entity.role && <StatRow label="Role" value={entity.role} icon={Tag} />}
                  {entity.affiliation && <StatRow label="Affiliation" value={entity.affiliation} icon={Tag} />}
                </>
              )}
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-1.5 mb-6">
              {entity.tags.map((tag) => (
                <span key={tag} className="chip">#{tag}</span>
              ))}
            </div>

            {entity.coordinates && (
              <Link
                href={`/map?id=${entity.id}`}
                className="inline-flex items-center gap-2 text-sm text-neon-pink hover:text-neon-magenta uppercase tracking-widest font-medium group"
              >
                <MapPin className="w-4 h-4" />
                View on interactive map
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Vehicle stat bars */}
      {entity.type === 'vehicle' && entity.stats && (
        <section className="container pb-12">
          <h2 className="font-display text-xl font-bold uppercase tracking-widest mb-4">Performance</h2>
          <div className="glass rounded-xl p-6 grid grid-cols-2 md:grid-cols-4 gap-6">
            {Object.entries(entity.stats).map(([key, val]) => (
              <div key={key}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs uppercase tracking-widest text-white/50">{key}</span>
                  <span className="font-mono font-bold text-neon-pink">{val}</span>
                </div>
                <div className="h-1.5 bg-white/[0.04] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-neon-pink to-neon-cyan rounded-full transition-all"
                    style={{ width: `${val}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Map preview */}
      {entity.coordinates && (
        <section className="container pb-12">
          <h2 className="font-display text-xl font-bold uppercase tracking-widest mb-4">Location</h2>
          <div className="glass rounded-xl overflow-hidden">
            <MiniMap lat={entity.coordinates.lat} lng={entity.coordinates.lng} name={entity.name} />
          </div>
        </section>
      )}

      {/* Related */}
      {related.length > 0 && (
        <section className="container pb-20">
          <h2 className="font-display text-xl font-bold uppercase tracking-widest mb-6">Related</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {related.slice(0, 6).map((r) => (
              <EntityCard key={r.id} entity={r} compact />
            ))}
          </div>
        </section>
      )}
    </>
  );
}

function StatRow({
  label,
  value,
  icon: Icon,
  mono,
}: {
  label: string;
  value: string;
  icon: LucideIcon;
  mono?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3 text-sm">
      <div className="flex items-center gap-2 text-white/50">
        <Icon className="w-3.5 h-3.5" />
        <span className="text-xs uppercase tracking-widest">{label}</span>
      </div>
      <div className={cn('text-white capitalize', mono && 'font-mono')}>{value}</div>
    </div>
  );
}
