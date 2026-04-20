import type { Metadata } from 'next';
import { getWeapons, getCategories } from '@/lib/data/repository';
import { CategoryPageShell } from '@/components/entity/category-page-shell';

export const metadata: Metadata = {
  title: 'Weapons — Every Gun, Blade and Explosive in GTA VI',
  description: 'Complete weapons database for Grand Theft Auto VI. Damage, fire rate, range, ammo and unlocks.',
};

export default function WeaponsPage() {
  return (
    <CategoryPageShell
      type="weapon"
      entities={getWeapons()}
      categories={getCategories('weapon')}
      regions={[]}
    />
  );
}
