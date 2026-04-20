'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Map, MapPin, Car, Crosshair, Users, Zap, Search } from 'lucide-react';
import { cn } from '@/lib/utils';
import { CommandMenu } from '@/components/search/command-menu';

const nav = [
  { href: '/map', label: 'Map', icon: Map },
  { href: '/locations', label: 'Locations', icon: MapPin },
  { href: '/vehicles', label: 'Vehicles', icon: Car },
  { href: '/weapons', label: 'Weapons', icon: Crosshair },
  { href: '/characters', label: 'Characters', icon: Users },
  { href: '/activities', label: 'Activities', icon: Zap },
];

export function Header() {
  const pathname = usePathname();
  const [searchOpen, setSearchOpen] = useState(false);

  return (
    <>
      <header className="sticky top-0 z-40 glass-strong border-b border-white/5">
        <div className="container flex h-16 items-center gap-6">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group shrink-0">
            <div className="relative w-8 h-8">
              <div className="absolute inset-0 bg-sunset rounded-md rotate-45 group-hover:rotate-[225deg] transition-transform duration-700" />
              <div className="absolute inset-1 bg-ink-950 rounded-sm rotate-45" />
              <div className="absolute inset-0 flex items-center justify-center font-display font-bold text-sm">VI</div>
            </div>
            <div className="font-display font-bold tracking-tight text-lg">
              GTA6<span className="text-neon-pink">Atlas</span>
            </div>
          </Link>

          {/* Nav */}
          <nav className="hidden md:flex items-center gap-1 flex-1">
            {nav.map((item) => {
              const active = pathname === item.href || pathname.startsWith(item.href + '/');
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'relative px-3 py-2 text-sm font-medium tracking-wide uppercase transition-colors',
                    active ? 'text-white' : 'text-white/60 hover:text-white',
                  )}
                >
                  {item.label}
                  {active && (
                    <span className="absolute inset-x-3 -bottom-[1px] h-px bg-gradient-to-r from-transparent via-neon-pink to-transparent" />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Search trigger */}
          <button
            onClick={() => setSearchOpen(true)}
            className="flex items-center gap-3 px-3 h-9 rounded-md bg-white/[0.04] border border-white/10 hover:border-neon-pink/40 hover:bg-white/[0.06] text-sm text-white/50 transition-all min-w-[200px]"
          >
            <Search className="w-4 h-4" />
            <span className="flex-1 text-left">Search everything…</span>
            <kbd className="hidden sm:inline text-[10px] font-mono px-1.5 py-0.5 bg-white/[0.06] border border-white/10 rounded text-white/60">⌘K</kbd>
          </button>
        </div>

        {/* Scanline accent */}
        <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-neon-pink/40 to-transparent" />
      </header>

      <CommandMenu open={searchOpen} onOpenChange={setSearchOpen} />
    </>
  );
}
