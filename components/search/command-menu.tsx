'use client';

import { useEffect, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { Command } from 'cmdk';
import * as Dialog from '@radix-ui/react-dialog';
import { Search, MapPin, Car, Crosshair, Users, Zap, ArrowRight, CornerDownLeft, type LucideIcon } from 'lucide-react';
import { getAllEntities } from '@/lib/data/repository';
import type { EntityType } from '@/lib/types';
import { entityHref, entityTypeLabel, entityTypePlural } from '@/lib/utils';

const TYPE_ICON: Record<EntityType, LucideIcon> = {
  location: MapPin,
  vehicle: Car,
  weapon: Crosshair,
  character: Users,
  activity: Zap,
};

export function CommandMenu({ open, onOpenChange }: { open: boolean; onOpenChange: (v: boolean) => void }) {
  const router = useRouter();
  const entities = useMemo(() => getAllEntities(), []);

  // Global keyboard shortcut
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.key === 'k' || e.key === 'K') && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        onOpenChange(!open);
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [open, onOpenChange]);

  // Group by type for clean sections
  const groups = useMemo(() => {
    const types: EntityType[] = ['location', 'vehicle', 'weapon', 'character', 'activity'];
    return types.map((t) => ({
      type: t,
      items: entities.filter((e) => e.type === t),
    }));
  }, [entities]);

  const go = (href: string) => {
    router.push(href);
    onOpenChange(false);
  };

  return (
    <Dialog.Root open={open} onOpenChange={onOpenChange}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-ink-950/80 backdrop-blur-sm z-50 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed left-1/2 top-[20%] -translate-x-1/2 w-full max-w-xl z-50 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95"
        >
          <Dialog.Title className="sr-only">Search</Dialog.Title>

          <Command
            className="glass-strong rounded-xl border border-white/10 overflow-hidden shadow-[0_32px_80px_-16px_rgba(0,0,0,0.8)]"
            loop
          >
            {/* Input */}
            <div className="flex items-center gap-3 px-4 h-14 border-b border-white/5">
              <Search className="w-4 h-4 text-neon-pink shrink-0" />
              <Command.Input
                autoFocus
                placeholder="Search locations, vehicles, weapons, characters…"
                className="flex-1 bg-transparent outline-none text-white placeholder:text-white/30 text-sm"
              />
              <kbd className="text-[10px] font-mono px-1.5 py-0.5 bg-white/[0.06] border border-white/10 rounded text-white/60">ESC</kbd>
            </div>

            <Command.List className="max-h-[420px] overflow-y-auto p-2">
              <Command.Empty className="py-12 text-center text-sm text-white/40">
                No results. Try a different query.
              </Command.Empty>

              {/* Quick links */}
              <Command.Group heading="Quick Links" className="[&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-widest [&_[cmdk-group-heading]]:text-white/40 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2">
                <CommandItem onSelect={() => go('/map')} icon={MapPin}>
                  Open interactive map
                </CommandItem>
                {(['location', 'vehicle', 'weapon', 'character', 'activity'] as EntityType[]).map((t) => {
                  const Icon = TYPE_ICON[t];
                  return (
                    <CommandItem key={t} onSelect={() => go(`/${entityTypePlural(t)}`)} icon={Icon}>
                      Browse all {entityTypePlural(t)}
                    </CommandItem>
                  );
                })}
              </Command.Group>

              {/* Entity groups */}
              {groups.map((g) =>
                g.items.length > 0 ? (
                  <Command.Group
                    key={g.type}
                    heading={entityTypeLabel(g.type) + 's'}
                    className="[&_[cmdk-group-heading]]:text-[10px] [&_[cmdk-group-heading]]:uppercase [&_[cmdk-group-heading]]:tracking-widest [&_[cmdk-group-heading]]:text-white/40 [&_[cmdk-group-heading]]:px-3 [&_[cmdk-group-heading]]:py-2 [&_[cmdk-group-heading]]:mt-1"
                  >
                    {g.items.map((e) => {
                      const Icon = TYPE_ICON[g.type];
                      return (
                        <CommandItem
                          key={e.id}
                          onSelect={() => go(entityHref(e.type, e.slug))}
                          icon={Icon}
                          keywords={[e.name, e.description, ...e.tags]}
                          value={`${e.name} ${e.tags.join(' ')}`}
                        >
                          <div className="flex-1 min-w-0">
                            <div className="truncate">{e.name}</div>
                            <div className="text-[10px] text-white/40 truncate capitalize">{e.category.replace('-', ' ')}</div>
                          </div>
                        </CommandItem>
                      );
                    })}
                  </Command.Group>
                ) : null,
              )}
            </Command.List>

            {/* Footer */}
            <div className="flex items-center justify-between px-4 h-10 border-t border-white/5 text-[10px] text-white/40 font-mono">
              <div className="flex items-center gap-3">
                <span className="flex items-center gap-1">
                  <kbd className="px-1 bg-white/[0.06] rounded">↑↓</kbd> navigate
                </span>
                <span className="flex items-center gap-1">
                  <CornerDownLeft className="w-2.5 h-2.5" /> select
                </span>
              </div>
              <div>GTA6 Atlas</div>
            </div>
          </Command>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function CommandItem({
  children,
  onSelect,
  icon: Icon,
  keywords,
  value,
}: {
  children: React.ReactNode;
  onSelect: () => void;
  icon: LucideIcon;
  keywords?: string[];
  value?: string;
}) {
  return (
    <Command.Item
      onSelect={onSelect}
      value={value}
      keywords={keywords}
      className="flex items-center gap-3 px-3 py-2.5 rounded-md cursor-pointer text-sm text-white/80 aria-selected:bg-neon-pink/15 aria-selected:text-white transition-colors"
    >
      <Icon className="w-4 h-4 text-white/50 shrink-0" />
      <div className="flex-1 min-w-0">{children}</div>
      <ArrowRight className="w-3 h-3 text-white/30" />
    </Command.Item>
  );
}
