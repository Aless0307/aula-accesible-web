// Convierte un correo dictado en voz alta ("ana guion bajo 3 arroba gmail punto com") en texto.

const SIMBOLOS = [
  [/\b(?:guion|guión) bajo\b|\bunderscore\b/g, '_'],
  [/\b(?:guion|guión)(?: medio)?\b|\bmenos\b/g, '-'],
  [/\bpunto\b|\bdot\b/g, '.'],
  [/\ba[- ]?r?ro[bv]a\b|\barraba\b|\ba-r?raba\b|\bat sign\b|\bat\b/g, '@'],
];

const LETRAS = {
  be: 'b', ce: 'c', de: 'd', efe: 'f', ge: 'g', hache: 'h', jota: 'j', ka: 'k', ele: 'l', eme: 'm', ene: 'n',
  pe: 'p', cu: 'q', ere: 'r', ese: 's', te: 't', ve: 'v', uve: 'v', 'doble ve': 'w', equis: 'x',
  'i griega': 'y', ye: 'y', zeta: 'z',
};

const NUMEROS = {
  cero: 0, uno: 1, dos: 2, tres: 3, cuatro: 4, cinco: 5, seis: 6, siete: 7, ocho: 8, nueve: 9, diez: 10,
  once: 11, doce: 12, trece: 13, catorce: 14, quince: 15, dieciséis: 16, diecisiete: 17, dieciocho: 18,
  diecinueve: 19, veinte: 20, veinticinco: 25, treinta: 30, cuarenta: 40, cincuenta: 50, sesenta: 60,
  setenta: 70, ochenta: 80, noventa: 90, cien: 100,
};

const CORREO = /[a-z0-9._-]+@[a-z0-9-]+(?:\.[a-z0-9-]+)*\.[a-z]{2,}/;

export function interpretarCorreo(texto) {
  let dictado = texto
    .toLowerCase()
    .replace(/^.*\b(?:correo|email|e-mail|mail|dirección)(?: electrónico)? es\b/, '')
    .replace(/\bes mi (?:correo|email|e-mail|mail|dirección).*$/, '');

  for (const [patron, simbolo] of SIMBOLOS) dictado = dictado.replace(patron, simbolo);
  dictado = dictado.replace(/\b(treinta|cuarenta|cincuenta|sesenta|setenta|ochenta|noventa) y (\p{L}+)/gu,
    (original, decena, unidad) => (NUMEROS[unidad] ? NUMEROS[decena] + NUMEROS[unidad] : original));
  dictado = dictado.replace(/\b(doble ve|i griega)\b/g, (nombre) => LETRAS[nombre]);

  const unido = dictado
    .split(/\s+/)
    .map((palabra) => LETRAS[palabra] ?? NUMEROS[palabra] ?? palabra)
    .join('');

  return unido.match(CORREO)?.[0] ?? null;
}
