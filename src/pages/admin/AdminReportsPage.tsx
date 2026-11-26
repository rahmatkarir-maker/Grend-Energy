import React, { useState } from 'react'
import { Download, FileSpreadsheet, Calendar, Filter, BarChart2 } from 'lucide-react'
import { formatCurrency } from '@/utils/formatters'
import * as XLSX from 'xlsx'

export const AdminReportsPage: React.FC = () => {
  const [reportType, setReportType] = useState('sales')

  const salesRecords = [
    { no: 'ORD-202602-1001', customer: 'Bambang Trihatmojo', system: '5.5 kWp Hybrid', total: 98000000, date: '2026-02-20', status: 'Dalam Pengerjaan' },
    { no: 'ORD-202602-1002', customer: 'PT Cipta Mandiri Logistik', system: '20 kWp Commercial', total: 275000000, date: '2026-02-23', status: 'Persiapan Material' },
    { no: 'ORD-202601-0985', customer: 'Dr. Hendra Kusuma', system: '3.3 kWp On-Grid', total: 48500000, date: '2026-01-18', status: 'Selesai & Handover' },
    { no: 'ORD-202601-0972', customer: 'Ir. Ratna Dewi', system: '10 kWp 3-Phasa', total: 135000000, date: '2026-01-10', status: 'Selesai & Handover' },
  ]

  // Export to Excel using SheetJS
  const handleExportExcel = () => {
    const ws = XLSX.utils.json_to_sheet(
      salesRecords.map((r) => ({
        'No. Dokumen': r.no,
        'Nama Pelanggan': r.customer,
        'Paket / Sistem PLTS': r.system,
        'Nilai Transaksi (IDR)': r.total,
        'Tanggal Transaksi': r.date,
        'Status Proyek': r.status,
      }))
    )

    const wb = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(wb, ws, 'Laporan Penjualan')
    XLSX.writeFile(wb, `Laporan-Penjualan-PLTS-${new Date().toISOString().slice(0, 10)}.xlsx`)
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Laporan Penjualan & Performa Finansial</h1>
          <p className="text-xs text-slate-500">
            Unduh rekapitulasi transaksi, pendapatan riil, dan performa instalasi ke format Excel (XLSX).
          </p>
        </div>

        <button
          onClick={handleExportExcel}
          className="inline-flex items-center gap-2 px-4 py-2.5 bg-emerald-700 text-white text-xs font-bold rounded-lg hover:bg-emerald-800 transition shadow-sm"
        >
          <FileSpreadsheet className="w-4 h-4" /> Ekspor ke Excel (.xlsx)
        </button>
      </div>

      <div className="bg-white rounded-xl border border-border p-6 shadow-sm space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pb-4 border-b border-border">
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <span className="text-xs text-muted block">Total Omzet Terverifikasi</span>
            <span className="text-xl font-black text-primary mt-1 block">{formatCurrency(556500000)}</span>
          </div>
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <span className="text-xs text-muted block">Total Kapasitas Terpasang</span>
            <span className="text-xl font-black text-secondary mt-1 block">38.8 kWp</span>
          </div>
          <div className="p-4 bg-slate-50 rounded-xl border border-slate-100">
            <span className="text-xs text-muted block">Rata-rata Margin Transaksi</span>
            <span className="text-xl font-black text-slate-900 mt-1 block">28.4%</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-600 border-b border-border font-bold uppercase tracking-wider">
                <th className="p-3">No. Order</th>
                <th className="p-3">Pelanggan</th>
                <th className="p-3">Sistem PLTS</th>
                <th className="p-3">Nilai Kontrak</th>
                <th className="p-3">Tanggal</th>
                <th className="p-3">Status Pekerjaan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-slate-700">
              {salesRecords.map((r, i) => (
                <tr key={i} className="hover:bg-slate-50 transition">
                  <td className="p-3 font-mono font-bold text-slate-900">{r.no}</td>
                  <td className="p-3 font-semibold text-slate-900">{r.customer}</td>
                  <td className="p-3">{r.system}</td>
                  <td className="p-3 font-bold text-primary">{formatCurrency(r.total)}</td>
                  <td className="p-3 text-muted">{r.date}</td>
                  <td className="p-3 font-semibold text-emerald-700">{r.status}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
