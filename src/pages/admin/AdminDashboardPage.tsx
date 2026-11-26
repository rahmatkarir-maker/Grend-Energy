import React, { useState } from 'react'
import { 
  TrendingUp, 
  Users, 
  ShoppingBag, 
  Receipt, 
  FolderKanban, 
  DollarSign, 
  ArrowUpRight, 
  UserCheck, 
  FileText,
  Clock,
  Calendar
} from 'lucide-react'
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart, 
  Pie, 
  Cell 
} from 'recharts'
import { formatCurrency } from '@/utils/formatters'

export const AdminDashboardPage: React.FC = () => {
  // Chart Monthly Sales data
  const monthlySalesData = [
    { month: 'Sep', omzet: 125000000, leads: 18 },
    { month: 'Okt', omzet: 210000000, leads: 24 },
    { month: 'Nov', omzet: 180000000, leads: 20 },
    { month: 'Des', omzet: 340000000, leads: 35 },
    { month: 'Jan', omzet: 290000000, leads: 28 },
    { month: 'Feb', omzet: 420000000, leads: 42 },
  ]

  // System type distribution
  const systemTypeData = [
    { name: 'On-Grid Residential', value: 45, color: '#16A34A' },
    { name: 'Hybrid + Battery', value: 35, color: '#14532D' },
    { name: 'Commercial 3-Phasa', value: 20, color: '#0284C7' },
  ]

  return (
    <div className="space-y-8">
      {/* Page Title & Filter Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900 tracking-tight">Ringkasan Operasional & Penjualan</h1>
          <p className="text-xs text-slate-500 mt-1">
            Data aktual performa CRM, pemesanan, verifikasi pembayaran, dan status instalasi PLTS.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2 bg-white px-3 py-2 border border-border rounded-lg text-xs font-semibold text-slate-700 shadow-sm">
            <Calendar className="w-3.5 h-3.5 text-secondary" />
            <span>Periode: 6 Bulan Terakhir</span>
          </div>
        </div>
      </div>

      {/* Top 6 KPI Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
        <div className="bg-white p-4 rounded-xl border border-border shadow-sm space-y-2">
          <span className="text-[11px] font-semibold text-muted block">Total Omzet Valid</span>
          <span className="text-lg font-black text-primary block truncate">Rp 1.56 Miliar</span>
          <span className="text-[10px] text-emerald-600 font-bold flex items-center gap-0.5">
            <TrendingUp className="w-3 h-3" /> +18.4% bln ini
          </span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-border shadow-sm space-y-2">
          <span className="text-[11px] font-semibold text-muted block">Total Leads CRM</span>
          <span className="text-lg font-black text-slate-900 block">167 Prospek</span>
          <span className="text-[10px] text-primary font-bold">14 Leads Baru</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-border shadow-sm space-y-2">
          <span className="text-[11px] font-semibold text-muted block">Quotation Aktif</span>
          <span className="text-lg font-black text-slate-900 block">28 Dokumen</span>
          <span className="text-[10px] text-amber-600 font-bold">8 Tunggu Persetujuan</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-border shadow-sm space-y-2">
          <span className="text-[11px] font-semibold text-muted block">Pesanan Selesai</span>
          <span className="text-lg font-black text-slate-900 block">42 Order</span>
          <span className="text-[10px] text-emerald-600 font-bold">98.2% Kepuasan</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-border shadow-sm space-y-2">
          <span className="text-[11px] font-semibold text-muted block">Proyek Berjalan</span>
          <span className="text-lg font-black text-slate-900 block">9 Proyek</span>
          <span className="text-[10px] text-blue-600 font-bold">12 Teknisi Aktif</span>
        </div>

        <div className="bg-white p-4 rounded-xl border border-border shadow-sm space-y-2">
          <span className="text-[11px] font-semibold text-muted block">Pembayaran Pending</span>
          <span className="text-lg font-black text-amber-600 block">5 Tagihan</span>
          <span className="text-[10px] text-muted">Perlu Verifikasi Finance</span>
        </div>
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Revenue Trend */}
        <div className="lg:col-span-8 bg-white p-6 rounded-2xl border border-border shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
              Pertumbuhan Penjualan & Lead CRM (Bulanan)
            </h3>
            <span className="text-xs text-muted">IDR (Juta)</span>
          </div>
          <div className="h-72 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlySalesData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="month" stroke="#64748B" fontSize={12} tickLine={false} />
                <YAxis stroke="#64748B" fontSize={12} tickLine={false} tickFormatter={(v) => `${v / 1000000}M`} />
                <Tooltip
                  formatter={(val: any) => formatCurrency(Number(val))}
                  contentStyle={{ backgroundColor: '#0F172A', color: '#fff', borderRadius: '8px', fontSize: '12px' }}
                />
                <Bar dataKey="omzet" fill="#16A34A" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* System Distribution */}
        <div className="lg:col-span-4 bg-white p-6 rounded-2xl border border-border shadow-sm space-y-4">
          <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">
            Distribusi Jenis Sistem PLTS
          </h3>
          <div className="h-56 flex items-center justify-center">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={systemTypeData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={80}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {systemTypeData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-2 pt-2 border-t border-border">
            {systemTypeData.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center text-xs">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-slate-700">{item.name}</span>
                </div>
                <span className="font-bold text-slate-900">{item.value}%</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
