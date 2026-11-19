import type { Articulo, Categoria, Horario } from './tipos';

const pesos = new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN', maximumFractionDigits: 0 });
export const dinero = (n: number) => pesos.format(n);

export function precioVisible(a: Pick<Articulo, 'precio' | 'precio_minimo'>) {
  if (a.precio != null) return dinero(a.precio);
  return `Desde ${dinero(a.precio_minimo ?? 0)}`;
}

export const aportacionDe = (precio: number, porcentaje: number) => Math.round((precio * porcentaje) / 100);

// La categoría viene de la base de datos (columna "categoria", script 04).
export const categoriaDe = (a: Pick<Articulo, 'categoria'>): Categoria => a.categoria;

export const CATEGORIA_CORTA: Record<Categoria, string> = { familia: 'Familia', empresa: 'Empresas', comunidad: 'Comunidad' };

export const CATEGORIAS: { clave: Categoria; nombre: string; descripcion: string }[] = [
  { clave: 'familia', nombre: 'Para mi familia', descripcion: 'Kit y sesiones para proteger a tus papás y abuelos.' },
  { clave: 'empresa', nombre: 'Para mi empresa', descripcion: 'Talleres para tu equipo o tus clientes mayores.' },
  { clave: 'comunidad', nombre: 'Apoyar a la comunidad', descripcion: 'Patrocina un taller gratuito en una colonia.' },
];

const MODALIDAD: Record<Horario['modalidad'], string> = {
  domicilio: 'a domicilio',
  videollamada: 'por videollamada',
  instalaciones_cliente: 'en tus instalaciones',
};

export function textoHorario(h: Horario) {
  const fecha = new Date(h.inicio).toLocaleString('es-MX', {
    weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', timeZone: 'America/Mexico_City',
  });
  return `${fecha} · ${MODALIDAD[h.modalidad]}`;
}

export const etiquetaTipo: Record<Articulo['tipo'], string> = {
  producto: 'Producto físico',
  servicio: 'Servicio',
  aportacion: 'Aportación',
};

// Imagen local y texto alternativo por artículo (la columna imagen_url aún está vacía en la base).
export const IMAGENES: Record<string, { src: string; alt: string }> = {
  'kit-tu-nieto-digital': { src: '/productos/kit-seguridad-digital-adultos-mayores.png', alt: 'Kit Tu Nieto Digital: guía impresa, tarjetas de práctica y celular protegido con un escudo' },
  'kit-familiar': { src: '/productos/kit-familiar-dos-guias-seguridad-digital.png', alt: 'Kit familiar: dos guías impresas y dos celulares protegidos, uno Android y uno iPhone' },
  'guia-impresa-adicional': { src: '/productos/guia-impresa-adicional-letra-grande.png', alt: 'Guía impresa adicional en letra grande junto a un teléfono de casa' },
  'sesion-personalizada': { src: '/productos/sesion-personalizada-celular-en-casa.png', alt: 'Sesión personalizada: un nieto configura el celular de su abuela en casa' },
  'paquete-tres-sesiones': { src: '/productos/paquete-tres-sesiones-seguimiento.png', alt: 'Paquete de 3 sesiones: calendario con tres sesiones marcadas y un celular protegido' },
  'taller-para-empresas': { src: '/productos/taller-seguridad-digital-para-empresas.png', alt: 'Taller para empresas: grupo aprendiendo seguridad digital frente a una pantalla' },
  'taller-para-empresas-ampliado': { src: '/productos/taller-ampliado-grupos-grandes-empresas.png', alt: 'Taller ampliado: auditorio con un grupo grande practicando por equipos' },
  'regala-un-taller': { src: '/productos/regala-un-taller-comunitario.png', alt: 'Regala un taller: corazón sobre una colonia que recibe un taller gratuito' },
};
export const imagenDe = (slug: string) => IMAGENES[slug] ?? { src: '/productos/kit-seguridad-digital-adultos-mayores.png', alt: 'Artículo de Tu Nieto Digital' };

/** Precio usado para ordenar: el fijo o, en aportaciones, el mínimo. */
export const precioOrden = (a: Pick<Articulo, 'precio' | 'precio_minimo'>) => a.precio ?? a.precio_minimo ?? 0;

/** Disponibilidad visible de un artículo. Sale de la base: existencias, cupos u horarios libres. */
export function disponibilidadDe(a: Pick<Articulo, 'tipo' | 'variantes' | 'horarios'>): { texto: string; hay: boolean } {
  const total = a.variantes.reduce((s, v) => s + v.existencias, 0);
  if (a.tipo === 'producto') return total > 0 ? { texto: `Disponible · ${total} piezas`, hay: true } : { texto: 'Agotado', hay: false };
  if (a.tipo === 'aportacion') return { texto: 'Siempre disponible', hay: true };
  if (a.variantes.length > 0) return total > 0 ? { texto: `${total} cupos este mes`, hay: true } : { texto: 'Sin cupo este mes', hay: false };
  if (a.horarios.length > 0) return { texto: `${a.horarios.length} ${a.horarios.length === 1 ? 'horario disponible' : 'horarios disponibles'}`, hay: true };
  return { texto: 'Fecha a convenir según agenda', hay: true };
}

/** Nombre del selector de variantes: versión para productos, modalidad para servicios. */
export const nombreVariante = (tipo: Articulo['tipo']) => (tipo === 'producto' ? 'Versión' : 'Modalidad');
