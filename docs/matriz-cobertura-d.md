# Matriz de cobertura académica — Propuesta D

Actualizada el 17/12/2026. Fuente de datos: `src/data/formacion.ts`; las fotos salen de `fotoDe()` en `src/data/fotos.ts`.

- **Totales:** 11 programas, 8 cursos y 3 talleres.
- **Contadores de los filtros:** se calculan solos a partir de los datos.
- **Cursos por especialidad:**

| Especialidad | Cursos |
| --- | --- |
| Peluquería | 2 |
| Barbería | 2 |
| Colorimetría | 3 |
| Estética | 2 |

- **Talleres por especialidad:** Peluquería 2 y Estética 1.

Colorimetría para Barberos cuenta en Barbería y en Colorimetría, pero tiene una sola ficha.

## Datos de cada capacitación

Todas las capacitaciones son presenciales, en el salón.

| Programa | Duración | Frecuencia | Carga | Nivel / requisitos |
| --- | --- | --- | --- | --- |
| Peluquería Integral Profesional | 9 meses | 1 por semana | 3 h | Inicial / sin experiencia |
| Peluquería Integral — Intensivo | 4 meses y medio | 2 por semana | 3 h · 108 h | Inicial / sin experiencia |
| Barbería Nivel 1 | 1 mes | 2 por semana | 3 h | Sin conocimientos previos |
| Colorimetría Inicial | 4 meses | 1 por semana | 3 h | Sin conocimientos previos |
| Máster en Colorimetría Avanzada | 4 meses | 1 por semana | 3 h | Avanzado / peluquero o Colorimetría Inicial aprobada |
| **Colorimetría Inicial para Barberos y Lady Barber** (nuevo) | 4 meses | 1 por semana | 3 h | Nivel inicial / sin conocimientos previos |
| Cosmetología Inicial | 6 meses | 1 por semana | 2 h 30 | Sin conocimientos previos |
| Manicuría Inicial | 2 meses | 1 por semana | 2 h | Nivel inicial |
| Taller de Tratamientos Capilares | 1 mes | 1 por semana | 3 h | Sin conocimientos previos |
| Taller de Alisado Fotónico Láser | 6 h | — | 2 h teoría + 4 h práctica | Taller intensivo / **distribución de jornadas a confirmar** |
| Taller de Cejas | 1 día o 2 encuentros | — | 1 h 30 + 3 h | Desde cero |

## Programa, certificación y foto

| Programa | Programa | Certificación | Foto | Video |
| --- | --- | --- | --- | --- |
| Peluquería Integral Profesional | 11 módulos | Cámara Argentina | peluqueria-practica-modelo (real, desde 18/12) | — |
| Peluquería Integral — Intensivo | 11 módulos | Cámara Argentina | peluqueria-lavado-tecnica (real, desde 18/12) | — |
| Barbería Nivel 1 | 4 bloques | Cámara Argentina, con las 8 clases completas | barberia-practica-dos-alumnos (real) | — |
| Colorimetría Inicial | 3 bloques | Cámara Argentina (**nombre institucional**) | colorimetria-clase-teorica-estrella (real, grupal) | — |
| Máster en Colorimetría Avanzada | 11 módulos | Cámara Argentina, con la evaluación final (**docente actual**) | colorimetria-formula-balanza (fotograma real) | Fórmula con balanza |
| **Colorimetría para Barberos** | 4 módulos completos | Cámara Argentina, con el examen final | colorimetria-barberia-platinado (real) | — |
| Cosmetología Inicial | 4 bloques | Cámara Argentina | cosmetologia-radiofrecuencia (real) | radiofrecuencia (3,7 s) + aparatología facial (5 s) |
| Manicuría Inicial | 6 módulos | Cámara Argentina (confirmado el 24/12) | manicuria (Unsplash aprobada, sin rótulo) | — |
| Taller de Tratamientos Capilares | 4 módulos | Cámara Argentina | tratamientos-capilares-resultado-lacio (real, completa) + resultados capilares y comparación antes/después | — |
| Taller de Alisado Fotónico Láser | 2 bloques | Cámara Argentina, según el programa | alisado-fotonico-aplicacion (fotograma real) + alisado-fotonico-equipo-salon | Aplicación con luz |
| Taller de Cejas | 2 bloques | Cámara Argentina | servicio-cejas-laminado (real, baja resolución) | — |

Todos los programas tienen:
- consulta por WhatsApp con el nombre del programa;
- ruta propia `/opcionD/formacion/<slug>/`;
- datos estructurados `Course`;
- una entrada en el sitemap.

## Discrepancias registradas

El detalle está en `pendientes-reunion-gabriela.md`. No se cambió ningún dato confirmado basándose en suposiciones.

| Tema | Diferencia | Qué muestra hoy el sitio |
| --- | --- | --- |
| Barbería Nivel 1 | El flyer dice «Miércoles 7», pero el 7/1/2027 es jueves | Nada: las fechas no se publican |
| Colorimetría para Barberos | Resuelto el 23/12: el programa dice «sin conocimientos previos» y ningún documento lo contradice | Los requisitos del programa |
| Alisado Fotónico Láser | Gabriela dice «dos días»; el PDF dice 6 h (2 de teoría y 4 de práctica) | «6 horas», sin decir cuántas jornadas |
| Manicuría | Resuelto el 24/12: Gabriela confirmó que el certificado lo otorga la Cámara Argentina | El certificado de la Cámara |
| Peluquería | Resuelto el 23/12: Integral e Intensivo son dos cursos diferentes | La carga horaria de cada uno, aprobada |
| Colorimetría Inicial | El certificado dice «Colorimetría Capilar – Nivel Inicial» | «Colorimetría Inicial» |
| Máster | La docente actual no está confirmada | No se nombra a ninguna docente |
| Manicuría | Posible convocatoria el miércoles 13/1/2027 a las 10 h, además de la del martes 12 a las 11 h | Nada: está cargada como «a confirmar» |
