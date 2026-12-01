-- Tu Nieto Digital · Entregable 3
-- Horarios de diciembre de 2026 para la Sesión personalizada.
-- Los horarios de noviembre ya pasaron y el sitio ahora oculta los horarios vencidos,
-- así que sin este script la sesión aparecería «Sin horarios disponibles».
-- Se puede ejecutar más de una vez: no duplica horarios (único por artículo e inicio).
insert into public.horarios (articulo_id, inicio, fin, modalidad)
select a.id, h.inicio, h.fin, h.modalidad::modalidad_servicio
from public.articulos a,
  (values
    ('2026-12-07 10:00-06'::timestamptz, '2026-12-07 11:00-06'::timestamptz, 'domicilio'),
    ('2026-12-07 12:00-06'::timestamptz, '2026-12-07 13:00-06'::timestamptz, 'videollamada'),
    ('2026-12-09 10:00-06'::timestamptz, '2026-12-09 11:00-06'::timestamptz, 'domicilio'),
    ('2026-12-09 12:00-06'::timestamptz, '2026-12-09 13:00-06'::timestamptz, 'videollamada'),
    ('2026-12-12 10:00-06'::timestamptz, '2026-12-12 11:00-06'::timestamptz, 'domicilio'),
    ('2026-12-12 12:00-06'::timestamptz, '2026-12-12 13:00-06'::timestamptz, 'videollamada'),
    ('2026-12-14 10:00-06'::timestamptz, '2026-12-14 11:00-06'::timestamptz, 'domicilio'),
    ('2026-12-14 12:00-06'::timestamptz, '2026-12-14 13:00-06'::timestamptz, 'videollamada'),
    ('2026-12-16 10:00-06'::timestamptz, '2026-12-16 11:00-06'::timestamptz, 'domicilio'),
    ('2026-12-16 12:00-06'::timestamptz, '2026-12-16 13:00-06'::timestamptz, 'videollamada'),
    ('2026-12-19 10:00-06'::timestamptz, '2026-12-19 11:00-06'::timestamptz, 'domicilio'),
    ('2026-12-19 12:00-06'::timestamptz, '2026-12-19 13:00-06'::timestamptz, 'videollamada')
  ) as h(inicio, fin, modalidad)
where a.slug = 'sesion-personalizada'
on conflict (articulo_id, inicio) do nothing;

-- Revisión: deben salir 12 horarios libres de diciembre.
select inicio, modalidad, estado from public.horarios h
join public.articulos a on a.id = h.articulo_id
where a.slug = 'sesion-personalizada' and inicio >= '2026-12-01'
order by inicio;
