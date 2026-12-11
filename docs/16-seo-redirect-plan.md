# Plan SEO y Redirects — WM Argentina

**Fecha:** 2026-12-10  
**Objetivo:** migrar sin perder posicionamiento del sitio WordPress anterior.

---

## 1. Estado actual

| Punto | Estado |
|---|---|
| Sitemap XML (`@astrojs/sitemap`) | ✅ Configurado — genera `/sitemap-index.xml` |
| `robots.txt` | ✅ Corregido — `/api/` bloqueada; legales desbloqueadas |
| `canonical` | ✅ En Base.astro por defecto |
| `hreflang` ES/EN | ✅ Implementado en Base.astro (`hreflangAlternate` prop) |
| Datos estructurados Organization | ✅ En index.astro (legalName, taxID, logo, slogan, address) |
| `noindex` en preview | ✅ Base.astro detecta `localhost` y aplica `noindex,nofollow` |
| Redirects 301 WordPress → Astro | ⬜ Requiere auditoría de URLs del sitio anterior |
| Datos estructurados Product | ⬜ Pendiente por página de producto |
| Datos estructurados BreadcrumbList | ⬜ Pendiente — bajo impacto en SSG simple |
| OG image por defecto | ⬜ Falta imagen OG global (1200×630 px) |

---

## 2. Redirects 301 — plan de trabajo

### 2.1 Qué necesitamos del sitio WordPress actual

Antes de poder generar los redirects completos:

1. **Export de URLs del WP**: ejecutar en WordPress Admin → Herramientas → Exportar (o con un plugin como "Redirection" o "Export All URLs"). Lista de todas las páginas, productos, categorías y posts publicados.
2. **Rastrear con Screaming Frog** (gratuito hasta 500 URLs): `wmargentina.com.ar` → exportar como CSV.

### 2.2 Patrón de URLs WordPress típico y destino en Astro

| URL WordPress (probable) | URL Astro nueva | Notas |
|---|---|---|
| `/categoria/hemostasia/` | `/soluciones/hemostasia` | Uno por línea — confirmar slugs |
| `/categoria/hematologia/` | `/soluciones/hematologia` | |
| `/producto/{slug}/` | `/productos/{slug}` | Confirmar que los slugs coinciden |
| `/nosotros/` o `/quienes-somos/` | `/nosotros` | |
| `/contacto/` o `/contactenos/` | `/contacto` | |
| `/trabaja-con-nosotros/` | `/trabaja-con-nosotros` | |
| `/su-socio-en-argentina/` | `/su-socio-en-argentina` | |
| `/noticias/{slug}/` o `/blog/{slug}/` | `/novedades/{slug}` | |
| `/servicios/` | `/servicios` | |

### 2.3 Archivo `vercel.json` — redirects implementados

Ver `vercel.json` en la raíz del proyecto. Incluye los redirects de alta confianza (rutas que probablemente existían en WP). Los redirects con `TODO-AUDIT` requieren confirmar el slug real del sitio anterior.

---

## 3. Datos estructurados pendientes

### 3.1 Por página de producto (`/productos/[slug]`)

Agregar a cada página:

```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "Nombre del producto",
  "description": "Descripción corta",
  "brand": { "@type": "Brand", "name": "Nombre del fabricante" },
  "manufacturer": { "@type": "Organization", "name": "Nombre del fabricante" },
  "offers": {
    "@type": "Offer",
    "priceCurrency": "ARS",
    "availability": "https://schema.org/InStock",
    "seller": { "@type": "Organization", "name": "WM Argentina" }
  }
}
```

### 3.2 BreadcrumbList (bajo impacto inicial — v2)

Para las páginas de producto y soluciones, agregar BreadcrumbList para mejorar SERP snippets.

---

## 4. OG image por defecto

Crear imagen 1200×630 px con:
- Logo horizontal color de WM Argentina (blanco o color sobre fondo azul `#2a4f8e`)
- Tagline: "Mejorando la Vida a cada instante"

Pasos:
1. Cliente entrega archivo o aprueba diseño
2. Guardar en `public/images/og-default.png`
3. Agregar `<meta property="og:image" content="{siteUrl}/images/og-default.png" />` en Base.astro cuando no hay `ogImage` prop

---

## 5. Checklist SEO antes de publicar

- [ ] Auditar URLs del WordPress con Screaming Frog
- [ ] Completar `vercel.json` con todos los redirects 301
- [ ] Crear imagen OG por defecto (1200×630)
- [ ] Implementar datos estructurados `Product` en fichas
- [ ] Verificar que el sitemap generado contiene todas las URLs esperadas (`/sitemap-index.xml`)
- [ ] Probar `noindex` activo en deploy preview (URL de Vercel preview)
- [ ] Verificar `index,follow` activo en producción (`wmargentina.com.ar`)
- [ ] Verificar canonical correcto en cada template
- [ ] Submit del sitemap en Google Search Console post-lanzamiento
- [ ] Monitorear 404s en GSC las primeras 2 semanas tras la migración
