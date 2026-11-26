export interface SolarCalculatorInput {
  buildingType: 'residential' | 'commercial' | 'industrial'
  electricityCapacityVA: number // e.g. 2200, 3500, 5500, 10600
  monthlyBillIDR: number // e.g. 2500000
  systemType: 'on_grid' | 'off_grid' | 'hybrid'
  targetOffsetPercentage: number // 50 - 100%
  locationSunHours?: number // Default: 4.5 Peak Sun Hours (Indonesia avg)
}

export interface SolarCalculatorResult {
  monthlyKwhUsage: number
  recommendedKwp: number
  totalPanels: number
  panelWattage: number
  inverterCapacityKw: number
  estimatedMonthlyProductionKwh: number
  estimatedMonthlySavingsIDR: number
  estimatedAnnualSavingsIDR: number
  estimatedInvestmentIDR: number
  estimatedPaybackPeriodYears: number
  co2ReductionTonsPerYear: number
}

// Average PLN non-subsidized tariff per kWh (Tarif Dasar Listrik Golongan R2/R3/B2)
const DEFAULT_TARIFF_PER_KWH = 1444.70
const DEFAULT_PEAK_SUN_HOURS = 4.5
const DEFAULT_PERFORMANCE_RATIO = 0.80
const STANDARD_PANEL_WP = 550
const ESTIMATED_COST_PER_KWP = 14500000 // Average Rp 14.5jt per kWp installed

export function calculateSolarRequirement(input: SolarCalculatorInput): SolarCalculatorResult {
  const sunHours = input.locationSunHours || DEFAULT_PEAK_SUN_HOURS
  const offsetRatio = Math.min(Math.max(input.targetOffsetPercentage, 10), 100) / 100

  // 1. Calculate estimated monthly kWh consumption from electricity bill
  const monthlyKwh = input.monthlyBillIDR / DEFAULT_TARIFF_PER_KWH
  const dailyKwh = monthlyKwh / 30

  // 2. Calculate daily energy target based on offset ratio
  const dailyTargetKwh = dailyKwh * offsetRatio

  // 3. Required kWp formula: Daily Target kWh / (Peak Sun Hours * Performance Ratio)
  let calculatedKwp = dailyTargetKwh / (sunHours * DEFAULT_PERFORMANCE_RATIO)
  calculatedKwp = Math.round(calculatedKwp * 10) / 10 // round to 1 decimal

  // Cap with electrical service capacity (kW = VA * Power Factor ~0.85)
  const maxAllowableKw = (input.electricityCapacityVA * 0.85) / 1000
  const recommendedKwp = Math.min(Math.max(calculatedKwp, 1.1), Math.max(maxAllowableKw * 1.2, 2.0))

  // 4. Panel quantity (using 550Wp modules)
  const totalPanels = Math.ceil((recommendedKwp * 1000) / STANDARD_PANEL_WP)

  // 5. Inverter capacity sizing (Standard DC/AC ratio 1.1 - 1.2)
  const inverterCapacityKw = Math.round((recommendedKwp / 1.15) * 10) / 10

  // 6. Estimated Monthly Production (kWh)
  const estimatedDailyProduction = recommendedKwp * sunHours * DEFAULT_PERFORMANCE_RATIO
  const estimatedMonthlyProductionKwh = Math.round(estimatedDailyProduction * 30)

  // 7. Savings (IDR)
  const estimatedMonthlySavingsIDR = Math.round(
    Math.min(estimatedMonthlyProductionKwh, monthlyKwh) * DEFAULT_TARIFF_PER_KWH
  )
  const estimatedAnnualSavingsIDR = estimatedMonthlySavingsIDR * 12

  // 8. Investment cost calculation based on system type
  let systemMultiplier = 1.0
  if (input.systemType === 'hybrid') systemMultiplier = 1.65 // includes lithium battery storage
  if (input.systemType === 'off_grid') systemMultiplier = 1.85

  const estimatedInvestmentIDR = Math.round(recommendedKwp * ESTIMATED_COST_PER_KWP * systemMultiplier)

  // 9. Payback period in years
  const estimatedPaybackPeriodYears =
    estimatedAnnualSavingsIDR > 0
      ? Math.round((estimatedInvestmentIDR / estimatedAnnualSavingsIDR) * 10) / 10
      : 0

  // 10. Environmental Impact: ~0.85 kg CO2 avoided per kWh solar generated in Java-Bali grid
  const co2ReductionTonsPerYear = Math.round(((estimatedMonthlyProductionKwh * 12 * 0.85) / 1000) * 10) / 10

  return {
    monthlyKwhUsage: Math.round(monthlyKwh),
    recommendedKwp: Math.round(recommendedKwp * 100) / 100,
    totalPanels,
    panelWattage: STANDARD_PANEL_WP,
    inverterCapacityKw,
    estimatedMonthlyProductionKwh,
    estimatedMonthlySavingsIDR,
    estimatedAnnualSavingsIDR,
    estimatedInvestmentIDR,
    estimatedPaybackPeriodYears,
    co2ReductionTonsPerYear,
  }
}
