import Link from 'next/link';
import type { Metadata } from 'next';
import { og } from '@/lib/seo';
import { SITIO } from '@/lib/sitio';
import { Migas } from '@/components/Migas';
import { JsonLd } from '@/components/JsonLd';
import { Compartir } from '@/components/Compartir';

// Página de contenido para las búsquedas informativas del estudio de palabras clave (Entregable 2):
// «cómo bloquear llamadas de números desconocidos», «fraudes telefónicos», «estafas/fraude por whatsapp»,
// «verificación en dos pasos whatsapp» y «cómo proteger mi whatsapp». Pasos revisados en la ayuda oficial
// de Apple, Google y WhatsApp el 30 de noviembre de 2026 (ver «Fuentes»).
const TITULO = 'Cómo bloquear llamadas de números desconocidos y evitar fraudes';
const DESCRIPCION = 'Guía paso a paso para silenciar llamadas de desconocidos en iPhone, Android y WhatsApp, activar la verificación en dos pasos y reconocer un fraude telefónico.';
const ACTUALIZADA = '2026-11-30';

export const metadata: Metadata = {
  title: { absolute: 'Cómo bloquear llamadas de números desconocidos | Guía' },
  description: DESCRIPCION,
  alternates: { canonical: '/guia-contra-fraudes' },
  openGraph: og({ title: TITULO, description: DESCRIPCION, url: '/guia-contra-fraudes', type: 'article' }),
};

