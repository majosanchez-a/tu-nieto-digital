import type { MetadataRoute } from 'next';
import { SITIO } from '@/lib/sitio';

export default function robots(): MetadataRoute.Robots {
  return {
    // Carrito, checkout y pedido NO se bloquean aquí: llevan noindex en su página, y si robots.txt los
    // bloqueara, Google no podría leer esa etiqueta. Todo lo demás queda abierto para rastrearse.
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${SITIO.url}/sitemap.xml`,
  };
}
