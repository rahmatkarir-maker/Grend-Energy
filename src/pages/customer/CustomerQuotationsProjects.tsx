import React, { useState } from 'react'
import { FileText, Download, Check, X, ShieldCheck } from 'lucide-react'
import { formatCurrency, formatDate } from '@/utils/formatters'
import jsPDF from 'jspdf'
import 'jspdf-autotable'

export const CustomerQuotationsPage: React.FC = () => {
  const [quotations, setQuotations] = useState([
    {
      id: 'q1',
      quotation_number: 'QUO-202602-1001',
      package_name: 'Paket Mandiri Hybrid 5.5 kWp + Storage 4.8kWh',
      capacity_kwp: 5.5,
      grand_total: 98000000,
      valid_until: '2026-03-15',
      status: 'sent' as 'sent' | 'accepted' | 'rejected',
      terms: 'Termasuk garansi panel 25 tahun, garansi inverter 5 tahun, dan garansi baterai lithium 10 tahun.',
    },
  ])

  const handleAction = (id: string, newStatus: 'accepted' | 'rejected') => {
    setQuotations(quotations.map((q) => (q.id === id ? { ...q, status: newStatus } : q)))
  }

  const handleDownloadPDF = (q: any) => {
    const doc = new jsPDF()
    doc.setFontSize(16)
    doc.setTextColor(20, 83, 45)
    doc.text('GREEN ENERGY INDONESIA - QUOTATION', 14, 20)
    doc.setFontSize(10)
    doc.setTextColor(100)
    doc.text(`Nomor: ${q.quotation_number} | Berlaku Hingga: ${formatDate(q.valid_until)}`, 14, 28)
    ;(doc as any).autoTable({
      startY: 36,
      head: [['Deskripsi Komponen', 'Kapasitas', 'Total Investasi']],
      body: [[q.package_name, `${q.capacity_kwp} kWp`, formatCurrency(q.grand_total)]],
      headStyles: { fillColor: [20, 83, 45] },
    })
    doc.save(`${q.quotation_number}.pdf`)
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-slate-900">Daftar Surat Penawaran (Quotation)</h1>
        <p className="text-xs text-slate-500">
          Tinjau dokumen penawaran harga resmi dari Green Energy dan setujui untuk melanjutkan ke tahap penerbitan pesanan dan pemasangan.
        </p>
      </div>

      <div className="space-y-4">
        {quotations.map((q) => (
          <div key={q.id} className="bg-white rounded-2xl border border-border p-6 shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-4">
              <div>
                <span className="font-mono text-xs font-bold text-slate-900">{q.quotation_number}</span>
                <h3 className="text-base font-bold text-slate-900 mt-0.5">{q.package_name}</h3>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xl font-black text-primary">{formatCurrency(q.grand_total)}</span>
                <span
                  className={`px-2.5 py-1 rounded-full text-[10px] font-black uppercase ${
                    q.status === 'accepted'
                      ? 'bg-emerald-100 text-emerald-800'
                      : q.status === 'rejected'
                      ? 'bg-red-100 text-red-800'
                      : 'bg-blue-100 text-blue-800'
                  }`}
                >
                  {q.status === 'sent' ? 'MENUNGGU PERSETUJUAN' : q.status.toUpperCase()}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs text-slate-600">
              <div>
                <span className="text-muted block">Masa Berlaku Penawaran:</span>
                <span className="font-semibold text-slate-800">{formatDate(q.valid_until)}</span>
              </div>
              <div>
                <span className="text-muted block">Jaminan Garansi:</span>
                <span className="font-semibold text-slate-800">{q.terms}</span>
              </div>
            </div>

            <div className="pt-4 border-t border-border flex flex-wrap justify-between items-center gap-3">
              <button
                onClick={() => handleDownloadPDF(q)}
                className="inline-flex items-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg"
              >
                <Download className="w-4 h-4" /> Unduh Dokumen PDF
              </button>

              {q.status === 'sent' && (
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => handleAction(q.id, 'rejected')}
                    className="px-4 py-2 border border-red-200 text-red-600 hover:bg-red-50 text-xs font-bold rounded-lg"
                  >
                    Tolak Penawaran
                  </button>
                  <button
                    onClick={() => handleAction(q.id, 'accepted')}
                    className="px-4 py-2 bg-primary hover:bg-primary-800 text-white text-xs font-bold rounded-lg shadow-sm"
                  >
                    Setujui Penawaran & Buat Order
                  </button>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export const CustomerProjectsPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-xl font-bold text-slate-900">Pelacakan Proyek & Instalasi Lapangan</h1>
        <p className="text-xs text-slate-500">
          Pantau tahapan pemasangan atap, pengujian inverter, dan pembaruan log harian teknisi.
        </p>
      </div>

      <div className="bg-white rounded-2xl border border-border p-6 shadow-sm space-y-6">
        <div className="flex justify-between items-start border-b border-border pb-4">
          <div>
            <span className="text-xs font-bold text-secondary uppercase">Nomor Proyek: PRJ-202602-1001</span>
            <h3 className="text-base font-bold text-slate-900 mt-1">Sistem PLTS 5.5 kWp Hybrid Rumah Tinggal</h3>
            <p className="text-xs text-slate-500">Lokasi: Cluster Foresta, BSD City, Tangerang Selatan</p>
          </div>
          <span className="px-3 py-1 bg-amber-100 text-amber-800 text-xs font-bold rounded-full">
            65% Selesai
          </span>
        </div>

        {/* Milestone Steps */}
        <div className="space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">Tahapan Milestone</h4>
          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl">
              <span className="font-bold text-emerald-800 block">1. Survei Lokasi</span>
              <span className="text-[11px] text-emerald-700">Selesai (18 Feb 2026)</span>
            </div>
            <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl">
              <span className="font-bold text-emerald-800 block">2. Material Tiba</span>
              <span className="text-[11px] text-emerald-700">Selesai (21 Feb 2026)</span>
            </div>
            <div className="p-3 bg-primary/10 border border-primary/30 rounded-xl">
              <span className="font-bold text-primary block">3. Instalasi Atap</span>
              <span className="text-[11px] text-primary">Sedang Berjalan (65%)</span>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-400">
              <span className="font-bold block">4. Commissioning & SLO</span>
              <span className="text-[11px]">Jadwal 05 Maret 2026</span>
            </div>
          </div>
        </div>

        {/* Technician Log Updates */}
        <div className="space-y-3 pt-4 border-t border-border">
          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700">Catatan Harian Teknisi Lapangan</h4>
          <div className="p-3 bg-slate-50 rounded-xl border border-slate-100 space-y-1 text-xs">
            <div className="flex justify-between items-center text-slate-500">
              <span className="font-semibold text-slate-800">Teknisi: Ahmad Faisal (Lead PV Installer)</span>
              <span>24 Februari 2026, 16:30 WIB</span>
            </div>
            <p className="text-slate-700">
              Pemasangan 10 unit rangka rel aluminium pada atap genteng telah selesai dengan penguatan waterproof sealant. Dilanjutkan penarikan kabel DC surya ke ruang panel inverter.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}
