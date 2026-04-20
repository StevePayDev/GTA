import Link from 'next/link';
import { LucideIcon } from 'lucide-react';
import { cn } from '@/lib/utils';

type Color = 'pink' | 'cyan' | 'amber' | 'violet' | 'lime';

const colorMap: Record<Color, { text: string; shadow: string; border: string }> = {
  pink:   { text: 'text-neon-pink',   shadow: 'group-hover:shadow-neon-pink',   border: 'group-hover:border-neon-pink/50' },
  cyan:   { text: 'text-neon-cyan',   shadow: 'group-hover:shadow-neon-cyan',   border: 'group-hover:border-neon-cyan/50' },
  amber:  { text: 'text-neon-amber',  shadow: '',                                border: 'group-hover:border-neon-amber/50' },
  violet: { text: 'text-neon-violet', shadow: '',                                border: 'group-hover:border-neon-violet/50' },
  lime:   { text: 'text-neon-lime',   shadow: '',                                border: 'group-hover:border-neon-lime/50' },
};

export function CategoryTile({
  href,
  icon: Icon,
  label,
  count,
  color,
}: {
  href: string;
  icon: LucideIcon;
  label: string;
  count: number;
  color: Color;
}) {
  const c = colorMap[color];
  return (
    <Link
      href={href}
      className={cn(
        'group relative glass rounded-xl p-5 transition-all duration-300 hover:-translate-y-1',
        c.border,
        c.shadow,
      )}
    >
      <Icon className={cn('w-7 h-7 mb-6 transition-colors', c.text)} />
      <div className="font-display font-bold text-lg">{label}</div>
      <div className="text-xs text-white/40 mt-1">{count} entries</div>

      {/* Corner accent */}
      <svg className="absolute top-3 right-3 w-3 h-3 text-white/20 group-hover:text-white/60 transition-colors" viewBox="0 0 12 12" fill="none">
        <path d="M3 3 L9 3 L9 9" stroke="currentColor" strokeWidth="1" />
      </svg>
    </Link>
  );
}
