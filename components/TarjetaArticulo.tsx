import Image from 'next/image';
import Link from 'next/link';
import type { Articulo } from '@/lib/tipos';
import { CATEGORIA_CORTA, aportacionDe, dinero, disponibilidadDe, imagenDe } from '@/lib/formato';

// Etiqueta corta y botón según el tipo de artículo (todos llevan al detalle, donde se elige versión, modalidad, horario o monto).
function etiquetaDe(a: Articulo) {
  const cat = CATEGORIA_CORTA[a.categoria];
  if (a.tipo === 'producto') return `${cat} · Producto físico`;
  if (a.tipo === 'aportacion') return `${cat} · Aportación`;
  if (a.cupo_maximo && a.cupo_maximo > 1) return `${cat} · Hasta ${a.cupo_maximo} personas`;
  return `${cat} · Servicio`;
}
function accionDe(a: Articulo) {
  if (a.tipo === 'aportacion') return 'Aportar';
  if (a.variantes.length > 0) return a.tipo === 'producto' ? 'Elegir versión' : 'Elegir modalidad';
  if (a.horarios.length > 0) return 'Elegir horario';
  return 'Ver detalle';
}

export function TarjetaArticulo({ articulo, prioridad = false }: { articulo: Articulo; prioridad?: boolean }) {
  const img = imagenDe(articulo.slug);
  const aporte = articulo.precio != null ? aportacionDe(articulo.precio, articulo.porcentaje_aportacion) : null;
  const disp = disponibilidadDe(articulo);
  return (
    <article className="tarjeta">
      <Link href={`/tienda/${articulo.slug}`} className="tarjeta-imagen" tabIndex={-1} aria-hidden="true">
        <Image src={img.src} alt="" width={600} height={450} priority={prioridad} sizes="(max-width: 700px) 100vw, 300px" />
      </Link>
      <div className="tarjeta-cuerpo">
        <span className={`etiqueta ${articulo.tipo === 'aportacion' ? 'etiqueta-aporte' : ''}`}>{etiquetaDe(articulo)}</span>
        <h3><Link href={`/tienda/${articulo.slug}`}>{articulo.nombre}</Link></h3>
        <p>{articulo.descripcion}</p>
        <p className={`tarjeta-disponible ${disp.hay ? '' : 'sin-disponibilidad'}`}>{disp.texto}</p>
        <div className="tarjeta-pie">
          <p className="precio">{articulo.precio != null ? dinero(articulo.precio) : <><small>desde </small>{dinero(articulo.precio_minimo ?? 0)}</>}</p>
          <p className="aporte">{aporte != null ? `${dinero(aporte)} a talleres` : '100% a talleres'}</p>
        </div>
        <Link href={`/tienda/${articulo.slug}`} className="tarjeta-cta" aria-label={`${accionDe(articulo)}: ${articulo.nombre}`}>{accionDe(articulo)}</Link>
      </div>
    </article>
  );
}
