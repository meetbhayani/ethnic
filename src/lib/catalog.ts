import 'server-only';
import { createClient } from '@supabase/supabase-js';
import { FabricItem, GalleryItem } from '@/types';
import type { CraftTechnique } from '@/lib/craftsmanship';
import { FABRICS_DATA } from '@/data/fabrics';
import { DEFAULT_HIDDEN_CATEGORIES, FabricRow, rowToFabric } from '@/lib/fabrics';

/** Cache tag used by /api/revalidate so admin edits appear on the site immediately. */
export const CATALOG_TAG = 'catalog';
const REVALIDATE_SECONDS = 300;

export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://reewajfabrics.com').replace(/\/+$/, '');

function publicClient() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim().replace(/\/(rest\/v1\/?)?$/, '').replace(/\/+$/, '');
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return null;
  return createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      // Cache catalogue reads on the server; purged on demand by the admin via revalidateTag.
      fetch: (input: RequestInfo | URL, init?: RequestInit) =>
        fetch(input, { ...init, next: { revalidate: REVALIDATE_SECONDS, tags: [CATALOG_TAG] } }),
    },
  });
}

/**
 * Categories switched off in Admin → Products → "Categories on website".
 * Falls back to DEFAULT_HIDDEN_CATEGORIES until supabase/migrations/20261126_category_visibility.sql is run.
 */
export async function getHiddenCategories(): Promise<string[]> {
  const db = publicClient();
  if (!db) return DEFAULT_HIDDEN_CATEGORIES;
  const { data, error } = await db.from('category_settings').select('category').eq('show_on_site', false);
  if (error || !data) return DEFAULT_HIDDEN_CATEGORIES;
  return data.map((r) => r.category as string);
}

/**
 * Fabrics shown on the website: published products outside hidden categories.
 * Read with the public key (RLS only returns published rows).
 */
export async function getPublishedFabrics(): Promise<FabricItem[]> {
  const [all, hidden] = await Promise.all([loadPublishedFabrics(), getHiddenCategories()]);
  return hidden.length ? all.filter((f) => !hidden.includes(f.category)) : all;
}

async function loadPublishedFabrics(): Promise<FabricItem[]> {
  const db = publicClient();
  if (!db) return FABRICS_DATA;
  const { data, error } = await db
    .from('fabrics')
    .select('*')
    .eq('is_published', true)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: false });
  if (error || !data) {
    console.error('Catalogue load failed, using built-in data:', error?.message);
    return FABRICS_DATA;
  }
  return (data as FabricRow[]).map(rowToFabric);
}

export async function getFabric(id: string): Promise<FabricItem | null> {
  const all = await getPublishedFabrics();
  return all.find((f) => f.id === id) || null;
}

export function getRelatedFabrics(all: FabricItem[], fabric: FabricItem, limit = 3): FabricItem[] {
  return all
    .filter((f) => f.id !== fabric.id && (f.category === fabric.category || f.embroideryType === fabric.embroideryType))
    .slice(0, limit);
}

// ---------------------------------------------------------------------------
// Admin-managed website images (Admin → Site Images, Admin → Gallery)
// Both return empty results if the tables do not exist yet, so the site falls
// back to its default images (see supabase/migrations/20261125_site_images_gallery.sql).
// ---------------------------------------------------------------------------

/** Replaced image spots, keyed by slot key (see src/lib/site-images.ts). */
export async function getSiteImages(): Promise<Record<string, string>> {
  const db = publicClient();
  if (!db) return {};
  const { data, error } = await db.from('site_images').select('key,url');
  if (error || !data) return {};
  return Object.fromEntries(data.filter((r) => r.url).map((r) => [r.key as string, r.url as string]));
}

export async function getHeroGarments() {
  const db = publicClient();
  if (!db) return null;
  const { data, error } = await db
    .from('hero_garments')
    .select('id,label,short_label,image_url,href,fabric_note,rest_x,rest_z,rest_scale,world_height,sort_order,is_published')
    .eq('is_published', true)
    .order('sort_order', { ascending: true });
  if (error || !data?.length) return null;
  return data.map((r: Record<string, unknown>) => ({
    id: String(r.id),
    label: String(r.label || ''),
    shortLabel: String(r.short_label || r.label || ''),
    src: String(r.image_url || ''),
    href: String(r.href || '/collections'),
    fabricNote: String(r.fabric_note || ''),
    restX: Number(r.rest_x ?? 0),
    restZ: Number(r.rest_z ?? -0.08),
    restScale: Number(r.rest_scale ?? 0.86),
    worldHeight: Number(r.world_height ?? 2.75),
    sortOrder: Number(r.sort_order ?? 0),
    isPublished: r.is_published !== false,
  }));
}

/** Published gallery items in display order; null when none are published yet. */
export async function getGalleryItems(): Promise<GalleryItem[] | null> {
  const db = publicClient();
  if (!db) return null;
  const { data, error } = await db
    .from('gallery_items')
    .select('id,title,tag,category,image,caption,aspect')
    .eq('is_published', true)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true });
  if (error || !data || data.length === 0) return null;
  return data as GalleryItem[];
}

// ---------------------------------------------------------------------------
// Craftsmanship page (Admin → Craftsmanship)
// Both fall back to built-in content until supabase/migrations/20261127_craftsmanship.sql
// is run and the admin publishes content.
// ---------------------------------------------------------------------------

/** Published craft techniques in display order; null when none are published yet. */
export async function getCraftTechniques(): Promise<CraftTechnique[] | null> {
  const db = publicClient();
  if (!db) return null;
  const { data, error } = await db
    .from('craft_techniques')
    .select('id,title,subtitle,description,best_for,machine_work,hand_work,features,image')
    .eq('is_published', true)
    .order('sort_order', { ascending: true })
    .order('created_at', { ascending: true });
  if (error || !data || data.length === 0) return null;
  return data as CraftTechnique[];
}

/** Editable page text saved under `key` in site_content; null when not saved yet. */
export async function getSiteContent<T>(key: string): Promise<Partial<T> | null> {
  const db = publicClient();
  if (!db) return null;
  const { data, error } = await db.from('site_content').select('value').eq('key', key).maybeSingle();
  if (error || !data) return null;
  return data.value as Partial<T>;
}
