const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'src', 'data', 'products.json');
const raw = fs.readFileSync(filePath, { encoding: 'utf8' });
const products = JSON.parse(raw);

const fixes = {
  'prd-h004': {
    name: 'microINR Chip',
    summary: 'Chip desechable con tecnología Lab-on-a-Chip y tromboplastina recombinante humana para determinación de INR en sangre capilar.',
    description: 'Chip de uso único para los monitores microINR. Incorpora tecnología microfluídica (Lab-on-a-Chip): dos microcanales —uno de medición y uno de control— con tromboplastina recombinante humana de alta sensibilidad. Requiere 3 µL de sangre capilar obtenida por punción digital. El sistema activa la cascada de coagulación y detecta el punto de coagulación midiendo el flujo en los microcapilares. Rango de medida: 0,8–8,0 INR. Sistema ISI (sangre total) ~1. Almacenamiento a temperatura ambiente (2–25 °C). Caducidad: 15 meses. Incluye canal de control integrado e independiente para verificación interna.',
    analytes: ['INR', 'TP'],
  },
  'prd-h005': {
    name: 'microINR EasyControl',
    slug: 'microinr-easycontrol',
    summary: 'Sistema de control de calidad externo en formato plasma para cumplimiento regulatorio de los monitores microINR.',
    description: 'microINR EasyControl es el sistema de control de calidad externo opcional desarrollado por iLine Microsystems para los monitores microINR. Está orientado a entornos profesionales donde la normativa local exige la realización de controles externos. Los monitores microINR incluyen controles de calidad integrados e independientes que garantizan el correcto funcionamiento sin necesidad de controles externos; sin embargo, cuando la regulación vigente lo requiera, microINR EasyControl permite cumplir con dichos requisitos. Para uso exclusivo con el Sistema microINR.',
    analytes: [],
  },
};

let changed = 0;
for (const p of products) {
  if (fixes[p.id]) {
    const fix = fixes[p.id];
    Object.assign(p, fix);
    changed++;
    console.log(`Fixed: ${p.id} | ${p.name}`);
  }
}

fs.writeFileSync(filePath, JSON.stringify(products, null, 2) + '\n', { encoding: 'utf8' });
console.log(`\nDone. ${changed} products updated.`);
