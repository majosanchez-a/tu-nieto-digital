-- =====================================================================
-- Tu Nieto Digital · 04_catalogo_ampliado.sql
-- Entregable 1 (último parcial): catálogo completo.
--   1) Agrega la columna "categoria" a los artículos (antes se deducía en el código).
--   2) Agrega 4 artículos nuevos con sus variantes o presentaciones.
-- Ejecutar UNA vez en Supabase › SQL Editor, después de 01, 02 y 03.
-- Se puede volver a ejecutar sin duplicar nada (usa "if not exists" y "on conflict").
-- Existencias y cupos: inventario de demostración definido por el equipo (nov 2026).
-- =====================================================================

-- 1) Categoría de cada artículo -------------------------------------------
alter table public.articulos add column if not exists categoria text;

update public.articulos
set categoria = case
  when tipo = 'aportacion' then 'comunidad'
  when slug like 'taller-para-empresas%' then 'empresa'
  else 'familia'
end
where categoria is null;

alter table public.articulos alter column categoria set default 'familia';
alter table public.articulos alter column categoria set not null;

do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'articulos_categoria_valida') then
    alter table public.articulos
      add constraint articulos_categoria_valida check (categoria in ('familia', 'empresa', 'comunidad'));
  end if;
end $$;

-- 2) Artículos nuevos -----------------------------------------------------
insert into public.articulos (slug, nombre, tipo, categoria, descripcion, incluye, precio, precio_minimo, duracion_min, cupo_maximo, porcentaje_aportacion) values
 ('kit-familiar', 'Kit familiar (2 guías)', 'producto', 'familia',
  'Dos kits en una sola compra para proteger a papá y mamá, o a los dos abuelos, aunque usen celulares distintos.',
  array['Dos guías impresas con las reglas clave', 'Dos juegos de tarjetas «¿Es estafa o no?»', 'Acceso al curso en línea para dos personas', 'Dos códigos QR de acceso'],
  700, null, null, null, 30),
 ('guia-impresa-adicional', 'Guía impresa adicional', 'producto', 'familia',
  'Una guía extra en letra grande para otro familiar o para tenerla junto al teléfono de la casa.',
  array['Guía impresa en letra grande', 'Las reglas clave para reconocer estafas', 'Código QR de acceso al curso'],
  150, null, null, null, 30),
 ('paquete-tres-sesiones', 'Paquete de 3 sesiones', 'servicio', 'familia',
  'Tres sesiones de una hora para configurar el celular, practicar con el simulador y resolver dudas de seguimiento.',
  array['Tres sesiones de 60 minutos', 'Configuración de seguridad del celular', 'Práctica con el simulador', 'Seguimiento de dudas por WhatsApp entre sesiones'],
  900, null, 60, 1, 30),
 ('taller-para-empresas-ampliado', 'Taller para empresas ampliado', 'servicio', 'empresa',
  'Capacitación de tres horas para grupos grandes, con práctica por equipos en las instalaciones del cliente.',
  array['Taller presencial de 3 horas', 'Material para cada participante', 'Práctica por equipos con el simulador', 'Resumen de resultados del cuestionario antes y después'],
  5000, null, 180, 40, 30)
on conflict (slug) do nothing;

-- 3) Variantes o presentaciones (existencias = piezas o cupos del mes) -----
insert into public.variantes (articulo_id, nombre, existencias)
select a.id, v.nombre, v.existencias
from public.articulos a
join (values
  ('kit-familiar', 'Android', 6),
  ('kit-familiar', 'iPhone', 6),
  ('kit-familiar', 'Android + iPhone', 4),
  ('guia-impresa-adicional', 'Android', 15),
  ('guia-impresa-adicional', 'iPhone', 15),
  ('paquete-tres-sesiones', 'A domicilio', 4),
  ('paquete-tres-sesiones', 'Por videollamada', 6)
) as v(slug, nombre, existencias) on v.slug = a.slug
on conflict (articulo_id, nombre) do nothing;

-- Comprobación: debe listar 8 artículos con su categoría
select slug, nombre, categoria, precio, precio_minimo,
       (select count(*) from public.variantes v where v.articulo_id = a.id) as variantes
from public.articulos a
order by categoria, precio nulls last;
