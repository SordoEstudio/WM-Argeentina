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

## 2. Pendientes — tarea técnica interna (Harvi)

### 2.1 Contacto — campos faltantes del doc

El formulario actual no tiene estos campos que el doc define:

| Campo | Tipo sugerido | Nota |
|---|---|---|
| Institución / empresa | text | Obligatorio |
| Cargo | text | Opcional |
| Provincia | select (24 provincias ARG) | Opcional |
| Teléfono | tel | Opcional |
| Solución de interés | select (10 líneas) | Opcional |
| Empresa representada | select (fabricantes) | Opcional |

Además: agregar nota/link antes del form indicando que fabricantes internacionales deben ir a "Su Socio en Argentina".

### 2.2 Su Socio en Argentina — sección Tecnología del formulario

El formulario actual tiene Empresa (Nombre, País) y Contacto (Nombre, Email).  
El doc agrega:

| Sección | Campos nuevos |
|---|---|
| Empresa | Website, Mercados actuales |
| Contacto | Cargo, Teléfono |
| **Tecnología (sección nueva)** | Área, Descripción, Presencia actual en Argentina, Certificaciones o Aprobaciones, Mercados donde se comercializa |

### 2.3 Servicios — contenido expandible

El doc dice: "Cada servicio puede expandirse dentro de la misma página."  
Actualmente los servicios son tarjetas estáticas sin acordeón ni expand.  
Implementar acordeón o sección expandible por servicio.

### 2.4 Trabajá con Nosotros — textos

Textos del doc listos para implementar (no requieren entrega del cliente):

**Hero:**  
> Ser parte de WM es ser parte de una cadena de valor que contribuye a mejorar la vida de las personas.

**Párrafo de apertura:**  
> Nuestro trabajo acerca tecnología a bioquímicos, médicos, laboratorios y bancos de sangre. Entendemos que detrás de nuestro trabajo hay un paciente, una familia esperando un resultado; un médico para tomar decisiones. Buscamos personas que quieran aportar conocimiento, compromiso y profesionalismo a una actividad donde la calidad importa pero por sobre todo la empatía con las personas.

**Texto apertura formulario:**  
> Sumate a una cadena de valor que contribuye a mejorar la vida de las personas. En WM Argentina trabajamos acercando tecnología y conocimiento a laboratorios, profesionales e instituciones de salud. Buscamos personas que quieran desarrollarse en una compañía donde la especialización, el compromiso y la calidad forman parte de nuestro trabajo cotidiano. Envianos un mail y adjuntanos tu CV.

**CTA:** "Quiero ser parte de WM" (actual difiere)

---

## 3. Requieren decisión antes de implementar

| ID | Página | Pregunta | Opciones | Ref. |
|---|---|---|---|---|
| D-17 | Contacto | ¿Cuáles son las opciones de "Tipo de consulta"? | A definir por WM | P-24 |
| — | Contacto | ¿Los campos nuevos (Cargo, Provincia, etc.) son obligatorios u opcionales? | Propuesta: todos opcionales menos Institución | — |
| — | Su Socio | ¿Los campos de Tecnología son obligatorios? ¿O el formulario es de un solo paso? | — | P-25 |
| D-11 | Formularios | ¿A qué mail(es) llegan las consultas de Contacto? ¿Y las de Su Socio? | A definir por WM | P-24, P-25 |
| — | Catálogo | ¿Mejorar UX de reactivos en equipamiento abierto? (doble recorrido del doc) | Podría ser un filtro "Compatibilidad: abierta" en la grilla | D-21 |

---

## Prioridad sugerida de implementación

| Prioridad | Tarea | Bloquea |
|---|---|---|
| 🔴 Alta | Campos faltantes en formulario Contacto (§2.1) | Funcionalidad de contacto completa |
| 🔴 Alta | Textos de Trabajá con Nosotros (§2.4) | Contenido visible sin cliente |
| 🟡 Media | Sección Tecnología en Su Socio (§2.2) | Formulario B2B completo |
| 🟡 Media | Acordeón en Servicios (§2.3) | UX del doc |
| 🟢 Baja | Todo §1 | Depende del cliente — no bloqueante para dev |
