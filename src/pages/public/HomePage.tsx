import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  Sun, 
  ArrowRight, 
  ShieldCheck, 
  CheckCircle, 
  Zap, 
  Award, 
  TrendingDown, 
  Wrench, 
  ChevronRight,
  Sparkles
} from 'lucide-react'
import { formatCurrency } from '@/utils/formatters'

export const HomePage: React.FC = () => {
  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-b from-emerald-950 via-slate-900 to-slate-900 text-white pt-20 pb-28">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#16a34a10_1px,transparent_1px),linear-gradient(to_bottom,#16a34a10_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-secondary/20 border border-secondary/30 text-accent text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5" />
                Penyedia Solusi Tenaga Surya Terpercaya Indonesia
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
                Masa Depan Energi Bersih <br className="hidden sm:inline" />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent via-emerald-400 to-secondary">
                  Dimulai dari Atap Anda.
                </span>
              </h1>
              <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                Kurangi tagihan listrik PLN hingga 80%, amankan pasokan energi mandiri, dan investasikan properti Anda dengan sistem PLTS On-Grid & Hybrid berkualitas standar internasional.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-4">
                <Link
                  to="/konsultasi"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-secondary text-white font-bold rounded-xl shadow-lg hover:bg-emerald-600 transition"
                >
                  Konsultasi & Survei Gratis
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/kalkulator"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 bg-white/10 hover:bg-white/15 text-white font-semibold rounded-xl border border-white/20 transition backdrop-blur-sm"
                >
                  Hitung Kebutuhan PLTS
                </Link>
                <Link
                  to="/produk"
                  className="inline-flex items-center justify-center gap-2 px-6 py-4 text-slate-300 hover:text-white font-semibold transition"
                >
                  Lihat Katalog
                </Link>
              </div>

              {/* Trust Indicators */}
              <div className="pt-8 border-t border-slate-800 grid grid-cols-3 gap-6 text-slate-300">
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-white">25 Thn</div>
                  <div className="text-xs text-slate-400">Garansi Kinerja Panel</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-white">80%</div>
                  <div className="text-xs text-slate-400">Hemat Tagihan Listrik</div>
                </div>
                <div>
                  <div className="text-2xl sm:text-3xl font-black text-white">Tier-1</div>
                  <div className="text-xs text-slate-400">Komponen Bersertifikasi</div>
                </div>
              </div>
            </div>

            {/* Hero Visual Card */}
            <div className="lg:col-span-5">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="relative rounded-2xl overflow-hidden border border-slate-700 shadow-2xl group">
                  <img
                    src="https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&w=1000&q=80"
                    alt="Pemasangan PLTS Surya Green Energy"
                    className="w-full h-96 object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent"></div>
                  <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-slate-900/90 backdrop-blur-md border border-slate-800 text-xs text-slate-200 space-y-1">
                    <div className="flex items-center justify-between text-white font-bold text-sm">
                      <span>Proyek Residensial BSD City</span>
                      <span className="text-accent">5.5 kWp Hybrid</span>
                    </div>
                    <p className="text-slate-400">Tagihan PLN turun dari Rp 3.800.000 menjadi Rp 920.000/bln.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. SOLAR ENERGY BENEFITS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-wider text-secondary mb-2">Mengapa PLTS Surya?</h2>
            <p className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Investasi Finansial Nyata dengan Dampak Lingkungan Positif
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200/80 hover:shadow-md transition">
              <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center mb-6">
                <TrendingDown className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Hemat Tagihan Hingga 80%</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Manfaatkan radiasi matahari melimpah di Indonesia untuk memotong konsumsi kWh PLN Anda di waktu beban puncak.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200/80 hover:shadow-md transition">
              <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center mb-6">
                <Zap className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Keandalan Daya Tanpa Mati Listrik</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Dengan opsi sistem Hybrid dan penyimpanan baterai LiFePO4 cerdas, aktivitas rumah dan operasional bisnis tetap aman saat PLN padam.
              </p>
            </div>

            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200/80 hover:shadow-md transition">
              <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center mb-6">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3">Meningkatkan Nilai Properti</h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Bangunan beratap panel surya terbukti memiliki valuasi aset lebih tinggi dan memenuhi kriteria Sertifikasi Bangunan Hijau (Green Building).
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED PACKAGES */}
      <section className="py-20 bg-slate-50 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-secondary mb-2">Paket Siap Pasang</h2>
              <p className="text-3xl font-extrabold text-slate-900 tracking-tight">
                Pilihan Sistem PLTS Paling Populer
              </p>
            </div>
            <Link to="/paket-plts" className="inline-flex items-center gap-1.5 text-sm font-bold text-primary hover:text-secondary mt-4 md:mt-0">
              Lihat Seluruh Paket <ChevronRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Package 1 */}
            <div className="bg-white rounded-2xl border border-border p-6 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-primary bg-primary/10 px-3 py-1 rounded-full">Residensial</span>
                <h3 className="text-xl font-bold text-slate-900 mt-4 mb-2">Paket On-Grid 3.3 kWp</h3>
                <p className="text-xs text-muted leading-relaxed mb-6">
                  Cocok untuk rumah daya PLN 3.500 - 5.500 VA dengan rata-rata tagihan 1.5 - 2.5 juta/bulan.
                </p>
                <div className="text-2xl font-black text-slate-900 mb-4">{formatCurrency(48500000)}</div>
                <ul className="space-y-2.5 text-xs text-slate-600 border-t border-border pt-4">
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-secondary" /> 6 Unit Panel Monocrystalline 550Wp</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-secondary" /> 1 Unit Inverter On-Grid 5kW WiFi</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-secondary" /> Sudah Termasuk Jasa Pemasangan & SLO</li>
                </ul>
              </div>
              <Link to="/paket-plts/paket-hemat-rumah-tangga-33-kwp" className="mt-6 w-full py-2.5 text-center bg-primary text-white text-sm font-semibold rounded-lg hover:bg-primary-800 transition">
                Rincian Spesifikasi
              </Link>
            </div>

            {/* Package 2 (Featured) */}
            <div className="bg-white rounded-2xl border-2 border-secondary p-6 shadow-md flex flex-col justify-between relative">
              <div className="absolute -top-3.5 right-6 bg-secondary text-white text-[11px] font-black uppercase px-3 py-1 rounded-full tracking-wider shadow">
                Paling Diminati
              </div>
              <div>
                <span className="text-xs font-bold text-secondary bg-secondary/15 px-3 py-1 rounded-full">Hybrid Cerdas</span>
                <h3 className="text-xl font-bold text-slate-900 mt-4 mb-2">Paket Hybrid 5.5 kWp + 4.8kWh</h3>
                <p className="text-xs text-muted leading-relaxed mb-6">
                  Sistem On-Grid dengan cadangan baterai Lithium, bebas cemas pemadaman listrik PLN kapan pun.
                </p>
                <div className="text-2xl font-black text-primary mb-4">{formatCurrency(98000000)}</div>
                <ul className="space-y-2.5 text-xs text-slate-600 border-t border-border pt-4">
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-secondary" /> 10 Unit Panel Monocrystalline 550Wp</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-secondary" /> Inverter Hybrid Cerdas 8kW + UPS Ready</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-secondary" /> Baterai LiFePO4 4.8kWh 48V Modular</li>
                </ul>
              </div>
              <Link to="/paket-plts/paket-mandiri-hybrid-55-kwp" className="mt-6 w-full py-2.5 text-center bg-secondary text-white text-sm font-semibold rounded-lg hover:bg-emerald-600 transition">
                Rincian Spesifikasi
              </Link>
            </div>

            {/* Package 3 */}
            <div className="bg-white rounded-2xl border border-border p-6 shadow-sm flex flex-col justify-between">
              <div>
                <span className="text-xs font-bold text-blue-600 bg-blue-50 px-3 py-1 rounded-full">Komersial 3-Phasa</span>
                <h3 className="text-xl font-bold text-slate-900 mt-4 mb-2">Paket Komersial 20 kWp</h3>
                <p className="text-xs text-muted leading-relaxed mb-6">
                  Dirancang untuk kantor, kafe, klinik, dan ruko dengan beban operasional tinggi di siang hari.
                </p>
                <div className="text-2xl font-black text-slate-900 mb-4">{formatCurrency(275000000)}</div>
                <ul className="space-y-2.5 text-xs text-slate-600 border-t border-border pt-4">
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-secondary" /> 36 Unit Panel Tier-1 High Efficiency</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-secondary" /> Inverter Komersial 3-Phasa 20kW</li>
                  <li className="flex items-center gap-2"><CheckCircle className="w-4 h-4 text-secondary" /> Sistem Proteksi Petir & Grounding Premium</li>
                </ul>
              </div>
              <Link to="/paket-plts/paket-komersial-kantor-20-kwp" className="mt-6 w-full py-2.5 text-center bg-slate-900 text-white text-sm font-semibold rounded-lg hover:bg-slate-800 transition">
                Rincian Spesifikasi
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. HOW IT WORKS */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-xs font-bold uppercase tracking-wider text-secondary mb-2">Alur Kerja Mudah</h2>
            <p className="text-3xl font-extrabold text-slate-900 tracking-tight">
              Langkah Menuju Mandiri Energi Bersih
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center p-6 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-black text-lg mx-auto mb-4">1</div>
              <h4 className="font-bold text-slate-900 mb-2">Konsultasi Awal</h4>
              <p className="text-xs text-slate-600 leading-relaxed">Sampaikan estimasi tagihan PLN dan kebutuhan sistem Anda melalui website kami.</p>
            </div>

            <div className="text-center p-6 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-black text-lg mx-auto mb-4">2</div>
              <h4 className="font-bold text-slate-900 mb-2">Survei Teknis Lokasi</h4>
              <p className="text-xs text-slate-600 leading-relaxed">Tim engineering mengukur kemiringan atap, orientasi sinar matahari, dan kelistrikan.</p>
            </div>

            <div className="text-center p-6 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-black text-lg mx-auto mb-4">3</div>
              <h4 className="font-bold text-slate-900 mb-2">Penawaran & Desain</h4>
              <p className="text-xs text-slate-600 leading-relaxed">Menerima dokumen penawaran harga transparan, simulasi produksi energi, dan kontrak kerja.</p>
            </div>

            <div className="text-center p-6 rounded-2xl bg-slate-50 border border-slate-100">
              <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center font-black text-lg mx-auto mb-4">4</div>
              <h4 className="font-bold text-slate-900 mb-2">Instalasi & Serah Terima</h4>
              <p className="text-xs text-slate-600 leading-relaxed">Pemasangan rapi standar K3, pengujian commissioning, dan aplikasi monitoring aktif.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. CTA SECTION */}
      <section className="py-16 bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-6">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Siap Mengurangi Biaya Listrik Bulanan Anda?
          </h2>
          <p className="text-slate-200 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
            Dapatkan estimasi penawaran resmi dan jadwal survei gratis ke lokasi Anda tanpa biaya tersembunyi.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
            <Link
              to="/konsultasi"
              className="px-8 py-4 bg-secondary text-white font-bold rounded-xl shadow-lg hover:bg-emerald-600 transition"
            >
              Mulai Konsultasi Gratis Sekarang
            </Link>
            <Link
              to="/kalkulator"
              className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-xl border border-white/20 transition"
            >
              Coba Simulasi Kalkulator
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
