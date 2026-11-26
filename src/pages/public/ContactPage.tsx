import React from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Clock, MessageSquare, Send } from 'lucide-react'

export const ContactPage: React.FC = () => {
  return (
    <div className="py-12 bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="max-w-3xl">
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Hubungi Kami</h1>
          <p className="text-slate-600 text-sm mt-2">
            Konsultasikan rencana transisi energi surya atap Anda dengan tim spesialis Green Energy Indonesia.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-2xl border border-border shadow-sm space-y-6">
            <h3 className="font-bold text-slate-900 text-base">Kantor Operasional & Workshop</h3>
            
            <div className="space-y-4 text-xs text-slate-600">
              <div className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-secondary mt-0.5 shrink-0" />
                <div>
                  <strong className="text-slate-900 block">Head Office:</strong>
                  Green Energy Tower Lt. 12, Jl. Jend. Sudirman Kav. 55, Jakarta Selatan 12190
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 text-secondary mt-0.5 shrink-0" />
                <div>
                  <strong className="text-slate-900 block">Layanan Telepon & Hotline:</strong>
                  (021) 8899 7700 / +62 853-5247-9910
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 text-secondary mt-0.5 shrink-0" />
                <div>
                  <strong className="text-slate-900 block">Email Resmi:</strong>
                  contact@greenenergy.id / sales@greenenergy.id
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-secondary mt-0.5 shrink-0" />
                <div>
                  <strong className="text-slate-900 block">Jam Operasional:</strong>
                  Senin - Jumat: 08.00 - 18.00 WIB<br />
                  Sabtu: 08.30 - 14.00 WIB (Layanan Survei Lapangan)
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <a
                href="https://wa.me/6285352479910"
                target="_blank"
                rel="noreferrer"
                className="w-full py-3 bg-emerald-600 text-white font-bold rounded-xl hover:bg-emerald-700 transition flex items-center justify-center gap-2 text-xs"
              >
                <MessageSquare className="w-4 h-4" /> Chat Langsung via WhatsApp
              </a>
            </div>
          </div>

          <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-border shadow-sm">
            <h3 className="font-bold text-slate-900 text-base mb-6">Kirim Pesan Pertanyaan</h3>
            <form className="space-y-4 text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Nama Lengkap</label>
                  <input type="text" required placeholder="Budi Santoso" className="w-full p-2.5 bg-slate-50 border border-border rounded-lg text-xs" />
                </div>
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">Email</label>
                  <input type="email" required placeholder="budi@email.com" className="w-full p-2.5 bg-slate-50 border border-border rounded-lg text-xs" />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Subjek</label>
                <input type="text" required placeholder="Pertanyaan Mengenai PLTS Hybrid" className="w-full p-2.5 bg-slate-50 border border-border rounded-lg text-xs" />
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">Pesan Anda</label>
                <textarea rows={4} required placeholder="Tuliskan pertanyaan Anda..." className="w-full p-2.5 bg-slate-50 border border-border rounded-lg text-xs"></textarea>
              </div>

              <button type="button" onClick={() => alert('Pesan Anda telah terkirim ke customer care Green Energy.')} className="px-6 py-2.5 bg-primary text-white font-bold rounded-lg hover:bg-primary-800 transition">
                Kirim Pesan
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}
