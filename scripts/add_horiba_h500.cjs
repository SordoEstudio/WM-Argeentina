const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '..', 'src', 'data', 'products.json');
const products = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

// Verify no duplicates
const existing = products.map(p => p.id);
const newIds = ['prd-he009','prd-he010','prd-he011'];
newIds.forEach(id => { if (existing.includes(id)) throw new Error(`ID ${id} already exists!`); });

const newProducts = [
  {
    "id": "prd-he009",
    "slug": "yumizen-h550-h500",
    "name": "Yumizen H550 / H500",
    "lineId": "hematologia",
    "kind": "instrument",
    "subcategory": "analizador-hematologico",
    "manufacturerId": "horiba",
    "platformIds": [],
    "compatibility": "specific",
    "application": "hemograma-completo, diferencial-leucocitario",
    "analytes": ["WBC","RBC","HGB","HCT","MCV","MCH","MCHC","PLT","Diferencial 6-part","IML","IMM","IMG","ALY"],
    "relatedIds": ["prd-he010","prd-he011","prd-he001"],
    "documents": [{"title": "Hematología Horiba — Catálogo de Productos", "type": "ficha-tecnica", "url": "/brochures/Hematologia-Horiba.pdf"}],
    "status": "active",
    "image": "/images/products/placeholder.svg",
    "summary": "Analizadores hematológicos de sobremesa compactos para laboratorios pequeños y medianos, 60 muestras/hora con diferencial de 6 partes.",
    "description": "Los analizadores Yumizen H550 y H500 de HORIBA son compactos e ideales para laboratorios pequeños y medianos, adaptados a diversos entornos clínicos: hematología de rutina, laboratorios satélite, oncología y bancos de sangre. Realizan hemograma completo (CBC) y recuento diferencial de leucocitos de 6 partes (DIFF) con la tecnología iDoubleDiff, que ofrece tres poblaciones de glóbulos blancos inmaduros (IML, IMM, IMG). 60 muestras/hora en todos los modos, muestreo de sangre total de 20 µL, solo 2 reactivos para Diff, 37 parámetros, autonomía de 40 tubos con carga continua. Indicadores opcionales para detección de malaria y dengue. Incluyen asistencia técnica remota Yumicare. Galardonados con los premios SelectScience® Scientists' Choice Awards 2023 y Medical Device Network Excellence Awards 2023.",
    "seo": { "title": "Yumizen H550/H500 — Analizador hematológico compacto HORIBA", "description": "Analizadores hematológicos de sobremesa, 60 muestras/hora, diferencial 6-part iDoubleDiff, para laboratorios pequeños y medianos." }
  },
  {
    "id": "prd-he010",
    "slug": "yumizen-h550e-h500e",
    "name": "Yumizen H550E / H500E",
    "lineId": "hematologia",
    "kind": "instrument",
    "subcategory": "analizador-hematologico",
    "manufacturerId": "horiba",
    "platformIds": [],
    "compatibility": "specific",
    "application": "hemograma-completo, diferencial-leucocitario, vsg-esr",
    "analytes": ["WBC","RBC","HGB","HCT","MCV","MCH","MCHC","PLT","Diferencial 6-part","IML","IMM","IMG","ALY","VSG/ESR"],
    "relatedIds": ["prd-he009","prd-he011","prd-he001"],
    "documents": [{"title": "Hematología Horiba — Catálogo de Productos", "type": "ficha-tecnica", "url": "/brochures/Hematologia-Horiba.pdf"}],
    "status": "active",
    "image": "/images/products/placeholder.svg",
    "summary": "Analizadores hematológicos con CBC, diferencial de 6 partes y VSG integrada mediante tecnología CoRA (método Westergren correlacionado).",
    "description": "Los analizadores Yumizen H550E y H500E de HORIBA combinan hemograma completo (CBC) y diferencial leucocitario de 6 partes (DIFF) con velocidad de sedimentación globular (VSG/ESR) en un único instrumento. La VSG se obtiene mediante la tecnología patentada CoRA (Análisis Correlacionado con el método Westergren), sin reactivo adicional para ESR. Basados en la tecnología iDoubleDiff, ofrecen tres poblaciones de glóbulos blancos inmaduros. 60 muestras/hora, muestreo de sangre total de 20 µL para CBC/DIFF y hasta 180 µL para ESR (según viscosidad). 38 parámetros (incluido ESR). Indicadores opcionales de detección de malaria y dengue. Asistencia remota Yumicare incluida.",
    "seo": { "title": "Yumizen H550E/H500E — Hematología + VSG HORIBA", "description": "CBC + diferencial 6-part + VSG/ESR en un instrumento mediante tecnología CoRA (método Westergren correlacionado)." }
  },
  {
    "id": "prd-he011",
    "slug": "yumizen-h500-crp",
    "name": "Yumizen H500 CRP",
    "lineId": "hematologia",
    "kind": "instrument",
    "subcategory": "analizador-hematologico",
    "manufacturerId": "horiba",
    "platformIds": [],
    "compatibility": "specific",
    "application": "hemograma-completo, diferencial-leucocitario, proteina-c-reactiva",
    "analytes": ["WBC","RBC","HGB","HCT","MCV","MCH","MCHC","PLT","Diferencial 5-part","IML","IMM","IMG","ALY","CRP","38 parámetros"],
    "relatedIds": ["prd-he009","prd-he010"],
    "documents": [{"title": "Hematología Horiba — Catálogo de Productos", "type": "ficha-tecnica", "url": "/brochures/Hematologia-Horiba.pdf"}],
    "status": "active",
    "image": "/images/products/placeholder.svg",
    "summary": "Analizador hematológico compacto con medición simultánea de diferencial de 5 partes y proteína C reactiva (PCR/CRP) en sangre total.",
    "description": "El Yumizen H500 CRP de HORIBA combina análisis hematológico completo con diferencial leucocitario de 5 partes y la medición rápida de proteína C reactiva (PCR/CRP) en una sola unidad compacta, utilizando sangre total. Realiza simultáneamente DIFF 5-part y CRP mediante inmunoturbidimetría. Con la tecnología i-DoubleDiff proporciona información detallada de tres poblaciones de glóbulos blancos inmaduros e incluye indicadores opcionales de detección de malaria y dengue. 60 pruebas hematológicas/hora, 38 parámetros (incluye IML, IMM, IMG, ALY y CRP), muestreo de 27 µL en tubo cerrado. Conexión bidireccional ASTM y HL7. Diseño que no requiere mantenimiento. Asistencia remota Yumicare.",
    "seo": { "title": "Yumizen H500 CRP — Hematología + PCR/CRP HORIBA", "description": "CBC con diferencial 5-part y proteína C reactiva simultáneos en sangre total. 38 parámetros, tecnología i-DoubleDiff." }
  }
];

const combined = [...products, ...newProducts];
const lines = ['['];
combined.forEach((p, i) => {
  const comma = i < combined.length - 1 ? ',' : '';
  lines.push('  ' + JSON.stringify(p) + comma);
});
lines.push(']');

fs.writeFileSync(dataPath, lines.join('\n'), 'utf8');
console.log(`Added ${newProducts.length} products. Total: ${combined.length}`);
combined.filter(p => p.lineId === 'hematologia').forEach(p => console.log(` ${p.id}: ${p.name}`));
