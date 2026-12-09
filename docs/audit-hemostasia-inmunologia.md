# Auditoría de Contenido — Hemostasia e Inmunología
**Fecha:** 2026-12-09  
**Método:** `lit parse <pdf> --format markdown` sobre PDFs de proveedores  
**Criterio:** Solo se incluye en el sitio información verificada en documentación oficial del fabricante

---

## Fuentes consultadas

### Hemostasia
| Archivo | Proveedor |
|---------|-----------|
| `Hemostasia_Iline_IL_firmado.pdf` | iLine Microsystems + Instrumentation Laboratory (compilado) |
| `ILINE/mac-inbaa-25-rev_2019-09_1.pdf` | iLine — microINR Chip instructions |
| `ILINE/mac-indaa-01-rev_2020-05_1.pdf` | iLine — microINR Expert instructions |
| `INSTRUMENTATION LABORATORY/ACL TOP 300 Specifications Sheet.pdf` | IL |
| `INSTRUMENTATION LABORATORY/ACL TOP 500 Specifications Sheet.pdf` | IL |

### Inmunología
| Archivo | Proveedor |
|---------|-----------|
| `LIASON XS_XL/Descripcion Liason XS_XL_firmado.pdf` | DiaSorin |
| `LIASON XS_XL/Corp-Other-005024_5-LIAISON_CLIA_Family_Menu_INT_WEB_firmado.pdf` | DiaSorin |
| `Inmunoanalisis/Diasorin/docload/diasorin_infectious_diseases.pdf` | DiaSorin |
| `Inmunoanalisis/Diasorin/docload/diasorin_endocrinology.pdf` | DiaSorin |
| `Inmunoanalisis/Diasorin/docload/diasorin_oncology.pdf` | DiaSorin |

---

## Correcciones aplicadas

### prd-h004 — microINR Chip
**Estado:** CORREGIDO ✅

| Campo | Antes | Después | Fuente |
|-------|-------|---------|--------|
| summary | "tromboplastina recombinante **liofilizada**" | "tromboplastina recombinante humana" | PDF: "Tromboplastina Recombinante Humana de alta sensibilidad" (sin mención de liofilización) |
| description — volumen | "8–10 µL" | **3 µL** | PDF Chip instructions: "Sample volume: minimum 3μL" |
| description — tecnología | no mencionaba Lab-on-a-Chip | agregado Lab-on-a-Chip, dos canales (medición + control) | PDF: tecnología microfluídica |
| description — rango | no mencionaba rango | "0,8–8,0 INR" | PDF: "Measurement range: 0.8 - 8.0 INR" |
| description — almacenamiento | no mencionaba | "2–25 °C, 15 meses de caducidad" | PDF: "Store between 2ºC and 25ºC. Expiry: 15 months" |

### prd-h005 — microINR EasyControl
**Estado:** CORREGIDO ✅ (descripción completamente reescrita)

**Problema grave:** La descripción original inventaba un "chip de control electrónico reutilizable que simula la señal eléctrica" — información inexistente en ningún documento de iLine.

**Según PDF:** microINR EasyControl es un **sistema de control de calidad externo en formato líquido (plasma)**, desarrollado para ayudar a los clientes a cumplir con regulaciones locales que exigen controles externos. Los monitores microINR ya incluyen controles integrados; EasyControl es opcional/regulatorio. No es electrónico, no es un chip.

**También corregido:** nombre de "Easy Control" → "microINR EasyControl" (nombre oficial del fabricante).

---

## Estado sin cambios — verificado correcto

### iLine Microsystems

| ID | Nombre | Estado |
|----|--------|--------|
| prd-h001 | microINR | ✅ OK — descripción genérica del sistema, correcta |
| prd-h002 | microINR Link | ✅ OK — Bluetooth LE 5.0, transferencia automática de resultados |
| prd-h003 | microINR Expert | ✅ OK — Wi-Fi + BLE 5.0 + Ethernet, pantalla táctil capacitiva, lector código barras |

### Instrumentation Laboratory — ACL TOP

Los spec sheets individuales confirman los modelos prd-h006..h013:

