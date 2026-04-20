import Link from 'next/link';
import { ArrowRight, MapPin, Car, Crosshair, Users, Zap, TrendingUp, Clock } from 'lucide-react';
import { getFeaturedEntities, getLatestUpdates, getTrending, getAllEntities } from '@/lib/data/repository';
import { entityHref, entityTypeLabel, relativeDate } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { EntityCard } from '@/components/entity/entity-card';
import { CategoryTile } from '@/components/home/category-tile';
import { HeroMapPreview } from '@/components/home/hero-map-preview';

export default function HomePage() {
  const featured = getFeaturedEntities(6);
  const latest = getLatestUpdates(5);
  const trending = getTrending(4);
  const all = getAllEntities();

  const counts = {
    locations: all.filter((e) => e.type === 'location').length,
    vehicles: all.filter((e) => e.type === 'vehicle').length,
    weapons: all.filter((e) => e.type === 'weapon').length,
    characters: all.filter((e) => e.type === 'character').length,
    activities: all.filter((e) => e.type === 'activity').length,
  };

  return (
    <>
      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden scanlines">
        {/* Background grid */}
        <div className="absolute inset-0 bg-grid-neon opacity-60 [background-size:64px_64px] [mask-image:radial-gradient(ellipse_60%_60%_at_50%_40%,black,transparent_80%)]" />
        {/* Radial glow */}
        <div className="absolute inset-0 bg-radial-glow pointer-events-none" />

        <div className="container relative pt-20 pb-24 md:pt-28 md:pb-32">
          <div className="grid lg:grid-cols-[1.1fr_1fr] gap-12 items-center">
            {/* Left */}
            <div>
              <div className="inline-flex items-center gap-2 chip-neon mb-6 animate-reveal">
                <span className="w-1.5 h-1.5 rounded-full bg-neon-pink animate-pulse" />
                Live · Updated daily
              </div>

              <h1 className="hero-title mb-6 animate-reveal" style={{ animationDelay: '80ms' }}>
                Welcome back
                <br />
                <span className="relative inline-block">
                  to <span className="text-neon-pink">Vice City</span>
                  <svg className="absolute -bottom-2 left-0 w-full" height="8" viewBox="0 0 300 8" fill="none">
                    <path d="M2 5 Q 75 2, 150 4 T 298 3" stroke="url(#grad)" strokeWidth="2" fill="none" strokeLinecap="round" />
                    <defs>
                      <linearGradient id="grad" x1="0" y1="0" x2="1" y2="0">
                        <stop offset="0%" stopColor="#ff2e93" />
                        <stop offset="100%" stopColor="#22e9ff" />
                      </linearGradient>
                    </defs>
                  </svg>
                </span>
              </h1>

              <p className="text-lg text-white/70 max-w-lg leading-relaxed mb-8 animate-reveal" style={{ animationDelay: '160ms' }}>
                The most complete intelligence platform for Grand Theft Auto VI. Every location, vehicle, weapon and character across Leonida — mapped, catalogued, searchable.
              </p>

              <div className="flex flex-wrap items-center gap-3 animate-reveal" style={{ animationDelay: '240ms' }}>
                <Button asChild size="lg">
                  <Link href="/map">
                    Explore the Map
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </Button>
                <Button asChild variant="secondary" size="lg">
                  <Link href="/locations">Browse Database</Link>
                </Button>
              </div>

              {/* Stats bar */}
              <div className="grid grid-cols-4 gap-4 mt-12 pt-8 border-t border-white/5 animate-reveal" style={{ animationDelay: '320ms' }}>
                {[
                  { label: 'Locations', value: counts.locations },
                  { label: 'Vehicles', value: counts.vehicles },
                  { label: 'Weapons', value: counts.weapons },
                  { label: 'Characters', value: counts.characters },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="font-display text-3xl font-bold tracking-tight">{s.value}<span className="text-neon-pink">+</span></div>
                    <div className="text-xs uppercase tracking-widest text-white/40 mt-1">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right — hero map preview */}
            <div className="animate-reveal" style={{ animationDelay: '400ms' }}>
              <HeroMapPreview />
            </div>
          </div>
        </div>

        {/* Sunset bar at bottom */}
        <div className="absolute inset-x-0 bottom-0 h-px bg-sunset opacity-60" />
      </section>

      {/* ============ CATEGORIES ============ */}
      <section className="container py-20">
        <SectionHeader
          eyebrow="Database"
          title="Every corner of Leonida"
          subtitle="Comprehensive, tagged, cross-referenced."
        />
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          <CategoryTile href="/locations" icon={MapPin} label="Locations" count={counts.locations} color="pink" />
          <CategoryTile href="/vehicles" icon={Car} label="Vehicles" count={counts.vehicles} color="cyan" />
          <CategoryTile href="/weapons" icon={Crosshair} label="Weapons" count={counts.weapons} color="amber" />
          <CategoryTile href="/characters" icon={Users} label="Characters" count={counts.characters} color="violet" />
          <CategoryTile href="/activities" icon={Zap} label="Activities" count={counts.activities} color="lime" />
        </div>
      </section>

      {/* ============ FEATURED ============ */}
      <section className="container py-12">
        <SectionHeader
          eyebrow="Featured"
          title="The must-knows"
          subtitle="Hand-picked entries across the database."
          action={{ href: '/locations', label: 'View all' }}
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {featured.map((e) => (
            <EntityCard key={e.id} entity={e} />
          ))}
        </div>
      </section>

      {/* ============ LATEST + TRENDING ============ */}
      <section className="container py-20 grid lg:grid-cols-[1.4fr_1fr] gap-10">
        {/* Latest */}
        <div>
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-neon-cyan" />
              <h2 className="font-display text-xl font-bold uppercase tracking-widest">Latest Updates</h2>
            </div>
          </div>

          <div className="space-y-2">
            {latest.map((e, i) => (
              <Link
                key={e.id}
                href={entityHref(e.type, e.slug)}
                className="group flex items-center gap-4 p-4 rounded-lg border border-white/5 hover:border-neon-pink/30 hover:bg-white/[0.03] transition-all"
              >
                <div className="font-mono text-xs text-white/30 w-6">{String(i + 1).padStart(2, '0')}</div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="chip text-[10px]">{entityTypeLabel(e.type)}</span>
                    <span className="text-[10px] text-white/40">{relativeDate(e.updatedAt)}</span>
                  </div>
                  <div className="font-display text-base group-hover:text-neon-pink transition-colors truncate">{e.name}</div>
                </div>
                <ArrowRight className="w-4 h-4 text-white/30 group-hover:text-neon-pink group-hover:translate-x-1 transition-all" />
              </Link>
            ))}
          </div>
        </div>

        {/* Trending */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className="w-4 h-4 text-neon-pink" />
            <h2 className="font-display text-xl font-bold uppercase tracking-widest">Trending Discoveries</h2>
          </div>

          <div className="glass rounded-xl p-5 space-y-4">
            {trending.map((e, i) => (
              <Link
                key={e.id}
                href={entityHref(e.type, e.slug)}
                className="flex items-start gap-3 group"
              >
                <div className="font-display text-2xl font-bold text-neon-pink/80 w-8 leading-none">{i + 1}</div>
                <div className="flex-1 min-w-0 pb-4 border-b border-white/5 group-last:border-0 group-last:pb-0">
                  <div className="font-medium text-sm group-hover:text-neon-pink transition-colors">{e.name}</div>
                  <div className="text-xs text-white/50 mt-0.5 line-clamp-1">{e.description}</div>
                </div>
              </Link>
            ))}
          </div>

          {/* Ad slot placeholder */}
          <div className="mt-4 glass rounded-xl p-4 border-dashed border border-white/10 text-center">
            <div className="text-[10px] uppercase tracking-widest text-white/30 mb-1">Sponsored</div>
            <div className="text-xs text-white/50">Ad slot — 300×100</div>
          </div>
        </div>
      </section>
    </>
  );
}

function SectionHeader({
  eyebrow,
  title,
  subtitle,
  action,
}: {
  eyebrow: string;
  title: string;
  subtitle: string;
  action?: { href: string; label: string };
}) {
  return (
    <div className="flex items-end justify-between mb-8 flex-wrap gap-4">
      <div>
        <div className="text-xs uppercase tracking-widest text-neon-pink font-medium mb-2">{eyebrow}</div>
        <h2 className="font-display text-display-md">{title}</h2>
        <p className="text-white/60 mt-1">{subtitle}</p>
      </div>
      {action && (
        <Link href={action.href} className="text-sm uppercase tracking-widest text-white/60 hover:text-neon-pink transition-colors flex items-center gap-1 group">
          {action.label}
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </Link>
      )}
    </div>
  );
}
