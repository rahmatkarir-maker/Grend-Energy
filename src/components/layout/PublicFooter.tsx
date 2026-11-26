import React from 'react'
import { Link } from 'react-router-dom'
import { Sun, Mail, Phone, MapPin, ShieldCheck, Award, Clock } from 'lucide-react'

export const PublicFooter: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 mb-12">
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-secondary flex items-center justify-center text-white shadow-md">
                <Sun className="w-5 h-5 text-amber-300" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-white flex items-center gap-1">
                GREEN<span className="text-secondary font-extrabold">ENERGY</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed pr-6">
              Platform terintegrasi penyedia solusi Pembangkit Listrik Tenaga Surya (PLTS) On-Grid, Off-Grid, dan Hybrid untuk hunian, komersial, dan sektor industri di seluruh Indonesia.
            </p>
            <div className="flex flex-col gap-2.5 text-xs text-slate-300 pt-2">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-secondary shrink-0 mt-0.5" />
                <span>Green Energy Tower Lt. 12, Jl. Sudirman Kav. 55, Jakarta Selatan 12190</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-secondary shrink-0" />
                <span>+62 21 8899 7700 / +62 853-5247-9910</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-secondary shrink-0" />
                <span>contact@greenenergy.id</span>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Navigasi</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/tentang-kami" className="hover:text-secondary transition">Tentang Kami</Link></li>
              <li><Link to="/produk" className="hover:text-secondary transition">Katalog Produk</Link></li>
              <li><Link to="/paket-plts" className="hover:text-secondary transition">Paket Siap Pasang</Link></li>
              <li><Link to="/kalkulator" className="hover:text-secondary transition">Kalkulator Solar PLTS</Link></li>
              <li><Link to="/artikel" className="hover:text-secondary transition">Artikel & Edukasi</Link></li>
              <li><Link to="/kontak" className="hover:text-secondary transition">Kontak & Lokasi</Link></li>
            </ul>
          </div>

          {/* Solutions */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Solusi PLTS</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/paket-plts" className="hover:text-secondary transition">PLTS Rumah Tinggal</Link></li>
              <li><Link to="/paket-plts" className="hover:text-secondary transition">PLTS Kantor & Komersial</Link></li>
              <li><Link to="/paket-plts" className="hover:text-secondary transition">PLTS Industri & Gudang</Link></li>
              <li><Link to="/paket-plts" className="hover:text-secondary transition">Sistem Hybrid Mandiri</Link></li>
              <li><Link to="/konsultasi" className="hover:text-secondary transition">Survei Teknis Lapangan</Link></li>
              <li><Link to="/konsultasi" className="hover:text-secondary transition">Pemeliharaan & O&M</Link></li>
            </ul>
          </div>

          {/* Trust badges */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4">Jaminan Mutu</h4>
            <div className="space-y-3 text-xs text-slate-300">
              <div className="flex items-center gap-2 bg-slate-800/80 p-2.5 rounded-lg border border-slate-700/60">
                <ShieldCheck className="w-5 h-5 text-secondary shrink-0" />
                <span>Garansi Kinerja Panel 25 Tahun</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-800/80 p-2.5 rounded-lg border border-slate-700/60">
                <Award className="w-5 h-5 text-amber-400 shrink-0" />
                <span>Komponen Bersertifikat SNI & Tier-1</span>
              </div>
              <div className="flex items-center gap-2 bg-slate-800/80 p-2.5 rounded-lg border border-slate-700/60">
                <Clock className="w-5 h-5 text-blue-400 shrink-0" />
                <span>Dukungan Monitoring 24/7 Realtime</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 mt-8 border-t border-slate-800 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {new Date().getFullYear()} GREEN ENERGY INDONESIA. Hak Cipta Dilindungi Undang-Undang.</p>
          <div className="flex gap-6">
            <span className="hover:text-slate-400 cursor-pointer">Syarat & Ketentuan</span>
            <span className="hover:text-slate-400 cursor-pointer">Kebijakan Privasi</span>
            <span className="hover:text-slate-400 cursor-pointer">Sertifikasi & Legalitas</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
