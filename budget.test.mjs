import {test} from 'node:test'
import assert from 'node:assert/strict'
import {budgetStatus} from './budget.js'
import {example, invalidExample, validate} from './server/domain.mjs'

test('El porcentaje de horas usadas y el saldo reflejan la sesión registrada', () => {
  const empty = budgetStatus(0, 10)
  assert.equal(empty.percent, 0)
  assert.equal(empty.remainingMinutes, 600)
  assert.equal(empty.state, 'ok')

  // 30 minutos de 10 horas (600 minutos) = 5 %
  const partial = budgetStatus(30, 10)
  assert.equal(partial.percent, 5)
  assert.equal(partial.remainingMinutes, 570)
  assert.equal(partial.state, 'ok')

  // Al llegar al 90 % avisa antes de exceder el presupuesto.
  const warning = budgetStatus(540, 10)
  assert.equal(warning.percent, 90)
  assert.equal(warning.remainingMinutes, 60)
  assert.equal(warning.state, 'warning')

  const complete = budgetStatus(600, 10)
  assert.equal(complete.percent, 100)
  assert.equal(complete.remainingMinutes, 0)
  assert.equal(complete.state, 'complete')

  const exceeded = budgetStatus(630, 10)
  assert.equal(exceeded.percent, 105)
  assert.equal(exceeded.remainingMinutes, -30)
  assert.equal(exceeded.state, 'exceeded')
})

test('Una sesión no puede asociarse a un proyecto inexistente ni tener duración inválida', () => {
  assert.equal(validate(example), undefined)
  assert.match(validate(invalidExample), /proyecto/)
  assert.match(validate({...example, sessions: [{...example.sessions[0], minutes: 0}]}), /duración válida/)
})
