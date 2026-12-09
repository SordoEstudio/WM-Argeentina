import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { buildSearchIndex } from '../lib/catalog';

export const GET: APIRoute = async () => {
  const [products, services, lines] = await Promise.all([
    getCollection('products'),
    getCollection('services'),
    getCollection('lines'),
  ]);

  const productEntries = buildSearchIndex(products);

  const serviceEntries = services.map((s) => ({
    id: s.data.slug,
    slug: s.data.slug,
    name: s.data.name,
    kind: 'service' as const,
    lineId: '',
    manufacturerId: '',
    application: s.data.summary ?? '',
    analytes: [] as string[],
  }));

  const lineEntries = lines.map((l) => ({
    id: l.data.slug,
    slug: l.data.slug,
    name: l.data.name,
    kind: 'line' as const,
    lineId: l.data.slug,
    manufacturerId: '',
    application: l.data.summary ?? '',
    analytes: [] as string[],
  }));

  return new Response(JSON.stringify([...productEntries, ...serviceEntries, ...lineEntries]), {
    headers: { 'Content-Type': 'application/json' },
  });
};
