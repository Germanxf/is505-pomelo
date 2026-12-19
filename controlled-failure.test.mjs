import { test } from 'node:test'
import assert from 'node:assert/strict'

// Prueba temporal para demostrar que un fallo de CI bloquea la publicación.
test('Fallo controlado: la puerta de calidad debe impedir publicar', () => {
  assert.equal(2 + 2, 5)
})
