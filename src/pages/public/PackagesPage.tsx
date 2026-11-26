import React from 'react'
import { Link } from 'react-router-dom'
import { CheckCircle2, Zap, ArrowRight, ShieldCheck } from 'lucide-react'
import { formatCurrency } from '@/utils/formatters'

export const PackagesPage: React.FC = () => {
  const packages = [
    {
      id: 'p1',
      name: 'Paket Hemat Rumah Tangga 3.3 kWp On-Grid',
      slug: 'paket-hemat-rumah-tangga-33-kwp',
      type: 'On-Grid Residential',
      capacity: '3.3 kWp',
      production: '420 kWh / Bulan',
      price: 48500000,
      description: 'Ideal untuk rumah dengan daya PLN 3.500 - 5.500 VA. Memotong pengeluaran tagihan listrik PLN hingga 70%.',
      items: [
        '6 Unit Panel Monocrystalline 550Wp Tier-1',
        '1 Unit Inverter On-Grid 5kW Single Phase WiFi',
        'Rangka Mounting Aluminium Roof Anti-Karat',
        'Jasa Instalasi Standar K3, Uji SLO & Commissioning',
      ],
    },
    {
      id: 'p2',
      name: 'Paket Mandiri Hybrid 5.5 kWp + Storage 4.8kWh',
      slug: 'paket-mandiri-hybrid-55-kwp',
      type: 'Hybrid Residential & Commercial',
      capacity: '5.5 kWp',
      production: '680 kWh / Bulan',
      price: 98000000,
      featured: true,
      description: 'Sistem On-Grid cerdas dengan cadangan baterai Lithium LiFePO4, listrik rumah tetap aktif saat terjadi pemadaman.',
      items: [
        '10 Unit Panel Monocrystalline 550Wp Tier-1',
        '1 Unit Inverter Hybrid Smart 8kW Dual MPPT',
        '1 Unit Baterai Lithium LiFePO4 4.8kWh 48V (6000 Cycles)',
        'Sistem Otomatis ATS UPS Switching Tanpa Jeda',
        'Garansi Kinerja Panel 25 Tahun & Baterai 10 Tahun',
      ],
    },
    {
      id: 'p3',
      name: 'Paket Komersial & Kantor 20 kWp 3-Phasa',
      slug: 'paket-komersial-kantor-20-kwp',
      type: 'Commercial 3-Phase',
      capacity: '20.0 kWp',
      production: '2.600 kWh / Bulan',
      price: 275000000,
      description: 'Solusi pangkas biaya operasional kantor ruko, kafe, klinik, dan gudang di jam kerja operasional siang hari.',
      items: [
        '36 Unit Panel Monocrystalline High Efficiency',
        'Inverter Komersial 3-Phasa 20kW IP65',
        'Sistem Proteksi Arrester & Grounding Premium',
        'Dashboard Monitoring Multi-User Realtime Cloud',
      ],
    },
  ]

  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mb-12">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Paket Pemasangan PLTS Siap Pasang</h1>
          <p className="text-slate-600 text-sm mt-2">
            Semua paket telah mencakup modul surya, inverter, instalasi kabel PV, sistem proteksi petir, dan uji laik operasi resmi.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`bg-white rounded-2xl border p-6 flex flex-col justify-between shadow-sm transition ${
                pkg.featured ? 'border-2 border-secondary ring-1 ring-secondary' : 'border-border'
              }`}
            >
              <div>
                <span className="text-xs font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">
                  {pkg.type}
                </span>
                <h3 className="text-xl font-bold text-slate-900 mt-4 mb-2">{pkg.name}</h3>
                <p className="text-xs text-slate-600 leading-relaxed mb-4">{pkg.description}</p>

                <div className="py-3 border-y border-slate-100 flex justify-between items-center text-xs">
                  <span className="text-muted">Kapasitas Puncak:</span>
                  <span className="font-bold text-slate-900">{pkg.capacity}</span>
                </div>
                <div className="py-3 border-b border-slate-100 flex justify-between items-center text-xs">
                  <span className="text-muted">Estimasi Produksi:</span>
                  <span className="font-bold text-secondary">{pkg.production}</span>
                </div>

                <div className="my-6">
                  <span className="text-xs text-muted block">Investasi Mulai:</span>
                  <span className="text-2xl font-black text-primary">{formatCurrency(pkg.price)}</span>
                </div>

                <div className="space-y-2 text-xs text-slate-600">
                  <span className="font-bold text-slate-800 block text-[11px] uppercase tracking-wider">Komponen Termasuk:</span>
                  {pkg.items.map((item, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-secondary mt-0.5 shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-slate-100">
                <Link
                  to={`/konsultasi?type=${pkg.slug}`}
                  className="w-full py-3 bg-primary text-white text-xs font-bold rounded-xl hover:bg-primary-800 transition flex items-center justify-center gap-1.5"
                >
                  Pesan & Minta Penawaran Resmi <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
