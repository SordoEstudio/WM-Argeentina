# Diferencias diseño 2026 vs. sitio — pendientes e implementación

**Fuente:** `DISEÑO DE LA PAGINA 2026.docx.pdf`  
**Fecha análisis:** 2026-12-09  
**Solo incluye ítems no resueltos.** Los implementados se dan por cerrados y no se listan.

---

## 1. Pendientes — dependen del cliente (contenido a entregar)

| ID | Página | Elemento | Qué entregar | Ref. |
|---|---|---|---|---|
| P-08 | Nosotros | Certificaciones y habilitaciones vigentes | Listado con nombre, organismo y número si corresponde | P-08 |
| P-09 | Nosotros / Home | Fotos institucionales: sede, equipo, instalaciones, servicio técnico | Mínimo 1200 px de ancho | P-09 |
| P-14 | Productos | Brochure PDF por línea | Un PDF por línea de solución | P-14 |
| P-21 | Novedades | Contenido real: novedades, eventos, contenido científico | Estructura: imagen + categoría + fecha + título + resumen | P-21 |
| P-22 | Trabajá | Texto de cultura, áreas profesionales, búsquedas abiertas, sección Desarrollo | Texto definitivo | P-22 |
| P-24 | Contacto | Opciones de "Tipo de consulta" y destinatario por tipo | Lista de opciones y mails destino | P-24 |
| — | Nosotros | Hitos históricos y crecimiento | Años clave, expansión, fechas relevantes | — |

---

## 2. Tareas técnicas internas ✅ implementadas

### 2.1 Contacto — campos ✅

Formulario tiene: Nombre *, Institución *, Cargo, Provincia (select 24 provincias), Email *, Teléfono, Solución de interés (select líneas), Empresa representada (select fabricantes), Tipo de consulta, Mensaje *. Aviso fabricante internacional con link a Su Socio.

### 2.2 Su Socio — sección Tecnología ✅

Formulario tiene 3 fieldsets: **Empresa** (Nombre *, País *, Website, Mercados actuales) · **Contacto** (Nombre *, Cargo, Email *, Teléfono) · **Tecnología** (Área, Descripción *, Presencia en Argentina, Certificaciones, Mercados comerciales).

### 2.3 Servicios — tarjetas simples (sin acordeón)

Tarjetas estáticas: ícono + nombre + body (o summary si body es TODO-CLIENTE). Acordeón descartado por decisión de diseño.

### 2.4 Trabajá con Nosotros — textos ✅

Hero, párrafo de cultura, texto de apertura del formulario y CTA "Quiero ser parte de WM" implementados con textos del doc.

---

## 3. Decisiones

| ID | Página | Pregunta | Decisión |
|---|---|---|---|
| D-17 ✅ | Contacto | Opciones de "Tipo de consulta" | Propuestas implementadas (cliente las modifica): Información sobre productos o equipos · Solicitud de cotización · Soporte técnico posventa · Capacitación y formación · Consulta comercial / distribución · Otra consulta |
| — ✅ | Contacto | Campos nuevos obligatorios u opcionales | **Opcionales** — solo Nombre, Institución y Email son obligatorios |
| — ✅ | Su Socio | Campos Tecnología obligatorios | **Opcionales** — solo Nombre empresa, País, Nombre contacto, Email y Descripción son obligatorios |
| D-11 ⬜ | Formularios | ¿A qué mail llegan las consultas? | **Todos al mismo mail** — a confirmar por WM (P-24). Por ahora `TODO-CLIENTE` en sink |
| — ⬜ | Catálogo | ¿Mejorar UX de reactivos en equipamiento abierto? | A definir. Propuesta: filtro "Compatibilidad: abierta" en grilla de catálogo (D-21) |

---

## Pendientes

| Ref. | Qué falta | Bloquea |
|---|---|---|
| D-11 | Confirmar mail destino de formularios (P-24) | Notificaciones en producción |
| D-21 | Decidir UX reactivos equipamiento abierto | Mejora catálogo |
| §1 | Todo — depende del cliente | Contenido real |
