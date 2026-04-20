import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getEntityBySlug, getAllSlugsByType } from '@/lib/data/repository';
import { EntityDetail } from '@/components/entity/entity-detail';

export const dynamic = 'force-dynamic'
export const revalidate = 3600;

export function generateStaticParams() {
  return getAllSlugsByType('location').map((slug) => ({ slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const e = getEntityBySlug('location', params.slug);
  if (!e) return {};
  return {
    title: `${e.name}`,
    description: e.seo?.description ?? e.description.slice(0, 160),
    keywords: e.tags,
    openGraph: { title: e.name, description: e.description, images: e.image ? [e.image] : undefined },
  };
}

export default function Page({ params }: { params: { slug: string } }) {
  const entity = getEntityBySlug('location', params.slug);
  if (!entity) notFound();
  return <EntityDetail entity={entity} />;
}
