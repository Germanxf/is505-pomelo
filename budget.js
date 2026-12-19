// Regla de presupuesto: porcentaje de horas usadas y saldo disponible del proyecto.
export function budgetStatus(usedMinutes, budgetHours) {
  const budgetMinutes = Math.round(60 * budgetHours)
  const percent = budgetMinutes > 0 ? Math.round(100 * usedMinutes / budgetMinutes) : 0
  const remainingMinutes = budgetMinutes - usedMinutes
  let state = 'ok'
  if (remainingMinutes < 0) state = 'exceeded'
  else if (remainingMinutes === 0) state = 'complete'
  else if (percent >= 90) state = 'warning'
  return { percent, remainingMinutes, state }
}
