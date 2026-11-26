import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  Calculator, 
  Sun, 
  Zap, 
  TrendingDown, 
  Leaf, 
  Calendar, 
  ArrowRight, 
  Info,
  CheckCircle2,
  DollarSign
} from 'lucide-react'
import { calculateSolarRequirement, SolarCalculatorInput, SolarCalculatorResult } from '@/utils/solarCalculator'
import { formatCurrency } from '@/utils/formatters'

export const SolarCalculatorPage: React.FC = () => {
  const [formData, setFormData] = useState<SolarCalculatorInput>({
    buildingType: 'residential',
    electricityCapacityVA: 3500,
    monthlyBillIDR: 2500000,
    systemType: 'on_grid',
    targetOffsetPercentage: 80,
    locationSunHours: 4.5,
  })

  const [result, setResult] = useState<SolarCalculatorResult>(() => calculateSolarRequirement(formData))

  const handleInputChange = (field: keyof SolarCalculatorInput, value: any) => {
    const updated = { ...formData, [field]: value }
    setFormData(updated)
    setResult(calculateSolarRequirement(updated))
  }

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary/15 text-primary text-xs font-semibold rounded-full mb-3">
            <Calculator className="w-4 h-4 text-secondary" />
            Simulasi Kebutuhan & Penghematan Listrik
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Kalkulator Surya PLTS Indonesia
          </h1>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            Hitung estimasi kapasitas panel surya, potensi pemotongan tagihan listrik bulanan, dan lama masa balik modal (ROI) berdasarkan kondisi atap dan beban pemakaian Anda.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Input Form Column */}
          <div className="lg:col-span-5 bg-white p-6 sm:p-8 rounded-2xl border border-border shadow-sm space-y-6">
            <h2 className="text-lg font-bold text-slate-900 flex items-center gap-2 pb-3 border-b border-border">
              <Sun className="w-5 h-5 text-secondary" /> Parameter Pemakaian Listrik
            </h2>

            {/* Building Type */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Tipe Properti / Bangunan</label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { id: 'residential', label: 'Rumah' },
                  { id: 'commercial', label: 'Bisnis / Ruko' },
                  { id: 'industrial', label: 'Pabrik / Gudang' },
                ].map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => handleInputChange('buildingType', t.id)}
                    className={`py-2 text-xs font-semibold rounded-lg border transition ${
                      formData.buildingType === t.id
                        ? 'bg-primary text-white border-primary shadow-sm'
                        : 'bg-white text-slate-600 border-border hover:bg-slate-50'
                    }`}
                  >
                    {t.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Daya Listrik Terpasang (VA) */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Daya Listrik Terpasang PLN (VA)
              </label>
              <select
                value={formData.electricityCapacityVA}
                onChange={(e) => handleInputChange('electricityCapacityVA', Number(e.target.value))}
                className="w-full px-3.5 py-2.5 bg-slate-50 border border-border rounded-lg text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              >
                <option value={1300}>1.300 VA</option>
                <option value={2200}>2.200 VA</option>
                <option value={3500}>3.500 VA</option>
                <option value={4400}>4.400 VA</option>
                <option value={5500}>5.500 VA</option>
                <option value={6600}>6.600 VA</option>
                <option value={10600}>10.600 VA (3-Phasa)</option>
                <option value={13200}>13.200 VA (3-Phasa)</option>
                <option value={22000}>22.000 VA (3-Phasa)</option>
                <option value={33000}>33.000 VA (3-Phasa)</option>
                <option value={66000}>66.000 VA (Industri)</option>
              </select>
            </div>

            {/* Tagihan Listrik Bulanan */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-semibold text-slate-700">Rata-rata Tagihan Listrik / Bulan</label>
                <span className="text-sm font-bold text-primary">{formatCurrency(formData.monthlyBillIDR)}</span>
              </div>
              <input
                type="range"
                min={500000}
                max={25000000}
                step={250000}
                value={formData.monthlyBillIDR}
                onChange={(e) => handleInputChange('monthlyBillIDR', Number(e.target.value))}
                className="w-full accent-primary h-2 bg-slate-200 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-muted mt-1">
                <span>Rp 500rb</span>
                <span>Rp 12.5 Juta</span>
                <span>Rp 25 Juta+</span>
              </div>
            </div>

            {/* System Type */}
            <div>
              <label className="block text-sm font-semibold text-slate-700 mb-2">Pilihan Sistem PLTS</label>
              <div className="grid grid-cols-2 gap-3">
                <div
                  onClick={() => handleInputChange('systemType', 'on_grid')}
                  className={`p-3.5 rounded-xl border cursor-pointer transition ${
                    formData.systemType === 'on_grid'
                      ? 'border-primary bg-primary/5 ring-1 ring-primary'
                      : 'border-border hover:bg-slate-50'
                  }`}
                >
                  <p className="font-bold text-sm text-slate-800">On-Grid System</p>
                  <p className="text-xs text-muted mt-1 leading-relaxed">
                    Terkoneksi langsung PLN tanpa baterai. Biaya paling terjangkau & ROI tercepat.
                  </p>
                </div>
                <div
                  onClick={() => handleInputChange('systemType', 'hybrid')}
                  className={`p-3.5 rounded-xl border cursor-pointer transition ${
                    formData.systemType === 'hybrid'
                      ? 'border-primary bg-primary/5 ring-1 ring-primary'
                      : 'border-border hover:bg-slate-50'
                  }`}
                >
                  <p className="font-bold text-sm text-slate-800">Hybrid System</p>
                  <p className="text-xs text-muted mt-1 leading-relaxed">
                    Dilengkapi baterai cadangan Lithium. Listrik tetap nyala saat PLN padam.
                  </p>
                </div>
              </div>
            </div>

            {/* Target Pemenuhan Energi */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-semibold text-slate-700">Target Pemenuhan Energi</label>
                <span className="text-sm font-bold text-secondary">{formData.targetOffsetPercentage}%</span>
              </div>
              <input
                type="range"
                min={30}
                max={100}
                step={5}
                value={formData.targetOffsetPercentage}
                onChange={(e) => handleInputChange('targetOffsetPercentage', Number(e.target.value))}
                className="w-full accent-secondary h-2 bg-slate-200 rounded-lg cursor-pointer"
              />
            </div>
          </div>

          {/* Result Column */}
          <div className="lg:col-span-7 space-y-6">
            {/* Highlights Card */}
            <div className="bg-gradient-to-br from-primary to-slate-900 text-white rounded-2xl p-6 sm:p-8 shadow-md relative overflow-hidden">
              <div className="absolute right-0 top-0 translate-x-12 -translate-y-12 w-64 h-64 bg-secondary/20 rounded-full blur-3xl pointer-events-none"></div>

              <div className="relative z-10">
                <p className="text-xs uppercase tracking-wider text-accent font-semibold mb-1">
                  Rekomendasi Kapasitas Optimal
                </p>
                <div className="flex flex-wrap items-baseline gap-4 mb-6">
                  <h3 className="text-4xl sm:text-5xl font-extrabold tracking-tight">
                    {result.recommendedKwp} <span className="text-2xl font-medium text-slate-300">kWp</span>
                  </h3>
                  <span className="text-sm bg-white/10 px-3 py-1 rounded-full text-slate-200 border border-white/10">
                    {result.totalPanels} Unit Panel {result.panelWattage}Wp
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/15">
                  <div>
                    <span className="text-xs text-slate-300 flex items-center gap-1.5 mb-1">
                      <TrendingDown className="w-3.5 h-3.5 text-accent" /> Hemat Per Bulan
                    </span>
                    <p className="text-lg font-bold text-accent">
                      {formatCurrency(result.estimatedMonthlySavingsIDR)}
                    </p>
                  </div>
                  <div>
                    <span className="text-xs text-slate-300 flex items-center gap-1.5 mb-1">
                      <Calendar className="w-3.5 h-3.5 text-accent" /> Balik Modal (BEP)
                    </span>
                    <p className="text-lg font-bold text-white">
                      ~ {result.estimatedPaybackPeriodYears} Tahun
                    </p>
                  </div>
                  <div>
                    <span className="text-xs text-slate-300 flex items-center gap-1.5 mb-1">
                      <Leaf className="w-3.5 h-3.5 text-green-300" /> Reduksi CO2
                    </span>
                    <p className="text-lg font-bold text-green-300">
                      {result.co2ReductionTonsPerYear} Ton/Thn
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Detailed Metrics Breakdown */}
            <div className="bg-white p-6 sm:p-8 rounded-2xl border border-border shadow-sm">
              <h3 className="text-base font-bold text-slate-900 mb-4 flex items-center gap-2">
                <Zap className="w-5 h-5 text-amber-500" /> Rincian Teknis & Finansial
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex justify-between items-center">
                  <span className="text-slate-600">Estimasi Produksi / Bulan:</span>
                  <span className="font-bold text-slate-900">{result.estimatedMonthlyProductionKwh} kWh</span>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex justify-between items-center">
                  <span className="text-slate-600">Kapasitas Inverter:</span>
                  <span className="font-bold text-slate-900">{result.inverterCapacityKw} kW</span>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex justify-between items-center">
                  <span className="text-slate-600">Penghematan 1 Tahun:</span>
                  <span className="font-bold text-secondary">{formatCurrency(result.estimatedAnnualSavingsIDR)}</span>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 flex justify-between items-center">
                  <span className="text-slate-600">Estimasi Biaya Investasi:</span>
                  <span className="font-bold text-slate-900">{formatCurrency(result.estimatedInvestmentIDR)}</span>
                </div>
              </div>

              {/* Disclaimer notice */}
              <div className="mt-6 p-4 rounded-xl bg-amber-50 border border-amber-200/60 flex items-start gap-3 text-xs text-amber-800 leading-relaxed">
                <Info className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <p>
                  <strong>Catatan & Penafian:</strong> Hasil perhitungan ini merupakan simulasi dan estimasi awal berdasarkan rata-rata insolasi matahari di Indonesia (4.5 PSH). Desain teknis akhir, kapasitas aktual, dan penawaran pasti akan ditentukan setelah survei teknis lokasi atap dan audit kelistrikan oleh tim engineering Green Energy.
                </p>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex flex-col sm:flex-row gap-3">
                <Link
                  to={`/konsultasi?type=${formData.systemType}&capacity=${result.recommendedKwp}&bill=${formData.monthlyBillIDR}`}
                  className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-primary text-white font-semibold rounded-xl hover:bg-primary-800 transition shadow-sm"
                >
                  Ajukan Survei & Penawaran Berdasarkan Hasil Ini
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/paket-plts"
                  className="inline-flex items-center justify-center px-6 py-3.5 bg-slate-100 text-slate-700 font-semibold rounded-xl hover:bg-slate-200 transition"
                >
                  Lihat Paket Terkait
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
