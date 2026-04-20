'use client';

import { useState } from 'react';
import { Search, MapPin, Car, Crosshair, Users, Zap, X, ChevronLeft, ChevronRight, RotateCcw, type LucideIcon } from 'lucide-react';
import type { MapEntity, EntityType, Region } from '@/lib/types';
import { useMapStore } from '@/lib/hooks/use-map-store';
import { cn, entityTypeLabel } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const TYPE_CONFIG: { type: EntityType; icon: LucideIcon; color: string }[] = [
  { type: 'location', icon: MapPin, color: 'text-neon-pink border-neon-pink/40 bg-neon-pink/10' },
  { type: 'vehicle', icon: Car, color: 'text-neon-cyan border-neon-cyan/40 bg-neon-cyan/10' },
  { type: 'weapon', icon: Crosshair, color: 'text-neon-amber border-neon-amber/40 bg-neon-amber/10' },
  { type: 'character', icon: Users, color: 'text-neon-violet border-neon-violet/40 bg-neon-violet/10' },
  { type: 'activity', icon: Zap, color: 'text-neon-lime border-neon-lime/40 bg-neon-lime/10' },
];

const REGIONS: Region[] = ['vice-city', 'leonida-keys', 'port-gellhorn', 'mount-kalaga', 'grassrivers', 'ambrosia'];
const regionLabel = (r: Region) => r.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join(' ');

export function MapSidebar({ entities, visibleCount }: { entities: MapEntity[]; visibleCount: number }) {
  const [collapsed, setCollapsed] = useState(false);
  const { activeTypes, activeRegions, query, setQuery, toggleType, toggleRegion, reset } = useMapStore();

  const typeCounts = TYPE_CONFIG.reduce((acc, { type }) => {
    acc[type] = entities.filter((e) => e.type === type).length;
    return acc;
  }, {} as Record<EntityType, number>);

  return (
    <aside
      className={cn(
        'relative h-full glass-strong border-r border-white/5 transition-all duration-300 z-[500]',
        collapsed ? 'w-12' : 'w-80',
      )}
    >
      {/* Collapse toggle */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-4 w-6 h-6 rounded-full glass-strong border border-white/10 flex items-center justify-center hover:border-neon-pink/40 transition-colors z-10"
      >
        {collapsed ? <ChevronRight className="w-3 h-3" /> : <ChevronLeft className="w-3 h-3" />}
      </button>

      {collapsed ? (
        <div className="flex flex-col items-center gap-3 pt-5">
          {TYPE_CONFIG.map(({ type, icon: Icon }) => {
            const active = activeTypes.has(type);
            return (
              <button
                key={type}
                onClick={() => toggleType(type)}
                className={cn(
                  'w-8 h-8 rounded-md flex items-center justify-center transition-all',
                  active ? 'bg-neon-pink/20 text-neon-pink' : 'text-white/40 hover:text-white',
                )}
              >
                <Icon className="w-4 h-4" />
              </button>
            );
          })}
        </div>
      ) : (
        <div className="h-full overflow-y-auto p-5 space-y-6">
          {/* Header */}
          <div>
            <div className="text-xs uppercase tracking-widest text-neon-pink mb-1">Explore</div>
            <h2 className="font-display text-2xl font-bold">Map Filters</h2>
            <p className="text-xs text-white/50 mt-1">
              {visibleCount} of {entities.length} markers visible
            </p>
          </div>

          {/* Search */}
          <div>
            <label className="text-[10px] uppercase tracking-widest text-white/40 mb-2 block">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
              <Input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search markers…"
                className="pl-9 pr-9"
              />
              {query && (
                <button
                  onClick={() => setQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Entity types */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-[10px] uppercase tracking-widest text-white/40">Categories</label>
            </div>
            <div className="space-y-1.5">
              {TYPE_CONFIG.map(({ type, icon: Icon, color }) => {
                const active = activeTypes.has(type);
                return (
                  <button
                    key={type}
                    onClick={() => toggleType(type)}
                    className={cn(
                      'w-full flex items-center gap-3 px-3 py-2.5 rounded-md border transition-all text-left',
                      active
                        ? `${color}`
                        : 'border-white/5 bg-white/[0.02] text-white/40 hover:text-white/70 hover:border-white/10',
                    )}
                  >
                    <Icon className="w-4 h-4 shrink-0" />
                    <span className="flex-1 text-sm font-medium">{entityTypeLabel(type)}</span>
                    <span className="text-xs font-mono opacity-70">{typeCounts[type]}</span>
                    <div
                      className={cn(
                        'w-4 h-4 rounded-full border-2 transition-all shrink-0',
                        active ? 'border-current bg-current' : 'border-white/20',
                      )}
                    >
                      {active && <div className="w-full h-full rounded-full bg-ink-950 scale-50" />}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Regions */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <label className="text-[10px] uppercase tracking-widest text-white/40">Regions</label>
              <span className="text-[10px] text-white/30">
                {activeRegions.size === 0 ? 'All' : `${activeRegions.size} selected`}
              </span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {REGIONS.map((r) => {
                const active = activeRegions.has(r);
                return (
                  <button
                    key={r}
                    onClick={() => toggleRegion(r)}
                    className={cn(
                      'px-2.5 py-1 rounded-full text-xs border transition-all',
                      active
                        ? 'border-neon-cyan/60 bg-neon-cyan/10 text-neon-cyan'
                        : 'border-white/10 text-white/50 hover:text-white hover:border-white/30',
                    )}
                  >
                    {regionLabel(r)}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Reset */}
          <Button variant="ghost" size="sm" onClick={reset} className="w-full">
            <RotateCcw className="w-3 h-3" />
            Reset filters
          </Button>

          {/* Ad slot */}
          <div className="glass rounded-lg p-3 border-dashed border border-white/10 text-center">
            <div className="text-[9px] uppercase tracking-widest text-white/30 mb-1">Sponsored</div>
            <div className="text-xs text-white/50">300×250 ad slot</div>
          </div>
        </div>
      )}
    </aside>
  );
}
