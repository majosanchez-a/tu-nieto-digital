import Link from 'next/link';

export function PieDePagina() {
  return (
    <footer className="pie">
      <div className="contenedor pie-fila">
        <div className="pie-marca">
          <p>Tu Nieto <span>Digital</span></p>
          <p>Tienda solidaria de seguridad digital para adultos mayores. Aguascalientes, México.</p>
        </div>
        <nav aria-label="Tienda" className="pie-columna">
          <p>TIENDA</p>
          <Link href="/tienda?categoria=familia">Para mi familia</Link>
          <Link href="/tienda?categoria=empresa">Para mi empresa</Link>
          <Link href="/tienda?categoria=comunidad">Apoyar a la comunidad</Link>
          <Link href="/tienda">Todo el catálogo</Link>
        </nav>
        <nav aria-label="Proyecto" className="pie-columna">
          <p>PROYECTO</p>
          <Link href="/como-funciona">Cómo funciona</Link>
          <Link href="/talleres">Talleres gratuitos</Link>
          <Link href="/guia-contra-fraudes">Guía contra fraudes</Link>
          <Link href="/aviso-de-privacidad">Aviso de privacidad</Link>
        </nav>
      </div>
      <p className="contenedor pie-nota">Proyecto escolar · Taller de Proyecto Social Integrador · Los pagos están en modo de demostración: no se realiza ningún cobro.</p>
    </footer>
  );
}