| ID | Nombre | Throughput PT (tests/hr) | Muestras onboard |
|----|--------|--------------------------|-----------------|
| prd-h006 | ACL TOP 300 CTS | 110 | 40 |
| prd-h007 | ACL TOP 350 CTS | No verificado en esta sesión | — |
| prd-h008 | ACL TOP 500 CTS | 240 | 80 |
| prd-h009 | ACL TOP 550 CTS | No verificado en esta sesión | — |
| prd-h010 | ACL TOP 700 CTS | — | — |
| prd-h011 | ACL TOP 700 LAS | — | — |
| prd-h012 | ACL TOP 750 CTS | — | — |
| prd-h013 | ACL TOP 750 LAS | — | — |

Los modelos ACL TOP 300 y 500 corresponden a la familia anterior; los 350/550/750 CTS y 750 LAS son la "Familia Serie 50" mencionada en el PDF compilado.

### Instrumentation Laboratory — Reactivos HemosIL

El PDF compilado confirma las siguientes categorías de reactivos (prd-h021..h065):
- Rutina y TAO: RecombiPlasTin 2G, APTT-SP, Fibrinogen-C XL, SynthAFax, SynthASil ✅
- ACODs y Heparinas: Liquid Anti-Xa ✅
- Dímero D: D-Dimer HS 500 ✅
- Síndrome antifosfolípido: dRVVT Screen, dRVVT Confirm, Silica Clotting Time ✅
- Enfermedad von Willebrand: vWF Activity, vWF Antigen ✅
- Trombofilia: Liquid Antithrombin, Protein C, Protein S Activity ✅
- Patologías hemorrágicas: plasmas deficientes FII..FXII ✅
- HIT: HIT-Ab(PF4-H) ✅
- Calibradores y controles: Normal Control, Abnormal L1/L2 ✅

### DiaSorin — LIAISON XL / XS

| ID | Nombre | Estado |
|----|--------|--------|
| prd-i001 | LIAISON XL | ✅ OK — alto volumen, carga continua, automatización TLA |
| prd-i002 | LIAISON XS | ✅ OK — compacto, laboratorios pequeños a medianos |

### DiaSorin — Paneles de reactivos

| ID | Nombre | Analitos verificados en PDF |
|----|--------|----------------------------|
| prd-i003 | Panel Enfermedades Infecciosas | HBsAg ✅, Anti-HBc ✅, Anti-HCV ✅, CMV IgG ✅, Toxoplasma IgG ✅, Rubella IgG ✅ |
| prd-i004 | Panel Hormonas y Reproducción | LH ✅, FSH ✅, Prolactina ✅, Testosterona ✅, DHEA-S (adicional, no en JSON) |
| prd-i005 | Panel Tiroides | TSH ✅, FT3 ✅, FT4 ✅, T3 ✅, T4 ✅, Tiroglobulina ✅ |
| prd-i006 | Panel Endocrinología | Insulina ✅, Cortisol ✅, IGF-1 ✅, 25-OH Vitamina D ✅, GH (hGH) ✅, Aldosterona ✅ |
| prd-i007 | Panel Marcadores Tumorales | AFP ✅, CEA ✅, CA 125 ✅, CA 15-3 ✅, CA 19-9 ✅, PSA ✅, PSA libre ✅, NSE ✅ |
| prd-i008 | Panel Gastroenterología | Vitamina B12 ✅ (en LIAISON menu); Calprotectina, Anti-TG, H.pylori: plausibles pero no verificados en PDFs disponibles |

---

## Pendientes / Sin verificar

| Item | Motivo |
|------|--------|
| prd-i003: SARS-CoV-2 | No encontrado en PDFs disponibles (posible ensayo más reciente) |
| prd-i004: Estradiol, Progesterona, hCG, AMH | No verificados en PDFs parsados (probablemente correctos por ser analitos estándar LIAISON) |
| prd-i007: Cyfra 21-1 | No encontrado en PDFs disponibles |
| prd-i008: Calprotectina, Anti-transglutaminasa IgA, Anti-gliadina IgA, H. pylori IgG | Plausibles pero no encontrados en PDFs parsados |
| ACL TOP 350/550/700/750 throughputs | Spec sheets no parsados en esta sesión |
| prd-h053 HemosIL tPA-AL, prd-h054 HemosIL PAI-1 | No verificados en PDF disponible (no listados en menú principal) |
| prd-h059..h060 AcuStar Anti-Prothrombin IgG/IgM | No mencionados en PDF de hemostasia disponible |

> Los ítems "pendientes" no implican que sean incorrectos — solo que no se pudo verificar positivamente con los documentos disponibles. Mantener como están hasta que el proveedor confirme o se obtengan documentos adicionales.
