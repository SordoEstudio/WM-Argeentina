# Pendientes antes de publicar

**Fecha:** 2026-12-09  
**Propósito:** lista única de todo lo que bloquea la salida a producción, combinando contenido del cliente y tareas técnicas internas.

> Este documento no autoriza el deploy. Push a producción y cambio de DNS requieren orden explícita del cliente.

---

## Cómo leer este documento

Cada ítem tiene:
- **Responsable:** 🟦 Harvi (tarea técnica interna) · 🟧 WM Argentina (entrega de contenido) · 🟪 Ambos
- **Prioridad:** 🔴 bloquea absolutamente · 🟡 bloquea sección · 🟢 puede salir sin esto (ideal para v2)

---

## 1. Contenido que debe entregar WM Argentina

### 1.1 Marca e identidad visual 🔴

| Item | Estado | Responsable |
|---|---|---|
| Logo vectorial (SVG/AI) — 4 versiones (color, negativo, B/N, B/N negativo) + isotipo + favicon | ⬜ | 🟧 WM |
| Fotos institucionales — sede, equipo, instalaciones, servicio técnico (mín. 1200 px) | ⬜ | 🟧 WM |

### 1.2 Datos de contacto y empresa 🔴

| Item | Estado | Responsable |
|---|---|---|
| Confirmar datos sede central: dirección, código postal, teléfonos, horarios | ⬜ | 🟧 WM |
| Datos completos sede Mendoza: dirección, teléfono, horario | ⬜ | 🟧 WM |
| Datos completos sede Tandil: dirección, teléfono, horario | ⬜ | 🟧 WM |
| Redes sociales: LinkedIn, Instagram u otras (URL completa) | ⬜ | 🟧 WM |
| Mail comercial general para publicar en footer | ⬜ | 🟧 WM |
| Confirmar mails activos: atencionalcliente@, stecnico@, pedidos@wmargentina.com.ar | ⬜ | 🟧 WM |

### 1.3 Fabricantes representados 🔴

**Logos locales disponibles (9 empresas):** Alifax, Horiba, Instrumentation Laboratory, DiaSorin, iLine Microsystems, Biokit, B Medical Systems, Quidel Ortho, Abbott.

| Item | Estado | Responsable |
|---|---|---|
| Confirmar que las 4 marcas provisorias del sitio anterior siguen vigentes: **Alifax, Biokit, B Medical Systems, Quidel Ortho** | ⬜ | 🟧 WM |
| Autorización del fabricante para usar su logo en el sitio (para los 9) | ⬜ | 🟧 WM |
| Logo en alta resolución (color + versión clara/oscura) — los actuales son los de uso interno/web, confirmar si son aptos para publicación | ⬜ | 🟧 WM |

### 1.4 Catálogo — imágenes faltantes 🔴

| Item | Estado | Responsable |
|---|---|---|
| Imágenes de los **11 productos de Hematología** (todos con placeholder): Yumizen H2500, T6000, P8000, SPS, CellaVision, Cube S/ST, HELO, H550/H500, H550E/H500E, H500 CRP | ⬜ | 🟧 WM + HORIBA |
| Imágenes para las plataformas **LIAISON XL y XS** (hay fotos en carpeta `imgliason/` recibida — confirmar si se pueden usar) | ⬜ | 🟧 WM + DiaSorin |
| Imágenes representativas para los **6 paneles de Inmunología** (hay iconos temáticos en carpeta `imgliason/`) | ⬜ | 🟧 WM |
| Imágenes de los instrumentos de Hemostasia aún sin imagen: ACL Elite Pro, ACL Elite, ACL AcuStar, HemoHub, Modulab Gold, BIWER, HemoCell | ⬜ | 🟧 WM + IL |

### 1.5 Catálogo — validación de contenido 🔴

Los datos técnicos están cargados desde PDFs oficiales. El cliente debe confirmar que el contenido es apropiado para publicar en Argentina.

| Item | Estado | Responsable |
|---|---|---|
| Validar las **65 descripciones de productos de Hemostasia** (datos de IL e iLine) | ⬜ | 🟧 WM |
| Validar las **8 descripciones de Inmunología** (datos de DiaSorin) | ⬜ | 🟧 WM |
| Validar los **11 productos de Hematología** (datos de HORIBA) | ⬜ | 🟧 WM |
| Confirmar que los productos de las líneas cargadas son los que WM Argentina comercializa actualmente en Argentina (algunos PDFs incluyen productos con nota "podría no estar disponible en su país") | ⬜ | 🟧 WM |

### 1.6 Líneas de catálogo sin contenido 🔴

Decisión requerida: ¿estas 6 líneas salen en el lanzamiento o en una versión posterior?

