import Image from 'next/image';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { og } from '@/lib/seo';
import { obtenerArticulo, obtenerArticulos } from '@/lib/datos';
import { CATEGORIAS, aportacionDe, dinero, disponibilidadDe, etiquetaTipo, imagenDe } from '@/lib/formato';
import Link from 'next/link';
import { SITIO } from '@/lib/sitio';
import { Migas } from '@/components/Migas';
import { JsonLd } from '@/components/JsonLd';
import { TarjetaArticulo } from '@/components/TarjetaArticulo';
import { AgregarAlCarrito } from '@/components/AgregarAlCarrito';
import { IconoCamion, IconoLibro, IconoQR, IconoTarjetas, IconoUbicacion, IconoVideo } from '@/components/Iconos';
import { BarraAportacion } from '@/components/BarraAportacion';
import { CONTENIDO } from '@/lib/contenido';
import { Compartir } from '@/components/Compartir';


export async function generateStaticParams() {
  return (await obtenerArticulos()).map((a) => ({ slug: a.slug }));
}

export async function generateMetadata(props: PageProps<'/tienda/[slug]'>): Promise<Metadata> {
  const { slug } = await props.params;
  const a = await obtenerArticulo(slug);
  if (!a) notFound();
  const c = CONTENIDO[a.slug];
  const descripcion = c?.descripcion ?? a.descripcion;
  const img = imagenDe(a.slug);
  return {
    // Título por búsqueda principal (matriz keyword → URL); sin marca cuando no cabe en ~60 caracteres.
    title: c ? { absolute: c.titulo } : a.nombre,
    description: descripcion,
    alternates: { canonical: `/tienda/${a.slug}` },
    openGraph: og({ title: c?.titulo ?? `${a.nombre} | ${SITIO.nombre}`, description: descripcion, url: `/tienda/${a.slug}`, images: [{ url: img.src, width: 1200, height: 900, alt: img.alt }] }),
  };
}

const ICONOS = [IconoLibro, IconoTarjetas, IconoQR, IconoVideo];

