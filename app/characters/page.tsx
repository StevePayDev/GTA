import type { Metadata } from 'next';
import { getCharacters, getCategories } from '@/lib/data/repository';
import { CategoryPageShell } from '@/components/entity/category-page-shell';

export const metadata: Metadata = {
  title: 'Characters — Protagonists, Antagonists and Allies in GTA VI',
  description: 'Meet every character in Grand Theft Auto VI. Protagonists, contacts, crime bosses and federal agents.',
};

export default function CharactersPage() {
  return (
    <CategoryPageShell
      type="character"
      entities={getCharacters()}
      categories={getCategories('character')}
      regions={[]}
    />
  );
}
