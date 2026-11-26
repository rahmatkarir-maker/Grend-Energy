import React, { useState } from 'react'
import { Plus, Search, FileText, Download, Check, X, Send } from 'lucide-react'
import { formatCurrency, formatDate } from '@/utils/formatters'
import jsPDF from 'jspdf'
import 'jspdf-autotable'

interface QuotationRecord {
  id: string
  quotation_number: string
  customer_name: string
  customer_email: string
  system_name: string
  capacity_kwp: number
  grand_total: number
  valid_until: string
  status: 'draft' | 'sent' | 'accepted' | 'rejected'
}

const INITIAL_QUOTATIONS: QuotationRecord[] = [
  {
    id: 'q1',
    quotation_number: 'QUO-202602-1001',
    customer_name: 'Bambang Trihatmojo',
    customer_email: 'bambang.th@gmail.com',
    system_name: 'Paket Mandiri Hybrid 5.5 kWp + Storage 4.8kWh',
    capacity_kwp: 5.5,
    grand_total: 98000000,
    valid_until: '2026-03-15',
    status: 'accepted',
  },
  {
    id: 'q2',
    quotation_number: 'QUO-202602-1002',
    customer_name: 'PT Cipta Mandiri Logistik',
    customer_email: 'hendra.kusuma@ciptamandiri.co.id',
    system_name: 'Paket Komersial & Kantor 20 kWp 3-Phasa',
    capacity_kwp: 20.0,
    grand_total: 275000000,
    valid_until: '2026-03-20',
    status: 'sent',
  },
]

export const AdminQuotationsPage: React.FC = () => {
  const [quotations, setQuotations] = useState<QuotationRecord[]>(INITIAL_QUOTATIONS)
  const [search, setSearch] = useState('')

  // Export Quotation to PDF (jsPDF)
  const handleExportPDF = (q: QuotationRecord) => {
    const doc = new jsPDF()

    // Header Green Energy
    doc.setFontSize(18)
    doc.setTextColor(20, 83, 45) // Primary Green
    doc.text('GREEN ENERGY INDONESIA', 14, 20)

    doc.setFontSize(10)
    doc.setTextColor(100)
    doc.text('Solusi Pembangkit Listrik Tenaga Surya (PLTS) Terintegrasi', 14, 26)
    doc.text('Green Energy Tower Lt. 12, Jl. Sudirman Kav. 55, Jakarta Selatan', 14, 31)
    doc.text('Email: contact@greenenergy.id | WhatsApp: +62 853-5247-9910', 14, 36)

    doc.setDrawColor(200)
    doc.line(14, 40, 196, 40)

    // Quotation Details
    doc.setFontSize(14)
    doc.setTextColor(15, 23, 42)
    doc.text(`SURAT PENAWARAN HARGA (QUOTATION)`, 14, 48)

    doc.setFontSize(10)
    doc.text(`Nomor Dokumen: ${q.quotation_number}`, 14, 56)
    doc.text(`Kepada Yth: ${q.customer_name}`, 14, 62)
    doc.text(`Email Klien: ${q.customer_email}`, 14, 68)
    doc.text(`Berlaku Hingga: ${formatDate(q.valid_until)}`, 14, 74)

    // Items Table
    ;(doc as any).autoTable({
      startY: 82,
      head: [['No', 'Uraian Komponen & Spesifikasi', 'Kapasitas', 'Total Investasi']],
      body: [
        ['1', q.system_name, `${q.capacity_kwp} kWp`, formatCurrency(q.grand_total)],
        ['2', 'Jasa Pemasangan, Testing & Commissioning Resmi', '1 Lot', 'Termasuk'],
        ['3', 'Pengurusan Sertifikat Laik Operasi (SLO)', '1 Paket', 'Termasuk'],
      ],
      theme: 'grid',
      headStyles: { fillColor: [20, 83, 45] },
    })

    const finalY = (doc as any).lastAutoTable.finalY + 10
    doc.setFontSize(11)
    doc.setTextColor(20, 83, 45)
    doc.text(`TOTAL NILAI PENAWARAN: ${formatCurrency(q.grand_total)}`, 14, finalY)

    doc.setFontSize(9)
    doc.setTextColor(120)
    doc.text('*Harga sudah termasuk PPN 11% dan garansi modul solar panel 25 tahun.', 14, finalY + 8)

    // Save PDF
    doc.save(`${q.quotation_number}.pdf`)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Surat Penawaran Harga (Quotations)</h1>
          <p className="text-xs text-slate-500">
            Kelola penawaran resmi untuk pelanggan dengan kalkulasi PPN dan ekspor PDF langsung.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-border overflow-hidden shadow-sm">
        <div className="p-4 border-b border-border flex justify-between items-center">
          <div className="relative w-80">
            <Search className="w-4 h-4 text-muted absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Cari no quotation atau nama klien..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3.5 py-1.5 bg-slate-50 border border-border rounded-lg text-xs"
            />
          </div>
          <span className="text-xs text-muted font-semibold">{quotations.length} Quotation Dibuat</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-600 border-b border-border font-bold uppercase tracking-wider">
                <th className="p-3.5">No. Dokumen</th>
                <th className="p-3.5">Klien / Customer</th>
                <th className="p-3.5">Spesifikasi Sistem</th>
                <th className="p-3.5">Kapasitas</th>
                <th className="p-3.5">Total Nilai</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5">Masa Berlaku</th>
                <th className="p-3.5 text-right">Aksi & Unduh</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-slate-700">
              {quotations.map((q) => (
                <tr key={q.id} className="hover:bg-slate-50/80 transition">
                  <td className="p-3.5 font-mono font-bold text-slate-900">{q.quotation_number}</td>
                  <td className="p-3.5 font-semibold text-slate-900">{q.customer_name}</td>
                  <td className="p-3.5 text-slate-600">{q.system_name}</td>
                  <td className="p-3.5 font-bold text-secondary">{q.capacity_kwp} kWp</td>
                  <td className="p-3.5 font-bold text-primary">{formatCurrency(q.grand_total)}</td>
                  <td className="p-3.5">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        q.status === 'accepted'
                          ? 'bg-emerald-100 text-emerald-800'
                          : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {q.status.toUpperCase()}
                    </span>
                  </td>
                  <td className="p-3.5 text-muted">{formatDate(q.valid_until)}</td>
                  <td className="p-3.5 text-right space-x-2">
                    <button
                      onClick={() => handleExportPDF(q)}
                      className="inline-flex items-center gap-1 px-2.5 py-1 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded font-semibold text-[11px]"
                    >
                      <Download className="w-3.5 h-3.5" /> PDF
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
