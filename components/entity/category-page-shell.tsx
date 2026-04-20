'use client';

import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import type { Entity, EntityType } from '@/lib/types';
import { cn, entityTypeLabel } from '@/lib/utils';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { EntityCard } from '@/components/entity/entity-card';

interface Props {
  type: EntityType;
  entities: Entity[];
  categories: string[];
  regions: string[];
}

type Sort = 'name-asc' | 'name-desc' | 'newest' | 'oldest';

export function CategoryPageShell({ type, entities, categories, regions }: Props) {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string | null>(null);
  const [region, setRegion] = useState<string | null>(null);
  const [rarity, setRarity] = useState<string | null>(null);
  const [sort, setSort] = useState<Sort>('newest');

  const hasRarity = entities.some((e) => 'rarity' in e && e.rarity);

  const filtered = useMemo(() => {
    let result = [...entities];
    if (query) {
      const q = query.toLowerCase();
      result = result.filter(
        (e) =>
          e.name.toLowerCase().includes(q) ||
          e.description.toLowerCase().includes(q) ||
          e.tags.some((t) => t.toLowerCase().includes(q)),
      );
    }
    if (category) result = result.filter((e) => e.category === category);
    if (region) result = result.filter((e) => e.region === region);
    if (rarity) result = result.filter((e) => 'rarity' in e && e.rarity === rarity);

    switch (sort) {
      case 'name-asc':  result.sort((a, b) => a.name.localeCompare(b.name)); break;
      case 'name-desc': result.sort((a, b) => b.name.localeCompare(a.name)); break;
      case 'newest':    result.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt)); break;
      case 'oldest':    result.sort((a, b) => a.updatedAt.localeCompare(b.updatedAt)); break;
    }
    return result;
  }, [entities, query, category, region, rarity, sort]);

  const activeFilterCount = [category, region, rarity].filter(Boolean).length;

  return (
    <div className="container py-10">
      {/* Header */}
      <div className="mb-10">
        <div className="text-xs uppercase tracking-widest text-neon-pink mb-2">{entityTypeLabel(type)}s</div>
        <h1 className="font-display text-display-lg">
          All <span className="text-neon-pink">{entityTypeLabel(type).toLowerCase()}s</span>
        </h1>
        <p className="text-white/60 mt-2 max-w-2xl">
          {entities.length} entries catalogued. Filter, sort, search.
        </p>
      </div>

      {/* Toolbar */}
      <div className="flex flex-wrap items-center gap-3 mb-6">
        <div className="relative flex-1 min-w-[240px] max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${entityTypeLabel(type).toLowerCase()}s…`}
            className="pl-9"
          />
        </div>

        <div className="flex items-center gap-2">
          <label className="text-[10px] uppercase tracking-widest text-white/40">Sort</label>
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as Sort)}
            className="h-10 px-3 rounded-md bg-white/[0.04] border border-white/10 text-sm focus:outline-none focus:border-neon-pink/50 text-white"
          >
            <option value="newest">Newest</option>
            <option value="oldest">Oldest</option>
            <option value="name-asc">Name A–Z</option>
            <option value="name-desc">Name Z–A</option>
          </select>
        </div>
      </div>

      {/* Filter chips */}
      <div className="flex flex-wrap gap-2 mb-8">
        <FilterGroup label="Category" value={category} options={categories} onChange={setCategory} />
        {regions.length > 0 && (
          <FilterGroup
            label="Region"
            value={region}
            options={regions}
            onChange={setRegion}
            formatOption={(r) => r.replace('-', ' ')}
          />
        )}
        {hasRarity && (
          <FilterGroup
            label="Rarity"
            value={rarity}
            options={['common', 'uncommon', 'rare', 'epic', 'legendary']}
            onChange={setRarity}
          />
        )}
        {activeFilterCount > 0 && (
          <button
            onClick={() => { setCategory(null); setRegion(null); setRarity(null); }}
            className="text-xs text-white/50 hover:text-neon-pink flex items-center gap-1 ml-2"
          >
            <X className="w-3 h-3" /> Clear filters
          </button>
        )}
      </div>

      {/* Result count */}
      <div className="flex items-center justify-between mb-4 text-sm">
        <div className="text-white/50">
          <span className="text-neon-pink font-mono font-bold">{filtered.length}</span>
          <span className="ml-1">
            {filtered.length === 1 ? 'result' : 'results'}
            {filtered.length !== entities.length && ` of ${entities.length}`}
          </span>
        </div>
      </div>

      {/* Grid */}
      {filtered.length === 0 ? (
        <EmptyState />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map((e) => (
            <EntityCard key={e.id} entity={e} />
          ))}
        </div>
      )}
    </div>
  );
}

function FilterGroup({
  label,
  value,
  options,
  onChange,
  formatOption = (s: string) => s,
}: {
  label: string;
  value: string | null;
  options: string[];
  onChange: (v: string | null) => void;
  formatOption?: (s: string) => string;
}) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-[10px] uppercase tracking-widest text-white/40">{label}:</span>
      {options.map((opt) => {
        const active = value === opt;
        return (
          <button
            key={opt}
            onClick={() => onChange(active ? null : opt)}
            className={cn(
              'px-2.5 py-1 rounded-full text-xs border transition-all capitalize',
              active
                ? 'border-neon-pink/60 bg-neon-pink/10 text-neon-pink'
                : 'border-white/10 text-white/60 hover:text-white hover:border-white/30',
            )}
          >
            {formatOption(opt)}
          </button>
        );
      })}
    </div>
  );
}

function EmptyState() {
  return (
    <div className="glass rounded-xl p-12 text-center">
      <div className="font-display text-3xl font-bold text-white/20 mb-2">No matches</div>
      <p className="text-white/50">Try adjusting your filters or search query.</p>
    </div>
  );
}
