import assert from 'node:assert/strict';
import { test } from 'node:test';
import { interpretarCorreo } from '../src/utils/correoDictado.js';

const casos = [
  ['ana@gmail.com', 'ana@gmail.com'],
  ['mi correo electrónico es ana punto lopez arroba gmail punto com', 'ana.lopez@gmail.com'],
  ['ana guion bajo tres arroba outlook punto com', 'ana_3@outlook.com'],
  ['usuario h 25@gmail.com', 'usuarioh25@gmail.com'],
  ['mateo arroba gmail punto com', 'mateo@gmail.com'],
  ['luis setenta y ocho a roba uv punto mx', 'luis78@uv.mx'],
  ['jota ele doble ve arroba uv punto edu punto mx', 'jlw@uv.edu.mx'],
  ['ana arroba hotmail punto com es mi correo', 'ana@hotmail.com'],
];

for (const [dictado, correo] of casos) {
  test(`"${dictado}"`, () => assert.equal(interpretarCorreo(dictado), correo));
}

test('devuelve null cuando no hay un correo completo', () => {
  assert.equal(interpretarCorreo('quiero iniciar sesión'), null);
  assert.equal(interpretarCorreo('ana arroba gmail'), null);
});