| Línea | Decisión | Contenido a entregar |
|---|---|---|
| Anatomía Patológica | ⬜ ¿Lanza? | Instrumentos y productos |
| Química Seca | ⬜ ¿Lanza? | Instrumentos y productos |
| Banco de Sangre | ⬜ ¿Lanza? | Instrumentos y productos |
| Diagnóstico Veterinario | ⬜ ¿Lanza? | Instrumentos y productos |
| Cadena de Frío | ⬜ ¿Lanza? | Instrumentos y productos |
| Sistemas Informáticos | ⬜ ¿Lanza? | Instrumentos y productos |

### 1.7 Contenido de páginas 🟡

| Item | Página | Estado |
|---|---|---|
| Home: 2–3 banners (imagen, título, texto, CTA) | Home | 🟨 Textos sugeridos implementados (banners 1 y 2); pendiente imágenes reales y confirmación |
| Nosotros: texto actualizado de presentación, misión, visión, valores | Nosotros | ⬜ |
| Nosotros: certificaciones y habilitaciones vigentes | Nosotros | ⬜ |
| Servicios: texto de los 6 servicios (Asesoramiento, Aplicaciones, Instalación, Capacitación, Servicio técnico, Integración) | Servicios | ⬜ |
| Su Socio: descripción de cada una de las 6 etapas del proceso | Su Socio | ⬜ |
| Su Socio: descripción exacta de los servicios regulatorios | Su Socio | ⬜ |
| Su Socio EN: validación del inglés (quién revisa y cuándo) | Su Socio EN | ⬜ |
| Novedades: tipos definitivos de publicaciones + 3–5 novedades reales para el lanzamiento | Novedades | ⬜ |
| Trabajá con Nosotros: texto, áreas, búsquedas vigentes, campos del formulario, destino de postulaciones | Trabajá con Nosotros | 🟨 Áreas profesionales propuestas implementadas (P-22); pendiente validación del cliente y email de RRHH |

### 1.8 Formularios 🟡

| Item | Estado |
|---|---|
| Mail destinatario por tipo de consulta | ⬜ |
| Mail destinatario para formulario de Su Socio | ⬜ |
| Mail destinatario para postulaciones de Trabajá con Nosotros | ⬜ |
| ¿Se envía confirmación por mail a quien consulta? Texto de esa confirmación | ⬜ |
| Opciones de "Tipo de consulta" para formulario de Contacto | 🟨 (D-17 ✅ — 6 opciones propuestas implementadas, pendiente confirmación del cliente) |

### 1.9 Legales 🔴

| Item | Estado |
|---|---|
| Política de privacidad (texto legal — Ley 25.326 Argentina) | ⬜ |
| Términos y condiciones | ⬜ |
| Política de cookies | ⬜ |
| Nombre/razón social del responsable del tratamiento de datos personales | 🟨 WM ARGENTINA S.A. / CUIT 30-68617257-7 cargados en site.json y footer; pendiente incorporar en textos legales |

### 1.10 Técnico a gestionar por WM Argentina 🔴

| Item | Estado |
|---|---|
| Acceso al registrador de dominio `wmargentina.com.ar` para el cambio de DNS | ⬜ |
| Lista de cuentas @wmargentina.com.ar activas para no cortarlas al migrar | ⬜ |
| Fecha de vencimiento del plan WordPress actual | ⬜ |
| Decisión sobre analítica web (Google Analytics u otra) | ⬜ |
| Responsables del cliente: quién aprueba diseño, quién valida contenido técnico/sanitario, quién recibe las consultas del sitio | ⬜ |

---

## 2. Tareas técnicas internas (Harvi)

### 2.1 Funcionalidad pendiente 🔴

| Item | Estado |
|---|---|
| Integrar formularios (Contacto, Su Socio, Trabajá) con CMS de Harvi para persistir envíos | ⬜ |
| Configurar notificaciones por mail según destinatarios que defina el cliente | ⬜ |
| Anti-spam: honeypot + rate limiting en Vercel en los 3 formularios | ⬜ |
| Validación server-side en endpoints de formulario (schema, límites, lista blanca de valores) | ⬜ |
| Deploy Hook de CMS → Vercel para el modo SSG | ⬜ |
| Búsqueda (Pagefind): verificar que el índice corre correctamente sobre build de producción con catálogo real | ⬜ |

### 2.2 Integración del catálogo real 🔴

| Item | Estado |
|---|---|
| Reemplazar imágenes placeholder de Hematología por imágenes reales (cuando el cliente las entregue) | ⬜ |
| Asignar imágenes a productos de Inmunología | ⬜ |
| Cargar brochures PDF de IL para las fichas de Hemostasia que lo tengan | ⬜ |
| Cargar brochures PDF en español de DiaSorin si los provee WM | ⬜ |
| Configurar logos de fabricantes (todos los `logo` en manufacturers.json apuntan a URLs del sitio anterior o están vacíos) | ⬜ |
| Verificar que no queden strings `TODO-CLIENTE` ni `provisional: true` en datos públicos al hacer build | ⬜ |

