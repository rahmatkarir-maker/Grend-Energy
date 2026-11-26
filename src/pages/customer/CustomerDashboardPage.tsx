import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { 
  FileText, 
  ShoppingBag, 
  Receipt, 
  Compass, 
  ArrowUpRight, 
  Clock, 
  CheckCircle2, 
  Upload,
  Calendar
} from 'lucide-react'
import { formatCurrency, formatDate } from '@/utils/formatters'

export const CustomerDashboardPage: React.FC = () => {
  // Demonstration active customer state
  const mockQuotations = [
    {
      id: 'q1',
      quotation_number: 'QUO-202602-1001',
      valid_until: '2026-03-15',
      grand_total: 98000000,
      status: 'sent',
      package_name: 'Paket Mandiri Hybrid 5.5 kWp + Storage 4.8kWh',
    },
  ]

  const mockOrder = {
    id: 'ord-1001',
    order_number: 'ORD-202602-1001',
    order_date: '2026-02-20',
    grand_total: 98000000,
    payment_status: 'partial',
    order_status: 'in_progress',
  }

  const mockProject = {
    id: 'prj-1001',
    project_number: 'PRJ-202602-1001',
    project_status: 'installation',
    progress_percentage: 65,
    installation_start: '2026-02-22',
    installation_end: '2026-03-05',
    notes: 'Pemasangan rangka mounting aluminium dan perakitan kabel inverter selesai.',
  }

  return (
    <div className="space-y-8">
      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white p-5 rounded-xl border border-border shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs text-muted font-medium">Penawaran Aktif</span>
            <div className="text-2xl font-black text-slate-900 mt-1">1 Dokumen</div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
            <FileText className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-border shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs text-muted font-medium">Pesanan Berjalan</span>
            <div className="text-2xl font-black text-slate-900 mt-1">1 Proyek</div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
            <ShoppingBag className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-border shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs text-muted font-medium">Status Pembayaran</span>
            <div className="text-sm font-bold text-amber-600 mt-1">DP 50% Terverifikasi</div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center">
            <Receipt className="w-5 h-5" />
          </div>
        </div>

        <div className="bg-white p-5 rounded-xl border border-border shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs text-muted font-medium">Progres Instalasi</span>
            <div className="text-2xl font-black text-primary mt-1">{mockProject.progress_percentage}%</div>
          </div>
          <div className="w-10 h-10 rounded-lg bg-emerald-50 text-primary flex items-center justify-center">
            <Compass className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* Installation Progress Live Card */}
      <div className="bg-white rounded-2xl border border-border p-6 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-border pb-4">
          <div>
            <span className="text-xs font-bold text-secondary uppercase tracking-wider">Pemantauan Proyek Aktif</span>
            <h3 className="text-lg font-extrabold text-slate-900">
              Instalasi PLTS Atap – {mockProject.project_number}
            </h3>
          </div>
          <span className="px-3 py-1 bg-amber-100 text-amber-800 text-xs font-bold rounded-full w-fit">
            Tahap: Instalasi Lapangan
          </span>
        </div>

        {/* Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between text-xs font-bold text-slate-700">
            <span>Kemajuan Pekerjaan Lapangan</span>
            <span className="text-primary">{mockProject.progress_percentage}% Selesai</span>
          </div>
          <div className="w-full bg-slate-100 h-3 rounded-full overflow-hidden">
            <div
              className="bg-gradient-to-r from-secondary to-primary h-full rounded-full transition-all duration-500"
              style={{ width: `${mockProject.progress_percentage}%` }}
            ></div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2 text-xs text-slate-600">
          <div className="p-3 bg-slate-50 rounded-lg">
            <span className="text-muted block">Mulai Pengerjaan:</span>
            <span className="font-semibold text-slate-800">{formatDate(mockProject.installation_start)}</span>
          </div>
          <div className="p-3 bg-slate-50 rounded-lg">
            <span className="text-muted block">Estimasi Commissioning:</span>
            <span className="font-semibold text-slate-800">{formatDate(mockProject.installation_end)}</span>
          </div>
          <div className="p-3 bg-slate-50 rounded-lg">
            <span className="text-muted block">Catatan Terakhir Teknisi:</span>
            <span className="font-semibold text-slate-800 line-clamp-1">{mockProject.notes}</span>
          </div>
        </div>

        <div className="pt-2 flex justify-end">
          <Link
            to="/customer/projects"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-primary hover:text-secondary"
          >
            Lihat Galeri Foto Lapangan & Riwayat Log <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {/* Active Quotation & Invoice Quick Action */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Quotations List */}
        <div className="bg-white rounded-2xl border border-border p-6 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center justify-between">
            <span>Surat Penawaran Harga (Quotation)</span>
            <Link to="/customer/quotations" className="text-xs text-primary font-semibold hover:underline">
              Semua
            </Link>
          </h3>

          <div className="space-y-3">
            {mockQuotations.map((q) => (
              <div key={q.id} className="p-4 rounded-xl border border-border hover:bg-slate-50 transition">
                <div className="flex justify-between items-start">
                  <div>
                    <span className="font-mono font-bold text-xs text-slate-900">{q.quotation_number}</span>
                    <p className="text-xs font-semibold text-slate-700 mt-1">{q.package_name}</p>
                    <span className="text-[11px] text-muted">Berlaku sampai: {formatDate(q.valid_until)}</span>
                  </div>
                  <span className="text-xs font-black text-primary">{formatCurrency(q.grand_total)}</span>
                </div>
                <div className="mt-3 pt-3 border-t border-slate-100 flex gap-2 justify-end">
                  <Link
                    to="/customer/quotations"
                    className="px-3 py-1.5 bg-primary text-white text-xs font-bold rounded-lg hover:bg-primary-800"
                  >
                    Buka Dokumen & Setujui
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pending Invoices / Payment Upload */}
        <div className="bg-white rounded-2xl border border-border p-6 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 flex items-center justify-between">
            <span>Tagihan Menunggu Pembayaran</span>
            <Link to="/customer/invoices" className="text-xs text-primary font-semibold hover:underline">
              Semua
            </Link>
          </h3>

          <div className="p-4 rounded-xl border border-amber-200 bg-amber-50/50 space-y-3">
            <div className="flex justify-between items-start">
              <div>
                <span className="font-mono font-bold text-xs text-slate-900">INV-202602-1001-P2</span>
                <p className="text-xs font-semibold text-slate-800 mt-0.5">Pelunasan Akhir (50% Commissioning)</p>
                <span className="text-[11px] text-amber-700 font-medium">Jatuh Tempo: 05 Maret 2026</span>
              </div>
              <span className="text-sm font-black text-amber-900">{formatCurrency(49000000)}</span>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <Link
                to="/customer/payments"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-secondary text-white text-xs font-bold rounded-lg hover:bg-emerald-600 shadow-sm"
              >
                <Upload className="w-3.5 h-3.5" /> Unggah Bukti Transfer
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
