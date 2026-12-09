# Diferencias entre diseño 2026 y sitio actual

**Fuente:** `DISEÑO DE LA PAGINA 2026.docx.pdf` (parcheado con `pdftotext`)  
**Fecha análisis:** 2026-12-09  
**Estado:** informe — ningún ítem implementado salvo los marcados ✅

---

## Convenciones

| Icono | Significado |
|---|---|
| ✅ | Ya implementado |
| 🔨 | Implementado en esta sesión |
| ⬜ | Pendiente — no implementado |
| 🟡 | Parcialmente implementado |
| ❓ | Requiere decisión antes de implementar |

---

## 1. HOME / INICIO

| Elemento | Doc 2026 | Sitio actual | Estado | Sugerencia |
|---|---|---|---|---|
| Hero con claim | "Detrás de cada diagnóstico, hay una decisión que importa." | ✅ idéntico | ✅ | — |
| 2–3 banners editables | ✅ | ✅ implementados | ✅ | — |
| CTA "Conocer nuestras soluciones" / "Contactar un especialista" | ✅ | ✅ | ✅ | — |
| Stats strip (+30 años, cobertura, empresas, líneas) | No mencionado explícitamente | ✅ | ✅ | Mantener |
| **Carrusel logos "Empresas que confían en WM"** | No explícito en doc (agregado por cliente) | ✗ no estaba | 🔨 | Implementado como marquee CSS infinito, fondo azul |
| **Sección Novedades y Conocimiento** | Mencionado como sección del sitio | ✗ no estaba | 🔨 | Implementado: últimas 3 publicaciones + "Ver todas →" |
| Grilla de soluciones (10 líneas) | ✅ | ✅ | ✅ | — |

---

## 2. NOSOTROS

| Elemento | Doc 2026 | Sitio actual | Estado | Sugerencia |
|---|---|---|---|---|
| Presentación / modelo WM | Texto nuevo en doc | Texto del sitio anterior | ⬜ | Reemplazar texto en `nosotros.astro` |
| **Misión** | "Acercamos tecnología y conocimiento al diagnóstico argentino…" (texto nuevo completo) | "Acercamos a los profesionales de la salud la más alta tecnología…" (sitio anterior) | ⬜ | Actualizar texto — el doc trae versión definitiva |
| **Visión** | "Ser el socio estratégico de referencia para clientes y compañías internacionales…" (texto nuevo) | Versión del sitio anterior | ⬜ | Actualizar texto |
| **Valores — lista completamente nueva** | Calidad · Cliente · Servicio · Conocimiento · Confianza · Compromiso (con descripción cada uno) | Dinamismo · Cercanía · Compromiso (sin descripción) | ⬜ | Reemplazar lista y descripciones completa |
| Nuestro propósito | "Contribuir a que la comunidad médica y bioquímica disponga de tecnología confiable…" | No visible actualmente | ⬜ | Agregar bloque "Nuestro propósito" |
| Certificaciones y habilitaciones | Mencionadas, sin detalle | Sin contenido (TODO-CLIENTE) | ⬜ | Esperar entrega del cliente (P-08) |
| Fotos institucionales | Requeridas | Placeholders | ⬜ | Esperar entrega del cliente (P-09) |

---

## 3. SOLUCIONES / CATÁLOGO

| Elemento | Doc 2026 | Sitio actual | Estado | Sugerencia |
|---|---|---|---|---|
| Estructura Líneas → Instrumentos → Reactivos | ✅ | ✅ implementada | ✅ | — |
| Doble recorrido: "solución completa" vs "ya tengo equipo" | ✅ doc describe | 🟡 parcial (filtros existen) | 🟡 | Mejorar UX de la sección de reactivos abiertos |
| Reactivos en equipamiento abierto sin instrumento | ✅ doc lo pide | 🟡 están pero sin destacar | 🟡 | Agregar filtro "compatibilidad: abierta" en catálogo |
| Buscador por producto/analito/instrumento/marca | ✅ Pagefind | ✅ | ✅ | — |
| Ficha única de producto (no duplicada) | ✅ doc lo pide | ✅ una sola ficha | ✅ | — |
| Brochure PDF por línea | ✅ doc lo pide | Deshabilitado (TODO-CLIENTE) | ⬜ | Esperar entrega del cliente (P-14) |

---

## 4. SERVICIOS

| Elemento | Doc 2026 | Sitio actual | Estado | Sugerencia |
|---|---|---|---|---|
| 6 servicios listados | Asesoramiento · Aplicaciones · Instalación · Capacitación · Servicio Técnico · Integración | ✅ coinciden | ✅ | — |
| Cada servicio expandible en la misma página | "Puede expandirse dentro de la misma página" | ⬜ sin accordeon/expand | ⬜ | Agregar accordeon o sección expandible por servicio |

---

## 5. NOVEDADES Y CONOCIMIENTO

