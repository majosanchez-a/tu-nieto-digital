import { SITIO } from '@/lib/sitio';

// Enlaces para compartir la página por WhatsApp o Facebook.
// Son enlaces normales: no cargan scripts de terceros ni rastrean a quien los usa.
export function Compartir({ ruta, texto }: { ruta: string; texto: string }) {
  const url = `${SITIO.url}${ruta}`;
  const whatsapp = `https://wa.me/?text=${encodeURIComponent(`${texto} ${url}`)}`;
  const facebook = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`;
  return (
    <div className="compartir">
      <p>¿Le sirve a alguien de tu familia? Compártelo:</p>
      <a href={whatsapp} target="_blank" rel="noopener noreferrer">
        Compartir por WhatsApp<span className="solo-lectores"> (se abre en otra pestaña)</span>
      </a>
      <a href={facebook} target="_blank" rel="noopener noreferrer">
        Compartir en Facebook<span className="solo-lectores"> (se abre en otra pestaña)</span>
      </a>
    </div>
  );
}