### 2.3 Redirects y SEO 🟡

| Item | Estado |
|---|---|
| Mapear categorías del sitio anterior a líneas nuevas (D-18) | 🟨 10 líneas mapeadas en `vercel.json`; falta auditar WP para confirmar slugs exactos |
| Configurar redirects 301 en `vercel.json` para las URLs del sitio WordPress | 🟨 40+ reglas de alta confianza implementadas; falta export de URLs del WP para completar productos y posts (ver `docs/16`) |
| Datos estructurados Product y BreadcrumbList por template | ⬜ |

### 2.4 Seguridad 🔴

| Item | Estado |
|---|---|
| Ningún secreto en el repo ni en su historial (escanear antes de publicar) | ⬜ |
| Variables de entorno en Vercel: token CMS sin prefijo `PUBLIC_`, Deploy Hook como secreto | ⬜ |
| Cabeceras HTTP: CSP, HSTS, X-Content-Type-Options, Referrer-Policy, Permissions-Policy | ⬜ |
| HTTPS forzado, sin contenido mixto | ⬜ |
| HTML del CMS sanitizado antes de renderizar | ⬜ |
| `npm audit` sin vulnerabilidades altas/críticas | ⬜ |

### 2.5 Rendimiento 🟡

| Item | Estado |
|---|---|
| Lighthouse ≥ 90 en Rendimiento / Accesibilidad / Buenas prácticas / SEO (móvil, build de producción) en templates clave | ⬜ |
| Imágenes con `<Image>` de Astro, AVIF/WebP, `width`/`height`, `loading="lazy"` / `fetchpriority="high"` para LCP | ⬜ |
| Fuentes autoalojadas, subset latino, `font-display: swap` | ⬜ |
| JS del cliente ≤ 100 KB gzip en páginas de contenido | ⬜ |
| Índice Pagefind cargado bajo demanda (no en carga inicial) | ⬜ |

### 2.6 Responsive y accesibilidad 🟡

| Item | Estado |
|---|---|
| Sin scroll horizontal en ningún ancho (320 px a ≥ 1920 px) | ⬜ |
| Menú móvil y mega-menú navegables por teclado | ⬜ |
| Objetivos táctiles ≥ 44 × 44 px | ⬜ |
| WCAG 2.2 AA: contraste, foco visible, `alt` en imágenes, encabezados jerárquicos | ⬜ |
| Prueba en Chrome, Safari iOS y Firefox; al menos un Android físico y un iPhone | ⬜ |

### 2.7 Salida a producción 🔴

| Item | Estado |
|---|---|
| Dominio, DNS y certificado listos | ⬜ |
| Plan de rollback documentado | ⬜ |
| Deploy Hook de producción configurado en CMS y probado con un cambio real | ⬜ |
| Monitoreo básico: disponibilidad, errores de formularios | ⬜ |
| Verificar que el sitio actual (WordPress) queda en un estado manejable durante la transición | ⬜ |
| Revisión final con el cliente y aprobación registrada | ⬜ |

---

## Resumen ejecutivo

### Bloqueantes absolutos (🔴 — no se puede publicar sin esto)

1. **Logo** — logo vectorial (SVG/AI) no entregado; PNGs ya en uso
2. **Imágenes de Hematología** — 11 productos con placeholder
3. **Fabricantes provisorios** — 4 sin confirmar, 3 sin identificar
4. **Legales** — sin texto de privacidad, términos ni cookies (razón social cargada 🟨)
5. **Formularios** — tipos de consulta propuestos (D-17 ✅), pero destinos de mail y integración con CMS sin definir
6. **DNS y migración** — sin acceso al registrador
7. **Líneas sin contenido** — decisión de qué sale en v1 y qué en v2
8. **Validación del catálogo** — cliente debe confirmar que las 86 fichas son publicables en Argentina

### Estado del catálogo (lo que ya está hecho)

| Línea | Productos | Datos | Imágenes |
|---|---|---|---|
| Hemostasia (IL + iLine) | 65 | ✅ verificados PDFs | ⚠️ 7 sin imagen, 57 reactivos sin foto de caja |
| Inmunología (DiaSorin) | 8 | ✅ verificados PDFs | ⬜ sin imágenes |
| Hematología (HORIBA) | 11 | ✅ verificados PDFs | ⬜ todos placeholder |
| Biología Molecular (Abbott) | 2 | ✅ verificados | ✅ tienen imágenes |
| Otras 6 líneas | 0 | ⬜ sin datos | — |
