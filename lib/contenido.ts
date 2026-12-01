// Contenido SEO de cada artículo (Entregable 3). Cada página apunta a una búsqueda principal de la
// matriz keyword → URL, sin que dos páginas compitan por la misma. Todo lo que se afirma aquí es visible
// en la página y coincide con el catálogo: precio, duración, cupo y entrega salen de la base.

export type Pregunta = { p: string; r: string };
export type ContenidoArticulo = {
  /** Título del documento (≤ 60 caracteres, sin repetir la marca si no cabe). */
  titulo: string;
  /** Meta descripción (120–160 caracteres). */
  descripcion: string;
  /** Búsqueda principal a la que responde la página; se muestra arriba del H1. */
  lema: string;
  beneficios: { titulo: string; texto: string }[];
  paraQuien: string;
  preguntas: Pregunta[];
};

export const CONTENIDO: Record<string, ContenidoArticulo> = {
  'kit-tu-nieto-digital': {
    titulo: 'Guía de seguridad digital para adultos mayores · Kit',
    descripcion: 'Kit con guía impresa, tarjetas de práctica y curso en línea para que tus papás y abuelos reconozcan fraudes por WhatsApp y llamadas. Versión Android o iPhone.',
    lema: 'Guía de seguridad digital para adultos mayores',
    beneficios: [
      { titulo: 'Consulta a la mano', texto: 'La guía impresa se queda junto al teléfono para revisarla cuando llegue un mensaje o una llamada sospechosa.' },
      { titulo: 'Práctica sin riesgo', texto: 'Las tarjetas «¿Es estafa o no?» enseñan a distinguir un fraude antes de que llegue uno real.' },
      { titulo: 'Un regalo con propósito', texto: 'Una parte de la compra financia talleres gratuitos para adultos mayores en Aguascalientes.' },
    ],
    paraQuien: 'Para hijos y nietos que buscan un regalo útil para sus papás o abuelos, y para adultos mayores que ya usan WhatsApp y quieren reconocer llamadas y mensajes falsos. Se elige la versión según el celular de quien lo va a usar.',
    preguntas: [
      { p: '¿Qué versión elijo?', r: 'La del celular de quien lo va a usar: Android (Samsung, Motorola, Xiaomi y otras marcas) o iPhone. Las instrucciones de la guía cambian según el sistema.' },
      { p: '¿Cómo llega el kit?', r: 'Con envío local en Aguascalientes o recolección sin costo en un punto acordado; ambas opciones se eligen al finalizar la compra.' },
      { p: '¿Y si son dos personas?', r: 'El Kit familiar trae dos guías, dos juegos de tarjetas y acceso al curso para dos personas, y cuesta menos que dos kits por separado.' },
    ],
  },
  'kit-familiar': {
    titulo: 'Regalo para abuelos y papás: kit de seguridad digital',
    descripcion: 'Kit familiar con dos guías impresas, dos juegos de tarjetas y curso en línea: un regalo útil para proteger a papá y mamá de fraudes por WhatsApp y llamadas.',
    lema: 'Regalo para abuelos y papás',
    beneficios: [
      { titulo: 'Dos personas, un pedido', texto: 'Cada quien tiene su guía y sus tarjetas, y los dos entran al curso en línea con su propio código QR.' },
      { titulo: 'Celulares distintos', texto: 'Hay versión Android, iPhone o Android + iPhone, para cuando cada uno usa un sistema diferente.' },
      { titulo: 'Cuesta menos que dos kits', texto: 'Dos kits sueltos suman más que el kit familiar, y una parte de la compra va a talleres gratuitos.' },
    ],
    paraQuien: 'Para regalar a una pareja de abuelos o a papá y mamá que usan WhatsApp todos los días, aunque uno tenga Android y el otro iPhone.',
    preguntas: [
      { p: '¿En qué se diferencia del Kit Tu Nieto Digital?', r: 'Trae todo por duplicado: dos guías, dos juegos de tarjetas y acceso al curso para dos personas.' },
      { p: '¿Puedo combinar Android e iPhone?', r: 'Sí. Al elegir la versión, selecciona «Android + iPhone».' },
      { p: '¿Cómo llega?', r: 'Con envío local en Aguascalientes o recolección sin costo en un punto acordado.' },
    ],
  },
  'guia-impresa-adicional': {
    titulo: 'Guía impresa en letra grande para usar el celular',
    descripcion: 'Guía impresa en letra grande con las reglas clave para reconocer estafas por WhatsApp y llamadas, para otro familiar o para el teléfono de casa.',
    lema: 'Guía para usar el celular con seguridad',
    beneficios: [
      { titulo: 'Letra grande', texto: 'Pensada para leerse sin esfuerzo, con las reglas clave para reconocer una estafa.' },
      { titulo: 'Para otro familiar', texto: 'Ideal para la tía, el abuelo o quien viva en la misma casa y también use el celular.' },
      { titulo: 'Acceso al curso', texto: 'Incluye el código QR para entrar al curso en línea.' },
    ],
    paraQuien: 'Para familias que ya tienen un kit y quieren una guía más, o para tener las reglas a la vista junto al teléfono de la casa.',
    preguntas: [
      { p: '¿Necesito comprar el kit primero?', r: 'No es obligatorio, pero está pensada como complemento del kit: no trae las tarjetas de práctica.' },
      { p: '¿Hay versión para iPhone?', r: 'Sí, se elige Android o iPhone antes de añadirla al carrito.' },
    ],
  },
  'sesion-personalizada': {
    titulo: 'Clases de celular para adultos mayores en Aguascalientes',
    descripcion: 'Clase de celular de una hora para adultos mayores, a domicilio en Aguascalientes o por videollamada: configuramos su seguridad y practicamos con el simulador.',
    lema: 'Clases de celular para adultos mayores',
    beneficios: [
      { titulo: 'A su ritmo y en su casa', texto: 'Una hora para resolver sus dudas con su propio celular, a domicilio o por videollamada.' },
      { titulo: 'Celular configurado', texto: 'Activamos la verificación en dos pasos de WhatsApp y silenciamos las llamadas de desconocidos.' },
      { titulo: 'Práctica real', texto: 'Con el simulador «¿Es estafa o no?» reconoce las señales de un fraude sin ponerse en riesgo.' },
    ],
    paraQuien: 'Para adultos mayores que prefieren aprender en persona y para familias que no tienen tiempo o viven lejos para enseñarles.',
    preguntas: [
      { p: '¿Cuánto dura la clase?', r: '60 minutos.' },
      { p: '¿Dónde se da?', r: 'A domicilio en Aguascalientes o por videollamada. El horario y la modalidad se eligen al comprar.' },
      { p: '¿Y si necesita más de una clase?', r: 'El Paquete de 3 sesiones incluye seguimiento entre sesiones y cuesta menos que tres sesiones sueltas.' },
    ],
  },
  'paquete-tres-sesiones': {
    titulo: 'Curso de celular para adultos mayores (3 sesiones)',
    descripcion: 'Curso de celular en tres sesiones de una hora para adultos mayores, a domicilio en Aguascalientes o por videollamada: configuración, práctica y seguimiento.',
    lema: 'Curso de celular para adultos mayores',
    beneficios: [
      { titulo: 'Aprendizaje por etapas', texto: 'Primero se configura el celular, luego se practica y al final se resuelven las dudas que surgieron.' },
      { titulo: 'Seguimiento por WhatsApp', texto: 'Entre una sesión y otra puede escribirnos sus dudas.' },
      { titulo: 'Más barato que por separado', texto: 'Tres sesiones sueltas cuestan más que el paquete.' },
    ],
    paraQuien: 'Para adultos mayores que empiezan a usar el celular o que quieren reforzar lo aprendido con calma, en varias visitas.',
    preguntas: [
      { p: '¿Cómo se agendan las sesiones?', r: 'La fecha se acuerda contigo por WhatsApp después de confirmar el pedido.' },
      { p: '¿Puede ser por videollamada?', r: 'Sí: al comprar eliges «A domicilio» o «Por videollamada».' },
    ],
  },
  'taller-para-empresas': {
    titulo: 'Taller de ciberseguridad para empresas en Aguascalientes',
    descripcion: 'Taller de seguridad digital de dos horas en tu empresa para hasta 20 personas: cómo reconocer fraudes por WhatsApp y llamadas. Parte del pago va a talleres.',
    lema: 'Taller de ciberseguridad para empresas',
    beneficios: [
      { titulo: 'En tus instalaciones', texto: 'Llevamos el taller y el material a tu empresa, sin que tu equipo tenga que trasladarse.' },
      { titulo: 'Prevención de fraudes', texto: 'Tu equipo aprende a reconocer las estafas más comunes por mensaje y por llamada.' },
      { titulo: 'Impacto social', texto: 'Una parte del pago se convierte en talleres gratuitos para adultos mayores.' },
    ],
    paraQuien: 'Para empresas y áreas de recursos humanos que quieren capacitar a su equipo, o a sus clientes adultos mayores, en prevención de fraudes digitales.',
    preguntas: [
      { p: '¿Cuánto dura y para cuántas personas es?', r: 'Dos horas, para hasta 20 participantes. Para grupos de hasta 40 está el Taller para empresas ampliado.' },
      { p: '¿Cuándo se imparte?', r: 'La fecha se acuerda según la agenda después de registrar el pedido.' },
    ],
  },
  'taller-para-empresas-ampliado': {
    titulo: 'Capacitación en ciberseguridad para empleados (hasta 40)',
    descripcion: 'Capacitación de tres horas en seguridad digital para hasta 40 empleados, con práctica por equipos y resumen del cuestionario antes y después del taller.',
    lema: 'Capacitación en ciberseguridad para empleados',
    beneficios: [
      { titulo: 'Grupos grandes', texto: 'Hasta 40 participantes en una misma sesión de tres horas.' },
      { titulo: 'Práctica por equipos', texto: 'Los equipos resuelven casos con el simulador.' },
      { titulo: 'Resultados medibles', texto: 'Recibes un resumen del cuestionario que contestan antes y después del taller.' },
    ],
    paraQuien: 'Para empresas con equipos numerosos que necesitan capacitar a varias áreas a la vez con un menor costo por persona.',
    preguntas: [
      { p: '¿Qué cambia frente al taller de 20 personas?', r: 'Dura tres horas en lugar de dos, admite hasta 40 personas, incluye práctica por equipos y el costo por persona es menor.' },
      { p: '¿Cuándo se imparte?', r: 'La fecha se acuerda según la agenda después de registrar el pedido.' },
    ],
  },
  'regala-un-taller': {
    titulo: 'Regala un taller gratuito para adultos mayores',
    descripcion: 'Aporta desde $100 para llevar un taller gratuito de seguridad digital a adultos mayores de una colonia de Aguascalientes. El 100 % se destina a talleres.',
    lema: 'Apoya los talleres gratuitos',
    beneficios: [
      { titulo: 'Todo va a talleres', texto: 'El 100 % de tu aportación se destina a talleres gratuitos de seguridad digital.' },
      { titulo: 'Tú eliges el monto', texto: 'Desde $100, con montos sugeridos o la cantidad que prefieras.' },
      { titulo: 'Sin comprar un producto', texto: 'Puedes apoyar aunque tu familia no necesite el kit ni una sesión.' },
    ],
    paraQuien: 'Para quien quiere apoyar a adultos mayores de su ciudad aunque no necesite comprar un producto.',
    preguntas: [
      { p: '¿Dónde se dan los talleres?', r: 'En centros comunitarios, parroquias, grupos del DIF y comités vecinales de Aguascalientes que prestan el espacio.' },
      { p: '¿Cuál es el monto mínimo?', r: '$100.' },
    ],
  },
};
