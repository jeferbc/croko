#!/usr/bin/env node
// Fails (exit 1) if any known-wrong product fact appears in the site source.
//
// Source of truth (confirmed by Carolina, Dec 2026):
//   Kit Pinta Barriguitas en Casa · $190.000 COP · envío gratis a todo Colombia
//   4 plantillas de diseño + 1 personalizada con el nombre del bebé
//   15 colores · 4 pinceles · llega en 3 a 10 días hábiles (Medellín: mismo día o siguiente)
//   Sesión Medellín: Plan Básico $450.000 · Plan Integrado $700.000 (no hay plan económico)
//
// When a fact changes, add the OLD value here so it can never come back.
// Usage: npm run check:facts
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, relative } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const SCAN = ['src', 'public/llms.txt'];
const EXT = /\.(js|jsx|ts|tsx|txt|xml|json|md)$/;

const RULES = [
  [/\b(2|3|dos|tres) (plantillas|dibujos)/i, 'El kit trae 4 plantillas + 1 personalizada'],
  [/\b(3|tres) diseños/i, 'El kit trae 4 diseños'],
  [/\b(5|cinco) pinceles/i, 'El kit trae 4 pinceles'],
  [/\b(10|12|20) colores/i, 'El kit trae 15 colores'],
  [/150[.,]?000/, 'Precio viejo: el kit cuesta 190.000'],
  [/(600|650|900)[.,]000/, 'Precio viejo de sesión: Básico 450.000, Integrado 700.000'],
  [/plan económico/i, 'El plan económico no existe'],
  [/\b[Kk][Ii][Tt] (de )?[Mm]aquillaje/, 'Nombre único: "Kit Pinta Barriguitas en Casa"'],
  [/estoy interesado\b/, 'Mensaje de WhatsApp: "estoy interesada"'],
  [/\b(1|3) ?(-|a) ?(3|5) días/, 'Entrega: 3 a 10 días hábiles'],
  [/\/month/, 'Texto de plantilla en inglés'],
  [/\b300 familias/i, 'Dato viejo de familias'],
];

const files = [];
const walk = (p) => {
  const st = statSync(p);
  if (st.isDirectory()) readdirSync(p).forEach((f) => walk(join(p, f)));
  else if (EXT.test(p)) files.push(p);
};
SCAN.forEach((p) => walk(join(ROOT, p)));

let problems = 0;
for (const file of files) {
  readFileSync(file, 'utf8').split('\n').forEach((line, i) => {
    for (const [re, why] of RULES) {
      const m = line.match(re);
      if (m) {
        problems++;
        console.log(`${relative(ROOT, file)}:${i + 1}  "${m[0]}"  → ${why}`);
      }
    }
  });
}

if (problems) {
  console.error(`\n✗ ${problems} dato(s) incorrecto(s) encontrados.`);
  process.exit(1);
}
console.log(`✓ ${files.length} archivos revisados, sin datos incorrectos.`);
