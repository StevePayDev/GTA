import { NextResponse } from 'next/server';
import { getAllEntities, getEntitiesByType } from '@/lib/data/repository';
import type { EntityType } from '@/lib/types';

const VALID_TYPES: EntityType[] = ['location', 'vehicle', 'weapon', 'character', 'activity'];

export const runtime = 'edge';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const typeParam = searchParams.get('type');

  if (typeParam && VALID_TYPES.includes(typeParam as EntityType)) {
    const entities = getEntitiesByType(typeParam as EntityType);
    return NextResponse.json({ count: entities.length, entities });
  }

  const entities = getAllEntities();
  return NextResponse.json({ count: entities.length, entities });
}
