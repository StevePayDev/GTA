import type { Metadata } from 'next';
import { getVehicles, getCategories, getRegions } from '@/lib/data/repository';
import { CategoryPageShell } from '@/components/entity/category-page-shell';

export const metadata: Metadata = {
  title: 'Vehicles — Every Car, Bike, Boat and Aircraft in GTA VI',
  description: 'Complete database of every vehicle in Grand Theft Auto VI. Stats, prices, manufacturers and where to find them.',
};

export default function VehiclesPage() {
  return (
    <CategoryPageShell
      type="vehicle"
      entities={getVehicles()}
      categories={getCategories('vehicle')}
      regions={[]}
    />
  );
}