export default function GuiaContraFraudes() {
  return (
    <div className="contenedor pagina pagina-texto">
      <JsonLd datos={{
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: TITULO,
        description: DESCRIPCION,
        inLanguage: 'es-MX',
        datePublished: ACTUALIZADA,
        dateModified: ACTUALIZADA,
        author: { '@type': 'Organization', name: SITIO.nombre, url: SITIO.url },
        publisher: { '@type': 'Organization', name: SITIO.nombre, url: SITIO.url },
        mainEntityOfPage: `${SITIO.url}/guia-contra-fraudes`,
      }} />
      <Migas migas={[{ nombre: 'Inicio', ruta: '/' }, { nombre: 'Guía contra fraudes', ruta: '/guia-contra-fraudes' }]} />

      <p className="sobretitulo">Guía gratuita</p>
      <h1>{TITULO}</h1>
      <p className="subtitulo">Los fraudes telefónicos y por WhatsApp empiezan casi siempre con una llamada o un mensaje de un número que no conoces. Estos ajustes tardan unos minutos y le quitan esa puerta de entrada al celular de tus papás o abuelos.</p>
      <p className="actualizado">Actualizada el 30 de noviembre de 2026 · Equipo de Tu Nieto Digital</p>

      <h2>Cómo bloquear llamadas de números desconocidos</h2>
      <p>Silenciar no es lo mismo que bloquear un contacto: las llamadas de números que no están en la agenda dejan de sonar, pero quedan registradas para revisarlas después. Así nadie se pierde una llamada importante y los estafadores no consiguen hablar en el momento.</p>
      <ul className="guia-pasos">
        <li>
          <h3>En iPhone</h3>
          <ol>
            <li>Abre <span className="ruta">Configuración</span> y toca <span className="ruta">Apps</span>.</li>
            <li>Entra a <span className="ruta">Teléfono</span>.</li>
            <li>En <span className="ruta">Filtrar números desconocidos</span>, elige <span className="ruta">Silenciar</span>.</li>
          </ol>
          <p>Las llamadas se van al buzón de voz. En versiones anteriores de iOS la opción está en Configuración › Teléfono › Silenciar llamadas de números desconocidos.</p>
        </li>
        <li>
          <h3>En Android (app Teléfono de Google)</h3>
          <ol>
            <li>Abre la app <span className="ruta">Teléfono</span> y toca <span className="ruta">Más</span> (los tres puntos).</li>
            <li>Entra a <span className="ruta">Configuración</span> › <span className="ruta">Números bloqueados</span>.</li>
            <li>Activa <span className="ruta">Desconocido</span>.</li>
          </ol>
          <p>Esto bloquea los números privados o sin identificar. Los nombres cambian según la marca del celular: en algunos modelos la opción se llama «Bloquear números desconocidos o privados».</p>
        </li>
        <li>
          <h3>En WhatsApp</h3>
          <ol>
            <li>Abre <span className="ruta">Ajustes</span> (o Configuración).</li>
            <li>Entra a <span className="ruta">Privacidad</span> › <span className="ruta">Llamadas</span>.</li>
            <li>Activa <span className="ruta">Silenciar las llamadas de números desconocidos</span>.</li>
          </ol>
          <p>Las llamadas siguen apareciendo en la lista de llamadas, pero ya no suenan.</p>
        </li>
      </ul>

      <h2>Cómo proteger tu WhatsApp</h2>
      <h3>Activa la verificación en dos pasos</h3>
      <p>Es un PIN de seis dígitos que WhatsApp pide al registrar tu número en otro teléfono. Si alguien consigue tu código por SMS, sin el PIN no puede quedarse con la cuenta.</p>
      <ol className="pasos-lista">
        <li>Abre <span className="ruta">Ajustes</span> › <span className="ruta">Cuenta</span> › <span className="ruta">Verificación en dos pasos</span>.</li>
        <li>Toca <span className="ruta">Activar</span> y crea un PIN que puedas recordar.</li>
        <li>Agrega un correo electrónico para recuperar el PIN si lo olvidas.</li>
      </ol>
      <h3>Nunca compartas el código que te llega por mensaje</h3>
      <p>El robo de cuenta de WhatsApp casi siempre empieza con un mensaje del tipo «te mandé un código por error, ¿me lo pasas?». Ese código sirve para abrir tu cuenta en otro celular: ni WhatsApp, ni tu banco, ni un familiar te lo van a pedir.</p>

      <h2>Señales de un fraude telefónico o por WhatsApp</h2>
      <ul className="pasos-lista">
        <li><strong>Prisa.</strong> Te piden decidir o pagar en ese momento, sin tiempo para consultar con nadie.</li>
        <li><strong>Un familiar en problemas.</strong> Alguien dice ser tu hijo o tu nieto, «con otro número», y pide dinero urgente.</li>
        <li><strong>Premios que no pediste.</strong> Para recibirlos hay que pagar un envío o un trámite.</li>
        <li><strong>Datos y códigos.</strong> Piden tu NIP, tu número de tarjeta o el código que te llegó por mensaje.</li>
        <li><strong>Enlaces raros.</strong> Direcciones que imitan a un banco o a una tienda, con letras o números de más.</li>
      </ul>

      <h2>Qué hacer si recibes una extorsión telefónica</h2>
      <ol className="pasos-lista">
        <li><strong>Cuelga.</strong> No des nombres, direcciones ni datos de tu familia.</li>
        <li><strong>Llama tú</strong> al familiar del que te hablaron, a su número de siempre.</li>
        <li><strong>Avisa</strong> al resto de la familia y, si diste datos bancarios, llama a tu banco desde el número de tu tarjeta.</li>
        <li><strong>Denuncia</strong> al 089 (denuncia anónima) o, si hay una emergencia, al 911.</li>
      </ol>
      <p className="aviso-guia">Esta guía resume los ajustes básicos. Las opciones pueden cambiar con cada actualización del sistema: si no encuentras un paso, busca la opción con el buscador de Configuración.</p>

      <h2>Si prefieres que te acompañemos</h2>
      <p>El <Link href="/tienda/kit-tu-nieto-digital">Kit Tu Nieto Digital</Link> trae estos pasos en una guía impresa y tarjetas para practicar «¿Es estafa o no?». En una <Link href="/tienda/sesion-personalizada">clase de celular a domicilio</Link> dejamos el celular configurado en una hora, y con cada compra financiamos <Link href="/talleres">talleres gratuitos para adultos mayores</Link> en Aguascalientes.</p>

      <Compartir ruta="/guia-contra-fraudes" texto="Cómo bloquear llamadas de números desconocidos y evitar fraudes" />

      <h2>Fuentes</h2>
      <ul className="fuentes">
        <li><a href="https://support.apple.com/es-lamr/111106" rel="noopener">Apple · Administra números desconocidos en el iPhone</a></li>
        <li><a href="https://support.google.com/phoneapp/answer/6325463?hl=es-419" rel="noopener">Ayuda de Teléfono de Google · Cómo bloquear o desbloquear un número de teléfono</a></li>
        <li><a href="https://blog.whatsapp.com/new-privacy-features-silence-unknown-callers-and-privacy-checkup?lang=es" rel="noopener">WhatsApp · Silenciar las llamadas de desconocidos y revisión de privacidad</a></li>
      </ul>
      <p className="fuentes">Consultadas el 30 de noviembre de 2026.</p>
    </div>
  );
}
