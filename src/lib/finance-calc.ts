// Client-side financial calculators used for instant UI feedback (goal
// projections, SIP requirements). These are convenience estimates for the
// frontend only — the backend/ML service should be the source of truth for
// anything persisted or shown as an official projection. See README.md.

/** Future value of a lump sum + monthly SIP, compounded monthly. */
export function futureValue({
  presentValue,
  monthlyContribution,
  annualRatePercent,
  months,
}: {
  presentValue: number
  monthlyContribution: number
  annualRatePercent: number
  months: number
}): number {
  const r = annualRatePercent / 100 / 12
  const fvLumpSum = presentValue * Math.pow(1 + r, months)
  const fvSip =
    r === 0
      ? monthlyContribution * months
      : monthlyContribution * ((Math.pow(1 + r, months) - 1) / r) * (1 + r)
  return fvLumpSum + fvSip
}

/** Monthly SIP required to reach a target amount by a given month count. */
export function requiredMonthlySip({
  targetAmount,
  presentValue,
  annualRatePercent,
  months,
}: {
  targetAmount: number
  presentValue: number
  annualRatePercent: number
  months: number
}): number {
  if (months <= 0) return Math.max(0, targetAmount - presentValue)
  const r = annualRatePercent / 100 / 12
  const fvLumpSum = presentValue * Math.pow(1 + r, months)
  const remaining = targetAmount - fvLumpSum
  if (remaining <= 0) return 0
  if (r === 0) return remaining / months
  const factor = ((Math.pow(1 + r, months) - 1) / r) * (1 + r)
  return remaining / factor
}

export function monthsBetween(fromISO: string, toISO: string): number {
  const from = new Date(fromISO)
  const to = new Date(toISO)
  return Math.max(
    0,
    (to.getFullYear() - from.getFullYear()) * 12 + (to.getMonth() - from.getMonth())
  )
}

/**
 * Month-by-month simulation supporting an optional one-time market shock
 * and an optional contribution pause — used by the Scenario Simulator.
 * Returns both the baseline (unshocked) and scenario series so they can be
 * plotted together.
 */
export function buildScenarioSeries({
  presentValue,
  monthlyContribution,
  annualRatePercent,
  totalMonths,
  shockPercent = 0,
  shockMonth = null,
  pauseMonths = 0,
}: {
  presentValue: number
  monthlyContribution: number
  annualRatePercent: number
  totalMonths: number
  shockPercent?: number
  shockMonth?: number | null
  pauseMonths?: number
}): { month: number; baseline: number; scenario: number }[] {
  const r = annualRatePercent / 100 / 12
  const points: { month: number; baseline: number; scenario: number }[] = []

  let baselineValue = presentValue
  let scenarioValue = presentValue
  const step = Math.max(1, Math.round(totalMonths / 24))

  for (let m = 0; m <= totalMonths; m++) {
    if (m > 0) {
      baselineValue = baselineValue * (1 + r) + monthlyContribution

      const isPaused =
        shockMonth !== null && m >= shockMonth && m < shockMonth + pauseMonths
      const contribution = isPaused ? 0 : monthlyContribution
      scenarioValue = scenarioValue * (1 + r) + contribution

      if (shockMonth !== null && m === shockMonth && shockPercent > 0) {
        scenarioValue = scenarioValue * (1 - shockPercent / 100)
      }
    }

    if (m % step === 0 || m === totalMonths) {
      points.push({ month: m, baseline: Math.round(baselineValue), scenario: Math.round(scenarioValue) })
    }
  }

  return points
}

export function buildProjectionSeries({
  presentValue,
  monthlyContribution,
  annualRatePercent,
  totalMonths,
}: {
  presentValue: number
  monthlyContribution: number
  annualRatePercent: number
  totalMonths: number
}): { month: number; value: number }[] {
  const points: { month: number; value: number }[] = []
  const step = Math.max(1, Math.round(totalMonths / 12))
  for (let m = 0; m <= totalMonths; m += step) {
    points.push({
      month: m,
      value: futureValue({
        presentValue,
        monthlyContribution,
        annualRatePercent,
        months: m,
      }),
    })
  }
  if (points[points.length - 1]?.month !== totalMonths) {
    points.push({
      month: totalMonths,
      value: futureValue({ presentValue, monthlyContribution, annualRatePercent, months: totalMonths }),
    })
  }
  return points
}
