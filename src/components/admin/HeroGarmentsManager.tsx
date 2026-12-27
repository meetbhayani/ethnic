'use client';

import React, { useEffect, useRef, useState } from 'react';
import { Plus, Save, Trash2 } from 'lucide-react';
import { useAdmin } from './AdminProvider';
import { Button, Card, CardHeader, Field, inputCls } from './ui';
import { uploadHeroGarmentPng, errorMessage } from '@/lib/admin-images';

type GarmentRow = {
  id: string;
  label: string;
  short_label: string;
  image_url: string;
  href: string;
  fabric_note: string;
  rest_x: number;
  rest_z: number;
  rest_scale: number;
  world_height: number;
  sort_order: number;
  is_published: boolean;
};

export default function HeroGarmentsManager() {
  const { supabase, toast, confirm, revalidateSite } = useAdmin();
  const [rows, setRows] = useState<GarmentRow[]>([]);
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement | null>(null);

  const load = async () => {
    const { data, error } = await supabase.from('hero_garments').select('*').order('sort_order', { ascending: true });
    if (!error) setRows((data || []) as GarmentRow[]);
  };

  useEffect(() => { load(); }, []);

  const save = async (row: GarmentRow) => {
    setBusy(true);
    const { error } = await supabase.from('hero_garments').upsert(row);
    setBusy(false);
    if (error) return toast('error', error.message);
    await revalidateSite();
    toast('success', 'Hero garment updated.');
  };

  const add = async (file: File) => {
    setBusy(true);
    try {
      const url = await uploadHeroGarmentPng(supabase, file, 'site/home-hero-garments');
      const id = `garment-${Date.now()}`;
      const row: GarmentRow = {
        id, label: 'New garment', short_label: 'New\ngarment', image_url: url,
        href: '/collections', fabric_note: '', rest_x: 0, rest_z: -0.08,
        rest_scale: 0.86, world_height: 2.75, sort_order: rows.length, is_published: true,
      };
      const { error } = await supabase.from('hero_garments').insert(row);
      if (error) throw error;
      setRows((all) => [...all, row]);
      await revalidateSite();
      toast('success', 'Garment added.');
    } catch (err) {
      toast('error', errorMessage(err));
    } finally {
      setBusy(false);
      if (fileRef.current) fileRef.current.value = '';
    }
  };

  const remove = async (row: GarmentRow) => {
    if (!(await confirm({ title: `Delete “${row.label}”?`, confirmLabel: 'Delete', danger: true }))) return;
    setBusy(true);
    const { error } = await supabase.from('hero_garments').delete().eq('id', row.id);
    setBusy(false);
    if (error) return toast('error', error.message);
    setRows((all) => all.filter((r) => r.id !== row.id));
    await revalidateSite();
  };

  const update = (id: string, patch: Partial<GarmentRow>) =>
    setRows((all) => all.map((row) => row.id === id ? { ...row, ...patch } : row));

  return (
    <Card>
      <CardHeader title="Hero rack garments" description="Add transparent PNG garments. They are spaced automatically across the rack." />
      <div className="space-y-4 p-5">
        {rows.map((row) => (
          <div key={row.id} className="grid gap-3 rounded-lg border border-stone-200 p-4 md:grid-cols-[88px_1fr_1fr_auto]">
            <img src={row.image_url} alt="" className="h-24 w-20 rounded object-contain bg-stone-100" />
            <Field label="Name"><input className={inputCls} value={row.label} onChange={(e) => update(row.id, { label: e.target.value })} /></Field>
            <Field label="Link"><input className={inputCls} value={row.href} onChange={(e) => update(row.id, { href: e.target.value })} /></Field>
            <div className="flex items-end gap-2">
              <Button type="button" disabled={busy} onClick={() => save(row)}><Save className="h-4 w-4" /> Save</Button>
              <Button type="button" disabled={busy} onClick={() => remove(row)} title="Delete"><Trash2 className="h-4 w-4" /></Button>
            </div>
          </div>
        ))}
        <Button type="button" disabled={busy} onClick={() => fileRef.current?.click()}><Plus className="h-4 w-4" /> Add PNG garment</Button>
        <input ref={fileRef} type="file" accept="image/png" className="hidden" onChange={(e) => e.target.files?.[0] && add(e.target.files[0])} />
      </div>
    </Card>
  );
}
