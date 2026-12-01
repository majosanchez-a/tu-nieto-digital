import Link from 'next/link';
import { Suspense } from 'react';
import type { Metadata } from 'next';
import { og } from '@/lib/seo';
import { obtenerArticulos } from '@/lib/datos';
import { CATEGORIAS, categoriaDe, precioOrden } from '@/lib/formato';
import type { Articulo, Categoria } from '@/lib/tipos';
import { TarjetaArticulo } from '@/components/TarjetaArticulo';
import { Migas } from '@/components/Migas';
import { IconoBuscar } from '@/components/Iconos';

export const metadata: Metadata = {
  title: { absolute: 'Tienda de seguridad digital para adultos mayores' },
  description: 'Kits con guía impresa, clases de celular a domicilio y talleres para empresas contra fraudes digitales. Precios en pesos y aportación social en cada artículo.',
  // Los filtros y búsquedas apuntan a la versión preferida del catálogo
  alternates: { canonical: '/tienda' },
  openGraph: og({ title: 'Tienda de seguridad digital para adultos mayores | Tu Nieto Digital', description: 'Kits, sesiones y talleres contra fraudes digitales para adultos mayores.', url: '/tienda' }),
};

const ORDENES = [
  { clave: '', nombre: 'Recomendados' },
  { clave: 'precio-asc', nombre: 'Menor precio' },
  { clave: 'precio-desc', nombre: 'Mayor precio' },
] as const;

// Arma la URL del catálogo conservando búsqueda, categoría y orden.
function urlCatalogo(p: { q?: string; categoria?: string; orden?: string }) {
  const sp = new URLSearchParams();
  if (p.categoria) sp.set('categoria', p.categoria);
  if (p.q) sp.set('q', p.q);
  if (p.orden) sp.set('orden', p.orden);
  const qs = sp.toString();
  return qs ? `/tienda?${qs}` : '/tienda';
}

const sinAcentos = (t: string) => t.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase();

type Filtros = { q: string; categoria: Categoria | ''; orden: string };

// Lee la búsqueda, la categoría y el orden de la URL (cambian en cada visita).
async function Catalogo({ searchParams }: Pick<PageProps<'/tienda'>, 'searchParams'>) {
  const sp = await searchParams;
  const q = typeof sp.q === 'string' ? sp.q.trim().slice(0, 60) : '';
  const categoria = (typeof sp.categoria === 'string' && CATEGORIAS.some((c) => c.clave === sp.categoria) ? sp.categoria : '') as Categoria | '';
  const orden = ORDENES.some((o) => o.clave === sp.orden) ? String(sp.orden) : '';
  return <VistaCatalogo articulos={await obtenerArticulos()} filtros={{ q, categoria, orden }} />;
}

// Mientras se leen los filtros se muestra el catálogo completo (datos en caché, sin filtros).
// Así las 8 tarjetas van en el HTML inicial y cualquier buscador las ve, aunque no ejecute JavaScript.
async function CatalogoCompleto() {
  return <VistaCatalogo articulos={await obtenerArticulos()} filtros={{ q: '', categoria: '', orden: '' }} />;
}

function VistaCatalogo({ articulos, filtros: { q, categoria, orden } }: { articulos: Articulo[]; filtros: Filtros }) {
  const filtrados = articulos.filter((a) => {
    const coincideCategoria = !categoria || categoriaDe(a) === categoria;
    const coincideBusqueda = !q || sinAcentos(`${a.nombre} ${a.descripcion} ${a.incluye.join(' ')}`).includes(sinAcentos(q));
    return coincideCategoria && coincideBusqueda;
  });
  if (orden === 'precio-asc') filtrados.sort((a, b) => precioOrden(a) - precioOrden(b));
  if (orden === 'precio-desc') filtrados.sort((a, b) => precioOrden(b) - precioOrden(a));

  return (
    <>
      <div className="controles-catalogo">
        <nav aria-label="Filtrar por categoría" className="filtros">
          <Link href={urlCatalogo({ q, orden })} className={`filtro ${!categoria ? 'activo' : ''}`} aria-current={!categoria ? 'page' : undefined}>Todo</Link>
          {CATEGORIAS.map((c) => (
            <Link key={c.clave} href={urlCatalogo({ q, orden, categoria: c.clave })} className={`filtro ${categoria === c.clave ? 'activo' : ''}`} aria-current={categoria === c.clave ? 'page' : undefined}>
              {c.nombre}
            </Link>
          ))}
        </nav>
        <form action="/tienda" method="get" role="search" className="buscador buscador-catalogo">
          {categoria && <input type="hidden" name="categoria" value={categoria} />}
          {orden && <input type="hidden" name="orden" value={orden} />}
          <label htmlFor="q-catalogo" className="solo-lectores">Buscar en el catálogo</label>
          <input id="q-catalogo" name="q" type="search" defaultValue={q} placeholder="Buscar en el catálogo" />
          <button type="submit" aria-label="Buscar"><IconoBuscar /></button>
        </form>
      </div>

      <div className="fila-conteo">
        <p className="conteo" aria-live="polite">
          {filtrados.length} {filtrados.length === 1 ? 'artículo' : 'artículos'}{q ? ` para «${q}»` : ''}
        </p>
        <nav aria-label="Ordenar el catálogo" className="orden-catalogo">
          <span>Ordenar:</span>
          {ORDENES.map((o) => (
            <Link key={o.nombre} href={urlCatalogo({ q, categoria, orden: o.clave })} aria-current={orden === o.clave ? 'true' : undefined}>{o.nombre}</Link>
          ))}
        </nav>
      </div>

      {filtrados.length > 0 ? (
        <div className="rejilla">
          {filtrados.map((a, i) => <TarjetaArticulo key={a.id} articulo={a} prioridad={i === 0} nivel="h2" />)}
        </div>
      ) : (
        <div className="estado-vacio">
          <h2>No encontramos resultados</h2>
          <p>Prueba con otra palabra, por ejemplo «kit», «sesión» o «taller».</p>
          <Link href="/tienda" className="boton boton-principal">Ver todo el catálogo</Link>
        </div>
      )}
    </>
  );
}

export default function Tienda(props: PageProps<'/tienda'>) {
  return (
    <div className="contenedor pagina">
      <Migas migas={[{ nombre: 'Inicio', ruta: '/' }, { nombre: 'Tienda', ruta: '/tienda' }]} />
      <h1>Tienda solidaria de seguridad digital</h1>
      <p className="subtitulo">Kits con guía impresa, clases de celular y talleres para proteger a los adultos mayores de los fraudes por WhatsApp y llamadas. Cada artículo muestra su precio, su disponibilidad y cuánto va a talleres gratuitos.</p>
      <Suspense fallback={<CatalogoCompleto />}>
        <Catalogo searchParams={props.searchParams} />
      </Suspense>
    </div>
  );
}
