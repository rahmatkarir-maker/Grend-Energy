import React, { useState, useEffect } from 'react'
import { Plus, Search, Eye, CheckCircle, XCircle, ArrowRight, UserPlus, Phone, Mail, RefreshCw } from 'lucide-react'
import { formatCurrency, formatDate } from '@/utils/formatters'
import { supabase } from '@/lib/supabase'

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

export const AdminLeadsPage: React.FC = () => {
  const [leads, setLeads] = useState<LeadItem[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [search, setSearch] = useState('')

  const fetchLeads = async () => {
    setIsLoading(true)
    try {
      const { data, error } = await supabase
        .from('leads')
        .select(`
          id,
          lead_code,
          building_type,
          monthly_bill,
          solar_system_type,
          estimated_capacity,
          status,
          created_at,
          customers (
            full_name,
            phone,
            email
          )
        `)
        .order('created_at', { ascending: false })

      if (!error && data) {
        const mapped = data.map((item: any) => ({
          id: item.id,
          lead_code: item.lead_code,
          customer_name: item.customers?.full_name || 'Pelanggan Web',
          phone: item.customers?.phone || '-',
          email: item.customers?.email || '-',
          building_type: item.building_type || 'residential',
          monthly_bill: item.monthly_bill || 0,
          solar_system_type: item.solar_system_type || 'on_grid',
          estimated_capacity: item.estimated_capacity || 0,
          status: item.status || 'new',
          created_at: item.created_at,
        }))
        setLeads(mapped)
      }
    } catch (err) {
      console.error(err)
    } finally {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    fetchLeads()
  }, [])

  const handleUpdateStatus = async (id: string, newStatus: LeadItem['status']) => {
    setLeads(leads.map((l) => (l.id === id ? { ...l, status: newStatus } : l)))
    try {
      await supabase.from('leads').update({ status: newStatus }).eq('id', id)
    } catch (err) {
      console.error(err)
    }
  }

  const filtered = leads.filter(
    (l) =>
      l.lead_code.toLowerCase().includes(search.toLowerCase()) ||
      l.customer_name.toLowerCase().includes(search.toLowerCase()) ||
      l.phone.includes(search)
  )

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
          <h1 className="text-xl font-bold text-slate-900">Manajemen Leads & Permintaan Pesanan PLTS</h1>
          <p className="text-xs text-slate-500">
            Daftar calon pelanggan masuk dari kalkulator web dan formulir konsultasi resmi (Live Database).
          </p>
        </div>
        <button
          onClick={fetchLeads}
          className="inline-flex items-center gap-1.5 px-3 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg text-xs font-semibold"
        >
          <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} /> Refresh Data
        </button>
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
          <span className="text-xs text-muted font-semibold">{filtered.length} Permintaan Masuk</span>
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
              {isLoading ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-muted">
                    <div className="flex items-center justify-center gap-2">
                      <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                      Memuat data aktual dari Supabase...
                    </div>
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={8} className="p-8 text-center text-muted">
                    Belum ada data pemesanan/konsultasi yang masuk.
                  </td>
                </tr>
              ) : (
                filtered.map((l) => (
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
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
