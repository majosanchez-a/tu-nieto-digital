import 'server-only';
import { createClient } from '@supabase/supabase-js';
import { cacheLife } from 'next/cache';
import { supabaseConfigurado } from './sitio';
import { ARTICULOS_DEMO } from './demo';
import type { Articulo, Categoria } from './tipos';

// Orden de presentación ("Recomendados"): por categoría y del artículo de entrada al más completo.
const ORDEN = ['kit-tu-nieto-digital', 'kit-familiar', 'guia-impresa-adicional', 'sesion-personalizada', 'paquete-tres-sesiones', 'taller-para-empresas', 'taller-para-empresas-ampliado', 'regala-un-taller'];
const posicion = (slug: string) => (ORDEN.includes(slug) ? ORDEN.indexOf(slug) : 99);
const ordenar = (lista: Articulo[]) => [...lista].sort((a, b) => posicion(a.slug) - posicion(b.slug));

function clientePublico() {
  // Llave pública: lo que puede leer está limitado por las políticas RLS.
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL!, process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!, {
    auth: { persistSession: false },
  });
}

// Respaldo mientras no se ejecute 04_catalogo_ampliado.sql (antes la categoría se deducía del tipo y del slug).
function categoriaDeducida(slug: string, tipo: string): Categoria {
  if (tipo === 'aportacion') return 'comunidad';
  if (slug.startsWith('taller-para-empresas')) return 'empresa';
  return 'familia';
}

function normalizar(fila: Record<string, unknown>): Articulo {
  const a = fila as unknown as Articulo & { precio: string | number | null; precio_minimo: string | number | null; porcentaje_aportacion: string | number; categoria?: Categoria | null };
  return {
    ...a,
    categoria: a.categoria ?? categoriaDeducida(a.slug, a.tipo),
    precio: a.precio == null ? null : Number(a.precio),
    precio_minimo: a.precio_minimo == null ? null : Number(a.precio_minimo),
    porcentaje_aportacion: Number(a.porcentaje_aportacion),
    incluye: a.incluye ?? [],
    variantes: (a.variantes ?? []).sort((x, y) => x.nombre.localeCompare(y.nombre)),
    horarios: (a.horarios ?? []).sort((x, y) => x.inicio.localeCompare(y.inicio)),
  };
}

/** Catálogo completo de artículos activos (Supabase o datos de demostración). */
export async function obtenerArticulos(): Promise<Articulo[]> {
  'use cache';
  cacheLife('minutes'); // el catálogo se actualiza cada pocos minutos
  if (!supabaseConfigurado) return ordenar(ARTICULOS_DEMO).map(soloHorariosFuturos);
  const columnas = 'id, slug, nombre, tipo, descripcion, incluye, precio, precio_minimo, duracion_min, cupo_maximo, porcentaje_aportacion, variantes(id, nombre, existencias), horarios(id, inicio, fin, modalidad)';
  const consulta = (cols: string) => clientePublico().from('articulos').select(cols).eq('activo', true);
  let { data, error } = await consulta(`${columnas}, categoria`);
  if (error?.code === '42703') {
    // La columna "categoria" todavía no existe en la base: se lee sin ella y se deduce.
    ({ data, error } = await consulta(columnas));
  }
  if (error) throw new Error('No se pudo cargar el catálogo desde Supabase: ' + error.message);
  return ordenar(((data ?? []) as unknown as Record<string, unknown>[]).map(normalizar)).map(soloHorariosFuturos);
}

/** Quita los horarios que ya pasaron: la disponibilidad que se muestra (y la de los datos estructurados) debe ser real. */
function soloHorariosFuturos(a: Articulo): Articulo {
  const ahora = Date.now();
  return { ...a, horarios: a.horarios.filter((h) => new Date(h.inicio).getTime() > ahora) };
}

/** Un artículo por su slug, o null si no existe. */
export async function obtenerArticulo(slug: string): Promise<Articulo | null> {
  'use cache';
  cacheLife('minutes');
  const todos = await obtenerArticulos();
  return todos.find((a) => a.slug === slug) ?? null;
}
