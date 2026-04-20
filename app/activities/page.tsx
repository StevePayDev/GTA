import type { Metadata } from 'next';
import { getActivities, getCategories, getRegions } from '@/lib/data/repository';
import { CategoryPageShell } from '@/components/entity/category-page-shell';

export const metadata: Metadata = {
  title: 'Activities — Every Mission, Heist and Side Quest in GTA VI',
  description: 'All missions, heists, side quests, races and random events in Grand Theft Auto VI. Rewards, difficulty and duration.',
};

export default function ActivitiesPage() {
  return (
    <CategoryPageShell
      type="activity"
      entities={getActivities()}
      categories={getCategories('activity')}
      regions={getRegions()}
    />
  );
}
