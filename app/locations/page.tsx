import type { Metadata } from 'next';
import { getLocations, getCategories, getRegions } from '@/lib/data/repository';
import { CategoryPageShell } from '@/components/entity/category-page-shell';

export const metadata: Metadata = {
  title: 'Locations — Every District, Landmark and Hideout in GTA VI',
  description: 'Browse every location in Grand Theft Auto VI, from Vice City to the Leonida Keys. Districts, landmarks, businesses, hideouts and more.',
};

export default function LocationsPage() {
  return (
    <CategoryPageShell
      type="location"
      entities={getLocations()}
      categories={getCategories('location')}
      regions={getRegions()}
    />
  );
}
