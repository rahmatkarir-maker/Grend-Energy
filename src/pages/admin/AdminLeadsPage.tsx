import React, { useState } from 'react'
import { Plus, Search, Eye, CheckCircle, XCircle, ArrowRight, UserPlus, Phone, Mail } from 'lucide-react'
import { formatCurrency, formatDate } from '@/utils/formatters'

interface LeadItem {
  id: string
  lead_code: string
  customer_name: string
  phone: string
  email: string
  building_type: string
  monthly_bill: number
  solar_system_type: string
  estimated_capacity: number
  status: 'new' | 'contacted' | 'survey_scheduled' | 'quotation_sent' | 'won' | 'lost'
  created_at: string
}

const INITIAL_LEADS: LeadItem[] = [
  {
    id: 'l1',
    lead_code: 'LEAD-202602-1001',
    customer_name: 'Ir. Hendra Kusuma',
    phone: '081298765432',
    email: 'hendra.kusuma@ciptamandiri.co.id',
    building_type: 'commercial',
    monthly_bill: 12500000,
    solar_system_type: 'on_grid',
    estimated_capacity: 20.0,
    status: 'survey_scheduled',
    created_at: '2026-02-24T10:30:00Z',
  },
  {
    id: 'l2',
    lead_code: 'LEAD-202602-1002',
    customer_name: 'Bambang Trihatmojo',
    phone: '081344556677',
    email: 'bambang.th@gmail.com',
    building_type: 'residential',
    monthly_bill: 3800000,
    solar_system_type: 'hybrid',
    estimated_capacity: 5.5,
    status: 'quotation_sent',
    created_at: '2026-02-23T14:15:00Z',
  },
  {
    id: 'l3',
    lead_code: 'LEAD-202602-1003',
    customer_name: 'Dr. Anita Wijaya',
    phone: '081122334455',
    email: 'anita.wijaya@klinikmedika.id',
    building_type: 'commercial',
    monthly_bill: 5500000,
    solar_system_type: 'hybrid',
    estimated_capacity: 8.0,
    status: 'new',
    created_at: '2026-02-25T08:45:00Z',
  },
]

export const AdminLeadsPage: React.FC = () => {
  const [leads, setLeads] = useState<LeadItem[]>(INITIAL_LEADS)
  const [search, setSearch] = useState('')

  const handleUpdateStatus = (id: string, newStatus: LeadItem['status']) => {
    setLeads(leads.map((l) => (l.id === id ? { ...l, status: newStatus } : l)))
  }

  const getStatusBadge = (status: LeadItem['status']) => {
    switch (status) {
      case 'new':
        return <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-blue-100 text-blue-800">BARU MASUK</span>
      case 'survey_scheduled':
        return <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-100 text-amber-800">SURVEI TERJADWAL</span>
      case 'quotation_sent':
        return <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-purple-100 text-purple-800">QUOTATION DIKIRIM</span>
      case 'won':
        return <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-100 text-emerald-800">DEAL / WON</span>
      default:
        return <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-slate-100 text-slate-700">{status}</span>
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-slate-900">Manajemen Leads & Prospek Sales PLTS</h1>
          <p className="text-xs text-slate-500">
            Daftar calon pelanggan masuk dari kalkulator web dan formulir konsultasi resmi.
          </p>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-border overflow-hidden shadow-sm">
        <div className="p-4 border-b border-border flex justify-between items-center">
          <div className="relative w-80">
            <Search className="w-4 h-4 text-muted absolute left-3 top-2.5" />
            <input
              type="text"
              placeholder="Cari kode lead, nama klien, atau no telepon..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-9 pr-3.5 py-1.5 bg-slate-50 border border-border rounded-lg text-xs"
            />
          </div>
          <span className="text-xs text-muted font-semibold">{leads.length} Permintaan Masuk</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="bg-slate-50 text-slate-600 border-b border-border font-bold uppercase tracking-wider">
                <th className="p-3.5">Kode Lead</th>
                <th className="p-3.5">Calon Pelanggan</th>
                <th className="p-3.5">Tipe Properti</th>
                <th className="p-3.5">Tagihan PLN</th>
                <th className="p-3.5">Estimasi Sistem</th>
                <th className="p-3.5">Status Prospek</th>
                <th className="p-3.5">Tanggal Masuk</th>
                <th className="p-3.5 text-right">Ubah Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-slate-700">
              {leads.map((l) => (
                <tr key={l.id} className="hover:bg-slate-50/80 transition">
                  <td className="p-3.5 font-mono font-bold text-slate-900">{l.lead_code}</td>
                  <td className="p-3.5">
                    <p className="font-bold text-slate-900">{l.customer_name}</p>
                    <p className="text-[11px] text-muted flex items-center gap-1 mt-0.5">
                      <Phone className="w-3 h-3 text-secondary" /> {l.phone}
                    </p>
                  </td>
                  <td className="p-3.5 capitalize">{l.building_type}</td>
                  <td className="p-3.5 font-semibold text-slate-900">{formatCurrency(l.monthly_bill)}</td>
                  <td className="p-3.5">
                    <span className="font-bold text-primary">{l.estimated_capacity} kWp</span> ({l.solar_system_type})
                  </td>
                  <td className="p-3.5">{getStatusBadge(l.status)}</td>
                  <td className="p-3.5 text-muted">{formatDate(l.created_at)}</td>
                  <td className="p-3.5 text-right">
                    <select
                      value={l.status}
                      onChange={(e) => handleUpdateStatus(l.id, e.target.value as any)}
                      className="bg-slate-50 border border-border rounded px-2 py-1 text-[11px] font-semibold text-slate-700 focus:outline-none"
                    >
                      <option value="new">Baru Masuk</option>
                      <option value="survey_scheduled">Jadwalkan Survei</option>
                      <option value="quotation_sent">Quotation Dikirim</option>
                      <option value="won">Deal / Won</option>
                      <option value="lost">Lost</option>
                    </select>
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
