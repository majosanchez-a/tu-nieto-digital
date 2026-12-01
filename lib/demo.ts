import type { Articulo } from './tipos';

// Datos de DEMOSTRACIÓN: los mismos de los scripts 03_datos_de_prueba.sql y 04_catalogo_ampliado.sql.
// Solo se usan cuando Supabase no está configurado (por ejemplo, al revisar el código sin llaves).
export const ARTICULOS_DEMO: Articulo[] = [
  {
    id: 'demo-kit', slug: 'kit-tu-nieto-digital', nombre: 'Kit Tu Nieto Digital', tipo: 'producto', categoria: 'familia',
    descripcion: 'Material para reconocer y evitar estafas por WhatsApp, llamadas y redes sociales.',
    incluye: ['Guía impresa con las reglas clave', 'Tarjetas para practicar «¿Es estafa o no?»', 'Acceso al curso en línea', 'Código QR de acceso'],
    precio: 400, precio_minimo: null, duracion_min: null, cupo_maximo: null, porcentaje_aportacion: 30,
    variantes: [{ id: 'demo-android', nombre: 'Android', existencias: 10 }, { id: 'demo-iphone', nombre: 'iPhone', existencias: 10 }],
    horarios: [],
  },
  {
    id: 'demo-kit-familiar', slug: 'kit-familiar', nombre: 'Kit familiar (2 guías)', tipo: 'producto', categoria: 'familia',
    descripcion: 'Dos kits en una sola compra para proteger a papá y mamá, o a los dos abuelos, aunque usen celulares distintos.',
    incluye: ['Dos guías impresas con las reglas clave', 'Dos juegos de tarjetas «¿Es estafa o no?»', 'Acceso al curso en línea para dos personas', 'Dos códigos QR de acceso'],
    precio: 700, precio_minimo: null, duracion_min: null, cupo_maximo: null, porcentaje_aportacion: 30,
    variantes: [{ id: 'demo-kf-a', nombre: 'Android', existencias: 6 }, { id: 'demo-kf-ai', nombre: 'Android + iPhone', existencias: 4 }, { id: 'demo-kf-i', nombre: 'iPhone', existencias: 6 }],
    horarios: [],
  },
  {
    id: 'demo-guia', slug: 'guia-impresa-adicional', nombre: 'Guía impresa adicional', tipo: 'producto', categoria: 'familia',
    descripcion: 'Una guía extra en letra grande para otro familiar o para tenerla junto al teléfono de la casa.',
    incluye: ['Guía impresa en letra grande', 'Las reglas clave para reconocer estafas', 'Código QR de acceso al curso'],
    precio: 150, precio_minimo: null, duracion_min: null, cupo_maximo: null, porcentaje_aportacion: 30,
    variantes: [{ id: 'demo-g-a', nombre: 'Android', existencias: 15 }, { id: 'demo-g-i', nombre: 'iPhone', existencias: 15 }],
    horarios: [],
  },
  {
    id: 'demo-sesion', slug: 'sesion-personalizada', nombre: 'Sesión personalizada', tipo: 'servicio', categoria: 'familia',
    descripcion: 'Configuramos su celular y le enseñamos, a domicilio o por videollamada.',
    incluye: ['Configuración de seguridad del celular', 'Práctica con el simulador'],
    precio: 350, precio_minimo: null, duracion_min: 60, cupo_maximo: 1, porcentaje_aportacion: 30, variantes: [],
    horarios: [
      { id: 'demo-h1', inicio: '2026-12-09T16:00:00Z', fin: '2026-12-09T17:00:00Z', modalidad: 'domicilio' },
      { id: 'demo-h2', inicio: '2026-12-09T18:00:00Z', fin: '2026-12-09T19:00:00Z', modalidad: 'videollamada' },
      { id: 'demo-h3', inicio: '2026-12-16T16:00:00Z', fin: '2026-12-16T17:00:00Z', modalidad: 'domicilio' },
      { id: 'demo-h4', inicio: '2026-12-16T18:00:00Z', fin: '2026-12-16T19:00:00Z', modalidad: 'videollamada' },
    ],
  },
  {
    id: 'demo-paquete', slug: 'paquete-tres-sesiones', nombre: 'Paquete de 3 sesiones', tipo: 'servicio', categoria: 'familia',
    descripcion: 'Tres sesiones de una hora para configurar el celular, practicar con el simulador y resolver dudas de seguimiento.',
    incluye: ['Tres sesiones de 60 minutos', 'Configuración de seguridad del celular', 'Práctica con el simulador', 'Seguimiento de dudas por WhatsApp entre sesiones'],
    precio: 900, precio_minimo: null, duracion_min: 60, cupo_maximo: 1, porcentaje_aportacion: 30,
    variantes: [{ id: 'demo-p-d', nombre: 'A domicilio', existencias: 4 }, { id: 'demo-p-v', nombre: 'Por videollamada', existencias: 6 }],
    horarios: [],
  },
  {
    id: 'demo-taller', slug: 'taller-para-empresas', nombre: 'Taller para empresas', tipo: 'servicio', categoria: 'empresa',
    descripcion: 'Capacitación en seguridad digital en las instalaciones del cliente.',
    incluye: ['Taller presencial', 'Material para participantes'],
    precio: 3000, precio_minimo: null, duracion_min: 120, cupo_maximo: 20, porcentaje_aportacion: 30, variantes: [], horarios: [],
  },
  {
    id: 'demo-taller-amp', slug: 'taller-para-empresas-ampliado', nombre: 'Taller para empresas ampliado', tipo: 'servicio', categoria: 'empresa',
    descripcion: 'Capacitación de tres horas para grupos grandes, con práctica por equipos en las instalaciones del cliente.',
    incluye: ['Taller presencial de 3 horas', 'Material para cada participante', 'Práctica por equipos con el simulador', 'Resumen de resultados del cuestionario antes y después'],
    precio: 5000, precio_minimo: null, duracion_min: 180, cupo_maximo: 40, porcentaje_aportacion: 30, variantes: [], horarios: [],
  },
  {
    id: 'demo-regala', slug: 'regala-un-taller', nombre: 'Regala un taller', tipo: 'aportacion', categoria: 'comunidad',
    descripcion: 'Patrocinio total o parcial de un taller gratuito en una colonia.',
    incluye: ['Aportación directa a talleres comunitarios'],
    precio: null, precio_minimo: 100, duracion_min: null, cupo_maximo: null, porcentaje_aportacion: 100, variantes: [], horarios: [],
  },
];
