import Link from 'next/link';

const sections = [
  {
    title: 'Explore',
    links: [
      { href: '/map', label: 'Interactive Map' },
      { href: '/locations', label: 'Locations' },
      { href: '/vehicles', label: 'Vehicles' },
      { href: '/weapons', label: 'Weapons' },
      { href: '/characters', label: 'Characters' },
      { href: '/activities', label: 'Activities' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { href: '/guides', label: 'Guides' },
      { href: '/updates', label: 'Latest Updates' },
      { href: '/about', label: 'About' },
    ],
  },
  {
    title: 'Legal',
    links: [
      { href: '/privacy', label: 'Privacy' },
      { href: '/terms', label: 'Terms' },
      { href: '/contact', label: 'Contact' },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative mt-32 border-t border-white/5">
      <div className="absolute inset-x-0 -top-px h-px bg-gradient-to-r from-transparent via-neon-pink/40 to-transparent" />

      <div className="container py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-10">
          <div className="col-span-2 md:col-span-1">
            <div className="font-display font-bold text-xl mb-3">
              GTA6<span className="text-neon-pink">Atlas</span>
            </div>
            <p className="text-sm text-white/50 leading-relaxed max-w-xs">
              The premium intelligence platform for Grand Theft Auto VI. Built by fans, updated daily.
            </p>
          </div>

          {sections.map((s) => (
            <div key={s.title}>
              <h4 className="font-display text-xs uppercase tracking-widest text-white/40 mb-3">{s.title}</h4>
              <ul className="space-y-2">
                {s.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-white/70 hover:text-neon-pink transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 pt-6 border-t border-white/5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-white/40">
          <div>© {new Date().getFullYear()} GTA6 Atlas. Not affiliated with Rockstar Games or Take-Two Interactive.</div>
          <div className="font-mono tracking-widest">v0.1.0</div>
        </div>
      </div>
    </footer>
  );
}
