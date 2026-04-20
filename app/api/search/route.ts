import { NextResponse } from 'next/server';
import { searchEntities } from '@/lib/data/repository';

export const runtime = 'edge';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q') ?? '';
  const limit = Math.min(Number(searchParams.get('limit') ?? '10'), 50);

  const results = searchEntities(q, limit);

  return NextResponse.json({
    query: q,
    count: results.length,
    results: results.map(({ entity, score }) => ({
      id: entity.id,
      name: entity.name,
      slug: entity.slug,
      type: entity.type,
      category: entity.category,
      description: entity.description,
      image: entity.image,
      score,
    })),
  });
}
