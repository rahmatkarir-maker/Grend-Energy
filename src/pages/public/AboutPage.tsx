import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CheckCircle2, Award, Users, ShieldCheck, Target, Zap } from 'lucide-react'

export const AboutPage: React.FC = () => {
  return (
    <div className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Header */}
        <div className="max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-wider text-secondary">Tentang Kami</span>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight mt-2">
            Membangun Kedaulatan Energi Terbarukan di Indonesia
          </h1>
          <p className="mt-4 text-base text-slate-600 leading-relaxed">
            GREEN ENERGY adalah pelopor platform integrasi teknologi surya terkemuka yang menyediakan solusi PLTS terstandarisasi untuk sektor residensial, bisnis, dan industri manufaktur di tanah air.
          </p>
        </div>

        {/* Vision & Mission */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200">
            <Target className="w-8 h-8 text-secondary mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">Visi Kami</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Menjadi mitra transisi energi bersih nomor satu di Indonesia yang terpercaya, menghadirkan kemudahan instalasi tenaga surya dengan efisiensi biaya tertinggi dan keamanan operasional jangka panjang.
            </p>
          </div>

          <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200">
            <Zap className="w-8 h-8 text-secondary mb-4" />
            <h3 className="text-xl font-bold text-slate-900 mb-2">Misi Kami</h3>
            <ul className="text-sm text-slate-600 space-y-2">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-secondary mt-0.5 shrink-0" />
                Memberikan edukasi transparan dan simulasi akurat kelayakan finansial PLTS bagi masyarakat.
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-secondary mt-0.5 shrink-0" />
                Menggunakan hanya komponen panel Tier-1 dan inverter bersertifikat resmi demi keamanan properti.
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-secondary mt-0.5 shrink-0" />
                Menjamin ketersediaan layanan purna jual, pemantauan realtime, dan garansi kinerja hingga 25 tahun.
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
