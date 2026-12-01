import Link from 'next/link';
import type { Metadata } from 'next';
import { og } from '@/lib/seo';
import { Migas } from '@/components/Migas';

// Página para la búsqueda «talleres gratuitos para adultos mayores» (y su variante local en Aguascalientes).
// Antes era una sección de «Cómo funciona»; ahora tiene su propia URL y «Cómo funciona» enlaza aquí.
const DESCRIPCION = 'Talleres gratuitos de seguridad digital para adultos mayores en colonias de Aguascalientes: fraudes por llamada y WhatsApp. Los financia la tienda solidaria.';

export const metadata: Metadata = {
  title: { absolute: 'Talleres gratuitos para adultos mayores en Aguascalientes' },
  description: DESCRIPCION,
  alternates: { canonical: '/talleres' },
  openGraph: og({ title: 'Talleres gratuitos para adultos mayores en Aguascalientes', description: DESCRIPCION, url: '/talleres' }),
};

export default function Talleres() {
  return (
    <div className="contenedor pagina pagina-texto">
      <Migas migas={[{ nombre: 'Inicio', ruta: '/' }, { nombre: 'Talleres gratuitos', ruta: '/talleres' }]} />
      <p className="sobretitulo">Aguascalientes</p>
      <h1>Talleres gratuitos de seguridad digital para adultos mayores</h1>
      <p className="subtitulo">Con una parte de cada compra en la tienda llevamos talleres gratuitos a colonias de Aguascalientes, para que los adultos mayores reconozcan los fraudes por llamada y por WhatsApp y salgan con su celular mejor protegido.</p>

      <h2>Qué se ve en el taller</h2>
      <p>Junto con un aliado local explicamos los fraudes más comunes y configuramos la seguridad de cada celular.</p>
      <ul className="pasos-lista">
        <li><strong>Fraudes por llamada:</strong> falso familiar, falso banco y extorsión.</li>
        <li><strong>Fraudes por mensaje:</strong> enlaces sospechosos, premios falsos y robo de cuenta con código.</li>
        <li><strong>Celular configurado:</strong> verificación en dos pasos de WhatsApp y llamadas de desconocidos silenciadas.</li>
      </ul>
      <p>Los pasos para hacerlo en casa están en nuestra <Link href="/guia-contra-fraudes">guía para bloquear llamadas de números desconocidos y evitar fraudes</Link>.</p>

      <h2>Dónde se imparten</h2>
      <p>En centros comunitarios, parroquias, grupos del DIF y comités vecinales de Aguascalientes que prestan el espacio y convocan a los asistentes.</p>

      <h2>Cómo medimos lo aprendido</h2>
      <p>Cada asistente contesta un cuestionario anónimo antes y después del taller. Los resultados por zona se publicarán en el mapa de impacto.</p>

      <h2>Cómo se financian</h2>
      <p>El 30 % de cada venta de kits, clases y talleres para empresas se registra para el siguiente taller gratuito, y el 100 % de lo que se aporta con <Link href="/tienda/regala-un-taller">Regala un taller</Link>. Antes de pagar, cada artículo muestra cuánto de la compra va a la comunidad.</p>

      <h2>Preguntas frecuentes</h2>
      <h3>¿Cuánto cuesta asistir?</h3>
      <p>Nada. El taller es gratuito para los asistentes.</p>
      <h3>¿Quién puede asistir?</h3>
      <p>Adultos mayores de la colonia donde se organiza el taller. El centro comunitario o grupo que presta el espacio hace la convocatoria.</p>
      <h3>¿Se cobra dinero real en la tienda?</h3>
      <p>Todavía no. Tu Nieto Digital es un proyecto escolar y el pago está en modo de demostración.</p>

      <div className="acciones">
        <Link href="/tienda/regala-un-taller" className="boton boton-principal">Regalar un taller</Link>
        <Link href="/tienda" className="boton boton-secundario">Ver la tienda</Link>
      </div>
    </div>
  );
}
