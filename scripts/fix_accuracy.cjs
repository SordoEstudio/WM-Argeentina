const fs = require('fs');
const path = require('path');

const dataPath = path.join(__dirname, '..', 'src', 'data', 'products.json');
const products = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

const corrections = {
  'prd-h004': {
    summary: 'Chip desechable con tromboplastina recombinante humana para determinación de INR en 3 µL de sangre capilar.',
    description: 'El Chip microINR es un dispositivo microfluídico de un solo uso que emplea la tecnología Lab-on-a-Chip. Sus microcanales aplican los principios de la microfluídica para mover, mezclar y analizar volúmenes mínimos de sangre capilar. Contiene Tromboplastina Recombinante Humana de alta sensibilidad. La determinación de INR se realiza mediante la monitorización del flujo de la muestra y la activación de la cascada de coagulación, imitando las condiciones de la hemostasia in vivo. Incluye ensayo real de control en canal paralelo. Especificaciones: volumen de muestra 3 µL, rango de medida 0,8–8,0 INR, sistema ISI (sangre total) aprox. 1. Almacenamiento a temperatura ambiente (2–25 °C), caducidad 15 meses. Chips ensobrados individualmente en foil de aluminio.',
  },
  'prd-h005': {
    name: 'microINR EasyControl',
    slug: 'microinr-easycontrol',
    summary: 'Sistema de controles de calidad externos para el sistema microINR, orientado a entornos profesionales que requieren cumplimiento regulatorio.',
    description: 'microINR EasyControl es un sistema que permite la realización de controles de calidad externos para el sistema microINR. Está principalmente orientado a un entorno profesional. El sistema microINR ya incluye controles de calidad integrados e independientes que validan su funcionamiento. Sin embargo, ante la existencia de leyes regulatorias locales que puedan requerir controles externos específicos, iLine Microsystems ha desarrollado microINR EasyControl para ayudar a los clientes a cumplir con dichas regulaciones. Diseñado para uso exclusivo en el sistema microINR.',
  },
  'prd-i004': {
    description: 'El área hormonal de LIAISON incluye: LH, FSH, Prolactina, Prolactina xt, Estradiol II Gen, Progesterona II Gen, Testosterona, Testosterona xt, hCG + βhCG, DHEA-S, SHBG, Androstenediona. Cobertura completa para el estudio de fertilidad, seguimiento de embarazo y evaluación de la función gonadal y suprarrenal.',
    analytes: ["LH","FSH","Prolactina","Prolactina xt","Estradiol II Gen","Progesterona II Gen","Testosterona","Testosterona xt","hCG + βhCG","DHEA-S","SHBG","Androstenediona"],
  },
  'prd-i005': {
    description: 'Panel tiroideo completo en la plataforma LIAISON: TSH (alta sensibilidad, límite de detección < 0,004 mIU/L), T3 total, T4 total, FT3, FT4, Anti-TPO, Anti-Tg, Tiroglobulina (Tg / Tg Gen II + Confirmatorio), TSH-R Ab. Indicados en el diagnóstico de hiper/hipotiroidismo, tiroiditis autoinmune (Hashimoto, Graves) y seguimiento de carcinoma de tiroides.',
    analytes: ["TSH","T3","T4","FT3","FT4","Anti-TPO","Anti-Tg","Tg Gen II","TSH-R Ab"],
  },
  'prd-i006': {
    description: 'El área endocrinológica de LIAISON comprende: 25-OH Vitamina D Total, 1,25-dihidroxi Vitamina D, PTH intacta (N-TACT® PTH Gen II, 1-84 PTH), FGF 23, BAP OSTASE®, Osteocalcina, Insulina, Péptido C, IGF-I, GH, Cortisol, ACTH, Aldosterona, Renina directa, Ferritina, Vitamina B12, Folato. Especialmente destacado el LIAISON 25-OH Vitamina D Total.',
    analytes: ["25-OH Vitamina D Total","1,25-OH2 Vitamina D","PTH intacta","PTH 1-84","FGF 23","BAP OSTASE","Osteocalcina","Insulina","Péptido C","IGF-I","GH","Cortisol","ACTH","Aldosterona","Renina directa","Ferritina","Vitamina B12","Folato"],
  },
  'prd-i007': {
    description: 'Panel de marcadores tumorales en plataforma LIAISON (tecnología CLIA): AFP, CEA, CA 125 II, CA 15-3, CA 19-9, PSA total, PSA libre (% PSA libre), NSE, TPA-M (Tissue Polypeptide Antigen), S100, β2-Microglobulina, Thymidine Kinase, Calcitonina II-Gen, hCG + βhCG. Indicados como marcadores de seguimiento y monitorización de tratamiento oncológico.',
    analytes: ["AFP","CEA","CA 125 II","CA 15-3","CA 19-9","PSA total","PSA libre","NSE","TPA-M","S100","β2-Microglobulina","Thymidine Kinase","Calcitonina II-Gen","hCG/βhCG"],
  },
  'prd-i008': {
    summary: 'Ensayos para enfermedades gastrointestinales, celiaquía y autoinmunidad sistémica (CLIA + ELISA + inmunofluorescencia).',
    description: 'El área de gastroenterología e inmunología de DiaSorin incluye: Calprotectina fecal (CLIA, seguimiento de EII), Elastasa-1, H. pylori SA (antígeno en heces) + H. pylori IgG, Anti-transglutaminasa tisular IgA (LIAISON® tTG IgA), Anti-gliadina IgA/IgG (ELISA), tTG IgA + IgG Screen (ELISA), C. difficile GDH + Toxina A/B, Campylobacter Ag, Rotavirus, Adenovirus (CLIA). En autoinmunidad sistémica: ANA Screen (HEp-2 + ENA + dsDNA por CLIA), ENA Screen (RNP/Sm, SS-A/Ro, SS-B/La, Scl-70, Jo-1, CENP-B), Anti-dsDNA (CLIA), Anti-Cardiolipina IgG/IgM (CLIA), ANA/ASMA/APCA por inmunofluorescencia (fluorokits FITC). Vitamina B12 y Folato (CLIA).',
    analytes: ["Calprotectina fecal","Elastasa-1","H. pylori SA","H. pylori IgG","Anti-tTG IgA","Anti-gliadina IgA/IgG","C. difficile GDH","C. difficile Toxina A/B","ANA Screen","ENA Screen","Anti-dsDNA","Anti-Cardiolipina IgG/IgM","Vitamina B12","Folato"],
  },
};

let changedCount = 0;
const result = products.map(p => {
  const fix = corrections[p.id];
  if (!fix) return p;
  changedCount++;
  console.log(`Fixing ${p.id}: ${p.name}`);
  return { ...p, ...fix };
});

const lines = ['['];
result.forEach((p, i) => {
  const comma = i < result.length - 1 ? ',' : '';
  lines.push('  ' + JSON.stringify(p) + comma);
});
lines.push(']');

fs.writeFileSync(dataPath, lines.join('\n'), 'utf8');
console.log(`\nFixed ${changedCount} products.`);