async function ContenidoDetalle({ params }: Pick<PageProps<'/tienda/[slug]'>, 'params'>) {
  const { slug } = await params;
  const articulo = await obtenerArticulo(slug);
  if (!articulo) notFound();

  const img = imagenDe(articulo.slug);
  // Relacionados: primero los de la misma categoría, luego el resto.
  const otros = (await obtenerArticulos())
    .filter((a) => a.slug !== articulo.slug)
    .sort((a, b) => Number(b.categoria === articulo.categoria) - Number(a.categoria === articulo.categoria))
    .slice(0, 3);
  const disp = disponibilidadDe(articulo);
  const aporte = articulo.precio != null ? aportacionDe(articulo.precio, articulo.porcentaje_aportacion) : null;

  // Datos estructurados solo con información visible y real de la base (sin reseñas ni valoraciones).
  const disponible = disp.hay;
  const c = CONTENIDO[articulo.slug];
  const esServicio = articulo.tipo === 'servicio';
  const producto = articulo.tipo !== 'aportacion' && articulo.precio != null && {
    '@context': 'https://schema.org',
    '@type': esServicio ? 'Service' : 'Product',
    name: articulo.nombre,
    description: articulo.descripcion,
    image: `${SITIO.url}${img.src}`,
    ...(esServicio
      ? { provider: { '@type': 'Organization', name: SITIO.nombre, url: SITIO.url }, areaServed: 'Aguascalientes, México' }
      : { sku: articulo.slug, brand: { '@type': 'Brand', name: SITIO.nombre } }),
    offers: {
      '@type': 'Offer',
      price: articulo.precio.toFixed(2),
      priceCurrency: 'MXN',
      availability: disponible ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      url: `${SITIO.url}/tienda/${articulo.slug}`,
    },
  };

  return (
    <>
      {producto && <JsonLd datos={producto} />}
      <Migas migas={[{ nombre: 'Inicio', ruta: '/' }, { nombre: 'Tienda', ruta: '/tienda' }, { nombre: articulo.nombre, ruta: `/tienda/${articulo.slug}` }]} />

      <div className="detalle">
        <div className="detalle-galeria">
          <div className="detalle-imagen">
            <Image src={img.src} alt={img.alt} width={1200} height={900} priority sizes="(max-width: 900px) 100vw, 600px" />
          </div>
          {articulo.incluye.length > 1 && (
            <ul className="mosaico-incluye" aria-label="Lo principal que incluye">
              {articulo.incluye.slice(0, 3).map((texto, i) => {
                const Icono = ICONOS[i % ICONOS.length];
                return <li key={texto}><Icono size={24} />{texto}</li>;
              })}
            </ul>
          )}
        </div>

        <div className="detalle-info">
          <div className="etiquetas-detalle">
            <span className={`etiqueta ${articulo.tipo === 'aportacion' ? 'etiqueta-aporte' : ''}`}>{etiquetaTipo[articulo.tipo]}</span>
            <Link href={`/tienda?categoria=${articulo.categoria}`} className="etiqueta etiqueta-enlace">{CATEGORIAS.find((c) => c.clave === articulo.categoria)?.nombre}</Link>
          </div>
          {c && <p className="detalle-lema">{c.lema}</p>}
          <h1>{articulo.nombre}</h1>
          <p className="detalle-descripcion">{articulo.descripcion}</p>
          <div className="detalle-precio">
            <p className="precio precio-grande">{articulo.precio != null ? dinero(articulo.precio) : <><small>desde </small>{dinero(articulo.precio_minimo ?? 0)}</>}</p>
            <span className="moneda">MXN</span>
            <p className={`disponibilidad ${disp.hay ? '' : 'agotado'}`}>{disp.texto}</p>
          </div>
          {(articulo.variantes.length > 0 || articulo.horarios.length > 0) && <p className="nota-inventario">Existencias, cupos y horarios del inventario de demostración del proyecto.</p>}
          {articulo.precio != null && aporte != null
            ? <BarraAportacion titulo={articulo.nombre} precio={articulo.precio} aporte={aporte} variante="clara" />
            : <p className="aporte">El 100% de tu aportación va a talleres gratuitos.</p>}
          <AgregarAlCarrito articulo={articulo} />
          {articulo.tipo === 'producto' && (
            <ul className="info-entrega">
              <li><IconoCamion size={22} /> <span>Envío local en Aguascalientes · <strong className="cifra-mono">{dinero(SITIO.costoEnvioLocal)}</strong></span></li>
              <li><IconoUbicacion size={22} /> <span>Recolección en punto acordado · <strong>sin costo</strong></span></li>
            </ul>
          )}
        </div>
      </div>

      <section className="seccion" aria-labelledby="titulo-incluye">
        <h2 id="titulo-incluye">Qué incluye</h2>
        <ul className="detalle-secciones">
          {articulo.incluye.map((texto, i) => (
            <li key={texto} className="incluye-tarjeta"><span className="paso-num">{String(i + 1).padStart(2, '0')}</span><h3>{texto}</h3></li>
          ))}
          {articulo.duracion_min && <li className="incluye-tarjeta"><span className="paso-num">DURACIÓN</span><h3>{articulo.duracion_min} minutos</h3></li>}
          {articulo.cupo_maximo && articulo.cupo_maximo > 1 && <li className="incluye-tarjeta"><span className="paso-num">CUPO</span><h3>Hasta {articulo.cupo_maximo} participantes</h3></li>}
          <li className="incluye-tarjeta incluye-oscura">
            <span className="paso-num">TU APORTACIÓN</span>
            <h3>{articulo.tipo === 'aportacion' ? 'El 100% va a talleres' : `El ${articulo.porcentaje_aportacion}% va a talleres`}</h3>
            <p>Se destina a talleres gratuitos de seguridad digital en colonias de Aguascalientes.</p>
          </li>
        </ul>
      </section>

      {c && (
        <>
          <section className="seccion" aria-labelledby="titulo-beneficios">
            <h2 id="titulo-beneficios">Beneficios</h2>
            <ul className="detalle-secciones">
              {c.beneficios.map((b) => (
                <li key={b.titulo} className="incluye-tarjeta"><h3>{b.titulo}</h3><p>{b.texto}</p></li>
              ))}
            </ul>
          </section>

          <section className="seccion detalle-texto" aria-labelledby="titulo-para-quien">
            <h2 id="titulo-para-quien">Para quién es</h2>
            <p>{c.paraQuien}</p>
            <h2 id="titulo-preguntas">Preguntas frecuentes</h2>
            {c.preguntas.map((q) => (
              <div key={q.p} className="pregunta">
                <h3>{q.p}</h3>
                <p>{q.r}</p>
              </div>
            ))}
            <p className="enlace-guia">¿Quieres empezar hoy mismo? Lee la guía gratuita <Link href="/guia-contra-fraudes">cómo bloquear llamadas de números desconocidos y evitar fraudes</Link>.</p>
          </section>
        </>
      )}

      <Compartir ruta={`/tienda/${articulo.slug}`} texto={c?.titulo ?? articulo.nombre} />

      <section className="seccion" aria-labelledby="titulo-relacionados">
        <h2 id="titulo-relacionados">También te puede interesar</h2>
        <div className="rejilla">
          {otros.map((a) => <TarjetaArticulo key={a.id} articulo={a} />)}
        </div>
      </section>
    </>
  );
}

// Sin <Suspense> ni pantalla de carga: las fichas se generan al compilar (generateStaticParams)
// con datos en caché, así el H1 y todo el texto van en el HTML inicial y los ve cualquier buscador,
// aunque no ejecute JavaScript.
export default function DetalleArticulo(props: PageProps<'/tienda/[slug]'>) {
  return (
    <div className="contenedor pagina">
      <ContenidoDetalle params={props.params} />
    </div>
  );
}