| Elemento | Doc 2026 | Sitio actual | Estado | Sugerencia |
|---|---|---|---|---|
| 4 categorías: Novedades · Eventos · Contenido Científico · Empresas Representadas | ✅ | ✅ ya en schema (`novedades`, `eventos`, `cientifico`, `empresas`) | ✅ | — |
| Filtro por palabra clave | ✅ | ✅ implementado en `/novedades` | ✅ | — |
| Card: categoría + imagen + fecha + título + resumen + "Leer más" | ✅ | ✅ en página `/novedades` | ✅ | — |
| Sección en home (últimas 3) | No explícito en doc | — | 🔨 | Implementado en esta sesión |
| Contenido real | TODO-CLIENTE | Ficticios (5 posts) | ⬜ | Esperar entrega del cliente (P-21) |

---

## 6. CONTACTO

| Elemento | Doc 2026 | Sitio actual | Estado | Sugerencia |
|---|---|---|---|---|
| Nombre | ✅ | ✅ | ✅ | — |
| Institución / empresa | ✅ | ⬜ no está | ⬜ | Agregar campo |
| **Cargo** | ✅ | ⬜ no está | ⬜ | Agregar campo |
| **Provincia** | ✅ | ⬜ no está | ⬜ | Agregar campo (dropdown 24 provincias arg.) |
| Email | ✅ | ✅ | ✅ | — |
| **Teléfono** | ✅ | ⬜ no está | ⬜ | Agregar campo |
| **Solución de interés** | ✅ | ⬜ no está | ⬜ | Dropdown con las 10 líneas |
| **Empresa representada** | ✅ | ⬜ no está | ⬜ | Dropdown con los fabricantes |
| **Tipo de consulta** | ✅ (D-17) | ⬜ sin opciones | ⬜ | Esperar definición del cliente (P-24) |
| Mensaje | ✅ | ✅ | ✅ | — |
| Aclaración: fab. internacionales → Su Socio | ✅ nota en doc | ⬜ sin aviso | ⬜ | Agregar texto/link antes del form |

---

## 7. SU SOCIO EN ARGENTINA

| Elemento | Doc 2026 | Sitio actual | Estado | Sugerencia |
|---|---|---|---|---|
| Hero: "Desarrolle su mercado en Argentina." | ✅ | ✅ similar | ✅ | — |
| Cards "¿Por qué WM Argentina?" (6) | ✅ 6 cards listadas | ✅ | ✅ | — |
| Recorrido visual 6 etapas | ✅ | ✅ | ✅ | — |
| Mercados que conocemos (7) | ✅ | ✅ | ✅ | — |
| Logos empresas representadas | ✅ | ✅ (con ContentTag validar) | ✅ | — |
| **Formulario — Sección Empresa** (Nombre, País, Website, Mercados actuales) | Website + Mercados actuales son **nuevos** | Nombre + País solamente | ⬜ | Agregar campos Website y Mercados actuales |
| **Formulario — Sección Contacto** (Nombre, Cargo, Email, Teléfono) | ✅ 4 campos | Nombre + Email solamente | ⬜ | Agregar Cargo y Teléfono |
| **Formulario — Sección Tecnología** (Área, Descripción, Presencia en Argentina, Certificaciones, Mercados) | 5 campos nuevos completos | ⬜ no existe esta sección | ⬜ | Agregar sección Tecnología completa |
| CTA: "Evaluar una alianza con WM Argentina" | ✅ | ✅ similar | ✅ | — |

---

## 8. TRABAJÁ CON NOSOTROS

| Elemento | Doc 2026 | Sitio actual | Estado | Sugerencia |
|---|---|---|---|---|
| **Hero text nuevo** | "Ser parte de WM es ser parte de una cadena de valor…" | Texto placeholder / sitio anterior | ⬜ | Actualizar texto hero |
| **Cuerpo del hero** | "Nuestro trabajo acerca tecnología a bioquímicos, médicos…" | Sin este texto | ⬜ | Agregar párrafo de apertura |
| Nuestra cultura | Mencionado | Placeholder | ⬜ | Esperar entrega cliente (P-22) |
| Áreas profesionales | Mencionado | Placeholder | ⬜ | Esperar entrega cliente (P-22) |
| Búsquedas abiertas | Mencionado | Dinámico desde `jobs.json` | ✅ | — |
| Desarrollo | Mencionado | Placeholder | ⬜ | Esperar entrega cliente (P-22) |
| Texto apertura formulario | "Sumate a una cadena de valor…" (texto completo en doc) | Texto básico | ⬜ | Actualizar texto del form |
| **CTA: "Quiero ser parte de WM"** | ✅ | Texto diferente | ⬜ | Cambiar label del CTA |

---

## Resumen de prioridades sugeridas

### Alta — impactan la coherencia del sitio actual
1. **Nosotros:** reemplazar misión, visión y valores (texto en doc, listo para copiar)
2. **Trabajá con Nosotros:** actualizar texto hero y CTA (texto en doc)
3. **Contacto:** agregar campos faltantes (Cargo, Provincia, Teléfono, Solución de interés, Empresa representada) + aviso para fabricantes internacionales

### Media — mejora funcional
4. **Su Socio — formulario:** agregar Website, Mercados actuales (Empresa), Cargo y Teléfono (Contacto), sección Tecnología completa
5. **Servicios:** acordeón o expandible por servicio

### Baja — depende del cliente
6. Brochures PDF por línea (P-14)
7. Contenido real de Novedades (P-21)
8. Fotos institucionales (P-09)
